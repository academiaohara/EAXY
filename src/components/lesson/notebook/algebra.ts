import { clone, mat, q, qAdd, qMul, type Mat } from "../anim/matrices";

export type Matrix2 = [[number, number], [number, number]];
export type RowOperation =
  | { kind: "swap"; target: number; source: number }
  | { kind: "scale"; target: number; factor: number }
  | { kind: "add"; target: number; source: number; factor: number };

export function bounded(
  value: unknown,
  fallback: number,
  min: number,
  max: number,
): number {
  return typeof value === "number" && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;
}

const object = (value: unknown): Record<string, unknown> =>
  value && typeof value === "object" ? (value as Record<string, unknown>) : {};

export const INITIAL_PYTHAGORAS = { a: 3, b: 4, challengeA: 3, challengeB: 4 };
export type PythagorasState = typeof INITIAL_PYTHAGORAS;

export function pythagoras(a: number, b: number) {
  return {
    a,
    b,
    c: Math.hypot(a, b),
    areaA: a * a,
    areaB: b * b,
    areaC: a * a + b * b,
  };
}

export function validatePythagorasState(value: unknown): PythagorasState {
  const v = object(value);
  return {
    a: bounded(v.a, 3, 0.5, 12),
    b: bounded(v.b, 4, 0.5, 12),
    challengeA: bounded(v.challengeA, 3, 0.5, 12),
    challengeB: bounded(v.challengeB, 4, 0.5, 12),
  };
}

export function checkPythagorasChallenge(
  a: number,
  b: number,
): { correct: boolean; reason: string } {
  const { c } = pythagoras(a, b);
  const area = (a * b) / 2;
  const lengthOK = Math.abs(c - 13) <= 0.04;
  const areaOK = Math.abs(area - 30) <= 0.1;
  return {
    correct: lengthOK && areaOK,
    reason:
      lengthOK && areaOK
        ? "La hipotenusa mide 13 y el área del triángulo es 30. Se cumplen las dos condiciones a la vez."
        : !lengthOK
          ? `La hipotenusa aún no mide 13. Ajusta los catetos: sus cuadrados deben sumar 169.`
          : "La hipotenusa ya mide 13, pero el área no es 30. Mantén la suma de cuadrados y cambia la proporción de los catetos.",
  };
}

export function matrixProduct2(a: Matrix2, b: Matrix2): Matrix2 {
  return a.map((row) => [
    row[0] * b[0][0] + row[1] * b[1][0],
    row[0] * b[0][1] + row[1] * b[1][1],
  ]) as Matrix2;
}

export const determinant2 = (a: Matrix2): number =>
  a[0][0] * a[1][1] - a[0][1] * a[1][0];

export function checkMatrixChallenge(basis: Matrix2): {
  correct: boolean;
  reason: string;
} {
  const determinant = determinant2(basis);
  const firstOK = basis[0][0] > 0 && Math.abs(basis[1][0]) <= 1e-10;
  const correct = firstOK && Math.abs(determinant + 2) <= 1e-9;
  return {
    correct,
    reason: correct
      ? "Construcción válida: u está en el semieje x positivo y el determinante vale −2. El área es 2 y la orientación se invierte."
      : !firstOK
        ? "Lleva u al eje x, a la derecha del origen. Después podrás ajustar v para controlar el área y la orientación."
        : determinant >= 0
          ? "La primera columna cumple la condición. Ahora cambia v al otro lado de u para que la orientación se invierta."
          : "La orientación ya está invertida. Ajusta la altura de v o la longitud de u hasta que el determinante sea −2.",
  };
}

/** Nonzero scaling, row swap and adding a different row preserve the solution set. */
export function applyRowOperation(m: Mat, op: RowOperation): Mat | null {
  if (!Number.isInteger(op.target) || op.target < 0 || op.target >= m.length)
    return null;
  if (
    op.kind !== "scale" &&
    (!Number.isInteger(op.source) ||
      op.source < 0 ||
      op.source >= m.length ||
      op.source === op.target)
  )
    return null;
  if (
    op.kind !== "swap" &&
    (!Number.isFinite(op.factor) ||
      Math.abs(op.factor) > 10 ||
      (op.kind === "scale" && op.factor === 0))
  )
    return null;
  const next = clone(m);
  if (op.kind === "swap") {
    [next[op.target], next[op.source]] = [next[op.source]!, next[op.target]!];
  } else {
    const factor = q(Math.round(op.factor * 100), 100);
    if (op.kind === "scale" && factor.n === 0) return null;
    next[op.target] = next[op.target]!.map((entry, column) =>
      op.kind === "scale"
        ? qMul(entry, factor)
        : qAdd(entry, qMul(factor, next[op.source]![column]!)),
    );
  }
  return next.every((row) =>
    row.every(
      (entry) =>
        Number.isSafeInteger(entry.n) &&
        Number.isSafeInteger(entry.d) &&
        Math.abs(entry.n) <= 1_000_000 &&
        entry.d <= 1_000_000,
    ),
  )
    ? next
    : null;
}

export const INITIAL_GAUSS = [
  [0, 2, 4],
  [1, 1, 3],
];
export const INITIAL_MATRICES = {
  a: [
    [1, 2],
    [0, 1],
  ] as Matrix2,
  b: [
    [2, 0],
    [1, 3],
  ] as Matrix2,
  basis: [
    [2, 1],
    [0, 1],
  ] as Matrix2,
  practiceBasis: [
    [1, 0],
    [0, 1],
  ] as Matrix2,
  operations: [] as RowOperation[],
  row: 0,
  column: 0,
  target: 1,
  factor: -1,
  gaussError: false,
  gaussMessage:
    "Arrastra una fila sobre la otra para intercambiarlas, o usa el botón de intercambio.",
};
export type MatricesState = typeof INITIAL_MATRICES;

function validMatrix(value: unknown, fallback: Matrix2, max = 5): Matrix2 {
  const rows = Array.isArray(value) ? value : [];
  return fallback.map((row, i) =>
    row.map(
      (entry, j) =>
        Math.round(
          bounded(
            Array.isArray(rows[i]) ? rows[i][j] : undefined,
            entry,
            -max,
            max,
          ) * 100,
        ) / 100,
    ),
  ) as Matrix2;
}

export function validateMatricesState(value: unknown): MatricesState {
  const v = object(value);
  let m = mat(INITIAL_GAUSS);
  const operations: RowOperation[] = [];
  if (Array.isArray(v.operations))
    for (const candidate of v.operations.slice(0, 40)) {
      const op = object(candidate);
      if (
        (op.kind !== "swap" && op.kind !== "add" && op.kind !== "scale") ||
        typeof op.target !== "number"
      )
        continue;
      const rowOperation = op as RowOperation;
      const next = applyRowOperation(m, rowOperation);
      if (next) {
        operations.push(rowOperation);
        m = next;
      }
    }
  return {
    a: validMatrix(v.a, INITIAL_MATRICES.a),
    b: validMatrix(v.b, INITIAL_MATRICES.b),
    basis: validMatrix(v.basis, INITIAL_MATRICES.basis, 2.5),
    practiceBasis: validMatrix(
      v.practiceBasis,
      INITIAL_MATRICES.practiceBasis,
      2.5,
    ),
    operations,
    row: Math.round(bounded(v.row, 0, 0, 1)),
    column: Math.round(bounded(v.column, 0, 0, 1)),
    target: Math.round(bounded(v.target, 1, 0, 1)),
    factor: Math.round(bounded(v.factor, -1, -5, 5) * 100) / 100,
    gaussError: v.gaussError === true,
    gaussMessage:
      typeof v.gaussMessage === "string"
        ? v.gaussMessage.slice(0, 240)
        : INITIAL_MATRICES.gaussMessage,
  };
}
