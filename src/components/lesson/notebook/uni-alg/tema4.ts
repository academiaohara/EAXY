import type { Cx } from "./plano";
import { rango, type Check, type Matriz } from "./tema2";

/**
 * Álgebra Lineal · Tema 4 (Aplicaciones lineales): cuentas con matrices 2 × 2 y corrección de los retos de las
 * lecciones D01…D07. Los vectores del plano son pares de enteros.
 */

export const LEVEL = "Álgebra Lineal; Tema 4";

export type { Check, Matriz };

/** Imagen de un vector del plano por la matriz A (2 × 2). */
export const aplicar = (a: Matriz, v: Cx): Cx => [a[0]![0]! * v[0] + a[0]![1]! * v[1], a[1]![0]! * v[0] + a[1]![1]! * v[1]];
const iguales = (a: Cx, b: Cx) => a[0] === b[0] && a[1] === b[1];
const nulo = (a: Cx) => a[0] === 0 && a[1] === 0;
const t = (v: Cx) => `(${v[0]}; ${v[1]})`.replace(/-/g, "−");

/** Producto de matrices (la de la composición S ∘ T es S·T). */
export function compon(s: Matriz, tt: Matriz): Matriz {
  return s.map((fila) => tt[0]!.map((_, j) => fila.reduce((acc, v, k) => acc + v * tt[k]![j]!, 0)));
}

/** Dimensiones del núcleo y de la imagen de la aplicación de matriz A (m × n): dim Im = rg A, dim Ker = n − rg A. */
export function dimensiones(a: Matriz) {
  const n = a[0]!.length;
  const dimIm = rango(a);
  return { n, m: a.length, dimIm, dimKer: n - dimIm, inyectiva: dimIm === n, suprayectiva: dimIm === a.length };
}

// ── 1. Linealidad: la imagen de 2u − v ──────────────────────────────────
/** Solo se conocen T(u) y T(v); hay que colocar T(2u − v). */
export const R1 = { tu: [1, 1] as Cx, tv: [-1, 1] as Cx, coef: [2, -1] as Cx, p: [0, 0] as Cx, min: [-4, -3] as Cx, max: [4, 3] as Cx };
export const objetivoR1: Cx = [R1.coef[0] * R1.tu[0] + R1.coef[1] * R1.tv[0], R1.coef[0] * R1.tu[1] + R1.coef[1] * R1.tv[1]];
export function checkR1(p: Cx): Check {
  if (iguales(p, objetivoR1)) return { ok: true, message: "Eso es: T(2u − v) = 2T(u) − T(v) = (2; 2) − (−1; 1) = (3; 1). Sin conocer u ni v, la linealidad basta." };
  if (iguales(p, [1, 3])) return { ok: false, message: "Ese es 2T(u) + T(v). El coeficiente de v es −1: hay que restar T(v), no sumarlo." };
  if (iguales(p, [2, 2])) return { ok: false, message: "Ese es 2T(u). Falta restarle T(v)." };
  return { ok: false, message: `Ahora el punto está en ${t(p)}. Recorre dos veces T(u) y después T(v) hacia atrás.` };
}

// ── 2. Determinada por una base: T(e₁) y T(e₂) desde T(1; 1) y T(1; −1) ─
export const R2 = { a: [1, 1] as Cx, b: [1, -1] as Cx, ta: [3, 1] as Cx, tb: [1, -1] as Cx, c1: [1, 0] as Cx, c2: [0, 1] as Cx, min: [-3, -3] as Cx, max: [4, 3] as Cx };
/** Con T(e₁) = c₁ y T(e₂) = c₂, las imágenes de (1; 1) y (1; −1) son c₁ + c₂ y c₁ − c₂. */
export const derivadasR2 = (c1: Cx, c2: Cx) => ({ ta: [c1[0] + c2[0], c1[1] + c2[1]] as Cx, tb: [c1[0] - c2[0], c1[1] - c2[1]] as Cx });
export function checkR2(c1: Cx, c2: Cx): Check {
  const { ta, tb } = derivadasR2(c1, c2);
  const okA = iguales(ta, R2.ta);
  const okB = iguales(tb, R2.tb);
  if (okA && okB) return { ok: true, message: "Eso es: T(e₁) = (2; 0) y T(e₂) = (1; 1). Con ellas, T(x; y) = (2x + y; y) y la matriz es (2 1; 0 1)." };
  if (okA) return { ok: false, message: `T(1; 1) ya cae en (3; 1), pero T(1; −1) = c₁ − c₂ = ${t(tb)}, y tiene que ser (1; −1).` };
  if (okB) return { ok: false, message: `T(1; −1) ya cae en (1; −1), pero T(1; 1) = c₁ + c₂ = ${t(ta)}, y tiene que ser (3; 1).` };
  return { ok: false, message: "Las dos flechas discontinuas son c₁ + c₂ y c₁ − c₂. Mueve c₁ y c₂ hasta que caigan en los dos puntos huecos." };
}

// ── 3. Matriz asociada desde datos sueltos: (vectores | imágenes) → (I | Aᵗ) ─
/** Filas: v | T(v). T(1, 0, 1) = (0, 0), T(1, 1, 0) = (1, 1), T(0, 0, 1) = (1, 0). */
export const R3: Matriz = [
  [1, 0, 1, 0, 0],
  [1, 1, 0, 1, 1],
  [0, 0, 1, 1, 0],
];
export function checkR3(m: Matriz): Check {
  const id = m.every((f, i) => f.slice(0, 3).every((v, j) => v === (i === j ? 1 : 0)));
  if (id) {
    const cols = m.map((f) => `(${f[3]}; ${f[4]})`.replace(/-/g, "−"));
    return { ok: true, message: `Eso es: a la derecha quedan T(e₁) = ${cols[0]}, T(e₂) = ${cols[1]} y T(e₃) = ${cols[2]}. Puestas en columnas dan la matriz A = (−1 2 1; 0 1 0).` };
  }
  return { ok: false, message: "A la izquierda aún no está la identidad. Resta F₃ a F₁ y después F₁ a F₂." };
}

// ── 4. Semejanza: en la base B de la rejilla la matriz es diagonal ──────
/** B = {u = (1; 1), v = (−1; 1)}; T(u) = 2u y T(v) = −v. Hay que colocar T(w) con w = (2; 0) = u − v. */
export const R4 = { u: [1, 1] as Cx, v: [-1, 1] as Cx, d: [2, -1] as Cx, w: [2, 0] as Cx, p: [0, 0] as Cx, min: [-4, -2] as Cx, max: [4, 4] as Cx };
/** Matriz de T en la canónica, A = P D P⁻¹ = ½ (1 3; 3 1). */
export const AR4: Matriz = [
  [0.5, 1.5],
  [1.5, 0.5],
];
export function checkR4(p: Cx): Check {
  if (iguales(p, [1, 3])) return { ok: true, message: "Eso es: w = u − v tiene coordenadas (1; −1) en B; la matriz diagonal las lleva a (2; 1), que es 2u + v = (1; 3)." };
  if (iguales(p, [4, 0])) return { ok: false, message: "Has aplicado la matriz diagonal a las coordenadas canónicas (2; 0). D solo vale para coordenadas en B: w = u − v." };
  if (iguales(p, [3, 1])) return { ok: false, message: "Ese es 2u − v. El factor de v es −1 y w ya lleva −v: −1 · (−1) = +1, así que es 2u + v." };
  return { ok: false, message: `El punto está en ${t(p)}. Escribe w con la rejilla de B, multiplica el paso por u por 2 y el paso por v por −1.` };
}

// ── 5. Núcleo: un vector no nulo que T lleva al 0 ───────────────────────
export const AR5: Matriz = [
  [1, -1],
  [-2, 2],
];
export const R5 = { p: [1, 0] as Cx, min: [-3, -2] as Cx, max: [3, 3] as Cx };
export function checkR5(p: Cx): Check {
  const tp = aplicar(AR5, p);
  if (nulo(p)) return { ok: false, message: "El vector nulo siempre va al 0: está en el núcleo de cualquier aplicación lineal. Busca otro." };
  if (nulo(tp)) return { ok: true, message: `Eso es: T${t(p)} = (0; 0). Todo el núcleo es la recta y = x, generada por (1; 1): dim Ker T = 1.` };
  return { ok: false, message: `Ahora T(v) = ${t(tp)}. Fíjate en que siempre cae en la recta de la imagen; busca el v que lo lleva al origen.` };
}

// ── 6. Inyectividad con un parámetro: A = (1 a; 1 2) ───────────────────
export const R6 = { a: 0, min: -2, max: 3 };
export const matrizR6 = (a: number): Matriz => [
  [1, a],
  [1, 2],
];
export const detR6 = (a: number) => 2 - a;
export function checkR6(a: number): Check {
  if (detR6(a) === 0) return { ok: true, message: "Eso es: con a = 2 las dos columnas son (1; 1) y (2; 2), alineadas. El cuadrado se aplasta en un segmento: dim Im = 1 y dim Ker = 1." };
  return { ok: false, message: `Con a = ${a} el determinante vale ${detR6(a)}: el cuadrado va a un paralelogramo de verdad, T es biyectiva. Busca el a que alinea las columnas.`.replace(/-/g, "−") };
}

// ── 7. Antiimagen: un vector con T(v) = w ───────────────────────────────
export const AR7: Matriz = [
  [1, 2],
  [2, 4],
];
export const R7 = { w: [2, 4] as Cx, p: [0, 0] as Cx, min: [-3, -2] as Cx, max: [3, 3] as Cx };
export function checkR7(p: Cx): Check {
  const tp = aplicar(AR7, p);
  if (iguales(tp, R7.w)) return { ok: true, message: `Eso es: T${t(p)} = (2; 4). La antiimagen entera es la recta x + 2y = 2: este vector más todo el núcleo.` };
  if (nulo(tp) && !nulo(p)) return { ok: false, message: "Ese vector está en el núcleo: va a (0; 0), no a (2; 4)." };
  return { ok: false, message: `Ahora T(v) = ${t(tp)}. Tiene que salir (2; 4): x + 2y tiene que valer 2.` };
}
