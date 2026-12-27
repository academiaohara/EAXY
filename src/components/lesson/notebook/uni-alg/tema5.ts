import type { Cx } from "./plano";
import { aplicar } from "./tema4";
import { det, esEscalonada, rango, type Check, type Matriz } from "./tema2";

/**
 * Álgebra Lineal · Tema 5 (Diagonalización): cuentas con valores y vectores propios y corrección de los retos de las
 * lecciones E01…E08.
 */

export const LEVEL = "Álgebra Lineal; Tema 5";

export type { Check, Matriz };

const EPS = 1e-9;
const nulo = (v: Cx) => v[0] === 0 && v[1] === 0;
const t = (v: Cx) => `(${v[0]}; ${v[1]})`.replace(/-/g, "−");
const num = (v: number) => String(v).replace("-", "−").replace(".", ",");

/** A − λI. */
export const menosLambda = (a: Matriz, l: number): Matriz => a.map((fila, i) => fila.map((v, j) => (i === j ? v - l : v)));

/** Polinomio característico evaluado en λ: det(A − λI). */
export const caracteristico = (a: Matriz, l: number) => det(menosLambda(a, l));

/** Dimensión del subespacio propio S(λ) = Ker(A − λI). */
export const dimPropio = (a: Matriz, l: number) => a.length - rango(menosLambda(a, l));

/** Si v es vector propio de A (2 × 2), su valor propio; si no lo es, null. */
export function valorPropio(a: Matriz, v: Cx): number | null {
  if (nulo(v)) return null;
  const w = aplicar(a, v);
  if (Math.abs(w[0] * v[1] - w[1] * v[0]) > EPS) return null;
  return v[0] !== 0 ? w[0] / v[0] : w[1] / v[1];
}

// ── 1. Un vector propio de valor propio −1 ──────────────────────────────
/** S(2) es la recta y = x y S(−1), la recta x + 2y = 0. */
export const AR1: Matriz = [
  [0, 2],
  [1, 1],
];
export const R1 = { p: [1, 0] as Cx, min: [-2, -1] as Cx, max: [2, 2] as Cx };
export function checkR1(p: Cx): Check {
  if (nulo(p)) return { ok: false, message: "El vector nulo no cuenta como vector propio: cumpliría T(0) = λ · 0 con cualquier λ." };
  const l = valorPropio(AR1, p);
  if (l === -1) return { ok: true, message: `Eso es: T${t(p)} = ${t(aplicar(AR1, p))}, el mismo vector con el sentido cambiado. Es un vector propio de valor propio −1.` };
  if (l === 2) return { ok: false, message: `T${t(p)} = ${t(aplicar(AR1, p))} es 2v: es un vector propio, pero de valor propio 2. Busca el que cambia de sentido.` };
  return { ok: false, message: `T(v) = ${t(aplicar(AR1, p))} no cae en la recta de v. Mueve v hasta que las dos flechas queden en la misma recta y con sentidos opuestos.` };
}

// ── 2. El determinante de A − λI se anula ───────────────────────────────
export const AR2: Matriz = [
  [3, 1],
  [2, 2],
];
export const R2 = { l: 0, min: 0, max: 5 };
export function checkR2(l: number): Check {
  const d = caracteristico(AR2, l);
  if (l === 4) return { ok: true, message: "Eso es: con λ = 4, las columnas de A − 4I son (−1; 2) y (1; −2), alineadas. El determinante es 0 y 4 es el mayor valor propio." };
  if (d === 0) return { ok: false, message: "λ = 1 también anula el determinante, así que es valor propio, pero no el mayor. Sigue aumentando λ." };
  return { ok: false, message: `Con λ = ${num(l)}, det(A − λI) = ${num(d)}: el paralelogramo tiene área y λ no es valor propio.` };
}

// ── 3. Dimensión de S(2) escalonando A − 2I ─────────────────────────────
/** A = (0 1 1; 1 0 1; 1 1 0). Valores propios: 2 (simple) y −1 (doble). */
export const AR3: Matriz = [
  [0, 1, 1],
  [1, 0, 1],
  [1, 1, 0],
];
export const R3: Matriz = menosLambda(AR3, 2);
export function checkR3(m: Matriz): Check {
  if (esEscalonada(m)) return { ok: true, message: "Eso es: quedan dos filas no nulas, rg(A − 2I) = 2 y dim S(2) = 3 − 2 = 1. Es lo que toca con un valor propio simple." };
  return { ok: false, message: "Aún no está escalonada. Pon arriba una fila que empiece por 1, haz ceros debajo y después usa la segunda fila para anular la tercera." };
}

// ── 4. Cuándo deja de ser diagonalizable (1 1; 0 c) ─────────────────────
export const R4 = { c: 3, min: -1, max: 4 };
export const matrizR4 = (c: number): Matriz => [
  [1, 1],
  [0, c],
];
export function checkR4(c: number): Check {
  if (c === 1) return { ok: true, message: "Eso es: con c = 1 el valor propio 1 es doble, pero las dos rectas se han juntado en una: dim S(1) = 1. No hay base de vectores propios." };
  return { ok: false, message: `Con c = ${num(c)} hay dos valores propios distintos, 1 y ${num(c)}, y dos rectas propias: es diagonalizable. Busca el c que junta las dos rectas.` };
}

// ── 5. Las columnas de P para D = (3 0; 0 −1) ───────────────────────────
export const AR5: Matriz = [
  [1, 2],
  [2, 1],
];
export const R5 = { p1: [1, 0] as Cx, p2: [0, 1] as Cx, min: [-2, -2] as Cx, max: [2, 2] as Cx };
export function checkR5(p1: Cx, p2: Cx): Check {
  if (nulo(p1) || nulo(p2)) return { ok: false, message: "Una columna nula no vale: P tiene que ser inversible." };
  const l1 = valorPropio(AR5, p1);
  const l2 = valorPropio(AR5, p2);
  if (l1 === 3 && l2 === -1) return { ok: true, message: "Eso es: Ap₁ = 3p₁ y Ap₂ = −p₂. Con esas columnas, P⁻¹AP = (3 0; 0 −1)." };
  if (l1 === -1 && l2 === 3) return { ok: false, message: "Son vectores propios, pero en el otro orden: así sale D = (−1 0; 0 3). La primera columna es la del 3." };
  if (l1 === 3) return { ok: false, message: "p₁ ya es vector propio de valor propio 3. Falta p₂: su imagen tiene que ser −p₂." };
  if (l2 === -1) return { ok: false, message: "p₂ ya es vector propio de valor propio −1. Falta p₁: su imagen tiene que ser 3p₁." };
  return { ok: false, message: "Las flechas discontinuas son Ap₁ y Ap₂. Cada una tiene que quedar en la recta de su vector: Ap₁ = 3p₁ y Ap₂ = −p₂." };
}

// ── 6. Un par de valores propios conjugados: traza 2 y determinante 5 ───
export const AR6: Matriz = [
  [3, -2],
  [4, -1],
];
export const R6 = { l: [0, 1] as Cx, min: [-3, -3] as Cx, max: [3, 3] as Cx };
/** Suma y producto de λ = a + bi y su conjugado. */
export const sumaProducto = (l: Cx) => ({ suma: 2 * l[0], producto: l[0] * l[0] + l[1] * l[1] });
export function checkR6(l: Cx): Check {
  const { suma, producto } = sumaProducto(l);
  if (suma === 2 && producto === 5) return { ok: true, message: "Eso es: 1 + 2i y su conjugado 1 − 2i suman 2, la traza de A, y su producto es 5, el determinante." };
  if (suma === 2) return { ok: false, message: `La suma ya es 2, como la traza. El producto es ${num(producto)} y tiene que ser det A = 5: cambia la parte imaginaria.` };
  if (producto === 5) return { ok: false, message: `El producto ya es 5, como el determinante. La suma es ${num(suma)} y tiene que ser la traza, 2: cambia la parte real.` };
  return { ok: false, message: `La suma es ${num(suma)} y el producto, ${num(producto)}. Tienen que ser la traza, 3 − 1 = 2, y el determinante, −3 + 8 = 5.` };
}

// ── 7. C₁ y C₂ del problema de valor inicial ────────────────────────────
/** Y′ = AY con A = (1 2; 2 1): Y = C₁e^{3x}(1; 1) + C₂e^{−x}(1; −1), con Y(0) = (3; 1). */
export const R7 = { c1: 1, c2: 1, min: -2, max: 3, y0: [3, 1] as Cx };
export const solucionR7 = (c1: number, c2: number, x: number): Cx => {
  const a = c1 * Math.exp(3 * x);
  const b = c2 * Math.exp(-x);
  return [a + b, a - b];
};
export function checkR7(c1: number, c2: number): Check {
  if (c1 === 2 && c2 === 1) return { ok: true, message: "Eso es: Y(0) = 2(1; 1) + 1(1; −1) = (3; 1). Con C₁ = 2 y C₂ = 1, la curva es la única solución que pasa por ese punto en x = 0." };
  if (c1 === 1 && c2 === 2) return { ok: false, message: "Los tienes cambiados: así Y(0) = (3; −1). C₁ multiplica a (1; 1) y C₂, a (1; −1)." };
  return { ok: false, message: `Ahora la curva pasa por Y(0) = ${t(solucionR7(c1, c2, 0))}. Reparte (3; 1) entre los dos vectores propios: C₁ + C₂ = 3 y C₁ − C₂ = 1.` };
}

// ── 8. Parte real e imaginaria de λ desde la gráfica ────────────────────
export const R8 = { a: 0, b: 1, aMin: -1, aMax: 0.5, aPaso: 0.5, bMin: 1, bMax: 4, a0: -0.5, b0: 2 };
export const onda = (a: number, b: number) => (x: number) => Math.exp(a * x) * Math.cos(b * x);
export function checkR8(a: number, b: number): Check {
  const okA = a === R8.a0;
  const okB = b === R8.b0;
  if (okA && okB) return { ok: true, message: "Eso es: λ = −0,5 ± 2i. La parte real negativa apaga la oscilación y la parte imaginaria marca su frecuencia." };
  if (okB) return { ok: false, message: "La frecuencia ya coincide: los cortes con el eje caen en el mismo sitio. Falta a, que decide si las ondas crecen o se apagan." };
  if (okA) return { ok: false, message: "Las ondas ya se apagan al mismo ritmo. Falta b: haz coincidir los cortes con el eje." };
  return { ok: false, message: "Fíjate primero en los cortes con el eje, que dan b, y después en cómo cambia la altura de las ondas, que da a." };
}
