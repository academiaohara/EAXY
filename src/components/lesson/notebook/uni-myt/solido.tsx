"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx } from "./dibujo";
import type { Pt } from "./escenas";

/** Piezas del Tema 4 de Mecánica y Termodinámica: barras, discos, ejes, centro de masas y sentidos de giro. */

const RAD = Math.PI / 180;
export const RELLENO = "#dbeafe";

/** Barra homogénea entre dos puntos, de grosor `g`. */
export function BarraSolida({ a, b, g = 12, color = CAL.f, dashed = false }: { a: Pt; b: Pt; g?: number; color?: string; dashed?: boolean }) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD;
  return (
    <g transform={`translate(${q(a[0])} ${q(a[1])}) rotate(${q(ang)})`}>
      <rect x={0} y={-g / 2} width={q(l)} height={g} rx={3} fill={dashed ? "none" : RELLENO} stroke={color} strokeWidth={1.8} strokeDasharray={dashed ? "5 4" : undefined} />
    </g>
  );
}

/** Centro de masas: círculo con dos cuadrantes negros. */
export function CentroMasas({ p, r = 8, color = CAL.ink }: { p: Pt; r?: number; color?: string }) {
  const [x, y] = [q(p[0]), q(p[1])];
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={color} strokeWidth={1.6} />
      <path d={`M${x},${y} V${q(y - r)} A${r},${r} 0 0 1 ${q(x + r)},${y} Z M${x},${y} V${q(y + r)} A${r},${r} 0 0 1 ${q(x - r)},${y} Z`} fill={color} />
    </g>
  );
}

/** Disco macizo con su eje. `marca` dibuja un radio para ver el giro. */
export function Disco({ c, r, color = CAL.f, marca, dashed = false }: { c: Pt; r: number; color?: string; marca?: number; dashed?: boolean }) {
  return (
    <g>
      <circle cx={q(c[0])} cy={q(c[1])} r={r} fill={dashed ? "none" : RELLENO} stroke={color} strokeWidth={2} strokeDasharray={dashed ? "5 4" : undefined} />
      {marca !== undefined && <line x1={q(c[0])} y1={q(c[1])} x2={q(c[0] + r * Math.cos(marca * RAD))} y2={q(c[1] - r * Math.sin(marca * RAD))} stroke={color} strokeWidth={1.6} />}
      {!dashed && <circle cx={q(c[0])} cy={q(c[1])} r={3.6} fill={CAL.ink} />}
    </g>
  );
}

/** Flecha curva de giro alrededor de `c`, de `desde` a `hasta` grados (antihorario positivo). */
export function Giro({ c, r, desde, hasta, color, width = 2.6 }: { c: Pt; r: number; desde: number; hasta: number; color: string; width?: number }) {
  const s = Math.sign(hasta - desde);
  const en = (g: number): [number, number] => [c[0] + r * Math.cos(g * RAD), c[1] - r * Math.sin(g * RAD)];
  const corte = hasta - s * Math.min(12, (9 / r) / RAD);
  const [a, m, b] = [en(desde), en(corte), en(hasta)];
  return (
    <g>
      <path d={`M${q(a[0])},${q(a[1])} A${r},${r} 0 ${Math.abs(corte - desde) > 180 ? 1 : 0} ${s > 0 ? 0 : 1} ${q(m[0])},${q(m[1])}`} fill="none" stroke={color} strokeWidth={width} />
      <FlechaPx x1={m[0]} y1={m[1]} x2={b[0] + (b[0] - m[0]) * 0.2} y2={b[1] + (b[1] - m[1]) * 0.2} color={color} width={width} />
    </g>
  );
}

/** Apoyo triangular con el vértice en `p`. */
export function Apoyo({ p, h = 26, color = CAL.axis }: { p: Pt; h?: number; color?: string }) {
  return <path d={`M${q(p[0])},${q(p[1])} l${-h * 0.6},${h} h${h * 1.2} Z`} fill="#cbd5e1" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />;
}
