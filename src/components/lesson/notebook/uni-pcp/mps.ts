/** Cálculos del Tema 4 (MPS y ATP): programa maestro, disponible para prometer, MPS de dos niveles y cartera de pedidos. */

export type MpsLot = { kind: "mult"; q: number } | { kind: "min"; q: number };

/**
 * Demanda con la que se calcula el MPS: dentro del DTF (periodos 1…dtf) solo cuentan los pedidos en firme; después,
 * lo mayor entre previsión y pedidos.
 */
export function mpsDemand(forecast: readonly number[], firm: readonly number[] = [], dtf = 0): number[] {
  return forecast.map((f, t) => (t < dtf ? (firm[t] ?? 0) : Math.max(f, firm[t] ?? 0)));
}

/** Cantidad del MPS para cubrir `need`: múltiplo del lote o, como poco, el lote mínimo. */
export const lotFor = (need: number, lot: MpsLot) => (lot.kind === "mult" ? Math.ceil(need / lot.q - 1e-9) * lot.q : Math.max(need, lot.q));

export type MpsRow = {
  demand: number[];
  inv: number[];
  /** Cantidad que termina (se recibe) en cada periodo. */
  mps: number[];
  /** Cantidad que se empieza, `lt` periodos antes de terminarla. */
  start: number[];
};

/** MPS de un artículo: se fabrica justo cuando el inventario no cubre la demanda, sin bajar nunca de 0. */
export function mpsItem({ demand, i0, lot, lt = 0 }: { demand: readonly number[]; i0: number; lot: MpsLot; lt?: number }): MpsRow {
  const n = demand.length;
  const inv = Array.from({ length: n }, () => 0);
  const mps = Array.from({ length: n }, () => 0);
  const start = Array.from({ length: n }, () => 0);
  let prev = i0;
  for (let t = 0; t < n; t += 1) {
    const need = demand[t]! - prev;
    if (need > 0) {
      mps[t] = lotFor(need, lot);
      if (t - lt >= 0) start[t - lt] = mps[t]!;
    }
    inv[t] = prev + mps[t]! - demand[t]!;
    prev = inv[t]!;
  }
  return { demand: [...demand], inv, mps, start };
}

/**
 * ATP: en el periodo 1 y en cada periodo con MPS, lo producido (más el inventario inicial en el 1) menos los pedidos
 * en firme hasta el siguiente MPS. `raw` es el cálculo directo; `atp` corrige de atrás adelante los negativos con los
 * ATP anteriores. `null` en los periodos sin ATP.
 */
export function atp(i0: number, mps: readonly number[], firm: readonly number[]) {
  const n = mps.length;
  const at = mps.flatMap((m, t) => (t === 0 || m > 0 ? [t] : []));
  const raw: (number | null)[] = Array.from({ length: n }, () => null);
  at.forEach((t, k) => {
    const end = at[k + 1] ?? n;
    let orders = 0;
    for (let s = t; s < end; s += 1) orders += firm[s] ?? 0;
    raw[t] = (t === 0 ? i0 : 0) + mps[t]! - orders;
  });
  const fixed = [...raw];
  let debt = 0;
  for (let k = at.length - 1; k >= 0; k -= 1) {
    const t = at[k]!;
    const v = fixed[t]! - debt;
    fixed[t] = Math.max(0, v);
    debt = v < 0 ? -v : 0;
  }
  return { raw, atp: fixed, short: debt };
}

/**
 * Previsión de una opción en el MPS de dos niveles: su porcentaje de lo que aún no está vendido de las partes comunes
 * (previsión menos pedidos), redondeado hacia arriba; dentro del DTF, 0.
 */
export function optionForecast(forecast: readonly number[], firm: readonly number[], share: number, dtf = 0): number[] {
  return forecast.map((f, t) => (t < dtf ? 0 : Math.max(0, Math.ceil(share * Math.max(0, f - (firm[t] ?? 0)) - 1e-9))));
}

/** MPS de una opción: la demanda es la previsión de la opción más sus propios pedidos en firme. */
export function optionMps({ forecast, firm, i0, lot, lt = 0 }: { forecast: readonly number[]; firm: readonly number[]; i0: number; lot: MpsLot; lt?: number }) {
  return mpsItem({ demand: forecast.map((f, t) => f + (firm[t] ?? 0)), i0, lot, lt });
}

/** Cartera de pedidos (backlog): B = B anterior + previsión − producción. */
export function backlog(b0: number, forecast: readonly number[], production: readonly number[]) {
  const out: number[] = [];
  let b = b0;
  forecast.forEach((d, t) => {
    b = b + d - production[t]!;
    out.push(b);
  });
  return out;
}

/** Nivelación: el mismo ritmo cada día laborable, para terminar con la cartera `target`. */
export function levelPlan(b0: number, target: number, forecast: readonly number[], days: readonly number[]) {
  const total = forecast.reduce((a, b) => a + b, 0) + b0 - target;
  const totalDays = days.reduce((a, b) => a + b, 0);
  const rate = total / totalDays;
  const production = days.map((d) => d * rate);
  return { total, totalDays, rate, production, backlog: backlog(b0, forecast, production) };
}

/** Caza de la demanda: en cada periodo se produce lo justo para dejar la cartera deseada. P = D + B anterior − B deseada. */
export function chasePlan(b0: number, desired: readonly number[], forecast: readonly number[]) {
  const production = forecast.map((d, t) => d + (t === 0 ? b0 : desired[t - 1]!) - desired[t]!);
  return { production, backlog: backlog(b0, forecast, production) };
}

/** Coste de cambiar el ritmo de producción: por hora que sube y por hora que baja. */
export function changeCost(p0: number, production: readonly number[], up: number, down: number) {
  let prev = p0;
  return production.reduce((sum, p) => {
    const d = p - prev;
    prev = p;
    return sum + (d > 0 ? d * up : -d * down);
  }, 0);
}
