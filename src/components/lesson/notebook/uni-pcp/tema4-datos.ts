import { bestGrouping, groupingCost, gross, mrpItem, poqPeriods, type MrpInput } from "./mrp";
import type { BomNode } from "./mrptable";

/** Datos de las lecciones del Tema 6 (MRP) y corrección de su reto (propios, no de examen). */

export type Check = { ok: boolean; message: string };

/** Lección 1: P lleva 2 R y 1 S; S lleva 3 R. R aparece en los niveles 1 y 2. */
export const L1_BOM: BomNode = {
  name: "P",
  children: [
    { name: "R", qty: 2 },
    { name: "S", qty: 1, children: [{ name: "R", qty: 3 }, { name: "T", qty: 1 }] },
  ],
};
/** Explosión: lanzamientos de P y de S, y demanda externa de R como repuesto. */
export const L1_EXPLOSION = {
  lpP: [0, 20, 0, 30, 0, 10],
  lpS: [15, 0, 25, 0, 0, 0],
  extR: [0, 0, 10, 0, 0, 0],
} as const;
export const L1_NB_R = gross(
  [
    { lp: L1_EXPLOSION.lpP, qty: 2 },
    { lp: L1_EXPLOSION.lpS, qty: 3 },
  ],
  6,
  L1_EXPLOSION.extR,
);

/** Lección 2: un artículo con stock de seguridad, un pedido pendiente y dos periodos de suministro. */
export const L2_INPUT: MrpInput = { nb: [20, 40, 0, 60, 30, 50], pp: [0, 30], ex0: 50, ss: 10, lt: 2, rule: { kind: "L4L" } };
export const L2_ROW = mrpItem(L2_INPUT);
/** El mismo artículo con 10 de existencias y sin pedido pendiente: el primer lanzamiento llega tarde. */
export const L2_LATE_INPUT: MrpInput = { ...L2_INPUT, ex0: 10, pp: [] };
export const L2_LATE_ROW = mrpItem(L2_LATE_INPUT);

/** Lección 3: necesidades netas de 6 periodos, coste de lanzamiento 50 € y de posesión 1 € por unidad y periodo. */
export const L3 = { nn: [60, 20, 0, 90, 30, 50], cl: 50, ch: 1 } as const;
export const L3_POQ = poqPeriods(
  L3.nn.reduce((a: number, b: number) => a + b, 0),
  L3.nn.length,
  L3.cl,
  L3.ch,
);
const l3 = (rule: MrpInput["rule"]) => mrpItem({ nb: L3.nn, ex0: 0, ss: 0, lt: 0, rule });
export const L3_L4L = l3({ kind: "L4L" });
export const L3_POQ_ROW = l3({ kind: "POQ", periods: L3_POQ.periods });
export const L3_PP_ROW = l3({ kind: "PP", epp: L3.cl / L3.ch });

/** Reto de la lección 3: agrupar en lotes con el menor coste (la regla partes-período no da el mínimo). */
export const L3_CHALLENGE = { nn: [30, 15, 25, 40, 10, 35], cl: 45, ch: 1 } as const;
export const L3_BEST = bestGrouping(L3_CHALLENGE.nn, L3_CHALLENGE.cl, L3_CHALLENGE.ch);
/** Inicios de lote a partir de los cortes: un corte k separa el periodo k del k+1 (índices 1…5). */
export const startsFromCuts = (cuts: readonly number[]) => [0, ...[...cuts].sort((a, b) => a - b)];
export function checkL3(cuts: readonly number[]): Check {
  const c = groupingCost(L3_CHALLENGE.nn, startsFromCuts(cuts), L3_CHALLENGE.cl, L3_CHALLENGE.ch);
  if (c.total === L3_BEST.cost) return { ok: true, message: `${c.orders} lotes y ${c.total} €: es la agrupación más barata.` };
  if (c.orders === 1) return { ok: false, message: `Un solo lote cuesta ${c.total} €: guardar tanto tiempo sale caro. Corta en algún sitio.` };
  return { ok: false, message: `Esta agrupación cuesta ${c.total} €. Hay otra más barata: mira qué cortes ahorran más posesión que lanzamientos.` };
}

/** Lección 4: P (lote a lote, 1 periodo) y su componente C (×2, 2 periodos, stock de seguridad 10). */
export const L4_P_INPUT: MrpInput = { nb: [0, 30, 0, 40, 0, 25], ex0: 20, ss: 0, lt: 1, rule: { kind: "L4L" } };
export const L4_P = mrpItem(L4_P_INPUT);
export const L4_C_INPUT: MrpInput = { nb: gross([{ lp: L4_P.lp, qty: 2 }], 6), ex0: 30, ss: 10, lt: 2, rule: { kind: "L4L" } };
export const L4_C = mrpItem(L4_C_INPUT);
/** Coste de juntar los dos pedidos de C en uno (lanzar 120 €; poseer 0,5 € por unidad y periodo). */
export const L4_COST = { cl: 120, ch: 0.5 } as const;
export const L4_C_POQ = mrpItem({ ...L4_C_INPUT, rule: { kind: "POQ", periods: 3 } });
