/** Métodos Numéricos; Tema 2: funciones de los dibujos y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import type { Fn } from "./metodos";

export const LEVEL = "Métodos Numéricos; Tema 2";

/** x³ − 5: una raíz en [1, 2]. */
export const cubo: Fn = (x) => x ** 3 - 5;
/** eˣ − 3x: baja hasta ln 3 y luego sube. */
export const valle: Fn = (x) => Math.exp(x) - 3 * x;

/* Reto de la lección 2: tres mitades. */
export const R2 = { f: (x: number) => x * x - 2, a: 1, b: 2, solucion: "IDD" } as const;
/** Intervalo tras elegir mitades: I = izquierda, D = derecha. */
export function intervalo(mitades: string): [number, number] {
  let [a, b] = [R2.a as number, R2.b as number];
  for (const m of mitades) {
    const c = (a + b) / 2;
    if (m === "I") b = c;
    else a = c;
  }
  return [a, b];
}
export function checkR2(mitades: string): Check {
  if (mitades === R2.solucion) return { ok: true, message: "Eso es: en los extremos de cada mitad elegida, f tiene signos opuestos." };
  const mal = [...mitades].findIndex((m, k) => m !== R2.solucion[k]);
  if (mal >= 0) return { ok: false, message: `En la elección ${mal + 1} te has quedado con una mitad cuyos extremos tienen el mismo signo.` };
  return { ok: false, message: `Llevas ${mitades.length} de 3 elecciones. Mira el signo de f en el punto medio.` };
}

/* Reto de la lección 4: elegir g para x³ + x − 1 = 0 en [0, 1]. */
export const GES: readonly { n: string; g: Fn; fallo: string }[] = [
  { n: "g(x) = 1 − x³", g: (x) => 1 - x ** 3, fallo: "Con 1 − x³ no se sale de [0, 1], pero la pendiente llega a valer −3: la telaraña se abre." },
  { n: "g(x) = x³ + 2x − 1", g: (x) => x ** 3 + 2 * x - 1, fallo: "Con x³ + 2x − 1, g(0) = −1 y g(1) = 2: se sale de [0, 1]." },
  { n: "g(x) = 1/(x² + 1)", g: (x) => 1 / (x * x + 1), fallo: "" },
];
export const SEMILLAS = [0, 0.25, 0.5, 0.75, 1] as const;
export function checkR4(k: number): Check {
  if (k === 2) return { ok: true, message: "Eso es: g va de 1/2 a 1, sin salir de [0, 1], y su pendiente no pasa de 0,65 en valor absoluto." };
  return { ok: false, message: GES[k]?.fallo ?? "Elige una función g." };
}

/* Reto de la lección 6: semilla en la que Newton no puede dar ni un paso. */
export const R6 = {
  f: (x: number) => (x ** 3 - 3 * x) / 2 + 2,
  df: (x: number) => (3 * x * x - 3) / 2,
  min: -2.5, max: 2.5, paso: 0.5, inicial: 2,
} as const;
export function checkR6(x: number): Check {
  if (Math.abs(R6.df(x)) < 1e-9) return { ok: true, message: "Eso es: la tangente es horizontal, no corta al eje y habría que dividir entre f′ = 0." };
  if (x === 0) return { ok: false, message: "Aquí la curva baja: la tangente corta al eje y Newton da un paso, aunque sea grande." };
  return { ok: false, message: "Desde aquí la tangente todavía corta al eje. Busca un punto donde sea horizontal." };
}
