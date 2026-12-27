import type { Cx } from "./plano";
import { det, esEscalonada, rango, type Check, type Matriz } from "./tema2";

/**
 * Álgebra Lineal · Tema 3 (Espacios vectoriales): cuentas con vectores y corrección de los retos de las lecciones
 * C01…C07. Los vectores del plano son pares de enteros; los de ℝ³ y ℝ⁴, listas.
 */

export const LEVEL = "Álgebra Lineal; Tema 3";

export type { Check, Matriz };

const suma = (a: Cx, b: Cx): Cx => [a[0] + b[0], a[1] + b[1]];
const por = (k: number, a: Cx): Cx => [k * a[0], k * a[1]];
const iguales = (a: Cx, b: Cx) => a[0] === b[0] && a[1] === b[1];
/** ¿Está `w` en la recta generada por `d` (que pasa por el origen)? */
export const enRecta = (w: Cx, d: Cx) => w[0] * d[1] - w[1] * d[0] === 0;

/** Combinación lineal a·u + b·v en el plano. */
export const combinacion = (a: number, u: Cx, b: number, v: Cx): Cx => suma(por(a, u), por(b, v));

/** ¿Son libres los vectores (filas de la matriz)? Rango igual al número de vectores. */
export const libres = (vs: Matriz) => rango(vs) === vs.length;

/** Dimensión del subespacio generado por las filas. */
export const dimension = (vs: Matriz) => rango(vs);

/** Grassmann: dim(U ∩ W) = dim U + dim W − dim(U + W). */
export function grassmann(u: Matriz, w: Matriz) {
  const dU = rango(u);
  const dW = rango(w);
  const dSuma = rango([...u, ...w]);
  return { dU, dW, dSuma, dInter: dU + dW - dSuma };
}

// ── 1. Subespacio: la recta y = 2x + c ──────────────────────────────────
/** u y v son los puntos de abscisa −1 y 1 de la recta; c se cambia moviendo su corte con el eje y. */
export const R1 = { c: 1, min: -2, max: 2 };
export const puntosR1 = (c: number) => ({ u: [-1, c - 2] as Cx, v: [1, c + 2] as Cx, s: [0, 2 * c] as Cx });
export const enRectaR1 = (p: Cx, c: number) => p[1] === 2 * p[0] + c;
export function checkR1(c: number): Check {
  if (c === 0) return { ok: true, message: "Eso es: con c = 0 la recta pasa por el origen y u + v vuelve a caer en ella. Es un subespacio: la recta generada por (1; 2)." };
  return {
    ok: false,
    message: `Con c = ${c} la suma u + v = (0; ${2 * c}) se sale de la recta, que corta al eje en (0; ${c}). Además, el vector nulo no está en el conjunto.`,
  };
}

// ── 2. Combinación lineal: alcanzar w = a·u + b·v ───────────────────────
export const R2 = { u: [1, 1] as Cx, v: [-1, 2] as Cx, w: [1, 4] as Cx, a: 0, b: 0, min: -2, max: 3 };
export function checkR2(a: number, b: number): Check {
  const p = combinacion(a, R2.u, b, R2.v);
  if (iguales(p, R2.w)) return { ok: true, message: "Eso es: 2u + v = (2; 2) + (−1; 2) = (1; 4). w es combinación lineal de u y v con coeficientes 2 y 1." };
  return { ok: false, message: `Ahora a·u + b·v = (${p[0]}; ${p[1]}). Recorre u unas cuantas veces y después v hasta caer en w.` };
}

// ── 3. Dependencia: escalonar hasta ver una fila nula ───────────────────
export const R3: Matriz = [
  [1, 2, 1],
  [2, 1, 0],
  [0, 3, 2],
];
export function checkR3(m: Matriz): Check {
  const nula = m.some((f) => f.every((v) => v === 0));
  if (nula && esEscalonada(m))
    return { ok: true, message: "Eso es: ha salido una fila de ceros, así que el rango es 2 y los tres vectores son linealmente dependientes: u₃ = 2u₁ − u₂." };
  if (nula) return { ok: false, message: "Ya hay una fila nula: los vectores son dependientes. Ordena las filas para que la matriz quede escalonada." };
  return { ok: false, message: "Aún no hay ninguna fila de ceros. Haz ceros en la primera columna con F₁ y después en la segunda con F₂." };
}

// ── 4. Coordenadas: el punto que tiene coordenadas (2; −1) en B ─────────
export const R4 = { u: [1, 1] as Cx, v: [-1, 1] as Cx, coord: [2, -1] as Cx, p: [0, 0] as Cx, min: [-4, -3] as Cx, max: [4, 3] as Cx };
/** Coordenadas en B = {u, v} de un punto del plano (pueden salir con decimales). */
export function coordenadasR4(p: Cx): Cx {
  const d = R4.u[0] * R4.v[1] - R4.u[1] * R4.v[0];
  return [(p[0] * R4.v[1] - p[1] * R4.v[0]) / d, (R4.u[0] * p[1] - R4.u[1] * p[0]) / d];
}
export function checkR4(p: Cx): Check {
  const objetivo = combinacion(R4.coord[0], R4.u, R4.coord[1], R4.v);
  if (iguales(p, objetivo)) return { ok: true, message: "Eso es: 2u − v = (2; 2) − (−1; 1) = (3; 1). El mismo punto tiene coordenadas (3; 1) en la canónica y (2; −1) en B." };
  if (iguales(p, R4.coord)) return { ok: false, message: "Ese es el punto (2; −1) de la base canónica. En B hay que avanzar dos veces u y retroceder una vez v." };
  return { ok: false, message: "Cuenta pasos por la rejilla inclinada: dos veces en la dirección de u y una vez hacia atrás en la de v." };
}

// ── 5. Cambio de base por Gauss-Jordan: (P | w) → (I | X_B) ─────────────
export const R5: Matriz = [
  [1, 1, 3],
  [1, 2, 5],
];
export function checkR5(m: Matriz): Check {
  const ok = m[0]![0] === 1 && m[0]![1] === 0 && m[1]![0] === 0 && m[1]![1] === 1;
  if (ok) return { ok: true, message: `Eso es: a la izquierda queda I y a la derecha las coordenadas en B, (${m[0]![2]}; ${m[1]![2]}). Se comprueba: 1·(1; 1) + 2·(1; 2) = (3; 5).` };
  return { ok: false, message: "A la izquierda aún no está la identidad. Primero un cero bajo el 1 de arriba y después otro encima del pivote de abajo." };
}

// ── 6. Pertenencia: ¿para qué a está (1; 2; a) en U? ─────────────────────
export const R6 = { a: 0, min: -1, max: 5, u1: [1, 0, 1], u2: [0, 1, 1] };
export const matrizR6 = (a: number): Matriz => [R6.u1, R6.u2, [1, 2, a]];
export function checkR6(a: number): Check {
  const r = rango(matrizR6(a));
  if (r === 2) return { ok: true, message: "Eso es: con a = 3 el determinante se anula, el rango baja a 2 y w = u₁ + 2u₂ está en U. Cumple la implícita x + y − z = 0." };
  return { ok: false, message: `Con a = ${a} el determinante vale ${det(matrizR6(a))} y el rango es 3: w no está en U. Busca el valor que anula el determinante.` };
}

// ── 7. Suma directa: descomponer v = u + w ──────────────────────────────
export const R7 = { du: [2, 1] as Cx, dw: [-1, 1] as Cx, v: [1, 2] as Cx, u: [0, 0] as Cx, min: [-3, -2] as Cx, max: [4, 4] as Cx };
export function checkR7(u: Cx): Check {
  const w: Cx = [R7.v[0] - u[0], R7.v[1] - u[1]];
  const okU = enRecta(u, R7.du);
  const okW = enRecta(w, R7.dw);
  if (okU && okW) return { ok: true, message: "Eso es: v = (2; 1) + (−1; 1). Como U ∩ W = {0}, esta es la única forma de repartir v entre U y W." };
  if (okU) return { ok: false, message: `u ya está en U, pero v − u = (${w[0]}; ${w[1]}) no está en W. Desliza u por su recta.` };
  if (okW) return { ok: false, message: `v − u ya está en W, pero u = (${u[0]}; ${u[1]}) no está en U. Tiene que caer en la recta verde.` };
  return { ok: false, message: "u tiene que estar en la recta U y lo que falta hasta v, en la recta W." };
}
