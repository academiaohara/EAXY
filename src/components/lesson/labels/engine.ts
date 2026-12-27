/**
 * Motor de rótulos: uno por `<svg>`. Reúne los `<SmartLabel>` del dibujo, lee los
 * obstáculos del DOM, decide dónde va cada rótulo y lo mueve directamente en el
 * DOM (atributo `transform` del grupo interior, que React no controla).
 *
 * Se recalcula cuando cambia cualquier cosa del dibujo (MutationObserver), cuando
 * cambia su tamaño (ResizeObserver), cuando terminan de cargar las fuentes y cuando
 * se mueve un rótulo a mano. Todo ocurre en una microtarea, antes de pintar, así
 * que no hay parpadeos; la histéresis de `placeLabels` evita saltos innecesarios.
 */

import { dist, inflate, nearestOnRect, type Rect, type Vec } from "./geometry";
import { placeLabels, type LabelSpec, type LeaderMode, type Placement } from "./placement";
import { boundsFor, collectScene, invert, localBox, mapPoint, mapRect, toRoot } from "./scene-dom";
import { clearPin, getPin, isEditing, setPin, subscribeLabels } from "./store";

export type LabelInput = {
  /** Nombre estable dentro del dibujo (para guardar su posición). */
  name: string;
  /** Ancla en coordenadas del padre del rótulo. */
  at: Vec;
  along?: Vec[];
  gap?: number;
  priority?: number;
  leader?: LeaderMode;
};

export type LabelHandle = {
  outer: SVGGElement;
  inner: SVGGElement;
  leader: SVGPathElement | null;
  input: () => LabelInput;
};

type Measured = {
  handle: LabelHandle;
  key: string;
  spec: LabelSpec;
  /** Caja sin desplazar, en coordenadas locales del rótulo y del `<svg>`. */
  local: Rect;
  root: Rect;
  m: ReturnType<typeof toRoot>;
  bounds: Rect;
};

const engines = new Map<SVGSVGElement, LabelEngine>();
// En desarrollo, `window.__eaxyLabels` permite inspeccionar los motores desde la consola.
if (process.env.NODE_ENV === "development" && typeof window !== "undefined")
  (window as unknown as { __eaxyLabels: typeof engines }).__eaxyLabels = engines;
let fontsHooked = false;

function hookFonts() {
  if (fontsHooked || typeof document === "undefined" || !document.fonts) return;
  fontsHooked = true;
  const all = () => engines.forEach((e) => e.schedule());
  document.fonts.addEventListener?.("loadingdone", all);
  void document.fonts.ready?.then(all);
}

const r1 = (v: number) => Math.round(v * 10) / 10;

export class LabelEngine {
  readonly svg: SVGSVGElement;
  private handles = new Set<LabelHandle>();
  private previous = new Map<string, Vec>();
  private placements = new Map<LabelHandle, { placement: Placement; key: string }>();
  private scheduled = false;
  private mutation: MutationObserver | null = null;
  private resize: ResizeObserver | null = null;
  private unsubscribe: (() => void) | null = null;
  private drag: { handle: LabelHandle; start: Vec; offset: Vec; key: string } | null = null;

  constructor(svg: SVGSVGElement) {
    this.svg = svg;
    if (typeof MutationObserver !== "undefined") {
      this.mutation = new MutationObserver((records) => {
        if (records.some((r) => !this.isOwnMutation(r))) this.schedule();
      });
      this.mutation.observe(svg, { subtree: true, childList: true, attributes: true, characterData: true });
    }
    if (typeof ResizeObserver !== "undefined") {
      this.resize = new ResizeObserver(() => this.schedule());
      this.resize.observe(svg);
    }
    this.unsubscribe = subscribeLabels(() => this.schedule());
    hookFonts();
  }

  private isOwnMutation(r: MutationRecord) {
    const t = r.target as Element;
    return (
      r.type === "attributes" &&
      (t.hasAttribute?.("data-label-managed") || t.hasAttribute?.("data-label-edit-box")) &&
      (r.attributeName === "transform" ||
        r.attributeName === "d" ||
        r.attributeName === "data-label-leader-on" ||
        ["x", "y", "width", "height"].includes(r.attributeName ?? ""))
    );
  }

  add(handle: LabelHandle) {
    this.handles.add(handle);
    this.schedule();
  }

  remove(handle: LabelHandle) {
    this.handles.delete(handle);
    this.placements.delete(handle);
    if (!this.handles.size) {
      this.mutation?.disconnect();
      this.resize?.disconnect();
      this.unsubscribe?.();
      engines.delete(this.svg);
    } else this.schedule();
  }

  schedule() {
    if (this.scheduled) return;
    this.scheduled = true;
    queueMicrotask(() => {
      this.scheduled = false;
      this.layout();
    });
  }

  /** Clave con la que se guarda la posición manual de un rótulo. */
  private scope() {
    const s = this.svg;
    return (
      s.getAttribute("data-label-scope") ??
      s.getAttribute("aria-label") ??
      s.querySelector(":scope > title")?.textContent ??
      ""
    ).trim();
  }

  layout() {
    const svg = this.svg;
    if (!svg.isConnected || !this.handles.size) return;
    // En el navegador, un dibujo oculto (otra hoja) no se maqueta; se hará al mostrarse.
    if (typeof svg.getBBox === "function" && svg.getBoundingClientRect().width === 0) return;

    const page = typeof window !== "undefined" ? window.location.pathname : "";
    const scope = this.scope();
    const seen = new Map<string, number>();
    const measured: Measured[] = [];
    for (const handle of this.handles) {
      if (!handle.outer.isConnected) continue;
      const input = handle.input();
      const box = localBox(handle.inner.firstElementChild as SVGGraphicsElement);
      if (!box) continue;
      const n = (seen.get(input.name) ?? 0) + 1;
      seen.set(input.name, n);
      const key = `${page}::${scope}::${input.name}${n > 1 ? `#${n}` : ""}`;
      const m = toRoot(svg, handle.outer);
      const anchor = mapPoint(m, 0, 0);
      const root = mapRect(m, box);
      const center = { x: root.x + root.w / 2, y: root.y + root.h / 2 };
      measured.push({
        handle,
        key,
        local: box,
        root,
        m,
        bounds: boundsFor(svg, handle.outer),
        spec: {
          key,
          anchor,
          along: input.along?.map((p) => mapPoint(m, p.x - input.at.x, p.y - input.at.y)),
          w: root.w,
          h: root.h,
          preferred: { x: center.x - anchor.x, y: center.y - anchor.y },
          gap: input.gap,
          priority: input.priority,
          pinned: this.drag?.handle === handle ? this.drag.offset : getPin(key),
          leader: input.leader,
        },
      });
    }
    if (!measured.length) return;

    // Los rótulos se agrupan por área visible (normalmente una sola).
    const groups = new Map<string, Measured[]>();
    for (const item of measured) {
      const b = item.bounds;
      const id = `${b.x}|${b.y}|${b.w}|${b.h}`;
      groups.set(id, [...(groups.get(id) ?? []), item]);
    }
    const base = collectScene(svg, measured[0].bounds);
    const done: Placement[] = [];
    for (const items of groups.values()) {
      const scene = {
        ...base,
        bounds: items[0].bounds,
        boxes: [...base.boxes, ...done.map((p) => ({ rect: p.rect, kind: "text" as const, weight: 1 }))],
      };
      const placed = placeLabels(
        items.map((i) => i.spec),
        scene,
        { previous: this.previous },
      );
      placed.forEach((p, i) => this.apply(items[i], p));
      done.push(...placed);
    }
    // Los cambios que acabamos de hacer no deben disparar otra maquetación.
    this.mutation?.takeRecords();
  }

  private apply(item: Measured, p: Placement) {
    const { handle, m, local, root } = item;
    this.previous.set(item.key, p.offset);
    this.placements.set(handle, { placement: p, key: item.key });
    const inv = invert({ ...m, e: 0, f: 0 });
    const dRoot = { x: p.center.x - (root.x + root.w / 2), y: p.center.y - (root.y + root.h / 2) };
    const d = mapPoint(inv, dRoot.x, dRoot.y);
    handle.inner.setAttribute("transform", `translate(${r1(d.x)} ${r1(d.y)})`);
    const placedLocal = { x: local.x + d.x, y: local.y + d.y, w: local.w, h: local.h };

    if (handle.leader) {
      if (p.leader) {
        const minv = invert(m);
        const a = mapPoint(minv, p.anchor.x, p.anchor.y);
        handle.leader.setAttribute("d", leaderPath(a, placedLocal));
        handle.leader.setAttribute("data-label-leader-on", "");
      } else {
        handle.leader.setAttribute("d", "");
        handle.leader.removeAttribute("data-label-leader-on");
      }
    }
    const edit = handle.outer.querySelector<SVGRectElement>(":scope > [data-label-edit-box]");
    if (edit) {
      const r = inflate(placedLocal, 3);
      edit.setAttribute("x", String(r1(r.x)));
      edit.setAttribute("y", String(r1(r.y)));
      edit.setAttribute("width", String(r1(r.w)));
      edit.setAttribute("height", String(r1(r.h)));
    }
  }

  /** Posición actual de un rótulo (para tests y para el modo de edición). */
  placementOf(handle: LabelHandle) {
    return this.placements.get(handle) ?? null;
  }

  private pointer(clientX: number, clientY: number): Vec | null {
    const ctm = this.svg.getScreenCTM?.();
    if (!ctm) return null;
    return mapPoint(invert(ctm), clientX, clientY);
  }

  startDrag(handle: LabelHandle, clientX: number, clientY: number) {
    if (!isEditing()) return false;
    const current = this.placements.get(handle);
    const start = this.pointer(clientX, clientY);
    if (!current || !start) return false;
    this.drag = { handle, start, offset: current.placement.offset, key: current.key };
    return true;
  }

  moveDrag(clientX: number, clientY: number) {
    const drag = this.drag;
    const p = this.pointer(clientX, clientY);
    if (!drag || !p) return;
    drag.offset = { x: drag.offset.x + (p.x - drag.start.x), y: drag.offset.y + (p.y - drag.start.y) };
    drag.start = p;
    this.layout();
  }

  endDrag() {
    const drag = this.drag;
    this.drag = null;
    if (drag) setPin(drag.key, drag.offset);
  }

  release(handle: LabelHandle) {
    const current = this.placements.get(handle);
    if (current) clearPin(current.key);
  }
}

/** Trazo de referencia, apenas curvado como hecho a mano, del ancla al borde del rótulo. */
export function leaderPath(a: Vec, box: Rect): string {
  const end = nearestOnRect(a, inflate(box, 1.5));
  const len = dist(a, end);
  if (len < 4) return "";
  const ux = (end.x - a.x) / len,
    uy = (end.y - a.y) / len;
  const s = { x: a.x + ux * 4, y: a.y + uy * 4 };
  const c = { x: (s.x + end.x) / 2 - uy * len * 0.08, y: (s.y + end.y) / 2 + ux * len * 0.08 };
  return `M${r1(s.x)},${r1(s.y)} Q${r1(c.x)},${r1(c.y)} ${r1(end.x)},${r1(end.y)}`;
}

export function engineFor(svg: SVGSVGElement): LabelEngine {
  let e = engines.get(svg);
  if (!e) {
    e = new LabelEngine(svg);
    engines.set(svg, e);
  }
  return e;
}
