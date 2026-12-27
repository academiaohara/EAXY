import {
  assignCost, bestAssignment, bestOf, feasibleLoad, flowShop, loads, measures, setupTotal,
  type Job, type LoadData, type Route,
} from "./seq";

/** Datos de las lecciones del Tema 7 y corrección de sus retos (propios, no de examen). */

/** Lección 1: cuatro trabajos con llegada y fecha de entrega, en el orden J1–J2–J3–J4. */
export const L1_JOBS: Job[] = [
  { t: 3, r: 0, d: 5 },
  { t: 2, r: 1, d: 4 },
  { t: 2, r: 0, d: 12 },
  { t: 1, r: 8, d: 8 },
];

/** Lección 2: cinco trabajos para comparar reglas (tiempo, entrega y peso). */
export const L2_JOBS: Job[] = [
  { t: 4, d: 9, w: 1 },
  { t: 2, d: 5, w: 2 },
  { t: 6, d: 14, w: 3 },
  { t: 3, d: 7, w: 1 },
  { t: 5, d: 18, w: 2 },
];

/** Lección 2: seis trabajos para Moore-Hodgson (EDD deja 4 retrasados; el mínimo es 2). */
export const L2_MH: Job[] = [
  { t: 4, d: 6 },
  { t: 3, d: 7 },
  { t: 5, d: 9 },
  { t: 2, d: 10 },
  { t: 6, d: 12 },
  { t: 3, d: 13 },
];

/** Reto de la lección 2: el menor número de trabajos retrasados (mínimo 2; SPT deja 3 y EDD 5). */
export const L2_CHALLENGE: Job[] = [
  { t: 3, d: 5 },
  { t: 4, d: 6 },
  { t: 2, d: 8 },
  { t: 6, d: 10 },
  { t: 3, d: 13 },
  { t: 2, d: 14 },
];

export type Check = { ok: boolean; message: string };

export function checkL2(seq: number[]): Check {
  if (seq.length < L2_CHALLENGE.length) return { ok: false, message: "Faltan trabajos por programar: pásalos todos a la máquina." };
  const late = measures(L2_CHALLENGE, seq).late;
  const best = bestOf(L2_CHALLENGE.length, (s) => measures(L2_CHALLENGE, s).late);
  if (late === best) return { ok: true, message: `Solo llegan tarde ${late} trabajos: no se puede hacer con menos.` };
  return {
    ok: false,
    message: `Llegan tarde ${late} trabajos. Sigue el orden de entrega y, cuando uno llegue tarde, manda al final el más largo de los programados hasta él.`,
  };
}

/** Lección 3: lotes contra almacén (ejemplo de ROT y ratio crítico). */
export const L3_PRODUCTS = [
  { lot: 300, stock: 135, demand: 30, make: 2.64 },
  { lot: 50, stock: 35, demand: 5, make: 2.3 },
  { lot: 450, stock: 235, demand: 75, make: 1.82 },
];

/** Lección 4: preparaciones entre cuatro trabajos (S[a][b]: de a a b, en minutos). */
export const L4_SETUP = [
  [0, 3, 6, 2],
  [4, 0, 2, 5],
  [5, 3, 0, 4],
  [3, 6, 1, 0],
];

/** Reto de la lección 4: cinco trabajos; el mínimo de preparaciones es 9. */
export const L4_CHALLENGE = [
  [0, 2, 7, 4, 6],
  [5, 0, 3, 8, 2],
  [6, 4, 0, 2, 5],
  [3, 7, 5, 0, 4],
  [2, 5, 6, 3, 0],
];

export function checkL4(seq: number[]): Check {
  if (seq.length < L4_CHALLENGE.length) return { ok: false, message: "Faltan trabajos: programa los cinco." };
  const total = setupTotal(L4_CHALLENGE, seq);
  const best = bestOf(L4_CHALLENGE.length, (s) => setupTotal(L4_CHALLENGE, s));
  if (total === best) return { ok: true, message: `${total} minutos de preparación: es el mínimo posible.` };
  return { ok: false, message: `Suman ${total} minutos de preparación. Prueba a empezar por otro trabajo y pasa siempre al más barato que quede.` };
}

/** Lección 5: Johnson con cinco trabajos (M1; M2). */
export const L5_JOBS = [
  [4, 6],
  [7, 3],
  [2, 5],
  [6, 6],
  [5, 2],
];

/** Lección 5: tres máquinas con la central dominada. */
export const L5_THREE = [
  [6, 2, 5],
  [4, 1, 7],
  [8, 3, 3],
  [5, 2, 6],
];

/** Reto de la lección 5: el menor Cmax es 30 (en el orden J1…J5 sale 34). */
export const L5_CHALLENGE = [
  [5, 2],
  [1, 6],
  [9, 7],
  [3, 8],
  [10, 4],
];

export function checkL5(seq: number[]): Check {
  if (seq.length < L5_CHALLENGE.length) return { ok: false, message: "Faltan trabajos: programa los cinco." };
  const c = flowShop(L5_CHALLENGE, seq).Cmax;
  const best = bestOf(L5_CHALLENGE.length, (s) => flowShop(L5_CHALLENGE, s).Cmax);
  if (c === best) return { ok: true, message: `Cmax = ${c}: no se puede acabar antes.` };
  return { ok: false, message: `Cmax = ${c}. Delante, los que tardan menos en M1 que en M2; detrás, los demás, de más a menos tiempo en M2.` };
}

/** Lección 6: cinco trabajos en tres máquinas (CDS, Palmer y NEH). */
export const L6_JOBS = [
  [5, 4, 6],
  [2, 7, 3],
  [6, 3, 5],
  [3, 5, 8],
  [7, 2, 4],
];

/** Lección 7: job shop de dos máquinas (0 = M1, 1 = M2). */
export const L7_ROUTES: Route[] = [
  { ops: [{ m: 0, t: 4 }, { m: 1, t: 6 }] },
  { ops: [{ m: 1, t: 5 }, { m: 0, t: 2 }] },
  { ops: [{ m: 0, t: 3 }] },
  { ops: [{ m: 0, t: 2 }, { m: 1, t: 3 }] },
  { ops: [{ m: 1, t: 4 }] },
  { ops: [{ m: 1, t: 3 }, { m: 0, t: 5 }] },
];

/** Lección 8: cuatro trabajos y dos máquinas (coste en euros y tiempo en horas de cada lote). */
export const L8_LOAD: LoadData = {
  cost: [
    [120, 150],
    [200, 180],
    [90, 140],
    [160, 130],
  ],
  time: [
    [30, 25],
    [20, 30],
    [25, 20],
    [35, 30],
  ],
  cap: [50, 60],
};

/** Reto de la lección 8: cinco trabajos; lo más barato no cabe (380 €) y la mejor carga que cabe cuesta 410 €. */
export const L8_CHALLENGE: LoadData = {
  cost: [
    [60, 40],
    [110, 100],
    [130, 180],
    [90, 50],
    [100, 60],
  ],
  time: [
    [20, 15],
    [15, 35],
    [15, 15],
    [30, 15],
    [30, 40],
  ],
  cap: [60, 55],
};

export function checkL8(assign: number[]): Check {
  if (assign.length < L8_CHALLENGE.cost.length || assign.some((m) => m < 0)) return { ok: false, message: "Falta asignar algún trabajo: cada uno va a una máquina." };
  if (!feasibleLoad(L8_CHALLENGE, assign)) {
    const over = loads(L8_CHALLENGE, assign)
      .map((l, k) => (l > L8_CHALLENGE.cap[k]! ? `M${k + 1}` : null))
      .filter(Boolean);
    return { ok: false, message: `No cabe: ${over.join(" y ")} pasa de sus horas. Mueve a la otra máquina el trabajo que menos encarece.` };
  }
  const cost = assignCost(L8_CHALLENGE, assign);
  const best = bestAssignment(L8_CHALLENGE).cost;
  if (cost === best) return { ok: true, message: `Cabe y cuesta ${cost} €: es la carga más barata posible.` };
  return { ok: false, message: `Cabe, pero cuesta ${cost} €. Hay una carga que cabe y sale más barata.` };
}
