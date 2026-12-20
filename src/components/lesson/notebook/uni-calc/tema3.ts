/**
 * Cálculo; Tema 3 (sucesiones y series): funciones de los dibujos y corrección de los retos. Los retos se resuelven
 * solo manipulando el dibujo; aquí se comprueba el valor al que se ha llevado.
 */

import type { Check } from "./tema1";

export type { Check };

const near = (a: number, b: number, tol = 1e-6) => Math.abs(a - b) <= tol;
/** Redondea a la centésima para que los pasos de 0,05 o 0,25 no acumulen error. */
export const cent = (v: number) => Math.round(v * 100) / 100;

// ── 1. Sucesiones y límite ──────────────────────────────────────────────
/** aₙ = (2n + 1)/n → 2; con ε = 0,1 hace falta n > 10, así que el menor n₀ es 10. */
export const S1 = { l: 2, eps: 0.1, nMin: 1, nMax: 20, initial: 4, solucion: 10 } as const;
export const aS1 = (k: number) => (2 * k + 1) / k;
export function checkS1(n0: number): Check {
  if (n0 === S1.solucion) return { ok: true, message: "Eso es: |aₙ − 2| = 1/n, que es menor que 0,1 justo cuando n > 10. Desde el término 11, todos dentro de la banda." };
  if (n0 < S1.solucion) return { ok: false, message: `El término ${n0 + 1} todavía cae fuera de la banda: |a − 2| = 1/${n0 + 1}, que no es menor que 0,1.` };
  return { ok: false, message: "Así también se cumple, pero hay un n₀ menor que funciona: busca el primero a partir del cual ya no sale ninguno." };
}

// ── 2. Monótonas y acotadas ─────────────────────────────────────────────
/** a₁ = 0, aₙ₊₁ = √(2 + aₙ): creciente y acotada por 2; su límite cumple l = √(2 + l), l = 2. */
export const S2 = { yMin: 0.5, yMax: 3, step: 0.25, initial: 1, solucion: 2 } as const;
export const aS2 = (k: number) => {
  let v = 0;
  for (let i = 1; i < k; i += 1) v = Math.sqrt(2 + v);
  return v;
};
export function checkS2(y: number): Check {
  if (near(y, 2)) return { ok: true, message: "Eso es: la sucesión crece y no pasa de 2, así que converge; y su límite cumple l = √(2 + l), que da l = 2." };
  if (y < 2) return { ok: false, message: "Los términos acaban pasando por encima de esa recta: no es el límite. Súbela." };
  return { ok: false, message: "Es una cota, pero los términos no se acercan a ella: el límite es la menor cota de una creciente. Bájala." };
}

// ── 3. Cálculo de límites ───────────────────────────────────────────────
/** (1 + k/n)ⁿ → eᵏ; se elige k para que el límite sea e². */
export const S3 = { kMin: -1, kMax: 3, step: 0.5, initial: 0.5, solucion: 2 } as const;
export const aS3 = (k: number) => (m: number) => Math.pow(1 + k / m, m);
export function checkS3(k: number): Check {
  if (near(k, 2)) return { ok: true, message: "Eso es: es una indeterminación 1 elevado a infinito, y (1 + k/n)ⁿ tiende a e elevado a k. Con k = 2, a e² ≈ 7,39." };
  if (k < 2) return { ok: false, message: "La sucesión se queda por debajo de la recta objetivo: su límite es e elevado a k, y necesitas un k mayor." };
  return { ok: false, message: "La sucesión se va por encima de la recta objetivo: su límite es e elevado a k, y necesitas un k menor." };
}

// ── 4. Series geométricas ───────────────────────────────────────────────
/** 1 + r + r² + … = 1/(1 − r); suma 4 con r = 0,75. */
export const S4 = { rMin: 0.1, rMax: 0.95, step: 0.05, initial: 0.5, objetivo: 4, solucion: 0.75 } as const;
export const parcialS4 = (r: number) => (k: number) => (1 - Math.pow(r, k)) / (1 - r);
export const sumaS4 = (r: number) => 1 / (1 - r);
export function checkS4(r: number): Check {
  if (near(r, 0.75)) return { ok: true, message: "Eso es: con |r| < 1 la serie converge a 1/(1 − r), y 1/(1 − 0,75) = 4." };
  if (r < 0.75) return { ok: false, message: "Las sumas parciales se estabilizan por debajo de 4: la suma es 1/(1 − r). Sube la razón." };
  return { ok: false, message: "Las sumas parciales pasan de 4: la suma es 1/(1 − r). Baja la razón." };
}

// ── 5. Términos positivos: criterio de la integral ──────────────────────
/** Σ 1/nᵖ frente a ∫₁^∞ x⁻ᵖ dx = 1/(p − 1) si p > 1; se pide área 1, p = 2. */
export const S5 = { pMin: 0.5, pMax: 3, step: 0.25, initial: 1.5, solucion: 2 } as const;
export const fS5 = (p: number) => (x: number) => Math.pow(x, -p);
/** Área bajo x⁻ᵖ desde 1 hasta el infinito, o `null` si es infinita. */
export const areaS5 = (p: number): number | null => (p > 1 ? 1 / (p - 1) : null);
export function checkS5(p: number): Check {
  if (near(p, 2)) return { ok: true, message: "Eso es: con p = 2 el área desde 1 es 1/(p − 1) = 1, finita, y por el criterio de la integral la serie de 1/n² converge." };
  if (p <= 1) return { ok: false, message: "Con p ≤ 1 el área bajo la curva es infinita, y la serie diverge: sube p." };
  if (p < 2) return { ok: false, message: "El área es finita, pero mayor que 1: vale 1/(p − 1). Sube p." };
  return { ok: false, message: "El área es menor que 1: vale 1/(p − 1). Baja p." };
}

// ── 6. Cociente y raíz ──────────────────────────────────────────────────
/** aₙ = n²/cⁿ: el cociente aₙ₊₁/aₙ tiende a 1/c. La menor c del control con la que converge es 1,5. */
export const S6 = { cMin: 0.5, cMax: 4, step: 0.5, initial: 0.5, solucion: 1.5 } as const;
export const cocienteS6 = (c: number) => (k: number) => ((k + 1) * (k + 1)) / (k * k * c);
export function checkS6(c: number): Check {
  if (near(c, 1.5)) return { ok: true, message: "Eso es: el cociente tiende a 1/c = 2/3, menor que 1, y la serie converge. Con c = 1 el límite es 1 y el criterio no decide; de hecho, n² no tiende a 0 y diverge." };
  if (near(c, 1)) return { ok: false, message: "Con c = 1 el cociente tiende a 1 y el criterio no decide; y el término general, n², no tiende a 0: diverge." };
  if (c < 1) return { ok: false, message: "El cociente tiende a 1/c, que es mayor que 1: la serie diverge. Sube c." };
  return { ok: false, message: "Con esa c converge, pero hay una menor en el control con la que también converge." };
}

// ── 7. Alternadas ───────────────────────────────────────────────────────
/** 1 − 1/2 + 1/3 − … = ln 2; por Leibniz, |Sₙ − S| < 1/(n + 1). Error menor que 0,1 desde n = 10. */
export const S7 = { nMin: 1, nMax: 30, initial: 3, solucion: 10, tol: 0.1 } as const;
export const parcialS7 = (k: number) => {
  let s = 0;
  for (let i = 1; i <= k; i += 1) s += (i % 2 === 1 ? 1 : -1) / i;
  return s;
};
export const SUMA_S7 = Math.LN2;
export function checkS7(k: number): Check {
  if (k === S7.solucion) return { ok: true, message: "Eso es: por Leibniz el error es menor que el primer término que no se suma, 1/(n + 1). Con n = 10 es 1/11, menor que 0,1." };
  if (k < S7.solucion) return { ok: false, message: `La cota del error es 1/${k + 1}, que no es menor que 0,1: suma más términos.` };
  return { ok: false, message: "Con esos términos el error también es menor que 0,1, pero bastan menos." };
}

// ── 8. Series de potencias ──────────────────────────────────────────────
/** Σ (x − 1)ⁿ/3ⁿ: centro 1, radio 3; converge en (−2; 4). Se arrastra el extremo derecho, 4. */
export const S8 = { centro: 1, radio: 3, xMin: 1.5, xMax: 6, step: 0.25, initial: 2, solucion: 4 } as const;
export const fS8 = (x: number) => 3 / (4 - x);
export const parcialS8 = (N: number) => (x: number) => {
  let s = 0;
  let t = 1;
  for (let i = 0; i <= N; i += 1) {
    s += t;
    t *= (x - 1) / 3;
  }
  return s;
};
export function checkS8(x: number): Check {
  if (near(x, 4)) return { ok: true, message: "Eso es: con la raíz, L = 1/3 y R = 3. Centrado en 1, el intervalo llega a 4; en x = 4 la serie es 1 + 1 + 1 + …, que diverge." };
  if (x < 4) return { ok: false, message: "La serie también converge un poco más a la derecha: el radio es 1/L, con L el límite de la raíz n-ésima de 1/3ⁿ." };
  return { ok: false, message: "Ahí la serie ya no converge: el término (x − 1)/3 pasa de 1 en valor absoluto. Acerca el extremo." };
}

// ── 9. Series de Taylor ─────────────────────────────────────────────────
/** arctg x = x − x³/3 + x⁵/5 − …; en x = 0,5, error < 0,001 con 4 términos. */
export const S9 = { x: 0.5, nMin: 1, nMax: 8, initial: 1, solucion: 4, tol: 0.001 } as const;
export const taylorS9 = (N: number) => (x: number) => {
  let s = 0;
  for (let k = 0; k < N; k += 1) s += ((k % 2 === 0 ? 1 : -1) * Math.pow(x, 2 * k + 1)) / (2 * k + 1);
  return s;
};
export const cotaS9 = (N: number) => Math.pow(S9.x, 2 * N + 1) / (2 * N + 1);
export function checkS9(N: number): Check {
  if (N === S9.solucion) return { ok: true, message: "Eso es: la serie es alternada en x = 0,5 y el error es menor que el primer término que no se suma, 0,5⁹/9 ≈ 0,0002." };
  if (N < S9.solucion) return { ok: false, message: "La cota del error, el primer término que no sumas, aún no baja de 0,001: añade términos." };
  return { ok: false, message: "Con esos términos el error es menor que 0,001, pero bastan menos." };
}
