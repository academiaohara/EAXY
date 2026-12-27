"use client";

import type { ReactNode } from "react";
import { hsub } from "../svg-sub";
import { Segmento, Rotulo, ejes, type Area, type Ejes } from "../uni-calc/grafica";
import { CAL, T, q, tinte } from "./dibujo";
import { cantidad, type CurvaQ } from "./tema1";

/**
 * Piezas de dibujo del Tema 1 de Empresa: la gráfica de un mercado (precio en vertical, cantidad en horizontal), sus
 * rectas de demanda y oferta, y rótulos con subíndices.
 */

type TxProps = { x: number; y: number; children: ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean };
/** Rótulo con subíndices (`Q_d`). */
export const Tx = ({ children, size = 17, ...p }: TxProps) => <T {...p} size={size}>{hsub(children)}</T>;

/** Tarjeta con uno o varios renglones. */
export function Caja({ x, y, w, lines, color = CAL.axis, size = 17 }: { x: number; y: number; w: number; lines: string[]; color?: string; size?: number }) {
  const lh = size + 5;
  return (
    <g>
      <rect x={x} y={y} width={w} height={lines.length * lh + 10} rx={8} fill={tinte(color)} stroke={color} strokeWidth={1.4} />
      {lines.map((l, k) => <Tx key={l} x={x + w / 2} y={y + size + 2 + k * lh} size={size} bold={k === 0} color={color}>{l}</Tx>)}
    </g>
  );
}

/** Flecha de varios tramos, con la punta en el último punto. */
export function Quiebra({ pts, color, dashed = false, width = 2.6 }: { pts: readonly (readonly [number, number])[]; color: string; dashed?: boolean; width?: number }) {
  const [a, b] = [pts[pts.length - 2]!, pts[pts.length - 1]!];
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const [u, v] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const g = 10;
  const fin = [b[0] - u * (g - 2), b[1] - v * (g - 2)];
  return (
    <g>
      <polyline points={[...pts.slice(0, -1), fin].map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dashed ? "7 5" : undefined} />
      <polygon points={`${b[0]},${b[1]} ${q(b[0] - u * g - v * 5.5)},${q(b[1] - v * g + u * 5.5)} ${q(b[0] - u * g + v * 5.5)},${q(b[1] - v * g - u * 5.5)}`} fill={color} />
    </g>
  );
}

const AREA: Area = { left: 46, right: 448, top: 28, bottom: 282 };
const miles = (v: number) => String(v).replace("-", "−").replace(".", ",").replace(/^(\d{2,})(\d{3})$/, "$1\u00A0$2");

/** Ejes de un mercado. Las marcas se eligen: solo las que se usan en el dibujo. */
export function Mercado({ label, qMax, pMax, marcasQ = [], marcasP = [], area = AREA, interactive = false, children }: {
  label: string;
  qMax: number;
  pMax: number;
  marcasQ?: readonly number[];
  marcasP?: readonly number[];
  area?: Area;
  interactive?: boolean;
  children: (e: Ejes) => ReactNode;
}) {
  const e = ejes({ xMin: 0, xMax: qMax, yMin: 0, yMax: pMax }, area);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role={interactive ? "group" : "img"} aria-label={label} {...(interactive ? { "data-notebook-interactive": "true" } : {})}>
      <title>{label}</title>
      <path d={`M ${e.left} ${e.top - 6} V ${e.bottom} H ${e.right + 6}`} fill="none" stroke={CAL.axis} strokeWidth={1.6} />
      <polygon points={`${e.left},${e.top - 14} ${e.left - 4.5},${e.top - 4} ${e.left + 4.5},${e.top - 4}`} fill={CAL.axis} />
      <polygon points={`${e.right + 14},${e.bottom} ${e.right + 4},${e.bottom - 4.5} ${e.right + 4},${e.bottom + 4.5}`} fill={CAL.axis} />
      <T x={e.left - 18} y={e.top - 2} size={19} bold color={CAL.axis}>P</T>
      <T x={e.right + 14} y={e.bottom + 20} size={19} bold color={CAL.axis}>Q</T>
      {marcasQ.map((v) => (
        <g key={`q${v}`}>
          <path d={`M ${q(e.X(v))} ${e.bottom - 3} v 6`} stroke={CAL.axis} strokeWidth={1.3} />
          <T x={q(e.X(v))} y={e.bottom + 20} size={16} color={CAL.axis}>{miles(v)}</T>
        </g>
      ))}
      {marcasP.map((v) => (
        <g key={`p${v}`}>
          <path d={`M ${e.left - 3} ${q(e.Y(v))} h 6`} stroke={CAL.axis} strokeWidth={1.3} />
          <T x={e.left - 7} y={q(e.Y(v)) + 5} size={16} anchor="end" color={CAL.axis}>{miles(v)}</T>
        </g>
      ))}
      {children(e)}
    </svg>
  );
}

/** Recta de demanda o de oferta entre dos precios, con su nombre junto al precio `en`. */
export function Linea({ e, c, p0, p1, color, n, en = p1, dx = 0, dy = 0, dashed = false, width = 3, opacity = 1 }: {
  e: Ejes;
  c: CurvaQ;
  p0: number;
  p1: number;
  color: string;
  n?: string;
  en?: number;
  dx?: number;
  dy?: number;
  dashed?: boolean;
  width?: number;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <Segmento e={e} a={[cantidad(c, p0), p0]} b={[cantidad(c, p1), p1]} color={color} width={width} dashed={dashed} />
      {n && <Rotulo e={e} x={cantidad(c, en)} y={en} dx={dx} dy={dy} color={color} size={18} bold>{n}</Rotulo>}
    </g>
  );
}

/** Líneas de puntos de un punto (cantidad; precio) a los dos ejes. */
export function Guias({ e, x, p, color = CAL.muted, soloQ = false }: { e: Ejes; x: number; p: number; color?: string; soloQ?: boolean }) {
  return (
    <g>
      {!soloQ && <Segmento e={e} a={[0, p]} b={[x, p]} color={color} width={1.6} dashed />}
      <Segmento e={e} a={[x, p]} b={[x, 0]} color={color} width={1.6} dashed />
    </g>
  );
}

/** Muñeco de tinta plana, para contar personas. */
export function Muneco({ x, y, color, s = 1 }: { x: number; y: number; color: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -8 20 V 6 Q -8 -2 0 -2 Q 8 -2 8 6 V 20 Z" fill={tinte(color)} stroke={color} strokeWidth={1.7} strokeLinejoin="round" />
      <circle cy={-10} r={6.5} fill={tinte(color)} stroke={color} strokeWidth={1.7} />
    </g>
  );
}
