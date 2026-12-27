/** Estadística; Tema 6: datos, cuentas y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";

export const LEVEL = "Estadística; Tema 6";

export type Punto2 = readonly [number, number];

const suma = (v: readonly number[]) => v.reduce((s, x) => s + x, 0);
export const media = (v: readonly number[]) => suma(v) / v.length;

export function totales(o: readonly (readonly number[])[]) {
  const filas = o.map((f) => suma(f));
  const columnas = o[0]!.map((_, j) => suma(o.map((f) => f[j]!)));
  return { filas, columnas, total: suma(filas) };
}

export function esperadas(o: readonly (readonly number[])[]): number[][] {
  const t = totales(o);
  return t.filas.map((f) => t.columnas.map((c) => (f * c) / t.total));
}

export function chiCuadrado(o: readonly (readonly number[])[]): number {
  const e = esperadas(o);
  return suma(o.map((f, i) => suma(f.map((v, j) => (v - e[i]![j]!) ** 2 / e[i]![j]!))));
}

export const contingencia = (chi: number, total: number) => Math.sqrt(chi / (chi + total));

/** Medias, sumas de productos, covarianza, correlación y recta de mínimos cuadrados. */
export function ajuste(p: readonly Punto2[]) {
  const mx = media(p.map((v) => v[0]));
  const my = media(p.map((v) => v[1]));
  const sxx = suma(p.map(([x]) => (x - mx) ** 2));
  const syy = suma(p.map(([, y]) => (y - my) ** 2));
  const sxy = suma(p.map(([x, y]) => (x - mx) * (y - my)));
  const b1 = sxy / sxx;
  return { mx, my, cov: sxy / (p.length - 1), r: sxy / Math.sqrt(sxx * syy), b1, b0: my - b1 * mx };
}

export const sumaCuadrados = (p: readonly Punto2[], b0: number, b1: number) => suma(p.map(([x, y]) => (y - b0 - b1 * x) ** 2));

/* Ejemplo de las lecciones 1 y 2: dos tiendas y devoluciones. */
export const TIENDAS = [[18, 102], [22, 58]] as const;

/* Ejemplo de las lecciones 4 y 5. */
export const NUBE: readonly Punto2[] = [[1, 2], [2, 3], [3, 5], [4, 4], [5, 6], [6, 7]];

/* Reto 1: reparto esperado de 30 piezas defectuosas entre dos turnos. */
export const R1 = { filas: [90, 60], columnas: [30, 120], total: 150, min: 0, max: 30, inicial: 10 } as const;
export function checkR1(v: number): Check {
  if (v === 18) return { ok: true, message: "Eso es: 90 · 30 / 150 = 18. Las otras tres casillas salen solas de los totales." };
  if (v === 15) return { ok: false, message: "Has repartido las defectuosas a medias, pero la mañana fabrica más piezas que la tarde." };
  if (v === 12) return { ok: false, message: "12 es lo que le toca a la tarde (60 piezas). Has cambiado las filas." };
  return { ok: false, message: `Con ${v}, la mañana no tiene la misma proporción de defectuosas que el total.` };
}

/* Reto 3: qué dos columnas unir. */
export const R3 = {
  columnas: ["Nunca", "Poco", "A menudo", "Siempre"],
  obs: [[5, 16, 17, 22], [1, 8, 13, 18]],
} as const;
export function checkR3(sel: readonly number[]): Check {
  const s = [...sel].sort();
  if (s.length !== 2) return { ok: false, message: "Marca exactamente dos columnas." };
  if (s[0] === 0 && s[1] === 1) return { ok: true, message: "Eso es: son vecinas y, juntas, las esperadas pasan a ser 18 y 12, mayores que 5." };
  if (!s.includes(0)) return { ok: false, message: "La columna con esperadas menores que 5 es «Nunca»: tiene que entrar en la unión." };
  return { ok: false, message: "Las categorías tienen un orden: une «Nunca» con su vecina, no con una alejada." };
}

/* Reto 6: recta de mínimos cuadrados moviendo sus extremos. */
export const R6 = {
  puntos: [[1, 2], [2, 4], [3, 3], [4, 4], [5, 7]] as readonly Punto2[],
  min: 0, max: 8, paso: 0.5, inicial: [4, 4],
} as const;
export function rectaR6(y1: number, y5: number) {
  const b1 = (y5 - y1) / 4;
  return { b1, b0: y1 - b1 };
}
export function checkR6(y1: number, y5: number): Check {
  if (y1 === 2 && y5 === 6) return { ok: true, message: "Eso es: y = 1 + x. La suma de los cuadrados de los residuos vale 4 y ninguna otra recta la baja." };
  const { b0, b1 } = rectaR6(y1, y5);
  if (Math.abs(b1 - 1) < 1e-9) return { ok: false, message: "La pendiente está bien; falta subir o bajar la recta hasta que pase por el centro de la nube." };
  if (Math.abs(b0 + 3 * b1 - 4) < 1e-9) return { ok: false, message: "La recta pasa por el punto de las medias, pero la pendiente no es la de la nube." };
  return { ok: false, message: "Todavía se puede bajar la suma de cuadrados. Mueve un extremo y mira el número." };
}

/* Matriz del ejercicio de las cuatro variables (es definida positiva). */
export const MATRIZ_RED = [
  [1, -0.78, 0.23, 0.62],
  [-0.78, 1, -0.35, -0.43],
  [0.23, -0.35, 1, -0.34],
  [0.62, -0.43, -0.34, 1],
] as const;

/* Matriz de tiempos de los sectores y la vuelta. */
export const MATRIZ_VUELTA = [
  [1, 0.812, 0.726, 0.844],
  [0.812, 1, 0.948, 0.986],
  [0.726, 0.948, 1, 0.975],
  [0.844, 0.986, 0.975, 1],
] as const;

export const AVERIAS = [[77, 23], [50, 15], [27, 8]] as const;
export const ASISTENTES = [[3, 20, 23, 16], [5, 53, 12, 5], [2, 12, 30, 19]] as const;
export const ASISTENTES_UNIDOS = [[23, 23, 16], [58, 12, 5], [14, 30, 19]] as const;
export const SEGUROS = [[3, 3, 3], [15, 50, 25], [10, 20, 51], [20, 20, 30]] as const;
export const SEGUROS_UNIDOS = [[18, 53, 28], [10, 20, 51], [20, 20, 30]] as const;
export const HOGARES: readonly Punto2[] = [
  [1600, 35], [4500, 78], [3600, 102], [1200, 56], [2000, 75], [1300, 26], [4100, 130], [1500, 42], [900, 59], [4000, 85],
];

/** Gráfico Q-Q de 20 residuos estandarizados (cuantil teórico; residuo). */
export const QQ: readonly Punto2[] = [
  [-1.96, -2.45], [-1.44, -1.15], [-1.15, -1.0], [-0.93, -0.85], [-0.76, -0.7], [-0.6, -0.62], [-0.45, -0.5], [-0.32, -0.3],
  [-0.19, -0.22], [-0.06, -0.05], [0.06, 0.02], [0.19, 0.15], [0.32, 0.36], [0.45, 0.42], [0.6, 0.66], [0.76, 0.72],
  [0.93, 1.0], [1.15, 1.22], [1.44, 1.55], [1.96, 1.78],
];

/** Residuos que se van juntando al crecer el valor predicho. */
export const EMBUDO: readonly Punto2[] = [
  [1, 2.6], [1.4, -2.4], [1.9, 1.9], [2.3, -2], [2.8, 2.1], [3.3, -1.5], [3.8, 1.3], [4.2, -1.2], [4.8, 1],
  [5.3, -0.8], [5.9, 0.7], [6.4, -0.55], [7, 0.45], [7.5, -0.35], [8.1, 0.2], [8.7, -0.15], [9.3, 0.1],
];
/** Residuos sin patrón: anchura constante. */
export const BANDA: readonly Punto2[] = [
  [1, 0.8], [1.5, -1.1], [2, -0.2], [2.6, 1.3], [3.1, -0.9], [3.6, 0.4], [4.2, -1.3], [4.7, 1], [5.3, 0.1],
  [5.8, -0.7], [6.4, 1.2], [7, -1.2], [7.6, 0.6], [8.2, -0.4], [8.8, 1.1], [9.3, -0.8],
];
/** Residuos con forma de arco: falta una parte curva. */
export const ARCO: readonly Punto2[] = [
  [1, -2.1], [1.6, -1.2], [2.2, -0.5], [2.9, 0.3], [3.6, 0.9], [4.3, 1.4], [5, 1.5], [5.7, 1.3], [6.4, 1], [7.1, 0.4],
  [7.8, -0.4], [8.5, -1.1], [9.2, -2],
];
