import { Fade } from "@/components/lesson/anim/primitives";
import { arcPath, arrowHead, angleOf, polar, type Pt } from "@/components/lesson/anim/geometry";
import type { AnimBuild } from "@/components/lesson/anim/types";
import { Sprite } from "@/components/lesson/anim/sprite";
import { BenchDefs, Desk } from "@/components/lesson/bench/instruments";
import { AMBAR, AZUL, INK, SANS, SVG_CLASS, VERDE } from "@/components/lesson/bench/scenes";

/**
 * Diagramas animados descritos como datos: cada paso añade elementos (segmentos, puntos, polígonos, circunferencias,
 * arcos, textos…) sobre los de los pasos anteriores. Una diapositiva de teoría usa `anim("dt1-diagrama", { clave })`.
 */

export type Color = "azul" | "verde" | "naranja" | "amarillo" | "rojo" | "morado" | "gris" | "blanco" | "cuadricula";
/** Colores de la mesa de dibujo: tinta oscura sobre la hoja y los mismos azul, ámbar y verde de las construcciones. */
const COLOR: Record<Color, string> = {
  azul: AZUL, verde: VERDE, naranja: AMBAR, amarillo: "#b7791f", rojo: "#d64545",
  morado: "#7e57c2", gris: "#6b7480", blanco: INK, cuadricula: "#c9c4b8",
};
/** Los trazos de los diagramas se pensaron más gruesos: en la hoja se dibujan algo más finos. */
const FINO_BASE = 0.62;
const MV = { w: 620, h: 380 };
const HOJA = { x: 10, y: 10, w: 600, h: 360 };

function Texto({ x, y, size, color, anchor, rot, children }: { x: number; y: number; size: number; color: string; anchor: "start" | "middle" | "end"; rot?: number; children: string }) {
  return (
    <text x={x} y={y} transform={rot ? `rotate(${rot} ${x} ${y})` : undefined} fontSize={size} fill={color} fontWeight={700} textAnchor={anchor} style={{ fontFamily: SANS, paintOrder: "stroke", stroke: "#fbf8f0", strokeWidth: 3, strokeLinejoin: "round" }}>
      {children}
    </text>
  );
}

/** Trazo discontinuo: `true` es la línea de trazos (6 5); una cadena es un patrón propio, p. ej. de trazo y punto. */
export type Trazo = boolean | string;
const dash = (d?: Trazo) => (d === true ? "6 5" : d || undefined);

export type Item =
  | { t: "seg"; a: Pt; b: Pt; c?: Color; d?: Trazo; w?: number }
  /** Flecha; `h` es el largo de la punta (15 por defecto; las flechas de cota, más pequeñas). */
  | { t: "fl"; a: Pt; b: Pt; c?: Color; w?: number; h?: number }
  | { t: "pt"; p: Pt; n?: string; c?: Color; dx?: number; dy?: number; r?: number; s?: number }
  | { t: "poli"; p: Pt[]; c?: Color; f?: number; w?: number; d?: Trazo }
  | { t: "lin"; p: Pt[]; c?: Color; w?: number; d?: Trazo }
  | { t: "circ"; c: Pt; r: number; col?: Color; f?: number; d?: Trazo; w?: number }
  | { t: "arc"; c: Pt; r: number; a0: number; a1: number; col?: Color; w?: number }
  /** Texto; `rot` lo gira en grados alrededor de `p` (por ejemplo −90 para las cifras de las cotas verticales). */
  | { t: "txt"; p: Pt; s: string; c?: Color; size?: number; anchor?: "start" | "middle" | "end"; rot?: number }
  /** Dibujo PNG (encargo en `docs/animaciones-png/`) centrado en `c`; mientras no exista se dibujan los elementos de `alt`. */
  | { t: "img"; src: string; c: Pt; w: number; h: number; alt: Item[] };

export type Paso = {
  /** Texto del paso (admite **negrita** y $fórmulas$). */
  texto: string;
  items: Item[];
  /** Los elementos de este paso solo se ven en él. */
  solo?: boolean;
  /** Número de pasos que duran los elementos de este paso (lo auxiliar se retira cuando ya no hace falta); sin valor, se quedan hasta el final. */
  dura?: number;
  /** Elementos de este paso que se quedan hasta el final aunque el resto (`items`) sea temporal. */
  base?: Item[];
  /** Dibujo mayor que la hoja: no cuenta para el encuadre y se recorta con el borde del papel (por ejemplo, circunferencias de radio 2a). */
  recorta?: boolean;
};

export type Diagrama = {
  label: string;
  pasos: Paso[];
  beatMs?: number;
  /** Multiplica el grosor de trazos y puntos (dibujos que se leen mejor con trazo más marcado). */
  grosor?: number;
  /** Multiplica el tamaño de los rótulos. */
  letra?: number;
};

/** Escala de trazo y letra con la que se dibuja un diagrama. */
type Estilo = { g: number; l: number };

function Nodo({ it, k, e = { g: 1, l: 1 } }: { it: Item; k: number; e?: Estilo }) {
  /** El texto no crece con la ampliación del dibujo: se mantiene legible sin invadir la hoja. */
  const tx = (t: number) => t * e.l * (Math.min(k, 1.1) / k);
  const FINO = FINO_BASE * e.g;
  switch (it.t) {
    case "seg":
      return <line x1={it.a[0]} y1={it.a[1]} x2={it.b[0]} y2={it.b[1]} stroke={COLOR[it.c ?? "azul"]} strokeWidth={(it.w ?? 3) * FINO} strokeLinecap="round" strokeDasharray={dash(it.d)} />;
    case "fl": {
      const col = COLOR[it.c ?? "verde"];
      const h = it.h ?? 15;
      const fin = polar(it.b, (10 * h) / 15, angleOf(it.a, it.b) + 180);
      return (
        <g>
          <line x1={it.a[0]} y1={it.a[1]} x2={fin[0]} y2={fin[1]} stroke={col} strokeWidth={(it.w ?? 3.4) * FINO} strokeLinecap="round" />
          <polygon points={arrowHead(it.a, it.b, h * Math.sqrt(e.g))} fill={col} />
        </g>
      );
    }
    case "pt": {
      const col = COLOR[it.c ?? "blanco"];
      return (
        <g>
          <circle cx={it.p[0]} cy={it.p[1]} r={(it.r ?? 5.5) * 0.8 * Math.sqrt(e.g)} fill={col} stroke="#fbf8f0" strokeWidth={1.4} />
          {it.n ? <Texto x={it.p[0] + (it.dx ?? 12)} y={it.p[1] + (it.dy ?? -10)} size={tx(it.s ?? 21)} color={col} anchor="middle">{it.n}</Texto> : null}
        </g>
      );
    }
    case "poli": {
      const col = COLOR[it.c ?? "azul"];
      return <polygon points={it.p.map((q) => q.join(",")).join(" ")} fill={col} fillOpacity={it.f ?? 0.18} stroke={col} strokeWidth={(it.w ?? 3) * FINO} strokeLinejoin="round" strokeDasharray={dash(it.d)} />;
    }
    case "lin": {
      const col = COLOR[it.c ?? "azul"];
      return <polyline points={it.p.map((q) => q.join(",")).join(" ")} fill="none" stroke={col} strokeWidth={(it.w ?? 3) * FINO} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dash(it.d)} />;
    }
    case "circ": {
      const col = COLOR[it.col ?? "azul"];
      return <circle cx={it.c[0]} cy={it.c[1]} r={it.r} fill={col} fillOpacity={it.f ?? 0} stroke={col} strokeWidth={(it.w ?? 3) * FINO} strokeDasharray={dash(it.d)} />;
    }
    case "arc":
      return <path d={arcPath(it.c, it.r, it.a0, it.a1)} fill="none" stroke={COLOR[it.col ?? "verde"]} strokeWidth={(it.w ?? 2.8) * FINO} />;
    case "img":
      return (
        <Sprite src={it.src} x={it.c[0]} y={it.c[1]} w={it.w} h={it.h}
          fallback={<g>{it.alt.map((a, i) => <Nodo key={i} it={a} k={k} e={e} />)}</g>} />
      );
    case "txt":
      return <Texto x={it.p[0]} y={it.p[1]} size={tx(it.size ?? 21)} color={COLOR[it.c ?? "blanco"]} anchor={it.anchor ?? "middle"} rot={it.rot}>{it.s}</Texto>;
  }
}

/** Rectángulo que contiene todos los elementos del diagrama (en todos los pasos). */
function limites(def: Diagrama): { x0: number; y0: number; x1: number; y1: number } {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const l = def.letra ?? 1;
  const mete = (x: number, y: number) => {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  };
  for (const paso of def.pasos) {
    if (paso.recorta) continue;
    for (const it of [...paso.items, ...(paso.base ?? [])]) {
      switch (it.t) {
        case "seg": case "fl": mete(...it.a); mete(...it.b); break;
        case "pt": mete(it.p[0] - 8, it.p[1] - 8); mete(it.p[0] + 8 + (it.n ? 22 * l : 0), it.p[1] + 8 + (it.n ? 10 * l : 0)); break;
        case "poli": case "lin": it.p.forEach((q) => mete(...q)); break;
        case "circ": mete(it.c[0] - it.r, it.c[1] - it.r); mete(it.c[0] + it.r, it.c[1] + it.r); break;
        case "arc": for (let a = it.a0; a <= it.a1; a += 10) mete(...polar(it.c, it.r, a)); mete(...polar(it.c, it.r, it.a1)); break;
        case "img": mete(it.c[0] - it.w / 2, it.c[1] - it.h / 2); mete(it.c[0] + it.w / 2, it.c[1] + it.h / 2); break;
        case "txt": { const sz = (it.size ?? 21) * l; const w = it.s.length * sz * 0.3; const a = it.anchor ?? "middle"; const xa = a === "middle" ? it.p[0] - w : a === "end" ? it.p[0] - 2 * w : it.p[0]; mete(xa, it.p[1] - sz); mete(xa + 2 * w, it.p[1] + 6); break; }
      }
    }
  }
  return { x0, y0, x1, y1 };
}

export function construirDiagrama(def: Diagrama): AnimBuild {
  const b = limites(def);
  const w = Math.max(1, b.x1 - b.x0);
  const h = Math.max(1, b.y1 - b.y0);
  const area = { x: HOJA.x + 26, y: HOJA.y + 26, w: HOJA.w - 52, h: HOJA.h - 52 };
  const k = Math.min(area.w / w, area.h / h, 2.2);
  const tx = area.x + (area.w - w * k) / 2 - b.x0 * k;
  const ty = area.y + (area.h - h * k) / 2 - b.y0 * k;
  const e: Estilo = { g: def.grosor ?? 1, l: def.letra ?? 1 };
  const clipId = `dgclip${[...def.label].reduce((n, c) => (n * 31 + c.charCodeAt(0)) | 0, 7) >>> 0}`;
  return {
    label: def.label,
    beatMs: def.beatMs ?? 5600,
    captions: def.pasos.map((p) => p.texto),
    render: (beat) => (
      <svg viewBox={`0 0 ${MV.w} ${MV.h}`} className={SVG_CLASS} role="img" aria-label={def.label}>
        <BenchDefs />
        <Desk w={MV.w} h={MV.h} sheet={HOJA} />
        <g transform={`translate(${tx} ${ty}) scale(${k})`}>
          <clipPath id={clipId}>
            <rect x={(HOJA.x - tx) / k} y={(HOJA.y - ty) / k} width={HOJA.w / k} height={HOJA.h / k} />
          </clipPath>
          {def.pasos.map((paso, n) => (paso.base ? (
            <Fade key={`b${n}`} show={n <= beat}>
              <g>{paso.base.map((it, i) => <Nodo key={i} it={it} k={k} e={e} />)}</g>
            </Fade>
          ) : null))}
          {def.pasos.map((paso, n) => (
            <Fade key={n} show={n <= beat && (!paso.solo || n === beat) && (paso.dura === undefined || beat < n + paso.dura)}>
              <g clipPath={paso.recorta ? `url(#${clipId})` : undefined}>
                {paso.items.map((it, i) => <Nodo key={i} it={it} k={k} e={e} />)}
              </g>
            </Fade>
          ))}
        </g>
      </svg>
    ),
  };
}

/* ───────────── Ayudas para escribir diagramas ───────────── */

export const seg = (a: Pt, b: Pt, c?: Color, d?: Trazo, w?: number): Item => ({ t: "seg", a, b, c, d, w });
export const fl = (a: Pt, b: Pt, c?: Color, w?: number): Item => ({ t: "fl", a, b, c, w });
export const pt = (p: Pt, n?: string, c?: Color, dx?: number, dy?: number): Item => ({ t: "pt", p, n, c, dx, dy });
export const poli = (p: Pt[], c?: Color, f?: number, d?: Trazo): Item => ({ t: "poli", p, c, f, d });
export const lin = (p: Pt[], c?: Color, d?: Trazo, w?: number): Item => ({ t: "lin", p, c, d, w });
export const circ = (c: Pt, r: number, col?: Color, f?: number, d?: Trazo): Item => ({ t: "circ", c, r, col, f, d });
export const arc = (c: Pt, r: number, a0: number, a1: number, col?: Color, w?: number): Item => ({ t: "arc", c, r, a0, a1, col, w });
export const img = (src: string, c: Pt, w: number, h: number, alt: Item[]): Item => ({ t: "img", src, c, w, h, alt });
export const txt = (p: Pt, s: string, c?: Color, size?: number, anchor?: "start" | "middle" | "end", rot?: number): Item => ({ t: "txt", p, s, c, size, anchor, rot });
/** Punto a distancia `r` de `c` en la dirección `deg` (antihoraria, y hacia arriba). */
export const pol = (c: Pt, r: number, deg: number): Pt => polar(c, r, deg);
export const suma = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
export const resta = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
export const medio = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
export const lerp2 = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const gira = (p: Pt, c: Pt, deg: number): Pt => {
  const r = (deg * Math.PI) / 180;
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  return [c[0] + dx * Math.cos(r) + dy * Math.sin(r), c[1] - dx * Math.sin(r) + dy * Math.cos(r)];
};
export const homo = (p: Pt, c: Pt, k: number): Pt => [c[0] + k * (p[0] - c[0]), c[1] + k * (p[1] - c[1])];
export type { Pt };
