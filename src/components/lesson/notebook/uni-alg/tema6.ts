import type { Cx } from "./plano";
import { aplicar } from "./tema4";
import { det, producto, traspuesta, type Check, type Matriz } from "./tema2";

/**
 * Álgebra Lineal · Tema 6 (Geometría euclídea): cuentas con un producto escalar dado por su matriz de Gram y corrección
 * de los retos de las lecciones F01…F09.
 */

export const LEVEL = "Álgebra Lineal; Tema 6";

export type { Check, Matriz };

const EPS = 1e-9;
const nulo = (v: Cx) => v[0] === 0 && v[1] === 0;
const t = (v: Cx) => `(${num(v[0])}; ${num(v[1])})`;
const num = (v: number) => String(Number(v.toFixed(4))).replace("-", "−").replace(".", ",");

/** Producto escalar usual del plano. */
export const USUAL: Matriz = [
  [1, 0],
  [0, 1],
];

/** x · y = XᵗGY en el plano. */
export function escalar(x: Cx, y: Cx, g: Matriz = USUAL): number {
  const gy = aplicar(g, y);
  return x[0] * gy[0] + x[1] * gy[1];
}

/** Norma de x con el producto de matriz G. */
export const norma = (x: Cx, g: Matriz = USUAL) => Math.sqrt(escalar(x, x, g));

/** Ángulo entre x e y, en grados. */
export const anguloGrados = (x: Cx, y: Cx, g: Matriz = USUAL) =>
  (Math.acos(Math.min(1, Math.max(-1, escalar(x, y, g) / (norma(x, g) * norma(y, g))))) * 180) / Math.PI;

/** Matriz de Gram en otra base: CᵗGC, con los vectores nuevos en las columnas de C. */
export const gramEnBase = (g: Matriz, c: Matriz): Matriz => producto(traspuesta(c), producto(g, c));

/** ¿Es una matriz de Gram? Simétrica y con todos los menores principales positivos. */
export function esGram(g: Matriz): boolean {
  const simetrica = g.every((f, i) => f.every((v, j) => Math.abs(v - g[j]![i]!) < EPS));
  return simetrica && g.every((_, k) => det(g.slice(0, k + 1).map((f) => f.slice(0, k + 1))) > EPS);
}

/** ¿Es simétrico el operador de matriz A con el producto de matriz G? GA tiene que ser simétrica. */
export function esOperadorSimetrico(g: Matriz, a: Matriz): boolean {
  const ga = producto(g, a);
  return ga.every((f, i) => f.every((v, j) => Math.abs(v - ga[j]![i]!) < EPS));
}

/** Proyección ortogonal de v sobre la recta de u: ((v · u)/(u · u)) u. */
export function proyeccion(v: Cx, u: Cx, g: Matriz = USUAL): Cx {
  const k = escalar(v, u, g) / escalar(u, u, g);
  return [k * u[0], k * u[1]];
}

// ── 1. Un producto escalar que valga 5 ──────────────────────────────────
export const R1 = { x: [2, 1] as Cx, y: [0, 1] as Cx, min: [-2, -2] as Cx, max: [3, 3] as Cx };
export function checkR1(y: Cx): Check {
  const v = escalar(R1.x, y);
  if (v === 5) return { ok: true, message: `Eso es: 2 · ${num(y[0])} + 1 · ${num(y[1])} = 5. Hay más vectores que valen: todos los que acaban en la recta discontinua, 2y₁ + y₂ = 5.`.replace("· −2 ", "· (−2) ").replace("· −1 ", "· (−1) ") };
  if (v === 0) return { ok: false, message: "Ahora x · y = 0: los dos vectores son perpendiculares. Inclina y hacia x para que el producto crezca." };
  if (v < 0) return { ok: false, message: `x · y = ${num(v)} es negativo: el ángulo es mayor de 90°. Lleva y al lado de x.` };
  return { ok: false, message: `Ahora x · y = ${num(v)}. ${v < 5 ? "Alarga y o acércalo más a x." : "Acorta y o sepáralo de x."}` };
}

// ── 2. Una base con la matriz de Gram pedida ────────────────────────────
/** Producto de matriz (1 1; 1 2). Con u₁ = (1; 0), u₂ = (1; 1) da la matriz (1 2; 2 5). */
export const G2: Matriz = [
  [1, 1],
  [1, 2],
];
export const R2 = { u1: [1, 0] as Cx, u2: [0, 1] as Cx, min: [-2, -2] as Cx, max: [3, 2] as Cx };
export function checkR2(u2: Cx): Check {
  if (u2[1] === 0) return { ok: false, message: "Así u₁ y u₂ están en la misma recta y no forman una base." };
  const c = escalar(R2.u1, u2, G2);
  const d = escalar(u2, u2, G2);
  if (c === 2 && d === 5) return { ok: true, message: `Eso es: con u₂ = ${t(u2)}, u₁ · u₂ = 2 y u₂ · u₂ = 5. La matriz de Gram en {u₁; u₂} es (1 2; 2 5).` };
  if (c === 2) return { ok: false, message: `u₁ · u₂ ya es 2. Falta u₂ · u₂, que ahora vale ${num(d)} y tiene que ser 5.` };
  if (d === 5) return { ok: false, message: `u₂ · u₂ ya es 5. Falta u₁ · u₂, que ahora vale ${num(c)} y tiene que ser 2.` };
  return { ok: false, message: `Ahora u₁ · u₂ = ${num(c)} y u₂ · u₂ = ${num(d)}. Con u₂ = (a; b), u₁ · u₂ = a + b: empieza por esa suma, que tiene que ser 2.` };
}

// ── 3. Cuándo deja de ser producto escalar (1 a; a 4) ───────────────────
export const R3 = { a: 0, min: -3, max: 3, paso: 0.5 };
export const matrizR3 = (a: number): Matriz => [
  [1, a],
  [a, 4],
];
export function checkR3(a: number): Check {
  const d = 4 - a * a;
  if (Math.abs(a) === 2) return { ok: true, message: `Eso es: con a = ${num(a)} el determinante es 0 y la elipse se ha abierto en dos rectas. Hay un vector no nulo con x · x = 0. Es producto escalar solo si −2 < a < 2.` };
  if (d > 0) return { ok: false, message: `Con a = ${num(a)}, el determinante es ${num(d)}, positivo: la curva es una elipse y sigue siendo un producto escalar.` };
  return { ok: false, message: `Con a = ${num(a)} ya no es producto escalar, pero te has pasado: el determinante es ${num(d)}. Busca el primer valor que falla.` };
}

// ── 4. Norma √10 y ángulo de 45° ────────────────────────────────────────
export const R4 = { u: [1, 2] as Cx, v: [3, 0] as Cx, min: [-3, -1] as Cx, max: [4, 3] as Cx };
export function checkR4(v: Cx): Check {
  if (nulo(v)) return { ok: false, message: "El vector nulo no forma ángulo con nadie: su norma es 0." };
  const okN = Math.abs(escalar(v, v) - 10) < EPS;
  const ang = anguloGrados(R4.u, v);
  const okA = Math.abs(ang - 45) < 1e-6;
  if (okN && okA) return { ok: true, message: `Eso es: u · v = 5, y 5/(√5 · √10) = 1/√2, el coseno de 45°. Con v = ${t(v)}, además, la norma es √10.` };
  if (okN) return { ok: false, message: `La norma ya es √10. El ángulo es de ${num(Number(ang.toFixed(1)))}°: busca otro punto a la misma distancia del origen.` };
  if (okA) return { ok: false, message: `El ángulo ya es de 45°. La norma es √${num(escalar(v, v))} y tiene que ser √10.` };
  return { ok: false, message: `Ahora ‖v‖ = √${num(escalar(v, v))} y el ángulo es de ${num(Number(ang.toFixed(1)))}°. Para que la norma sea √10, los cuadrados de las componentes tienen que sumar 10.`.replace(/‖v‖/g, "la norma de v") };
}

// ── 5. Gram-Schmidt: cuánto hay que restar ──────────────────────────────
export const R5 = { v1: [2, 1] as Cx, v2: [3, 4] as Cx, k: 0, min: -1, max: 3, paso: 0.5 };
/** Extremo de k·v₁ y vector v₂ − k·v₁. */
export const pieR5 = (k: number): Cx => [k * R5.v1[0], k * R5.v1[1]];
export const restoR5 = (k: number): Cx => [R5.v2[0] - k * R5.v1[0], R5.v2[1] - k * R5.v1[1]];
/** El múltiplo de v₁ más cercano a un punto del plano, en pasos de 0,5. */
export function multiploR5(z: Cx): number {
  const k = escalar(z, R5.v1) / escalar(R5.v1, R5.v1);
  return Math.min(R5.max, Math.max(R5.min, Math.round(k / R5.paso) * R5.paso));
}
export function checkR5(k: number): Check {
  const w = restoR5(k);
  const p = escalar(w, R5.v1);
  if (p === 0) return { ok: true, message: "Eso es: k = (v₂ · u₁)/(u₁ · u₁) = 10/5 = 2. Queda u₂ = (3; 4) − 2(2; 1) = (−1; 2), y u₁ · u₂ = −2 + 2 = 0." };
  return { ok: false, message: `Con k = ${num(k)}, u₂ = ${t(w)} y u₁ · u₂ = ${num(p)}. ${p > 0 ? "Aún queda parte de u₂ en la dirección de u₁: resta más." : "Has restado de más."}` };
}

// ── 6. El suplemento ortogonal con otro producto ────────────────────────
export const U6: Cx = [1, 1];
export const R6 = { w: [-1, 1] as Cx, min: [-4, -3] as Cx, max: [4, 3] as Cx };
export function checkR6(w: Cx): Check {
  if (nulo(w)) return { ok: false, message: "El vector nulo está en todos los subespacios, pero no genera la recta. Mueve w." };
  const v = escalar(U6, w, G2);
  if (v === 0) return { ok: true, message: `Eso es: u · w = 2 · (${num(w[0])}) + 3 · (${num(w[1])}) = 0. Con este producto, U⊥ es la recta 2x + 3y = 0, aunque en el dibujo no forme 90° con U.` };
  if (w[0] === -w[1]) return { ok: false, message: `En el dibujo parecen perpendiculares, pero eso es con el producto usual. Con este, u · w = 2x + 3y = ${num(v)}.` };
  return { ok: false, message: `Ahora u · w = 2x + 3y = ${num(v)}, y tiene que ser 0.` };
}

// ── 7. Un vector con proyección y distancia dadas ───────────────────────
export const U7: Cx = [1, 1];
export const R7 = { v: [0, 1] as Cx, p: [2, 2] as Cx, min: [-1, -1] as Cx, max: [4, 4] as Cx };
export function checkR7(v: Cx): Check {
  const p = proyeccion(v, U7);
  const d2 = (v[0] - p[0]) ** 2 + (v[1] - p[1]) ** 2;
  const okP = Math.abs(p[0] - 2) < EPS;
  const okD = Math.abs(d2 - 2) < EPS;
  if (okP && okD) return { ok: true, message: `Eso es: v = (2; 2) + ${t([v[0] - p[0], v[1] - p[1]])}. La primera parte está en U y la segunda es ortogonal a U, de norma √2.` };
  if (okP) return { ok: false, message: `La proyección ya es (2; 2). La distancia a U es ${d2 < EPS ? "0" : `√${num(d2)}`} y tiene que ser √2: muévete en perpendicular a U.` };
  if (okD) return { ok: false, message: `La distancia ya es √2. La proyección es ${t(p)} y tiene que ser (2; 2): muévete en paralelo a U.` };
  return { ok: false, message: `La proyección es ${t(p)} y tiene que ser (2; 2). Fíjate en que solo depende de la suma de las componentes de v.` };
}

// ── 8. ¿Operador simétrico? A = (3 a; 1 2) con G = (1 0; 0 2) ───────────
export const G8: Matriz = [
  [1, 0],
  [0, 2],
];
export const R8 = { a: 1, min: -1, max: 4 };
export const matrizR8 = (a: number): Matriz => [
  [3, a],
  [1, 2],
];
export function checkR8(a: number): Check {
  if (esOperadorSimetrico(G8, matrizR8(a))) return { ok: true, message: "Eso es: GA = (3 2; 2 4) es simétrica, así que T es un operador simétrico, aunque A = (3 2; 1 2) no lo sea." };
  if (a === 1) return { ok: false, message: "A es simétrica, pero la base no es ortonormal: aquí la que cuenta es GA, y sus dos números fuera de la diagonal son 1 y 2." };
  return { ok: false, message: `Con a = ${num(a)}, GA tiene ${num(a)} y 2 fuera de la diagonal. Tienen que ser iguales.` };
}

// ── 9. La base ortonormal que diagonaliza (2 2; 2 −1) ───────────────────
export const AR9: Matriz = [
  [2, 2],
  [2, -1],
];
export const R9 = { u: [1, 0] as Cx, min: [-2, -2] as Cx, max: [2, 2] as Cx };
export const giro90 = (u: Cx): Cx => [u[1] === 0 ? 0 : -u[1], u[0]];
/** Matriz de T en la base {u/‖u‖, u′/‖u‖}, con u′ el giro de 90° de u. */
export function matrizR9(u: Cx): Matriz {
  const v = giro90(u);
  const m = escalar(u, u);
  const tu = aplicar(AR9, u);
  const tv = aplicar(AR9, v);
  return [
    [escalar(u, tu) / m, escalar(u, tv) / m],
    [escalar(v, tu) / m, escalar(v, tv) / m],
  ];
}
export function checkR9(u: Cx): Check {
  if (nulo(u)) return { ok: false, message: "Con el vector nulo no hay base. Mueve u₁." };
  const m = matrizR9(u);
  if (Math.abs(m[0]![1]!) > EPS) return { ok: false, message: `La base ya es ortogonal, pero fuera de la diagonal queda ${num(Number(m[0]![1]!.toFixed(1)))}. Gira u₁ hasta que T(u₁) caiga en su recta.` };
  if (Math.abs(m[0]![0]! - 3) < EPS) return { ok: true, message: `Eso es: u₁ = ${t(u)} es propio de valor 3 y u₂ = ${t(giro90(u))}, de valor −2. Divididos entre √${num(escalar(u, u))} forman la base ortonormal que diagonaliza T.` };
  return { ok: false, message: "La matriz ya es diagonal, pero en el orden (−2; 3). Lleva u₁ a la recta del valor propio 3." };
}
