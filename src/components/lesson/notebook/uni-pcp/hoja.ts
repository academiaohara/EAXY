/**
 * Cálculos del Tema 8 (Excel y bases de datos) de Planificación y Control de la Producción: referencias de celda que
 * se mueven o no al arrastrar, búsquedas por tramos, simulación y letra del DNI.
 */

/** Referencia de celda: columna y fila desde 1, y si cada parte lleva «$». */
export type Ref = {
  col: number;
  row: number;
  absCol: boolean;
  absRow: boolean;
};

/** Letra de columna: 1 → A, 2 → B… (solo hasta la Z). */
export const colName = (c: number) => String.fromCharCode(64 + c);

/** Lee una referencia como «$B3» o «C$2». */
export function parseRef(s: string): Ref {
  const m = /^(\$?)([A-Z])(\$?)(\d+)$/.exec(s);
  if (!m) throw new Error(`Referencia no válida: ${s}`);
  return {
    absCol: m[1] === "$",
    col: m[2]!.charCodeAt(0) - 64,
    absRow: m[3] === "$",
    row: Number(m[4]),
  };
}

export const formatRef = (r: Ref) =>
  `${r.absCol ? "$" : ""}${colName(r.col)}${r.absRow ? "$" : ""}${r.row}`;

/** La referencia que queda al copiar la fórmula `dr` filas abajo y `dc` columnas a la derecha. */
export const shiftRef = (r: Ref, dr: number, dc: number): Ref => ({
  ...r,
  col: r.absCol ? r.col : r.col + dc,
  row: r.absRow ? r.row : r.row + dr,
});

/** Los cuatro modos de una referencia, en el orden en que los recorre F4: B3; $B$3; B$3; $B3. */
export const ANCHORS = [
  { absCol: false, absRow: false },
  { absCol: true, absRow: true },
  { absCol: false, absRow: true },
  { absCol: true, absRow: false },
] as const;
export const withAnchor = (r: Ref, mode: number): Ref => ({
  ...r,
  ...ANCHORS[mode]!,
});

/** Letra del DNI: el resto de dividir entre 23 indica la posición en esta lista. */
export const DNI_LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";
/** Resto sin RESIDUO(): n − 23 · REDONDEAR.MENOS(n/23; 0). */
export const dniRest = (n: number) => n - 23 * Math.trunc(n / 23);
export const dniLetter = (n: number) => DNI_LETTERS[dniRest(n)]!;

/** Distancia «Manhattan» entre dos puntos. */
export const manhattan = (
  a: readonly [number, number],
  b: readonly [number, number],
) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);

/** BUSCARV aproximada (último parámetro 1): el último límite que no pasa de v. Los límites van de menor a mayor. */
export function lookupApprox<T>(
  v: number,
  limits: readonly number[],
  values: readonly T[],
): T {
  let k = 0;
  for (let i = 0; i < limits.length; i++) if (limits[i]! <= v) k = i;
  return values[k]!;
}

/** Un periodo de la simulación de un producto perecedero: se vende lo que se pide, hasta lo fabricado; el resto se desecha. */
export type SimCosts = {
  price: number;
  fixed: number;
  variable: number;
  scrap: number;
  production: number;
};
export function simPeriod(c: SimCosts, demand: number) {
  const sold = Math.min(demand, c.production);
  const waste = c.production - sold;
  return {
    sold,
    waste,
    profit:
      c.price * sold - c.fixed - c.variable * c.production - c.scrap * waste,
  };
}

/** Media y desviación típica muestral. */
export function meanSd(v: readonly number[]) {
  const m = v.reduce((a, b) => a + b, 0) / v.length;
  const s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1));
  return { mean: m, sd: s };
}
