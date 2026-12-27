"use client";

/** Dibujos comunes del tema 5: hilos vistos de frente, líneas de campo y arcos con corriente. */

import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, T } from "../uni-myt/dibujo";
import { polar } from "./capas";
import { Conductor, EM, Punta } from "./espira";

/** Marca de corriente o campo perpendicular al papel: punto (sale) o aspa (entra). */
export function Marca({ x, y, sale, r = 12, color = EM.I }: { x: number; y: number; sale: boolean; r?: number; color?: string }) {
  const d = q(r * 0.55);
  return (
    <g>
      <circle cx={q(x)} cy={q(y)} r={r} fill="#fff" stroke={color} strokeWidth={2.4} />
      {sale ? <circle cx={q(x)} cy={q(y)} r={q(r * 0.3)} fill={color} /> : <path d={`M${q(x - d)},${q(y - d)} L${q(x + d)},${q(y + d)} M${q(x + d)},${q(y - d)} L${q(x - d)},${q(y + d)}`} stroke={color} strokeWidth={2.6} />}
    </g>
  );
}

/** Línea de campo circular con su sentido (antihorario si la corriente sale). */
export function Linea({ cx, cy, r, sale, angulos = [45, 225], color = EM.B }: { cx: number; cy: number; r: number; sale: boolean; angulos?: readonly number[]; color?: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={1.8} strokeOpacity={0.75} />
      {angulos.map((a) => {
        const [x, y] = polar(cx, cy, r, a);
        return <Punta key={a} x={x} y={y} ang={-(a + (sale ? 90 : -90))} color={color} s={0.8} />;
      })}
    </g>
  );
}

export const arco = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  return `M${x0},${y0} A${q(r)},${q(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 0 : 1} ${x1},${y1}`;
};

/** Arco de conductor de `a0` a `a1` (grados antihorarios); la corriente va de a0 a a1. */
export function Arco({ cx, cy, r, a0, a1, punta = true }: { cx: number; cy: number; r: number; a0: number; a1: number; punta?: boolean }) {
  const m = (a0 + a1) / 2;
  const [x, y] = polar(cx, cy, r, m);
  return (
    <g>
      <Conductor d={arco(cx, cy, r, a0, a1)} />
      {punta && <Punta x={x} y={y} ang={q(-(m + (a1 > a0 ? 90 : -90)))} />}
    </g>
  );
}

/** Tramo recto de conductor; la corriente va de `a` a `b`. */
export function Tramo({ a, b, punta = true }: { a: readonly [number, number]; b: readonly [number, number]; punta?: boolean }) {
  return (
    <g>
      <Conductor d={`M${q(a[0])},${q(a[1])} L${q(b[0])},${q(b[1])}`} />
      {punta && <Punta x={(a[0] + b[0]) / 2} y={(a[1] + b[1]) / 2} ang={q((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI)} />}
    </g>
  );
}

/** Flecha desde (x, y) con componentes (dx, dy) en píxeles (dy hacia abajo). */
export function Fl({ x, y, dx, dy, color = EM.B, label, lx, ly, width = 4 }: { x: number; y: number; dx: number; dy: number; color?: string; label?: string; lx?: number; ly?: number; width?: number }) {
  return (
    <g>
      <FlechaPx x1={q(x)} y1={q(y)} x2={q(x + dx)} y2={q(y + dy)} color={color} width={width} />
      {label && <T x={q(lx ?? x + dx + 16)} y={q(ly ?? y + dy + 6)} size={18} bold color={color}>{label}</T>}
    </g>
  );
}

/** Línea discontinua de cota o de distancia. */
export function Guia({ a, b, texto, dx = 0, dy = -6 }: { a: readonly [number, number]; b: readonly [number, number]; texto?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <line x1={q(a[0])} y1={q(a[1])} x2={q(b[0])} y2={q(b[1])} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="6 5" />
      {texto && <T x={q((a[0] + b[0]) / 2 + dx)} y={q((a[1] + b[1]) / 2 + dy)} size={17} color={CAL.muted}>{texto}</T>}
    </g>
  );
}

export function Punto({ x, y, texto, dx = 14, dy = 20 }: { x: number; y: number; texto?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <circle cx={q(x)} cy={q(y)} r={5} fill={CAL.ink} />
      {texto && <T x={q(x + dx)} y={q(y + dy)} size={18} bold>{texto}</T>}
    </g>
  );
}
