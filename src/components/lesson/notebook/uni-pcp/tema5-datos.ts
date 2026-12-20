import { capacityLists, cpof, perUnit, resourceProfile, billOfLabor } from "./cap";

/** Datos de las lecciones del Tema 5 (Capacidad) y corrección de su reto (propios, no de examen). */

export type Check = { ok: boolean; message: string };

/** Lección 1: un centro a dos turnos de 8 h, 5 días; utilización 90 %, eficiencia 110 %. */
export const L1 = { T: 80, U: 0.9, E: 1.1, loads: [70, 85, 60, 78] } as const;

/** Lección 2 (CPOF): horas estándar por unidad, MPS de 4 semanas, histórico de horas y capacidades. */
export const L2 = {
  hours: [0.5, 1],
  mps: [
    [40, 60, 50, 30],
    [20, 30, 40, 25],
  ],
  history: [[300], [500], [200]],
  cap: [18, 30, 15],
} as const;
export const L2_CPOF = cpof(L2.hours, L2.mps, L2.history);

/** Lección 3 (Bill of Labor): producto P con un componente K (×2) y otro R (×1); minutos en C1 y C2. */
export const L3 = {
  items: [
    { name: "P", qty: 1, lot: 20, ops: [{ c: 0, s: 30, t: 4 }] },
    { name: "K", qty: 2, lot: 50, ops: [{ c: 1, s: 50, t: 3 }] },
    { name: "R", qty: 1, lot: 10, ops: [{ c: 0, s: 10, t: 1 }, { c: 1, s: 5, t: 1.5 }] },
  ],
} as const;
/** Minutos por unidad de cada artículo en C1 y C2. */
export const L3_UNIT = L3.items.map((it) => {
  const row = [0, 0];
  for (const op of it.ops) row[op.c]! += perUnit(op.s, op.t, it.lot);
  return row;
});
export const L3_BOL = billOfLabor(L3_UNIT, L3.items.map((it) => it.qty));

/** Lección 4 (listas de capacidad): dos productos, dos centros (horas), 4 semanas. */
export const L4 = {
  bol: [
    [2, 1],
    [1, 3],
  ],
  cap: [60, 70],
  mps: [
    [10, 15, 25, 10],
    [15, 15, 20, 10],
  ],
  step: 5,
} as const;
export const L4_LOAD = capacityLists(L4.bol, L4.mps);

/** Reto de la lección 4: adelantar unidades del MPS (de 5 en 5) hasta que todo quepa. */
export type Move = readonly [product: number, week: number];
export function applyMoves(moves: readonly Move[]): number[][] {
  const mps = L4.mps.map((row) => [...row]);
  for (const [p, t] of moves) {
    if (t < 1 || mps[p]![t]! < L4.step) continue;
    mps[p]![t]! -= L4.step;
    mps[p]![t - 1]! += L4.step;
  }
  return mps;
}
export function checkL4(moves: readonly Move[]): Check {
  const load = capacityLists(L4.bol, applyMoves(moves));
  const over: string[] = [];
  load.forEach((row, c) => row.forEach((v, t) => v > L4.cap[c]! && over.push(`WC${c + 1} en la semana ${t + 1}`)));
  if (moves.length === 0) return { ok: false, message: "Aún no has movido nada: en la semana 3 los dos centros pasan de su capacidad." };
  if (over.length) return { ok: false, message: `Todavía se pasa ${over.join(" y ")}. Adelanta unidades que carguen menos ese centro.` };
  return { ok: true, message: `Todo cabe con ${moves.length} adelantos y sin retrasar ninguna entrega.` };
}

/** Lección 5 (perfiles de recursos): P se monta en C2 en su semana y sus piezas pasan por C1 una semana antes. */
export const L5 = {
  mps: [[10, 20, 15, 25]],
  profile: [
    [
      { center: 0, offset: 1, hours: 2 },
      { center: 1, offset: 0, hours: 1 },
    ],
  ],
} as const;
export const L5_LISTS = capacityLists([[2, 1]], L5.mps);
export const L5_PROFILE = resourceProfile(L5.profile, L5.mps, 2);
