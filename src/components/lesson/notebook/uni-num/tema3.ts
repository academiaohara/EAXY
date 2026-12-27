/** Métodos Numéricos; Tema 3: datos de las lecciones y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import { frac, radio, matrizJacobi, type M } from "./metodos-3";

export const LEVEL = "Métodos Numéricos; Tema 3";

/** Ejemplos de la teoría. */
export const A_LU: M = [[2, 1, 1], [4, -6, 0], [-2, 7, 2]];
export const A_PIV: M = [[1, 2, 4], [4, 2, 0], [2, 5, 2]];
export const A_CHO: M = [[4, 2, -2], [2, 10, 2], [-2, 2, 6]];

/* Reto 1: elegir los multiplicadores. */
export const R1 = { A: [[2, 1, 1], [6, 4, 1], [-4, 0, 3]] as M, m21: 3, m31: -2, min: -5, max: 5 } as const;
export function checkR1(m21: number, m31: number): Check {
  if (m21 === R1.m21 && m31 === R1.m31) return { ok: true, message: "Eso es: con m₂₁ = 3 y m₃₁ = −2 quedan dos ceros, y esos números son la primera columna de L." };
  if (m21 === R1.m21) return { ok: false, message: "La fila 2 está bien. En la fila 3 todavía no hay un cero: fíjate en el signo de su primer número." };
  if (m31 === R1.m31) return { ok: false, message: "La fila 3 está bien. En la fila 2, divide su primer número entre el pivote." };
  if (m31 === -R1.m31) return { ok: false, message: "Con m₃₁ = 2 se resta cuando había que sumar: el multiplicador lleva el signo del número que borras." };
  return { ok: false, message: "Cada multiplicador es el número que quieres borrar dividido entre el pivote, que es 2." };
}

/* Reto 2: elegir el pivote parcial en las dos columnas. */
export const R2 = {
  A: [[1, 3, 2], [4, 1, 0], [-6, 2, 1]] as M,
  /** Tras subir la fila 3 y hacer ceros en la columna 1. */
  tras: [[-6, 2, 1], [0, 7 / 3, 2 / 3], [0, 10 / 3, 13 / 6]] as M,
  p1: 2,
  p2: 2,
} as const;
export function checkR2(p1: number, p2: number): Check {
  if (p1 < 0) return { ok: false, message: "Pulsa la fila que hará de pivote en la primera columna." };
  if (p1 !== R2.p1) return { ok: false, message: `En la columna 1 has elegido el ${frac(R2.A[p1]![0]!)}. El pivote parcial toma el mayor en valor absoluto: el signo no cuenta.` };
  if (p2 < 0) return { ok: false, message: "La primera elección está bien. Falta el pivote de la segunda columna." };
  if (p2 !== R2.p2) return { ok: false, message: p2 === 0 ? "La fila 1 ya se ha usado como pivote: solo compiten la diagonal y las filas de debajo." : "En la columna 2, compara 7/3 con 10/3 y quédate con el mayor." };
  return { ok: true, message: "Eso es: primero el −6 y después el 10/3, los mayores en valor absoluto de cada columna." };
}

/* Reto 5: qué columna y qué fila dan las normas. */
export const R5 = { A: [[1, -2, 6], [-4, 5, 1], [2, -1, -3]] as M, col: 2, fila: 1 } as const;
export function checkR5(col: number, fila: number): Check {
  if (col === R5.col && fila === R5.fila) return { ok: true, message: "Eso es: la norma 1 es 10 (columna 3) y la norma infinito es 10 (fila 2)." };
  if (col < 0 || fila < 0) return { ok: false, message: "Elige una columna y también una fila." };
  if (col !== R5.col) return { ok: false, message: "La columna no es. Suma los valores absolutos de cada columna: los signos menos no restan." };
  return { ok: false, message: "La fila no es. Suma los valores absolutos de cada fila: los signos menos no restan." };
}

/* Reto 8: el mayor α de la rejilla con el que Jacobi converge. */
export const R8 = { min: 0, max: 2, paso: 0.25, inicial: 0.5, objetivo: 1.25 } as const;
export const A_ALFA = (a: number): M => [[2, a, 0], [a, 2, a], [0, a, 2]];
export const radioAlfa = (a: number) => radio(matrizJacobi(A_ALFA(a), [0, 0, 0]).B);
export function checkR8(a: number): Check {
  if (a === R8.objetivo) return { ok: true, message: "Eso es: con 1,25 el error todavía baja, aunque la diagonal dominante solo llegaba hasta 1." };
  if (a > R8.objetivo) return { ok: false, message: "Con este α el error crece en vez de bajar: el radio espectral pasa de 1." };
  return { ok: false, message: "Aquí converge, pero aún puedes subir α. No te pares donde deja de haber diagonal dominante." };
}
