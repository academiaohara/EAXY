/**
 * 2.º Bachillerato · 12 Distribuciones de probabilidad (n2b-124 en adelante).
 * Correcciones sin React.
 */

import { es } from "../bach1/algebra";
import { Phi, binom } from "../bach1/dist1b";

export { es, binom };
export type Check = { ok: boolean; message: string };
/** Número con coma decimal y como mucho 4 decimales. */
export const dec = (v: number) => es(Math.round(v * 10000) / 10000);
export const pmf = (n: number, p: number, k: number) => binom(n, k) * p ** k * (1 - p) ** (n - k);

/** n2b-124 · X = caras en 3 monedas: 1/8, 3/8, 3/8, 1/8. */
export const D124 = [1, 3, 3, 1];
export function checkCaras(v: number[]): Check {
  if (v.every((x, i) => x === D124[i])) return { ok: true, message: "Conseguido: P(0) = 1/8, P(1) = 3/8, P(2) = 3/8, P(3) = 1/8. Suman 8/8 = 1." };
  const s = v.reduce((a, b) => a + b, 0);
  if (s !== 8) return { ok: false, message: `Las barras suman ${es(s)}/8: una distribución tiene que sumar 1.` };
  return { ok: false, message: "Suman 1, pero no son las de 3 monedas: cuenta cuántas de las 8 secuencias dan cada número de caras." };
}

/** n2b-125 · 3 monedas, 2 € por cara: E(premio) = 3 €. Juego justo si cuesta 3 € (índice 6, pasos de 0,5 €). */
export function checkJusto(i: number): Check {
  const c = i / 2;
  if (i === 6) return { ok: true, message: "Conseguido: E(premio) = 2 · E(caras) = 2 · 1,5 = 3 €. Con precio 3 €, la ganancia media es 0: juego justo." };
  return { ok: false, message: `Con precio ${es(c)} €, la ganancia media es 3 − ${es(c)} = ${es(3 - c)} €${3 - c > 0 ? ": gana el jugador" : ": gana la banca"}.` };
}

/** n2b-126 · Ajustar B(n, p) a la forma de B(6; 0,3). */
export function checkForma(n: number, p10: number): Check {
  if (n === 6 && p10 === 3) return { ok: true, message: "Conseguido: B(6; 0,3). P(X = 2) = C(6, 2) · 0,3² · 0,7⁴ ≈ 0,3241." };
  if (n !== 6) return { ok: false, message: `Con n = ${es(n)} hay ${es(n + 1)} barras; la distribución dibujada tiene 7.` };
  return { ok: false, message: `n = 6 está bien, pero con p = ${dec(p10 / 10)} la forma no coincide: mira dónde está la barra más alta.` };
}

/** n2b-127 · B(n, p) con μ = 5 y σ² = 4,5: n = 50, p = 0,1. */
export function checkParametros(n: number, p10: number): Check {
  const p = p10 / 10;
  if (n === 50 && p10 === 1) return { ok: true, message: "Conseguido: μ = 50 · 0,1 = 5 y σ² = 50 · 0,1 · 0,9 = 4,5." };
  return { ok: false, message: `μ = ${es(n)} · ${dec(p)} = ${dec(n * p)} y σ² = ${dec(n * p * (1 - p))}. Tienen que salir 5 y 4,5.` };
}

/** n2b-128 · Chebychev con μ = 50, σ = 5: cota 1 − 1/k² ≥ 8/9 desde k = 3. */
export function checkChebychev(k: number): Check {
  if (k === 3) return { ok: true, message: "Conseguido: P(35 < X < 65) ≥ 1 − 1/9 = 8/9 ≈ 0,8889." };
  if (k > 3) return { ok: false, message: `Con k = ${es(k)} la cota, ${dec(1 - 1 / (k * k))}, también supera 8/9, pero el intervalo no es el más estrecho.` };
  return { ok: false, message: `Con k = ${es(k)}, la cota es 1 − 1/${es(k * k)} = ${dec(1 - 1 / (k * k))} < 8/9.` };
}

/** n2b-129 · f(x) = x/50 en [0, 10]: P(X ≤ a) = a²/100 = 0,25 si a = 5. */
export function checkDensidadCola(a: number): Check {
  if (a === 5) return { ok: true, message: "Conseguido: P(X ≤ 5) = área del triángulo = 5 · (5/50) / 2 = 0,25." };
  return { ok: false, message: `P(X ≤ ${es(a)}) = ${es(a)}²/100 = ${dec((a * a) / 100)}, no 0,25.` };
}


/** n2b-130 · N(100, 15): el 95 % central está en [70, 130] (μ ± 2σ). */
export function checkNoventaCinco(lo: number, hi: number): Check {
  if (lo === 70 && hi === 130) return { ok: true, message: "Conseguido: [70, 130] = μ ± 2σ. Ahí está el 95 % (95,45 %) de las puntuaciones." };
  if (lo === 85 && hi === 115) return { ok: false, message: "Eso es μ ± σ: solo recoge el 68 %." };
  return { ok: false, message: `[${es(lo)}, ${es(hi)}] va de μ ${lo < 100 ? "−" : "+"} ${dec(Math.abs(lo - 100) / 15)}σ a μ ${hi < 100 ? "−" : "+"} ${dec(Math.abs(hi - 100) / 15)}σ. El 95 % central es μ ± 2σ.` };
}

/** n2b-131 · X ~ N(5,7; 1,1): P(X > x) = 0,0228 si z = 2, x = 7,9. Índice: x = 2,4 + 0,55 · i. */
export const x131 = (i: number) => Math.round((2.4 + 0.55 * i) * 100) / 100;
export function checkTipificar(i: number): Check {
  const x = x131(i);
  const z = (x - 5.7) / 1.1;
  if (i === 10) return { ok: true, message: "Conseguido: z = (7,9 − 5,7)/1,1 = 2 y P(Z > 2) = 1 − 0,9772 = 0,0228." };
  return { ok: false, message: `x = ${dec(x)} da z = ${dec(z)}, y P(Z > ${dec(z)}) ≈ ${dec(1 - Phi(z))}, no 0,0228.` };
}

/** n2b-132 · N(170, 8): de 1000, unos 106 miden más de 180 (z = 1,25). */
export function checkUmbral(x: number): Check {
  const z = (x - 170) / 8;
  const n = Math.round(1000 * (1 - Phi(z)));
  if (x === 180) return { ok: true, message: "Conseguido: z = (180 − 170)/8 = 1,25. P(X > 180) = 1 − 0,8944 = 0,1056: unas 106 personas de 1000." };
  return { ok: false, message: `Por encima de ${es(x)} cm (z = ${dec(z)}) quedan unas ${es(n)} personas de 1000, no 106.` };
}

/** n2b-133 · B(100; 0,5) ≈ N(50, 5). P(X ≥ 60) con corrección de continuidad: se corta en 59,5. Índice: c = 55 + 0,5 · i. */
export function checkCorreccion(i: number): Check {
  const c = 55 + 0.5 * i;
  if (i === 9) return { ok: true, message: "Conseguido: P(X ≥ 60) ≈ P(Y ≥ 59,5) = P(Z ≥ 1,9) = 0,0287. Cada barra ocupa de k − 0,5 a k + 0,5." };
  if (i === 10) return { ok: false, message: "Cortando en 60 se pierde la mitad izquierda de la barra del 60: falta la corrección de continuidad." };
  return { ok: false, message: `Cortando en ${dec(c)} ${c < 59.5 ? "entran barras de menos de 60" : "se pierden barras de 60 o más"}.` };
}

/** n2b-134 · p̂ = 0,5 al 95 %: E = 1,96 · √(0,25/n) ≤ 0,05 desde n = 385. En la escala de 50 en 50, el menor es 400. */
export const errP = (n: number) => 1.96 * Math.sqrt(0.25 / n);
export function checkTamano(n: number): Check {
  const e = errP(n);
  if (n === 400) return { ok: true, message: `Conseguido: E = 1,96 · √(0,25/400) = 0,049 ≤ 0,05. Con 350 todavía es ${dec(errP(350))}.` };
  if (e <= 0.05) return { ok: false, message: `Con n = ${es(n)}, E ≈ ${dec(e)} ya basta, pero hay muestras más pequeñas que también sirven.` };
  return { ok: false, message: `Con n = ${es(n)}, E ≈ ${dec(e)} > 0,05.` };
}

/** n2b-135 · x̄ = 100, σ = 15: el intervalo 100 ± 2,94 sale con 95 % (z = 1,96) y n = 100. */
export const LEVELS = [
  { name: "80 %", z: 1.28 },
  { name: "90 %", z: 1.645 },
  { name: "95 %", z: 1.96 },
  { name: "99 %", z: 2.575 },
];
export function checkIntervaloMedia(level: number, n: number): Check {
  const e = (LEVELS[level]!.z * 15) / Math.sqrt(n);
  if (level === 2 && n === 100) return { ok: true, message: "Conseguido: E = 1,96 · 15/√100 = 2,94. Intervalo (97,06; 102,94) al 95 %." };
  return { ok: false, message: `Con ${LEVELS[level]!.name} y n = ${es(n)}, E = ${dec(LEVELS[level]!.z)} · 15/√${es(n)} ≈ ${dec(e)}, no 2,94.` };
}
