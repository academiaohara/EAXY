"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T, index } from "../tec3/hoja";
import { SpecRow, type SpecStatus } from "../tec3/piezas";

/** Piezas comunes de Tecnología e Ingeniería I (1.º Bachillerato) · 06 Sistemas automáticos y control. */

/** Lee un estado guardado formado por índices: cada clave de `sizes` admite de 0 a `sizes[clave] − 1`. */
export function leer<S extends { checked: boolean }>(raw: unknown, initial: S, sizes: Record<Exclude<keyof S, "checked">, number>): S {
  const s = (raw ?? {}) as Record<string, unknown>;
  const out: Record<string, unknown> = { checked: s.checked === true };
  for (const [k, len] of Object.entries<number>(sizes)) out[k] = index(s[k], len, (initial as Record<string, unknown>)[k] as number);
  return out as S;
}

export type Prueba = readonly [label: string, value: string, status: SpecStatus];

/** Lista de comprobaciones, una debajo de otra. */
export function Pliego({ x, y, w, rows, gap = 26 }: { x: number; y: number; w: number; rows: readonly Prueba[]; gap?: number }) {
  return rows.map(([label, value, status], k) => <SpecRow key={label} x={x} y={y + k * gap} w={w} label={label} value={value} status={status} />);
}

/** Comparador de un diagrama de bloques: círculo que resta la medida a la consigna. */
export function Resta({ x, y, r = 17 }: { x: number; y: number; r?: number }) {
  const d = q(r * 0.707);
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#ffffff" stroke={TPAL.accent} strokeWidth={2.2} />
      <path d={`M${x - d},${y - d} L${x + d},${y + d} M${x - d},${y + d} L${x + d},${y - d}`} stroke={TPAL.accent} strokeWidth={1.6} />
      <T x={x - r - 6} y={y - 8} size={17} bold color={TPAL.accent} anchor="end">
        +
      </T>
      <T x={x - 13} y={y + r + 19} size={19} bold color={TPAL.accent}>
        −
      </T>
    </g>
  );
}

/** Rayo: el punto indicado recibe energía de la red. */
export function Rayo({ x, y, color = TPAL.warn }: { x: number; y: number; color?: string }) {
  return <path d={`M${q(x + 4)},${q(y - 14)} l-12,16 h8 l-5,13 l14,-18 h-8 l6,-11 Z`} fill={color} pointerEvents="none" />;
}

/** Aspa o marca de visto suelta. */
export function Signo({ x, y, ok, k = 1 }: { x: number; y: number; ok: boolean; k?: number }) {
  return <path d={ok ? `M${q(x - 7 * k)},${q(y)} l${5 * k},${6 * k} l${10 * k},${-12 * k}` : `M${q(x - 6 * k)},${q(y - 6 * k)} l${12 * k},${12 * k} m0,${-12 * k} l${-12 * k},${12 * k}`} fill="none" stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />;
}
