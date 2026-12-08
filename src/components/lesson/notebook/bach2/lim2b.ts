/**
 * 2.º Bachillerato · 07 Límites y continuidad (n2b-73 en adelante). Las gemelas
 * de CCSS II · 04 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n2b-73 · f(x) = 2x + 1, a = 1, L = 3, ε = 1: el mayor δ que sirve es 0,5 (δ = n/10, n = 5). */
export function checkDelta(n: number): Check {
  const d = n / 10;
  if (n === 5) return { ok: true, message: "Conseguido: con δ = 0,5, si |x − 1| < 0,5 entonces |2x + 1 − 3| = 2|x − 1| < 1 = ε. Cualquier δ mayor ya se sale de la banda." };
  if (n < 5) return { ok: false, message: `δ = ${es(d)} sirve, pero no es el mayor: cabe una franja más ancha dentro de la banda.` };
  return { ok: false, message: `Con δ = ${es(d)}, 2δ = ${es(2 * d)} > 1: cerca de los bordes de la franja la gráfica se sale de la banda.` };
}

/** n2b-74 · lím x→1 de f · g con f = x + 1 (→ 2) y g = 2x + 1 (→ 3): 6. */
export function checkProducto(y: number): Check {
  if (y === 6) return { ok: true, message: "Conseguido: lím (f · g) = lím f · lím g = 2 · 3 = 6." };
  return { ok: false, message: `lím f = 2 y lím g = 3: el límite del producto es 2 · 3, no ${es(y)}.` };
}

/** n2b-75 · c/(x − 3)ⁿ → +∞ por los dos lados si n = 2 y c > 0. */
export function checkInfinitoDosLados(c: number, n: number): Check {
  if (c === 0) return { ok: false, message: "Con c = 0 la función es 0: no hay asíntota." };
  if (n === 1) return { ok: false, message: "Con exponente 1, (x − 3) cambia de signo al cruzar 3: un lado va a +∞ y el otro a −∞." };
  if (c < 0) return { ok: false, message: `Con exponente 2 el denominador es positivo a los dos lados, pero c = ${es(c)} < 0: los dos lados van a −∞.` };
  return { ok: true, message: `Conseguido: (x − 3)² > 0 a los dos lados y c = ${es(c)} > 0. Por la izquierda y por la derecha, f → +∞.` };
}

/** n2b-76 · (a·xᵖ + 1)/(x² + 1) con asíntota horizontal y = −2: p = 2, a = −2. */
export function checkAsintotaH(p: number, a: number): Check {
  if (p === 2 && a === -2) return { ok: true, message: "Conseguido: mismo grado, y el límite es el cociente de coeficientes principales: −2/1 = −2." };
  if (p > 2) return { ok: false, message: `Grado ${es(p)} arriba y 2 abajo: ${a === 0 ? "con a = 0 la función tiende a 0" : `el límite es ${a > 0 ? "+∞" : "−∞"}`}, no hay asíntota horizontal en −2.` };
  if (p < 2) return { ok: false, message: "Grado 1 arriba y 2 abajo: manda el denominador y el límite es 0." };
  return { ok: false, message: `Mismo grado: el límite es ${es(a)}/1 = ${es(a)}, no −2.` };
}

/** n2b-77 · (x² − x − 2)/(x − 2): 0/0 en x = 2, y simplificando x + 1 → 3. El hueco está en (2, 3). */
export function checkHueco2(x: number, y: number): Check {
  if (x === 2 && y === 3) return { ok: true, message: "Conseguido: en x = 2 queda 0/0. (x − 2)(x + 1)/(x − 2) = x + 1 → 3. El hueco está en (2, 3)." };
  if (x !== 2) return { ok: false, message: `En x = ${es(x)} el denominador vale ${es(x - 2)} ≠ 0: la función sí existe ahí.` };
  return { ok: false, message: `x = 2 es el punto, pero simplificando queda x + 1, que en 2 vale 3, no ${es(y)}.` };
}

/** n2b-78 · √(x² + bx) − x → b/2. Asíntota y = 2 si b = 4. */
export function checkConjugado(b: number): Check {
  if (b === 4) return { ok: true, message: "Conseguido: multiplicando por el conjugado, bx / (√(x² + bx) + x) → b/2 = 4/2 = 2." };
  return { ok: false, message: `Con b = ${es(b)} la función tiende a ${es(b)}/2 = ${es(b / 2)}, no a 2.` };
}

/** n2b-79 · (1 + a/x)^(2x) → e^(2a). Tiende a e² si a = 1. */
export function checkUnoInf(a: number): Check {
  if (a === 1) return { ok: true, message: "Conseguido: lím 2x · (a/x) = 2a = 2. La curva tiende a e² ≈ 7,39." };
  return { ok: false, message: `El exponente límite es lím 2x · (${es(a)}/x) = ${es(2 * a)}: tiende a e^${es(2 * a)}, no a e².` };
}

/** n2b-80 · Orden de crecimiento en +∞: ln x ≪ x³ ≪ 2ˣ (índices 0, 1, 2). */
export const GROWTH = ["ln x", "x³", "2ˣ"] as const;
export function checkOrden(picks: number[]): Check {
  if (picks.length < 3) return { ok: false, message: "Elige las tres funciones, de la que crece más despacio a la que crece más deprisa." };
  if (picks.join() === "0,1,2") return { ok: true, message: "Conseguido: logaritmos ≪ potencias ≪ exponenciales. Por eso ln x / x³ → 0 y x³ / 2ˣ → 0." };
  return { ok: false, message: `${picks.map((i) => GROWTH[i]).join(" ≪ ")} no es el orden. Ojo: cerca de 0 una potencia puede ir por delante, pero lo que cuenta es lo que pasa muy lejos.` };
}

/** n2b-81 · f(x) = (x² + x − 6)/(x − 2) si x ≠ 2. Continua en 2 si f(2) = 5. */
export function checkDefinir(v: number): Check {
  if (v === 5) return { ok: true, message: "Conseguido: (x − 2)(x + 3)/(x − 2) = x + 3 → 5. Con f(2) = 5 el valor coincide con el límite: continua." };
  return { ok: false, message: `El límite en 2 es 5 (simplificando, x + 3), pero f(2) = ${es(v)}: la gráfica sigue rota.` };
}

/** n2b-82 · x³ si x < 1, x + c si x ≥ 1. Salto de 2 hacia arriba si 1 + c = 3 (v = 3). */
export function checkSalto(v: number): Check {
  if (v === 3) return { ok: true, message: "Conseguido: lím x→1⁻ = 1 y lím x→1⁺ = 3. Salto finito de 3 − 1 = 2: discontinuidad de salto." };
  if (v === 1) return { ok: false, message: "Con los dos laterales iguales a 1 no hay salto: la función es continua en x = 1." };
  return { ok: false, message: `Por la izquierda 1 y por la derecha ${es(v)}: el salto mide ${es(v - 1)}, no 2.` };
}

/** n2b-83 · f(x) = x³ + x − 3 cambia de signo entre 1 y 2. */
export const f83 = (x: number) => x ** 3 + x - 3;
export function checkBolzano(n: number): Check {
  if (n === 1) return { ok: true, message: "Conseguido: f(1) = −1 < 0 y f(2) = 7 > 0. f es continua: por Bolzano, hay una raíz en (1, 2)." };
  return { ok: false, message: `f(${es(n)}) = ${es(f83(n))} y f(${es(n + 1)}) = ${es(f83(n + 1))}: tienen el mismo signo, Bolzano no asegura raíz ahí.` };
}

/** n2b-84 · x² + k si x < 1, 3x − 1 si x ≥ 1. Continua si 1 + k = 2: v = 1 + k = 2, k = 1. */
export function checkParametroK(v: number): Check {
  if (v === 2) return { ok: true, message: "Conseguido: 1 + k = 3 · 1 − 1 = 2, k = 1. Los dos laterales y f(1) valen 2: continua." };
  return { ok: false, message: `Con k = ${es(v - 1)}, el trozo izquierdo llega a ${es(v)} y el derecho empieza en 2: no empalman.` };
}
