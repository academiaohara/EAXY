/** Química; Tema 5: termoquímica. Datos y corrección de los retos. Convenio: ΔU = q + W. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 5";

const num = (v: number) => String(v).replace(".", ",").replace("-", "−");

export type Sentido = 1 | -1;
/** Reto 5.1: el sistema cede calor (q = −1) y recibe trabajo (w = +1). */
export function checkR1(q: Sentido, w: Sentido): Check {
  if (q === -1 && w === 1) return { ok: true, message: "Eso es: q = −200 J, W = +500 J y ΔU = +300 J." };
  if (q === 1 && w === 1) return { ok: false, message: "El trabajo está bien, pero el gas cede calor: la flecha de q sale y q es negativo." };
  if (q === -1) return { ok: false, message: "El calor está bien, pero al comprimir es el exterior el que hace trabajo sobre el gas: W entra." };
  return { ok: false, message: "Las dos flechas están al revés: el calor sale del gas y el trabajo entra." };
}

/** Reto 5.2: 100 g de agua a 80 °C con 300 g de agua a 20 °C. */
export const R2 = { m1: 100, t1: 80, m2: 300, t2: 20, final: 35, min: 20, max: 80, paso: 5, inicial: 50, c: 4.18 } as const;
export const calores = (t: number) => ({ cede: (R2.m1 * R2.c * (R2.t1 - t)) / 1000, gana: (R2.m2 * R2.c * (t - R2.t2)) / 1000 });
export function checkR2(t: number): Check {
  if (t === R2.final) return { ok: true, message: "Eso es: a 35 °C el calor cedido y el ganado son iguales." };
  if (t === 50) return { ok: false, message: "50 °C es la media, y solo valdría con masas iguales. Hay más agua fría." };
  return { ok: false, message: t > R2.final ? `A ${num(t)} °C el agua fría gana más calor del que cede la caliente.` : `A ${num(t)} °C la caliente cede más calor del que gana la fría.` };
}

/** Reto 5.3: construir C + ½ O₂ → CO con las dos combustiones. */
export function checkR3(a: Sentido, b: Sentido): Check {
  if (a === 1 && b === -1) return { ok: true, message: "Eso es: ΔH = −393,5 + 283,0 = −110,5 kJ." };
  if (a === -1 && b === -1) return { ok: false, message: "La segunda está bien, pero el C tiene que quedar a la izquierda: deja la primera directa." };
  if (a === 1) return { ok: false, message: "La primera está bien, pero el CO tiene que quedar a la derecha: invierte la segunda." };
  return { ok: false, message: "El C ha quedado entre los productos y el CO entre los reactivos: justo al revés." };
}

/** Reto 5.4: signo de ΔS. */
export const R4 = [
  { texto: "CaCO₃(s) → CaO(s) + CO₂(g)", signo: 1 },
  { texto: "N₂(g) + 3 H₂(g) → 2 NH₃(g)", signo: -1 },
  { texto: "H₂O(l) → H₂O(g)", signo: 1 },
  { texto: "H₂O(l) → H₂O(s)", signo: -1 },
] as const;
export function checkR4(v: readonly number[]): Check {
  if (R4.every((r, i) => v[i] === r.signo)) return { ok: true, message: "Eso es: manda el gas y, si no lo hay, el orden del estado." };
  if (v.some((x) => x === 0)) return { ok: false, message: "Quedan procesos sin decidir." };
  const i = R4.findIndex((r, k) => v[k] !== r.signo);
  return { ok: false, message: `Revisa el proceso ${i + 1}: cuenta los moles de gas a cada lado y mira los estados.` };
}

/** Reto 5.5: ΔG = 40 − T·0,100 (kJ). */
export const R5 = { dH: 40, dS: 100, T: 400, min: 100, max: 700, paso: 50, inicial: 200 } as const;
export const dG = (dH: number, dS: number, T: number) => dH - (T * dS) / 1000;
export function checkR5(T: number): Check {
  if (T === R5.T) return { ok: true, message: "Eso es: 40 000 / 100 = 400 K. Por encima, ΔG es negativa." };
  return { ok: false, message: T < R5.T ? `A ${T} K ΔG todavía es positiva: no es espontánea.` : `A ${T} K ΔG ya es negativa: te has pasado del cambio.` };
}
