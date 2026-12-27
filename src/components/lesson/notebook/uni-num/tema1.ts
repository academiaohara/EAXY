/** Métodos Numéricos; Tema 1: datos y corrección del reto. */
import type { Check } from "../uni-inf/tema1";
import { sumar } from "./metodos-1";

export const LEVEL = "Métodos Numéricos; Tema 1";

/** Reto de la lección 4: ordenar cuatro sumandos para que la suma con 4 cifras salga bien. */
export const R4 = {
  datos: [1000, 0.4, 0.3, 0.45],
  filas: ["1000", "0,4", "0,3", "0,45"],
  inicial: [0, 1, 2, 3],
  cifras: 4,
  exacto: 1001.15,
  objetivo: 1001,
} as const;

export const sumaR4 = (orden: readonly number[]) => sumar(orden.map((i) => R4.datos[i]!), R4.cifras);

export function checkR4(orden: readonly number[]): Check {
  const s = sumaR4(orden);
  if (s === R4.objetivo) return { ok: true, message: "Eso es: los pequeños se juntan primero y así llegan a pesar. Sale 1001, el exacto a 4 cifras." };
  if (orden[0] === 0 || orden[1] === 0) return { ok: false, message: "Has sumado el 1000 demasiado pronto: al redondear a 4 cifras, cada decimal suelto desaparece." };
  return { ok: false, message: "Con este orden todavía se pierde parte de los decimales. Junta antes los sumandos pequeños." };
}
