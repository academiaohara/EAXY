/**
 * 4.º ESO B · 03 Ecuaciones, inecuaciones y sistemas, lecciones propias
 * (n4b-12 y n4b-13): correcciones de los retos, sin React.
 */

import { evalPoly, es } from "./polinomios";
import { notation, type Interval } from "./intervalos";

export type Check = { ok: boolean; message: string };

/** n4b-12 · Soluciones de x³ − 7x + 6 = 0: −3, 1 y 2. */
export const P12 = [1, 0, -7, 6];
export function checkSoluciones(marked: number[]): Check {
  const sol = [-3, 1, 2];
  const wrong = marked.find((m) => !sol.includes(m));
  if (wrong !== undefined) {
    return { ok: false, message: `${es(wrong)} no es solución: ${es(wrong)}³ − 7 · ${wrong < 0 ? `(${es(wrong)})` : es(wrong)} + 6 = ${es(evalPoly(P12, wrong))}, no 0.` };
  }
  if (marked.length < 3) {
    return { ok: false, message: `Llevas ${marked.length} solución${marked.length === 1 ? "" : "es"} de 3. Factoriza: con una raíz, Ruffini deja un polinomio de grado 2.` };
  }
  return { ok: true, message: "Conseguido: x³ − 7x + 6 = (x − 1)(x − 2)(x + 3) = 0, así que x = 1, x = 2 o x = −3." };
}

/** n4b-13 · Sistema 3x + 2 ≤ 17 y 5 − x < 2: x ≤ 5 y x > 3, es decir, (3, 5]. */
export const WANT_13: Interval = { a: 3, b: 5, ca: false, cb: true };
export function checkSistema(iv: Interval): Check {
  if (iv.a === 3 && iv.b === 5 && !iv.ca && iv.cb) {
    return { ok: true, message: "Conseguido: 3x ≤ 15 da x ≤ 5 y 5 − x < 2 da x > 3. La parte común es (3, 5]." };
  }
  if (iv.b !== 5 || !iv.cb) {
    return { ok: false, message: `Tienes ${notation(iv)}. De 3x + 2 ≤ 17 sale 3x ≤ 15, x ≤ 5: el 5 entra.` };
  }
  return {
    ok: false,
    message: `Tienes ${notation(iv)}. De 5 − x < 2 sale −x < −3 y, al multiplicar por −1, x > 3: cambia el sentido y el 3 no entra.`,
  };
}
