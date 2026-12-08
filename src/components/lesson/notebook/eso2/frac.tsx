"use client";

import { C } from "../kit";
import { gcd } from "../naturales-1eso/shared";

/** Fracción como pareja [numerador, denominador], siempre simplificada y con denominador positivo. */
export type Fr = [number, number];
export const fr = (n: number, d: number): Fr => {
  const g = gcd(Math.abs(n), Math.abs(d)) || 1;
  const s = d < 0 ? -1 : 1;
  return [(s * n) / g, (s * d) / g];
};
export const add = (a: Fr, b: Fr) => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
export const sub = (a: Fr, b: Fr) => fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
export const mul = (a: Fr, b: Fr) => fr(a[0] * b[0], a[1] * b[1]);
export const div = (a: Fr, b: Fr) => fr(a[0] * b[1], a[1] * b[0]);
export const same = (a: Fr, b: Fr) => a[0] * b[1] === b[0] * a[1];
/** Texto plano: 4/5, 3, −1/2. */
export const show = (a: Fr) => {
  const [n, d] = fr(a[0], a[1]);
  const s = n < 0 ? "−" : "";
  return d === 1 ? `${s}${Math.abs(n)}` : `${s}${Math.abs(n)}/${d}`;
};

/** Fracción dibujada en SVG: numerador sobre denominador con su raya. */
export function FracText({ x, y, n, d, size = 22, color = C.ink }: { x: number; y: number; n: number | string; d: number | string; size?: number; color?: string }) {
  const w = Math.max(String(n).length, String(d).length) * size * 0.62 + 6;
  return (
    <g>
      <text x={x} y={y - size * 0.25} textAnchor="middle" fontSize={size} fill={color}>
        {n}
      </text>
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + size * 0.95} textAnchor="middle" fontSize={size} fill={color}>
        {d}
      </text>
    </g>
  );
}
