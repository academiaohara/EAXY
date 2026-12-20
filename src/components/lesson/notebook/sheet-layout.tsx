"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { ChevronDown, ChevronUp, Maximize2, Minimize2, Undo2 } from "lucide-react";

/*
 * Disposición de la hoja, elegida con unos botones arriba a la derecha: el reparto de siempre, más sitio para el texto,
 * solo el texto, solo el dibujo o el dibujo en una ventana flotante que se mueve y se amplía encima del texto.
 *
 * La elección es del alumno, no de la lección: vale para todas las libretas y se guarda en el navegador. Las lecciones
 * no cambian: siguen escribiendo `<div className="nb-columns">` con el texto y el dibujo; la carcasa pone en la hoja
 * `data-layout` y las reglas de `notebook.css` hacen el resto. Solo afecta a las columnas de texto + dibujo, no a
 * «Cómo se calcula» (`.nb-worked`).
 */

export const LAYOUT_STORAGE_KEY = "eaxy:notebook:layout";

export const LAYOUTS = ["normal", "texto", "solo-texto", "solo-dibujo", "flotante"] as const;
export type SheetLayout = (typeof LAYOUTS)[number];

/** Posición y tamaño de la ventana flotante, en píxeles respecto a la hoja (el cuerpo, sin la barra). */
export type FloatBox = { x: number; y: number; w: number; h: number };

const BAR_H = 28;
const MIN_W = 220;
const MIN_H = 140;
const EDGE = 8;

/** Asas para estirar la ventana flotante: los cuatro lados y las cuatro esquinas (`h`/`v`: qué lado mueve, −1 izquierda/arriba). */
const HANDLES = [
  { dir: "n", h: 0, v: -1 },
  { dir: "s", h: 0, v: 1 },
  { dir: "e", h: 1, v: 0 },
  { dir: "w", h: -1, v: 0 },
  { dir: "ne", h: 1, v: -1 },
  { dir: "nw", h: -1, v: -1 },
  { dir: "se", h: 1, v: 1 },
  { dir: "sw", h: -1, v: 1 },
] as const;
type Handle = (typeof HANDLES)[number];

/** `restore`: tamaño y sitio de la ventana antes de maximizarla (`null` si no está maximizada). */
type State = { layout: SheetLayout; box: FloatBox | null; minimized: boolean; restore: FloatBox | null };

const listeners = new Set<() => void>();
let lastRaw: string | null | undefined;
let state: State = { layout: "normal", box: null, minimized: false, restore: null };
const SERVER_STATE: State = { layout: "normal", box: null, minimized: false, restore: null };
const notify = () => listeners.forEach((listener) => listener());

const isLayout = (value: unknown): value is SheetLayout =>
  typeof value === "string" && (LAYOUTS as readonly string[]).includes(value);

/** Estado actual; la disposición se lee del navegador (otra pestaña puede haberla cambiado). */
export function readLayoutState(): State {
  try {
    const raw = window.localStorage.getItem(LAYOUT_STORAGE_KEY);
    if (raw !== lastRaw) {
      lastRaw = raw;
      const layout = isLayout(raw) ? raw : "normal";
      if (layout !== state.layout) state = { ...state, layout };
    }
  } catch {
    /* Sin almacenamiento (navegación privada): se queda lo que haya en memoria. */
  }
  return state;
}

export function writeLayout(layout: SheetLayout) {
  // Al salir de la ventana flotante se olvida si estaba minimizada o maximizada: la próxima vez sale con su tamaño.
  state =
    layout === "flotante"
      ? { ...state, layout }
      : { ...state, layout, minimized: false, box: state.restore ?? state.box, restore: null };
  try {
    if (layout === "normal") window.localStorage.removeItem(LAYOUT_STORAGE_KEY);
    else window.localStorage.setItem(LAYOUT_STORAGE_KEY, layout);
    lastRaw = window.localStorage.getItem(LAYOUT_STORAGE_KEY);
  } catch {
    /* Ídem. */
  }
  notify();
}

/** La ventana flotante solo vive mientras la libreta está abierta: no se guarda. */
function setFloat(patch: Partial<Pick<State, "box" | "minimized" | "restore">>) {
  state = { ...state, ...patch };
  notify();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LAYOUT_STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSheetLayout() {
  return useSyncExternalStore(subscribe, readLayoutState, () => SERVER_STATE);
}

/**
 * Atributos de la hoja que aplican la disposición (ver `.nb-sheet[data-layout]` en `notebook.css`). Van como props de
 * la hoja, así una hoja nueva sale ya con la disposición elegida.
 */
export function layoutSheetProps({ layout, box, minimized }: State) {
  if (layout === "normal") return {};
  if (layout !== "flotante") return { "data-layout": layout };
  // Recién abierta la libreta aún no hay ventana: la hoja sale como siempre hasta que `SheetLayoutBar` la coloca.
  if (!box) return {};
  return {
    "data-layout": layout,
    "data-float-minimized": minimized ? "" : undefined,
    style: {
      "--nb-fx": `${box.x}px`,
      "--nb-fy": `${box.y}px`,
      "--nb-fw": `${box.w}px`,
      "--nb-fh": `${box.h}px`,
    } as CSSProperties,
  };
}

/** ¿La hoja tiene columnas de texto + dibujo? (dos hijos y el segundo no es «Cómo se calcula»). */
function hasTwoColumns(sheet: HTMLElement) {
  return Array.from(sheet.querySelectorAll(".nb-columns")).some(
    (columns) => columns.children.length === 2 && !columns.lastElementChild?.classList.contains("nb-worked"),
  );
}

/** `top`: por encima de esta altura no entra la ventana (debajo de los botones de disposición). */
type Size = { width: number; height: number; top?: number };

/**
 * Sitio para la ventana: la hoja menos la barra de pasos de abajo (anterior, reproducir, siguiente) y los botones de
 * disposición de arriba, que nunca tapa.
 */
const sheetSize = (sheet: HTMLElement): Size => {
  const rect = sheet.getBoundingClientRect();
  const controls = sheet.querySelector(":scope > .nb-beats")?.getBoundingClientRect();
  const bottom = controls && controls.height > 0 ? controls.top - rect.top : rect.height;
  const buttons = sheet.querySelector(":scope > .nb-layouts")?.getBoundingClientRect();
  const top = buttons && buttons.height > 0 ? buttons.bottom - rect.top : 0;
  return { width: rect.width, height: bottom, top };
};

/** La ventana entera (barra incluida) queda dentro de la hoja, entre los botones de arriba y la barra de abajo. */
export function clampBox(box: FloatBox, size: Size): FloatBox {
  const top = size.top ?? 0;
  const w = Math.max(MIN_W, Math.min(box.w, size.width - 2 * EDGE));
  const h = Math.max(MIN_H, Math.min(box.h, size.height - top - BAR_H - 2 * EDGE));
  return {
    w,
    h,
    x: Math.max(EDGE, Math.min(box.x, size.width - w - EDGE)),
    y: Math.max(top + EDGE + BAR_H, Math.min(box.y, size.height - h - EDGE)),
  };
}

/** Ventana maximizada: todo el sitio libre de la hoja (`clampBox` la recorta a lo que cabe). */
const maxBox = (size: Size): FloatBox => clampBox({ x: 0, y: 0, w: Infinity, h: Infinity }, size);

/** Al abrirla por primera vez: abajo a la derecha (el texto empieza arriba), con el ancho de casi media hoja. */
function initialBox(size: Size): FloatBox {
  const w = size.width * 0.46;
  const h = w * 0.68;
  return clampBox({ w, h, x: size.width - w - 24, y: size.height - h - 12 }, size);
}

/* Iconos de cada disposición: la hoja con renglones (texto) y un recuadro relleno (dibujo). */
const lines = (x1: number, x2: number) => (
  <g strokeLinecap="round">
    {[4, 6.5, 9].map((y) => (
      <line key={y} x1={x1} x2={y === 9 ? x1 + (x2 - x1) * 0.6 : x2} y1={y} y2={y} />
    ))}
  </g>
);
const pic = (x: number, y: number, w: number, h: number) => (
  <rect x={x} y={y} width={w} height={h} rx={0.8} fill="currentColor" fillOpacity={0.28} />
);
const ICONS: Record<SheetLayout, ReactNode> = {
  normal: (
    <>
      {lines(2.5, 6)}
      {pic(8, 2.5, 7.5, 8)}
    </>
  ),
  texto: (
    <>
      {lines(2.5, 9.5)}
      {pic(11.5, 2.5, 4, 8)}
    </>
  ),
  "solo-texto": lines(2.5, 15.5),
  "solo-dibujo": pic(2.5, 2.5, 13, 8),
  flotante: (
    <>
      {lines(2.5, 15.5)}
      <rect x={9} y={5.5} width={7} height={5.5} rx={0.8} fill="var(--nb-paper, #fff)" />
      {pic(9, 5.5, 7, 5.5)}
    </>
  ),
};

const LABELS: Record<SheetLayout, string> = {
  normal: "Texto y dibujo (como viene la hoja)",
  texto: "Más sitio para el texto",
  "solo-texto": "Solo el texto",
  "solo-dibujo": "Solo el dibujo",
  flotante: "Dibujo en una ventana flotante",
};

/**
 * Botones de disposición (arriba a la derecha de la hoja) y, en «flotante», la barra y el asa de la ventana del dibujo.
 * Va dentro de la hoja (`sheet`), después del contenido.
 */
export function SheetLayoutBar({
  sheet,
  watch,
}: {
  sheet: RefObject<HTMLElement | null>;
  /** Cambia cuando cambia lo que se ve (hoja, paso): se vuelve a mirar si la hoja tiene dos columnas. */
  watch: unknown;
}) {
  const current = useSheetLayout();
  const { layout, box, minimized, restore } = current;
  const maximized = restore !== null;
  const [eligible, setEligible] = useState(false);
  const drag = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const resize = useRef<{ id: number; x: number; y: number; start: FloatBox; handle: Handle } | null>(null);

  // Las piezas de la hoja se montan un momento después: se mira al abrirla y cada vez que cambia su contenido.
  useEffect(() => {
    const root = sheet.current;
    if (!root) return;
    const check = () => {
      const found = hasTwoColumns(root);
      setEligible(found);
      if (found && state.layout === "flotante" && !state.box) setFloat({ box: initialBox(sheetSize(root)) });
    };
    const settle = [0, 60, 250].map((ms) => window.setTimeout(check, ms));
    const mutations = new MutationObserver(check);
    mutations.observe(root, { childList: true, subtree: true });
    return () => {
      settle.forEach((timer) => window.clearTimeout(timer));
      mutations.disconnect();
    };
  }, [sheet, watch]);

  // Si la hoja encoge (ventana del navegador más pequeña), la ventana flotante sigue dentro.
  useEffect(() => {
    if (layout !== "flotante") return;
    const onResize = () => {
      const root = sheet.current;
      if (!root || !state.box) return;
      const size = sheetSize(root);
      setFloat({ box: state.restore ? maxBox(size) : clampBox(state.box, size) });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [layout, sheet]);

  if (!eligible) return null;

  const choose = (next: SheetLayout) => {
    const root = sheet.current;
    if (next === "flotante" && root) {
      const size = sheetSize(root);
      setFloat({ box: state.box ? clampBox(state.box, size) : initialBox(size), minimized: false });
    }
    writeLayout(next);
  };

  /** Maximizar ocupa todo el sitio libre de la hoja; reducir la devuelve al tamaño y sitio de antes. */
  const toggleMax = () => {
    const root = sheet.current;
    if (!root || !state.box) return;
    const size = sheetSize(root);
    if (state.restore) setFloat({ box: clampBox(state.restore, size), restore: null, minimized: false });
    else setFloat({ restore: state.box, box: maxBox(size), minimized: false });
  };

  const local = (event: ReactPointerEvent) => {
    const root = sheet.current!;
    const rect = root.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, size: sheetSize(root) };
  };
  const onBarDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!box || maximized || event.button !== 0 || (event.target as HTMLElement).closest("button")) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const p = local(event);
    drag.current = { id: event.pointerId, dx: p.x - box.x, dy: p.y - box.y };
  };
  const onBarMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId || !state.box) return;
    const p = local(event);
    setFloat({ box: clampBox({ ...state.box, x: p.x - d.dx, y: p.y - d.dy }, p.size) });
  };
  const onGripDown = (handle: Handle) => (event: ReactPointerEvent<HTMLSpanElement>) => {
    if (!box || event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const p = local(event);
    resize.current = { id: event.pointerId, x: p.x, y: p.y, start: box, handle };
  };
  /** Estira desde el asa cogida; el lado opuesto se queda quieto. */
  const onGripMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const r = resize.current;
    if (!r || r.id !== event.pointerId || !state.box) return;
    const p = local(event);
    const { start, handle } = r;
    const w = handle.h === 0 ? start.w : Math.max(MIN_W, start.w + handle.h * (p.x - r.x));
    const h = handle.v === 0 ? start.h : Math.max(MIN_H, start.h + handle.v * (p.y - r.y));
    const x = handle.h === -1 ? start.x + start.w - w : start.x;
    const y = handle.v === -1 ? start.y + start.h - h : start.y;
    setFloat({ box: clampBox({ x, y, w, h }, p.size) });
  };
  const endResize = () => (resize.current = null);

  return (
    <>
      <div className="nb-layouts" role="group" aria-label="Disposición de la hoja" data-testid="notebook-layouts">
        {LAYOUTS.map((option) => (
          <button
            key={option}
            type="button"
            className="nb-layout-btn"
            data-option={option}
            data-tooltip={LABELS[option]}
            aria-pressed={layout === option}
            aria-label={LABELS[option]}
            onClick={() => choose(option)}
            data-testid={`notebook-layout-${option}`}
          >
            <svg viewBox="0 0 18 13" width="27" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.2}>
              <rect x={0.6} y={0.6} width={16.8} height={11.8} rx={1.8} />
              {ICONS[option]}
            </svg>
          </button>
        ))}
      </div>
      {layout === "flotante" && box && (
        <>
          <div
            className="nb-float-bar"
            style={{ left: box.x, top: box.y - BAR_H, width: box.w, height: BAR_H }}
            onPointerDown={onBarDown}
            onPointerMove={onBarMove}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            onDoubleClick={(event) => {
              if (!(event.target as HTMLElement).closest("button")) toggleMax();
            }}
            data-maximized={maximized || undefined}
            data-notebook-interactive="true"
            data-testid="notebook-float-bar"
          >
            <span className="nb-float-title">Dibujo</span>
            <button
              type="button"
              className="nb-float-btn"
              onClick={() => setFloat({ minimized: !minimized })}
              aria-label={minimized ? "Mostrar el dibujo" : "Minimizar el dibujo"}
              title={minimized ? "Mostrar" : "Minimizar"}
            >
              {minimized ? <ChevronDown size={14} aria-hidden /> : <ChevronUp size={14} aria-hidden />}
            </button>
            <button
              type="button"
              className="nb-float-btn"
              onClick={toggleMax}
              aria-label={maximized ? "Reducir la ventana del dibujo" : "Maximizar la ventana del dibujo"}
              title={maximized ? "Reducir" : "Maximizar"}
              data-testid="notebook-float-maximize"
            >
              {maximized ? <Minimize2 size={13} aria-hidden /> : <Maximize2 size={13} aria-hidden />}
            </button>
            <button
              type="button"
              className="nb-float-btn"
              onClick={() => writeLayout("normal")}
              aria-label="Devolver el dibujo a su columna"
              title="Devolver a su sitio"
              data-testid="notebook-float-restore"
            >
              <Undo2 size={14} aria-hidden />
            </button>
          </div>
          {!minimized &&
            !maximized &&
            HANDLES.map((handle) => (
              <span
                key={handle.dir}
                className={handle.dir === "se" ? "nb-float-edge nb-float-grip" : "nb-float-edge"}
                data-dir={handle.dir}
                style={{
                  left: handle.h === -1 ? box.x - 5 : handle.h === 1 ? box.x + box.w - (handle.v === 0 ? 5 : 11) : box.x + 12,
                  top: handle.v === -1 ? box.y - BAR_H - 5 : handle.v === 1 ? box.y + box.h - (handle.h === 0 ? 5 : 11) : box.y - BAR_H + 12,
                  width: handle.h === 0 ? box.w - 24 : handle.v === 0 ? 10 : 16,
                  height: handle.v === 0 ? box.h + BAR_H - 24 : handle.h === 0 ? 10 : 16,
                }}
                aria-hidden
                data-notebook-interactive="true"
                data-testid={`notebook-float-resize-${handle.dir}`}
                onPointerDown={onGripDown(handle)}
                onPointerMove={onGripMove}
                onPointerUp={endResize}
                onPointerCancel={endResize}
              />
            ))}
        </>
      )}
    </>
  );
}

/*
 * «Cómo se calcula» con un modelo lineal (`LinearModel`) y su desarrollo (`WorkedSteps`): unos botones arriba a la
 * derecha para ver solo el modelo, solo los pasos o los dos a la vez. Como la disposición, es del alumno y se guarda en
 * el navegador; la hoja lleva `data-model-view` y las reglas de `notebook.css` ocultan la otra columna.
 */

export const MODEL_VIEW_STORAGE_KEY = "eaxy:notebook:model-view";
export const MODEL_VIEWS = ["mixto", "modelo", "pasos"] as const;
export type ModelView = (typeof MODEL_VIEWS)[number];

const modelViewListeners = new Set<() => void>();
const isModelView = (value: unknown): value is ModelView =>
  typeof value === "string" && (MODEL_VIEWS as readonly string[]).includes(value);

function readModelView(): ModelView {
  try {
    const raw = window.localStorage.getItem(MODEL_VIEW_STORAGE_KEY);
    return isModelView(raw) ? raw : "mixto";
  } catch {
    return "mixto";
  }
}

function writeModelView(view: ModelView) {
  try {
    if (view === "mixto") window.localStorage.removeItem(MODEL_VIEW_STORAGE_KEY);
    else window.localStorage.setItem(MODEL_VIEW_STORAGE_KEY, view);
  } catch {
    /* Sin almacenamiento: no se recuerda, pero la hoja cambia igual. */
  }
  modelViewListeners.forEach((listener) => listener());
}

function subscribeModelView(listener: () => void) {
  modelViewListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === MODEL_VIEW_STORAGE_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    modelViewListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** ¿La hoja es un «Cómo se calcula» con un modelo en los datos y el desarrollo al lado? */
function hasModelAndSteps(sheet: HTMLElement) {
  return Array.from(sheet.querySelectorAll(".nb-columns")).some(
    (columns) => columns.querySelector(":scope > .nb-worked") && columns.firstElementChild?.querySelector(".nb-model"),
  );
}

const MODEL_VIEW_ICONS: Record<ModelView, ReactNode> = {
  mixto: (
    <>
      {lines(2.5, 8)}
      <line x1={10.2} x2={10.2} y1={2.5} y2={10.5} strokeOpacity={0.45} />
      {lines(12, 15.5)}
    </>
  ),
  modelo: lines(2.5, 15.5),
  pasos: (
    <g strokeLinecap="round">
      {[3.5, 6.5, 9.5].map((y) => (
        <g key={y}>
          <circle cx={3.6} cy={y} r={0.9} fill="currentColor" stroke="none" />
          <line x1={6} x2={y === 9.5 ? 11.5 : 15.5} y1={y} y2={y} />
        </g>
      ))}
    </g>
  ),
};

const MODEL_VIEW_LABELS: Record<ModelView, string> = {
  mixto: "Modelo y pasos",
  modelo: "Solo el modelo",
  pasos: "Solo los pasos",
};

/** Botones de modelo / pasos / mixto, arriba a la derecha; solo salen en las hojas con modelo y desarrollo. */
export function ModelViewBar({ sheet, watch }: { sheet: RefObject<HTMLElement | null>; watch: unknown }) {
  const view = useSyncExternalStore(subscribeModelView, readModelView, () => "mixto" as ModelView);
  const [eligible, setEligible] = useState(false);

  useEffect(() => {
    const root = sheet.current;
    if (!root) return;
    const check = () => setEligible(hasModelAndSteps(root));
    const settle = [0, 60, 250].map((ms) => window.setTimeout(check, ms));
    const mutations = new MutationObserver(check);
    mutations.observe(root, { childList: true, subtree: true });
    return () => {
      settle.forEach((timer) => window.clearTimeout(timer));
      mutations.disconnect();
    };
  }, [sheet, watch]);

  // La hoja se vuelve a montar al cambiar de página: se le pone la vista cada vez.
  useEffect(() => {
    const root = sheet.current;
    if (!root) return;
    if (eligible && view !== "mixto") root.setAttribute("data-model-view", view);
    else root.removeAttribute("data-model-view");
  }, [sheet, watch, eligible, view]);

  if (!eligible) return null;
  return (
    <div className="nb-layouts" role="group" aria-label="Qué ver: modelo o pasos" data-testid="notebook-model-view">
      {MODEL_VIEWS.map((option) => (
        <button
          key={option}
          type="button"
          className="nb-layout-btn"
          data-option={option}
          data-tooltip={MODEL_VIEW_LABELS[option]}
          aria-pressed={view === option}
          aria-label={MODEL_VIEW_LABELS[option]}
          onClick={() => writeModelView(option)}
          data-testid={`notebook-model-view-${option}`}
        >
          <svg viewBox="0 0 18 13" width="27" height="20" aria-hidden fill="none" stroke="currentColor" strokeWidth={1.2}>
            <rect x={0.6} y={0.6} width={16.8} height={11.8} rx={1.8} />
            {MODEL_VIEW_ICONS[option]}
          </svg>
        </button>
      ))}
    </div>
  );
}
