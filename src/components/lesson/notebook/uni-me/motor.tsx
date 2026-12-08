"use client";

import type { ReactNode } from "react";
import { C } from "../kit";
import { q } from "./dibujo";

/** Piezas de dibujo del Tema 3 (Motores I) de Máquinas Eléctricas. */

export const LEVEL3 = "Máquinas Eléctricas · Tema 3";

/** Estátor con tres bobinas a 120°, el campo giratorio (flecha N–S) y, si se pide, el rotor de jaula. */
export function Stator({ cx, cy, r, field, rotor }: { cx: number; cy: number; r: number; field?: number; rotor?: number }) {
  const phases = [
    { a: 90, color: C.curve, name: "U" },
    { a: 210, color: C.tangent, name: "V" },
    { a: 330, color: C.derivative, name: "W" },
  ];
  const pt = (deg: number, rad: number) => ({ x: q(cx + rad * Math.cos((deg * Math.PI) / 180)), y: q(cy - rad * Math.sin((deg * Math.PI) / 180)) });
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 18} fill="none" stroke={C.ink} strokeWidth={16} opacity={0.12} />
      {phases.map((p) => {
        const a = pt(p.a, r);
        const b = pt(p.a + 180, r);
        const la = pt(p.a, r + 34);
        return (
          <g key={p.name}>
            <circle cx={a.x} cy={a.y} r={9} fill="#fffef7" stroke={p.color} strokeWidth={2} />
            <circle cx={b.x} cy={b.y} r={9} fill="#fffef7" stroke={p.color} strokeWidth={2} />
            <text x={la.x} y={la.y + 4} textAnchor="middle" fontSize={13} fill={p.color}>{p.name}</text>
          </g>
        );
      })}
      {rotor !== undefined && (
        <g>
          <circle cx={cx} cy={cy} r={r * 0.62} fill="#dfe5ee" stroke={C.muted} />
          {Array.from({ length: 12 }, (_, k) => {
            const p = pt(rotor + k * 30, r * 0.52);
            return <circle key={k} cx={p.x} cy={p.y} r={3.5} fill={C.secant} />;
          })}
          <line x1={cx} y1={cy} x2={pt(rotor, r * 0.5).x} y2={pt(rotor, r * 0.5).y} stroke={C.secant} strokeWidth={3} />
        </g>
      )}
      {field !== undefined && (
        <g>
          <line x1={pt(field + 180, r * 0.8).x} y1={pt(field + 180, r * 0.8).y} x2={pt(field, r * 0.8).x} y2={pt(field, r * 0.8).y} stroke={C.point} strokeWidth={4} />
          <polygon points={`${pt(field, r * 0.88).x},${pt(field, r * 0.88).y} ${pt(field + 8, r * 0.7).x},${pt(field + 8, r * 0.7).y} ${pt(field - 8, r * 0.7).x},${pt(field - 8, r * 0.7).y}`} fill={C.point} />
          <text x={pt(field, r * 0.6).x} y={pt(field, r * 0.6).y + 4} textAnchor="middle" fontSize={12} fill={C.point} fontWeight={700}>N</text>
        </g>
      )}
      <circle cx={cx} cy={cy} r={4} fill={C.ink} />
    </g>
  );
}

/** Marco de la gráfica par–velocidad: n de 0 a nMax en x, M de 0 a mMax en y. */
export type Graph = { x0: number; x1: number; y0: number; y1: number; nMin: number; nMax: number; mMax: number };
export const gx = (g: Graph, n: number) => q(g.x0 + ((n - g.nMin) / (g.nMax - g.nMin)) * (g.x1 - g.x0));
export const gy = (g: Graph, m: number) => q(g.y0 - (m / g.mMax) * (g.y0 - g.y1));
export const gn = (g: Graph, x: number) => g.nMin + ((x - g.x0) / (g.x1 - g.x0)) * (g.nMax - g.nMin);

export function Axes({ g, xLabel = "n (r/min)", yLabel = "M", children }: { g: Graph; xLabel?: string; yLabel?: string; children?: ReactNode }) {
  return (
    <g>
      <line x1={g.x0} x2={g.x1 + 10} y1={g.y0} y2={g.y0} stroke={C.muted} />
      <line x1={g.x0} x2={g.x0} y1={g.y0} y2={g.y1 - 10} stroke={C.muted} />
      <text x={g.x1 + 10} y={g.y0 + 36} textAnchor="end" fontSize={12} fill={C.muted}>{xLabel}</text>
      <text x={g.x0 - 6} y={g.y1 - 14} textAnchor="end" fontSize={12} fill={C.muted}>{yLabel}</text>
      {children}
    </g>
  );
}

/** Traza f(n) en el marco, con `steps` tramos. */
export function curvePath(g: Graph, f: (n: number) => number, from = g.nMin, to = g.nMax, steps = 80) {
  return Array.from({ length: steps + 1 }, (_, k) => {
    const n = from + ((to - from) * k) / steps;
    return `${k ? "L" : "M"}${gx(g, n)},${gy(g, Math.min(f(n), g.mMax * 1.05))}`;
  }).join(" ");
}
