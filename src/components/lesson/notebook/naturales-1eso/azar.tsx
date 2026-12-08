"use client";

import { C } from "../kit";

/** Posición de los puntos de cada cara del dado, en un cuadrado de lado 1. */
const PIPS: Record<number, [number, number][]> = {
  1: [[0.5, 0.5]],
  2: [
    [0.27, 0.27],
    [0.73, 0.73],
  ],
  3: [
    [0.27, 0.27],
    [0.5, 0.5],
    [0.73, 0.73],
  ],
  4: [
    [0.27, 0.27],
    [0.73, 0.27],
    [0.27, 0.73],
    [0.73, 0.73],
  ],
  5: [
    [0.27, 0.27],
    [0.73, 0.27],
    [0.5, 0.5],
    [0.27, 0.73],
    [0.73, 0.73],
  ],
  6: [
    [0.27, 0.25],
    [0.73, 0.25],
    [0.27, 0.5],
    [0.73, 0.5],
    [0.27, 0.75],
    [0.73, 0.75],
  ],
};

/** Cara de un dado de lado `s` con la esquina superior izquierda en (x, y). */
export function DieFace({ x, y, s, n, on = false, color = C.secant }: { x: number; y: number; s: number; n: number; on?: boolean; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={s * 0.16} fill={on ? `${color}55` : "#fffef7"} stroke={on ? color : C.ink} strokeWidth={on ? 2.4 : 1.6} />
      {(PIPS[n] ?? []).map(([px, py], i) => (
        <circle key={i} cx={x + px * s} cy={y + py * s} r={s * 0.08} fill={C.ink} />
      ))}
    </g>
  );
}

/** Moneda: C (cara) o X (cruz). */
export function Coin({ x, y, r, side, color = C.curve }: { x: number; y: number; r: number; side: "C" | "X"; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={side === "C" ? `${color}55` : "#fffef7"} stroke={side === "C" ? color : C.muted} strokeWidth={2} />
      <text x={x} y={y + r * 0.35} textAnchor="middle" fontSize={r * 0.95} fontWeight={600} fill={side === "C" ? color : C.muted}>
        {side}
      </text>
    </g>
  );
}

/** Bola numerada o de color. */
export function Ball({ x, y, r, color, label }: { x: number; y: number; r: number; color: string; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${color}88`} stroke={color} strokeWidth={2} />
      {label && (
        <text x={x} y={y + r * 0.38} textAnchor="middle" fontSize={r * 1.05} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Generador pseudoaleatorio con semilla: da la misma serie en el servidor y en el navegador. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
