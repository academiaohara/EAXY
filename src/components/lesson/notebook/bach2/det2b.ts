/**
 * 2.º Bachillerato · 02 Determinantes (n2b-13 en adelante). Sin gemela en
 * CCSS II. Correcciones sin React.
 */

import { es } from "../bach1/algebra";
import { addOp, runOps, swapOp, type Rows } from "./mat2b";

export { es };
export type Check = { ok: boolean; message: string };
export type V2 = [number, number];
export const det2 = (u: V2, v: V2) => u[0] * v[1] - u[1] * v[0];

/** n2b-13 · Columnas u = (2, 1) fija y v movible: |A| = 5. */
export const U13: V2 = [2, 1];
export function checkDet5(v: V2): Check {
  const d = det2(U13, v);
  if (d === 5) return { ok: true, message: `Conseguido: |A| = 2 · ${es(v[1])} − 1 · ${es(v[0])} = 5. Es el área del paralelogramo que forman las columnas.` };
  if (d === -5) return { ok: false, message: "El área es 5, pero el determinante sale −5: las columnas están en el orden contrario. Gira v al otro lado de u." };
  return { ok: false, message: `Ahora |A| = 2 · ${es(v[1])} − 1 · ${es(v[0])} = ${es(d)}. Tiene que valer 5.` };
}

/** n2b-14 · |A| = 4; multiplicar la primera columna por k para que valga −12: k = −3. */
export function checkFactor(k: number): Check {
  if (k === -3) return { ok: true, message: "Conseguido: multiplicar una línea por −3 multiplica el determinante por −3: 4 · (−3) = −12." };
  return { ok: false, message: `Con k = ${es(k)}, el determinante es 4 · ${es(k)} = ${es(4 * k)}.` };
}

/** n2b-15 · v → v + k·u con u = (1, 2), v = (3, 1): primera coordenada 0 con k = −3; |A| se mantiene en −5. */
export function checkCizalla(k: number): Check {
  if (k === -3) return { ok: true, message: "Conseguido: C₂ → C₂ − 3C₁ = (0, −5). El determinante sigue valiendo −5: sumar a una línea un múltiplo de otra no lo cambia." };
  return { ok: false, message: `Con k = ${es(k)}, la segunda columna es (${es(3 + k)}, ${es(1 + 2 * k)}): su primera coordenada no es 0.` };
}

/** n2b-16 · |A| = 2, A de orden 2: |kA| = k² · 2 = 18 si k = ±3. */
export function checkEscalarDet(k: number): Check {
  if (k === 3 || k === -3) return { ok: true, message: `Conseguido: |${es(k)}A| = ${es(k)}² · 2 = 18. Con orden 2, k sale al cuadrado: cada columna se multiplica por k.` };
  return { ok: false, message: `|${es(k)}A| = ${es(k)}² · |A| = ${es(k * k * 2)}, no 18. Ojo: no es k · |A|.` };
}

/** n2b-17 · Adjunto A₂₁: tachar fila 2 y columna 1 y signo (−1)²⁺¹ = −. */
export function checkAdjunto(row: number, col: number, sign: number): Check {
  if (row !== 2 || col !== 1) return { ok: false, message: `A₂₁ se obtiene tachando la fila 2 y la columna 1; has tachado la fila ${row || "—"} y la columna ${col || "—"}.` };
  if (sign !== -1) return { ok: false, message: "El signo es (−1)²⁺¹ = −1: en el tablero de signos, la posición (2, 1) lleva −." };
  return { ok: true, message: "Conseguido: α₂₁ = |2 3; 6 −2| = −22 y A₂₁ = (−1)³ · (−22) = 22." };
}

/** n2b-18 · (3 0 5; 2 7 0; 4 0 1): la línea más cómoda es la columna 2, que da 7 · A₂₂ = −119. */
export function checkLinea(line: string): Check {
  if (line === "c2") return { ok: true, message: "Conseguido: la columna 2 tiene dos ceros; solo queda 7 · A₂₂ = 7 · |3 5; 4 1| = 7 · (−17) = −119." };
  if (!line) return { ok: false, message: "Toca una fila o una columna para desarrollar." };
  return { ok: false, message: "Esa línea tiene un solo cero: habría que calcular dos adjuntos. Busca la que tiene más ceros." };
}


export const det3 = (m: Rows) =>
  m[0]![0]! * (m[1]![1]! * m[2]![2]! - m[1]![2]! * m[2]![1]!) - m[0]![1]! * (m[1]![0]! * m[2]![2]! - m[1]![2]! * m[2]![0]!) + m[0]![2]! * (m[1]![0]! * m[2]![1]! - m[1]![1]! * m[2]![0]!);

/** n2b-19 · Triangular (1 2 1; 2 5 3; 1 4 4) con operaciones por filas; |A| = 1. */
export const START19: Rows = [
  [1, 2, 1],
  [2, 5, 3],
  [1, 4, 4],
];
export const OPS19 = [addOp(2, 1, -2), addOp(3, 1, -1), addOp(3, 2, -2), swapOp(2, 3), addOp(3, 1, -2)];
export const swaps19 = (ids: string[]) => ids.filter((id) => id.startsWith("s")).length;
export function checkTriangula(ids: string[]): Check {
  const m = runOps(START19, OPS19, ids);
  const tri = m[1]![0] === 0 && m[2]![0] === 0 && m[2]![1] === 0;
  if (!tri) return { ok: false, message: "La matriz aún no es triangular: faltan ceros debajo de la diagonal." };
  const prod = m[0]![0]! * m[1]![1]! * m[2]![2]!;
  const sign = swaps19(ids) % 2 ? -1 : 1;
  return { ok: true, message: `Conseguido: triangular, |A| = ${sign < 0 ? "−(" : ""}${es(m[0]![0]!)} · ${es(m[1]![1]!)} · ${es(m[2]![2]!)}${sign < 0 ? ")" : ""} = ${es(sign * prod)}. Sumar múltiplos no cambia el determinante; cada intercambio cambia el signo.` };
}

/** n2b-20 · |A| = (a − 1)²(a + 2): singular en a = 1 y a = −2. */
export function checkSingular(xs: number[]): Check {
  const s = [...xs].sort((p, q) => p - q);
  if (s[0] === -2 && s[1] === 1) return { ok: true, message: "Conseguido: |A| = (a − 1)²(a + 2) se anula en a = 1 (raíz doble: la curva toca el eje) y en a = −2. Para esos valores no hay inversa." };
  const bad = s.find((x) => x !== 1 && x !== -2);
  if (bad !== undefined) return { ok: false, message: `En a = ${es(bad)}, |A| = ${es((bad - 1) ** 2 * (bad + 2))}: no es 0.` };
  return { ok: false, message: "Los dos marcadores están en el mismo valor. Hay otro donde |A| = 0." };
}

/** n2b-21 · Adj de (1 2; 3 4): (4 −3; −2 1). Fuente k = 2·(fila − 1) + (col − 1) de A; signo por casilla. */
export function checkAdjunta(place: Record<string, number>, signs: Record<string, number>): Check {
  const want: Record<string, [number, number]> = { "11": [3, 1], "12": [2, -1], "21": [1, -1], "22": [0, 1] };
  for (const [cell, [src, sg]] of Object.entries(want)) {
    if (place[cell] === undefined) return { ok: false, message: "Aún quedan casillas de la adjunta vacías." };
    if (place[cell] !== src) return { ok: false, message: `En la casilla (${cell[0]}, ${cell[1]}) va el menor que queda al tachar la fila ${cell[0]} y la columna ${cell[1]} de A.` };
    if ((signs[cell] ?? 1) !== sg) return { ok: false, message: `El signo de la casilla (${cell[0]}, ${cell[1]}) es (−1)^(${cell[0]}+${cell[1]}).` };
  }
  return { ok: true, message: "Conseguido: Adj(A) = (4 −3; −2 1). Y A · Adj(A)ᵗ = (−2 0; 0 −2) = |A| · I." };
}

/** n2b-22 · A = (3 1; 5 2), |A| = 1: A⁻¹ = (2 −1; −5 3). */
export const A22: [number, number, number, number] = [3, 1, 5, 2];
export const OPS22: Record<string, (m: number[]) => number[]> = {
  diag: ([a, b, c, d]) => [d!, b!, c!, a!],
  anti: ([a, b, c, d]) => [a!, -b!, -c!, d!],
  tras: ([a, b, c, d]) => [a!, c!, b!, d!],
  negd: ([a, b, c, d]) => [-a!, b!, c!, -d!],
};
export const run22 = (ids: string[]) => ids.reduce((m, id) => OPS22[id]?.(m) ?? m, [...A22] as number[]);
export function checkInversaDet(ids: string[]): Check {
  const m = run22(ids);
  if (m[0] === 2 && m[1] === -1 && m[2] === -5 && m[3] === 3) return { ok: true, message: "Conseguido: se cambian de sitio a y d, se cambia el signo de b y c, y se divide entre |A| = 1: A⁻¹ = (2 −1; −5 3)." };
  return { ok: false, message: `Ahora tienes (${m.map((v) => es(v)).join(" ")}). En orden 2: A⁻¹ = (1/|A|) · (d −b; −c a).` };
}

/** n2b-23 · Rango de B (4 × 3) por un menor de orden 3 no nulo. */
export const B23: Rows = [
  [1, 2, -3],
  [2, 1, 0],
  [-2, -1, 3],
  [-1, 4, -2],
];
export const minor23 = (rows: number[]) => (rows.length === 3 ? det3([...rows].sort().map((r) => B23[r - 1]!)) : 0);
export function checkRangoMenor(rows: number[]): Check {
  if (rows.length !== 3) return { ok: false, message: `Has elegido ${rows.length} fila${rows.length === 1 ? "" : "s"}: un menor de orden 3 necesita 3 filas (y las 3 columnas).` };
  const d = minor23(rows);
  if (d !== 0) return { ok: true, message: `Conseguido: ese menor de orden 3 vale ${es(d)} ≠ 0. Como B solo tiene 3 columnas, rg(B) = 3.` };
  return { ok: false, message: "Ese menor de orden 3 vale 0. Prueba con otras filas: basta encontrar uno distinto de cero." };
}

/** n2b-24 · A = (a 1 1; 1 a 1; 1 1 a): rango 2 exactamente si a = −2. */
export function checkRangoParam(a: number): Check {
  const D = (a - 1) ** 2 * (a + 2);
  if (a === -2) return { ok: true, message: "Conseguido: |A| = 0, pero el menor |−2 1; 1 −2| = 3 ≠ 0: rango 2." };
  if (a === 1) return { ok: false, message: "Con a = 1, |A| = 0 y además todos los menores de orden 2 son 0: las tres filas son iguales, rango 1." };
  return { ok: false, message: `Con a = ${es(a)}, |A| = ${es(D)} ≠ 0: el rango es 3.` };
}
