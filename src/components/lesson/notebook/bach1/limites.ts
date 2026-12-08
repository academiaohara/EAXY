/**
 * 1.º Bachillerato · 07 Límites y continuidad (n1b-78 a n1b-90). Las gemelas
 * de CCSS I · 05 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n1b-78 · (x² − 4)/(x − 2) cerca de 2 se acerca a 4. */
export function checkHueco(y: number): Check {
  if (y === 4) return { ok: true, message: "Conseguido: (x² − 4)/(x − 2) = x + 2 para x ≠ 2, y se acerca a 4. La función no existe en 2, pero el límite sí." };
  return { ok: false, message: `Prueba x = 1,9 y x = 2,1: f vale 3,9 y 4,1. Se acerca a otro número, no a ${es(y)}.` };
}

/** n1b-79 · f = x + 2 si x < 1 y 3x + c si x ≥ 1: existe el límite si 3 + c = 3, c = 0. */
export function checkLateral(c: number): Check {
  if (c === 0) return { ok: true, message: "Conseguido: por la izquierda 1 + 2 = 3 y por la derecha 3 · 1 + 0 = 3. Los dos laterales coinciden: el límite existe y vale 3." };
  return { ok: false, message: `Por la izquierda el límite es 3 y por la derecha ${es(3 + c)}. Tienen que coincidir.` };
}

/** n1b-80 · s/(x − a)ⁿ con límite +∞ por los dos lados de x = 2: a = 2, n = 2, s = +1. */
export function checkInfinito(a: number, n: number, s: number): Check {
  if (a !== 2) return { ok: false, message: `La asíntota está en x = ${es(a)}: el límite infinito tiene que darse en x = 2.` };
  if (n === 1) return { ok: false, message: "Con exponente 1, el signo cambia al cruzar x = 2: por un lado +∞ y por el otro −∞." };
  if (s < 0) return { ok: false, message: "Con el signo menos, los dos lados van a −∞." };
  return { ok: true, message: "Conseguido: 1/(x − 2)² es siempre positiva y crece sin límite al acercarse a 2 por los dos lados." };
}

/** n1b-81 · x²/(x² − 1): asíntotas verticales x = ±1 y horizontal y = 1. */
export function checkTresAsintotas(v: number[], h: number): Check {
  const vs = [...v].sort((p, q) => p - q);
  if (vs[0] !== -1 || vs[1] !== 1) return { ok: false, message: "Las verticales están donde se anula el denominador sin anularse el numerador: x² − 1 = 0." };
  if (h !== 1) return { ok: false, message: `La horizontal es el cociente de los coeficientes de x² (mismo grado): 1/1, no ${es(h)}.` };
  return { ok: true, message: "Conseguido: verticales x = −1 y x = 1, horizontal y = 1." };
}

/** n1b-82 · (2x² + x)/(x + 1) = 2x − 1 + 1/(x + 1): oblicua y = 2x − 1. La recta pasa por (0, n0) y (2, n2). */
export function checkOblicua(n0: number, n2: number): Check {
  const m = (n2 - n0) / 2;
  if (m === 2 && n0 === -1) return { ok: true, message: "Conseguido: m = lím f(x)/x = 2 y n = lím (f(x) − 2x) = −1. Asíntota oblicua y = 2x − 1." };
  if (m !== 2) return { ok: false, message: `La pendiente de tu recta es ${es(m)}; la oblicua tiene m = lím f(x)/x.` };
  return { ok: false, message: `La pendiente está bien. La ordenada es n = lím (f(x) − 2x), no ${es(n0)}.` };
}

/** n1b-83 · lím f = 3 y lím g = −1 en x → 2: lím (f + g) = 2 y lím (f · g) = −3. */
export function checkPropiedades(sum: number, prod: number): Check {
  if (sum === 2 && prod === -3) return { ok: true, message: "Conseguido: el límite de la suma es la suma de los límites, 3 + (−1) = 2, y el del producto, 3 · (−1) = −3." };
  if (sum !== 2) return { ok: false, message: `lím (f + g) = lím f + lím g = 3 + (−1), no ${es(sum)}.` };
  return { ok: false, message: `lím (f · g) = lím f · lím g = 3 · (−1), no ${es(prod)}.` };
}

/** n1b-84 · (x + 1)/(x − 3) en x = 3: por la izquierda −∞ (`up` falso), por la derecha +∞. */
export function checkLaterales(leftUp: boolean, rightUp: boolean): Check {
  if (!leftUp && rightUp) return { ok: true, message: "Conseguido: el numerador vale 4 > 0. Por la izquierda x − 3 < 0 da −∞; por la derecha x − 3 > 0 da +∞." };
  const side = leftUp ? "izquierda" : "derecha";
  const x = leftUp ? "2,9" : "3,1";
  return { ok: false, message: `Prueba por la ${side} con x = ${x}: f(${x}) = ${leftUp ? "3,9 / (−0,1) = −39" : "4,1 / 0,1 = 41"}.` };
}

/** n1b-85 · x²/(x − 1) − 1/(x − 1) = x + 1 para x ≠ 1: el límite en 1 es 2. */
export function checkRestaInfinitos(m: number): Check {
  if (m === 2) return { ok: true, message: "Conseguido: (x² − 1)/(x − 1) = x + 1 para x ≠ 1, que se acerca a 2. Dos infinitos que se restan pueden dar un número." };
  return { ok: false, message: `Opera primero: x²/(x − 1) − 1/(x − 1) = (x² − 1)/(x − 1). Factoriza y sustituye; no sale ${es(m)}.` };
}

/** n1b-86 · (x² + x − 6)/(x − 2): 0/0 en x = 2, hueco en (2, 5). */
export function checkCeroCero(a: number, l: number): Check {
  if (a !== 2) return { ok: false, message: `En x = ${es(a)} no se anulan a la vez numerador y denominador. Busca dónde cortan los dos el eje.` };
  if (l !== 5) return { ok: false, message: `El hueco está en x = 2, pero la altura no es ${es(l)}: x² + x − 6 = (x − 2)(x + 3).` };
  return { ok: true, message: "Conseguido: (x − 2)(x + 3)/(x − 2) = x + 3, que en x = 2 vale 5. El hueco está en (2, 5)." };
}

/** n1b-87 · (a·xⁿ + 1)/(x² + 1) con límite 3 en el infinito: n = 2 y a = 3. */
export function checkGrados(n: number, a: number): Check {
  if (n > 2) return { ok: false, message: `Con grado ${es(n)} arriba y 2 abajo, el numerador crece más deprisa: el límite es +∞.` };
  if (n < 2) return { ok: false, message: "Con grado 1 arriba y 2 abajo, manda el denominador: el límite es 0." };
  if (a !== 3) return { ok: false, message: `Mismo grado: el límite es el cociente de coeficientes principales, ${es(a)}/1 = ${es(a)}, no 3.` };
  return { ok: true, message: "Conseguido: mismo grado arriba y abajo, y el límite es 3/1 = 3. La curva se pega a y = 3." };
}

/** n1b-88 · ((x + 1)/(x + 3))ˣ → e^m con m = lím x · (−2/(x + 3)) = −2. */
export function checkUnoInfinito(m: number): Check {
  if (m === -2) return { ok: true, message: "Conseguido: f − 1 = −2/(x + 3) y x · (−2/(x + 3)) → −2. El límite es e⁻² ≈ 0,135." };
  if (m === 0) return { ok: false, message: "e⁰ = 1: la indeterminación 1^∞ no vale 1 sin más. Calcula lím g · (f − 1)." };
  return { ok: false, message: `El exponente de e es lím x · ((x + 1)/(x + 3) − 1), no ${es(m)}.` };
}

/** n1b-89 · Izquierda x²/2 → 2; derecha empieza en v; f(2) = p. Continua si v = p = 2. */
export function checkContinua(v: number, p: number): Check {
  if (v !== 2) return { ok: false, message: `Por la izquierda el límite es 2 y por la derecha ${es(v)}: los laterales no coinciden.` };
  if (p !== 2) return { ok: false, message: `Los laterales ya valen 2, pero f(2) = ${es(p)}. Falta la tercera condición: f(2) = lím f.` };
  return { ok: true, message: "Conseguido: existe f(2) = 2, existe el límite (2 por los dos lados) y coinciden. f es continua en x = 2." };
}

/** n1b-90 · Hueco en x = −2 con límite 1 (evitable); salto finito en x = 2 (inevitable). */
export function checkEvitable(p: number): Check {
  if (p === 1) return { ok: true, message: "Conseguido: en x = −2 la discontinuidad era evitable y f(−2) = 1 la repara. En x = 2 hay un salto finito de 6: ningún punto lo arregla." };
  return { ok: false, message: `En x = −2 los dos laterales valen 1, y has puesto f(−2) = ${es(p)}. El salto de x = 2 no se arregla moviendo un punto.` };
}
