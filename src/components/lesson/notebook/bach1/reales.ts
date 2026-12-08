/**
 * 1.º Bachillerato · 01 Números reales (n1b-01 a n1b-07): correcciones de los
 * retos, sin React. Las gemelas de CCSS I abren estas mismas libretas.
 */

import type { Interval } from "../eso4b/intervalos";

export type Check = { ok: boolean; message: string };

export const es = (n: number, digits = 4) =>
  (Object.is(n, -0) ? 0 : n).toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");

/** n1b-01 · Denominador construido con primos: exponentes de 2, 3, 5 y 7. */
export const PRIMES = [2, 3, 5, 7] as const;
export const denominator = (e: number[]) => PRIMES.reduce((p, q, i) => p * q ** (e[i] ?? 0), 1);
export function checkDenominador(e: number[]): Check {
  const b = denominator(e);
  const onlyTwoFive = (e[1] ?? 0) === 0 && (e[3] ?? 0) === 0;
  if (b < 30 || b > 50) return { ok: false, message: `El denominador vale ${b}: tiene que estar entre 30 y 50.` };
  if (!onlyTwoFive) {
    return { ok: false, message: `1/${b} es periódico: ${b} tiene el factor ${(e[1] ?? 0) > 0 ? 3 : 7}. Solo los denominadores con 2 y 5 dan decimales exactos.` };
  }
  return { ok: true, message: `Conseguido: ${b} solo tiene doses y cincos, y 1/${b} = ${es(1 / b, 6)} es un decimal exacto.` };
}

/** n1b-02 · Triángulo de catetos a (en la recta) y b (vertical) con hipotenusa √13. */
export function checkRaiz13(a: number, b: number): Check {
  const h = a * a + b * b;
  if (h === 13) return { ok: true, message: `Conseguido: ${a}² + ${b}² = 13, así que la hipotenusa mide √13 y el compás la lleva a la recta.` };
  return { ok: false, message: `Hipotenusa² = ${a}² + ${b}² = ${h}, así que mide √${h}${Number.isInteger(Math.sqrt(h)) ? ` = ${Math.sqrt(h)}` : ""}, no √13.` };
}

/** n1b-03 · Números a distancia 3 de 2: |x − 2| = 3. */
export function checkDistancia(marks: number[]): Check {
  const set = [...new Set(marks)].sort((p, q) => p - q);
  const wrong = set.find((x) => Math.abs(x - 2) !== 3);
  if (wrong !== undefined) return { ok: false, message: `|${es(wrong)} − 2| = ${es(Math.abs(wrong - 2))}, no 3.` };
  if (set.length === 2) return { ok: true, message: "Conseguido: |x − 2| = 3 tiene dos soluciones, x = −1 y x = 5, una a cada lado del 2." };
  return { ok: false, message: "Te falta una: hay un número a distancia 3 a cada lado del 2." };
}

/** n1b-04 · Solución de −2x ≥ 6: (−∞, −3]. */
export function checkInecuacion(iv: Interval): Check {
  if (iv.a === null && iv.b === -3 && iv.cb) return { ok: true, message: "Conseguido: al dividir entre −2 cambia el sentido, x ≤ −3, es decir, (−∞, −3]." };
  if (iv.a === -3 && iv.b === null) return { ok: false, message: "Ese es x ≥ −3. Al dividir entre un número negativo, la desigualdad cambia de sentido." };
  if (iv.a === null && iv.b === -3) return { ok: false, message: "El −3 cumple −2 · (−3) = 6 ≥ 6: el extremo va cerrado." };
  return { ok: false, message: "Despeja x dividiendo entre −2 y fíjate en el sentido de la desigualdad." };
}

/** n1b-05 · Entorno {x : |x − 1| < 3}: centro 1 y radio 3. */
export function checkEntorno(c: number, r: number): Check {
  if (c === 1 && r === 3) return { ok: true, message: "Conseguido: E(1, 3) = (1 − 3, 1 + 3) = (−2, 4)." };
  if (c !== 1) return { ok: false, message: `El centro está en ${es(c)}. En |x − 1| < 3 el centro es el número que se resta a x.` };
  return { ok: false, message: `El radio es ${es(r)}: los puntos tienen que estar a menos de 3 del centro.` };
}

/** n1b-06 · Números que se redondean a 3,14 (a centésimas): [3,135; 3,145). */
export function checkRedondeo(lo: number, hi: number): Check {
  const near = (p: number, q: number) => Math.abs(p - q) < 1e-9;
  if (near(lo, 3.135) && near(hi, 3.145)) {
    return { ok: true, message: "Conseguido: todo lo que está entre 3,135 y 3,145 se redondea a 3,14. El error absoluto es como mucho 0,005, media centésima." };
  }
  if (lo > 3.135 + 1e-9 || hi < 3.145 - 1e-9) return { ok: false, message: `Entre ${es(lo, 3)} y ${es(hi, 3)} faltan números que también se redondean a 3,14.` };
  return { ok: false, message: `Entre ${es(lo, 3)} y ${es(hi, 3)} hay números que no se redondean a 3,14.` };
}

/** Exponente en superíndice: −6 → ⁻⁶. */
export const sup = (n: number) => String(n).replace(/-/g, "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]);

/** n1b-07 · 0,00000452 con la coma tras `p` cifras de 000000452. */
export const SCI_DIGITS = "000000452";
export function sciParts(p: number) {
  const int = SCI_DIGITS.slice(0, p).replace(/^0+(?=\d)/, "") || "0";
  const dec = SCI_DIGITS.slice(p).replace(/0+$/, "");
  return { mantissa: dec ? `${int},${dec}` : int, exponent: 1 - p };
}
export function checkCientifica(p: number): Check {
  const { mantissa, exponent } = sciParts(p);
  if (p === 7) return { ok: true, message: "Conseguido: 0,00000452 = 4,52 · 10⁻⁶. La coma se ha movido 6 lugares a la derecha." };
  const m = Number(mantissa.replace(",", "."));
  return {
    ok: false,
    message: `${mantissa} · 10${sup(exponent)} vale lo mismo, pero la mantisa tiene que estar entre 1 y 10: ahora es ${m < 1 ? "menor que 1" : "10 o más"}.`,
  };
}
