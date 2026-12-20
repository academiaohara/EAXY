"use client";

import type { ReactNode } from "react";
import { q } from "./dibujo";
import { PAL } from "./tema1-primitivas";

/** Piezas de dibujo del Tema 4 (Generadores II) de Máquinas Eléctricas. */

export const LEVEL4 = "Máquinas Eléctricas; Tema 4";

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
      <rect x={left.x} y={top.y} width={q(f.ox - left.x)} height={q(f.oy - top.y)} fill={PAL.secondaryTint} opacity={0.4} />
      <rect x={f.ox} y={top.y} width={q(right.x - f.ox)} height={q(f.oy - top.y)} fill={PAL.primaryTint} opacity={0.4} />

      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[0.5, 1.0].map((p) => (
          <line key={`p-${p}`} x1={left.x} x2={right.x} y1={pq(f, 0, p).y} y2={pq(f, 0, p).y} />
        ))}
        {[-0.5, 0.5, 1.0].map((qv) => (
          <line key={`q-${qv}`} x1={pq(f, qv, 0).x} x2={pq(f, qv, 0).x} y1={top.y} y2={f.oy} />
        ))}
      </g>

      <line x1={left.x} x2={right.x + 6} y1={f.oy} y2={f.oy} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={f.ox} x2={f.ox} y1={f.oy} y2={top.y - 6} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${right.x + 10},${f.oy} ${right.x + 2},${f.oy - 3.5} ${right.x + 2},${f.oy + 3.5}`} fill={PAL.ink} />
      <polygon points={`${f.ox},${top.y - 10} ${f.ox - 3.5},${top.y - 2} ${f.ox + 3.5},${top.y - 2}`} fill={PAL.ink} />

      <text x={right.x} y={f.oy + 29} fontSize={11.5} fontWeight={700} fill={PAL.primary} textAnchor="end">
        Q (cede)
      </text>
      <text x={left.x} y={f.oy + 29} fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
        Q (absorbe)
      </text>
      <text x={f.ox + 8} y={top.y + 4} fontSize={12} fontWeight={700} fill={PAL.ink}>
        P
      </text>
      {children}
    </g>
  );
}

/** Límite del inducido (|S| ≤ sMax) y del inductor (E₀ ≤ eMax con reactancia x), en p.u. */
export function Limits({ f, x, eMax, sMax = 1, pMax = 1.05, dim = false }: { f: PQFrame; x: number; eMax: number; sMax?: number; pMax?: number; dim?: boolean }) {
  return (
    <g opacity={dim ? 0.42 : 1}>
      <path d={pqArc(f, 0, sMax, pMax)} fill="none" stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />
      <path d={pqArc(f, 0, sMax, pMax, 40, -1)} fill="none" stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />
      <path d={pqArc(f, -1 / x, eMax / x, pMax)} fill="none" stroke={PAL.alert} strokeWidth={2.7} strokeLinecap="round" />
    </g>
  );
}
