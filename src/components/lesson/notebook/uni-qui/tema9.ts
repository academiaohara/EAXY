/** Química; Tema 9: datos, cuentas y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 9";

/** Faraday (C/mol), R (J/(mol·K)) y temperatura estándar de los problemas. */
export const F = 96485;
export const R = 8.314;
export const T25 = 298;

export const eCelda = (catodo: number, anodo: number) => catodo - anodo;
export const deltaG = (n: number, e: number, faraday = F) => -n * faraday * e; // J
export const logK = (n: number, e: number, faraday = F) => (n * faraday * e) / (R * T25 * Math.LN10);
export const nernst = (e0: number, n: number, q: number) => e0 - (0.0592 / n) * Math.log10(q);

/** Reto 2: por cuánto se multiplica cada semirreacción (5 electrones y 2 electrones). */
export const R2 = { ganados: 5, cedidos: 2, max: 6 } as const;
export function checkR2(a: number, b: number): Check {
  const gana = R2.ganados * a;
  const cede = R2.cedidos * b;
  if (gana !== cede) return { ok: false, message: `El permanganato gana ${gana} electrones y el estaño cede ${cede}. Tienen que ser los mismos.` };
  if (a !== 2 || b !== 5) return { ok: false, message: "Los electrones ya se compensan, pero se pide con los números más pequeños posibles." };
  return { ok: true, message: "Eso es: 2 × 5 = 5 × 2 = 10 electrones, que se van al sumar." };
}

/** Reto 3: pila de plata (izquierda) y magnesio (derecha). El magnesio es el ánodo. */
export function checkR3(flujo: number, aniones: number): Check {
  if (flujo === 0 || aniones === 0) return { ok: false, message: "Elige el sentido de los electrones en el hilo y el de los aniones en el puente." };
  if (flujo !== -1) return { ok: false, message: "Los electrones salen del ánodo, que es el metal con menor E°: aquí el magnesio." };
  if (aniones !== 1) return { ok: false, message: "En el ánodo aparecen cationes nuevos: los aniones del puente van hacia él a compensarlos." };
  return { ok: true, message: "Eso es: el Mg se oxida, sus electrones van a la plata y los aniones van hacia el vaso del Mg." };
}

/** Reto 5: exponentes de las concentraciones de la pila de níquel y cobalto (10 elevado a k). */
export const R5 = { eNi: -0.23, eCo: -0.28, min: -3, max: 0 } as const;
export const eNiCo = (ni: number, co: number) => eCelda(nernst(R5.eNi, 2, 10 ** -ni), nernst(R5.eCo, 2, 10 ** -co));
export function checkR5(ni: number, co: number): Check {
  const e = eNiCo(ni, co);
  if (e < 0) return { ok: true, message: "Conseguido: E del níquel queda por debajo de E del cobalto. Ahora el níquel es el ánodo." };
  return { ok: false, message: "El níquel sigue teniendo el potencial mayor. Para bajarlo, quita Ni²⁺; para subir el del cobalto, pon Co²⁺." };
}

/** Reto 6: metales para proteger una tubería de hierro. */
export const FIERRO = -0.44;
export const METALES = [
  { sym: "Cu", e: 0.34, color: "#d97706" },
  { sym: "Mg", e: -2.37, color: "#94a3b8" },
  { sym: "Sn", e: -0.14, color: "#e2e8f0" },
  { sym: "Zn", e: -0.76, color: "#a1a1aa" },
  { sym: "Ag", e: 0.8, color: "#cbd5e1" },
] as const;
export function checkR6(i: number): Check {
  const m = METALES[i]!;
  if (m.e < FIERRO) return { ok: true, message: `Eso es: el ${m.sym} tiene un E° menor que el del hierro, así que se oxida él y el hierro se salva.` };
  return { ok: false, message: `El ${m.sym} tiene un E° mayor que el del hierro: el que se oxida es el hierro, y más deprisa.` };
}
