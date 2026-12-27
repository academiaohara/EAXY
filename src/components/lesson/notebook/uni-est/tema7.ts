/** Estadística; Tema 7: cuentas y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Estadística; Tema 7";

export const R2 = { r: 0.98, minimo: 0.9, min: 1, max: 8, inicial: 1, objetivo: 5 } as const;
export function checkR2(n: number): Check {
  if (n === R2.objetivo) return { ok: true, message: "Eso es: con 5 queda 0,98⁵ ≈ 0,9039 y con 6 ya baja a 0,8858." };
  if (n < R2.objetivo) return { ok: false, message: "Esa cadena cumple, pero todavía cabe algún componente más." };
  return { ok: false, message: "Te has pasado: en serie cada componente resta, y la cadena ha bajado de 0,9." };
}

export const R3 = { r: 0.6, minimo: 0.97, min: 1, max: 5, inicial: 1, objetivo: 4 } as const;
export function checkR3(n: number): Check {
  if (n === R3.objetivo) return { ok: true, message: "Eso es: 1 − 0,4⁴ = 0,9744. Con 3 solo se llega a 0,936." };
  if (n < R3.objetivo) return { ok: false, message: "Aún no llega: calcula 1 menos la probabilidad de que fallen todos." };
  return { ok: false, message: "Cumple, pero sobra una copia: piden el número mínimo." };
}

export const R4 = { R: [0.9, 0.7, 0.95], objetivo: 1 } as const;
/** Fiabilidad de A, B y C en serie con una copia en paralelo del bloque `dup`. */
export function conCopia(dup: number): number {
  return R4.R.reduce((a, p, i) => a * (i === dup ? 1 - (1 - p) ** 2 : p), 1);
}
export function checkR4(dup: number): Check {
  if (dup === R4.objetivo) return { ok: true, message: "Eso es: se refuerza el más débil. El sistema sube de 0,5985 a 0,7781." };
  if (dup < 0) return { ok: false, message: "Todavía no has duplicado ningún bloque. Púlsalo." };
  return { ok: false, message: "Mejora, pero poco: ese bloque ya era fiable. Busca el eslabón débil de la serie." };
}

export const R6 = { ids: ["A", "B", "C", "D", "E"] } as const;
export function checkR6(caidos: readonly string[]): Check {
  const n = caidos.length;
  if (n === 0) return { ok: false, message: "Todo funciona todavía. Pulsa los bloques que quieras averiar." };
  if (caidos.includes("E")) return { ok: false, message: "E está en serie y él solo corta todo, pero el reto pide no tocarlo." };
  const arriba = caidos.includes("A") || caidos.includes("B");
  const abajo = caidos.includes("C") || caidos.includes("D");
  if (!arriba || !abajo) return { ok: false, message: "Queda una rama entera en pie. En paralelo hay que cortar las dos." };
  if (n > 2) return { ok: false, message: "El sistema ha caído, pero sobran averías: con dos basta." };
  return { ok: true, message: "Eso es: un bloque de cada rama. Con una sola rama cortada, la otra sostiene el sistema." };
}
