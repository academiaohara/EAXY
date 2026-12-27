/** Estadística; Tema 4: datos, cuentas y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Estadística; Tema 4";
const es = (v: number, d = 3) => String(Number(v.toFixed(d))).replace(".", ",").replace("-", "−");

/** Error e intervalo de una media: centro ± crítico · desviación / √n. */
export function intervaloMedia(media: number, desv: number, n: number, critico: number) {
  const e = (critico * desv) / Math.sqrt(n);
  return { e, lo: media - e, hi: media + e };
}
/** Error e intervalo de una proporción con `exitos` de `n`. */
export function intervaloProporcion(exitos: number, n: number, z: number) {
  const p = exitos / n;
  const e = z * Math.sqrt((p * (1 - p)) / n);
  return { p, e, lo: p - e, hi: p + e };
}
/** Tamaños mínimos: siempre se redondea hacia arriba. */
export const nMedia = (z: number, sigma: number, error: number) => Math.ceil(((z * sigma) / error) ** 2 - 1e-9);
export const nProporcion = (z: number, p: number, error: number) => Math.ceil((z * z * p * (1 - p)) / (error * error) - 1e-9);

/* Reto 3: dejar en el centro de la N(0; 1) una confianza del 80 %. El estado es el límite derecho. */
export const R3 = { inicial: 1.644854, objetivo: 1.281552 } as const;
export function checkR3(b: number): Check {
  if (Math.abs(b - R3.objetivo) < 0.01) return { ok: true, message: "Eso es: queda un 10 % en cada cola y el valor crítico es 1,2816." };
  if (Math.abs(b - 0.841621) < 0.01) return { ok: false, message: "Has dejado un 20 % en cada cola. El 20 % que sobra se reparte entre las dos." };
  if (Math.abs(b - R3.inicial) < 0.01) return { ok: false, message: "Así quedan 5 % en cada cola: es la confianza del 90 %." };
  return { ok: false, message: `Con los límites en ±${es(b, 4)} no queda el 80 % en el centro. Cada cola debe tener un 10 %.` };
}

/* Reto 5: veinte intervalos; dos no contienen la media. */
export const R5 = { mu: 50, e: 3, desvios: [0.4, -1.2, 2.1, -0.6, 1.5, -2.2, 4.1, 0.2, -1.8, 2.5, -0.3, 1.1, -2.5, 0.9, 1.9, -3.9, -0.9, 2.3, -1.4, 0.6] } as const;
export const R5_FALLAN: readonly number[] = R5.desvios.map((d, i) => (Math.abs(d) > R5.e ? i : -1)).filter((i) => i >= 0);
export function checkR5(sel: readonly number[]): Check {
  if (!sel.length) return { ok: false, message: "No has marcado ningún intervalo." };
  if (sel.some((i) => !R5_FALLAN.includes(i))) return { ok: false, message: "Alguno de los marcados sí cruza la línea de la media: no está centrado en ella, pero la contiene." };
  if (sel.length < R5_FALLAN.length) return { ok: false, message: "Falta alguno que tampoco toca la línea de la media." };
  return { ok: true, message: "Eso es: 18 de 20 la contienen, un 90 %. Eso describe el nivel de confianza." };
}

/* Reto 6: menor n con error ≤ 2 (σ = 6; 95 %). */
export const R6 = { sigma: 6, z: 1.96, error: 2, objetivo: 35, min: 5, max: 80, inicial: 10 } as const;
export const errorR6 = (n: number) => (R6.z * R6.sigma) / Math.sqrt(n);
export function checkR6(n: number): Check {
  if (n === R6.objetivo) return { ok: true, message: "Eso es: con 35 el error es 1,988 y con 34 todavía es 2,017." };
  if (errorR6(n) > R6.error) return { ok: false, message: `Con n = ${n} el error es ${es(errorR6(n))}: todavía pasa de 2.` };
  return { ok: false, message: `Con n = ${n} cumples (error ${es(errorR6(n))}), pero te sobran datos: piden el mínimo.` };
}
