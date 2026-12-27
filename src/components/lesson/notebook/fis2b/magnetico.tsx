"use client";

import { C } from "../kit";

/** Piezas comunes del tema 3 «Campo magnético» de Física 2.º Bachillerato. */

/** μ₀ / 2π = 2 · 10⁻⁷ T·m/A. */
export const MU0_2PI = 2e-7;

/** Rejilla de campo perpendicular al papel: «×» si entra, «•» si sale. */
export function FieldGrid({ x, y, w, h, into = true, step = 40, color = C.muted }: { x: number; y: number; w: number; h: number; into?: boolean; step?: number; color?: string }) {
  const marks: { cx: number; cy: number }[] = [];
  for (let cx = x + step / 2; cx < x + w; cx += step) for (let cy = y + step / 2; cy < y + h; cy += step) marks.push({ cx, cy });
  return (
    <g aria-hidden>
      {marks.map(({ cx, cy }) =>
        into ? (
          <g key={`${cx}-${cy}`} stroke={color} strokeWidth={1.2}>
            <line x1={cx - 4} y1={cy - 4} x2={cx + 4} y2={cy + 4} />
            <line x1={cx - 4} y1={cy + 4} x2={cx + 4} y2={cy - 4} />
          </g>
        ) : (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2} fill={color} />
        ),
      )}
    </g>
  );
}

/** Hilo visto de frente: corriente que sale (•) o entra (×) del papel. */
export function WireEnd({ x, y, out, label, color = C.point }: { x: number; y: number; out: boolean; label?: string; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} fill="#fff" stroke={color} strokeWidth={2} />
      {out ? (
        <circle cx={x} cy={y} r={3} fill={color} />
      ) : (
        <g stroke={color} strokeWidth={2}>
          <line x1={x - 5} y1={y - 5} x2={x + 5} y2={y + 5} />
          <line x1={x - 5} y1={y + 5} x2={x + 5} y2={y - 5} />
        </g>
      )}
      {label && (
        <text x={x} y={y + 28} textAnchor="middle" fontSize={11} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}
