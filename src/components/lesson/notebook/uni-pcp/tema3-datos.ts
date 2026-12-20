import { atp, chasePlan, changeCost, levelPlan, mpsDemand, mpsItem, optionForecast, optionMps, type MpsLot } from "./mps";

/** Datos de las lecciones del Tema 4 (MPS y ATP) y corrección de su reto (propios, no de examen). */

export type Check = { ok: boolean; message: string };

/** Lección 1: previsión de 6 semanas, 60 en stock y lotes de 100. */
export const L1 = { demand: [50, 70, 40, 60, 80, 30], i0: 60, lot: { kind: "mult", q: 100 } as MpsLot } as const;
export const L1_ROW = mpsItem(L1);
/** Lo mismo con una semana de fabricación: se empieza una semana antes. */
export const L1_LT_ROW = mpsItem({ ...L1, lt: 1 });

/** Lección 2: previsión plana, pedidos en firme y barrera de demanda de 2 semanas. */
export const L2 = { forecast: [60, 60, 60, 60, 60, 60], firm: [70, 45, 30, 65, 20, 0], dtf: 2, i0: 40, lot: { kind: "mult", q: 100 } as MpsLot } as const;
export const L2_NO_DTF = mpsDemand(L2.forecast, L2.firm, 0);
export const L2_DEMAND = mpsDemand(L2.forecast, L2.firm, L2.dtf);
export const L2_ROW = mpsItem({ demand: L2_DEMAND, i0: L2.i0, lot: L2.lot });

/** Reto de la lección 2: construir el MPS pulsando las celdas (cada pulsación suma un lote de 60; la tercera lo vacía). */
export const CH = { forecast: [40, 40, 40, 40, 40, 40], firm: [35, 50, 20, 45, 10, 0], dtf: 2, i0: 30, lot: 60, max: 2 } as const;
export const CH_DEMAND = mpsDemand(CH.forecast, CH.firm, CH.dtf);
export const CH_ROW = mpsItem({ demand: CH_DEMAND, i0: CH.i0, lot: { kind: "mult", q: CH.lot } });
/** Inventario proyectado con los lotes que ha puesto el alumno (número de lotes por semana). */
export function chInventory(lots: readonly number[]) {
  const inv: number[] = [];
  let prev: number = CH.i0;
  CH_DEMAND.forEach((d, t) => {
    prev = prev + (lots[t] ?? 0) * CH.lot - d;
    inv.push(prev);
  });
  return inv;
}
export function checkCh(lots: readonly number[]): Check {
  const inv = chInventory(lots);
  const neg = inv.findIndex((v) => v < 0);
  if (neg >= 0) return { ok: false, message: `En la semana ${neg + 1} el inventario queda en ${inv[neg]}: falta producir antes.` };
  const target = CH_ROW.mps.map((m) => m / CH.lot);
  const first = target.findIndex((m, t) => (lots[t] ?? 0) !== m);
  if (first < 0) return { ok: true, message: `Nunca falta y no se fabrica antes de tiempo: ${target.reduce((a, b) => a + b, 0)} lotes.` };
  return { ok: false, message: `Nada falta, pero en la semana ${first + 1} se fabrica antes de hacer falta o de más: el MPS solo fabrica cuando el inventario no llega.` };
}

/** Lección 3: ATP del MPS de la lección 1 con unos pedidos en firme; después, un pedido grande que no cabe. */
export const L3_FIRM = [45, 40, 30, 25, 20, 5];
export const L3_ATP = atp(L1.i0, L1_ROW.mps, L3_FIRM);
export const L3_FIRM_BIG = [45, 40, 30, 120, 20, 5];
export const L3_ATP_BIG = atp(L1.i0, L1_ROW.mps, L3_FIRM_BIG);

/** Lección 4: MPS de dos niveles; partes comunes con DTF 2 y una opción del 30 %. */
export const L4 = {
  forecast: [100, 100, 100, 100, 100],
  firm: [90, 70, 40, 20, 5],
  dtf: 2,
  i0: 60,
  lot: { kind: "mult", q: 100 } as MpsLot,
  share: 0.3,
  optFirm: [30, 20, 5, 0, 0],
  optI0: 15,
  optLot: { kind: "mult", q: 40 } as MpsLot,
} as const;
export const L4_COMMON = mpsItem({ demand: mpsDemand(L4.forecast, L4.firm, L4.dtf), i0: L4.i0, lot: L4.lot });
export const L4_COMMON_ATP = atp(L4.i0, L4_COMMON.mps, L4.firm);
export const L4_OPT_FORECAST = optionForecast(L4.forecast, L4.firm, L4.share, L4.dtf);
export const L4_OPT = optionMps({ forecast: L4_OPT_FORECAST, firm: L4.optFirm, i0: L4.optI0, lot: L4.optLot });

/** Lección 5: cartera de 120 h, previsión en horas de 4 meses y días laborables. */
export const L5 = { b0: 120, target: 80, forecast: [90, 110, 100, 120], days: [20, 18, 22, 20], desired: [110, 100, 90, 80], p0: 100, up: 15, down: 10 } as const;
export const L5_LEVEL = levelPlan(L5.b0, L5.target, L5.forecast, L5.days);
export const L5_CHASE = chasePlan(L5.b0, L5.desired, L5.forecast);
export const L5_CHASE_COST = changeCost(L5.p0, L5_CHASE.production, L5.up, L5.down);
