/**
 * 2.º Bachillerato · 06 Geometría métrica (n2b-61 en adelante). Sin gemela en
 * CCSS II. Correcciones sin React.
 */

import { es } from "../bach1/algebra";
import type { V3 } from "./vec2b";

export { es };
export type Check = { ok: boolean; message: string };
const pt = (p: V3) => `(${p.map((c) => es(c)).join(", ")})`;

/** n2b-61 · Recta de dirección (0, 1, k) y plano z = 0: 45° si |k| = 1. */
export function checkAnguloRectaPlano(k: number): Check {
  if (Math.abs(k) === 1) return { ok: true, message: `Conseguido: sen α = |n · v| / (|n||v|) = 1/√2, α = 45°.` };
  if (k === 0) return { ok: false, message: "Con k = 0 la recta está tumbada en el plano: forma 0°." };
  return { ok: false, message: `sen α = ${es(Math.abs(k))}/√${es(1 + k * k)} ≠ 1/√2: el ángulo no es de 45°.` };
}

/** n2b-62 · Normales (1, k, 2) y (3, −1, 1): perpendiculares si k = 5. */
export function checkPlanosPerp(k: number): Check {
  if (k === 5) return { ok: true, message: "Conseguido: n₁ · n₂ = 3 − 5 + 2 = 0. Las normales son perpendiculares, y los planos también." };
  return { ok: false, message: `n₁ · n₂ = 3 − ${es(k)} + 2 = ${es(5 - k)} ≠ 0: los planos no son perpendiculares.` };
}

/** n2b-63 · Proyección de P(3, 1, 2) sobre x + y + z − 3 = 0: F(2, 0, 1) = (1, 1, 1) + s(1, −1, 0) + t(1, 0, −1) con s = 1, t = 0. */
export const foot63 = (s: number, t: number): V3 => [1 + s + t, 1 - s, 1 - t];
export function checkProyeccion(s: number, t: number): Check {
  const f = foot63(s, t);
  if (s === 1 && t === 0) return { ok: true, message: "Conseguido: F = (2, 0, 1) y PF = (−1, −1, −1), proporcional a la normal (1, 1, 1). F es la proyección de P." };
  const pf: V3 = [f[0] - 3, f[1] - 1, f[2] - 2];
  return { ok: false, message: `PF = ${pt(pf)} no es proporcional a la normal (1, 1, 1): el segmento no es perpendicular al plano.` };
}

/** n2b-64 · r: (1, 0, 0) + t(1, 1, 1) proyectada sobre z = 0: dirección proporcional a (1, 1, 0). */
export function checkProyRecta(a: number, b: number): Check {
  if (a !== 0 && a === b) return { ok: true, message: `Conseguido: (${es(a)}, ${es(b)}, 0) es proporcional a (1, 1, 0), la sombra de (1, 1, 1) al quitarle la componente z.` };
  if (a === 0 && b === 0) return { ok: false, message: "El vector nulo no da ninguna dirección." };
  return { ok: false, message: `(${es(a)}, ${es(b)}, 0) no es proporcional a (1, 1, 0): esa recta no está debajo de r.` };
}

/** n2b-65 · Simétrico de P(3, 1, 2) respecto de x + y + z − 3 = 0: P + t(1, 1, 1) con t = −2 da P′(1, −1, 0). */
export function checkSimetricoPlano(t: number): Check {
  if (t === -2) return { ok: true, message: "Conseguido: P′ = (1, −1, 0). El punto medio de PP′ es (2, 0, 1) = F, que está en el plano." };
  const m: V3 = [3 + t / 2, 1 + t / 2, 2 + t / 2];
  return { ok: false, message: `El punto medio de PP′ es ${pt(m)}: ${es(m[0] + m[1] + m[2] - 3)} ≠ 0 al sustituir, no está en el plano.` };
}

/** n2b-66 · Simétrico de P(1, 3, 1) respecto del eje X: (1, −3, −1). */
export function checkSimetricoEje(a: number, b: number): Check {
  if (a === -3 && b === -1) return { ok: true, message: "Conseguido: P′ = (1, −3, −1). El punto medio (1, 0, 0) está en el eje y PP′ = (0, −6, −2) es perpendicular a (1, 0, 0)." };
  return { ok: false, message: `Con P′(1, ${es(a)}, ${es(b)}) el punto medio es (1, ${es((3 + a) / 2)}, ${es((1 + b) / 2)}), que no está en el eje X.` };
}

/** √n con «=» si es exacta y «≈» si se redondea. */
export const raiz = (n: number) => {
  const r = Math.sqrt(n);
  return Number.isInteger(r) ? `= ${es(r)}` : `= √${es(n)} ≈ ${es(Math.round(r * 100) / 100)}`;
};

/** n2b-67 · x + 2y + 2z + D = 0 a distancia 2 de Q(1, 1, 1): |5 + D| = 6, D = 1 o D = −11. */
export function checkDistPuntoPlano(d: number): Check {
  if (d === 1 || d === -11) return { ok: true, message: `Conseguido: d = |1 + 2 + 2 + (${es(d)})| / √(1 + 4 + 4) = 6/3 = 2.${d === 1 ? " La otra solución es D = −11." : " La otra solución es D = 1."}` };
  return { ok: false, message: `d = |5 + (${es(d)})| / 3 = ${es(Math.abs(5 + d))}/3 ≠ 2.` };
}

/** n2b-68 · P(2, 1, 3) y r: t(0, 1, 1). El punto más cercano es F(0, 2, 2), con t = 2; d = √6. */
export function checkDistPuntoRecta(t: number): Check {
  if (t === 2) return { ok: true, message: "Conseguido: F = (0, 2, 2) y PF = (−2, 1, −1), con PF · (0, 1, 1) = 0. La distancia es |PF| = √6 ≈ 2,45." };
  const pf: V3 = [-2, t - 1, t - 3];
  return { ok: false, message: `PF = ${pt(pf)} y PF · (0, 1, 1) = ${es(2 * t - 4)} ≠ 0: F no es el punto más cercano.` };
}

/** n2b-69 · x + 2y + 2z − 6 = 0 y x + 2y + 2z + k = 0 a distancia 3: |k + 6| = 9, k = 3 o k = −15. */
export function checkDistPlanos(k: number): Check {
  if (k === 3 || k === -15) return { ok: true, message: `Conseguido: d = |${es(k)} − (−6)| / √(1 + 4 + 4) = 9/3 = 3.${k === 3 ? " La otra solución es k = −15." : " La otra solución es k = 3."}` };
  return { ok: false, message: `d = |${es(k)} + 6| / 3 = ${es(Math.abs(k + 6))}/3 ≠ 3.` };
}

/** n2b-70 · r: (0, 1, 0) + t(1, 0, 0) y s: (2, 0, 3) + λ(0, 1, 0). Perpendicular común con t = 2, λ = 1; d = 3. */
export function checkDistRectas(t: number, l: number): Check {
  if (t === 2 && l === 1) return { ok: true, message: "Conseguido: PQ = (0, 0, 3) es perpendicular a las dos rectas. Es la perpendicular común: d = 3." };
  const pq: V3 = [2 - t, l - 1, 3];
  return { ok: false, message: `PQ = ${pt(pq)}: PQ · u = ${es(pq[0])} y PQ · v = ${es(pq[1])}. Tienen que ser 0 los dos.` };
}

/** n2b-71 · (a, 0, 0) a distancia 1 de x + 2y + 2z − 3 = 0: |a − 3| = 3, a = 0 o a = 6. */
export function checkPuntoDistancia(a: number): Check {
  if (a === 0 || a === 6) return { ok: true, message: `Conseguido: |${es(a)} − 3| / 3 = 1.${a === 0 ? " La otra solución es a = 6." : " La otra solución es a = 0."}` };
  return { ok: false, message: `d = |${es(a)} − 3| / 3 = ${es(Math.abs(a - 3))}/3 ≠ 1.` };
}

/** n2b-72 · Tetraedro ABCD con A(1, 0, 1), B(0, 1, 1), C(0, 0, 2) y D(0, 0, d): V = |d − 2| / 6 = 1/2 si d = 5 o d = −1. */
export function checkTetraedro(d: number): Check {
  if (d === 5 || d === -1) return { ok: true, message: `Conseguido: h = |${es(d)} − 2| / √3 = 3/√3 y V = (1/3) · (√3/2) · (3/√3) = 1/2.` };
  return { ok: false, message: `h = |${es(d)} − 2| / √3 y V = |${es(d)} − 2| / 6 = ${es(Math.abs(d - 2))}/6 ≠ 1/2.` };
}
