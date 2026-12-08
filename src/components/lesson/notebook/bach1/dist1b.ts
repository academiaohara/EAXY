/**
 * CCSS I · 09 Combinatoria (7 a 9) y 10 Distribuciones (n1b-129 en adelante).
 * Sin gemela en 1.º Bachillerato de Ciencias. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

export const binom = (m: number, n: number): number => {
  if (n < 0 || n > m) return 0;
  let r = 1;
  for (let i = 1; i <= n; i++) r = (r * (m - n + i)) / i;
  return Math.round(r);
};
const firstWrong = (got: number[], want: number[]) => want.findIndex((v, i) => got[i] !== v);

/** n1b-129 · Fila 6 del triángulo de Pascal: 1, 6, 15, 20, 15, 6, 1. */
export const ROW6 = [0, 1, 2, 3, 4, 5, 6].map((k) => binom(6, k));
export function checkPascal(row: number[]): Check {
  const i = firstWrong(row, ROW6);
  if (i < 0) return { ok: true, message: "Conseguido: cada número es la suma de los dos de encima. La fila suma 2⁶ = 64 y es simétrica: C(6, k) = C(6, 6 − k)." };
  if (i === 0 || i === 6) return { ok: false, message: "Los extremos de cada fila valen 1: C(6, 0) = C(6, 6) = 1." };
  return { ok: false, message: `C(6, ${i}) = C(5, ${i - 1}) + C(5, ${i}) = ${binom(5, i - 1)} + ${binom(5, i)}, no ${es(row[i] ?? 0)}.` };
}

/** n1b-130 · (x + 2)³ = x³ + 6x² + 12x + 8. */
export const COEF130 = [0, 1, 2, 3].map((k) => binom(3, k) * 2 ** k);
export function checkBinomio(c: number[]): Check {
  const i = firstWrong(c, COEF130);
  if (i < 0) return { ok: true, message: "Conseguido: (x + 2)³ = x³ + 6x² + 12x + 8. Cada término es C(3, k) · x³⁻ᵏ · 2ᵏ." };
  return { ok: false, message: `El término con x${["³", "²", "", "⁰"][i]} es C(3, ${i}) · 2${["⁰", "", "²", "³"][i]} = ${binom(3, i)} · ${2 ** i} = ${COEF130[i]}, no ${es(c[i] ?? 0)}.` };
}

/** n1b-131 · Urna de 10 (4 rojas), se sacan 3 a la vez. Casos favorables a k rojas, sobre 120: 20, 60, 36, 4. */
export const HYPER = [0, 1, 2, 3].map((k) => binom(4, k) * binom(6, 3 - k));
export function checkUrnaCombinatoria(c: number[]): Check {
  const i = firstWrong(c, HYPER);
  if (i < 0) return { ok: true, message: "Conseguido: 20 + 60 + 36 + 4 = 120 = C(10, 3). P(3 rojas) = 4/120 = 1/30." };
  return { ok: false, message: `Para ${i} roja${i === 1 ? "" : "s"}: C(4, ${i}) · C(6, ${3 - i}) = ${binom(4, i)} · ${binom(6, 3 - i)} = ${HYPER[i]}, no ${es(c[i] ?? 0)}.` };
}

/** n1b-132 · Caras en tres monedas: F(x) en octavos vale 1, 4, 7, 8 en [0, 1), [1, 2), [2, 3), [3, ∞). */
export const F132 = [1, 4, 7, 8];
export function checkDistribucion(f: number[]): Check {
  const i = firstWrong(f, F132);
  if (i < 0) return { ok: true, message: "Conseguido: F(0) = 1/8, F(1) = 4/8, F(2) = 7/8 y F(3) = 1. Cada escalón sube p(x): 1/8, 3/8, 3/8, 1/8." };
  return { ok: false, message: `F(${i}) = P(X ≤ ${i}) suma p(0) + … + p(${i}) = ${F132[i]}/8, no ${es(f[i] ?? 0)}/8.` };
}

/** n1b-133 · X = 0…4 con p = 0,2; 0,1; 0,1; 0,2; 0,4: μ = 2,5 (en medios: 5). */
export const P133 = [0.2, 0.1, 0.1, 0.2, 0.4];
export function checkEsperanza(half: number): Check {
  const mu = P133.reduce((a, p, x) => a + p * x, 0);
  if (half === 5) return { ok: true, message: `Conseguido: μ = 0 · 0,2 + 1 · 0,1 + 2 · 0,1 + 3 · 0,2 + 4 · 0,4 = ${es(mu)}. Es el punto de equilibrio de las barras.` };
  return { ok: false, message: `μ = Σ x · p(x), no ${es(half / 2)}. La barra alta de x = 4 tira del equilibrio hacia la derecha.` };
}

/** n1b-134 · B(3, 1/3): P(X = k) en 27avos: 8, 12, 6, 1. */
export const B134 = [0, 1, 2, 3].map((k) => binom(3, k) * 2 ** (3 - k));
export function checkBinomial(c: number[]): Check {
  const i = firstWrong(c, B134);
  if (i < 0) return { ok: true, message: "Conseguido: P(X = k) = C(3, k) (1/3)ᵏ (2/3)³⁻ᵏ: 8/27, 12/27, 6/27 y 1/27. Suman 1." };
  return { ok: false, message: `P(X = ${i}) = C(3, ${i}) · 1${["⁰", "", "²", "³"][i]} · 2${["³", "²", "", "⁰"][i]} / 27 = ${B134[i]}/27, no ${es(c[i] ?? 0)}/27.` };
}

/** n1b-135 · B(10, p) con σ² = 2,1: p = 0,3 o p = 0,7 (en décimas: 3 o 7). */
export function checkSigma(p10: number): Check {
  const v = 10 * (p10 / 10) * (1 - p10 / 10);
  if (p10 === 3 || p10 === 7) return { ok: true, message: `Conseguido: σ² = 10 · ${es(p10 / 10)} · ${es(1 - p10 / 10)} = 2,1. Con p = 0,3 y p = 0,7 sale lo mismo: σ² depende de p · q, que es simétrico.` };
  return { ok: false, message: `Con p = ${es(p10 / 10)}, σ² = 10 · ${es(p10 / 10)} · ${es(1 - p10 / 10)} = ${es(v)}. Tiene que salir 2,1.` };
}

/** Función de distribución de la N(0, 1) (aproximación de Abramowitz y Stegun, error < 1,5 · 10⁻⁷). */
export const Phi = (z: number) => {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2));
  const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return 0.5 * (1 + (z >= 0 ? e : -e));
};

/** n1b-136 · Densidad uniforme en [0, 4]: altura h = 0,25 (en vigésimos: 5). */
export function checkDensidad(h20: number): Check {
  const area = 4 * (h20 / 20);
  if (h20 === 5) return { ok: true, message: "Conseguido: el área total es 4 · 0,25 = 1. Con esa altura, P(1 ≤ X ≤ 3) = 2 · 0,25 = 0,5." };
  return { ok: false, message: `El área bajo la densidad es 4 · ${es(h20 / 20)} = ${es(area)}. Tiene que valer 1.` };
}

/** n1b-137 · Campana objetivo N(1; 1,5): μ = 1 y σ = 1,5 (en medios: 3). */
export function checkCampana(mu: number, s2: number): Check {
  if (mu === 1 && s2 === 3) return { ok: true, message: "Conseguido: N(1; 1,5). El máximo está en μ = 1 y los puntos de inflexión en μ ± σ = −0,5 y 2,5." };
  if (mu !== 1) return { ok: false, message: `El eje de simetría de la campana gris está en x = 1, no en ${es(mu)}.` };
  return { ok: false, message: `Con σ = ${es(s2 / 2)} la campana es ${s2 < 3 ? "más estrecha y alta" : "más ancha y baja"}. Los puntos de inflexión están en μ ± σ.` };
}

/** n1b-138 · P(Z > z) = 0,1587 → z = 1 (en décimas: 10). */
export function checkCola(z10: number): Check {
  const p = 1 - Phi(z10 / 10);
  if (z10 === 10) return { ok: true, message: "Conseguido: Φ(1) = 0,8413, así que P(Z > 1) = 1 − 0,8413 = 0,1587." };
  return { ok: false, message: `Con z = ${es(z10 / 10)}, P(Z > z) = 1 − Φ(${es(z10 / 10)}) ≈ ${es(p, 4)}, no 0,1587.` };
}

/** n1b-139 · N(100, 10): la nota que deja por encima el 15,87 % es 110 (z = 1). */
export function checkTipifica(x: number): Check {
  const z = (x - 100) / 10;
  if (x === 110) return { ok: true, message: "Conseguido: P(X > x) = 0,1587 = P(Z > 1), así que (x − 100)/10 = 1 y x = 110." };
  return { ok: false, message: `Con x = ${es(x)}, z = (${es(x)} − 100)/10 = ${es(z)} y P(X > x) ≈ ${es((1 - Phi(z)) * 100, 2)} %, no 15,87 %.` };
}

/** n1b-140 · B(36; 0,5) ≈ N(18, 3): μ = 18 y σ = 3 (en medios: 6). */
export function checkAproxima(mu: number, s2: number): Check {
  if (mu === 18 && s2 === 6) return { ok: true, message: "Conseguido: μ = np = 18 y σ = √(npq) = √9 = 3. Como npq = 9, la aproximación es aceptable." };
  if (mu !== 18) return { ok: false, message: `La media de la binomial es np = 36 · 0,5, no ${es(mu)}.` };
  return { ok: false, message: `σ = √(36 · 0,5 · 0,5) = √9, no ${es(s2 / 2)}.` };
}

/** n1b-141 · Valor crítico del 95 %: z = 1,96 (en centésimas pares: 98 · 0,02). */
export function checkCritico(k: number): Check {
  const z = k * 0.02;
  const c = 2 * Phi(z) - 1;
  if (k === 98) return { ok: true, message: "Conseguido: P(−1,96 < Z < 1,96) = 0,95 y queda un 2,5 % en cada cola. Es el valor crítico del 95 %." };
  return { ok: false, message: `Entre −${es(z)} y ${es(z)} queda un ${es(c * 100, 2)} %. Para el 95 %, Φ(z) = 0,975.` };
}

/** n1b-142 · Muestreo sistemático de 10 de una lista de 40: salto k = 4. */
export function checkSistematico(k: number, start: number): Check {
  const n = Math.floor((40 - start) / k) + 1;
  if (k === 4 && start <= 4) return { ok: true, message: `Conseguido: con k = 40/10 = 4 y arranque ${start}, salen 10 individuos repartidos por toda la lista.` };
  if (start > k) return { ok: false, message: "El arranque se sortea entre los primeros k de la lista, para que todos puedan salir." };
  return { ok: false, message: `Con salto ${k} salen ${n} individuos. Para 10 de 40, k = 40/10.` };
}
