/**
 * 1.º Bachillerato · 06 Funciones, lecciones 1 a 6 (n1b-67 a n1b-72). Las
 * gemelas de CCSS I · 04 abren las mismas libretas. Correcciones sin React.
 */

import type { Interval } from "../eso4b/intervalos";
import { notation } from "../eso4b/intervalos";
import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n1b-67 · Dominio de √(6 − 2x): 6 − 2x ≥ 0, x ≤ 3: (−∞, 3]. */
export function checkDominio(iv: Interval): Check {
  if (iv.a === null && iv.b === 3 && iv.cb) return { ok: true, message: "Conseguido: 6 − 2x ≥ 0 da x ≤ 3. Dominio (−∞, 3]; en x = 3 la raíz vale 0, así que entra." };
  if (iv.a === null && iv.b === 3) return { ok: false, message: "En x = 3 queda √0 = 0, que sí existe: el 3 entra." };
  if (iv.a === 3 && iv.b === null) return { ok: false, message: "Ese es x ≥ 3. Prueba x = 4: 6 − 8 < 0, y la raíz no existe." };
  return { ok: false, message: `${notation(iv)} no es el dominio. Lo de dentro de la raíz tiene que ser ≥ 0.` };
}

/** n1b-68 · Función impar: los puntos de la izquierda son (−x, −f(x)). */
export const RIGHT68: [number, number][] = [
  [1, 2],
  [2, 1],
  [3, 3],
];
export function checkImpar(left: number[]): Check {
  const bad = RIGHT68.findIndex(([, y], i) => left[i] !== -y);
  if (bad < 0) return { ok: true, message: "Conseguido: f(−x) = −f(x). La gráfica es simétrica respecto al origen." };
  const [x, y] = RIGHT68[bad]!;
  return { ok: false, message: `f(${x}) = ${y}, así que f(${es(-x)}) tiene que ser ${es(-y)}, no ${es(left[bad]!)}. Impar: simétrica respecto al origen.` };
}

/** n1b-69 · x² − x − 6: ceros −2 y 3; signo +, −, +. */
export function checkSigno(roots: number[], signs: boolean[]): Check {
  const r = [...roots].sort((p, q) => p - q);
  if (r[0] !== -2 || r[1] !== 3) return { ok: false, message: `Los cortes con el eje X son las soluciones de x² − x − 6 = 0. ${r.map((v) => es(v)).join(" y ")} no lo son.` };
  const want = [true, false, true];
  const bad = want.findIndex((w, i) => signs[i] !== w);
  if (bad < 0) return { ok: true, message: "Conseguido: corta en x = −2 y x = 3; es positiva fuera de esos valores y negativa entre ellos." };
  const test = [-3, 0, 4][bad]!;
  return { ok: false, message: `Prueba un valor del tramo: f(${es(test)}) = ${es(test * test - test - 6)}.` };
}

/** n1b-70 · y = (2x + 1)/(x − 1) = 2 + 3/(x − 1): asíntotas x = 1 e y = 2. */
export function checkAsintotas(h: number, v: number): Check {
  if (h === 1 && v === 2) return { ok: true, message: "Conseguido: (2x + 1)/(x − 1) = 2 + 3/(x − 1). Asíntota vertical x = 1 y horizontal y = 2." };
  if (h !== 1) return { ok: false, message: `La asíntota vertical está donde se anula el denominador, no en x = ${es(h)}.` };
  return { ok: false, message: `La horizontal es el cociente de los coeficientes de x: 2/1, no ${es(v)}.` };
}

/** n1b-71 · y = √(x − 2) + 1: empieza en (2, 1). */
export function checkRaizTraslada(x: number, y: number): Check {
  if (x === 2 && y === 1) return { ok: true, message: "Conseguido: √(x − 2) + 1 es √x desplazada 2 a la derecha y 1 hacia arriba. Dominio [2, +∞), recorrido [1, +∞)." };
  if (x !== 2) return { ok: false, message: `Con x − 2 dentro de la raíz, la curva empieza en x = 2, no en ${es(x)}.` };
  return { ok: false, message: `El + 1 de fuera sube la curva: empieza a altura 1, no ${es(y)}.` };
}

/** n1b-72 · y = aˣ que pase por (2, 9): a = 3. */
export const BASES = [0.5, 2, 3, 4] as const;
export function checkBase(a: number): Check {
  if (a === 3) return { ok: true, message: "Conseguido: 3² = 9. La gráfica pasa por (0, 1) como todas las exponenciales y por (2, 9)." };
  return { ok: false, message: `Con a = ${es(a)}, en x = 2 vale ${es(a ** 2)}, no 9.` };
}

/* ── Lecciones 7 a 11 (n1b-73 a n1b-77) ── */

/** n1b-73 · y = A sen(Bx) por los puntos de 2 sen 2x: A = 2, B = 2. */
export const B_VALUES = [0.5, 1, 2, 3] as const;
export function checkSenoAB(A: number, B: number): Check {
  if (A === 2 && B === 2) return { ok: true, message: "Conseguido: y = 2 sen 2x. Amplitud 2 (recorrido [−2, 2]) y periodo 2π/2 = π." };
  if (A !== 2) return { ok: false, message: `La amplitud es la altura máxima: los puntos llegan a 2, no a ${es(A)}.` };
  return { ok: false, message: `Con B = ${es(B)} el periodo es 2π/${es(B)}; los puntos marcan un periodo de π.` };
}

/** n1b-74 · y = m|x − h| + k igual a |2x − 4| = 2|x − 2|: h = 2, k = 0, m = 2. */
export function checkAbs(h: number, k: number, m: number): Check {
  if (h === 2 && k === 0 && m === 2) return { ok: true, message: "Conseguido: |2x − 4| = 2|x − 2|. Vértice en (2, 0) y brazos de pendiente ±2." };
  if (h !== 2 || k !== 0) return { ok: false, message: `El vértice está donde 2x − 4 = 0, a altura 0, no en (${es(h)}, ${es(k)}).` };
  return { ok: false, message: `Los brazos tienen pendiente ±2 (el 2 de 2x), no ±${es(m)}.` };
}

/** n1b-75 · Oferta p = q + 2; demanda p = 14 − 2q (puntos (0, 14) y (5, 4)); equilibrio (4, 6). */
export function checkMercado(d0: number, d5: number, e: [number, number]): Check {
  if (d0 !== 14 || d5 !== 4) return { ok: false, message: `La demanda empieza en 14 y baja 2 por unidad: en q = 5 vale 4. Ahora pasa por (0, ${es(d0)}) y (5, ${es(d5)}).` };
  if (e[0] === 4 && e[1] === 6) return { ok: true, message: "Conseguido: q + 2 = 14 − 2q da q = 4 y p = 6. Al precio de 6 se ofrece lo mismo que se demanda." };
  return { ok: false, message: `En q = ${es(e[0])} la oferta es ${es(e[0] + 2)} y la demanda ${es(14 - 2 * e[0])}: no coinciden en ${es(e[1])}.` };
}

/** n1b-76 · f(x) = x², g(x) = x + 2: f∘g = (x + 2)², vértice (−2, 0). */
export function checkComposicion(v: [number, number]): Check {
  if (v[0] === -2 && v[1] === 0) return { ok: true, message: "Conseguido: (f∘g)(x) = f(x + 2) = (x + 2)². Primero se aplica g y después f." };
  if (v[0] === 0 && v[1] === 2) return { ok: false, message: "Esa es (g∘f)(x) = x² + 2: primero f y después g. La composición no es conmutativa." };
  return { ok: false, message: `Con vértice (${es(v[0])}, ${es(v[1])}) la parábola es (x ${v[0] <= 0 ? "+" : "−"} ${es(Math.abs(v[0]))})² ${v[1] < 0 ? "−" : "+"} ${es(Math.abs(v[1]))}.` };
}

/** n1b-77 · f(x) = 2x + 3: f⁻¹(x) = (x − 3)/2. Dos puntos distintos de su gráfica. */
export const onInv = ([x, y]: [number, number]) => 2 * y === x - 3;
export function checkInversa(p: [number, number], q: [number, number]): Check {
  const bad = [p, q].find((r) => !onInv(r));
  if (bad) return { ok: false, message: `(${es(bad[0])}, ${es(bad[1])}) no está en la inversa: su simétrico (${es(bad[1])}, ${es(bad[0])}) no está en y = 2x + 3.` };
  if (p[0] === q[0] && p[1] === q[1]) return { ok: false, message: "Los dos puntos coinciden: hacen falta dos distintos." };
  return { ok: true, message: "Conseguido: f⁻¹(x) = (x − 3)/2. Su gráfica es la de f reflejada en la recta y = x." };
}
