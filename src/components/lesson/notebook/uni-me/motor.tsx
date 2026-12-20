"use client";

import type { ReactNode } from "react";
import { q } from "./dibujo";
import { PAL, useSvgPrefix } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Piezas de dibujo del Tema 3 (Motores I) de Máquinas Eléctricas. */

export const LEVEL3 = "Máquinas Eléctricas; Tema 3";

/** Estátor con tres bobinas a 120°, el campo giratorio (flecha N–S) y, si se pide, el rotor de jaula. */
export function Stator({ cx, cy, r, field, rotor }: { cx: number; cy: number; r: number; field?: number; rotor?: number }) {
  const idPrefix = useSvgPrefix();
  const gradId = `${idPrefix}-stator-steel`;
  const phases = [
    { a: 90, color: PAL.primary, name: "U" },
    { a: 210, color: PAL.nominal, name: "V" },
    { a: 330, color: PAL.alert, name: "W" },
  ];
  const pt = (deg: number, rad: number) => ({
    x: q(cx + rad * Math.cos((deg * Math.PI) / 180)),
    y: q(cy - rad * Math.sin((deg * Math.PI) / 180)),
  });

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={PAL.steelLight} />
          <stop offset="55%" stopColor={PAL.steelMid} />
          <stop offset="100%" stopColor={PAL.steelDark} />
        </linearGradient>
      </defs>

      {/* Corona exterior de acero laminado del estátor */}
      <circle cx={cx} cy={cy} r={r + 24} fill={`url(#${gradId})`} stroke={PAL.steelStroke} strokeWidth={1.3} />
      <circle cx={cx} cy={cy} r={r + 6} fill="#ffffff" stroke={PAL.steelStroke} strokeWidth={1} />

      {/* Bobinas de fase U, V, W en sus ranuras */}
      {phases.map((p) => {
        const a = pt(p.a, r);
        const b = pt(p.a + 180, r);
        const la = pt(p.a, r + 36);
        return (
          <g key={p.name}>
            <circle cx={a.x} cy={a.y} r={8.5} fill="#ffffff" stroke={p.color} strokeWidth={2.2} />
            <circle cx={a.x} cy={a.y} r={2.4} fill={p.color} />
            <circle cx={b.x} cy={b.y} r={8.5} fill="#ffffff" stroke={p.color} strokeWidth={2.2} />
            <line x1={b.x - 3} y1={b.y - 3} x2={b.x + 3} y2={b.y + 3} stroke={p.color} strokeWidth={1.5} />
            <line x1={b.x - 3} y1={b.y + 3} x2={b.x + 3} y2={b.y - 3} stroke={p.color} strokeWidth={1.5} />
            <text x={la.x} y={la.y + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={p.color}>
              {hsub(p.name)}
            </text>
          </g>
        );
      })}

      {/* Rotor de jaula de ardilla */}
      {rotor !== undefined && (
        <g>
          <circle cx={cx} cy={cy} r={q(r * 0.63)} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.2} />
          <circle cx={cx} cy={cy} r={q(r * 0.42)} fill={PAL.steelLight} stroke={PAL.steelMiter} strokeWidth={0.8} strokeDasharray="3 3" />
          {Array.from({ length: 12 }, (_, k) => {
            const p = pt(rotor + k * 30, r * 0.53);
            return <circle key={k} cx={p.x} cy={p.y} r={3.5} fill={PAL.flux} stroke="#ffffff" strokeWidth={0.8} />;
          })}
          <line x1={cx} y1={cy} x2={pt(rotor, r * 0.5).x} y2={pt(rotor, r * 0.5).y} stroke={PAL.flux} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}

      {/* Vector de campo giratorio N–S */}
      {field !== undefined && (() => {
        const nBase = pt(field, r * 0.46);
        const nRad = ((field + 90) * Math.PI) / 180;
        const nOff = Math.max(11, r * 0.16);
        const nx = q(nBase.x + nOff * Math.cos(nRad));
        const ny = q(nBase.y - nOff * Math.sin(nRad));
        return (
          <g>
            <line
              x1={pt(field + 180, r * 0.78).x}
              y1={pt(field + 180, r * 0.78).y}
              x2={pt(field, r * 0.76).x}
              y2={pt(field, r * 0.76).y}
              stroke={PAL.secondary}
              strokeWidth={3.8}
              strokeLinecap="round"
            />
            <polygon
              points={`${pt(field, r * 0.88).x},${pt(field, r * 0.88).y} ${pt(field + 9, r * 0.68).x},${pt(field + 9, r * 0.68).y} ${pt(field - 9, r * 0.68).x},${pt(field - 9, r * 0.68).y}`}
              fill={PAL.secondary}
            />
            <text
              x={nx}
              y={ny}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={12}
              fill={PAL.secondary}
              fontWeight={700}
            >
              N
            </text>
          </g>
        );
      })()}

      <circle cx={cx} cy={cy} r={5} fill="#ffffff" stroke={PAL.ink} strokeWidth={2} />
    </g>
  );
}

/** Marco de la gráfica par–velocidad: n de nMin a nMax en x, M de 0 a mMax en y. */
export type Graph = { x0: number; x1: number; y0: number; y1: number; nMin: number; nMax: number; mMax: number };
export const gx = (g: Graph, n: number) => q(g.x0 + ((n - g.nMin) / (g.nMax - g.nMin)) * (g.x1 - g.x0));
export const gy = (g: Graph, m: number) => q(g.y0 - (m / g.mMax) * (g.y0 - g.y1));
export const gn = (g: Graph, x: number) => g.nMin + ((x - g.x0) / (g.x1 - g.x0)) * (g.nMax - g.nMin);

export function Axes({ g, xLabel = "n (r/min)", yLabel = "M", children }: { g: Graph; xLabel?: string; yLabel?: string; children?: ReactNode }) {
  const hGrid = [0.25, 0.5, 0.75, 1];
  return (
    <g>
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {hGrid.map((f) => {
          const y = q(g.y0 - f * (g.y0 - g.y1));
          return <line key={f} x1={g.x0} x2={g.x1} y1={y} y2={y} />;
        })}
      </g>
      <line x1={g.x0} x2={g.x1 + 10} y1={g.y0} y2={g.y0} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={g.x0} x2={g.x0} y1={g.y0} y2={g.y1 - 10} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${g.x1 + 14},${g.y0} ${g.x1 + 6},${g.y0 - 3.5} ${g.x1 + 6},${g.y0 + 3.5}`} fill={PAL.ink} />
      <polygon points={`${g.x0},${g.y1 - 14} ${g.x0 - 3.5},${g.y1 - 6} ${g.x0 + 3.5},${g.y1 - 6}`} fill={PAL.ink} />
      <text x={g.x1 + 10} y={g.y0 + 34} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        {hsub(xLabel)}
      </text>
      <text x={g.x0 + 8} y={g.y1 - 6} fontSize={12} fontWeight={700} fill={PAL.ink}>
        {hsub(yLabel)}
      </text>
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
