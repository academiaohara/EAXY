/** Métodos Numéricos; Tema 4: interpolación y ajuste, sin React. */
export type Fn = (x: number) => number;
export type Punto2 = readonly [number, number];

/** ℓ_k(x): vale 1 en el nodo k y 0 en los demás. */
export function base(xs: readonly number[], k: number, x: number): number {
  return xs.reduce((p, xj, j) => (j === k ? p : (p * (x - xj)) / (xs[k]! - xj)), 1);
}

export const interpolar = (xs: readonly number[], ys: readonly number[], x: number) =>
  ys.reduce((s, y, k) => s + y * base(xs, k, x), 0);

/** Triángulo de diferencias divididas: columna j = diferencias de orden j. */
export function diferencias(xs: readonly number[], ys: readonly number[]): number[][] {
  const cols = [ys.slice()];
  for (let j = 1; j < xs.length; j += 1) {
    const prev = cols[j - 1]!;
    cols.push(Array.from({ length: xs.length - j }, (_, i) => (prev[i + 1]! - prev[i]!) / (xs[i + j]! - xs[i]!)));
  }
  return cols;
}

export const omega = (xs: readonly number[], x: number) => xs.reduce((p, xj) => p * (x - xj), 1);

/** Interpolante lineal a trozos (nodos ordenados). */
export function trozos(xs: readonly number[], ys: readonly number[], x: number): number {
  let i = 0;
  while (i < xs.length - 2 && x > xs[i + 1]!) i += 1;
  return ys[i]! + ((ys[i + 1]! - ys[i]!) * (x - xs[i]!)) / (xs[i + 1]! - xs[i]!);
}

/** Sistema cuadrado por Gauss con pivote parcial. */
export function resolver(A: readonly (readonly number[])[], b: readonly number[]): number[] {
  const M = A.map((fila, i) => [...fila, b[i]!]);
  const n = M.length;
  for (let k = 0; k < n; k += 1) {
    let p = k;
    for (let i = k + 1; i < n; i += 1) if (Math.abs(M[i]![k]!) > Math.abs(M[p]![k]!)) p = i;
    [M[k], M[p]] = [M[p]!, M[k]!];
    for (let i = k + 1; i < n; i += 1) {
      const f = M[i]![k]! / M[k]![k]!;
      for (let j = k; j <= n; j += 1) M[i]![j]! -= f * M[k]![j]!;
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i -= 1) {
    let s = M[i]![n]!;
    for (let j = i + 1; j < n; j += 1) s -= M[i]![j]! * x[j]!;
    x[i] = s / M[i]![i]!;
  }
  return x;
}

/** Suma de los cuadrados de los residuos. */
export const errorCuadratico = (puntos: readonly Punto2[], f: Fn) => puntos.reduce((s, [x, y]) => s + (y - f(x)) ** 2, 0);

/** Mínimos cuadrados con las funciones `fs`: ecuaciones normales M a = v. */
export function minimosCuadrados(fs: readonly Fn[], puntos: readonly Punto2[]) {
  const M = fs.map((f) => fs.map((g) => puntos.reduce((s, [x]) => s + f(x) * g(x), 0)));
  const v = fs.map((f) => puntos.reduce((s, [x, y]) => s + f(x) * y, 0));
  const a = resolver(M, v);
  const ajuste: Fn = (x) => fs.reduce((s, f, k) => s + a[k]! * f(x), 0);
  return { M, v, a, ajuste, E: errorCuadratico(puntos, ajuste) };
}

/** n + 1 nodos de Chebyshev en [a, b], de mayor a menor. */
export const chebyshev = (a: number, b: number, n: number) =>
  Array.from({ length: n + 1 }, (_, k) => (a + b) / 2 + ((b - a) / 2) * Math.cos(((2 * k + 1) * Math.PI) / (2 * n + 2)));
