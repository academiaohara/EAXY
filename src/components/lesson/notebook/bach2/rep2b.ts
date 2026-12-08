/**
 * 2.º Bachillerato · 09 Representación de funciones (n2b-85 en adelante). Las
 * gemelas de CCSS II · 05 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
type P2 = [number, number];
const same = (a: number[], b: number[]) => [...a].sort((x, y) => x - y).join() === [...b].sort((x, y) => x - y).join();

/** n2b-85 · x³ − x = x(x − 1)(x + 1): cortes en −1, 0 y 1. */
export function checkCortes(xs: number[]): Check {
  if (same(xs, [-1, 0, 1])) return { ok: true, message: "Conseguido: x³ − x = x(x − 1)(x + 1) se anula en x = −1, 0 y 1." };
  const bad = xs.filter((x) => x ** 3 - x !== 0);
  if (bad.length) return { ok: false, message: `En x = ${es(bad[0]!)}, f vale ${es(bad[0]! ** 3 - bad[0]!)} ≠ 0: ahí no corta al eje.` };
  return { ok: false, message: "Hay dos marcas en el mismo corte: falta uno." };
}

/** n2b-86 · f impar con A(3, 2): su simétrico es A′(−3, −2). */
export function checkImpar(p: P2): Check {
  if (p[0] === -3 && p[1] === -2) return { ok: true, message: "Conseguido: f(−3) = −f(3) = −2. Simetría respecto del origen." };
  if (p[0] === -3 && p[1] === 2) return { ok: false, message: "Ese sería el simétrico respecto del eje Y (función par). Impar: f(−x) = −f(x)." };
  return { ok: false, message: `Impar: f(−3) = −f(3). El punto (${es(p[0])}, ${es(p[1])}) no es el simétrico de A respecto del origen.` };
}

/** n2b-87 · (x² + x + 1)/(x − 1) = x + 2 + 3/(x − 1): oblicua y = x + 2. La recta pasa por (−4, y1) y (4, y2). */
export function checkOblicua2(y1: number, y2: number): Check {
  const m = (y2 - y1) / 8;
  const n = (y1 + y2) / 2;
  if (y1 === -2 && y2 === 6) return { ok: true, message: "Conseguido: m = lím f(x)/x = 1 y n = lím (f(x) − x) = 2. La oblicua es y = x + 2." };
  return { ok: false, message: `Tu recta es y = ${es(m)}x ${n < 0 ? "−" : "+"} ${es(Math.abs(n))}. Dividiendo, f(x) = x + 2 + 3/(x − 1).` };
}

/** n2b-88 · f′(x) = 6x² − 18x + 12 = 6(x − 1)(x − 2): máximo en 1 y mínimo en 2. */
export function checkExtremos(max: number, min: number): Check {
  if (max === 1 && min === 2) return { ok: true, message: "Conseguido: f′ pasa de + a − en x = 1 (máximo) y de − a + en x = 2 (mínimo)." };
  if (max === 2 && min === 1) return { ok: false, message: "Están cambiados: en x = 1, f′ pasa de + a −, que es un máximo." };
  return { ok: false, message: "Los extremos están donde f′ se anula y cambia de signo: mira dónde corta la parábola al eje." };
}

/** n2b-89 · f(x) = x⁴ − 6x², f″ = 12x² − 12: inflexiones en x = ±1. */
export function checkInflexiones(xs: number[]): Check {
  if (same(xs, [-1, 1])) return { ok: true, message: "Conseguido: f″ = 12(x² − 1) se anula y cambia de signo en x = −1 y x = 1." };
  return { ok: false, message: `f″ en x = ${xs.map((x) => es(x)).join(" y ")}: ${xs.map((x) => es(12 * x * x - 12)).join(" y ")}. Tiene que anularse en los dos.` };
}

/** n2b-90 · f(x) = x³ − 3x² + 2: máximo (0, 2), inflexión (1, 0), mínimo (2, −2). */
export const KEY90: P2[] = [
  [0, 2],
  [1, 0],
  [2, -2],
];
export const NAMES90 = ["Máximo", "Inflexión", "Mínimo"] as const;
export function checkEsquema(ps: P2[]): Check {
  const wrong = ps.findIndex((p, i) => p[0] !== KEY90[i]![0] || p[1] !== KEY90[i]![1]);
  if (wrong < 0) return { ok: true, message: "Conseguido: f′ = 3x(x − 2) da el máximo (0, 2) y el mínimo (2, −2); f″ = 6x − 6, la inflexión (1, 0)." };
  return { ok: false, message: `El punto «${NAMES90[wrong]}» no está bien colocado. f′ = 3x² − 6x y f″ = 6x − 6.` };
}

/** n2b-91 · a·xⁿ + x con las dos ramas hacia −∞: n par y a < 0. */
export function checkRamas(n: number, a: number): Check {
  if (a === 0) return { ok: false, message: "Con a = 0 queda y = x: una rama sube y la otra baja." };
  if (n % 2 === 0 && a < 0) return { ok: true, message: `Conseguido: grado ${es(n)} par y coeficiente principal ${es(a)} < 0. Manda ${es(a)}x${n === 2 ? "²" : "⁴"}: las dos ramas van a −∞.` };
  if (n % 2 === 1) return { ok: false, message: `Grado ${es(n)} impar: las dos ramas van en sentidos opuestos.` };
  return { ok: false, message: `Grado par, pero a = ${es(a)} > 0: las dos ramas suben a +∞.` };
}

/** n2b-92 · x + 1/x: máximo (−1, −2) y mínimo (1, 2). */
export function checkRacional(max: P2, min: P2): Check {
  const okMax = max[0] === -1 && max[1] === -2;
  const okMin = min[0] === 1 && min[1] === 2;
  if (okMax && okMin) return { ok: true, message: "Conseguido: f′ = 1 − 1/x² se anula en x = ±1. Máximo f(−1) = −2 y mínimo f(1) = 2." };
  if (!okMax && !okMin && max[0] === 1 && min[0] === -1) return { ok: false, message: "Están cambiados: en x = −1, f′ pasa de + a −." };
  return { ok: false, message: `El ${okMax ? "mínimo" : "máximo"} no está bien: f′ = 1 − 1/x² = 0 en x = ±1, y f(±1) = ±2.` };
}

/** n2b-93 · |x² − 4| en x = 0 vale 4: la parte negativa de x² − 4 se refleja hacia arriba. */
export function checkAbsoluto(p: P2): Check {
  if (p[0] === 0 && p[1] === 4) return { ok: true, message: "Conseguido: x² − 4 vale −4 en 0; el valor absoluto lo refleja a 4. Entre −2 y 2 la parábola queda dada la vuelta." };
  if (p[0] === 0 && p[1] === -4) return { ok: false, message: "Ese es x² − 4 en 0. El valor absoluto nunca es negativo: refleja la parte de abajo." };
  return { ok: false, message: `En x = ${es(p[0])}, |x² − 4| = ${es(Math.abs(p[0] ** 2 - 4))}. El vértice de la parte reflejada está en x = 0.` };
}

/** n2b-94 · x²·e^(−x): f′ = x(2 − x)e^(−x). Máximo en x = 2. */
export function checkExpMax(x: number): Check {
  if (x === 2) return { ok: true, message: "Conseguido: f′ = x(2 − x)e^(−x) se anula en 2 y pasa de + a −: máximo, f(2) = 4/e² ≈ 0,54." };
  if (x === 0) return { ok: false, message: "En x = 0 la tangente también es horizontal, pero f′ pasa de − a +: es un mínimo." };
  return { ok: false, message: `En x = ${es(x)} la tangente no es horizontal: f′ ≠ 0.` };
}

/** n2b-95 · A·sen(bx) igual a 2·sen(2x): A = 2, b = 2. */
export function checkSeno(a: number, b: number): Check {
  if (a === 2 && b === 2) return { ok: true, message: "Conseguido: amplitud 2 y periodo 2π/2 = π." };
  if (a !== 2) return { ok: false, message: `Amplitud ${es(a)}: la curva llega a ±${es(a)}, y la del dibujo llega a ±2.` };
  return { ok: false, message: `Con b = ${es(b)} el periodo es 2π/${es(b)}: no coincide con el de la curva.` };
}

/** n2b-96 · f′ = x² − 2x − 3 = (x + 1)(x − 3): máximo de f en −1, mínimo en 3, inflexión en 1. */
export function checkDesdeDerivada(max: number, inf: number, min: number): Check {
  if (max === -1 && min === 3 && inf === 1) return { ok: true, message: "Conseguido: f′ pasa de + a − en −1 (máximo) y de − a + en 3 (mínimo); f′ tiene su vértice en 1, así que f″ cambia de signo ahí (inflexión)." };
  if (max !== -1 || min !== 3) return { ok: false, message: "Máximos y mínimos de f: donde f′ corta al eje, mirando el sentido del cambio de signo." };
  return { ok: false, message: "La inflexión de f está donde f′ tiene un extremo: en el vértice de la parábola." };
}
