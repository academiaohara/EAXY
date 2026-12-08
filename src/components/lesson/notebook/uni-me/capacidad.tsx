"use client";

import type { ReactNode } from "react";
import { C } from "../kit";
import { q } from "./dibujo";

/** Piezas de dibujo del Tema 4 (Generadores II) de Máquinas Eléctricas. */

export const LEVEL4 = "Máquinas Eléctricas · Tema 4";

/** Plano P–Q: Q en horizontal (positiva a la derecha, cede reactiva), P hacia arriba. */
export type PQFrame = { ox: number; oy: number; s: number };
export const pq = (f: PQFrame, qv: number, p: number) => ({ x: q(f.ox + qv * f.s), y: q(f.oy - p * f.s) });

/** Arco de circunferencia en el plano P–Q, centrada en (qc, 0) y de radio r, para P de 0 a pMax. */
export function pqArc(f: PQFrame, qc: number, r: number, pMax: number, steps = 40, side: 1 | -1 = 1) {
  const top = Math.min(pMax, r);
  return Array.from({ length: steps + 1 }, (_, k) => {
    const p = (top * k) / steps;
    const pt = pq(f, qc + side * Math.sqrt(Math.max(0, r * r - p * p)), p);
    return `${k ? "L" : "M"}${pt.x},${pt.y}`;
  }).join(" ");
}

export function PQAxes({ f, qMin, qMax, pMax, children }: { f: PQFrame; qMin: number; qMax: number; pMax: number; children?: ReactNode }) {
  const left = pq(f, qMin, 0);
  const right = pq(f, qMax, 0);
  const top = pq(f, 0, pMax);
  return (
    <g>
      <line x1={left.x} x2={right.x} y1={f.oy} y2={f.oy} stroke={C.muted} />
      <line x1={f.ox} x2={f.ox} y1={f.oy} y2={top.y} stroke={C.muted} />
      <text x={right.x} y={f.oy + 18} fontSize={12} fill={C.muted} textAnchor="end">Q (cede)</text>
      <text x={left.x} y={f.oy + 18} fontSize={12} fill={C.muted}>Q (absorbe)</text>
      <text x={f.ox + 6} y={top.y + 4} fontSize={12} fill={C.muted}>P</text>
      {children}
    </g>
  );
}

/** Límite del inducido (|S| ≤ sMax) y del inductor (E₀ ≤ eMax con reactancia x), en p.u. */
export function Limits({ f, x, eMax, sMax = 1, pMax = 1.05, dim = false }: { f: PQFrame; x: number; eMax: number; sMax?: number; pMax?: number; dim?: boolean }) {
  return (
    <g opacity={dim ? 0.45 : 1}>
      <path d={pqArc(f, 0, sMax, pMax)} fill="none" stroke={C.curve} strokeWidth={2.6} />
      <path d={pqArc(f, 0, sMax, pMax, 40, -1)} fill="none" stroke={C.curve} strokeWidth={2.6} />
      <path d={pqArc(f, -1 / x, eMax / x, pMax)} fill="none" stroke={C.derivative} strokeWidth={2.6} />
    </g>
  );
}
