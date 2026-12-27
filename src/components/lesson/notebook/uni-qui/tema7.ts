/** Química; Tema 7: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Química; Tema 7";

/** Lección 2: H₂ + I₂ ⇌ 2 HI en 1 L, con 1 mol de H₂ y de I₂; se cambian los moles de HI. */
export const R2 = { Kc: 4, a: 1, b: 1, min: 0, max: 8, inicial: 6, objetivo: 2 } as const;
export function checkR2(n: number): Check {
  const Q = (n * n) / (R2.a * R2.b);
  if (n === R2.objetivo) return { ok: true, message: "Eso es: Q = 2² / (1 · 1) = 4, igual que Kc." };
  if (n === 4) return { ok: false, message: "Has igualado [HI] a Kc. En Q la concentración de HI va al cuadrado." };
  return { ok: false, message: Q > R2.Kc ? "Q sigue por encima de Kc: sobra HI." : "Q está por debajo de Kc: falta HI." };
}

/** Lección 3: fichas de la fila «cambio» de N₂ + 3 H₂ ⇌ 2 NH₃. */
export const FICHAS = ["?", "−x", "+x", "−2x", "+2x", "−3x", "+3x"] as const;
export const R3 = { inicial: [0, 0, 0], objetivo: [1, 5, 4] } as const;
export function checkR3(c: readonly number[]): Check {
  if (R3.objetivo.every((v, i) => c[i] === v)) return { ok: true, message: "Eso es: se gastan x y 3x, y se forman 2x, como mandan los coeficientes 1, 3 y 2." };
  if (c.some((v) => v === 0)) return { ok: false, message: "Quedan casillas sin rellenar." };
  const signos = c.map((v) => FICHAS[v]![0]);
  if (signos[0] !== "−" || signos[1] !== "−" || signos[2] !== "+") return { ok: false, message: "Revisa los signos: la reacción va hacia la derecha, los reactivos se gastan y el producto aparece." };
  return { ok: false, message: "Los signos están bien. El número que acompaña a x es el coeficiente de cada especie." };
}
