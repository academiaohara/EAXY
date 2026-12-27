"use client";

import { TPAL, q } from "../tec1/dibujo-tec";

/** Puertas lógicas de la libreta: regla de cada puerta y su símbolo. Centro en (x, y); entradas a la izquierda en y ± 9 y salida a la derecha. */

export const GATES = ["AND", "OR", "XOR", "NAND", "NOR"] as const;
export type Gate = (typeof GATES)[number];

export function gateOut(gate: Gate, a: boolean, b: boolean): boolean {
  switch (gate) {
    case "AND":
      return a && b;
    case "OR":
      return a || b;
    case "XOR":
      return a !== b;
    case "NAND":
      return !(a && b);
    case "NOR":
      return !(a || b);
  }
}

/** Todas las combinaciones de `count` entradas, de 00…0 a 11…1. */
export const combinations = (count: number): boolean[][] => Array.from({ length: 2 ** count }, (_, k) => Array.from({ length: count }, (_, i) => ((k >> (count - 1 - i)) & 1) === 1));

const AND_BODY = "M-20,-18 H0 A18,18 0 0 1 0,18 H-20 Z";
const OR_BODY = "M-20,-18 H-8 Q10,-16 20,0 Q10,16 -8,18 H-20 Q-10,0 -20,-18 Z";

export function GateSymbol({ x, y, gate, on = false, k = 1 }: { x: number; y: number; gate: Gate | "NOT"; on?: boolean; k?: number }) {
  const line = { fill: on ? TPAL.okSoft : "#ffffff", stroke: on ? TPAL.ok : TPAL.ink, strokeWidth: 2, strokeLinejoin: "round" as const };
  const bubble = gate === "NAND" || gate === "NOR" || gate === "NOT";
  const tip = gate === "NOT" ? 16 : gate === "NAND" ? 22 : 24;
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
      {gate === "NOT" ? <path d="M-14,-13 L12,0 L-14,13 Z" {...line} /> : <path d={gate === "AND" || gate === "NAND" ? AND_BODY : OR_BODY} {...line} />}
      {gate === "XOR" && <path d="M-27,-18 Q-17,0 -27,18" fill="none" stroke={line.stroke} strokeWidth={2} />}
      {bubble && <circle cx={tip} r={4} {...line} />}
    </g>
  );
}
