/**
 * Cálculos del Tema 2 (Previsión de la demanda) de Planificación y Control de la Producción: medias, alisado
 * exponencial, medidas del error, señal de seguimiento, U de Theil, regresión por mínimos cuadrados y Box-Cox.
 * Los índices van desde 0; el periodo t del libro es el índice t − 1.
 */

const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);

/** Previsión ingenua: lo que se vendió el periodo anterior. Devuelve una previsión para los periodos 2..n + 1. */
export const naive = (y: readonly number[]) => [...y];

/** Media móvil de `n` periodos: previsión de los periodos n + 1..len + 1 (el último es el siguiente al de los datos). */
export function movingAverage(y: readonly number[], n: number): number[] {
  const out: number[] = [];
  for (let t = n; t <= y.length; t++) out.push(sum(y.slice(t - n, t)) / n);
  return out;
}

/**
 * Alisado exponencial: Ŷ(t+1) = Ŷ(t) + α·(Y(t) − Ŷ(t)). Devuelve las previsiones de los periodos 1..n + 1,
 * empezando por `first` (la del periodo 1).
 */
export function expSmoothing(y: readonly number[], alpha: number, first: number): number[] {
  const f = [first];
  for (const v of y) f.push(f.at(-1)! + alpha * (v - f.at(-1)!));
  return f;
}

/** Errores Y − Ŷ de los periodos que tienen dato y previsión (se cortan a la longitud de `y`). */
export const errors = (y: readonly number[], f: readonly number[]) => y.map((v, t) => v - f[t]!);

/** Desviación media absoluta (DMA, en inglés MAD). */
export const mad = (e: readonly number[]) => sum(e.map(Math.abs)) / e.length;
/** Error cuadrático medio (ECM, en inglés MSE). */
export const mse = (e: readonly number[]) => sum(e.map((v) => v * v)) / e.length;
/** Error porcentual absoluto medio (MAPE), en tanto por uno. */
export const mape = (y: readonly number[], e: readonly number[]) => sum(e.map((v, t) => Math.abs(v / y[t]!))) / e.length;
/** Sesgo: media de los errores con su signo. */
export const bias = (e: readonly number[]) => sum(e) / e.length;

/** DMA hasta cada periodo: media de |e| de los periodos 1..t. */
export const runningMad = (e: readonly number[]) => e.map((_, t) => mad(e.slice(0, t + 1)));

/** Señal de seguimiento de cada periodo: suma de errores hasta t entre la DMA hasta t. */
export function trackingSignal(e: readonly number[]): number[] {
  const m = runningMad(e);
  let acc = 0;
  return e.map((v, t) => {
    acc += v;
    return acc / m[t]!;
  });
}

/** Primer periodo (índice) en que |ST| pasa del límite; −1 si ninguno. */
export const firstOut = (st: readonly number[], limit: number) => st.findIndex((v) => Math.abs(v) > limit);

/**
 * U de Theil: raíz del ECM del modelo entre el ECM de la previsión ingenua (Y(t) para el periodo t + 1), que se
 * calcula con los n − 1 cambios de la serie.
 */
export function theilU(y: readonly number[], f: readonly number[]): { mse: number; naive: number; u: number } {
  const m = mse(errors(y, f));
  const d = y.slice(1).map((v, t) => (v - y[t]!) ** 2);
  const n = sum(d) / d.length;
  return { mse: m, naive: n, u: Math.sqrt(m / n) };
}

/** Resuelve A·x = b por eliminación de Gauss con pivote parcial (sistemas pequeños). */
function solve(a: number[][], b: number[]): number[] {
  const n = b.length;
  const m = a.map((row, i) => [...row, b[i]!]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(m[r]![c]!) > Math.abs(m[p]![c]!)) p = r;
    [m[c], m[p]] = [m[p]!, m[c]!];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const k = m[r]![c]! / m[c]![c]!;
      for (let j = c; j <= n; j++) m[r]![j]! -= k * m[c]![j]!;
    }
  }
  return m.map((row, i) => row[n]! / row[i]!);
}

/** Mínimos cuadrados con término independiente: cada fila de `x` son los regresores de una observación. */
export function ols(x: readonly (readonly number[])[], y: readonly number[]): number[] {
  const rows = x.map((r) => [1, ...r]);
  const k = rows[0]!.length;
  const xtx = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => sum(rows.map((r) => r[i]! * r[j]!))));
  const xty = Array.from({ length: k }, (_, i) => sum(rows.map((r, n) => r[i]! * y[n]!)));
  return solve(xtx, xty);
}

/** Recta de tendencia Y = b0 + b1·t con t = 1..n. */
export const trendLine = (y: readonly number[]) => ols(y.map((_, t) => [t + 1]), y) as [number, number];

/** Suma de cuadrados de los residuos de la recta b0 + b1·t. */
export const sse = (y: readonly number[], b0: number, b1: number) => sum(y.map((v, t) => (v - b0 - b1 * (t + 1)) ** 2));

/** Variables de temporada de un trimestre (1..4): T1, T2, T3; el cuarto trimestre es la referencia (todo 0). */
export const quarterDummies = (q: number) => [q === 1 ? 1 : 0, q === 2 ? 1 : 0, q === 3 ? 1 : 0];

/** Regresión trimestral y = b0 + b1·T1 + b2·T2 + b3·T3 + b4·t, con t = 1..n y el primer dato en el trimestre 1. */
export const seasonalRegression = (y: readonly number[]) => ols(y.map((_, t) => [...quarterDummies((t % 4) + 1), t + 1]), y);

/** Valor del modelo trimestral en el periodo t (desde 1). */
export const seasonalFit = (b: readonly number[], t: number) => {
  const [t1, t2, t3] = quarterDummies(((t - 1) % 4) + 1);
  return b[0]! + b[1]! * t1! + b[2]! * t2! + b[3]! * t3! + b[4]! * t;
};

/** Transformación de Box-Cox como se usa en el tema: y^λ, o ln y si λ = 0. */
export const boxCox = (y: number, lambda: number) => (lambda === 0 ? Math.log(y) : y ** lambda);
/** Deshace la transformación. */
export const unBoxCox = (v: number, lambda: number) => (lambda === 0 ? Math.exp(v) : v ** (1 / lambda));

/**
 * Alisado con tendencia (Holt): nivel X̂(n) = α·Y(n) + (1 − α)·(X̂(n−1) + T(n−1)) y tendencia
 * T(n) = β·(X̂(n) − X̂(n−1)) + (1 − β)·T(n−1). La previsión del periodo n + 1 es X̂(n) + T(n).
 * Devuelve las previsiones de los periodos 1..len + 1 (la del periodo 1 es X̂(0) + T(0)), el nivel y la tendencia.
 */
export function holt(y: readonly number[], alpha: number, beta: number, x0: number, t0: number): { f: number[]; level: number[]; trend: number[] } {
  let x = x0;
  let tr = t0;
  const f = [x0 + t0];
  const level: number[] = [];
  const trend: number[] = [];
  for (const v of y) {
    const nx = alpha * v + (1 - alpha) * (x + tr);
    tr = beta * (nx - x) + (1 - beta) * tr;
    x = nx;
    level.push(x);
    trend.push(tr);
    f.push(x + tr);
  }
  return { f, level, trend };
}

/**
 * Alisado con tendencia y estacionalidad multiplicativa (Winters), de periodo `p`:
 * X̂(n) = α·Y(n)/S(n−p) + (1 − α)·(X̂(n−1) + T(n−1)); T(n) como en Holt; S(n) = γ·Y(n)/X̂(n) + (1 − γ)·S(n−p).
 * La previsión del periodo n + 1 es (X̂(n) + T(n))·S(n+1−p). `s0` son los p índices de partida.
 * Devuelve las previsiones de los periodos 1..len + p (las p últimas, hacia delante) y los índices.
 */
export function winters(
  y: readonly number[],
  p: number,
  alpha: number,
  beta: number,
  gamma: number,
  x0: number,
  t0: number,
  s0: readonly number[],
): { f: number[]; season: number[] } {
  let x = x0;
  let tr = t0;
  const season = [...s0];
  const f: number[] = [];
  y.forEach((v, n) => {
    const s = season[n]!;
    f.push((x + tr) * s);
    const nx = alpha * (v / s) + (1 - alpha) * (x + tr);
    tr = beta * (nx - x) + (1 - beta) * tr;
    x = nx;
    season.push(gamma * (v / x) + (1 - gamma) * s);
  });
  for (let k = 1; k <= p; k++) f.push((x + k * tr) * season[y.length + k - 1]!);
  return { f, season };
}

/** Índices de temporada de partida: media, en cada temporada, del dato entre la recta de tendencia. */
export function seasonIndices(y: readonly number[], p: number, b0: number, b1: number): number[] {
  return Array.from({ length: p }, (_, k) => {
    const r = y.map((v, t) => v / (b0 + b1 * (t + 1))).filter((_, t) => t % p === k);
    return sum(r) / r.length;
  });
}

/** Error típico de una previsión con `params` parámetros ajustados: √(Σe² / (n − params)). */
export const standardError = (e: readonly number[], params: number) => Math.sqrt(sum(e.map((v) => v * v)) / (e.length - params));

/** Estadístico de Durbin-Watson: Σ(e(t) − e(t−1))² / Σe(t)². Cerca de 2 si los residuos no están autocorrelados. */
export const durbinWatson = (e: readonly number[]) => sum(e.slice(1).map((v, t) => (v - e[t]!) ** 2)) / sum(e.map((v) => v * v));
