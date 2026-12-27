"use client";

import { C } from "../kit";

/** Piezas comunes del tema 2 «Campo eléctrico» de Física 2.º Bachillerato. */

/** Constante de Coulomb redondeada, en N·m²/C². */
export const K = 9e9;
/** Carga elemental (C) y masa del electrón redondeada (kg), las que usan los retos. */
export const E_CHARGE = 1.6e-19;
export const E_MASS = 9e-31;

/** Carga puntual dibujada: círculo con su signo y un rótulo debajo. */
export function Charge({ x, y, sign, label, r = 14 }: { x: number; y: number; sign: 1 | -1; label?: string; r?: number }) {
  const color = sign > 0 ? C.derivative : C.curve;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${color}33`} stroke={color} strokeWidth={2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={15} fill={color}>
        {sign > 0 ? "+" : "−"}
      </text>
      {label && (
        <text x={x} y={y + r + 16} textAnchor="middle" fontSize={11} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}
