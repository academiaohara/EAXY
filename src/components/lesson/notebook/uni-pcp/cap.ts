/** Cálculos del Tema 5 (Capacidad): capacidad disponible, CPOF, Bill of Labor, listas de capacidad y perfiles de recursos. */

/** Capacidad disponible en horas estándar: C = T · U · E. */
export const capacity = (T: number, U: number, E: number) => T * U * E;

/** Tiempo por unidad de una operación con su preparación repartida en el lote: s / lote + t. */
export const perUnit = (setup: number, unit: number, lot: number) => setup / lot + unit;

/**
 * Bill of Labor de un producto: minutos (u horas) por unidad en cada centro, sumando lo de cada componente por su
 * multiplicidad. `ops[k]` son los tiempos por unidad del artículo k en cada centro; `qty[k]`, cuántos lleva el producto.
 */
export function billOfLabor(ops: readonly (readonly number[])[], qty: readonly number[]): number[] {
  const centers = ops[0]!.length;
  return Array.from({ length: centers }, (_, c) => ops.reduce((sum, row, k) => sum + qty[k]! * row[c]!, 0));
}

/** Listas de capacidad: carga[c][t] = Σ_p BoL[p][c] · MPS[p][t]. */
export function capacityLists(bol: readonly (readonly number[])[], mps: readonly (readonly number[])[]): number[][] {
  const centers = bol[0]!.length;
  const periods = mps[0]!.length;
  return Array.from({ length: centers }, (_, c) =>
    Array.from({ length: periods }, (_, t) => bol.reduce((sum, row, p) => sum + row[c]! * mps[p]![t]!, 0)),
  );
}

/** CPOF: carga total del taller (h* por unidad · MPS) repartida según el peso histórico de cada centro. */
export function cpof(perUnitTotal: readonly number[], mps: readonly (readonly number[])[], history: readonly (readonly number[])[]) {
  const periods = mps[0]!.length;
  const total = Array.from({ length: periods }, (_, t) => mps.reduce((sum, row, p) => sum + perUnitTotal[p]! * row[t]!, 0));
  const sums = history.map((row) => row.reduce((a, b) => a + b, 0));
  const all = sums.reduce((a, b) => a + b, 0);
  const share = sums.map((s) => s / all);
  return { total, share, load: share.map((s) => total.map((v) => v * s)) };
}

/** Perfil de recursos: la carga de cada producto se adelanta tantos periodos como indica su desfase. */
export function resourceProfile(
  profile: readonly (readonly { center: number; offset: number; hours: number }[])[],
  mps: readonly (readonly number[])[],
  centers: number,
): number[][] {
  const periods = mps[0]!.length;
  const load = Array.from({ length: centers }, () => Array.from({ length: periods }, () => 0));
  profile.forEach((ops, p) =>
    mps[p]!.forEach((units, t) => {
      for (const op of ops) {
        const at = t - op.offset;
        if (at >= 0) load[op.center]![at]! += units * op.hours;
      }
    }),
  );
  return load;
}

/** Redondeo para comparar y escribir. */
export const round = (v: number, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
