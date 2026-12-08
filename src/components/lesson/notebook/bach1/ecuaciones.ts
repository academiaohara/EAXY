/**
 * 1.º Bachillerato · 02 Álgebra, lecciones 7 a 11 (n1b-22 a n1b-26):
 * ecuaciones e inecuaciones. Las gemelas de CCSS I · 03 abren las mismas
 * libretas. Correcciones sin React.
 */

import type { Interval } from "../eso4b/intervalos";
import { notation } from "../eso4b/intervalos";
import { es } from "./algebra";

export type Check = { ok: boolean; message: string };

/** n1b-22 · 2x + 1 = ax + b sin solución: rectas paralelas distintas (a = 2, b ≠ 1). La recta pasa por (0, r0) y (2, r2). */
export function checkSinSolucion(r0: number, r2: number): Check {
  const a = (r2 - r0) / 2;
  const b = r0;
  if (a === 2 && b !== 1) return { ok: true, message: `Conseguido: 2x + 1 = 2x ${b < 0 ? "−" : "+"} ${es(Math.abs(b))} lleva a 1 = ${es(b)}, que es falso. Las rectas son paralelas: no hay solución.` };
  if (a === 2) return { ok: false, message: "Las dos rectas coinciden: 2x + 1 = 2x + 1 se cumple para todo x. Eso son infinitas soluciones." };
  const x = (b - 1) / (2 - a);
  return { ok: false, message: `Las rectas se cortan en x = ${es(x)}: la ecuación tiene una solución. Para que no tenga ninguna, no se pueden cortar.` };
}

/** n1b-23 · x² − 4x + c = 0 con una única solución: Δ = 16 − 4c = 0, c = 4. */
export function checkUnica(c: number): Check {
  const d = 16 - 4 * c;
  if (d === 0) return { ok: true, message: "Conseguido: con c = 4, Δ = 16 − 16 = 0 y la única solución es x = 2. La parábola toca el eje en su vértice." };
  return {
    ok: false,
    message: `Con c = ${es(c)}, Δ = 16 − ${es(4 * c)} = ${es(d)}: ${d > 0 ? "dos soluciones, la parábola corta el eje dos veces" : "ninguna solución real, la parábola no llega al eje"}.`,
  };
}

/** n1b-24 · Soluciones de x⁴ − 13x² + 36 = 0: ±2 y ±3. */
export const bic = (x: number) => x ** 4 - 13 * x ** 2 + 36;
export function checkBicuadrada(marks: number[]): Check {
  const wrong = marks.find((x) => bic(x) !== 0);
  if (wrong !== undefined) return { ok: false, message: `Con x = ${es(wrong)}, t = x² = ${es(wrong * wrong)} y t² − 13t + 36 = ${es(bic(wrong))}, no 0.` };
  if (marks.length === 4) return { ok: true, message: "Conseguido: t = 4 y t = 9, así que x = ±2 y x = ±3. Cada t positivo da dos soluciones." };
  return { ok: false, message: `Llevas ${marks.length} de 4 soluciones. Cada valor positivo de t da dos: x = ±√t.` };
}

/** n1b-25 · −3x + 6 < 0: x > 2, es decir, (2, +∞). */
export function checkIneqLineal(iv: Interval): Check {
  if (iv.a === 2 && iv.b === null && !iv.ca) return { ok: true, message: "Conseguido: −3x < −6 y, al dividir entre −3, x > 2. Es donde la recta queda por debajo del eje." };
  if (iv.a === null && iv.b === 2) return { ok: false, message: "Ese es x < 2: ahí la recta está por encima del eje. Al dividir entre −3 cambia el sentido." };
  if (iv.a === 2 && iv.b === null) return { ok: false, message: "En x = 2 la expresión vale 0, y 0 < 0 es falso: el 2 no entra." };
  return { ok: false, message: `${notation(iv)} no es la solución. Busca dónde la recta queda por debajo del eje X.` };
}

/** n1b-26 · x² − x − 6 < 0: (−2, 3). */
export function checkIneqCuadratica(iv: Interval): Check {
  if (iv.a === -2 && iv.b === 3 && !iv.ca && !iv.cb) return { ok: true, message: "Conseguido: las raíces son −2 y 3, y la parábola queda por debajo del eje entre ellas: (−2, 3)." };
  if (iv.a === -2 && iv.b === 3) return { ok: false, message: "En −2 y 3 la expresión vale 0, y la desigualdad es estricta: los extremos van abiertos." };
  return { ok: false, message: `${notation(iv)} no es la solución. Mira entre qué raíces la parábola queda por debajo del eje.` };
}

/** Lectura segura del estado de un reto con `IntervalLine` (extremos de media en media unidad). */
const end = (v: unknown, fb: number | null) =>
  v === null ? null : typeof v === "number" && Number.isFinite(v) ? Math.max(-6, Math.min(6, Math.round(v * 2) / 2)) : fb;
export const validateIv = (raw: unknown, fbA = 0, fbB = 1): { iv: Interval; checked: boolean } => {
  const s = (raw ?? {}) as Partial<{ iv: Interval; checked: boolean }>;
  const iv = (s.iv ?? {}) as Partial<Interval>;
  return { iv: { a: end(iv.a, fbA), b: end(iv.b, fbB), ca: iv.ca !== false, cb: iv.cb !== false }, checked: s.checked === true };
};
