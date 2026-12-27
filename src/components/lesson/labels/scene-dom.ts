/**
 * Lee del DOM de un `<svg>` todo lo que un rótulo no debe tapar.
 *
 * No hace falta declarar los obstáculos: cualquier trazo, punto, figura, texto o
 * imagen dibujado en el mismo `<svg>` cuenta. Se puede afinar con atributos:
 *
 * - `data-label-ignore`: el elemento (y su contenido) no estorba (fondos, zonas de agarre…).
 * - `data-label-weight="0.2"`: importancia del obstáculo (1 normal; < 1 cuadrícula; > 1 crítico).
 * - `data-label-bounds="x y w h"`: área visible para los rótulos de dentro (coordenadas del `<svg>`).
 */

import { boundingBox, type Rect, type Vec } from "./geometry";
import type { Box, Scene, Shade, Stroke } from "./placement";

type Matrix = { a: number; b: number; c: number; d: number; e: number; f: number };
const IDENTITY: Matrix = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };

const apply = (m: Matrix, x: number, y: number): Vec => ({
  x: m.a * x + m.c * y + m.e,
  y: m.b * x + m.d * y + m.f,
});

export function invert(m: Matrix): Matrix {
  const det = m.a * m.d - m.b * m.c || 1;
  return {
    a: m.d / det,
    b: -m.b / det,
    c: -m.c / det,
    d: m.a / det,
    e: (m.c * m.f - m.d * m.e) / det,
    f: (m.b * m.e - m.a * m.f) / det,
  };
}

const multiply = (p: Matrix, q: Matrix): Matrix => ({
  a: p.a * q.a + p.c * q.b,
  b: p.b * q.a + p.d * q.b,
  c: p.a * q.c + p.c * q.d,
  d: p.b * q.c + p.d * q.d,
  e: p.a * q.e + p.c * q.f + p.e,
  f: p.b * q.e + p.d * q.f + p.f,
});

/** Matriz que lleva coordenadas locales de `el` a las del `<svg>` raíz. */
export function toRoot(svg: SVGSVGElement, el: Element): Matrix {
  const g = el as SVGGraphicsElement;
  const rootCTM = typeof svg.getScreenCTM === "function" ? svg.getScreenCTM() : null;
  const elCTM = typeof g.getScreenCTM === "function" ? g.getScreenCTM() : null;
  if (rootCTM && elCTM) return multiply(invert(rootCTM), elCTM);
  // Sin motor de maquetación (tests): solo traslaciones escritas en `transform`.
  let m = IDENTITY;
  for (let n: Element | null = el; n && n !== svg; n = n.parentElement) {
    const t = n.getAttribute("transform");
    const hit = t && /translate\(\s*([-\d.e]+)[\s,]*([-\d.e]+)?\s*\)/.exec(t);
    if (hit) m = multiply({ ...IDENTITY, e: Number(hit[1]), f: Number(hit[2] ?? 0) }, m);
  }
  return m;
}

export const mapRect = (m: Matrix, r: Rect): Rect =>
  boundingBox([apply(m, r.x, r.y), apply(m, r.x + r.w, r.y), apply(m, r.x, r.y + r.h), apply(m, r.x + r.w, r.y + r.h)]);

export const mapPoint = apply;

const num = (el: Element, name: string, fallback = 0) => {
  const v = Number.parseFloat(el.getAttribute(name) ?? "");
  return Number.isFinite(v) ? v : fallback;
};

const parsePoints = (s: string): Vec[] => {
  const n = s.trim().split(/[\s,]+/).map(Number);
  const out: Vec[] = [];
  for (let i = 0; i + 1 < n.length; i += 2) out.push({ x: n[i], y: n[i + 1] });
  return out;
};

const ellipse = (cx: number, cy: number, rx: number, ry: number): Vec[] =>
  Array.from({ length: 17 }, (_, i) => {
    const t = (i / 16) * Math.PI * 2;
    return { x: cx + rx * Math.cos(t), y: cy + ry * Math.sin(t) };
  });

/**
 * Trayectoria `d` como polilíneas. Las rectas son exactas; las curvas (C, Q, S, T, A)
 * se muestrean con `getPointAtLength` si el navegador lo ofrece, o con sus puntos de control.
 */
export function pathPolylines(el: SVGPathElement): { polys: Vec[][]; closed: boolean } {
  const d = el.getAttribute("d") ?? "";
  const closed = /z/i.test(d);
  if (/[cqsta]/i.test(d) && typeof el.getTotalLength === "function") {
    try {
      const total = el.getTotalLength();
      if (total > 0) {
        const step = Math.max(3, total / 400);
        const polys: Vec[][] = [];
        let cur: Vec[] = [];
        for (let s = 0; s <= total + 1e-6; s += step) {
          const p = el.getPointAtLength(Math.min(s, total));
          const v = { x: p.x, y: p.y };
          const last = cur[cur.length - 1];
          // Un salto grande entre muestras es un «M» dentro del trazado.
          if (last && Math.hypot(v.x - last.x, v.y - last.y) > step * 2.5) {
            if (cur.length > 1) polys.push(cur);
            cur = [];
          }
          cur.push(v);
        }
        if (cur.length > 1) polys.push(cur);
        return { polys, closed };
      }
    } catch {
      /* Trazado sin geometría todavía: se usa el análisis de texto. */
    }
  }
  return { polys: parsePathData(d), closed };
}

/** Analizador mínimo de `d` (todas las órdenes; las curvas, por sus puntos de control). */
export function parsePathData(d: string): Vec[][] {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g) ?? [];
  const polys: Vec[][] = [];
  let cur: Vec[] = [];
  let x = 0,
    y = 0,
    sx = 0,
    sy = 0,
    cmd = "";
  let i = 0;
  const next = () => Number(tokens[i++]);
  const push = (px: number, py: number) => {
    x = px;
    y = py;
    cur.push({ x, y });
  };
  const arity: Record<string, number> = { m: 2, l: 2, h: 1, v: 1, c: 6, s: 4, q: 4, t: 2, a: 7, z: 0 };
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) cmd = tokens[i++];
    const lower = cmd.toLowerCase();
    const rel = cmd !== cmd.toUpperCase();
    if (lower === "z") {
      if (cur.length) cur.push({ x: sx, y: sy });
      x = sx;
      y = sy;
      continue;
    }
    const n = arity[lower];
    if (n === undefined || i + n > tokens.length) break;
    const v = Array.from({ length: n }, next);
    const ox = rel ? x : 0,
      oy = rel ? y : 0;
    switch (lower) {
      case "m":
        if (cur.length > 1) polys.push(cur);
        cur = [];
        push(ox + v[0], oy + v[1]);
        sx = x;
        sy = y;
        cmd = rel ? "l" : "L";
        break;
      case "l":
      case "t":
        push(ox + v[0], oy + v[1]);
        break;
      case "h":
        push(ox + v[0], y);
        break;
      case "v":
        push(x, oy + v[0]);
        break;
      case "c":
        cur.push({ x: ox + v[0], y: oy + v[1] }, { x: ox + v[2], y: oy + v[3] });
        push(ox + v[4], oy + v[5]);
        break;
      case "s":
      case "q":
        cur.push({ x: ox + v[0], y: oy + v[1] });
        push(ox + v[2], oy + v[3]);
        break;
      case "a":
        push(ox + v[5], oy + v[6]);
        break;
    }
  }
  if (cur.length > 1) polys.push(cur);
  return polys;
}

type Rgba = { r: number; g: number; b: number; a: number };
function parseColor(c: string | null | undefined): Rgba | null {
  if (!c || c === "none" || c === "transparent") return null;
  const rgb = /rgba?\(([^)]+)\)/.exec(c);
  if (rgb) {
    const [r, g, b, a = "1"] = rgb[1].split(/[\s,/]+/).filter(Boolean);
    return { r: +r, g: +g, b: +b, a: a.endsWith("%") ? parseFloat(a) / 100 : +a };
  }
  const hex = /^#([0-9a-f]{3,8})$/i.exec(c.trim());
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) h = [...h].map((ch) => ch + ch).join("");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1,
    };
  }
  if (c.startsWith("url(")) return { r: 128, g: 128, b: 128, a: 0.5 };
  return { r: 0, g: 0, b: 0, a: 1 };
}

const SKIP_ANCESTORS = "defs,clipPath,mask,marker,pattern,symbol,[data-smart-label],[data-label-ignore]";
const GEOMETRY = "path,line,polyline,polygon,rect,circle,ellipse,text,image,foreignObject,use";

type Style = { display: string; visibility: string; fill: string; stroke: string; fillOpacity: number; strokeOpacity: number; strokeWidth: number };

/**
 * Sin motor de maquetación (jsdom), `getComputedStyle` no tiene en cuenta los
 * atributos de presentación del SVG (`stroke="#000"`) y devuelve el valor inicial.
 */
const hasLayout = (el: Element) => typeof (el as SVGGraphicsElement).getBBox === "function";

/** Valor de una propiedad según el estilo en línea y los atributos, con herencia si la tiene. */
function declared(el: Element, name: string, inherits = true): string | null {
  for (let n: Element | null = el; n; n = inherits ? n.parentElement : null) {
    const own = (n as SVGElement).style?.getPropertyValue(name) || n.getAttribute(name);
    if (own && own !== "inherit") return own;
    if (n.tagName === "svg") break;
  }
  return null;
}

function styleOf(el: Element): Style {
  const view = el.ownerDocument.defaultView;
  const cs = view?.getComputedStyle ? view.getComputedStyle(el) : null;
  const attr = (name: string, css: string | undefined, fallback: string) =>
    (hasLayout(el) && css ? css : null) ?? declared(el, name) ?? fallback;
  return {
    display: cs?.display ?? "",
    visibility: cs?.visibility ?? "",
    fill: attr("fill", cs?.fill, "black"),
    stroke: attr("stroke", cs?.stroke, "none"),
    fillOpacity: parseFloat(attr("fill-opacity", cs?.fillOpacity, "1")),
    strokeOpacity: parseFloat(attr("stroke-opacity", cs?.strokeOpacity, "1")),
    strokeWidth: parseFloat(attr("stroke-width", cs?.strokeWidth, "1")) || 0,
  };
}

/** Opacidad acumulada de `el` y sus antepasados hasta el `<svg>` (0 si alguno está oculto). */
function opacityChain(el: Element, svg: SVGSVGElement, cache: Map<Element, number>): number {
  if (el === svg || !el.parentElement) return 1;
  const hit = cache.get(el);
  if (hit !== undefined) return hit;
  const view = el.ownerDocument.defaultView;
  const cs = view?.getComputedStyle ? view.getComputedStyle(el) : null;
  let own = parseFloat((hasLayout(el) && cs?.opacity) || declared(el, "opacity", false) || "1");
  if (!Number.isFinite(own)) own = 1;
  if (cs?.display === "none") own = 0;
  const value = own * opacityChain(el.parentElement, svg, cache);
  cache.set(el, value);
  return value;
}

/** Estimación de la caja de un texto sin motor de maquetación (tests, SSR). */
export function estimateTextBox(el: Element): Rect {
  const fs = num(el, "font-size", 16);
  const w = (el.textContent ?? "").length * fs * 0.5;
  const x = num(el, "x"),
    y = num(el, "y");
  const anchor = el.getAttribute("text-anchor");
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return { x: left, y: y - fs * 0.8, w, h: fs };
}

export function localBox(el: SVGGraphicsElement): Rect | null {
  if (typeof el.getBBox === "function") {
    try {
      const b = el.getBBox();
      if (b.width || b.height) return { x: b.x, y: b.y, w: b.width, h: b.height };
    } catch {
      /* Elemento sin maquetar. */
    }
  }
  if (el.tagName === "text") return estimateTextBox(el);
  if (el.tagName === "image" || el.tagName === "foreignObject" || el.tagName === "rect")
    return { x: num(el, "x"), y: num(el, "y"), w: num(el, "width"), h: num(el, "height") };
  return null;
}

const weightOf = (el: Element) => {
  const host = el.closest("[data-label-weight]");
  const w = host ? Number(host.getAttribute("data-label-weight")) : NaN;
  return Number.isFinite(w) ? w : null;
};

/** Geometría local (antes de transformar) de una figura básica. */
function shapeOf(el: Element): { polys: Vec[][]; closed: boolean } | null {
  switch (el.tagName) {
    case "line":
      return { polys: [[{ x: num(el, "x1"), y: num(el, "y1") }, { x: num(el, "x2"), y: num(el, "y2") }]], closed: false };
    case "polyline":
      return { polys: [parsePoints(el.getAttribute("points") ?? "")], closed: false };
    case "polygon": {
      const p = parsePoints(el.getAttribute("points") ?? "");
      return { polys: [p.length ? [...p, p[0]] : p], closed: true };
    }
    case "rect": {
      const x = num(el, "x"),
        y = num(el, "y"),
        w = num(el, "width"),
        h = num(el, "height");
      return { polys: [[{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }, { x, y }]], closed: true };
    }
    case "circle": {
      const r = num(el, "r");
      return { polys: [ellipse(num(el, "cx"), num(el, "cy"), r, r)], closed: true };
    }
    case "ellipse":
      return { polys: [ellipse(num(el, "cx"), num(el, "cy"), num(el, "rx"), num(el, "ry"))], closed: true };
    case "path":
      return pathPolylines(el as SVGPathElement);
  }
  return null;
}

const geometryCache = new WeakMap<Element, { sig: string; shape: { polys: Vec[][]; closed: boolean } | null }>();

function cachedShape(el: Element) {
  const sig = ["d", "points", "x", "y", "x1", "y1", "x2", "y2", "width", "height", "r", "rx", "ry", "cx", "cy"]
    .map((a) => el.getAttribute(a) ?? "")
    .join("|");
  const hit = geometryCache.get(el);
  if (hit && hit.sig === sig) return hit.shape;
  const shape = shapeOf(el);
  geometryCache.set(el, { sig, shape });
  return shape;
}

/** Área visible del `<svg>`: su `viewBox` (o su tamaño) con un pequeño margen. */
export function viewBounds(svg: SVGSVGElement): Rect {
  const vb = svg.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number);
  if (vb && vb.length === 4 && vb.every(Number.isFinite)) return { x: vb[0], y: vb[1], w: vb[2], h: vb[3] };
  return { x: 0, y: 0, w: num(svg, "width", 480), h: num(svg, "height", 320) };
}

const intersect = (a: Rect, b: Rect): Rect => {
  const x = Math.max(a.x, b.x),
    y = Math.max(a.y, b.y);
  return { x, y, w: Math.max(0, Math.min(a.x + a.w, b.x + b.w) - x), h: Math.max(0, Math.min(a.y + a.h, b.y + b.h) - y) };
};

/**
 * Área en la que el rótulo `el` se ve entero: el `viewBox`, recortado por el
 * `clip-path` rectangular de sus antepasados y por `data-label-bounds`.
 */
export function boundsFor(svg: SVGSVGElement, el: Element): Rect {
  let b = viewBounds(svg);
  for (let n: Element | null = el.parentElement; n && n !== svg; n = n.parentElement) {
    const explicit = n.getAttribute("data-label-bounds")?.trim().split(/[\s,]+/).map(Number);
    if (explicit && explicit.length === 4 && explicit.every(Number.isFinite))
      b = intersect(b, { x: explicit[0], y: explicit[1], w: explicit[2], h: explicit[3] });
    const clip = /url\(\s*["']?#([^"')]+)["']?\s*\)/.exec(n.getAttribute("clip-path") ?? "");
    if (clip) {
      const target = svg.querySelector(`[id="${CSS.escape(clip[1])}"]`);
      const shape = target?.querySelector("rect");
      if (shape && target?.children.length === 1) {
        const r = { x: num(shape, "x"), y: num(shape, "y"), w: num(shape, "width"), h: num(shape, "height") };
        b = intersect(b, mapRect(toRoot(svg, n), r));
      }
    }
  }
  const m = 2;
  return { x: b.x + m, y: b.y + m, w: Math.max(0, b.w - 2 * m), h: Math.max(0, b.h - 2 * m) };
}

/** Recoge los obstáculos de todo el `<svg>` (sin los rótulos inteligentes). */
export function collectScene(svg: SVGSVGElement, bounds: Rect): Omit<Scene, "bounds"> {
  const strokes: Stroke[] = [];
  const boxes: Box[] = [];
  const shades: Shade[] = [];
  const opacity = new Map<Element, number>();
  const boundsArea = Math.max(1, bounds.w * bounds.h);
  for (const el of svg.querySelectorAll(GEOMETRY)) {
    if (el.parentElement?.closest(SKIP_ANCESTORS) || el.matches("[data-smart-label],[data-label-ignore]")) continue;
    const st = styleOf(el);
    if (st.display === "none" || st.visibility === "hidden") continue;
    const alpha = opacityChain(el, svg, opacity);
    if (alpha < 0.05) continue;
    const m = toRoot(svg, el);
    const override = weightOf(el);
    const tag = el.tagName;
    if (tag === "text" || tag === "image" || tag === "foreignObject" || tag === "use") {
      const box = localBox(el as SVGGraphicsElement);
      if (!box || (!box.w && !box.h)) continue;
      const r = mapRect(m, box);
      if (tag !== "text" && r.w * r.h > boundsArea * 0.6) continue;
      boxes.push({ rect: r, kind: tag === "text" ? "text" : "image", weight: override ?? 1 });
      continue;
    }
    const shape = cachedShape(el);
    if (!shape) continue;
    const polys = shape.polys.map((p) => p.map((v) => apply(m, v.x, v.y))).filter((p) => p.length > 1);
    if (!polys.length) continue;
    const stroke = parseColor(st.stroke);
    const strokeAlpha = stroke ? stroke.a * st.strokeOpacity * alpha : 0;
    if (strokeAlpha > 0.05 && st.strokeWidth > 0) {
      // Trazos finos y tenues (cuadrícula) apenas estorban.
      const faint = strokeAlpha < 0.75 && st.strokeWidth <= 1.25;
      const weight = override ?? (faint ? 0.15 : Math.min(1.4, 0.6 + st.strokeWidth * 0.2));
      for (const pts of polys) strokes.push({ pts, bbox: boundingBox(pts), weight });
    }
    const fill = parseColor(st.fill);
    const fillAlpha = fill ? fill.a * st.fillOpacity * alpha : 0;
    const closed = shape.closed || tag === "circle" || tag === "ellipse" || tag === "rect" || tag === "polygon";
    if (fillAlpha > 0.05 && (closed || tag === "path")) {
      const all = polys.flat();
      const bbox = boundingBox(all);
      const area = bbox.w * bbox.h;
      if (area <= 700) boxes.push({ rect: bbox, kind: "solid", weight: override ?? 1 });
      else if (area < boundsArea * 0.6) {
        for (const poly of polys)
          shades.push({ poly, bbox: boundingBox(poly), weight: override ?? (fillAlpha > 0.6 ? 1.6 : 1) });
      }
    }
  }
  return { strokes, boxes, shades };
}
