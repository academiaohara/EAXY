/** Cálculos del Tema 3 (Planificación agregada): nivelar, perseguir, coste del plan, método tabular, RRP y turnos. */

const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Inventario al final de cada periodo: I = I anterior + producción − demanda. */
export function inventory(i0: number, production: readonly number[], demand: readonly number[]) {
  const out: number[] = [];
  let i = i0;
  demand.forEach((d, t) => {
    i = i + production[t]! - d;
    out.push(i);
  });
  return out;
}

/** Producción de una plantilla: obreros × unidades por obrero y día × días laborables. */
export const productionOf = (workers: readonly number[], days: readonly number[], rate: number) => workers.map((w, t) => w * rate * days[t]!);

/** Primer periodo (0, 1…) en que el inventario es negativo, o −1. */
export const firstShort = (inv: readonly number[]) => inv.findIndex((v) => v < -1e-9);

/**
 * Plantilla fija para nivelar. `average` reparte el total entre todos los días; `min` es la plantilla entera más
 * pequeña con la que el inventario nunca baja de 0 (la acumulada de producción cubre la acumulada de demanda).
 */
export function levelWorkforce(demand: readonly number[], days: readonly number[], rate: number, i0 = 0, iEnd = 0) {
  const average = (sum(demand) + iEnd - i0) / (rate * sum(days));
  let need = 0;
  let cumD = 0;
  let cumDays = 0;
  demand.forEach((d, t) => {
    cumD += d;
    cumDays += days[t]!;
    const extra = t === demand.length - 1 ? iEnd : 0;
    need = Math.max(need, (cumD + extra - i0) / (rate * cumDays));
  });
  return { average, min: Math.ceil(need - 1e-9) };
}

/** Perseguir la demanda: cada mes, los obreros justos (redondeados hacia arriba) para fabricar lo que se pide. */
export function chaseWorkforce(demand: readonly number[], days: readonly number[], rate: number) {
  return demand.map((d, t) => Math.ceil(d / (rate * days[t]!) - 1e-9));
}

/** Contrataciones y despidos al pasar de una plantilla a la siguiente (empezando por `w0`). */
export function hireFire(w0: number, workers: readonly number[]) {
  const hire: number[] = [];
  const fire: number[] = [];
  let prev = w0;
  for (const w of workers) {
    hire.push(Math.max(0, w - prev));
    fire.push(Math.max(0, prev - w));
    prev = w;
  }
  return { hire, fire };
}

export type CostRates = { wage: number; hire: number; fire: number; hold: number };

/** Coste de un plan con plantilla `workers`: salarios, contratar, despedir y mantener stock. */
export function planCost(c: CostRates, w0: number, workers: readonly number[], inv: readonly number[]) {
  const { hire, fire } = hireFire(w0, workers);
  const wages = sum(workers) * c.wage;
  const hiring = sum(hire) * c.hire;
  const firing = sum(fire) * c.fire;
  const holding = sum(inv.map((v) => Math.max(0, v))) * c.hold;
  return { hire, fire, wages, hiring, firing, holding, total: wages + hiring + firing + holding };
}

/**
 * Método tabular (what-if) con plantilla fija y dos familias. La familia A (la que se puede almacenar) se fabrica
 * para stock cuando sobran obreros, con un máximo por mes; la B, cuando faltan obreros, se subcontrata hasta un
 * máximo y el resto se deja sin servir. Todos los cálculos se redondean a centésimas, como en una hoja de cálculo.
 */
export type WhatIfData = {
  days: readonly number[];
  /** Necesidades netas de la familia que se subcontrata (B) y de la que se almacena (A). */
  needB: readonly number[];
  needA: readonly number[];
  workers: number;
  /** Unidades por obrero y día de cada familia. */
  rateA: number;
  rateB: number;
  maxStock: number;
  maxSub: number;
  cost: { stock: number; sub: number; short: number };
};

export function whatIf(d: WhatIfData) {
  const realA: number[] = [];
  const need: number[] = [];
  const stock: number[] = [];
  const lack: number[] = [];
  const sub: number[] = [];
  let prevStock = 0;
  d.days.forEach((days, t) => {
    const a = d.needA[t]! - prevStock;
    const w = r2(d.needB[t]! / (d.rateB * days) + a / (d.rateA * days));
    const spare = d.workers - w;
    const s = spare > 0 ? Math.min(d.maxStock, r2(spare * d.rateA * days)) : 0;
    const l = spare < 0 ? r2(-spare * d.rateB * days) : 0;
    realA.push(a);
    need.push(w);
    stock.push(s);
    lack.push(l);
    sub.push(Math.min(d.maxSub, l));
    prevStock = s;
  });
  const costStock = r2(sum(stock) * d.cost.stock);
  const costSub = r2(sum(sub) * d.cost.sub);
  const costShort = r2(sum(lack.map((l, t) => l - sub[t]!)) * d.cost.short);
  return { realA, need, stock, lack, sub, costStock, costSub, costShort, total: r2(costStock + costSub + costShort) };
}

/** Lista de recursos (RRP): consumo de la unidad media de cada línea según su mix, carga total y relación con lo disponible. */
export type RrpLine = { qty: number; families: readonly { mix: number; use: readonly number[] }[] };

export function rrp(lines: readonly RrpLine[], available: readonly number[]) {
  const perUnit = lines.map((l) => available.map((_, k) => r2(sum(l.families.map((f) => f.mix * (f.use[k] ?? 0))) * 1e4) / 1e4));
  const load = lines.map((l, j) => perUnit[j]!.map((u) => r2(u * l.qty)));
  const total = available.map((_, k) => r2(sum(load.map((row) => row[k]!))));
  const ratio = total.map((v, k) => r2(v / available[k]!));
  return { perUnit, load, total, ratio };
}

/**
 * Nivelar por turnos con cartera de trabajos (los coches que esperan): todo lo que entra, más la cartera inicial,
 * menos la que se acepta al final, repartido entre los turnos disponibles.
 */
export function levelShifts(b0: number, bEnd: number, received: readonly number[], shifts: readonly number[]) {
  const total = sum(received) + b0 - bEnd;
  const perShift = total / sum(shifts);
  const production = shifts.map((s) => s * perShift);
  const backlog: number[] = [];
  let b = b0;
  received.forEach((x, t) => {
    b = b + x - production[t]!;
    backlog.push(r2(b));
  });
  return { total, totalShifts: sum(shifts), perShift, production, backlog };
}

/** Perseguir por turnos: producción justa para la cartera deseada y trabajos por turno. */
export function chaseShifts(b0: number, desired: readonly number[], received: readonly number[], shifts: readonly number[]) {
  const production = received.map((x, t) => (t === 0 ? b0 : desired[t - 1]!) + x - desired[t]!);
  return { production, perShift: production.map((p, t) => r2(p / shifts[t]!)) };
}
