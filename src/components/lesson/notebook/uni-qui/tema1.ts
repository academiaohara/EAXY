/** Química; Tema 1: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 1";

/** Fosfato de calcio: Ca2+ y PO4 3−. */
export const R1 = { ca: 3, po: 2, min: 1, max: 6 } as const;
export function checkR1(ca: number, po: number): Check {
  if (ca === R1.ca && po === R1.po) return { ok: true, message: "Eso es: 3 · (+2) y 2 · (−3) suman cero. Es Ca₃(PO₄)₂." };
  if (2 * ca === 3 * po) return { ok: false, message: "Las cargas se anulan, pero los dos números aún se pueden dividir: la fórmula usa los más pequeños." };
  return { ok: false, message: `La carga total es ${2 * ca > 3 * po ? "positiva: sobran cationes" : "negativa: sobran aniones"}. El compuesto tiene que quedar neutro.` };
}

/** Moles obtenidos en el análisis. */
export const R3 = { moles: { C: 0.06, H: 0.16, O: 0.02 }, C: 3, H: 8, O: 1, min: 1, max: 9 } as const;
export function checkR3(c: number, h: number, o: number): Check {
  if (c === R3.C && h === R3.H && o === R3.O) return { ok: true, message: "Eso es: al dividir entre 0,02 queda 3 : 8 : 1, es decir, C₃H₈O." };
  if (c / o === 3 && h / o === 8) return { ok: false, message: "La proporción es buena, pero no es la más simple: divide los tres subíndices." };
  return { ok: false, message: "Todavía no guarda la proporción. Divide cada número de moles entre el menor, el del oxígeno." };
}

/** C3H8 + a O2 → b CO2 + c H2O. */
export const R4 = { a: 5, b: 3, c: 4, min: 1, max: 8 } as const;
export function checkR4(a: number, b: number, c: number): Check {
  if (a === R4.a && b === R4.b && c === R4.c) return { ok: true, message: "Ajustada: 3 C, 8 H y 10 O a cada lado." };
  if (b !== R4.b) return { ok: false, message: "Empieza por el carbono: a la derecha debe haber los 3 del propano." };
  if (c !== R4.c) return { ok: false, message: "El carbono ya cuadra. Ahora los 8 hidrógenos: van de dos en dos en el agua." };
  return { ok: false, message: "C e H cuadran. Cuenta los oxígenos de la derecha y repártelos de dos en dos en el O₂." };
}

/** N2 + 3 H2 → 2 NH3 con 3 N2 y 6 H2. */
export const R5 = { n2: 3, h2: 6, veces: 2, limitante: "H₂", max: 3 } as const;
export const OPCIONES_R5 = ["?", "N₂", "H₂"] as const;
export function checkR5(veces: number, limitante: string): Check {
  if (veces === R5.veces && limitante === R5.limitante) return { ok: true, message: "Eso es: la reacción ocurre 2 veces, se gasta el H₂ y sobra una molécula de N₂." };
  if (veces < R5.veces) return { ok: false, message: "Todavía quedan moléculas de las dos clases para reaccionar otra vez." };
  if (veces > R5.veces) return { ok: false, message: "No hay hidrógeno para tantas veces: cada una gasta 3 moléculas de H₂." };
  return { ok: false, message: "La cuenta de veces está bien. El limitante es el que se acaba, no el que tiene menos moléculas." };
}

/** Diluir HCl 12 M hasta 250 mL de 0,6 M. */
export const R6 = { c1: 12, c2: 0.6, v2: 250, v1: 12.5, max: 25, paso: 2.5 } as const;
export function checkR6(v1: number): Check {
  if (v1 === R6.v1) return { ok: true, message: "Eso es: 0,6 · 250 / 12 = 12,5 mL. Después se completa con agua hasta 250 mL." };
  return { ok: false, message: `Con ${String(v1).replace(".", ",")} mL se ponen ${String(Math.round(v1 * 12)).replace(".", ",")} mmol y hacen falta 0,6 · 250 = 150 mmol.` };
}
