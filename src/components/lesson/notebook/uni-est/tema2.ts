/** Estadística; Tema 2: datos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Estadística; Tema 2";

export const REGIONES = ["a", "ab", "b", "n"] as const;
export type Region = (typeof REGIONES)[number];

/** Reto 1: pintar «ocurre exactamente uno de los dos». */
export function checkR1(sel: readonly string[]): Check {
  const has = (r: string) => sel.includes(r);
  if (has("a") && has("b") && sel.length === 2) return { ok: true, message: "Eso es: solo A o solo B, sin el trozo común ni lo de fuera." };
  if (sel.length === 0) return { ok: false, message: "Todavía no hay nada pintado." };
  if (has("ab")) return { ok: false, message: "En el trozo común ocurren los dos a la vez: ya no es exactamente uno." };
  if (has("n")) return { ok: false, message: "Fuera de los círculos no ocurre ninguno." };
  return { ok: false, message: "Falta un trozo: también vale que ocurra solo el otro suceso." };
}

/** Reto 2: P(mañana | correcta) en la tabla de piezas. Las claves son fila y columna. */
export const TABLA_PIEZAS = [
  ["6", "34", "40"],
  ["4", "56", "60"],
  ["10", "90", "100"],
] as const;
export function checkR2(arriba: string, abajo: string): Check {
  if (arriba === "1-1" && abajo === "2-1") return { ok: true, message: "Eso es: 56 / 90. El universo son las 90 piezas correctas." };
  if (!arriba || !abajo) return { ok: false, message: "Falta elegir una casilla para arriba y otra para abajo." };
  if (abajo === "2-2") return { ok: false, message: "Abajo has puesto todas las piezas: eso sería la probabilidad de la intersección." };
  if (abajo === "1-2") return { ok: false, message: "Abajo has puesto el turno de mañana: esa es la condicionada al revés." };
  if (abajo !== "2-1") return { ok: false, message: "Abajo va el total de lo que ya sabes que ha pasado: la pieza es correcta." };
  return { ok: false, message: "El denominador está bien. Arriba van las que cumplen las dos cosas: mañana y correcta." };
}

/** Reto 4: P(M₂ | correcta) con las hojas del árbol. Clave: rama y subrama. */
export function checkR4(arriba: readonly string[], abajo: readonly string[]): Check {
  const same = (a: readonly string[], b: readonly string[]) => a.length === b.length && b.every((x) => a.includes(x));
  if (same(arriba, ["1-1"]) && same(abajo, ["0-1", "1-1"])) return { ok: true, message: "Eso es: el camino de M₂ entre todos los caminos que acaban en pieza correcta." };
  if (arriba.length === 0 || abajo.length === 0) return { ok: false, message: "Falta marcar caminos arriba o abajo." };
  if (abajo.some((k) => k.endsWith("-0"))) return { ok: false, message: "Abajo hay un camino de pieza defectuosa. Ya sabes que la pieza es correcta." };
  if (!same(abajo, ["0-1", "1-1"])) return { ok: false, message: "Abajo van todos los caminos que acaban en pieza correcta, de las dos máquinas." };
  return { ok: false, message: "El denominador está bien. Arriba va solo el camino de M₂ que acaba en pieza correcta." };
}
