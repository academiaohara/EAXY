/**
 * Cálculos del Tema 7 (Secuenciación de tareas) de Planificación y Control de la Producción: medidas de un programa en
 * una máquina, reglas de prioridad, Moore-Hodgson, ROT y ratio crítico, tiempos de preparación (Kauffman), Johnson,
 * CDS, Palmer, NEH, Jackson y el método de los índices. Funciones puras: las usan las lecciones, los ejercicios y los
 * tests. Los trabajos se numeran desde 0 (J1 es el 0).
 */

export type Job = { t: number; d?: number; r?: number; w?: number };

export type Timed = { job: number; start: number; end: number };

/** Programa de una máquina en el orden dado: cada trabajo empieza cuando la máquina queda libre y él ha llegado. */
export function schedule(jobs: readonly Job[], seq: readonly number[]): Timed[] {
  let clock = 0;
  return seq.map((job) => {
    const start = Math.max(clock, jobs[job]!.r ?? 0);
    clock = start + jobs[job]!.t;
    return { job, start, end: clock };
  });
}

export type Measures = {
  /** Fin de cada trabajo, por número de trabajo. */
  C: number[];
  F: number[];
  L: number[];
  T: number[];
  sumC: number;
  sumF: number;
  sumWC: number;
  sumT: number;
  Lmax: number;
  Tmax: number;
  late: number;
  Cmax: number;
};

/** Medidas de un programa: C fin; F = C − r flujo; L = C − d retraso; T = máx(0; L) tardanza; R nº de retrasados. */
export function measures(jobs: readonly Job[], seq: readonly number[]): Measures {
  const C = jobs.map(() => 0);
  for (const s of schedule(jobs, seq)) C[s.job] = s.end;
  const F = jobs.map((j, i) => C[i]! - (j.r ?? 0));
  const L = jobs.map((j, i) => C[i]! - (j.d ?? C[i]!));
  const T = L.map((l) => Math.max(0, l));
  const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
  return {
    C,
    F,
    L,
    T,
    sumC: sum(C),
    sumF: sum(F),
    sumWC: sum(jobs.map((j, i) => (j.w ?? 1) * C[i]!)),
    sumT: sum(T),
    Lmax: Math.max(...L),
    Tmax: Math.max(...T),
    late: T.filter((x) => x > 0).length,
    Cmax: Math.max(...C),
  };
}

/** Ordena por una clave (empates por número de trabajo). */
const sortBy = (n: number, key: (i: number) => number) =>
  Array.from({ length: n }, (_, i) => i).sort((a, b) => key(a) - key(b) || a - b);

export const spt = (jobs: readonly Job[]) => sortBy(jobs.length, (i) => jobs[i]!.t);
export const lpt = (jobs: readonly Job[]) => sortBy(jobs.length, (i) => -jobs[i]!.t);
export const edd = (jobs: readonly Job[]) => sortBy(jobs.length, (i) => jobs[i]!.d ?? 0);
export const wspt = (jobs: readonly Job[]) => sortBy(jobs.length, (i) => jobs[i]!.t / (jobs[i]!.w ?? 1));

/**
 * Regla de despacho con llegadas: cada vez que la máquina queda libre se elige, entre los trabajos que ya han llegado,
 * el de menor clave; si no ha llegado ninguno, se espera al primero que llegue.
 */
export function dispatch(jobs: readonly Job[], key: (i: number) => number): number[] {
  const left = new Set(jobs.map((_, i) => i));
  const seq: number[] = [];
  let clock = 0;
  while (left.size) {
    const ready = [...left].filter((i) => (jobs[i]!.r ?? 0) <= clock);
    if (!ready.length) {
      clock = Math.min(...[...left].map((i) => jobs[i]!.r ?? 0));
      continue;
    }
    const next = ready.sort((a, b) => key(a) - key(b) || a - b)[0]!;
    seq.push(next);
    left.delete(next);
    clock = Math.max(clock, jobs[next]!.r ?? 0) + jobs[next]!.t;
  }
  return seq;
}

/**
 * Moore-Hodgson: se recorre la secuencia EDD; en cuanto un trabajo llega tarde, se saca el más largo de los programados
 * hasta él y se manda al final. Da el mínimo número de trabajos retrasados.
 */
export function mooreHodgson(jobs: readonly Job[]): { seq: number[]; removed: number[] } {
  const onTime: number[] = [];
  const removed: number[] = [];
  let clock = 0;
  for (const i of edd(jobs)) {
    onTime.push(i);
    clock += jobs[i]!.t;
    if (clock > (jobs[i]!.d ?? Infinity)) {
      const longest = onTime.reduce((a, b) => (jobs[b]!.t > jobs[a]!.t ? b : a));
      onTime.splice(onTime.indexOf(longest), 1);
      removed.push(longest);
      clock -= jobs[longest]!.t;
    }
  }
  return { seq: [...onTime, ...removed], removed };
}

/** Todas las permutaciones de 0…n−1 (para comprobar óptimos en problemas pequeños). */
export function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(n - 1))
    for (let k = 0; k <= p.length; k += 1) out.push([...p.slice(0, k), n - 1, ...p.slice(k)]);
  return out;
}

export function bestOf(n: number, f: (seq: number[]) => number): number {
  return Math.min(...permutations(n).map(f));
}

// ── ROT y ratio crítico ─────────────────────────────────────────────────

export type Product = { lot: number; stock: number; demand: number; make: number };

export type RotStep = { stock: number[]; rot: number[]; rc: number[]; pick: number; start: number };

const r2 = (v: number) => Math.round(v * 100) / 100;

/**
 * Lotes contra almacén: en cada arranque se calcula ROT = existencias / demanda diaria y RC = ROT / días de fabricación
 * del lote; se fabrica el de menor ROT (o menor RC). Mientras dura el lote, todos consumen su demanda; el fabricado
 * suma además su lote al acabar.
 */
export function rotSequence(products: readonly Product[], starts: number, by: "rot" | "rc"): RotStep[] {
  let stock = products.map((p) => p.stock);
  let clock = 0;
  const steps: RotStep[] = [];
  for (let k = 0; k < starts; k += 1) {
    const rot = stock.map((s, i) => r2(s / products[i]!.demand));
    const rc = rot.map((v, i) => r2(v / products[i]!.make));
    const key = by === "rot" ? rot : rc;
    const pick = key.reduce((best, v, i) => (v < key[best]! ? i : best), 0);
    steps.push({ stock, rot, rc, pick, start: r2(clock) });
    const days = products[pick]!.make;
    stock = stock.map((s, i) => r2(s - products[i]!.demand * days + (i === pick ? products[i]!.lot : 0)));
    clock += days;
  }
  return steps;
}

// ── Tiempos de preparación ─────────────────────────────────────────────

/** Suma de preparaciones de una secuencia (S[a][b]: pasar de a a b). Sin volver al primero. */
export const setupTotal = (S: readonly (readonly number[])[], seq: readonly number[]) =>
  seq.slice(1).reduce((sum, b, k) => sum + S[seq[k]!]![b]!, 0);

/** Kauffman (vecino más próximo): desde cada trabajo inicial, se pasa siempre al más barato que quede. */
export function kauffman(S: readonly (readonly number[])[]): { start: number; seq: number[]; total: number }[] {
  const n = S.length;
  return Array.from({ length: n }, (_, start) => {
    const seq = [start];
    while (seq.length < n) {
      const last = seq[seq.length - 1]!;
      const next = Array.from({ length: n }, (_, j) => j)
        .filter((j) => !seq.includes(j))
        .reduce((a, b) => (S[last]![b]! < S[last]![a]! ? b : a));
      seq.push(next);
    }
    return { start, seq, total: setupTotal(S, seq) };
  });
}

// ── Flow shop ─────────────────────────────────────────────────────────

/** Fin de cada trabajo en cada máquina de un flow shop de permutación (P[i][k]: trabajo i en máquina k). */
export function flowShop(P: readonly (readonly number[])[], seq: readonly number[]): { end: number[][]; Cmax: number } {
  const m = P[0]!.length;
  const end = P.map(() => Array.from({ length: m }, () => 0));
  const free = Array.from({ length: m }, () => 0);
  for (const i of seq) {
    let ready = 0;
    for (let k = 0; k < m; k += 1) {
      const start = Math.max(free[k]!, ready);
      ready = start + P[i]![k]!;
      free[k] = ready;
      end[i]![k] = ready;
    }
  }
  return { end, Cmax: Math.max(0, ...free) };
}

/**
 * Regla de Johnson para dos máquinas: primero los trabajos con a ≤ b, de menor a mayor a; después los demás, de mayor
 * a menor b.
 */
export function johnson(P: readonly (readonly number[])[]): { first: number[]; last: number[]; seq: number[] } {
  const ids = P.map((_, i) => i);
  const first = ids.filter((i) => P[i]![0]! <= P[i]![1]!).sort((a, b) => P[a]![0]! - P[b]![0]! || a - b);
  const last = ids.filter((i) => P[i]![0]! > P[i]![1]!).sort((a, b) => P[b]![1]! - P[a]![1]! || a - b);
  return { first, last, seq: [...first, ...last] };
}

/** Tres máquinas con la segunda dominada: Johnson con a = t₁ + t₂ y b = t₂ + t₃. */
export const threeToTwo = (P: readonly (readonly number[])[]) => P.map((t) => [t[0]! + t[1]!, t[1]! + t[2]!]);

/** CDS: m − 1 problemas de dos máquinas resueltos con Johnson; se queda la secuencia de menor Cmax real. */
export function cds(P: readonly (readonly number[])[]): { k: number; two: number[][]; seq: number[]; Cmax: number }[] {
  const m = P[0]!.length;
  return Array.from({ length: m - 1 }, (_, idx) => {
    const k = idx + 1;
    const two = P.map((t) => [t.slice(0, k).reduce((a, b) => a + b, 0), t.slice(m - k).reduce((a, b) => a + b, 0)]);
    const seq = johnson(two).seq;
    return { k, two, seq, Cmax: flowShop(P, seq).Cmax };
  });
}

/** Palmer: índice I = −Σ (m + 1 − 2k)·t_k (k desde 1); se ordena de mayor a menor. */
export function palmer(P: readonly (readonly number[])[]): { index: number[]; seq: number[] } {
  const m = P[0]!.length;
  const index = P.map((t) => -t.reduce((sum, v, k) => sum + (m + 1 - 2 * (k + 1)) * v, 0));
  return { index, seq: sortBy(P.length, (i) => -index[i]!) };
}

/** NEH: ordena por tiempo total decreciente e inserta cada trabajo en la posición que da menor Cmax. */
export function neh(P: readonly (readonly number[])[]): { order: number[]; steps: { job: number; tried: { seq: number[]; Cmax: number }[]; seq: number[] }[]; seq: number[] } {
  const total = P.map((t) => t.reduce((a, b) => a + b, 0));
  const order = sortBy(P.length, (i) => -total[i]!);
  let seq = [order[0]!];
  const steps: { job: number; tried: { seq: number[]; Cmax: number }[]; seq: number[] }[] = [];
  for (const job of order.slice(1)) {
    const tried = Array.from({ length: seq.length + 1 }, (_, k) => {
      const s = [...seq.slice(0, k), job, ...seq.slice(k)];
      return { seq: s, Cmax: flowShop(P, s).Cmax };
    });
    seq = tried.reduce((a, b) => (b.Cmax < a.Cmax ? b : a)).seq;
    steps.push({ job, tried, seq });
  }
  return { order, steps, seq };
}

// ── Job shop de dos máquinas ───────────────────────────────────────────

/** Ruta de un trabajo: máquinas que visita en orden (0 = M1, 1 = M2) y tiempo en cada una. */
export type Route = { ops: { m: 0 | 1; t: number }[] };

/** Jackson: J¹² y J²¹ por Johnson; M1 hace J¹² – J¹ – J²¹ y M2 hace J²¹ – J² – J¹². */
export function jackson(routes: readonly Route[]) {
  const kind = (r: Route) => r.ops.map((o) => o.m + 1).join("");
  const ids = routes.map((_, i) => i);
  const g12 = ids.filter((i) => kind(routes[i]!) === "12");
  const g21 = ids.filter((i) => kind(routes[i]!) === "21");
  const g1 = ids.filter((i) => kind(routes[i]!) === "1");
  const g2 = ids.filter((i) => kind(routes[i]!) === "2");
  const j12 = johnson(g12.map((i) => [routes[i]!.ops[0]!.t, routes[i]!.ops[1]!.t])).seq.map((k) => g12[k]!);
  const j21 = johnson(g21.map((i) => [routes[i]!.ops[0]!.t, routes[i]!.ops[1]!.t])).seq.map((k) => g21[k]!);
  return { g12, g21, g1, g2, j12, j21, m1: [...j12, ...g1, ...j21], m2: [...j21, ...g2, ...j12] };
}

/** Programa un job shop dadas las secuencias de cada máquina: cada operación empieza cuando su máquina y su trabajo están libres. */
export function jobShop(routes: readonly Route[], machineSeq: readonly (readonly number[])[]) {
  const ops: { job: number; m: number; start: number; end: number }[] = [];
  const jobFree = routes.map(() => 0);
  const opIndex = routes.map(() => 0);
  const pos = machineSeq.map(() => 0);
  const machFree = machineSeq.map(() => 0);
  let progress = true;
  while (progress) {
    progress = false;
    for (let m = 0; m < machineSeq.length; m += 1) {
      const job = machineSeq[m]![pos[m]!];
      if (job === undefined) continue;
      const op = routes[job]!.ops[opIndex[job]!];
      if (!op || op.m !== m) continue;
      const start = Math.max(machFree[m]!, jobFree[job]!);
      const end = start + op.t;
      ops.push({ job, m, start, end });
      machFree[m] = end;
      jobFree[job] = end;
      opIndex[job] = opIndex[job]! + 1;
      pos[m] = pos[m]! + 1;
      progress = true;
    }
  }
  return { ops, C: jobFree, Cmax: Math.max(...jobFree) };
}

// ── Carga de máquinas ──────────────────────────────────────────────────

export type LoadData = { cost: (number | null)[][]; time: (number | null)[][]; cap: number[] };

export const loads = (data: LoadData, assign: readonly number[]) =>
  data.cap.map((_, k) => assign.reduce((sum, m, i) => sum + (m === k ? data.time[i]![k]! : 0), 0));

export const assignCost = (data: LoadData, assign: readonly number[]) => assign.reduce((sum, m, i) => sum + data.cost[i]![m]!, 0);

export const feasibleLoad = (data: LoadData, assign: readonly number[]) =>
  assign.every((m, i) => data.cost[i]![m] !== null) && loads(data, assign).every((l, k) => l <= data.cap[k]! + 1e-9);

/** Índice de cada trabajo en cada máquina: su coste dividido entre el menor de sus costes. */
export const indices = (data: LoadData) =>
  data.cost.map((row) => {
    const min = Math.min(...(row.filter((c) => c !== null) as number[]));
    return row.map((c) => (c === null ? null : Math.round((c / min) * 100) / 100));
  });

/**
 * Método de los índices: cada trabajo a su máquina más barata (índice 1); mientras haya una máquina sobrecargada, se
 * mueve el trabajo que, estando en una máquina sobrecargada, tiene el menor índice en otra que no lo está.
 */
export function indexMethod(data: LoadData): { steps: { assign: number[]; moved?: { job: number; to: number } }[]; assign: number[] } {
  const I = indices(data);
  let assign = I.map((row) => row.indexOf(1));
  const steps: { assign: number[]; moved?: { job: number; to: number } }[] = [{ assign }];
  const movedJobs = new Set<number>();
  for (let guard = 0; guard < 20; guard += 1) {
    const load = loads(data, assign);
    const over = load.map((l, k) => l > data.cap[k]! + 1e-9);
    if (!over.some(Boolean)) break;
    let best: { job: number; to: number; v: number } | null = null;
    assign.forEach((m, i) => {
      if (!over[m] || movedJobs.has(i)) return;
      I[i]!.forEach((v, k) => {
        if (v === null || k === m || over[k]) return;
        if (!best || v < best.v) best = { job: i, to: k, v };
      });
    });
    if (!best) break;
    const { job, to } = best as { job: number; to: number; v: number };
    assign = assign.map((m, i) => (i === job ? to : m));
    movedJobs.add(job);
    steps.push({ assign, moved: { job, to } });
  }
  return { steps, assign };
}

/** Mejor asignación posible (por fuerza bruta) que cabe en las capacidades. */
export function bestAssignment(data: LoadData): { assign: number[]; cost: number } {
  const n = data.cost.length;
  const m = data.cap.length;
  let best = { assign: [] as number[], cost: Infinity };
  const rec = (i: number, acc: number[]) => {
    if (i === n) {
      if (feasibleLoad(data, acc)) {
        const c = assignCost(data, acc);
        if (c < best.cost) best = { assign: [...acc], cost: c };
      }
      return;
    }
    for (let k = 0; k < m; k += 1) if (data.cost[i]![k] !== null) rec(i + 1, [...acc, k]);
  };
  rec(0, []);
  return best;
}

/** «J3 – J1 – J2» a partir de los índices desde 0. */
export const seqLabel = (seq: readonly number[]) => seq.map((i) => `J${i + 1}`).join(" – ");
