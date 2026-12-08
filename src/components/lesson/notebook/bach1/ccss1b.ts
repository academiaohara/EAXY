/**
 * CCSS I · lecciones sin gemela (n1b-122 a n1b-128): ecuaciones racionales,
 * radicales, exponenciales; sistemas no lineales; parte entera; interpolación;
 * regresión cuadrática. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n1b-122 · 5/(x − 1) = 3/(x + 1) → x = −4. */
export function checkRacional(x: number): Check {
  if (x === -4) return { ok: true, message: "Conseguido: 5(x + 1) = 3(x − 1), 2x = −8, x = −4. Comprobación: 5/(−5) = −1 = 3/(−3)." };
  if (x === 1 || x === -1) return { ok: false, message: `En x = ${es(x)} se anula un denominador: ahí la ecuación ni siquiera tiene sentido.` };
  return { ok: false, message: `En x = ${es(x)} las dos gráficas no se cortan: 5/(x − 1) vale ${es(5 / (x - 1))} y 3/(x + 1) vale ${es(3 / (x + 1))}.` };
}

/** n1b-123 · √(x + 6) = x → x = 3 (x = −2 es falsa). */
export function checkRadical(x: number): Check {
  if (x === 3) return { ok: true, message: "Conseguido: x + 6 = x² da x = 3 o x = −2. Solo x = 3 cumple la original: √9 = 3. La −2 es una solución falsa que apareció al elevar al cuadrado." };
  if (x === -2) return { ok: false, message: "x = −2 sale al elevar al cuadrado, pero √4 = 2 ≠ −2: es una solución falsa. En la gráfica, la raíz no corta a la recta ahí." };
  return { ok: false, message: `En x = ${es(x)} la raíz y la recta no se cortan.` };
}

/** n1b-124 · 2ˣ⁺² + 2^x = 20 → 5 · 2^x = 20 → x = 2. */
export function checkExponencial(x: number): Check {
  if (x === 2) return { ok: true, message: "Conseguido: con t = 2ˣ queda 4t + t = 20, t = 4 y 2ˣ = 4, x = 2." };
  return { ok: false, message: `En x = ${es(x)}, 2ˣ⁺² + 2ˣ = 5 · 2ˣ = ${es(5 * 2 ** x)}, no 20.` };
}

/** n1b-125 · y = x² e y = x + 2 se cortan en x = −1 y x = 2. */
export function checkCortes(xs: number[]): Check {
  const s = [...xs].sort((a, b) => a - b);
  if (s[0] === -1 && s[1] === 2) return { ok: true, message: "Conseguido: x² = x + 2, x² − x − 2 = 0, x = −1 o x = 2. Soluciones del sistema: (−1, 1) y (2, 4)." };
  const bad = s.find((x) => x !== -1 && x !== 2);
  if (bad !== undefined) return { ok: false, message: `En x = ${es(bad)} la recta vale ${es(bad + 2)} y la parábola ${es(bad * bad)}: ese punto no está en las dos.` };
  return { ok: false, message: "Los dos puntos están en el mismo corte. Hay otro." };
}

/** n1b-126 · Escalones de [x] en [−2, 3): alturas −2, −1, 0, 1, 2. */
export function checkEscalera(h: number[]): Check {
  const i = h.findIndex((v, k) => v !== k - 2);
  if (i < 0) return { ok: true, message: "Conseguido: en cada [k, k + 1) la función vale k. Ojo en los negativos: [−1,5] = −2." };
  const k = i - 2;
  return { ok: false, message: `En [${es(k)}, ${es(k + 1)}) la parte entera es ${es(k)}: el mayor entero que no supera a ningún x del tramo.` };
}

/** n1b-127 · Recta por (2, 4) y (4, 6): y = x + 2, que vale 2 en x = 0 y 8 en x = 6. */
export function checkInterpola(y0: number, y6: number): Check {
  if (y0 === 2 && y6 === 8) return { ok: true, message: "Conseguido: y = x + 2. En x = 3 (dentro de los datos) interpola 5; en x = 7 (fuera) extrapola 9, con menos garantía." };
  const m = (y6 - y0) / 6;
  if (m !== 1) return { ok: false, message: `La pendiente de tu recta es ${es(m, 3)}; entre (2, 4) y (4, 6) sube 2 al avanzar 2.` };
  return { ok: false, message: "La pendiente está bien, pero la recta no pasa por los puntos." };
}

/** n1b-128 · Parábola y = (x − h)² + k ajustada a una nube curva: h = 3, k = 1. */
export const PTS128: [number, number][] = [
  [0, 10.3],
  [1, 4.6],
  [2, 2.2],
  [3, 0.8],
  [4, 2.3],
  [5, 4.7],
  [6, 10.1],
];
export const r2 = (f: (x: number) => number) => {
  const m = PTS128.reduce((a, [, y]) => a + y, 0) / PTS128.length;
  const tot = PTS128.reduce((a, [, y]) => a + (y - m) ** 2, 0);
  const res = PTS128.reduce((a, [x, y]) => a + (y - f(x)) ** 2, 0);
  return Math.max(0, 1 - res / tot);
};
export function checkCuadratica(h: number, k: number): Check {
  const R = r2((x) => (x - h) ** 2 + k);
  if (h === 3 && k === 1) return { ok: true, message: `Conseguido: R² ≈ ${es(R, 3)}. La parábola explica casi toda la variabilidad; una recta no explicaría casi nada, porque la nube baja y sube.` };
  if (h !== 3) return { ok: false, message: `R² ≈ ${es(R, 3)}. El vértice tiene que estar donde la nube cambia de bajar a subir.` };
  return { ok: false, message: `R² ≈ ${es(R, 3)}. El eje está bien; ajusta la altura del vértice.` };
}
