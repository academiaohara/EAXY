import {
  formatRef,
  lookupApprox,
  parseRef,
  shiftRef,
  withAnchor,
} from "./hoja";

/** Número con coma decimal y espacio de miles. */
const miles = (v: number) => {
  const [i, d] = String(Math.abs(v)).split(".");
  return (
    (v < 0 ? "−" : "") +
    i!.replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") +
    (d ? `,${d}` : "")
  );
};

/** Datos de las lecciones del Tema 8 (Excel y bases de datos). */

type Check = { ok: boolean; message: string };

// ── Lección 1: coste = horas · tarifa, con la fórmula en C3 arrastrada hasta F6 ──────────────────
/** Horas en B3:B6 y tarifas en C2:F2. */
export const HOURS = [2, 4, 5, 8] as const;
export const RATES = [10, 15, 20, 25] as const;
/** Las dos referencias de la fórmula de C3: =B3*C2. */
export const REF_HOURS = parseRef("B3");
export const REF_RATE = parseRef("C2");

/** Valor de una celda de la hoja (solo datos): null si la celda cae dentro de la tabla de resultados. */
function cellValue(col: number, row: number): number | null {
  if (col === 2 && row >= 3 && row <= 6) return HOURS[row - 3]!;
  if (row === 2 && col >= 3 && col <= 6) return RATES[col - 3]!;
  if (col >= 3 && col <= 6 && row >= 3 && row <= 6) return null;
  return 0;
}

/** Tabla que sale al arrastrar la fórmula con cada referencia en el modo elegido (0..3, ver `ANCHORS`). */
export function anchorGrid(modeHours: number, modeRate: number) {
  const a = withAnchor(REF_HOURS, modeHours);
  const b = withAnchor(REF_RATE, modeRate);
  return [0, 1, 2, 3].map((dr) =>
    [0, 1, 2, 3].map((dc) => {
      const ra = shiftRef(a, dr, dc);
      const rb = shiftRef(b, dr, dc);
      const va = cellValue(ra.col, ra.row);
      const vb = cellValue(rb.col, rb.row);
      const value = va === null || vb === null ? null : va * vb;
      return {
        formula: `=${formatRef(ra)}*${formatRef(rb)}`,
        value,
        ok: value === HOURS[dr]! * RATES[dc]!,
      };
    }),
  );
}
export const anchorFormula = (modeHours: number, modeRate: number) =>
  `=${formatRef(withAnchor(REF_HOURS, modeHours))}*${formatRef(withAnchor(REF_RATE, modeRate))}`;
export function checkAnchor(modeHours: number, modeRate: number): Check {
  const bad = anchorGrid(modeHours, modeRate)
    .flat()
    .filter((c) => !c.ok).length;
  if (bad === 0)
    return {
      ok: true,
      message: `Con ${anchorFormula(modeHours, modeRate)}, la columna de las horas y la fila de las tarifas quedan fijas, y las 16 celdas salen bien.`,
    };
  return {
    ok: false,
    message: `${bad} de las 16 celdas no salen bien. Mira qué parte de cada referencia no debe moverse al arrastrar.`,
  };
}

// ── Lección 3: la tabla de tramos de la simulación ───────────────────────────────────────────────
export const DEMANDS = [10000, 20000, 40000, 60000] as const;
export const PROBS = [0.1, 0.45, 0.3, 0.15] as const;
/** Límites inferiores correctos, en veinteavos: 0; 0,10; 0,55; 0,85. */
export const TRAMOS_TARGET = [0, 2, 11, 17] as const;
export const TRAMOS_START = [0, 5, 10, 15] as const;
export const tramoWidths = (lim: readonly number[]) =>
  lim.map((l, k) => ((k < lim.length - 1 ? lim[k + 1]! : 20) - l) / 20);
export const demandFor = (r: number, lim: readonly number[]) =>
  lookupApprox(
    r,
    lim.map((l) => l / 20),
    DEMANDS,
  );
export function checkTramos(lim: readonly number[]): Check {
  const w = tramoWidths(lim);
  const k = w.findIndex((v, i) => Math.abs(v - PROBS[i]!) > 1e-9);
  if (k < 0)
    return {
      ok: true,
      message:
        "Límites 0; 0,10; 0,55; 0,85: cada demanda sale con su probabilidad.",
    };
  return {
    ok: false,
    message: `La demanda de ${miles(DEMANDS[k]!)} sale un ${Math.round(w[k]! * 100)} % de las veces y debería salir un ${Math.round(PROBS[k]! * 100)} %.`,
  };
}

// ── Lección 5: tabla de notas con clave (curso; alumno) ──────────────────────────────────────────
export const NOTES_TABLE = {
  key: ["Cod_curso", "Cod_alumno"],
  fields: [
    { name: "Nombre_alumno", dep: "alumno" },
    { name: "Nombre_curso", dep: "curso" },
    { name: "Créditos", dep: "curso" },
    { name: "Nota", dep: "ambos" },
  ],
} as const;
export function checkNorm(selected: readonly boolean[]): Check {
  const wrong = NOTES_TABLE.fields.filter(
    (f, k) => selected[k] !== (f.dep !== "ambos"),
  );
  if (wrong.length === 0)
    return {
      ok: true,
      message:
        "Nombre_alumno depende solo del alumno, y Nombre_curso y Créditos solo del curso: los tres rompen la 2FN.",
    };
  const extra = wrong.find((f) => f.dep === "ambos");
  if (extra)
    return {
      ok: false,
      message: `${extra.name} necesita los dos campos de la clave: es de un alumno en un curso.`,
    };
  return {
    ok: false,
    message: `Falta algún campo: ${wrong[0]!.name} depende solo de una parte de la clave.`,
  };
}

// ── Lección 6: consulta de totales ───────────────────────────────────────────────────────────────
export const TOTALS = [
  "Agrupar por",
  "Suma",
  "Promedio",
  "Cuenta",
  "Donde",
] as const;
export const QUERY_COLUMNS = [
  { field: "Tienda", table: "Tiendas", criteria: "", answer: 0 },
  { field: "Importe", table: "Tickets", criteria: "", answer: 1 },
  { field: "Provincia", table: "Tiendas", criteria: 'Como "A*"', answer: 4 },
] as const;
export const QUERY_START = [0, 0, 0] as const;
export function checkQuery(choice: readonly number[]): Check {
  const k = QUERY_COLUMNS.findIndex((c, i) => choice[i] !== c.answer);
  if (k < 0)
    return {
      ok: true,
      message:
        "Agrupa por tienda, suma los importes y usa la provincia solo para filtrar.",
    };
  const c = QUERY_COLUMNS[k]!;
  const hint =
    c.field === "Tienda"
      ? "Se quiere una fila por tienda."
      : c.field === "Importe"
        ? "Se pide el total de ventas, no la media ni cuántas hay."
        : "La provincia solo filtra; con «Agrupar por» saldría también como columna.";
  return { ok: false, message: `Revisa la fila Total de ${c.field}: ${hint}` };
}
