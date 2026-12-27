/** Ondas y Electromagnetismo; Tema 4: dibujos que usan varias lecciones y ejercicios. */

import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { Signo } from "./capas";

export function Carga({ x, y, signo = 1, r = 13 }: { x: number; y: number; signo?: 1 | -1; r?: number }) {
  return <Signo x={x} y={y} signo={signo} r={r} />;
}

/** Arco de circunferencia en píxeles; ángulos matemáticos en grados (antihorario, y hacia arriba). */
export function arco(cx: number, cy: number, r: number, a: number, b: number): string {
  const n = Math.max(2, Math.ceil(Math.abs(b - a) / 6));
  return Array.from({ length: n + 1 }, (_, k) => {
    const t = ((a + ((b - a) * k) / n) * Math.PI) / 180;
    return `${k ? "L" : "M"}${q(cx + r * Math.cos(t))},${q(cy - r * Math.sin(t))}`;
  }).join(" ");
}

export function Traza({ d, color = CAL.ink, dashed = false, w = 2.6 }: { d: string; color?: string; dashed?: boolean; w?: number }) {
  return <path d={d} fill="none" stroke={color} strokeWidth={w} strokeDasharray={dashed ? "7 6" : undefined} strokeLinecap="round" />;
}

/** Punto o cruz grande: un vector perpendicular al papel. */
export function Perp({ x, y, sentido, color, label }: { x: number; y: number; sentido: "entrante" | "saliente"; color: string; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={15} fill="#ffffff" stroke={color} strokeWidth={3} />
      {sentido === "entrante" ? <path d={`M${x - 9},${y - 9} l18,18 M${x + 9},${y - 9} l-18,18`} stroke={color} strokeWidth={3} /> : <circle cx={x} cy={y} r={5} fill={color} />}
      {label && <T x={x + 24} y={y + 7} size={19} bold color={color} anchor="start">{label}</T>}
    </g>
  );
}

/** Ejes del plano del papel: x a la derecha, y arriba. */
export function Ejes({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={CAL.muted} strokeWidth={1.8} fill="none">
      <path d={`M${x},${y} h34 m-7,-4 l7,4 l-7,4 M${x},${y} v-34 m-4,7 l4,-7 l4,7`} />
      <T x={x + 42} y={y + 5} size={15} color={CAL.muted}>x</T>
      <T x={x} y={y - 40} size={15} color={CAL.muted}>y</T>
    </g>
  );
}

export type P3 = readonly [number, number, number];
/** Perspectiva: x a la derecha, y arriba, z hacia el lector (abajo a la izquierda). */
export function proy(cx: number, cy: number, u: number) {
  return ([x, y, z]: P3): [number, number] => [q(cx + u * (x - 0.5 * z)), q(cy - u * (y - 0.36 * z))];
}
