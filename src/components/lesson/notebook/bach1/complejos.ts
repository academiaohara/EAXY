/**
 * 1.º Bachillerato · 01 Números reales y complejos, lecciones 8 a 15
 * (n1b-08 a n1b-15): complejos y logaritmos. Correcciones sin React.
 */

import { es } from "./reales";

export type Check = { ok: boolean; message: string };
/** Complejo como [parte real, parte imaginaria]. */
export type Z = [number, number];
/** Complejo en forma polar: [módulo, argumento en grados]. */
export type Polar = [number, number];

export const mul = ([a, b]: Z, [c, d]: Z): Z => [a * c - b * d, a * d + b * c];
export const norm = (deg: number) => ((Math.round(deg) % 360) + 360) % 360;

/** a + bi con signo tipográfico y coma decimal. */
export function bin([a, b]: Z) {
  const im = b === 0 ? "" : `${Math.abs(b) === 1 ? "" : es(Math.abs(b))}i`;
  if (a === 0 && b === 0) return "0";
  if (a === 0) return `${b < 0 ? "−" : ""}${im}`;
  if (b === 0) return es(a);
  return `${es(a)} ${b < 0 ? "−" : "+"} ${im}`;
}
const subDigits = (n: number) => String(n).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[Number(d)]);
/** Forma polar r_α: 2₆₀°. */
export const polar = ([r, t]: Polar) => `${es(r)}${subDigits(norm(t))}°`;

const same = (p: Z, q: Z) => p[0] === q[0] && p[1] === q[1];

/** n1b-08 · Soluciones de x² + 4 = 0: 2i y −2i. */
export function checkRaicesCuadrado(p: Z, q: Z): Check {
  const sq = (z: Z) => mul(z, z);
  const okP = same(sq(p), [-4, 0]);
  const okQ = same(sq(q), [-4, 0]);
  if (okP && okQ && !same(p, q)) return { ok: true, message: "Conseguido: (2i)² = 4i² = −4 y (−2i)² = −4. Las dos soluciones son x = ±2i." };
  if (okP && okQ) return { ok: false, message: "Los dos puntos están en la misma solución: falta la otra." };
  const bad = okP ? q : p;
  return { ok: false, message: `(${bin(bad)})² = ${bin(sq(bad))}, no −4.` };
}

/** n1b-09 · w con (1 + i) · w = 4: w = 4 / (1 + i) = 2 − 2i. */
export const Z09: Z = [1, 1];
export function checkCociente(w: Z): Check {
  const p = mul(Z09, w);
  if (same(p, [4, 0])) return { ok: true, message: "Conseguido: (1 + i)(2 − 2i) = 2 − 2i + 2i − 2i² = 4. Es decir, 4 / (1 + i) = 2 − 2i." };
  return { ok: false, message: `(1 + i)(${bin(w)}) = ${bin(p)}, no 4.` };
}

/** n1b-10 · Conjugado y opuesto de −3 + 4i. */
export const Z10: Z = [-3, 4];
export function checkConjugadoOpuesto(c: Z, o: Z): Check {
  const okC = same(c, [-3, -4]);
  const okO = same(o, [3, -4]);
  if (okC && okO) return { ok: true, message: "Conseguido: el conjugado −3 − 4i es el simétrico respecto al eje real; el opuesto 3 − 4i, respecto al origen." };
  if (!okC) return { ok: false, message: `El conjugado cambia solo el signo de la parte imaginaria; ${bin(c)} no es el de −3 + 4i.` };
  return { ok: false, message: `El opuesto cambia el signo de las dos partes; ${bin(o)} no es el de −3 + 4i.` };
}

/** n1b-11 · Complejo de coordenadas enteras, módulo 5 y en el segundo cuadrante. */
export function checkModuloCuadrante(z: Z): Check {
  const [a, b] = z;
  const m2 = a * a + b * b;
  if (m2 !== 25) return { ok: false, message: `|${bin(z)}| = √(${es(a * a)} + ${es(b * b)}) = √${m2}${Number.isInteger(Math.sqrt(m2)) ? ` = ${Math.sqrt(m2)}` : ""}, no 5.` };
  if (a < 0 && b > 0) {
    const arg = (Math.atan2(b, a) * 180) / Math.PI;
    return { ok: true, message: `Conseguido: |${bin(z)}| = 5 y su argumento es ≈ ${es(arg, 2)}°, entre 90° y 180°.` };
  }
  return { ok: false, message: "Tiene módulo 5, pero no está en el segundo cuadrante: parte real negativa e imaginaria positiva." };
}

/** n1b-12 · z² con z = 2₆₀°: 4₁₂₀°. */
export function checkCuadradoPolar([r, t]: Polar): Check {
  if (r === 4 && norm(t) === 120) return { ok: true, message: "Conseguido: al elevar al cuadrado, el módulo se eleva (2² = 4) y el argumento se duplica (2 · 60° = 120°)." };
  if (r === 4) return { ok: false, message: `El módulo ya es 4. El argumento de z² es el doble del de z, no ${norm(t)}°.` };
  if (norm(t) === 120) return { ok: false, message: `El argumento ya es 120°. El módulo de z² es 2², no ${es(r)}.` };
  return { ok: false, message: "En forma polar, (r_α)² = (r²)_(2α)." };
}

/** n1b-13 · Las tres raíces cúbicas de 8: 2₀°, 2₁₂₀° y 2₂₄₀°. */
export function checkRaicesCubicas(roots: Polar[]): Check {
  const wrongR = roots.find(([r]) => r !== 2);
  if (wrongR) return { ok: false, message: `Una raíz tiene módulo ${es(wrongR[0])}: el módulo de las raíces es ∛8 = 2.` };
  const angles = [...new Set(roots.map(([, t]) => norm(t)))].sort((p, q) => p - q);
  if (angles.length < roots.length) return { ok: false, message: "Hay dos raíces en el mismo punto. Las tres son distintas." };
  if (angles.join() === "0,120,240") return { ok: true, message: "Conseguido: 2₀° = 2, 2₁₂₀° = −1 + √3 i y 2₂₄₀° = −1 − √3 i. Forman un triángulo equilátero." };
  return { ok: false, message: `Argumentos ${angles.map((a) => `${a}°`).join(", ")}: las raíces cúbicas se separan 360° : 3 = 120°, empezando en 0°.` };
}

/** n1b-14 · x con 2ˣ = 1/4: log₂ 0,25 = −2. */
export function checkLog(x: number): Check {
  if (x === -2) return { ok: true, message: "Conseguido: 2⁻² = 1/4, así que log₂ 0,25 = −2. El logaritmo es el exponente." };
  return { ok: false, message: `2 elevado a ${es(x)} da ${es(2 ** x, 4)}, no 0,25.` };
}

/** n1b-15 · Regla de cálculo: la regla de arriba desplazada log v para multiplicar v · 2,5 = 10. */
export const RULE_VALUES = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10];
export function checkRegla(v: number): Check {
  if (v === 4) return { ok: true, message: "Conseguido: log 4 + log 2,5 = log (4 · 2,5) = log 10 = 1. Bajo el 2,5 de arriba se lee 10." };
  const p = v * 2.5;
  return { ok: false, message: `Así se suma log ${es(v)} + log 2,5 = log ${es(p)}. Hay que empezar en el 4.` };
}
