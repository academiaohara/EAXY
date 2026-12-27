/** Métodos Numéricos; Tema 5: cuentas de derivación e integración (sin React). */

export type F = (x: number) => number;
export type ReglaArea = "izquierdo" | "medio" | "trapecio" | "simpson" | "gauss";

export const progresiva = (f: F, c: number, h: number) => (f(c + h) - f(c)) / h;
export const regresiva = (f: F, c: number, h: number) => (f(c) - f(c - h)) / h;
export const centrada = (f: F, c: number, h: number) => (f(c + h) - f(c - h)) / (2 * h);
export const segunda = (f: F, c: number, h: number) => (f(c + h) - 2 * f(c) + f(c - h)) / (h * h);
/** Regresiva de tres puntos: c − 2h, c − h, c. */
export const regresiva3 = (f: F, c: number, h: number) => (3 * f(c) - 4 * f(c - h) + f(c - 2 * h)) / (2 * h);

export const nodos = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + (i * (b - a)) / n);

/** Coeficientes 1-2-…-2-1. */
export const coefTrapecio = (n: number) => Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? 1 : 2));
/** Coeficientes 1-4-2-…-4-1 (n par). */
export const coefSimpson = (n: number) => Array.from({ length: n + 1 }, (_, i) => (i === 0 || i === n ? 1 : i % 2 ? 4 : 2));

const combinar = (f: F, a: number, b: number, coef: number[]) => nodos(a, b, coef.length - 1).reduce((s, x, i) => s + coef[i]! * f(x), 0);

export const trapecio = (f: F, a: number, b: number, n: number) => ((b - a) / n / 2) * combinar(f, a, b, coefTrapecio(n));
export const simpson = (f: F, a: number, b: number, n: number) => ((b - a) / n / 3) * combinar(f, a, b, coefSimpson(n));
export const izquierdo = (f: F, a: number, b: number, n: number) => nodos(a, b, n).slice(0, n).reduce((s, x) => s + f(x), 0) * ((b - a) / n);
/** Punto medio compuesto con n = 2m subintervalos: usa los nodos impares. */
export const puntoMedio = (f: F, a: number, b: number, n: number) => nodos(a, b, n).reduce((s, x, i) => s + (i % 2 ? f(x) : 0), 0) * ((2 * (b - a)) / n);

/** Nodos de Gauss de dos puntos llevados a [a, b]. */
export const nodosGauss = (a: number, b: number): [number, number] => {
  const c = (a + b) / 2;
  const d = (b - a) / 2 / Math.sqrt(3);
  return [c - d, c + d];
};
export const gauss2 = (f: F, a: number, b: number) => {
  const [x1, x2] = nodosGauss(a, b);
  return ((b - a) / 2) * (f(x1) + f(x2));
};

export const cotaTrapecio = (a: number, b: number, n: number, M2: number) => ((b - a) * ((b - a) / n) ** 2 * M2) / 12;
export const cotaSimpson = (a: number, b: number, n: number, M4: number) => ((b - a) * ((b - a) / n) ** 4 * M4) / 180;
export const cotaMedio = (a: number, b: number, n: number, M2: number) => ((b - a) * ((b - a) / n) ** 2 * M2) / 6;
/** Primer n (de `salto` en `salto`) con cota(n) < tol. */
export const nMinimo = (cota: (n: number) => number, tol: number, salto = 1) => {
  let n = salto;
  while (cota(n) >= tol) n += salto;
  return n;
};
