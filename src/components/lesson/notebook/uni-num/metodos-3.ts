/** Métodos Numéricos; Tema 3: cuentas de sistemas lineales, sin React y sin redondear. */
import { num } from "./metodos";

export type M = readonly (readonly number[])[];
export type V = readonly number[];

const copia = (A: M) => A.map((f) => [...f]);
export const identidad = (n: number): number[][] => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0) as number));

/** 16/21, −26/7 o el número entero; si no es una fracción sencilla, decimal con coma. */
export function frac(v: number) {
  for (let d = 1; d <= 64; d += 1) {
    const p = Math.round(v * d);
    if (Math.abs(v * d - p) < 1e-9) return d === 1 || p === 0 ? num(p, 0) : `${num(p, 0)}/${d}`;
  }
  return num(v);
}

export type PasoLu = {
  tipo: "inicio" | "permuta" | "resta";
  P: number[][];
  L: number[][];
  U: number[][];
  /** Columna en la que se trabaja (desde 0). */
  col: number;
  /** Fila que se resta o fila que sube al pivote. */
  fila: number;
  /** Multiplicador de una resta. */
  m: number;
};

/** Gauss paso a paso: una foto por cada permutación y por cada resta. Con `pivote`, pivote parcial (PA = LU). */
export function eliminacion(A: M, pivote = false): PasoLu[] {
  const n = A.length;
  const U = copia(A);
  const L = identidad(n);
  const P = identidad(n);
  const pasos: PasoLu[] = [];
  const foto = (tipo: PasoLu["tipo"], col: number, fila: number, m: number) => pasos.push({ tipo, col, fila, m, P: copia(P), L: copia(L), U: copia(U) });
  foto("inicio", 0, 0, 0);
  for (let k = 0; k < n - 1; k += 1) {
    if (pivote) {
      let p = k;
      for (let i = k + 1; i < n; i += 1) if (Math.abs(U[i]![k]!) > Math.abs(U[p]![k]!) + 1e-12) p = i;
      if (p !== k) {
        [U[k], U[p]] = [U[p]!, U[k]!];
        [P[k], P[p]] = [P[p]!, P[k]!];
        for (let j = 0; j < k; j += 1) [L[k]![j], L[p]![j]] = [L[p]![j]!, L[k]![j]!];
        foto("permuta", k, p, 0);
      }
    }
    if (U[k]![k] === 0) break;
    for (let i = k + 1; i < n; i += 1) {
      const m = U[i]![k]! / U[k]![k]!;
      L[i]![k] = m;
      U[i] = U[i]!.map((v, j) => (j <= k ? 0 : v - m * U[k]![j]!));
      foto("resta", k, i, m);
    }
  }
  return pasos;
}
/** El resultado final de la eliminación. */
export const lu = (A: M, pivote = false) => eliminacion(A, pivote).at(-1)!;

export const porVector = (A: M, x: V) => A.map((f) => f.reduce((s, a, j) => s + a * x[j]!, 0));
export const producto = (A: M, B: M) => A.map((f) => B[0]!.map((_, j) => f.reduce((s, a, k) => s + a * B[k]![j]!, 0)));
export const traspuesta = (A: M) => A[0]!.map((_, j) => A.map((f) => f[j]!));

/** Ly = b, de arriba abajo. */
export function adelante(L: M, b: V) {
  const y: number[] = [];
  L.forEach((f, i) => y.push((b[i]! - y.reduce((s, v, j) => s + f[j]! * v, 0)) / f[i]!));
  return y;
}
/** Ux = y, de abajo arriba. */
export function atras(U: M, y: V) {
  const x = U.map(() => 0);
  for (let i = U.length - 1; i >= 0; i -= 1) x[i] = (y[i]! - U[i]!.reduce((s, a, j) => (j > i ? s + a * x[j]! : s), 0)) / U[i]![i]!;
  return x;
}

export function det(A: M): number {
  if (A.length === 1) return A[0]![0]!;
  return A[0]!.reduce((s, a, j) => s + (j % 2 ? -a : a) * det(A.slice(1).map((f) => f.filter((_, c) => c !== j))), 0);
}
/** Menores principales Δ1, …, Δn. */
export const menores = (A: M) => A.map((_, k) => det(A.slice(0, k + 1).map((f) => f.slice(0, k + 1))));

/** A = L·Lᵀ por columnas; null si A no es simétrica y definida positiva. */
export function cholesky(A: M): number[][] | null {
  const n = A.length;
  const L = A.map((f) => f.map(() => 0));
  for (let j = 0; j < n; j += 1) {
    for (let i = 0; i < n; i += 1) if (Math.abs(A[i]![j]! - A[j]![i]!) > 1e-12) return null;
    const d = A[j]![j]! - L[j]!.slice(0, j).reduce((s, v) => s + v * v, 0);
    if (d <= 1e-12) return null;
    L[j]![j] = Math.sqrt(d);
    for (let i = j + 1; i < n; i += 1) L[i]![j] = (A[i]![j]! - L[i]!.slice(0, j).reduce((s, v, k) => s + v * L[j]![k]!, 0)) / L[j]![j]!;
  }
  return L;
}

export const vecInf = (x: V) => Math.max(...x.map(Math.abs));
export const vec1 = (x: V) => x.reduce((s, v) => s + Math.abs(v), 0);
/** Norma infinito: la mayor suma por filas. */
export const normaInf = (A: M) => Math.max(...A.map(vec1));
/** Norma 1: la mayor suma por columnas. */
export const norma1 = (A: M) => normaInf(traspuesta(A));

/** B y c del método de Jacobi. */
export const matrizJacobi = (A: M, b: V) => ({
  B: A.map((f, i) => f.map((a, j) => (i === j || a === 0 ? 0 : -a / f[i]!))),
  c: b.map((v, i) => v / A[i]![i]!),
});
function iterar(A: M, b: V, x0: V, pasos: number, nuevos: boolean) {
  const filas = [[...x0]];
  for (let k = 0; k < pasos; k += 1) {
    const viejo = filas[k]!;
    const x = [...viejo];
    A.forEach((f, i) => {
      const de = nuevos ? x : viejo;
      x[i] = (b[i]! - f.reduce((s, a, j) => (j === i ? s : s + a * de[j]!), 0)) / f[i]!;
    });
    filas.push(x);
  }
  return filas;
}
export const jacobi = (A: M, b: V, x0: V, pasos: number) => iterar(A, b, x0, pasos, false);
export const gaussSeidel = (A: M, b: V, x0: V, pasos: number) => iterar(A, b, x0, pasos, true);

/** Radio espectral por potencias: ‖B^(2ᵏ)‖^(1/2ᵏ). */
export function radio(B: M) {
  let P = copia(B);
  let log = 0;
  let k = 1;
  for (let i = 0; i < 40; i += 1) {
    const s = normaInf(P);
    if (s === 0) return 0;
    log += Math.log(s) / k;
    P = P.map((f) => f.map((v) => v / s));
    P = producto(P, P);
    k *= 2;
  }
  return Math.exp(log);
}
