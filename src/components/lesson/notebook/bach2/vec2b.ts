/**
 * 2.º Bachillerato · 04 Vectores en el espacio (n2b-37 en adelante). Sin
 * gemela en CCSS II. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
export type V3 = [number, number, number];
export const dot = (u: V3, v: V3) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
export const norm = (u: V3) => Math.sqrt(dot(u, u));
export const det3v = (u: V3, v: V3, w: V3) => u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]);
export const cross = (u: V3, v: V3): V3 => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];

/** n2b-37 · A(1, 0, 1) y punto medio M(2, 1, 3): B = 2M − A = (3, 2, 5). */
export const A37: V3 = [1, 0, 1];
export const M37: V3 = [2, 1, 3];
export function checkPuntoMedio(b: V3): Check {
  if (b[0] === 3 && b[1] === 2 && b[2] === 5) return { ok: true, message: "Conseguido: B = 2M − A = (4 − 1, 2 − 0, 6 − 1) = (3, 2, 5). El punto medio de A y B es M." };
  const m = b.map((v, i) => (v + A37[i]!) / 2);
  return { ok: false, message: `Ahora el punto medio de A y B es (${m.map((v) => es(v)).join(", ")}), no M(2, 1, 3).` };
}

/** n2b-38 · a(1, 2, −1) + b(3, 0, 2) = (−1, 4, −4): a = 2, b = −1. */
export function checkCombinacion(a: number, b: number): Check {
  if (a === 2 && b === -1) return { ok: true, message: "Conseguido: 2(1, 2, −1) − (3, 0, 2) = (−1, 4, −4). w es combinación lineal de u y v." };
  const w = [a + 3 * b, 2 * a, -a + 2 * b];
  return { ok: false, message: `a·u + b·v = (${w.map((v) => es(v)).join(", ")}). La segunda componente solo depende de a: 2a = 4.` };
}

/** n2b-39 · (1, 2, m), (0, 1, 1), (1, 3, 2) dependientes si m = 1. */
export function checkDependientes(m: number): Check {
  const d = det3v([1, 2, m], [0, 1, 1], [1, 3, 2]);
  if (d === 0) return { ok: true, message: "Conseguido: el determinante 1 − m vale 0. Los tres vectores son coplanares y no forman base." };
  return { ok: false, message: `Con m = ${es(m)} el determinante vale ${es(d)} ≠ 0: los vectores forman una base.` };
}

/** n2b-40 · |u| = 3, |v| = 4: u·v = 6 cuando el ángulo es 60°. */
export function checkAnguloEscalar(deg: number): Check {
  const p = 12 * Math.cos((deg * Math.PI) / 180);
  if (deg === 60) return { ok: true, message: "Conseguido: 3 · 4 · cos 60° = 12 · ½ = 6. Es |u| por la proyección de v sobre u." };
  return { ok: false, message: `Con ${es(deg)}°, u·v = 12 · cos ${es(deg)}° ≈ ${es(p, 2)}, no 6.` };
}

/** n2b-41 · Ángulo entre (1, 1, 0) y (0, 1, 1): 60°. */
export function checkAngulo(deg: number): Check {
  if (deg === 60) return { ok: true, message: "Conseguido: cos α = 1 / (√2 · √2) = ½, así que α = 60°." };
  return { ok: false, message: `cos ${es(deg)}° ≈ ${es(Math.cos((deg * Math.PI) / 180), 3)}, y cos α = u·v / (|u||v|) = 1/2.` };
}

/** n2b-42 · (4, b, 0) perpendicular a (3, 4, 0): b = −3. */
export function checkPerpendicular(b: number): Check {
  if (b === -3) return { ok: true, message: "Conseguido: 4 · 3 + (−3) · 4 + 0 = 0. Producto escalar nulo: perpendiculares." };
  return { ok: false, message: `(4, ${es(b)}, 0) · (3, 4, 0) = ${es(12 + 4 * b)}. Para ser perpendiculares tiene que valer 0.` };
}

/** n2b-43 · (2, 0, 0) × (0, 3, 0) = (0, 0, 6). */
export function checkVectorial(w: V3): Check {
  if (w[0] === 0 && w[1] === 0 && w[2] === 6) return { ok: true, message: "Conseguido: u × v = (0, 0, 6). Perpendicular a los dos, hacia arriba por la regla de la mano derecha, y de módulo 2 · 3 = 6, el área del rectángulo." };
  if (w[0] === 0 && w[1] === 0 && w[2] === -6) return { ok: false, message: "La dirección y el módulo están bien, pero el sentido es el de v × u. Con la mano derecha, de u hacia v, el pulgar apunta hacia arriba." };
  if (w[0] !== 0 || w[1] !== 0) return { ok: false, message: "u × v tiene que ser perpendicular a u (eje x) y a v (eje y): solo puede tener componente z." };
  return { ok: false, message: `El módulo de u × v es |u||v| sen 90° = 6, no ${es(Math.abs(w[2]))}.` };
}

/** n2b-44 · A(1, 0, 0), B(0, 2, 0), C(0, 0, 3): AB × AC = (6, 3, 2); área = 7/2. */
export function checkNormal(n: V3): Check {
  if (n[0] === 6 && n[1] === 3 && n[2] === 2) return { ok: true, message: "Conseguido: AB × AC = (6, 3, 2), de módulo √49 = 7. Es normal al plano del triángulo y su área es 7/2." };
  const ab: V3 = [-1, 2, 0];
  const ac: V3 = [-1, 0, 3];
  if (dot(n, ab) === 0 && dot(n, ac) === 0) return { ok: false, message: "Es perpendicular a los dos lados, pero no es AB × AC: calcula el determinante con i, j, k." };
  return { ok: false, message: `n·AB = ${es(dot(n, ab))} y n·AC = ${es(dot(n, ac))}: el producto vectorial es perpendicular a los dos, así que ambos deben ser 0.` };
}

/** n2b-45 · [(1, 2, 3), (0, 1, 4), (5, 6, c)] = c + 1: coplanares si c = −1. */
export const mixto45 = (c: number) => det3v([1, 2, 3], [0, 1, 4], [5, 6, c]);
export function checkCoplanares(c: number): Check {
  if (c === -1) return { ok: true, message: "Conseguido: el producto mixto vale c + 1 = 0. Los tres vectores son coplanares: el paralelepípedo se aplasta." };
  return { ok: false, message: `Con c = ${es(c)}, el producto mixto vale ${es(mixto45(c))} ≠ 0: los vectores no son coplanares.` };
}

/** n2b-46 · Tetraedro O, (2, 0, 0), (0, 3, 0), (0, 0, h): V = h. Volumen 4 si h = 4. */
export function checkTetraedro(h: number): Check {
  if (h === 4) return { ok: true, message: "Conseguido: V = 1/6 · |2 · 3 · 4| = 4. Es un tercio del área de la base (3) por la altura (4)." };
  return { ok: false, message: `Con altura ${es(h)}, V = 1/6 · 2 · 3 · ${es(h)} = ${es(h)}, no 4.` };
}

/** n2b-47 · Paralelogramo ABCD con A(1, 2, 3), B(2, 0, 1), C(4, 1, 0): D = A + C − B = (3, 3, 2). */
export function checkCuartoVertice(d: V3): Check {
  if (d[0] === 3 && d[1] === 3 && d[2] === 2) return { ok: true, message: "Conseguido: D = A + C − B = (3, 3, 2). Comprobación: AB = DC = (1, −2, −2)." };
  const dc = [4 - d[0], 1 - d[1], 0 - d[2]];
  return { ok: false, message: `DC = (${dc.map((v) => es(v)).join(", ")}) y tiene que ser igual a AB = (1, −2, −2).` };
}

/** n2b-48 · (1, a, 1) perpendicular a (2, 1, −3): a = 1. */
export function checkPerp3(a: number): Check {
  if (a === 1) return { ok: true, message: "Conseguido: 2 + 1 − 3 = 0. Producto escalar nulo: perpendiculares." };
  return { ok: false, message: `(1, ${es(a)}, 1) · (2, 1, −3) = ${es(a - 1)}: tiene que ser 0.` };
}
