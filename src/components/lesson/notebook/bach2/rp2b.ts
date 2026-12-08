/**
 * 2.º Bachillerato · 05 Rectas y planos (n2b-49 en adelante). Sin gemela en
 * CCSS II. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n2b-49 · r: (1, 2, 3) + t(2, −1, 4). Q(3, 1, 7) corresponde a t = 1. */
export function checkParametro(t: number): Check {
  if (t === 1) return { ok: true, message: "Conseguido: con t = 1, (1 + 2, 2 − 1, 3 + 4) = (3, 1, 7) = Q." };
  return { ok: false, message: `Con t = ${es(t)} el punto es (${es(1 + 2 * t)}, ${es(2 - t)}, ${es(3 + 4 * t)}), no Q(3, 1, 7).` };
}

/** n2b-50 · (x − 1)/2 = y/(−1) = z/3. Q(a, −2, 6) está en la recta si a = 5. */
export function checkContinua(a: number): Check {
  if (a === 5) return { ok: true, message: "Conseguido: (5 − 1)/2 = −2/(−1) = 6/3 = 2. Las tres razones valen lo mismo: Q está en la recta (t = 2)." };
  return { ok: false, message: `(${es(a)} − 1)/2 = ${es((a - 1) / 2)}, pero −2/(−1) = 2 y 6/3 = 2. Las tres razones tienen que coincidir.` };
}

/** n2b-51 · π: (1, 0, 2) + s(1, 1, 0) + t(0, 1, 1). Q(2, 3, 4) con s = 1, t = 2. */
export function checkPlanoParam(s: number, t: number): Check {
  if (s === 1 && t === 2) return { ok: true, message: "Conseguido: (1 + 1, 0 + 1 + 2, 2 + 2) = (2, 3, 4) = Q." };
  return { ok: false, message: `Con s = ${es(s)} y t = ${es(t)} el punto es (${es(1 + s)}, ${es(s + t)}, ${es(2 + t)}), no Q(2, 3, 4).` };
}

/** n2b-52 · 2x − y + 4z + D = 0 pasa por P(1, 2, 3) si D = −12. */
export function checkTerminoD(d: number): Check {
  if (d === -12) return { ok: true, message: "Conseguido: 2 · 1 − 2 + 4 · 3 − 12 = 0. P cumple la ecuación: está en el plano." };
  return { ok: false, message: `Sustituyendo P: 2 − 2 + 12 + (${es(d)}) = ${es(12 + d)} ≠ 0. P no está en el plano.` };
}

/** n2b-53 · Plano por A(1,0,0), B(0,2,0), C(0,0,3): 6x + 3y + 2z − 6 = 0. D(1, 2, m) coplanario si m = −3. */
export function checkCoplanario(m: number): Check {
  if (m === -3) return { ok: true, message: "Conseguido: 6 + 6 + 2(−3) − 6 = 0. D está en el plano de A, B y C: los cuatro son coplanarios." };
  return { ok: false, message: `En D(1, 2, ${es(m)}): 6 + 6 + ${es(2 * m)} − 6 = ${es(6 + 2 * m)} ≠ 0.` };
}

/** n2b-54 · x + y + z = 1 y 2x + 2y + kz = d: paralelos distintos si k = 2 y d ≠ 2. */
export function checkParalelos(k: number, d: number): Check {
  if (k === 2 && d !== 2) return { ok: true, message: "Conseguido: normales proporcionales (1, 1, 1) y (2, 2, 2), pero 2 ≠ d. rg(M) = 1 y rg(M*) = 2: paralelos." };
  if (k === 2) return { ok: false, message: "Con d = 2 la segunda ecuación es el doble de la primera: los planos coinciden." };
  return { ok: false, message: `Con k = ${es(k)} las normales (1, 1, 1) y (2, 2, ${es(k)}) no son proporcionales: los planos se cortan en una recta.` };
}

/** n2b-55 · x = 1, y = 2 y x + y + kz = d: se cortan en una recta si k = 0 y d = 3. */
export function checkTresPlanos(k: number, d: number): Check {
  if (k === 0 && d === 3) return { ok: true, message: "Conseguido: la tercera fila es la suma de las dos primeras. rg(M) = rg(M*) = 2: los tres planos comparten la recta x = 1, y = 2." };
  if (k === 0) return { ok: false, message: `Con k = 0, rg(M) = 2, pero d = ${es(d)} ≠ 1 + 2: rg(M*) = 3. No hay ningún punto común.` };
  return { ok: false, message: `Con k = ${es(k)} ≠ 0, rg(M) = 3: los tres planos se cortan en un único punto.` };
}

/** n2b-56 · r: (1, 0, 0) + t(1, 1, 1) corta a x + y + z − 4 = 0 en t = 1: (2, 1, 1). */
export function checkCorteRectaPlano(t: number): Check {
  if (t === 1) return { ok: true, message: "Conseguido: (1 + t) + t + t − 4 = 3t − 3 = 0 da t = 1. El punto de corte es (2, 1, 1)." };
  const v = 3 * t - 3;
  return { ok: false, message: `En t = ${es(t)}, x + y + z − 4 = ${es(v)} ≠ 0: el punto está ${v > 0 ? "por encima" : "por debajo"} del plano.` };
}

/** n2b-57 · r: (0, 0, 1) + t(1, 1, 0) y s: (2, 0, 1) + λ(−1, 1, 0) se cortan en (1, 1, 1) con t = λ = 1. */
export function checkCorteRectas(t: number, l: number): Check {
  if (t === 1 && l === 1) return { ok: true, message: "Conseguido: t = 1 da (1, 1, 1) en r y λ = 1 da (1, 1, 1) en s. Es el punto de corte." };
  return { ok: false, message: `r da (${es(t)}, ${es(t)}, 1) y s da (${es(2 - l)}, ${es(l)}, 1): no son el mismo punto.` };
}

/** n2b-58 · Haz α(x + y − 2) + (y − z) = 0. Pasa por (0, 1, 0) si α = 1. */
export function checkHaz(a: number): Check {
  if (a === 1) return { ok: true, message: "Conseguido: α(0 + 1 − 2) + (1 − 0) = −α + 1 = 0 da α = 1. El plano es x + 2y − z − 2 = 0." };
  return { ok: false, message: `Con α = ${es(a)}: α(−1) + 1 = ${es(1 - a)} ≠ 0. Ese plano del haz no pasa por (0, 1, 0).` };
}

/** n2b-59 · Recta por P(1, 2, 3) perpendicular a 2x − y + z = 5: dirección proporcional a (2, −1, 1). */
export function checkPerpPlano(v: [number, number, number]): Check {
  const [a, b, c] = v;
  const n: [number, number, number] = [2, -1, 1];
  const cr = [b * n[2] - c * n[1], c * n[0] - a * n[2], a * n[1] - b * n[0]];
  if ((a || b || c) && cr.every((x) => x === 0)) return { ok: true, message: `Conseguido: (${v.map((x) => es(x)).join(", ")}) es proporcional a la normal (2, −1, 1). La recta es perpendicular al plano.` };
  if (!(a || b || c)) return { ok: false, message: "El vector nulo no da ninguna dirección." };
  return { ok: false, message: `(${v.map((x) => es(x)).join(", ")}) no es proporcional a la normal (2, −1, 1): la recta no es perpendicular al plano.` };
}

/** n2b-60 · Recta (0, 0, 2) + t(1, 2, m) paralela a x + y − z = 0 si m = 3. */
export function checkParalelaPlano(m: number): Check {
  if (m === 3) return { ok: true, message: "Conseguido: n · v = 1 + 2 − 3 = 0 y (0, 0, 2) no está en el plano (0 + 0 − 2 ≠ 0). La recta es paralela al plano." };
  return { ok: false, message: `n · v = 1 + 2 − ${es(m)} = ${es(3 - m)} ≠ 0: la recta corta al plano.` };
}
