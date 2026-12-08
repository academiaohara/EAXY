"use client";

import { C } from "../kit";

/**
 * Ejes cartesianos sobre cuadrícula. El origen (valor 0, 0) está en (ox, oy) y
 * cada unidad mide `ux` × `uy` píxeles. Se dibuja de x0 a x1 y de y0 a y1.
 */
export const plane = (ux: number, uy: number, ox: number, oy: number) => ({
  px: (x: number) => Math.round((ox + x * ux) * 100) / 100,
  py: (y: number) => Math.round((oy - y * uy) * 100) / 100,
  unx: (p: number) => (p - ox) / ux,
  uny: (p: number) => (oy - p) / uy,
});

export function Axes({
  ux,
  uy = ux,
  ox,
  oy,
  x0,
  x1,
  y0,
  y1,
  xTicks = [],
  yTicks = [],
  fmtX = sgn,
  fmtY = sgn,
  xLabel,
  yLabel,
}: {
  ux: number;
  uy?: number;
  ox: number;
  oy: number;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  xTicks?: number[];
  yTicks?: number[];
  fmtX?: (v: number) => string;
  fmtY?: (v: number) => string;
  xLabel?: string;
  yLabel?: string;
}) {
  const { px, py } = plane(ux, uy, ox, oy);
  const cols = Array.from({ length: x1 - x0 + 1 }, (_, k) => x0 + k);
  const rows = Array.from({ length: y1 - y0 + 1 }, (_, k) => y0 + k);
  return (
    <g pointerEvents="none">
      {cols.map((x) => (
        <line key={`v${x}`} x1={px(x)} x2={px(x)} y1={py(y0)} y2={py(y1)} stroke="#bed0e3" strokeOpacity={0.6} />
      ))}
      {rows.map((y) => (
        <line key={`h${y}`} x1={px(x0)} x2={px(x1)} y1={py(y)} y2={py(y)} stroke="#bed0e3" strokeOpacity={0.6} />
      ))}
      <line x1={px(x0)} x2={px(x1) + 10} y1={py(0)} y2={py(0)} stroke={C.ink} strokeWidth={1.8} />
      <line x1={px(0)} x2={px(0)} y1={py(y0)} y2={py(y1) - 10} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${px(x1) + 10},${py(0)} l-8,-4 l0,8 Z`} fill={C.ink} />
      <path d={`M${px(0)},${py(y1) - 10} l-4,8 l8,0 Z`} fill={C.ink} />
      {xTicks.map((x) => (
        <text key={`tx${x}`} x={px(x)} y={py(0) + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
          {fmtX(x)}
        </text>
      ))}
      {yTicks.map((y) => (
        <text key={`ty${y}`} x={px(0) - 6} y={py(y) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
          {fmtY(y)}
        </text>
      ))}
      {xLabel && (
        <text x={px(x1) + 8} y={py(0) - 8} textAnchor="end" fontSize={13} fill={C.ink}>
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text x={px(0) + 8} y={py(y1) - 6} fontSize={13} fill={C.ink}>
          {yLabel}
        </text>
      )}
    </g>
  );
}

/** Signo matemático para las coordenadas: −3 con el signo menos tipográfico. */
export const sgn = (v: number) => (v < 0 ? `−${Math.abs(v)}` : String(v));
/** Par de coordenadas (−3, 2). */
export const pair = (x: number, y: number) => `(${sgn(x)}, ${sgn(y)})`;
