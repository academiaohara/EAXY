"use client";

import type { ReactNode } from "react";
import { C } from "../kit";

/** Escala de unos ejes: de unidades a píxeles del dibujo. */
export type Axes = { X: (v: number) => number; Y: (v: number) => number; x0: number; x1: number; y0: number; y1: number };

/** Rótulo del eje con coma decimal y signo menos tipográfico. */
const minus = (v: number) => {
  const r = Math.round(v * 1000) / 1000;
  const t = String(Math.abs(r)).replace(".", ",");
  return r < 0 ? `−${t}` : t;
};

/**
 * Ejes cartesianos con cuadrícula en [x0, x1] × [y0, y1] para las figuras de
 * los ejercicios. `step` es cada cuántas unidades se rotula el eje; `sx` y
 * `sy`, cuántas unidades vale cada cuadro.
 */
export function Ejes({
  x0,
  x1,
  y0,
  y1,
  label,
  interactive = false,
  step = 1,
  sx = 1,
  sy = 1,
  children,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  label: string;
  interactive?: boolean;
  step?: number;
  sx?: number;
  sy?: number;
  children: (a: Axes) => ReactNode;
}) {
  const W = 400,
    H = 280,
    L = 50,
    T = 14;
  const ux = W / (x1 - x0),
    uy = H / (y1 - y0);
  const X = (v: number) => L + (v - x0) * ux,
    Y = (v: number) => T + (y1 - v) * uy;
  const nx = Math.round((x1 - x0) / sx),
    ny = Math.round((y1 - y0) / sy);
  return (
    <svg className="nb-graph" viewBox={`0 0 480 ${T + H + 26}`} role={interactive ? "group" : "img"} aria-label={label}>
      {Array.from({ length: nx + 1 }, (_, i) => (
        <line key={`v${i}`} x1={X(x0 + i * sx)} x2={X(x0 + i * sx)} y1={Y(y0)} y2={Y(y1)} stroke={C.muted} strokeOpacity={0.2} />
      ))}
      {Array.from({ length: ny + 1 }, (_, i) => (
        <line key={`h${i}`} x1={X(x0)} x2={X(x1)} y1={Y(y0 + i * sy)} y2={Y(y0 + i * sy)} stroke={C.muted} strokeOpacity={0.2} />
      ))}
      {y0 <= 0 && y1 >= 0 && <line x1={X(x0)} x2={X(x1)} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={1.6} />}
      {x0 <= 0 && x1 >= 0 && <line x1={X(0)} x2={X(0)} y1={Y(y0)} y2={Y(y1)} stroke={C.ink} strokeWidth={1.6} />}
      {Array.from({ length: nx + 1 }, (_, i) => x0 + i * sx)
        .filter((v) => v !== 0 && Math.abs(v / (step * sx) - Math.round(v / (step * sx))) < 1e-9)
        .map((v) => (
          <text key={`tx${v}`} x={X(v)} y={Y(Math.max(y0, Math.min(0, y1))) + 16} textAnchor="middle" fontSize={12} fill={C.muted}>
            {minus(v)}
          </text>
        ))}
      {Array.from({ length: ny + 1 }, (_, i) => y0 + i * sy)
        .filter((v) => v !== 0 && Math.abs(v / (step * sy) - Math.round(v / (step * sy))) < 1e-9)
        .map((v) => (
          <text key={`ty${v}`} x={X(Math.max(x0, Math.min(0, x1))) - 8} y={Y(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
            {minus(v)}
          </text>
        ))}
      {children({ X, Y, x0, x1, y0, y1 })}
    </svg>
  );
}

/** Gráfica de y = f(x) entre `from` y `to`, trazada hasta la fracción `k`. */
export function Curve({
  a,
  f,
  from,
  to,
  k = 1,
  color = C.curve,
  dashed = false,
}: {
  a: Axes;
  f: (x: number) => number;
  from: number;
  to: number;
  k?: number;
  color?: string;
  dashed?: boolean;
}) {
  const end = from + (to - from) * k;
  const n = 120;
  // Solo se dibuja la parte que cae dentro de los ejes.
  let d = "";
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const x = from + ((end - from) * i) / n;
    const y = f(x);
    const inside = Number.isFinite(y) && y >= a.y0 - 1e-9 && y <= a.y1 + 1e-9;
    if (inside) {
      d += `${pen ? "L" : "M"}${a.X(x).toFixed(1)},${a.Y(y).toFixed(1)} `;
      pen = true;
    } else pen = false;
  }
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2.6}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dashed ? "7 5" : undefined}
    />
  );
}

/** Punto con rótulo opcional. */
export function Dot({ a, x, y, color = C.point, label, hollow = false }: { a: Axes; x: number; y: number; color?: string; label?: string; hollow?: boolean }) {
  return (
    <g>
      <circle cx={a.X(x)} cy={a.Y(y)} r={6} fill={hollow ? "#fffef7" : color} stroke={hollow ? color : "#fffef7"} strokeWidth={2} />
      {label && (
        <text x={a.X(x) + 10} y={a.Y(y) - 8} fontSize={14} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}
