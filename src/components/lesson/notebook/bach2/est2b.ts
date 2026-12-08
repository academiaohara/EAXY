/**
 * Matemáticas CCSS II · 08 Estimación (n2b-136 en adelante). Sin gemela en
 * 2.º Bach. Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
export const dec = (v: number) => es(Math.round(v * 10000) / 10000);

/** n2b-136 · Población de 20 valores con μ = 10: elegir 4 con x̄ = 10. */
export const POB136 = [4, 6, 7, 8, 8, 9, 9, 9, 10, 10, 10, 10, 11, 11, 11, 12, 12, 13, 14, 16];
export function checkMuestra(sel: number[]): Check {
  const m = sel.reduce((a, i) => a + POB136[i]!, 0) / Math.max(1, sel.length);
  if (sel.length !== 4) return { ok: false, message: `La muestra tiene que tener n = 4 individuos; llevas ${es(sel.length)}.` };
  if (m === 10) return { ok: true, message: "Conseguido: x̄ = 10 = μ. Esta muestra acierta, pero otra muestra de 4 daría otra media: el estadístico varía de muestra en muestra." };
  return { ok: false, message: `x̄ = ${dec(m)}, pero μ = 10. Prueba con otros individuos.` };
}

/** n2b-137 · Estratos de 60, 30 y 10 alumnos; muestra proporcional de 20: 12, 6 y 2. */
export function checkEstratos(a: number, b: number, c: number): Check {
  if (a === 12 && b === 6 && c === 2) return { ok: true, message: "Conseguido: 20/100 = 1/5 de cada estrato: 60/5 = 12, 30/5 = 6 y 10/5 = 2." };
  if (a + b + c !== 20) return { ok: false, message: `La muestra suma ${es(a + b + c)}, no 20.` };
  return { ok: false, message: "Suma 20, pero no es proporcional: cada curso tiene que aportar su quinta parte." };
}

/** n2b-138 · E = 1,96 · √(0,25/n). De n = 100 a la tercera parte del error: n = 900. */
export const errE = (n: number) => 1.96 * Math.sqrt(0.25 / n);
export function checkTercio(n: number): Check {
  if (n === 900) return { ok: true, message: `Conseguido: n = 900 = 9 · 100 y E = ${dec(errE(900))} = 0,098/3. El error baja con √n: tercio de error, nueve veces n.` };
  return { ok: false, message: `Con n = ${es(n)}, E ≈ ${dec(errE(n))}: es ${dec(errE(100) / errE(n))} veces menor que con 100, no 3.` };
}

/** n2b-139 · σ = 6: σ/√n = 1 si n = 36. */
export function checkTCL(n: number): Check {
  if (n === 36) return { ok: true, message: "Conseguido: σ/√n = 6/√36 = 1. Las medias de muestras de 36 se reparten como N(μ, 1)." };
  return { ok: false, message: `σ/√n = 6/√${es(n)} ${Number.isInteger(6 / Math.sqrt(n)) ? "=" : "≈"} ${dec(6 / Math.sqrt(n))}, no 1.` };
}

/** n2b-140 · x̄ ~ N(10; 2): el 95,45 % central está en 10 ± 4 (2σ). */
export function checkMediaMuestral(h: number): Check {
  if (h === 4) return { ok: true, message: "Conseguido: σ(x̄) = 20/√100 = 2. El 95,45 % central está en μ ± 2 · 2 = (6, 14)." };
  return { ok: false, message: `(${es(10 - h)}, ${es(10 + h)}) es μ ± ${dec(h / 2)} desviaciones de x̄. El 95,45 % central es μ ± 2 desviaciones.` };
}

/** n2b-141 · p = 0,2: √(0,16/n) = 0,02 si n = 400. */
export function checkProporcionMuestral(n: number): Check {
  const s = Math.sqrt(0.16 / n);
  if (n === 400) return { ok: true, message: "Conseguido: √(0,2 · 0,8/400) = 0,02. El 68 % de las muestras da p̂ entre 0,18 y 0,22." };
  return { ok: false, message: `Con n = ${es(n)}, σ(p̂) ≈ ${dec(s)}: el 68 % cae en 0,2 ± ${dec(s)}, no en 0,2 ± 0,02.` };
}

export const Z_LEVELS = [
  { name: "80 %", z: 1.28, alpha: "0,20" },
  { name: "90 %", z: 1.645, alpha: "0,10" },
  { name: "95 %", z: 1.96, alpha: "0,05" },
  { name: "99 %", z: 2.575, alpha: "0,01" },
];

/** n2b-142 · 20 medias muestrales (en desviaciones de x̄ respecto de μ). Al 95 % aciertan 19 de 20. */
export const D142 = [0.1, -0.3, 0.5, -0.8, 1.2, -1.5, 0.2, 1.7, -0.6, 0.9, -1.1, 0.4, -1.8, 1.4, -0.2, 2.3, 0.7, -1.3, 1.0, -0.4];
export const hits142 = (z: number) => D142.filter((d) => Math.abs(d) <= z).length;
export function checkCobertura(level: number): Check {
  const h = hits142(Z_LEVELS[level]!.z);
  if (level === 2) return { ok: true, message: "Conseguido: al 95 % contienen a μ 19 de los 20 intervalos: lo esperado a la larga es el 95 %." };
  return { ok: false, message: `Al ${Z_LEVELS[level]!.name} contienen a μ ${es(h)} de 20 intervalos, no 19.` };
}

/** n2b-143 · x̄ = 1,5, σ = 0,4, 95 %: el intervalo (1,4216; 1,5784) sale con n = 100. */
export const N143 = [25, 64, 100, 144, 400];
export function checkIntervaloN(i: number): Check {
  const n = N143[i]!;
  const e = (1.96 * 0.4) / Math.sqrt(n);
  if (n === 100) return { ok: true, message: "Conseguido: E = 1,96 · 0,4/√100 = 0,0784. Intervalo (1,4216; 1,5784)." };
  return { ok: false, message: `Con n = ${es(n)}, E = 1,96 · 0,4/√${es(n)} ≈ ${dec(e)}, no 0,0784.` };
}

/** n2b-144 · σ = 2, 95 %: E ≤ 0,1 exige n ≥ 1536,6. De 100 en 100, el menor es 1600. */
export const err144 = (n: number) => (1.96 * 2) / Math.sqrt(n);
export function checkTamanoMinimo(n: number): Check {
  if (n === 1600) return { ok: true, message: `Conseguido: n ≥ (1,96 · 2/0,1)² ≈ 1536,6. Con 1600, E = 0,098; con 1500 aún sería ${dec(err144(1500))}.` };
  if (err144(n) <= 0.1) return { ok: false, message: `Con n = ${es(n)} el error, ${dec(err144(n))}, ya basta, pero hay tamaños menores que también sirven.` };
  return { ok: false, message: `Con n = ${es(n)}, E ≈ ${dec(err144(n))} > 0,1.` };
}

/** n2b-145 · p̂ = 0,35, n = 2000: E ≈ 0,0275 al 99 %. */
export const se145 = Math.sqrt((0.35 * 0.65) / 2000);
export function checkNivelProporcion(level: number): Check {
  const e = Z_LEVELS[level]!.z * se145;
  if (level === 3) return { ok: true, message: "Conseguido: E = 2,575 · √(0,35 · 0,65/2000) ≈ 0,0275. Intervalo ≈ (0,3225; 0,3775) al 99 %." };
  return { ok: false, message: `Al ${Z_LEVELS[level]!.name}, E ≈ ${dec(e)}: el intervalo es más estrecho que el publicado.` };
}

/** n2b-146 · H₀: μ = 2, σ = 0,4, n = 100, x̄ = 1,91. Se rechaza al 10 % y al 5 %, no al 1 %. El menor α que rechaza: 0,05. */
export function checkContrasteMedia(level: number): Check {
  const lo = 2 - Z_LEVELS[level]!.z * 0.04;
  const rej = 1.91 < lo;
  if (level === 2) return { ok: true, message: "Conseguido: al 5 % la zona de aceptación es (1,9216; 2,0784) y 1,91 queda fuera: se rechaza H₀. Al 1 % la zona es (1,897; 2,103) y ya no se rechazaría." };
  if (level === 3) return { ok: false, message: "Al 1 % la zona es (1,897; 2,103): 1,91 queda dentro y no se rechaza H₀." };
  return { ok: false, message: `Con α = ${Z_LEVELS[level]!.alpha} ${rej ? "se rechaza, pero hay un α más pequeño con el que también se rechaza" : "no se rechaza"}.` };
}

/** n2b-147 · Moneda, H₀: p = 0,5, n = 100, α = 0,05: zona (0,402; 0,598). Se rechaza (por arriba) desde 60 caras. */
export function checkCaras100(k: number): Check {
  if (k === 60) return { ok: true, message: "Conseguido: p̂ = 0,60 > 0,598: con 60 caras se rechaza que la moneda sea equilibrada. Con 59, p̂ = 0,59 está en la zona de aceptación." };
  if (k > 60) return { ok: false, message: `Con ${es(k)} caras también se rechaza, pero no es el menor número.` };
  return { ok: false, message: `p̂ = ${dec(k / 100)} está dentro de la zona de aceptación (0,402; 0,598): no se rechaza H₀.` };
}
