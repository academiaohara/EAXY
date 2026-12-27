import { boxCox, durbinWatson, errors, expSmoothing, holt, mad, mape, mse, bias, movingAverage, ols, runningMad, seasonIndices, seasonalRegression, seasonalFit, sse, standardError, theilU, trackingSignal, trendLine, winters } from "./prevision";
import { fmt } from "./capchart";

/** Datos de las lecciones del Tema 2 (Previsión de la demanda). Los números se calculan con `prevision.ts`. */

type Check = { ok: boolean; message: string };

/** Lecciones 1, 4 y 5: ventas trimestrales con tendencia y estacionalidad (tres años, empezando en el trimestre 1). */
export const Q_SALES = [111, 97, 94, 107, 117, 107, 101, 117, 126, 113, 111, 124] as const;
export const Q_MODEL = seasonalRegression(Q_SALES);
export const Q_FIT = Q_SALES.map((_, t) => seasonalFit(Q_MODEL, t + 1));
export const Q_NEXT = [13, 14, 15, 16].map((t) => seasonalFit(Q_MODEL, t));
export const Q_TREND = trendLine(Q_SALES);

/** Lección 2: demanda semanal que cambia de nivel en la semana 6. */
export const L2_SALES = [44, 40, 45, 42, 40, 53, 56, 50, 50, 56, 50, 53] as const;
export const L2_FIRST = 40;
export const L2_MA3 = movingAverage(L2_SALES, 3);
export const smooth = (alpha: number) => expSmoothing(L2_SALES, alpha, L2_FIRST);
export const madOf = (alpha: number) => mad(errors(L2_SALES, smooth(alpha)));

/** Reto de la lección 2: el α (en décimas, de 1 a 9) con la menor DMA. */
export const CH_ALPHA = { min: 1, max: 9 } as const;
export const BEST_ALPHA = Array.from({ length: 9 }, (_, k) => k + 1).reduce((b, a) => (madOf(a / 10) < madOf(b / 10) ? a : b), 1);
export function checkAlpha(a: number): Check {
  const m = fmt(madOf(a / 10), 2);
  if (a === BEST_ALPHA) return { ok: true, message: `Con α = 0,${a} la DMA es ${m}: ningún otro α se equivoca menos de media con esta serie.` };
  const lower = madOf((a - 1) / 10) < madOf(a / 10) && a > 1;
  return { ok: false, message: `Con α = 0,${a} la DMA es ${m}. ${lower ? "Prueba con un α más pequeño." : "Prueba con un α más grande."}` };
}

/** Lección 3: una serie que empieza a subir y un alisado con α = 0,2 que se queda atrás. */
export const L3_SALES = [52, 48, 51, 49, 53, 50, 56, 59, 61, 64] as const;
export const L3_ALPHA = 0.2;
export const L3_LIMIT = 4;
export const L3_FORECAST = expSmoothing(L3_SALES, L3_ALPHA, 51);
export const L3_ERR = errors(L3_SALES, L3_FORECAST);
export const L3_MEASURES = { mad: mad(L3_ERR), mse: mse(L3_ERR), mape: mape(L3_SALES, L3_ERR), bias: bias(L3_ERR) };
export const L3_RMAD = runningMad(L3_ERR);
export const L3_ST = trackingSignal(L3_ERR);
export const L3_THEIL = theilU(L3_SALES, L3_FORECAST);

/** Lección 5: la recta del reto. Datos 40 + 5·t con residuos que suman 0 y no tienen pendiente. */
export const LINE_DATA = [42, 48, 58, 62, 68, 71, 74, 77] as const;
export const LINE_FIT = trendLine(LINE_DATA);
export const CH_LINE = { b0: { min: 30, max: 50, step: 2 }, b1: { min: 3, max: 7, step: 0.5 }, start: { b0: 34, b1: 6.5 } } as const;
export const lineSse = (b0: number, b1: number) => sse(LINE_DATA, b0, b1);
export function checkLine(b0: number, b1: number): Check {
  const s = fmt(lineSse(b0, b1), 2);
  if (Math.abs(b0 - LINE_FIT[0]) < 1e-6 && Math.abs(b1 - LINE_FIT[1]) < 1e-6)
    return { ok: true, message: `Suma de cuadrados ${s}: cualquier cambio de la ordenada o de la pendiente la hace crecer.` };
  return { ok: false, message: `La suma de cuadrados es ${s}; aún se puede bajar moviendo la ordenada o la pendiente.` };
}

/** Lección 7: ventas que crecen un 10 % por trimestre con estacionalidad multiplicativa. */
export const MULT_SALES = [29, 19, 19, 35, 42, 28, 27, 51, 61, 41, 40, 75] as const;
export const MULT_LN = MULT_SALES.map((v) => boxCox(v, 0));

/** R² del modelo trimestral de las lecciones 1 y 5. */
const Q_MEAN = Q_SALES.reduce((a, b) => a + b, 0) / Q_SALES.length;
export const Q_R2 = 1 - Q_SALES.reduce((s, v, t) => s + (v - Q_FIT[t]!) ** 2, 0) / Q_SALES.reduce((s, v) => s + (v - Q_MEAN) ** 2, 0);

/** Lección 4 (Holt y Winters): ventas semanales con tendencia que se acelera y algo de ruido. */
export const H_SALES = [31, 31, 36, 33, 35, 41, 47, 46, 49, 54, 57, 64] as const;
/** Valores de partida: recta de regresión de las cuatro primeras semanas. */
export const H_START = trendLine(H_SALES.slice(0, 4));
export const H_ALPHA = 0.5;
export const holtOf = (beta: number) => holt(H_SALES, H_ALPHA, beta, H_START[0], H_START[1]);
export const mseOf = (beta: number) => mse(errors(H_SALES, holtOf(beta).f));
/** El alisado simple con el mismo α se queda por debajo de la serie. */
export const H_SIMPLE = expSmoothing(H_SALES, H_ALPHA, H_START[0] + H_START[1]);
export const H_SIMPLE_BIAS = bias(errors(H_SALES, H_SIMPLE));
/** Holt con β = 0,3, la que se usa en la teoría. */
export const H_DEMO = holtOf(0.3);
/** Error típico de Holt (dos parámetros ajustados) y su intervalo del 95 % para la semana siguiente. */
export const H_SE = standardError(errors(H_SALES, H_DEMO.f), 2);
export const H_NEXT = H_DEMO.f[H_SALES.length]!;

/** Reto de la lección 4: el β (en décimas, de 1 a 9) con el menor ECM, con α = 0,5. */
export const CH_BETA = { min: 1, max: 9 } as const;
export const BEST_BETA = Array.from({ length: 9 }, (_, k) => k + 1).reduce((b, k) => (mseOf(k / 10) < mseOf(b / 10) ? k : b), 1);
export function checkBeta(k: number): Check {
  const m = fmt(mseOf(k / 10), 2);
  if (k === BEST_BETA) return { ok: true, message: `Con β = 0,${k} el ECM es ${m}: con β más bajo la tendencia tarda en subir y con β más alto sigue al ruido.` };
  return { ok: false, message: `Con β = 0,${k} el ECM es ${m}. ${k < BEST_BETA ? "La tendencia reacciona tarde: prueba con un β más grande." : "La tendencia sigue al ruido: prueba con un β más pequeño."}` };
}

/** Lección 4: Winters sobre las ventas trimestrales de las lecciones 1 y 5, con α = 0,3; β = 0,1; γ = 0,3. */
export const W_START = trendLine(Q_SALES);
export const W_S0 = seasonIndices(Q_SALES, 4, W_START[0], W_START[1]);
export const W_FIT = winters(Q_SALES, 4, 0.3, 0.1, 0.3, W_START[0], W_START[1], W_S0);

/** Lección 6 (modelos causales): ventas anuales (miles de uds.) frente a publicidad (miles de euros). */
export const C_ADS = [100, 120, 140, 150, 170, 200, 210, 230, 260, 280] as const;
export const C_SALES = [52, 55, 61, 60, 66, 70, 75, 76, 84, 86] as const;
export const C_FIT = ols(C_ADS.map((x) => [x]), C_SALES) as [number, number];
export const C_RES = C_SALES.map((y, k) => y - C_FIT[0] - C_FIT[1] * C_ADS[k]!);
export const C_SE = standardError(C_RES, 2);

/** Lección 6: residuos en el tiempo, con autocorrelación positiva (rachas del mismo signo). */
export const DW_RES = [3, 4, 2, 1, -1, -3, -4, -2, -1, 1, 3, 2] as const;
export const DW_D = durbinWatson(DW_RES);
/** Residuos sin autocorrelación, para comparar. */
export const DW_OK = [2, -3, 1, 3, -2, -1, 3, -2, 1, -3, 2, -1] as const;
export const DW_D_OK = durbinWatson(DW_OK);

/**
 * Reto de la lección 6: cuatro gráficos de residuos y la hipótesis que incumple cada uno.
 * 0 ninguna; 1 linealidad; 2 homocedasticidad; 3 independencia.
 */
export const HYPOTHESES = ["ninguna", "linealidad", "varianza constante", "independencia"] as const;
export const PLOT_ANSWER = [2, 0, 3, 1] as const;
export function checkPlots(choice: readonly number[]): Check {
  const wrong = PLOT_ANSWER.map((a, k) => (choice[k] === a ? -1 : k)).filter((k) => k >= 0);
  if (wrong.length === 0) return { ok: true, message: "Bien: abanico, nube sin forma, rachas en el tiempo y curva. Solo la nube deja usar el modelo tal cual." };
  const k = wrong[0]!;
  const hint = [
    "Fíjate en si la nube se abre al crecer el valor previsto.",
    "Una nube sin forma alrededor del 0 es lo que se busca.",
    "Mira los residuos en orden: ¿hay rachas del mismo signo?",
    "Si los residuos dibujan una curva, la relación no es una recta.",
  ][k]!;
  return { ok: false, message: `El gráfico ${k + 1} no está bien. ${hint}` };
}
