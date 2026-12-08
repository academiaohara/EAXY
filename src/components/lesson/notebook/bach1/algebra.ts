/**
 * 1.º Bachillerato · 02 Álgebra, lecciones 1 a 6 (n1b-16 a n1b-21):
 * polinomios y fracciones algebraicas. Las gemelas de CCSS I · 03 abren las
 * mismas libretas. Correcciones sin React.
 */

import { es, evalPoly, polyText, ruffini } from "../eso4b/polinomios";

export { es, evalPoly, polyText, ruffini };
export type Check = { ok: boolean; message: string };

/** Producto de polinomios [a_n, …, a_0]. */
export function polyMul(p: number[], q: number[]) {
  const out = Array(p.length + q.length - 1).fill(0) as number[];
  p.forEach((a, i) => q.forEach((b, j) => (out[i + j] += a * b)));
  return out;
}

/** n1b-16 · Rectángulo (x + a)(x + b) de área x² + 5x + 6. */
export function checkArea(a: number, b: number): Check {
  const area = polyMul([1, a], [1, b]);
  if (a + b === 5 && a * b === 6) return { ok: true, message: `Conseguido: (x + ${a})(x + ${b}) = x² + ${a}x + ${b}x + ${a * b} = x² + 5x + 6.` };
  if (a + b === 5) return { ok: false, message: `Las tiras x ya suman 5x, pero las unidades son ${a} · ${b} = ${a * b}, no 6.` };
  if (a * b === 6) return { ok: false, message: `Las unidades ya son 6, pero las tiras dan ${a + b}x, no 5x.` };
  return { ok: false, message: `El área es ${polyText(area)}, no x² + 5x + 6.` };
}

/** n1b-17 · D(x) = x² + x − 4 entre x − 1: cociente x + 2 (c(0) = 2, c(2) = 4) y resto −2. */
export const D17 = [1, 1, -4];
export function checkDivisionPrueba(c0: number, c2: number, r: number): Check {
  const m = (c2 - c0) / 2;
  const rebuilt = [...polyMul([1, -1], [m, c0])];
  rebuilt[rebuilt.length - 1] += r;
  const same = rebuilt.every((k, i) => Math.abs(k - D17[i]) < 1e-9);
  if (same) return { ok: true, message: "Conseguido: x² + x − 4 = (x − 1)(x + 2) − 2. Cociente x + 2 y resto −2; la prueba de la división cuadra." };
  if (r !== -2) return { ok: false, message: `En x = 1 el divisor vale 0, así que la curva reconstruida pasa por (1, r). D(1) = 1 + 1 − 4 = −2: el resto es −2, no ${es(r)}.` };
  return { ok: false, message: `(x − 1)·(${polyText([m, c0])}) − 2 = ${polyText(rebuilt)}, que no es x² + x − 4. Ajusta la recta del cociente.` };
}

/** n1b-18 · k para que x³ + kx − 10 sea divisible entre x − 2: 8 + 2k − 10 = 0, k = 1. */
export const p18 = (k: number) => [1, 0, k, -10];
export function checkK(k: number): Check {
  const rest = evalPoly(p18(k), 2);
  if (rest === 0) return { ok: true, message: "Conseguido: con k = 1, P(2) = 8 + 2 − 10 = 0. Por el teorema del resto, x − 2 divide a P." };
  return { ok: false, message: `Con k = ${es(k)} el resto es P(2) = 8 + ${es(2 * k)} − 10 = ${es(rest)}, no 0.` };
}

/** n1b-19 · Raíces enteras de x³ + 2x² − 5x − 6: −3, −1 y 2. */
export const P19 = [1, 2, -5, -6];
export const CAND19 = [-6, -3, -2, -1, 1, 2, 3, 6];
export function checkRaicesBach(marked: number[]): Check {
  const wrong = marked.find((x) => evalPoly(P19, x) !== 0);
  if (wrong !== undefined) return { ok: false, message: `P(${es(wrong)}) = ${es(evalPoly(P19, wrong))}: ${es(wrong)} no es raíz.` };
  if (marked.length === 3) return { ok: true, message: "Conseguido: las raíces son −3, −1 y 2. Un polinomio de grado 3 no puede tener más." };
  return { ok: false, message: `Llevas ${marked.length} de 3 raíces. Prueba los demás divisores de 6.` };
}

/** n1b-20 · x³ − 4x² + 5x − 2 = (x − 1)²(x − 2). Los factores se apilan como raíces. */
export const P20 = [1, -4, 5, -2];
export function checkFactorizacion(roots: number[]): Check {
  const prod = roots.reduce<number[]>((acc, a) => polyMul(acc, [1, -a]), [1]);
  const same = prod.length === P20.length && prod.every((k, i) => k === P20[i]);
  if (same) return { ok: true, message: "Conseguido: x³ − 4x² + 5x − 2 = (x − 1)²(x − 2). El 1 es raíz doble." };
  if (roots.length !== 3) return { ok: false, message: `Hay ${roots.length} factor${roots.length === 1 ? "" : "es"}; un polinomio de grado 3 lleva 3 factores de grado 1.` };
  return { ok: false, message: `Ese producto da ${polyText(prod)}. Busca las raíces con Ruffini: alguna puede repetirse.` };
}

/** n1b-21 · (x² − 1)/(x² + x) = (x − 1)(x + 1) / [x(x + 1)]: se tacha el par (x + 1). */
export const NUM21 = ["x − 1", "x + 1"];
export const DEN21 = ["x", "x + 1"];
export function checkSimplificar(pairs: [number, number][]): Check {
  const bad = pairs.find(([i, j]) => NUM21[i] !== DEN21[j]);
  if (bad) return { ok: false, message: `(${NUM21[bad[0]]}) y (${DEN21[bad[1]]}) no son el mismo factor: no se pueden tachar.` };
  if (pairs.length === 1) return { ok: true, message: "Conseguido: (x² − 1)/(x² + x) = (x − 1)/x, con x ≠ 0 y x ≠ −1." };
  return { ok: false, message: "Todavía queda un factor común arriba y abajo." };
}
