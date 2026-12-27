/** Métodos Numéricos; Tema 4: datos de las lecciones y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import { errorCuadratico, type Punto2 } from "./metodos-4";

export const LEVEL = "Métodos Numéricos; Tema 4";

export const num = (v: number, dec = 2) => String(Number(v.toFixed(dec))).replace(".", ",").replace("-", "−");

/** Ejemplo que recorre las primeras lecciones. */
export const XS = [0, 1, 2] as const;
export const YS = [1, 3, 2] as const;

export const R1 = { min: -1, max: 2, paso: 0.5, inicial: [0.5, 0.5, 0.5] as const, objetivo: [0, 1, 0] as const };
export function checkR1(v: readonly number[]): Check {
  if (v.every((y, k) => y === R1.objetivo[k])) return { ok: true, message: "Eso es ℓ₁: vale 1 en su nodo y 0 en los otros dos." };
  if (v[1] !== 1) return { ok: false, message: `En su propio nodo, ℓ₁ vale 1; ahí tienes ${num(v[1]!)}.` };
  return { ok: false, message: "En su nodo está bien. En los otros dos nodos ℓ₁ tiene que anularse." };
}

export const R4 = { xs: [0, 1, 2, 3] as const, ys: [1, 3, 2, 4] as const, x: 1.25, objetivo: 2.75, min: 0.5, max: 4.5, paso: 0.25, inicial: 1.5 };
export function checkR4(v: number): Check {
  if (v === R4.objetivo) return { ok: true, message: "Eso es: 1,25 cae en el tramo [1; 2], que baja de 3 a 2; a un cuarto del tramo vale 2,75." };
  if (v === 3.25) return { ok: false, message: "Has subido un cuarto desde 3, pero en ese tramo la recta baja." };
  if (v === 1.5 || v === 3.5) return { ok: false, message: "Ese valor es de otro tramo. Mira entre qué dos nodos está 1,25." };
  return { ok: false, message: `Has marcado ${num(v)}. Usa la recta que une los dos nodos que rodean a 1,25.` };
}

export const R5 = { puntos: [[0, 1], [1, 1], [2, 2], [3, 4]] as readonly Punto2[], min: -0.5, max: 4.5, paso: 0.5, inicial: [2, 2] as const, objetivo: [0.5, 3.5] as const };
export const rectaR5 = (izq: number, der: number) => (x: number) => izq + ((der - izq) * x) / 3;
export const sumaR5 = (izq: number, der: number) => errorCuadratico(R5.puntos, rectaR5(izq, der));
export function checkR5(izq: number, der: number): Check {
  if (izq === R5.objetivo[0] && der === R5.objetivo[1]) return { ok: true, message: "Eso es: y = 0,5 + x, con suma de cuadrados 1. Ninguna otra recta baja de ahí." };
  if (izq === 1 && der === 4) return { ok: false, message: "Pasar por dos de los puntos no basta: cuentan los cuatro residuos." };
  return { ok: false, message: `La suma de cuadrados es ${num(sumaR5(izq, der))} y aún puede bajar. Mueve un extremo cada vez.` };
}
