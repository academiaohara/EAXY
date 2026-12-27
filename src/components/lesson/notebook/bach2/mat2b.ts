/**
 * 2.º Bachillerato · 01 Matrices (n2b-01 a n2b-12). Las gemelas de CCSS II · 01
 * abren las mismas libretas. La lección 4 (producto) sigue en la libreta
 * «matrices». Correcciones sin React.
 */

import { es } from "../bach1/algebra";

export { es };
export type Check = { ok: boolean; message: string };
export type M2 = [[number, number], [number, number]];

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
export const mul2 = (a: M2, b: M2): M2 => [
  [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
  [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]],
];
export const pow2 = (a: M2, n: number): M2 => {
  let r: M2 = [
    [1, 0],
    [0, 1],
  ];
  for (let i = 0; i < n; i++) r = mul2(r, a);
  return r;
};

/** n2b-01 · Marcar a₁₃, a₂₁ y a₃₂ en una matriz 3 × 4. */
export const TARGET01 = ["13", "21", "32"];
export function checkIndices(sel: string[]): Check {
  if (sameSet(sel, TARGET01)) return { ok: true, message: "Conseguido: el primer subíndice es la fila y el segundo, la columna. a₁₃ está arriba a la derecha de la tercera columna." };
  const wrong = sel.find((x) => !TARGET01.includes(x));
  if (wrong) {
    const flip = `${wrong[1]}${wrong[0]}`;
    if (TARGET01.includes(flip)) return { ok: false, message: `Has marcado la fila ${wrong[0]}, columna ${wrong[1]}: ese es a${"₀₁₂₃₄"[+wrong[0]!]}${"₀₁₂₃₄"[+wrong[1]!]}. Primero va la fila.` };
    return { ok: false, message: `La casilla de la fila ${wrong[0]} y la columna ${wrong[1]} no es ninguno de los tres elementos.` };
  }
  return { ok: false, message: `Te faltan elementos: llevas ${sel.length} de 3.` };
}

/** n2b-02 · Triangular superior de orden 4: ceros justo debajo de la diagonal (6 casillas). */
export const BELOW = ["21", "31", "32", "41", "42", "43"];
export function checkTriangular(zeros: string[]): Check {
  if (sameSet(zeros, BELOW)) return { ok: true, message: "Conseguido: 1 + 2 + 3 = 6 ceros debajo de la diagonal principal y 10 elementos sin anular." };
  const onDiag = zeros.find((z) => z[0] === z[1]);
  if (onDiag) return { ok: false, message: "La diagonal principal no tiene por qué ser cero en una triangular." };
  const above = zeros.find((z) => z[0]! < z[1]!);
  if (above) return { ok: false, message: "Superior significa que los ceros quedan debajo de la diagonal; los de encima no se anulan." };
  return { ok: false, message: `Faltan ceros: llevas ${zeros.length} de los 6 que hay debajo de la diagonal.` };
}

/** n2b-03 · kA + B = C con A = (1 2; −1 0), B = (1 0; 3 2), C = (−1 −4; 5 2): k = −2. */
export const A03: M2 = [
  [1, 2],
  [-1, 0],
];
export const B03: M2 = [
  [1, 0],
  [3, 2],
];
export const C03: M2 = [
  [-1, -4],
  [5, 2],
];
export function checkEscalar(k: number): Check {
  if (k === -2) return { ok: true, message: "Con k = −2, las cuatro posiciones coinciden con C. El mismo factor multiplica a todos los elementos de A antes de sumar B." };
  return { ok: false, message: `Con k = ${es(k)}, el elemento (1, 1) es ${es(k)} · 1 + 1 = ${es(k + 1)} y tiene que ser −1.` };
}

/** n2b-05 · A = (1 1; 0 1) y B = diag(a, d): AB = BA solo si a = d. */
export function checkConmuta(a: number, d: number): Check {
  if (a === d) return { ok: true, message: `Con a = d = ${es(a)}, B es un múltiplo de la identidad. En ambos órdenes multiplicas cada elemento de A por ${es(a)}. Por eso AB = BA.` };
  return { ok: false, message: `AB tiene ${es(d)} en la casilla (1, 2) y BA tiene ${es(a)}. Mientras a ≠ d, AB ≠ BA.` };
}

/** n2b-06 · Giro de 90°: A⁴ = I por primera vez con n = 4. */
export const ROT: M2 = [
  [0, -1],
  [1, 0],
];
export function checkPotencia(n: number): Check {
  if (n === 4) return { ok: true, message: String.raw`Cuatro giros de 90° dan una vuelta completa, así que $A^4=I$. Por eso $A^{50}=(A^4)^{12}\cdot A^2=A^2=-I$.` };
  if (n === 8) return { ok: false, message: "La bandera ha dado dos vueltas completas. Busca el primer exponente que la devuelve al inicio." };
  if (n % 4 === 0) return { ok: false, message: "La bandera ha vuelto al inicio más de una vez. Busca el menor exponente positivo que la devuelve a su sitio." };
  if (n % 4 === 2) return { ok: false, message: "La figura queda girada 180° respecto a su posición inicial." };
  return { ok: false, message: "La bandera queda en otra posición. Prueba con otro exponente." };
}

/* ── Operaciones elementales por filas (Gauss) ── */
export type Rows = number[][];
export type RowOp = { id: string; label: string; apply: (m: Rows) => Rows };
export const swapOp = (i: number, j: number): RowOp => ({
  id: `s${i}${j}`,
  label: `F${"₀₁₂₃"[i]} ↔ F${"₀₁₂₃"[j]}`,
  apply: (m) => m.map((r, k) => (k === i - 1 ? m[j - 1]! : k === j - 1 ? m[i - 1]! : r)),
});
export const addOp = (i: number, j: number, k: number): RowOp => ({
  id: `a${i}${j}${k}`,
  label: `F${"₀₁₂₃"[i]} → F${"₀₁₂₃"[i]} ${k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : Math.abs(k)}F${"₀₁₂₃"[j]}`,
  apply: (m) => m.map((r, t) => (t === i - 1 ? r.map((v, c) => v + k * m[j - 1]![c]!) : r)),
});
export const runOps = (start: Rows, ops: RowOp[], ids: string[]) => ids.reduce((m, id) => ops.find((o) => o.id === id)?.apply(m) ?? m, start);

/** n2b-07 · Traspuesta de A (2 × 3): cada casilla (i, j) de Aᵗ recibe a_ji. Fuente k = 3·(fila − 1) + (col − 1). */
export const A07 = [
  [1, -1, 2],
  [4, 0, -3],
];
export function checkTraspuesta(place: Record<string, number>): Check {
  const want = (i: number, j: number) => 3 * (j - 1) + (i - 1);
  for (let i = 1; i <= 3; i++)
    for (let j = 1; j <= 2; j++) {
      const got = place[`${i}${j}`];
      if (got === undefined) return { ok: false, message: "Aún quedan casillas de Aᵗ vacías." };
      if (got !== want(i, j)) return { ok: false, message: `La casilla (${i}, ${j}) de Aᵗ es a${"₀₁₂₃"[j]}${"₀₁₂₃"[i]} de A: los subíndices se cambian de orden.` };
    }
  return { ok: true, message: "Conseguido: las filas de A son ahora las columnas de Aᵗ, que es 3 × 2." };
}

/** n2b-08 · B tal que B·A = I con A = (2 1; 1 1): B = (1 −1; −1 2). */
export const A08: M2 = [
  [2, 1],
  [1, 1],
];
export function checkInversa(b: number[]): Check {
  const B: M2 = [
    [b[0]!, b[1]!],
    [b[2]!, b[3]!],
  ];
  const P = mul2(B, A08);
  if (P[0][0] === 1 && P[0][1] === 0 && P[1][0] === 0 && P[1][1] === 1) return { ok: true, message: "El producto BA es la identidad. Has encontrado la inversa de A." };
  const row = P[0][0] === 1 && P[0][1] === 0 ? 1 : 0;
  return { ok: false, message: `Ajusta la fila ${row + 1} de B. En el producto obtienes ${es(P[row][0])} y ${es(P[row][1])}. Para formar la identidad necesitas ${row === 0 ? "1 y 0" : "0 y 1"} en esa fila.` };
}

/** n2b-09 · [A | I] con A = (1 2; 1 3) hasta [I | A⁻¹], A⁻¹ = (3 −2; −1 1). */
export const START09: Rows = [
  [1, 2, 1, 0],
  [1, 3, 0, 1],
];
const START09_ORDER3 = [
  [1, 1, 0, 1, 0, 0],
  [2, 3, 1, 0, 1, 0],
  [1, 2, 2, 0, 0, 1],
];
export type GaussOrder = 2 | 3;
export const gaussLimit = (order: GaussOrder) => order === 3 ? 20 : 10;
export const gaussRow = (row: number) => "F" + "₀₁₂₃"[row];
export const GAUSS_SIGNS = ["+", "−", "÷", "×"] as const;
export type GaussSign = typeof GAUSS_SIGNS[number];

export function gaussOperation(row: number, sign: GaussSign, value: number, other: number) {
  if (!Number.isSafeInteger(value) || !value) return null;

  if (sign === "+" || sign === "−") {
    if (row === other) return null;
    const factor = sign === "−" ? -value : value;
    const { id, label } = addOp(row, other, factor);
    return { id, label, row, other, factor, kind: "add" as const };
  }
  const name = gaussRow(row);
  const kind: "divide" | "multiply" = sign === "÷" ? "divide" : "multiply";
  const label = name + " → " + name + " " + sign + " " + (value < 0 ? "(" + es(value) + ")" : es(value));
  return { id: kind[0] + String(row) + ":" + value, label, row, other, factor: value, kind } as const;
}

// Conserva los identificadores de las soluciones y partidas anteriores.
export function readGaussOp(id: string, order: GaussOrder = 2) {
  const row = Number(id[1]);
  if (!(row >= 1 && row <= order)) return null;
  if (/^[sa][123][123]/.test(id)) {
    const other = Number(id[2]);
    if (other > order || other === row) return null;
    if (/^s\d\d$/.test(id)) return { kind: "swap" as const, label: swapOp(row, other).label, row, other };
    if (/^a\d\d-?[1-9]\d*$/.test(id)) return gaussOperation(row, "+", Number(id.slice(3)), other);
  }
  if (/^[dm][123]:-?[1-9]\d*$/.test(id))
    return gaussOperation(row, id[0] === "d" ? "÷" : "×", Number(id.slice(3)), 0);
  return null;
}

function gaussFraction(n: bigint, denominator: bigint) {
  let a = n;
  let b = denominator;
  while (b) [a, b] = [b, a % b];
  const gcd = a < 0 ? -a : a;
  const sign = (n < 0) !== (denominator < 0) && n ? "−" : "";
  const num = (n < 0 ? -n : n) / gcd;
  const den = (denominator < 0 ? -denominator : denominator) / gcd;
  return sign + num.toString() + (den === BigInt(1) ? "" : "/" + den);
}

// Un denominador común mantiene exactas las divisiones al repetir el historial.
export function gaussMatrix(ids: string[], order: GaussOrder = 2) {
  return applyRowOperations(order === 3 ? START09_ORDER3 : START09, ids, order);
}

function applyRowOperations(start: Rows, ids: string[], order: GaussOrder) {
  const matrix = start.map((r) => r.map(BigInt));
  let denominator = BigInt(1);
  for (const id of ids) {
    const op = readGaussOp(id, order);
    if (!op) continue;
    if (op.kind === "swap") {
      const i = op.row - 1, j = op.other - 1;
      [matrix[i], matrix[j]] = [matrix[j]!, matrix[i]!];
      continue;
    }
    const target = op.row - 1;
    const other = op.other - 1;
    const k = BigInt(op.factor);
    if (op.kind === "divide") {
      denominator *= k;
      for (let i = 0; i < order; i++) if (i !== target) matrix[i] = matrix[i]!.map((n) => n * k);
    } else {
      matrix[target] = matrix[target]!.map((n, j) => op.kind === "add" ? n + k * matrix[other]![j]! : n * k);
    }
  }
  return matrix.map((r) => r.map((n) => gaussFraction(n, denominator)));
}

export function checkGaussJordan(ids: string[], order: GaussOrder = 2): Check {
  const matrix = gaussMatrix(ids, order);
  if (matrix.every((row, i) => row.slice(0, order).every((n, j) => n === String(Number(i === j)))))
    return { ok: true, message: "Conseguido. A la izquierda está la identidad y a la derecha, la inversa de A." };
  return { ok: false, message: "A la izquierda todavía no está la identidad. Busca un 1 en cada posición de la diagonal y ceros fuera de ella." };
}

/** n2b-10 · X · A = B: se multiplica por A⁻¹ por la derecha. */
export function checkDespeje(side: string): Check {
  if (side === "derecha") return { ok: true, message: "Conseguido: X·A·A⁻¹ = B·A⁻¹ y, como A·A⁻¹ = I, X = B·A⁻¹." };
  if (side === "izquierda") return { ok: false, message: "Por la izquierda queda A⁻¹·X·A = A⁻¹·B: A sigue pegada a X por la derecha y no se va." };
  return { ok: false, message: "Elige por qué lado multiplicar los dos miembros por A⁻¹." };
}

/** n2b-11 · Rango de (1 2 1; 2 4 3; 3 6 4) escalonando: 2. */
export const START11: Rows = [
  [1, 2, 1],
  [2, 4, 3],
  [3, 6, 4],
];
export const rankMatrix = (ids: string[]) => applyRowOperations(START11, ids, 3);

// Solo hay pivotes para marcar cuando las filas ya forman una escalera.
export function rankPivots(matrix: string[][]): string[] | null {
  const pivots: string[] = [];
  let previous = -1;
  for (const [i, row] of matrix.entries()) {
    const j = row.findIndex((value) => value !== "0");
    if (j === -1) {
      previous = row.length;
      continue;
    }
    if (j <= previous) return null;
    pivots.push(`${i + 1}${j + 1}`);
    previous = j;
  }
  return pivots;
}

export function checkRango(ids: string[], selected: string[] = []): Check {
  const pivots = rankPivots(rankMatrix(ids));
  if (!pivots) return { ok: false, message: "Cada fila no nula debe empezar más a la derecha que la anterior. Deja las filas de ceros abajo." };
  if (selected.some((cell) => !pivots.includes(cell)))
    return { ok: false, message: "Revisa las casillas rojas. El pivote es el primer valor distinto de cero de su fila." };
  if (!sameSet(pivots, selected))
    return { ok: false, message: "Falta marcar el primer valor distinto de cero de alguna fila." };
  return { ok: true, message: `Has identificado los ${pivots.length} pivotes. La fila nula no cuenta para el rango.` };
}

/** n2b-12 · Grafo dirigido de 4 nodos: aristas 1→2, 2→3, 3→1, 3→4, 4→2. */
export const EDGES12 = ["12", "23", "31", "34", "42"];
export function checkAdyacencia(ones: string[]): Check {
  if (sameSet(ones, EDGES12)) return { ok: true, message: "Conseguido: un 1 por cada flecha, en la fila de salida y la columna de llegada. No es simétrica: el grafo es dirigido." };
  const extra = ones.find((x) => !EDGES12.includes(x));
  if (extra) {
    if (EDGES12.includes(`${extra[1]}${extra[0]}`)) return { ok: false, message: `Hay flecha de ${extra[1]} a ${extra[0]}, pero no de ${extra[0]} a ${extra[1]}: la fila es el nodo de salida.` };
    return { ok: false, message: `No hay flecha de ${extra[0]} a ${extra[1]}.` };
  }
  return { ok: false, message: `Faltan flechas: llevas ${ones.length} de 5.` };
}

/* ── 2.º Bachillerato · 03 Sistemas (n2b-25 en adelante) ── */

/** n2b-25 · Recta 1: x + y = 3. La 2.ª pasa por (−4, p) y (4, q): incompatible si es paralela y distinta. */
export function checkIncompatible(p: number, q: number): Check {
  const slope = (q - p) / 8;
  const atZero = (p + q) / 2;
  if (slope === -1 && atZero !== 3) return { ok: true, message: `Conseguido: las dos rectas tienen pendiente −1 y no coinciden: son paralelas y el sistema no tiene solución (incompatible).` };
  if (slope === -1) return { ok: false, message: "Las rectas coinciden: hay infinitas soluciones (compatible indeterminado)." };
  return { ok: false, message: "Las rectas se cortan en un punto: el sistema es compatible determinado." };
}

/** n2b-26 · 2x + 3y − z = 1, x − y + 4z = 7: matriz ampliada (2 3 −1 | 1; 1 −1 4 | 7). */
export const CHIPS26 = [2, 3, -1, 1, 1, -1, 4, 7];
export const AMP26 = [
  [2, 3, -1, 1],
  [1, -1, 4, 7],
];
export function checkAmpliada(place: Record<string, number>): Check {
  for (let i = 1; i <= 2; i++)
    for (let j = 1; j <= 4; j++) {
      const k = place[`${i}${j}`];
      if (k === undefined) return { ok: false, message: "Aún quedan casillas vacías en la matriz ampliada." };
      if (CHIPS26[k] !== AMP26[i - 1]![j - 1]) return { ok: false, message: `La casilla (${i}, ${j}) es ${j === 4 ? "el término independiente" : `el coeficiente de ${["x", "y", "z"][j - 1]}`} de la ecuación ${i}.` };
    }
  return { ok: true, message: "Conseguido: A es 2 × 3 (coeficientes) y A* es 2 × 4, con los términos independientes tras la barra." };
}

/** n2b-27 · Gauss con ecuaciones: x + 2y + z = 8, 2x − y + z = 3, x + y − z = 0. */
export const START27: Rows = [
  [1, 2, 1, 8],
  [2, -1, 1, 3],
  [1, 1, -1, 0],
];
export const OPS27 = [addOp(2, 1, -2), addOp(3, 1, -1), swapOp(2, 3), addOp(3, 2, -5), addOp(2, 1, 1), addOp(3, 1, 1)];
const echelon = (m: Rows, n: number) => m.every((r, i) => r.slice(0, Math.min(i, n)).every((v) => v === 0));
export function checkGaussEc(ids: string[]): Check {
  const m = runOps(START27, OPS27, ids);
  if (!echelon(m, 3)) return { ok: false, message: "El sistema aún no está escalonado: falta eliminar alguna incógnita en las ecuaciones de abajo." };
  const c = m[2]![2]!,
    d = m[2]![3]!;
  if (c === 0) return { ok: false, message: "La última ecuación ha perdido también la z: revisa las operaciones." };
  return { ok: true, message: `Conseguido: la última ecuación es ${es(c)}z = ${es(d)}, z = ${es(d / c)}. Subiendo: y = 2 y x = 1.` };
}

/** n2b-28 · Gauss con la ampliada: x + y + z = 3, 2x − y + z = 2, 3x + 2z = 5 → S.C.I. */
export const START28: Rows = [
  [1, 1, 1, 3],
  [2, -1, 1, 2],
  [3, 0, 2, 5],
];
export const OPS28 = [addOp(2, 1, -2), addOp(3, 1, -3), addOp(3, 2, -1), swapOp(2, 3), addOp(3, 1, -2)];
export function checkGaussAmp(ids: string[]): Check {
  const m = runOps(START28, OPS28, ids);
  if (!echelon(m, 3)) return { ok: false, message: "La matriz aún no está escalonada." };
  return { ok: true, message: "Conseguido: queda una fila (0 0 0 | 0). rg(A) = rg(A*) = 2 < 3: compatible indeterminado, con 3 − 2 = 1 parámetro." };
}

/** n2b-29 · 2x + y = 4, x + y = 3: X = A⁻¹B = (1, 2). */
export function checkPuntoSolucion(x: number, y: number): Check {
  if (x === 1 && y === 2) return { ok: true, message: "Conseguido: A·(1, 2) = (4, 3) = B. Es X = A⁻¹B = (1 −1; −1 2)·(4, 3) = (1, 2)." };
  return { ok: false, message: `A·(${es(x)}, ${es(y)}) = (${es(2 * x + y)}, ${es(x + y)}), y tiene que dar B = (4, 3).` };
}

/** n2b-30 · x + y = 2, 2x + ky = m: S.C.I. si k = 2 y m = 4. */
export function checkRouche(k: number, m: number): Check {
  if (k === 2 && m === 4) return { ok: true, message: "Conseguido: rg(A) = rg(A*) = 1 < 2: compatible indeterminado. Las dos ecuaciones son la misma recta." };
  if (k !== 2) return { ok: false, message: `Con k = ${es(k)}, |A| = k − 2 ≠ 0: rg(A) = rg(A*) = 2, compatible determinado.` };
  return { ok: false, message: `Con k = 2, rg(A) = 1 pero rg(A*) = 2 (m = ${es(m)} ≠ 4): incompatible, rectas paralelas.` };
}

/** n2b-31 · Cramer: 2x + 3y = 7, x − y = 1. Para y se sustituye la columna 2 por B. */
export function checkCramer(col: number): Check {
  if (col === 2) return { ok: true, message: "Conseguido: A_y = (2 7; 1 1), |A_y| = −5 y y = −5 / −5 = 1. (Con la columna 1: |A_x| = −10 y x = 2.)" };
  if (col === 1) return { ok: false, message: "Sustituir la columna 1 da A_x, el numerador de x. Para y se sustituye la columna de los coeficientes de y." };
  return { ok: false, message: "Toca la columna de A que hay que sustituir por B." };
}

/** n2b-32 · x + y + z = 1, 2x + 3y + az = 3, x + ay + 3z = 3: |A| = −a(a − 3); incompatible si a = 0. */
export function checkParam1(a: number): Check {
  if (a === 0) return { ok: true, message: "Conseguido: con a = 0, |A| = 0 y rg(A) = 2, pero rg(A*) = 3: incompatible." };
  if (a === 3) return { ok: false, message: "Con a = 3, |A| = 0 pero rg(A) = rg(A*) = 2: compatible indeterminado, no incompatible." };
  return { ok: false, message: `Con a = ${es(a)}, |A| = ${es(-a * (a - 3))} ≠ 0: compatible determinado.` };
}

/** n2b-33 · ax + y + z = 1, x + ay + z = a, x + y + az = a²: solución con dos parámetros si a = 1. */
export function checkParam2(a: number): Check {
  if (a === 1) return { ok: true, message: "Conseguido: con a = 1 las tres ecuaciones son x + y + z = 1. rg(A) = rg(A*) = 1: 3 − 1 = 2 parámetros, todo un plano de soluciones." };
  if (a === -2) return { ok: false, message: "Con a = −2, sumando las tres ecuaciones sale 0 = 3: incompatible." };
  return { ok: false, message: `Con a = ${es(a)}, |A| = ${es((a - 1) ** 2 * (a + 2))} ≠ 0: solución única.` };
}

/** n2b-34 · Homogéneo x + 2y = 0, kx + 4y = 0: soluciones no triviales si k = 2. */
export function checkHomogeneo(k: number): Check {
  if (k === 2) return { ok: true, message: "Conseguido: |A| = 4 − 2k = 0. Las dos rectas coinciden y hay infinitas soluciones: (−2λ, λ)." };
  return { ok: false, message: `Con k = ${es(k)}, |A| = ${es(4 - 2 * k)} ≠ 0: solo la solución trivial (0, 0).` };
}

/** n2b-35 · Cajero: x + y + z = 225, 50x + 20y + 10z = 7000, x + z = 2y → (100, 75, 50). */
export const conds35 = (x: number, y: number, z: number) => [x + y + z === 225, 50 * x + 20 * y + 10 * z === 7000, x + z === 2 * y];
export function checkBilletes(x: number, y: number, z: number): Check {
  const c = conds35(x, y, z);
  if (c.every(Boolean)) return { ok: true, message: "Conseguido: 100 billetes de 50 €, 75 de 20 € y 50 de 10 €. Cumplen las tres ecuaciones." };
  const i = c.findIndex((v) => !v);
  return { ok: false, message: ["Tiene que haber 225 billetes en total.", `El dinero suma ${es(50 * x + 20 * y + 10 * z)} € y tiene que ser 7 000 €.`, "Los billetes de 50 y de 10 juntos tienen que ser el doble que los de 20."][i]! };
}

/** n2b-36 · Café: x + y + z = 80, 6x + 8y + 10z = 560, x = 2y + z → (50, 20, 10). */
export const conds36 = (x: number, y: number, z: number) => [x + y + z === 80, 6 * x + 8 * y + 10 * z === 560, x === 2 * y + z];
export function checkCafe(x: number, y: number, z: number): Check {
  const c = conds36(x, y, z);
  if (c.every(Boolean)) return { ok: true, message: "Conseguido: 50 kg del café de 6 €, 20 kg del de 8 € y 10 kg del de 10 €. La mezcla pesa 80 kg y cuesta 560 €." };
  const i = c.findIndex((v) => !v);
  return { ok: false, message: ["La mezcla tiene que pesar 80 kg.", `La mezcla cuesta ${es(6 * x + 8 * y + 10 * z)} € y tiene que costar 80 · 7 = 560 €.`, "Del primero tiene que haber el doble del segundo más el tercero."][i]! };
}
