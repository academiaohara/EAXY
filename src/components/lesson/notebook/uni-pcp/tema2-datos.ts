import { chaseWorkforce, firstShort, inventory, levelWorkforce, planCost, productionOf, rrp, whatIf } from "./agregado";

/** Datos de las lecciones del Tema 3 (Planificación agregada) y corrección de sus retos (propios, no de examen). */

export type Check = { ok: boolean; message: string };

/** Lecciones 3 y 4: una familia, seis meses, 10 unidades por obrero y día, sin stock inicial y 12 obreros de partida. */
export const L2 = {
  demand: [2200, 2600, 3400, 3000, 1800, 1600],
  days: [20, 20, 22, 20, 21, 19],
  rate: 10,
  w0: 12,
} as const;
export const L2_LEVEL = levelWorkforce(L2.demand, L2.days, L2.rate);
/** Inventario con una plantilla fija de `w` obreros. */
export const levelInventory = (w: number) => inventory(0, productionOf(L2.demand.map(() => w), L2.days, L2.rate), L2.demand);
export const L2_AVG_INV = levelInventory(12);
export const L2_LEVEL_INV = levelInventory(L2_LEVEL.min);
export const L2_CHASE = chaseWorkforce(L2.demand, L2.days, L2.rate);
export const L2_CHASE_INV = inventory(0, productionOf(L2_CHASE, L2.days, L2.rate), L2.demand);

/** Demanda acumulada (lo que se habrá vendido al final de cada mes). */
export const cumulative = (v: readonly number[]) => v.reduce<number[]>((acc, x) => [...acc, (acc.at(-1) ?? 0) + x], []);

/** Reto de la lección 3: la plantilla fija más pequeña sin roturas. */
export const CH2 = { min: 8, max: 18 } as const;
export function checkCh2(w: number): Check {
  const inv = levelInventory(w);
  const k = firstShort(inv);
  if (k >= 0) return { ok: false, message: `Con ${w} obreros, a final del mes ${k + 1} faltan ${-inv[k]!} unidades.` };
  if (w > L2_LEVEL.min) return { ok: false, message: `No falta nada, pero con ${w - 1} obreros tampoco faltaría: sobra stock.` };
  return { ok: true, message: `${w} obreros: el stock no baja de 0 en ningún mes, y con ${w - 1} sí bajaría.` };
}

/** Lección 4: costes. */
export const L3 = { wage: 2000, hire: 1500, fire: 2500, hold: 2 } as const;
export const L3_LEVEL_COST = planCost(L3, L2.w0, L2.demand.map(() => L2_LEVEL.min), L2_LEVEL_INV);
export const L3_CHASE_COST = planCost(L3, L2.w0, L2_CHASE, L2_CHASE_INV);
/** Reto de la lección 4: un plan mixto sin roturas que cueste como mucho esto. */
export const CH3 = { budget: 170000, min: 6, max: 18 } as const;
export const CH3_EXAMPLE = [12, 13, 15, 15, 9, 9] as const;
export const mixedPlan = (workers: readonly number[]) => {
  const inv = inventory(0, productionOf(workers, L2.days, L2.rate), L2.demand);
  return { inv, cost: planCost(L3, L2.w0, workers, inv) };
};
export function checkCh3(workers: readonly number[]): Check {
  const { inv, cost } = mixedPlan(workers);
  const k = firstShort(inv);
  if (k >= 0) return { ok: false, message: `A final del mes ${k + 1} faltan ${-inv[k]!} unidades: sube la plantilla de ese mes o de los anteriores.` };
  const total = cost.total.toLocaleString("es-ES");
  if (cost.total > CH3.budget) return { ok: false, message: `Sin roturas, pero cuesta ${total} €: pasa de ${CH3.budget.toLocaleString("es-ES")} €.` };
  return { ok: true, message: `Plan mixto sin roturas por ${total} €, más barato que nivelar o perseguir.` };
}

/** Lección 5: método tabular con dos familias, tres meses y 3 obreros. */
export const L4 = {
  days: [20, 20, 20],
  needB: [6000, 14000, 8000],
  needA: [6000, 7100, 5000],
  workers: 3,
  rateA: 200,
  rateB: 400,
  maxStock: 1500,
  maxSub: 600,
  cost: { stock: 0.5, sub: 0.2, short: 0.4 },
} as const;
export const L4_PLAN = whatIf(L4);

/** Lección 6: lista de recursos con dos líneas y dos recursos (horas de mano de obra y de prensa). */
export const L5 = {
  lines: [
    { name: "Línea 1", qty: 1000, families: [{ mix: 0.5, use: [0.4, 0.2] }, { mix: 0.3, use: [0.6, 0] }, { mix: 0.2, use: [1, 0.5] }] },
    { name: "Línea 2", qty: 500, families: [{ mix: 0.6, use: [1, 0.4] }, { mix: 0.4, use: [0.5, 0] }] },
  ],
  resources: ["Mano de obra", "Prensa"],
  available: [1200, 300],
} as const;
export const L5_RRP = rrp(L5.lines, L5.available);

/**
 * Lección 1 (sistemas jerárquicos): el plan agregado da 480 unidades a una familia de tres artículos cuya previsión
 * suma 600. Se desagrega en proporción a la previsión de cada artículo.
 */
export const DIS = {
  family: 480,
  items: [
    { name: "Artículo A", demand: 200 },
    { name: "Artículo B", demand: 100 },
    { name: "Artículo C", demand: 300 },
  ],
  step: 20,
  max: 400,
  start: [160, 160, 160],
} as const;
export const DIS_TOTAL = DIS.items.reduce((s, i) => s + i.demand, 0);
export const DIS_SHARE = DIS.items.map((i) => (DIS.family * i.demand) / DIS_TOTAL);
export function checkDis(x: readonly number[]): Check {
  const sum = x.reduce((a, b) => a + b, 0);
  if (sum !== DIS.family) return { ok: false, message: `Entre los tres suman ${sum}; el plan de la familia es ${DIS.family}.` };
  const k = x.findIndex((v, i) => v !== DIS_SHARE[i]);
  if (k >= 0) {
    const i = DIS.items[k]!;
    return { ok: false, message: `Suman ${DIS.family}, pero no en proporción: ${i.name.toLowerCase()} es el ${Math.round((i.demand / DIS_TOTAL) * 100)} % de la previsión.` };
  }
  return { ok: true, message: `Cada artículo recibe el ${Math.round((DIS.family / DIS_TOTAL) * 100)} % de su previsión y la familia cumple su plan de ${DIS.family}.` };
}
