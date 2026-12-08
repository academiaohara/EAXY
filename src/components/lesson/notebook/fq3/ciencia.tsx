"use client";

import { C } from "../kit";

/** Piezas comunes del tema 01 «El trabajo científico» de Física y Química 3.º ESO. */

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "−": "⁻", "+": "⁺" };
const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };

/** Texto en superíndice («18» → «¹⁸», «2−» → «²⁻»). */
export const sup = (t: string | number) => String(t).split("").map((c) => SUP[c] ?? c).join("");
/** Texto en subíndice («8» → «₈»). */
export const sub = (t: string | number) => String(t).split("").map((c) => SUB[c] ?? c).join("");

/** Fórmula química con subíndices: [["Al", 2], ["S", 3]] → «Al₂S₃». Los elementos con 0 átomos no se escriben. */
export const formula = (parts: [string, number][]) =>
  parts
    .filter(([, n]) => n > 0)
    .map(([el, n]) => `${el}${n > 1 ? sub(n) : ""}`)
    .join("");

/** «10⁷», «10⁻¹⁰»… con superíndices tipográficos. */
export const pow10 = (n: number) => `10${sup(n)}`;

/** Carga de un ion en superíndice: «⁺», «²⁻», o nada si es neutro. */
export const charge = (q: number) => (q === 0 ? "" : sup(`${Math.abs(q) === 1 ? "" : Math.abs(q)}${q > 0 ? "+" : "-"}`));

/** Péndulo colgado en (x, y): longitud en píxeles, ángulo en grados y radio de la bola. */
export function Pendulum({ x, y, length, angle, r, color = C.curve, label }: { x: number; y: number; length: number; angle: number; r: number; color?: string; label?: string }) {
  const a = (angle * Math.PI) / 180;
  const bx = x + length * Math.sin(a);
  const by = y + length * Math.cos(a);
  return (
    <g>
      <line x1={x - 30} x2={x + 30} y1={y} y2={y} stroke={C.ink} strokeWidth={3} />
      <line x1={x} x2={x} y1={y} y2={y + length + r} stroke={C.muted} strokeDasharray="4 4" />
      <line x1={x} y1={y} x2={bx} y2={by} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={bx} cy={by} r={r} fill={`${color}55`} stroke={color} strokeWidth={1.8} />
      {label && (
        <text x={x} y={y - 10} textAnchor="middle" fontSize={13} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Color de cada elemento en los dibujos de bolas. */
export const ELEMENT_COLOR: Record<string, string> = { H: C.muted, O: C.derivative, S: C.secant, C: C.ink, N: C.curve, Cl: C.tangent, Na: C.point, Mg: C.point, Al: C.point };

/** Átomo dibujado como bola con su símbolo, centrado en (x, y). */
export function AtomBall({ x, y, el, r = 15, label }: { x: number; y: number; el: string; r?: number; label?: string }) {
  const color = ELEMENT_COLOR[el] ?? C.muted;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${color}33`} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={Math.round(r * 0.9)} fill={C.ink}>
        {label ?? el}
      </text>
    </g>
  );
}
