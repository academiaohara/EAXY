/**
 * 1.º Bachillerato · 03 Sucesiones, lecciones 1 a 5 (n1b-31 a n1b-35).
 * Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n1b-31 · 3, 5, 7, 9… sigue la recta a_n = m·n + b con m = 2 y b = 1. */
export const SEQ31 = [3, 5, 7, 9];
export function checkTerminoGeneral(m: number, b: number): Check {
  const miss = SEQ31.findIndex((v, i) => m * (i + 1) + b !== v);
  if (miss < 0) return { ok: true, message: "Conseguido: aₙ = 2n + 1. Cada término suma 2 y, con n = 1, sale 3." };
  return { ok: false, message: `Con aₙ = ${m}n ${b < 0 ? "−" : "+"} ${Math.abs(b)}, a${"₁₂₃₄"[miss]} saldría ${es(m * (miss + 1) + b)}, no ${SEQ31[miss]}.` };
}

/** n1b-32 · Progresión aritmética con a₅ = 14 y S₅ = 40: a₁ = 2 y d = 3. */
export const arit = (a1: number, d: number, n: number) => a1 + (n - 1) * d;
export const sumaArit = (a1: number, d: number, n: number) => (n * (a1 + arit(a1, d, n))) / 2;
export function checkAritmetica(a1: number, d: number): Check {
  const a5 = arit(a1, d, 5);
  const s5 = sumaArit(a1, d, 5);
  if (a5 === 14 && s5 === 40) return { ok: true, message: "Conseguido: 2, 5, 8, 11, 14. S₅ = 5 · (2 + 14) / 2 = 40." };
  if (a5 !== 14) return { ok: false, message: `El quinto término es a₁ + 4d = ${es(a5)}, no 14.` };
  return { ok: false, message: `a₅ ya es 14, pero S₅ = 5 · (a₁ + a₅) / 2 = ${es(s5)}, no 40.` };
}

/** n1b-33 · Progresión geométrica con a₂ = 6 y a₅ = 48: a₁ = 3 y r = 2. */
export const RATIOS = [0.5, 1, 2, 3, -2] as const;
export const geo = (a1: number, r: number, n: number) => a1 * r ** (n - 1);
export function checkGeometrica(a1: number, r: number): Check {
  const a2 = geo(a1, r, 2);
  const a5 = geo(a1, r, 5);
  if (a2 === 6 && a5 === 48) return { ok: true, message: "Conseguido: 3, 6, 12, 24, 48. De a₂ a a₅ se multiplica por r³ = 8, así que r = 2." };
  return { ok: false, message: `Con a₁ = ${es(a1)} y r = ${es(r)}: a₂ = ${es(a2)} y a₅ = ${es(a5)}. Tienen que ser 6 y 48.` };
}

/** n1b-34 · aₙ = rⁿ oscilante y convergente: −1 < r < 0. `r` en cuartos. */
export function checkOscilaConverge(r: number): Check {
  if (r > -1 && r < 0) return { ok: true, message: `Conseguido: con r = ${es(r)} los términos cambian de signo y se acercan a 0. Oscila y converge.` };
  if (r <= -1) return { ok: false, message: `Con r = ${es(r)} oscila, pero no se acerca a nada: |rⁿ| no se hace pequeño.` };
  if (r === 0) return { ok: false, message: "Con r = 0 todos los términos son 0: es constante." };
  return { ok: false, message: `Con r = ${es(r)} todos los términos son positivos: no oscila.` };
}

/** n1b-35 · 6 + 2 + 2/3 + … = 6 / (1 − 1/3) = 9. */
export const A35 = 6;
export const R35 = 1 / 3;
export const partial35 = (n: number) => (A35 * (1 - R35 ** n)) / (1 - R35);
export function checkSumaInfinita(s: number): Check {
  if (s === 9) return { ok: true, message: "Conseguido: S = a₁ / (1 − r) = 6 / (2/3) = 9. Las sumas parciales se acercan a 9 sin pasarlo." };
  if (s < 9) return { ok: false, message: `Las sumas parciales ya pasan de ${es(s)}: el límite está más a la derecha.` };
  return { ok: false, message: `Las sumas parciales nunca llegan a ${es(s)}: se quedan antes.` };
}

/* ── Lecciones 6 a 10 (n1b-36 a n1b-40) ── */

/** n1b-36 · 1000 € a interés compuesto r % durante 3 años llegan a 1331 €: r = 10. */
export const capital = (c0: number, r: number, n: number) => c0 * (1 + r / 100) ** n;
export function checkInteres(r: number): Check {
  const c3 = capital(1000, r, 3);
  if (r === 10) return { ok: true, message: "Conseguido: 1000 · 1,1³ = 1331 €. Cada año el capital se multiplica por 1,1: es una progresión geométrica." };
  return { ok: false, message: `Con un ${es(r)} % se llega a 1000 · ${es(1 + r / 100)}³ ≈ ${es(c3)} €, no a 1331 €.` };
}

/** n1b-37 · aₙ = 2 + 1/n y ε = 0,1: todos los términos desde n₀ = 11 están en la banda. */
export const a37 = (n: number) => 2 + 1 / n;
export function checkN0(n0: number): Check {
  if (n0 === 11) return { ok: true, message: "Conseguido: |aₙ − 2| = 1/n < 0,1 cuando n > 10. Desde n₀ = 11, todos los términos están en la banda." };
  if (n0 < 11) return { ok: false, message: `a${n0} = ${es(a37(n0), 3)} se sale de la banda: está a ${es(1 / n0, 3)} de 2, más que 0,1.` };
  return { ok: false, message: `Desde n₀ = ${n0} todos están dentro, pero ya lo estaban antes: busca el primer n₀ que sirve.` };
}

/** n1b-38 · (3n² + n)/(b·n² + 4) tiende a 3/b: límite 1,5 con b = 2. */
export const a38 = (b: number, n: number) => (3 * n * n + n) / (b * n * n + 4);
export function checkLimiteB(b: number): Check {
  if (b === 2) return { ok: true, message: "Conseguido: mismo grado arriba y abajo, así que el límite es el cociente de los coeficientes principales: 3/2 = 1,5." };
  return { ok: false, message: `Con b = ${es(b)} los puntos se acercan a 3/${es(b)} ≈ ${es(3 / b, 3)}, no a 1,5.` };
}

/** n1b-39 · (1 + 1/n)ⁿ redondeado a centésimas da 2,72 desde n = 500 en la escala de la regla. */
export const N_SCALE = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000] as const;
export const eSeq = (n: number) => (1 + 1 / n) ** n;
export function checkE(n: number): Check {
  const v = eSeq(n);
  if (Math.round(v * 100) / 100 === 2.72) return { ok: true, message: `Conseguido: (1 + 1/${n})^${n} ≈ ${es(v, 4)}, que redondeado a centésimas es 2,72. El límite es e ≈ 2,71828.` };
  return { ok: false, message: `Con n = ${n}, (1 + 1/n)ⁿ ≈ ${es(v, 4)}: redondeado da ${es(Math.round(v * 100) / 100)}. Hace falta n más grande.` };
}

/** n1b-40 · El simétrico de (1, e) respecto a y = x es (e, 1), en la gráfica de ln x. */
export function checkLn(x: number, y: number): Check {
  const ok = Math.abs(x - Math.E) < 0.06 && Math.abs(y - 1) < 0.06;
  if (ok) return { ok: true, message: "Conseguido: (e, 1) está en y = ln x, porque ln e = 1. eˣ y ln x son inversas: sus gráficas son simétricas respecto a y = x." };
  const onLn = Math.abs(Math.log(Math.max(x, 1e-6)) - y) < 0.06;
  if (onLn) return { ok: false, message: `(${es(x, 1)}; ${es(y, 1)}) está en ln x, pero no es el simétrico de (1, e). Intercambia las coordenadas.` };
  return { ok: false, message: `(${es(x, 1)}; ${es(y, 1)}) no está en la gráfica de ln x. El simétrico de (a, b) respecto a y = x es (b, a).` };
}
