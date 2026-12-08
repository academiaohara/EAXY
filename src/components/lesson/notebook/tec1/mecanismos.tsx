"use client";

import { C } from "../kit";

/** Piezas comunes del tema de mecanismos de Tecnología 1.º ESO. */

/** Módulo de dibujo: px de diámetro por diente. */
export const MODULE = 4;

/** Rueda dentada de z dientes centrada en (cx, cy); el radio primitivo es z · m / 2 (m = MODULE por defecto). */
export function Gear({ cx, cy, z, color = C.curve, phase = 0, m = MODULE }: { cx: number; cy: number; z: number; color?: string; phase?: number; m?: number }) {
  const r = (z * m) / 2;
  const ro = r + m * 0.9;
  const ri = r - m * 0.9;
  const step = (2 * Math.PI) / z;
  const pts = Array.from({ length: z }, (_, k) => {
    const a = phase + k * step;
    return [
      [ri, a],
      [ro, a + step * 0.15],
      [ro, a + step * 0.45],
      [ri, a + step * 0.6],
    ];
  })
    .flat()
    .map(([rr, a]) => `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`)
    .join(" ");
  return (
    <g>
      <polygon points={pts} fill={`${color}33`} stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={Math.max(3, r * 0.18)} fill="#fff" stroke={color} strokeWidth={1.5} />
    </g>
  );
}

/** Flecha curva de sentido de giro sobre una rueda (o bajo ella): horario o antihorario. */
export function Spin({ cx, cy, r, cw, color = C.ink, below = false }: { cx: number; cy: number; r: number; cw: boolean; color?: string; below?: boolean }) {
  const shift = below ? Math.PI : 0;
  const a0 = -Math.PI * 0.75 + shift;
  const a1 = -Math.PI * 0.25 + shift;
  const [s, e] = cw ? [a0, a1] : [a1, a0];
  const x0 = cx + r * Math.cos(s);
  const y0 = cy + r * Math.sin(s);
  const x1 = cx + r * Math.cos(e);
  const y1 = cy + r * Math.sin(e);
  const tx = cw ? -Math.sin(e) : Math.sin(e);
  const ty = cw ? Math.cos(e) : -Math.cos(e);
  return (
    <g>
      <path d={`M${x0},${y0} A${r},${r} 0 0 ${cw ? 1 : 0} ${x1},${y1}`} fill="none" stroke={color} strokeWidth={2} />
      <path d={`M${x1 + tx * 4},${y1 + ty * 4} L${x1 - tx * 6 - ty * 5},${y1 - ty * 6 + tx * 5} L${x1 - tx * 6 + ty * 5},${y1 - ty * 6 - tx * 5} z`} fill={color} />
    </g>
  );
}

/** Rueda dentada vista de canto, como en los esquemas de trenes: una barra rayada de alto z · k sobre su eje horizontal. */
export function GearSide({ x, y, z, k, color = C.curve, w = 14 }: { x: number; y: number; z: number; k: number; color?: string; w?: number }) {
  const h = z * k;
  const teeth = Math.max(2, Math.round(z / 4));
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill={`${color}33`} stroke={color} strokeWidth={1.5} />
      {Array.from({ length: teeth - 1 }, (_, i) => {
        const yy = y - h / 2 + ((i + 1) * h) / teeth;
        return <line key={i} x1={x - w / 2} x2={x + w / 2} y1={yy} y2={yy} stroke={color} strokeWidth={0.8} />;
      })}
    </g>
  );
}
