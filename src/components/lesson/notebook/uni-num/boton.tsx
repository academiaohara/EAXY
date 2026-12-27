"use client";

import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

/** Botón dibujado dentro de la hoja, para los retos que se resuelven paso a paso. */
export function Boton({ x, y, texto, label, onPress, w = 50 }: { x: number; y: number; texto: string; label: string; onPress: () => void; w?: number }) {
  return (
    <g
      role="button" tabIndex={0} aria-label={label} style={{ cursor: "pointer" }} onClick={onPress}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPress(); } }}
    >
      <rect x={x} y={y} width={w} height={32} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} />
      <T x={x + w / 2} y={y + 22} size={20} bold color={CAL.p}>{texto}</T>
    </g>
  );
}
