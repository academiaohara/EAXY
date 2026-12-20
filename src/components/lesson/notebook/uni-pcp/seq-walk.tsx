"use client";

import { decimalNumber } from "../format";
import { givenKey, type TableWalk, type WalkCell, type WalkTable } from "../ejercicios/table-walk";
import { P, q } from "./dibujo";
import { jobColor } from "./gantt";
import { rotSequence, type Job, type Product, type Route } from "./seq";

/**
 * Pasos con dibujo del Tema 7 (Secuenciación) para los ejercicios (`ejercicios/table-walk.tsx`): el Gantt se construye
 * decisión a decisión. En las reglas de despacho cada posición del controlador es una elección (la cola de trabajos
 * con su clave y el elegido); en los talleres (flow shop y job shop), una operación con su inicio. Los números salen
 * de las mismas cuentas que `seq.ts`.
 */

const r = String.raw;
const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n: number) => [...String(n)].map((d) => SUB[Number(d)]).join("");
const tex = (v: number, digits = 2) => decimalNumber(v, digits).tex;
const plain = (v: number, digits = 2) => decimalNumber(v, digits).plain;
/** «= 3» si es exacto; «≈ 0,021» si se redondea. */
const rel = (v: number, digits = 2) => {
  const n = decimalNumber(v, digits);
  return `${n.exact ? "=" : r`\approx`} ${n.tex}`;
};
const J = (i: number) => `J_{${i + 1}}`;
const jName = (i: number) => `J${sub(i + 1)}`;

export type GanttOp = { job: number; m: number; start: number; end: number };

type GanttSpec = {
  machines: string[];
  /** Operaciones en el orden en que se deciden: la posición `at` del controlador dibuja de la 0 a la `at`. */
  ops: GanttOp[];
  tmax: number;
  step: number;
  /** Fechas de entrega, como flechas bajo el eje. */
  due?: { job: number; t: number }[];
  /** Cola de cada decisión: trabajos que esperan y el elegido. */
  queues?: { waiting: number[]; pick: number }[];
};

/** Entregas que caen en el mismo instante van en un solo rótulo («d1; d2; d5»). */
function dueGroups(due: { job: number; t: number }[], gx: (t: number) => number) {
  const times = [...new Set(due.map((d) => d.t))].sort((a, b) => a - b);
  // Si un rótulo queda muy cerca del anterior, baja a la segunda línea.
  let prevX = -Infinity;
  let prevRow = 1;
  return times.map((t) => {
    const jobs = due.filter((d) => d.t === t).map((d) => d.job);
    const row = gx(t) - prevX < 12 + 7 * jobs.length + 6 && prevRow === 0 ? 1 : 0;
    prevX = gx(t);
    prevRow = row;
    return { t, jobs, row };
  });
}

/** Gantt del paso: lo programado hasta la decisión `at`, la barra nueva marcada y, si hay, la cola de la que sale. */
export function WalkGantt({ spec, at }: { spec: GanttSpec; at: number }) {
  const rows = spec.machines.length;
  const rowH = Math.min(40, 150 / rows);
  const x0 = 46;
  const w = 420;
  const y0 = 14;
  const gx = (t: number) => q(x0 + (t / spec.tmax) * w);
  const bottom = y0 + rows * rowH + 4;
  const ticks = Array.from({ length: Math.floor(spec.tmax / spec.step) + 1 }, (_, k) => k * spec.step);
  const cur = spec.ops[at];
  const queue = spec.queues?.[at];
  const dueY = bottom + 22;
  const queueY = dueY + (spec.due?.length ? 38 : 4);
  const height = queueY + (queue ? 36 : 4);
  return (
    <svg className="nb-graph pz-walk-gantt" viewBox={`0 0 480 ${height}`} role="img" aria-label="Diagrama de Gantt que se construye decisión a decisión">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={gx(t)} y1={y0 - 4} x2={gx(t)} y2={bottom} stroke={P.grid} />
          <text x={gx(t)} y={bottom + 13} fontSize={10} textAnchor="middle" fill={P.muted}>
            {plain(t)}
          </text>
        </g>
      ))}
      <line x1={x0} y1={bottom} x2={x0 + w + 6} y2={bottom} stroke={P.ink} strokeWidth={1.3} />
      {spec.machines.map((name, m) => (
        <text key={name} x={x0 - 8} y={q(y0 + m * rowH + rowH / 2 + 4)} fontSize={12} textAnchor="end" fill={P.ink} fontWeight={600}>
          {name}
        </text>
      ))}
      {cur && <line x1={gx(cur.start)} y1={y0 - 8} x2={gx(cur.start)} y2={bottom} stroke={P.blue} strokeWidth={1.4} strokeDasharray="4 3" />}
      {spec.ops.slice(0, at + 1).map((op, k) => {
        const x1 = gx(op.start);
        const x2 = gx(op.end);
        const now = k === at;
        return (
          <g key={k} className={now ? "pz-walk-bar-new" : undefined}>
            <rect
              x={x1}
              y={q(y0 + op.m * rowH + 3)}
              width={Math.max(0, q(x2 - x1))}
              height={q(rowH - 8)}
              rx={3}
              fill={jobColor(op.job)}
              stroke={now ? P.blue : P.ink}
              strokeWidth={now ? 2.4 : 1}
            />
            {x2 - x1 >= 16 && (
              <text x={q((x1 + x2) / 2)} y={q(y0 + op.m * rowH + rowH / 2 + 3)} fontSize={10.5} textAnchor="middle" fill={P.ink} fontWeight={600}>
                {`J${op.job + 1}`}
              </text>
            )}
          </g>
        );
      })}
      {dueGroups(spec.due ?? [], gx).map((d) => (
        <g key={`d${d.t}`}>
          <path d={`M ${gx(d.t)} ${bottom + 16} l -4 7 h 8 z`} fill={P.orange} />
          <text x={gx(d.t)} y={dueY + 12 + d.row * 11} fontSize={9.5} textAnchor="middle" fill={P.orange}>
            {d.jobs.map((j) => `d${j + 1}`).join("; ")}
          </text>
        </g>
      ))}
      {queue && (
        <g>
          <text x={x0 - 8} y={queueY + 17} fontSize={11} textAnchor="end" fill={P.muted}>
            Cola
          </text>
          {queue.waiting.map((j, k) => {
            const picked = j === queue.pick;
            return (
              <g key={j}>
                <rect x={x0 + k * 46} y={queueY} width={40} height={24} rx={6} fill={jobColor(j)} stroke={picked ? P.blue : P.muted} strokeWidth={picked ? 2.6 : 1} />
                <text x={x0 + k * 46 + 20} y={queueY + 16} fontSize={11.5} textAnchor="middle" fill={P.ink} fontWeight={700}>
                  {`J${j + 1}`}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}

const ganttWalk = (spec: GanttSpec, cells: WalkCell[], unit: string): TableWalk => ({ figure: (at) => <WalkGantt spec={spec} at={at} />, cells, unit });

// ── Reglas de despacho en una máquina ─────────────────────────────────────

export type DispatchRule = {
  /** Clave de cada trabajo en el instante `clock`, con `left` los que faltan por programar. */
  key: (i: number, clock: number, left: number[]) => number;
  /** Se elige la menor clave (por defecto) o la mayor. */
  pick?: "min" | "max";
  /** La clave de un trabajo, escrita («t = 4», «≈ 0,16»…). */
  show: (i: number, clock: number, left: number[]) => string;
  /** La regla en símbolos en ese instante. */
  sym: (clock: number, left: number[]) => string;
  /** Por qué se elige (frase breve), dados el elegido y el instante. */
  why?: (pick: number, clock: number) => string;
};

/**
 * Despacho en una máquina: cada vez que queda libre, se elige entre los trabajos que ya han llegado (si no ha llegado
 * ninguno, se espera al primero). Cada elección es una posición del controlador.
 */
export function dispatchWalk(jobs: readonly Job[], rule: DispatchRule, gantt: { tmax: number; step: number; due?: boolean }): TableWalk {
  const left = jobs.map((_, i) => i);
  const ops: GanttOp[] = [];
  const queues: { waiting: number[]; pick: number }[] = [];
  const cells: WalkCell[] = [];
  let clock = 0;
  while (left.length) {
    let waited = false;
    let ready = left.filter((i) => (jobs[i]!.r ?? 0) <= clock);
    if (!ready.length) {
      clock = Math.min(...left.map((i) => jobs[i]!.r ?? 0));
      ready = left.filter((i) => (jobs[i]!.r ?? 0) <= clock);
      waited = true;
    }
    const sign = rule.pick === "max" ? -1 : 1;
    const sorted = [...ready].sort((a, b) => sign * (rule.key(a, clock, left) - rule.key(b, clock, left)) || a - b);
    const pick = sorted[0]!;
    const tie = sorted.filter((i) => Math.abs(rule.key(i, clock, left) - rule.key(pick, clock, left)) < 1e-9);
    const start = clock;
    const end = start + jobs[pick]!.t;
    const keys = ready.map((i) => `${J(i)}\\ ${rule.show(i, clock, left)}`).join(r`;\ `);
    const reasons: string[] = [];
    if (waited) reasons.push(`No había llegado ninguno: la máquina espera hasta ${plain(clock)}.`);
    if (ready.length === 1) reasons.push(`Solo ha llegado ${jName(pick)}.`);
    else if (tie.length > 1) reasons.push(`Empatan ${tie.map(jName).join(" y ")}: va el de menor número.`);
    else if (rule.why) reasons.push(rule.why(pick, clock));
    cells.push({
      value: `J${pick + 1}`,
      label: `Instante ${plain(clock)}: la máquina queda libre`,
      sym: rule.sym(clock, left),
      num: r`${keys} \Rightarrow ${J(pick)}\ (${tex(start)}\text{–}${tex(end)})`,
      why: reasons.join(" "),
    });
    ops.push({ job: pick, m: 0, start, end });
    queues.push({ waiting: ready, pick });
    left.splice(left.indexOf(pick), 1);
    clock = end;
  }
  return ganttWalk(
    { machines: ["M"], ops, queues, tmax: gantt.tmax, step: gantt.step, due: gantt.due ? jobs.map((j, i) => ({ job: i, t: j.d ?? 0 })) : undefined },
    cells,
    "Elección",
  );
}

/** Reglas de prioridad de una máquina, ya escritas. */
export const RULES = {
  fifo: (jobs: readonly Job[]): DispatchRule => ({
    key: (i) => jobs[i]!.r ?? 0,
    show: (i) => r`(r = ${tex(jobs[i]!.r ?? 0)})`,
    sym: () => r`\text{FIFO}:\ \min r_i`,
    why: (p) => `${jName(p)} es el que llegó antes.`,
  }),
  spt: (jobs: readonly Job[]): DispatchRule => ({
    key: (i) => jobs[i]!.t,
    show: (i) => r`(t = ${tex(jobs[i]!.t)})`,
    sym: () => r`\text{SPT}:\ \min t_i`,
    why: (p) => `${jName(p)} es el más corto de los que esperan.`,
  }),
  lpt: (jobs: readonly Job[]): DispatchRule => ({
    key: (i) => jobs[i]!.t,
    pick: "max",
    show: (i) => r`(t = ${tex(jobs[i]!.t)})`,
    sym: () => r`\text{LPT}:\ \max t_i`,
    why: (p) => `${jName(p)} es el más largo de los que esperan.`,
  }),
  wspt: (jobs: readonly Job[]): DispatchRule => ({
    key: (i) => jobs[i]!.t / (jobs[i]!.w ?? 1),
    show: (i) => r`(\tfrac{t}{w} ${rel(jobs[i]!.t / (jobs[i]!.w ?? 1))})`,
    sym: () => r`\text{WSPT}:\ \min \tfrac{t_i}{w_i}`,
    why: (p) => `${jName(p)} tiene el menor tiempo por unidad de peso.`,
  }),
  edd: (jobs: readonly Job[]): DispatchRule => ({
    key: (i) => jobs[i]!.d ?? 0,
    show: (i) => r`(d = ${tex(jobs[i]!.d ?? 0)})`,
    sym: () => r`\text{EDD}:\ \min d_i`,
    why: (p) => `${jName(p)} es el que antes se entrega.`,
  }),
  /** Ratio crítico: (d − hoy) / t, el menor primero. */
  ratio: (jobs: readonly Job[]): DispatchRule => ({
    key: (i, clock) => ((jobs[i]!.d ?? 0) - clock) / jobs[i]!.t,
    show: (i, clock) => rel(((jobs[i]!.d ?? 0) - clock) / jobs[i]!.t),
    sym: (clock) => r`RC = \tfrac{d - \text{hoy}}{t};\ \text{hoy} = ${tex(clock)}`,
    why: (p, clock) =>
      ((jobs[p]!.d ?? 0) - clock) / jobs[p]!.t < 1
        ? `${jName(p)} tiene el menor ratio, y es menor que 1: aunque empiece ya, llegará tarde.`
        : `${jName(p)} tiene el menor ratio: es el más apurado para su entrega.`,
  }),
  /** COVERT: mayor PR · w / t, con PR según la holgura (ver el enunciado). */
  covert: (jobs: readonly Job[]): DispatchRule => {
    const TT = jobs.reduce((s, j) => s + j.t, 0);
    const pr = (i: number, st: number, left: number[]) => {
      const { t, d = 0 } = jobs[i]!;
      const RT = left.reduce((s, k) => s + jobs[k]!.t, 0);
      if (d <= st + t) return 1;
      if (d < TT) return (TT - d) / (RT - t);
      return 0;
    };
    return {
      key: (i, st, left) => (pr(i, st, left) * (jobs[i]!.w ?? 1)) / jobs[i]!.t,
      pick: "max",
      show: (i, st, left) => rel((pr(i, st, left) * (jobs[i]!.w ?? 1)) / jobs[i]!.t, 3),
      sym: (st, left) => r`\tfrac{PR \cdot w}{t};\ ST = ${tex(st)};\ RT = ${tex(left.reduce((s, k) => s + jobs[k]!.t, 0))}`,
      why: (p) => `${jName(p)} tiene la mayor prioridad por día de trabajo.`,
    };
  },
};

// ── Talleres: flow shop y job shop ────────────────────────────────────────

const machineName = (m: number) => `M${sub(m + 1)}`;

function opCell(job: number, m: number, t: number, machFree: number, jobFree: number, prevName: string | null): WalkCell {
  const start = Math.max(machFree, jobFree);
  const end = start + t;
  const M = `M_{${m + 1}}`;
  const reasons =
    prevName === null
      ? machFree > 0
        ? `${machineName(m)} queda libre en ${plain(machFree)}.`
        : `${machineName(m)} está libre desde el principio.`
      : jobFree > machFree
        ? `${machineName(m)} espera a que ${jName(job)} salga de ${prevName}.`
        : jobFree < machFree
          ? `${jName(job)} espera a que ${machineName(m)} quede libre.`
          : "Sin esperas: la máquina y el trabajo quedan libres a la vez.";
  return {
    value: `J${job + 1}`,
    label: `${jName(job)} en ${machineName(m)}`,
    sym: r`\text{inicio} = \max(\text{libre } ${M};\ \text{fin anterior de } ${J(job)})`,
    num: r`\max(${tex(machFree)};\ ${tex(jobFree)}) = ${tex(start)};\quad ${tex(start)} + ${tex(t)} = ${tex(end)}`,
    why: reasons,
  };
}

/** Flow shop de permutación: cada operación de la secuencia, máquina a máquina (P[i][k]; un 0 es que no pasa). */
export function flowShopWalk(Pt: readonly (readonly number[])[], seq: readonly number[], gantt: { tmax: number; step: number }): TableWalk {
  const m = Pt[0]!.length;
  const free = Array.from({ length: m }, () => 0);
  const ops: GanttOp[] = [];
  const cells: WalkCell[] = [];
  for (const i of seq) {
    let ready = 0;
    let prev: string | null = null;
    for (let k = 0; k < m; k += 1) {
      const t = Pt[i]![k]!;
      if (t === 0) continue;
      const cell = opCell(i, k, t, free[k]!, ready, prev);
      const start = Math.max(free[k]!, ready);
      ready = start + t;
      free[k] = ready;
      ops.push({ job: i, m: k, start, end: ready });
      cells.push(cell);
      prev = machineName(k);
    }
  }
  const last = cells[cells.length - 1];
  if (last) last.why = `${last.why} Es la última operación: Cmax = ${plain(Math.max(...free))}.`;
  return ganttWalk({ machines: Array.from({ length: m }, (_, k) => `M${k + 1}`), ops, tmax: gantt.tmax, step: gantt.step }, cells, "Operación");
}

/**
 * Job shop con la secuencia de cada máquina: se programa la siguiente operación posible de cada máquina, que empieza
 * cuando la máquina y el trabajo están libres (el mismo orden que `jobShop`).
 */
export function jobShopWalk(routes: readonly Route[], machineSeq: readonly (readonly number[])[], gantt: { tmax: number; step: number; due?: { job: number; t: number }[] }): TableWalk {
  const jobFree = routes.map(() => 0);
  const lastMachine: (number | null)[] = routes.map(() => null);
  const opIndex = routes.map(() => 0);
  const pos = machineSeq.map(() => 0);
  const machFree = machineSeq.map(() => 0);
  const ops: GanttOp[] = [];
  const cells: WalkCell[] = [];
  let progress = true;
  while (progress) {
    progress = false;
    for (let m = 0; m < machineSeq.length; m += 1) {
      const job = machineSeq[m]![pos[m]!];
      if (job === undefined) continue;
      const op = routes[job]!.ops[opIndex[job]!];
      if (!op || op.m !== m) continue;
      const prev = lastMachine[job];
      cells.push(opCell(job, m, op.t, machFree[m]!, jobFree[job]!, prev === null ? null : machineName(prev)));
      const start = Math.max(machFree[m]!, jobFree[job]!);
      const end = start + op.t;
      ops.push({ job, m, start, end });
      machFree[m] = end;
      jobFree[job] = end;
      lastMachine[job] = m;
      opIndex[job] = opIndex[job]! + 1;
      pos[m] = pos[m]! + 1;
      progress = true;
    }
  }
  const last = cells.reduce((best, c, k) => (ops[k]!.end >= ops[best]!.end ? k : best), 0);
  if (cells[last]) cells[last]!.why = `${cells[last]!.why} Es la que acaba más tarde: Cmax = ${plain(Math.max(...jobFree))}.`;
  return ganttWalk({ machines: machineSeq.map((_, k) => `M${k + 1}`), ops, tmax: gantt.tmax, step: gantt.step, due: gantt.due }, cells, "Operación");
}

// ── Lotes contra almacén (ROT y ratio crítico) ───────────────────────────

/**
 * Tabla de arranques: en cada uno, el ratio crítico de cada producto y el elegido; después, las existencias con las que
 * llega cada producto al arranque siguiente.
 */
export function rotWalk(products: readonly Product[], starts: number): TableWalk {
  const steps = rotSequence(products, starts, "rc");
  const n = products.length;
  const id = "rot";
  const rows = steps.flatMap((_, k) => [
    { key: `Ex${sub(k + 1)}`, label: `Existencias al arranque ${k + 1}` },
    { key: `RC${sub(k + 1)}`, label: `Ratio crítico en el arranque ${k + 1}` },
  ]);
  const cols = [...products.map((_, i) => `J${i + 1}`), "Elige"];
  const given: Record<string, string> = {};
  products.forEach((p, i) => (given[givenKey(`Ex${sub(1)}`, i)] = plain(p.stock)));
  const table: WalkTable = { id, title: "Arranques", cols, rows, given };
  const cells: WalkCell[] = [];
  steps.forEach((s, k) => {
    const ex = `Ex${sub(k + 1)}`;
    const rc = `RC${sub(k + 1)}`;
    products.forEach((p, i) => {
      cells.push({
        table: id,
        row: rc,
        col: i,
        value: plain(s.rc[i]!),
        label: `Ratio crítico de ${jName(i)}; arranque ${k + 1}`,
        sym: r`RC = \tfrac{ROT}{t} = \tfrac{Ex / d}{t}`,
        num: r`RC = \tfrac{${tex(s.stock[i]!)} / ${tex(p.demand)}}{${tex(p.make)}} ${rel(s.stock[i]! / p.demand / p.make)}`,
        why: `Le quedan ${plain(s.rot[i]!)} días de existencias y su lote tarda ${plain(p.make)} ${p.make === 1 ? "día" : "días"}.`,
        src: [{ table: id, row: ex, col: i }],
      });
    });
    cells.push({
      table: id,
      row: rc,
      col: n,
      value: `J${s.pick + 1}`,
      label: `Arranque ${k + 1}; día ${plain(s.start)}`,
      sym: r`\min RC`,
      num: r`\min RC = ${tex(s.rc[s.pick]!)} \Rightarrow ${J(s.pick)}`,
      why: `${jName(s.pick)} es el que antes se queda sin existencias para lo que tarda su lote.`,
      src: products.map((_, i) => ({ table: id, row: rc, col: i })),
    });
    const next = steps[k + 1];
    if (!next) return;
    const days = products[s.pick]!.make;
    products.forEach((p, i) => {
      const made = i === s.pick;
      cells.push({
        table: id,
        row: `Ex${sub(k + 2)}`,
        col: i,
        value: plain(next.stock[i]!),
        label: `Existencias de ${jName(i)} al arranque ${k + 2}`,
        sym: made ? r`Ex' = Ex - d \cdot t_{\text{lote}} + \text{lote}` : r`Ex' = Ex - d \cdot t_{\text{lote}}`,
        num: made
          ? r`Ex' = ${tex(s.stock[i]!)} - ${tex(p.demand)} \cdot ${tex(days)} + ${tex(p.lot)} = ${tex(next.stock[i]!)}`
          : r`Ex' = ${tex(s.stock[i]!)} - ${tex(p.demand)} \cdot ${tex(days)} = ${tex(next.stock[i]!)}`,
        why: made
          ? `Mientras se fabrica, también vende; al acabar, se suma su lote de ${plain(p.lot)}.`
          : `Vende ${plain(days)} días de demanda mientras se fabrica el lote de ${jName(s.pick)}.`,
        src: [{ table: id, row: ex, col: i }, { table: id, row: rc, col: n }],
      });
    });
  });
  return { tables: [table], cells };
}
