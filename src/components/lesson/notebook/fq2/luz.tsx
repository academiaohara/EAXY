"use client";

import { C } from "../kit";

/** Piezas comunes del tema 09 «La luz y el sonido» de Física y Química 2.º ESO. */

/** Bombilla o foco luminoso centrado en (x, y). */
export function Bulb({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 10} fill="#fde68a" fillOpacity={0.25} />
      <circle cx={x} cy={y} r={r + 4} fill="#fde68a" fillOpacity={0.4} />
      <circle cx={x} cy={y} r={r} fill="#fef08a" stroke={C.secant} strokeWidth={1.8} />
      {r >= 10 && (
        <path
          d={`M${x - r * 0.35},${y + r * 0.15} q${r * 0.18},-${r * 0.45} ${r * 0.35},0 q${r * 0.18},-${r * 0.45} ${r * 0.35},0`}
          fill="none"
          stroke={C.secant}
          strokeWidth={1.3}
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

/** Rayo de luz de (x1, y1) a (x2, y2), con una punta de flecha a mitad de camino. */
export function Ray({
  x1,
  y1,
  x2,
  y2,
  color = C.secant,
  dashed = false,
  width = 2.1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  dashed?: boolean;
  width?: number;
}) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const mx = (x1 + x2) / 2 + ux * 6;
  const my = (y1 + y2) / 2 + uy * 6;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 5" : undefined} strokeLinecap="round" />
      <path d={`M${mx},${my} L${mx - ux * 10 - uy * 5},${my - uy * 10 + ux * 5} L${mx - ux * 10 + uy * 5},${my - uy * 10 - ux * 5} z`} fill={color} />
    </g>
  );
}

/** Onda dibujada como seno: de x0 a x1, centrada en y, con longitud de onda `lambda` y amplitud `amp` (en píxeles). */
export function Wave({
  x0,
  x1,
  y,
  lambda,
  amp,
  color = C.curve,
  axis = false,
}: {
  x0: number;
  x1: number;
  y: number;
  lambda: number;
  amp: number;
  color?: string;
  axis?: boolean;
}) {
  const n = Math.max(2, Math.round((x1 - x0) / 2));
  const d = Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    return `${i ? "L" : "M"}${x.toFixed(1)},${(y - amp * Math.sin(((x - x0) / lambda) * 2 * Math.PI)).toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      {axis && <line x1={x0} x2={x1} y1={y} y2={y} stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.6} />}
      <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}
