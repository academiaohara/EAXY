/** Métodos Numéricos; Tema 5: datos de las lecciones y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import { coefSimpson } from "./metodos-5";

export const LEVEL = "Métodos Numéricos; Tema 5";

/** Curva de ejemplo de las lecciones. */
export const curva = (x: number) => 1.3 + 0.9 * Math.sin(1.1 * x) + 0.12 * x;
export const marcasX = (xs: number[]) => xs.map((v, i) => ({ v, label: `x${"₀₁₂₃₄₅₆"[i]}` }));

export const R1 = { puntos: [0.4, 1.2, 2, 2.8, 3.6], objetivo: [1, 3] } as const;
export function checkR1(sel: readonly number[]): Check {
  const s = [...sel].sort((a, b) => a - b);
  const es = (i: number, j: number) => s.length === 2 && s[0] === i && s[1] === j;
  if (es(1, 3)) return { ok: true, message: "Eso es: los dos vecinos de x₂, uno a cada lado, separados 2h." };
  if (s.length !== 2) return { ok: false, message: "La recta secante necesita dos puntos marcados." };
  if (es(2, 3)) return { ok: false, message: "Eso es la progresiva: usa x₂ y el siguiente. Se pide la centrada." };
  if (es(1, 2)) return { ok: false, message: "Eso es la regresiva: usa x₂ y el anterior. Se pide la centrada." };
  if (es(0, 4)) return { ok: false, message: "Están a ambos lados, pero demasiado lejos. Usa los vecinos: paso h." };
  return { ok: false, message: "La centrada usa un punto a cada lado de x₂, a la misma distancia h." };
}

export const R4 = { n: 6, inicial: [1, 1, 1, 1, 1, 1, 1], valores: [1, 2, 4] } as const;
export const siguienteCoef = (v: number) => (v === 1 ? 2 : v === 2 ? 4 : 1);
export function checkR4(c: readonly number[]): Check {
  const bueno = coefSimpson(R4.n);
  if (c.every((v, i) => v === bueno[i])) return { ok: true, message: "Eso es: 1, 4, 2, 4, 2, 4, 1. Los impares llevan 4." };
  if (c[0] !== 1 || c[c.length - 1] !== 1) return { ok: false, message: "Los dos extremos solo pertenecen a una parábola y son su primer o último punto." };
  if (c.slice(1, -1).every((v) => v === 2)) return { ok: false, message: "Esos son los del trapecio compuesto. Simpson distingue pares e impares." };
  if (c[1] === 2 && c[2] === 4) return { ok: false, message: "Están cambiados: el 4 va en el centro de cada parábola, que son los nodos impares." };
  return { ok: false, message: "Mira de dos en dos: cada parábola reparte 1, 4, 1, y donde se juntan se suma." };
}
