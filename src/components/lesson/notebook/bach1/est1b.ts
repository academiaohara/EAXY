/**
 * 1.º Bachillerato · 10 Estadística (n1b-103 a n1b-114). Las gemelas de
 * CCSS I · 07 abren las mismas libretas. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };

/** n1b-103 · Población de 40: las 24 primeras son azules y las 16 últimas, rojas. Muestra de 10 con 6 y 4. */
export const POP_BLUE = 24;
export function checkMuestra(sel: number[]): Check {
  const blue = sel.filter((i) => i < POP_BLUE).length;
  const red = sel.length - blue;
  if (sel.length !== 10) return { ok: false, message: `La muestra tiene ${es(sel.length)} personas y el tamaño pedido es n = 10.` };
  if (blue === 6) return { ok: true, message: "Conseguido: en la población hay un 60 % de azules y un 40 % de rojos, y la muestra mantiene esa proporción: 6 y 4." };
  return { ok: false, message: `Tu muestra tiene ${es(blue)} azules y ${es(red)} rojos. La población tiene 24 de 40 azules: un 60 %.` };
}

/** n1b-104 · Acumuladas 3, 10, 22, 27, 30 → absolutas 3, 7, 12, 5, 3. */
export const N104 = [3, 10, 22, 27, 30];
export const n104 = N104.map((v, i) => v - (N104[i - 1] ?? 0));
export function checkAbsolutas(ns: number[]): Check {
  let acc = 0;
  for (let i = 0; i < N104.length; i++) {
    acc += ns[i] ?? 0;
    if (acc !== N104[i]) return { ok: false, message: `Con tus barras, N${"₀₁₂₃₄"[i]} = ${es(acc)} y tiene que ser ${es(N104[i]!)}. Cada acumulada es la anterior más la barra nueva.` };
  }
  return { ok: true, message: "Conseguido: nᵢ = Nᵢ − Nᵢ₋₁, así que las absolutas son 3, 7, 12, 5 y 3. Suman n = 30." };
}

/** n1b-105 · 20 precios agrupados en [30, 40[, [40, 50[, [50, 60[, [60, 70[. */
export const PRICES = [33, 36, 38, 41, 42, 44, 45, 45, 47, 48, 49, 51, 53, 54, 56, 57, 58, 62, 65, 68];
export const CLASS_COUNTS = [30, 40, 50, 60].map((l) => PRICES.filter((p) => p >= l && p < l + 10).length);
export function checkHistograma(h: number[]): Check {
  const i = CLASS_COUNTS.findIndex((c, k) => h[k] !== c);
  if (i < 0) return { ok: true, message: `Conseguido: ${CLASS_COUNTS.join(", ")} precios en cada clase, que suman 20. La marca de la clase [40, 50[ es 45.` };
  const l = 30 + 10 * i;
  return { ok: false, message: `En [${l}, ${l + 10}[ hay ${CLASS_COUNTS[i]} puntos, no ${es(h[i] ?? 0)}. Recuerda: el extremo derecho no entra.` };
}

/** n1b-106 · 25 a favor, 15 en contra y 10 abstenciones de 50: cortes en 25 y 40 votos. */
export function checkSectores(c1: number, c2: number): Check {
  if (c1 === 25 && c2 === 40) return { ok: true, message: "Conseguido: a favor 25/50 · 360° = 180°, en contra 15/50 · 360° = 108° y abstención 10/50 · 360° = 72°." };
  if (c1 !== 25) return { ok: false, message: `El primer tramo tiene ${es(c1)} votos y a favor hay 25.` };
  return { ok: false, message: `El tramo «en contra» tiene ${es(c2 - c1)} votos y tiene que tener 15.` };
}

/** n1b-107 · Datos 1, 2, 2, 3, 4, 6, 10: media 4, mediana 3, moda 2. */
export const DATA107 = [1, 2, 2, 3, 4, 6, 10];
export function checkCentrales(media: number, mediana: number, moda: number): Check {
  if (media === 4 && mediana === 3 && moda === 2) return { ok: true, message: "Conseguido: media 28/7 = 4, mediana el 4.º dato = 3 y moda 2. El 10 arrastra la media hacia la derecha; la mediana casi no se entera." };
  if (moda !== 2) return { ok: false, message: "La moda es el valor que más se repite." };
  if (mediana !== 3) return { ok: false, message: "Con 7 datos ordenados, la mediana es el 4.º." };
  return { ok: false, message: `La media es la suma entre 7: 28/7, no ${es(media)}. Es el punto donde la regla se equilibra.` };
}

/** n1b-108 · x = 5…25 con n = 3, 7, 5, 3, 2: Q₁ = 10, Me = 12,5, Q₃ = 15 (en pasos de 2,5: 4, 5, 6). */
export function checkCaja(q1: number, me: number, q3: number): Check {
  if (q1 === 4 && me === 5 && q3 === 6) return { ok: true, message: "Conseguido: Q₁ = 10 (dato 5.º), Me = (10 + 15)/2 = 12,5 (datos 10.º y 11.º) y Q₃ = 15 (dato 15.º). RIC = 15 − 10 = 5." };
  if (q1 !== 4) return { ok: false, message: `Q₁ deja la cuarta parte de los 20 datos a su izquierda: es el dato 5.º, no ${es(q1 * 2.5)}.` };
  if (me !== 5) return { ok: false, message: `Con 20 datos la mediana es la media del 10.º y el 11.º, no ${es(me * 2.5)}.` };
  return { ok: false, message: `Q₃ es el dato 15.º, no ${es(q3 * 2.5)}.` };
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const variance = (xs: number[]) => {
  const m = mean(xs);
  return xs.reduce((a, x) => a + (x - m) ** 2, 0) / xs.length;
};
export { mean, variance };

/** n1b-109 · Cuatro notas con media 5 y desviación típica 2 (varianza 4). */
export function checkDispersion(xs: number[]): Check {
  const m = mean(xs);
  const v = variance(xs);
  if (m === 5 && v === 4) return { ok: true, message: `Conseguido: media 5 y s² = Σ(xᵢ − 5)²/4 = 16/4 = 4, así que s = 2. Rango: ${es(Math.max(...xs) - Math.min(...xs))}.` };
  if (m !== 5) return { ok: false, message: `La media es ${es(m)}: las notas tienen que sumar 20.` };
  return { ok: false, message: `La media ya es 5, pero s² = ${es(v)} y s = ${es(Math.sqrt(v))}. Para s = 2 la suma de cuadrados de las desviaciones tiene que ser 16.` };
}

/** n1b-110 · Campana con media 100 y s = 15: el 95 % central está en [70, 130]. */
export function checkIntervalo95(lo: number, hi: number): Check {
  if (lo === 70 && hi === 130) return { ok: true, message: "Conseguido: [x̄ − 2s, x̄ + 2s] = [100 − 30, 100 + 30] = [70, 130] recoge alrededor del 95 % de los datos." };
  if (lo === 85 && hi === 115) return { ok: false, message: "Ese es [x̄ − s, x̄ + s], con el 68 %. Para el 95 % hacen falta dos desviaciones." };
  return { ok: false, message: `[${es(lo)}, ${es(hi)}] no es [x̄ − 2s, x̄ + 2s]. Con x̄ = 100 y s = 15, cada extremo está a 30 de la media.` };
}

/** n1b-111 · Tabla de 25 días: filas x = 2, 3, 4 (modelo A), columnas y = 0, 1, 2 (modelo B). */
export const TABLE111 = [
  [1, 3, 2],
  [2, 8, 2],
  [3, 2, 2],
];
export const MARG_X = TABLE111.map((r) => r.reduce((a, b) => a + b, 0));
export function checkMarginal(bars: number[]): Check {
  const i = MARG_X.findIndex((v, k) => bars[k] !== v);
  if (i < 0) return { ok: true, message: "Conseguido: la marginal de X suma cada fila: 6, 12 y 7 días. Suman 25." };
  return { ok: false, message: `Para x = ${i + 2} suma toda su fila: ${TABLE111[i]!.join(" + ")} = ${MARG_X[i]}, no ${es(bars[i] ?? 0)}.` };
}

/** n1b-112 · Tabla 2 × 2 de 100: filas 40 y 60, columnas 30 y 70. Independientes si n₁₁ = 40 · 30 / 100 = 12. */
export function checkIndependiente(n11: number): Check {
  if (n11 === 12) return { ok: true, message: "Conseguido: f₁₁ = 0,12 = 0,4 · 0,3. Y lo mismo sale en las otras tres casillas: las variables son independientes." };
  return { ok: false, message: `f₁₁ = ${es(n11 / 100)}, pero f₁· · f·₁ = 0,4 · 0,3 = 0,12. Basta una casilla que no cumpla la igualdad para que sean dependientes.` };
}

/** n1b-113 · Puntos en x = 1…6: correlación inversa fuerte, r ≤ −0,9. */
export const pearson = (xs: number[], ys: number[]) => {
  const mx = mean(xs),
    my = mean(ys);
  const sxy = xs.reduce((a, x, i) => a + (x - mx) * (ys[i]! - my), 0);
  const sx = Math.sqrt(xs.reduce((a, x) => a + (x - mx) ** 2, 0));
  const sy = Math.sqrt(ys.reduce((a, y) => a + (y - my) ** 2, 0));
  return sx === 0 || sy === 0 ? 0 : sxy / (sx * sy);
};
export function checkCorrelacion(ys: number[]): Check {
  const r = pearson([1, 2, 3, 4, 5, 6], ys);
  if (r <= -0.9) return { ok: true, message: `Conseguido: r ≈ ${es(r, 3)}. Cuando x crece, y decrece, y la nube se pega a una recta.` };
  if (r >= 0) return { ok: false, message: `r ≈ ${es(r, 3)}: la relación es directa o no hay. Para que sea inversa, y tiene que bajar al crecer x.` };
  return { ok: false, message: `r ≈ ${es(r, 3)}: es inversa, pero todavía débil. Acerca los puntos a una recta que baje.` };
}

/** n1b-114 · Puntos (1, 2), (2, 4), (3, 3), (4, 4), (5, 7): recta de regresión y = 1 + x. Se mueve en x = 0 y x = 6. */
export function checkRegresion(y0: number, y6: number): Check {
  const b = (y6 - y0) / 6;
  if (y0 === 1 && y6 === 7) return { ok: true, message: "Conseguido: b = Sxy/sx² = 2/2 = 1 y a = ȳ − b·x̄ = 4 − 3 = 1. La recta y = 1 + x pasa por el punto medio (3, 4)." };
  if (b !== 1) return { ok: false, message: `La pendiente de tu recta es ${es(b, 3)}; la de regresión es b = Sxy/sx².` };
  return { ok: false, message: `La pendiente está bien, pero la recta tiene que pasar por el punto medio (x̄, ȳ) = (3, 4).` };
}
