"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { Tx } from "../uni-alg/hojas";

/** Recta numérica y barras de intervalo (marco 480 × 320). */

export const escalaX = (min: number, max: number, x0 = 40, x1 = 440) => (v: number) => q(x0 + ((v - min) / (max - min)) * (x1 - x0));

export function Barra({ X, y, lo, hi, color = CAL.f, izq, der, centro }: {
  X: (v: number) => number; y: number; lo: number; hi: number; color?: string; izq?: string; der?: string; centro?: string;
}) {
  const a = X(lo);
  const b = X(hi);
  const m = q((a + b) / 2);
  return (
    <g>
      <path d={`M ${a} ${y} H ${b} M ${a} ${y - 11} V ${y + 11} M ${b} ${y - 11} V ${y + 11}`} fill="none" stroke={color} strokeWidth={3.4} />
      <circle cx={m} cy={y} r={7} fill={color} stroke="#fffef7" strokeWidth={2} />
      {izq && <Tx x={a} y={y + 32} size={18} bold anchor="middle" color={color}>{izq}</Tx>}
      {der && <Tx x={b} y={y + 32} size={18} bold anchor="middle" color={color}>{der}</Tx>}
      {centro && <Tx x={m} y={y - 18} size={18} bold anchor="middle" color={color}>{centro}</Tx>}
    </g>
  );
}

export function Caja({ x, y, w, h, titulo, sub, color = CAL.f, fill = CAL.fTint }: {
  x: number; y: number; w: number; h: number; titulo: string; sub?: string; color?: string; fill?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={color} strokeWidth={2.2} />
      <Tx x={x + w / 2} y={y + (sub ? h / 2 - 4 : h / 2 + 6)} size={19} bold anchor="middle" color={color}>{titulo}</Tx>
      {sub && <Tx x={x + w / 2} y={y + h / 2 + 20} size={17} anchor="middle" color={CAL.ink}>{sub}</Tx>}
    </g>
  );
}
