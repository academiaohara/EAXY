"use client";

import { C } from "../kit";
import { es, ruffini } from "./polinomios";

/**
 * Tabla de Ruffini de los coeficientes `c` entre x − a, en el marco 480 × 320.
 * `upto` es cuántas columnas de abajo se han completado (por defecto, todas);
 * así se puede enseñar el método paso a paso.
 */
export function RuffiniTable({ c, a, upto, x = 70, y = 70, w = 70, highlightRest = true }: { c: number[]; a: number; upto?: number; x?: number; y?: number; w?: number; highlightRest?: boolean }) {
  const { mid, bottom, rest } = ruffini(c, a);
  const n = c.length;
  const done = upto ?? n;
  const cx = (i: number) => x + 50 + i * w + w / 2;
  return (
    <g fontFamily="Georgia, serif" fontSize={20} pointerEvents="none">
      <line x1={x + 40} x2={x + 40} y1={y - 10} y2={y + 104} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x} x2={x + 50 + n * w} y1={y + 64} y2={y + 64} stroke={C.ink} strokeWidth={1.6} />
      <text x={x + 20} y={y + 52} textAnchor="middle" fill={C.point} fontWeight={700}>
        {es(a)}
      </text>
      {c.map((k, i) => (
        <text key={`t${i}`} x={cx(i)} y={y + 14} textAnchor="middle" fill={C.ink}>
          {es(k)}
        </text>
      ))}
      {mid.map((m, i) =>
        i > 0 && i < done ? (
          <text key={`m${i}`} x={cx(i)} y={y + 52} textAnchor="middle" fill={C.secant}>
            {es(m)}
          </text>
        ) : null,
      )}
      {bottom.map((b, i) =>
        i < done ? (
          <text key={`b${i}`} x={cx(i)} y={y + 94} textAnchor="middle" fill={i === n - 1 ? (highlightRest ? (rest === 0 ? C.tangent : C.derivative) : C.ink) : C.curve} fontWeight={i === n - 1 ? 700 : 500}>
            {es(b)}
          </text>
        ) : null,
      )}
      {done >= n && <rect x={cx(n - 1) - w / 2 + 6} y={y + 70} width={w - 12} height={34} rx={6} fill="none" stroke={rest === 0 ? C.tangent : C.derivative} />}
    </g>
  );
}
