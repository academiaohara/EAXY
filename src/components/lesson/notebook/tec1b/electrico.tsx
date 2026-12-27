"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Res } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";

/** Piezas comunes de Tecnología e Ingeniería I (1.º Bachillerato) · 04 Sistemas eléctricos y electrónicos. */

export type Marco = { x: number; y: number; w: number; h: number; xMax: number; yMax: number };
/** Pasa un valor de la gráfica a coordenadas del dibujo. (x, y) es el origen de los ejes. */
export const at = (m: Marco, a: number, b: number) => [q(m.x + (a / m.xMax) * m.w), q(m.y - (b / m.yMax) * m.h)] as const;
/** Trazado de una curva b = f(a) entre `from` y `to`. */
export const curve = (m: Marco, f: (a: number) => number, from: number, to: number, steps = 60) =>
  Array.from({ length: steps + 1 }, (_, k) => {
    const a = from + ((to - from) * k) / steps;
    return `${k ? "L" : "M"}${at(m, a, f(a)).join(",")}`;
  }).join(" ");

/** Ejes con cuadrícula suave, marcas numeradas y nombre de cada eje. */
export function Ejes({ m, xs, ys, xName, yName, size = 14 }: { m: Marco; xs: readonly number[]; ys: readonly number[]; xName: string; yName: string; size?: number }) {
  return (
    <g pointerEvents="none">
      {xs.map((v) => (
        <g key={`x${v}`}>
          <line x1={at(m, v, 0)[0]} x2={at(m, v, 0)[0]} y1={m.y} y2={m.y - m.h} stroke={TPAL.blueprintGrid} strokeWidth={1.2} />
          <T x={at(m, v, 0)[0]} y={m.y + size + 3} size={size} color={TPAL.muted}>
            {n(v)}
          </T>
        </g>
      ))}
      {ys.map((v) => (
        <g key={`y${v}`}>
          <line x1={m.x} x2={m.x + m.w} y1={at(m, 0, v)[1]} y2={at(m, 0, v)[1]} stroke={TPAL.blueprintGrid} strokeWidth={1.2} />
          <T x={m.x - 6} y={at(m, 0, v)[1] + size * 0.33} size={size} anchor="end" color={TPAL.muted}>
            {n(v)}
          </T>
        </g>
      ))}
      <path d={`M${m.x},${m.y - m.h - 8} V${m.y} H${m.x + m.w + 8}`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinecap="round" />
      <T x={m.x + m.w} y={m.y + size * 2 + 13} size={size + 1} bold anchor="end">
        {xName}
      </T>
      <T x={m.x} y={m.y - m.h - 16} size={size + 1} bold>
        {yName}
      </T>
    </g>
  );
}

/** Resistencia con su valor escrito dentro. */
export function ResIn({ x, y, text, color = TPAL.ink }: { x: number; y: number; text: string; color?: string }) {
  return (
    <g pointerEvents="none">
      <Res x={x} y={y} color={color} />
      <T x={x} y={y + 4} size={11.5} bold color={color}>
        {text}
      </T>
    </g>
  );
}
