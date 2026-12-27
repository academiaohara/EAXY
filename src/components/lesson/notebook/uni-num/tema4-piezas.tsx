"use client";

import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { diferencias } from "./metodos-4";
import { num } from "./tema4";

/** Triángulo de diferencias divididas. `orden` = columnas de diferencias visibles. */
export function Triangulo({ xs, ys, orden, diagonal, nuevo, label }: { xs: readonly number[]; ys: readonly number[]; orden: number; diagonal?: boolean; nuevo?: boolean; label: string }) {
  const cols = diferencias(xs, ys);
  const n = xs.length;
  const dy = n > 3 ? 62 : 80;
  const y0 = 72;
  const cx = (j: number) => 112 + j * (n > 3 ? 92 : 110);
  const cabeza = ["f", "orden 1", "orden 2", "orden 3"];
  return (
    <Lienzo label={label}>
      <T x={44} y={30} size={18} bold color={CAL.muted}>x</T>
      {xs.map((x, i) => (
        <T key={i} x={44} y={y0 + i * dy} size={20}>{num(x)}</T>
      ))}
      {cols.map((col, j) =>
        j > orden ? null : (
          <g key={j}>
            <T x={cx(j)} y={30} size={17} bold color={CAL.muted}>{cabeza[j]!}</T>
            {col.map((v, i) => {
              const y = y0 + i * dy + (j * dy) / 2;
              const marca = diagonal && i === 0;
              const reciente = nuevo && i === col.length - 1;
              return (
                <g key={i}>
                  {(marca || reciente) && <rect x={cx(j) - 30} y={y - 21} width={60} height={30} rx={8} fill={marca ? CAL.pTint : CAL.okTint} stroke={marca ? CAL.p : CAL.ok} strokeWidth={1.8} />}
                  <T x={cx(j)} y={y} size={20} bold={marca || reciente} color={marca ? CAL.p : reciente ? CAL.ok : CAL.ink}>{num(v)}</T>
                </g>
              );
            })}
          </g>
        ),
      )}
    </Lienzo>
  );
}
