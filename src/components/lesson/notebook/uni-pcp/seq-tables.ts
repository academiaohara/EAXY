import { decimalNumber } from "../format";
import { givenKey, type TableWalk, type WalkCell, type WalkRef, type WalkTable } from "../ejercicios/table-walk";
import { indexMethod, type Route } from "./seq";

/**
 * Pasos con tabla del Tema 7 (Secuenciación) para los ejercicios (`ejercicios/table-walk.tsx`). Los algoritmos que se
 * resuelven sobre tablas: se ponen los datos, se comparan valores y se va montando la secuencia casilla a casilla
 * (Kauffman, Johnson, CDS, Palmer, Jackson y el método de los índices). El Gantt queda para comprobar la solución.
 */

const r = String.raw;
const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n: number) => [...String(n)].map((d) => SUB[Number(d)]).join("");
const plain = (v: number, digits = 2) => decimalNumber(v, digits).plain;
const tex = (v: number, digits = 2) => decimalNumber(v, digits).tex;
const rel = (v: number, digits = 2) => {
  const n = decimalNumber(v, digits);
  return `${n.exact ? "=" : r`\approx`} ${n.tex}`;
};
const J = (i: number) => `J_{${i + 1}}`;
const jName = (i: number) => `J${sub(i + 1)}`;
const jobCols = (n: number) => Array.from({ length: n }, (_, i) => `J${i + 1}`);
const ordinals = (n: number) => Array.from({ length: n }, (_, k) => `${k + 1}.º`);
const list = (names: string[]) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} y ${names[names.length - 1]}`);

/** Tabla con lo que ya se sabe escrito (`fill`) y lo demás en blanco. */
function makeTable(
  id: string,
  title: string,
  cols: string[],
  rows: { key: string; label: string }[],
  fill?: (row: string, col: number) => string | undefined,
): WalkTable {
  const given: Record<string, string> = {};
  if (fill)
    for (const row of rows)
      cols.forEach((_, c) => {
        const v = fill(row.key, c);
        if (v !== undefined) given[givenKey(row.key, c)] = v;
      });
  return { id, title, cols, rows, given };
}

/** Rellena una tabla con lo que escriben unas casillas (para mostrarla hecha en el paso siguiente). */
export function doneTable(table: WalkTable, cells: readonly WalkCell[]): WalkTable {
  const given = { ...table.given };
  for (const c of cells) {
    for (const x of c.also ?? []) if (x.ref.table === table.id) given[givenKey(x.ref.row, x.ref.col)] = x.value;
    if (c.table === table.id && c.row !== undefined && c.col !== undefined) given[givenKey(c.row, c.col)] = c.value;
  }
  return { ...table, given };
}

// ── Johnson, decisión a decisión ──────────────────────────────────────────

/**
 * Regla de Johnson montando la secuencia: se busca el menor tiempo de los que quedan; si está en la primera máquina,
 * el trabajo va lo más delante posible, y si está en la segunda, lo más atrás. Da la misma secuencia que `johnson`.
 */
export function johnsonCells(opts: {
  /** Tiempos (a; b) de cada trabajo del grupo. */
  ab: readonly (readonly [number, number])[];
  /** Trabajo real de cada fila del grupo. */
  jobs: readonly number[];
  /** Casilla de a (lado 0) o b (lado 1) de un trabajo del grupo. */
  ref: (k: number, side: 0 | 1) => WalkRef;
  /** Casilla de la posición `pos` de la secuencia. */
  seqRef: (pos: number) => WalkRef;
  /** Cómo se llaman las dos máquinas en las frases («la primera máquina»…). */
  sides?: [string, string];
  label?: string;
}): { cells: WalkCell[]; seq: number[] } {
  const { ab, jobs } = opts;
  const sides = opts.sides ?? ["la primera máquina", "la segunda"];
  const left = ab.map((_, k) => k);
  const seq: number[] = Array.from({ length: ab.length }, () => -1);
  let front = 0;
  let back = ab.length - 1;
  const cells: WalkCell[] = [];
  while (left.length) {
    const v = Math.min(...left.map((k) => Math.min(ab[k]![0], ab[k]![1])));
    const fronts = left.filter((k) => ab[k]![0] === v && ab[k]![0] <= ab[k]![1]);
    const backs = left.filter((k) => ab[k]![1] === v && ab[k]![0] > ab[k]![1]);
    const isFront = fronts.length > 0;
    const k = isFront ? fronts[0]! : backs[backs.length - 1]!;
    const pos = isFront ? front++ : back--;
    seq[pos] = jobs[k]!;
    const side: 0 | 1 = isFront ? 0 : 1;
    const ties = left.filter((x) => x !== k && Math.min(ab[x]![0], ab[x]![1]) === v).map((x) => jName(jobs[x]!));
    const where = isFront ? "lo más delante posible" : "lo más atrás posible";
    const reasons = [`El menor tiempo de los que quedan está en ${sides[side]}: ${jName(jobs[k]!)} va ${where}.`];
    if (ties.length) reasons.push(`También ${ties.length > 1 ? "valen" : "vale"} ${tex(v)} ${list(ties)}: ${ties.length > 1 ? "se colocan" : "se coloca"} después.`);
    if (ab[k]![0] === ab[k]![1]) reasons.push("Sus dos tiempos son iguales: puede ir delante.");
    cells.push({
      ...opts.seqRef(pos),
      value: `J${jobs[k]! + 1}`,
      label: opts.label ?? `Posición ${pos + 1}`,
      sym: r`\min(a_i;\ b_i)\ \text{de los que quedan}`,
      num: r`\min = ${tex(v)} = ${side === 0 ? "a" : "b"}(${J(jobs[k]!)}) \Rightarrow ${J(jobs[k]!)}\ \text{en la posición } ${pos + 1}`,
      why: reasons.join(" "),
      src: left.flatMap((x) => ([0, 1] as const).filter((s) => ab[x]![s] === v).map((s) => opts.ref(x, s))),
    });
    left.splice(left.indexOf(k), 1);
  }
  return { cells, seq };
}

// ── Flow shop: tiempos, máquinas ficticias, CDS y Palmer ─────────────────

/** Tabla de tiempos de un flow shop: una fila por máquina y una columna por trabajo. */
export const timesTable = (P: readonly (readonly number[])[], fill = true, title = "Tiempos") =>
  makeTable(
    "t",
    title,
    jobCols(P.length),
    P[0]!.map((_, m) => ({ key: `M${m + 1}`, label: `Tiempos en M${m + 1}` })),
    fill ? (row, c) => plain(P[c]![Number(row.slice(1)) - 1]!) : undefined,
  );
const tRef = (job: number, m: number): WalkRef => ({ table: "t", row: `M${m + 1}`, col: job });

/** Tabla de tiempos calculados con fórmulas, casilla a casilla. */
export function formulaTimesWalk(
  P: readonly (readonly number[])[],
  formula: (job: number, m: number) => { sym: string; num: string },
): TableWalk {
  const cells: WalkCell[] = [];
  P[0]!.forEach((_, m) =>
    P.forEach((t, i) => {
      const f = formula(i, m);
      cells.push({ ...tRef(i, m), value: plain(t[m]!), label: `${jName(i)} en M${sub(m + 1)}`, sym: f.sym, num: f.num });
    }),
  );
  return { tables: [timesTable(P, false)], cells };
}

const abTable = (id: string, title: string, n: number, ab?: readonly (readonly number[])[]) =>
  makeTable(id, title, jobCols(n), [
    { key: "a", label: "Primera máquina ficticia" },
    { key: "b", label: "Segunda máquina ficticia" },
  ], ab ? (row, c) => plain(ab[c]![row === "a" ? 0 : 1]!) : undefined);

const seqTable = (id: string, title: string, n: number, rowKey = "Sec") => makeTable(id, title, ordinals(n), [{ key: rowKey, label: "Secuencia" }]);

/** Máquinas ficticias a = suma de las k primeras y b = suma de las k últimas, casilla a casilla. */
function fictitiousCells(P: readonly (readonly number[])[], k: number, id: string, firstMachines: number[], lastMachines: number[]): WalkCell[] {
  const cells: WalkCell[] = [];
  (["a", "b"] as const).forEach((row) => {
    const ms = row === "a" ? firstMachines : lastMachines;
    P.forEach((t, i) => {
      const parts = ms.map((m) => t[m]!);
      const v = parts.reduce((x, y) => x + y, 0);
      cells.push({
        table: id,
        row,
        col: i,
        value: plain(v),
        label: `${row}(${jName(i)})`,
        sym: `${row} = ${ms.map((m) => `t_{${m + 1}}`).join(" + ")}`,
        num: parts.length > 1 ? `${row} = ${parts.map((x) => tex(x)).join(" + ")} = ${tex(v)}` : `${row} = ${tex(v)}`,
        why:
          k === 1 && parts.length === 1
            ? row === "a"
              ? "Con k = 1, la primera máquina ficticia es la primera real."
              : "Y la segunda, la última real."
            : undefined,
        src: ms.map((m) => tRef(i, m)),
      });
    });
  });
  return cells;
}

/** Johnson con la máquina central dominada: a = t₁ + t₂ y b = t₂ + t₃, y después la secuencia. */
export function dominatedWalks(P: readonly (readonly number[])[]): { ab: TableWalk; seq: TableWalk; order: number[] } {
  const n = P.length;
  const abCells = fictitiousCells(P, 2, "ab", [0, 1], [1, 2]);
  const ab = P.map((t) => [t[0]! + t[1]!, t[1]! + t[2]!] as const);
  const j = johnsonCells({
    ab,
    jobs: P.map((_, i) => i),
    ref: (k, side) => ({ table: "ab", row: side === 0 ? "a" : "b", col: k }),
    seqRef: (pos) => ({ table: "sec", row: "Sec", col: pos }),
    sides: ["a", "b"],
  });
  return {
    ab: { tables: [timesTable(P), abTable("ab", "Máquinas ficticias", n)], cells: abCells },
    seq: { tables: [abTable("ab", "Máquinas ficticias", n, ab), seqTable("sec", "Secuencia de Johnson", n)], cells: j.cells },
    order: j.seq,
  };
}

/** CDS con k máquinas a cada lado: las máquinas ficticias y la secuencia de Johnson. */
export function cdsWalk(P: readonly (readonly number[])[], k: number): { walk: TableWalk; seq: number[] } {
  const m = P[0]!.length;
  const n = P.length;
  const first = Array.from({ length: k }, (_, x) => x);
  const last = Array.from({ length: k }, (_, x) => m - k + x);
  const id = `ab${k}`;
  const cells = fictitiousCells(P, k, id, first, last);
  const ab = P.map((t) => [first.reduce((s, x) => s + t[x]!, 0), last.reduce((s, x) => s + t[x]!, 0)] as const);
  const j = johnsonCells({
    ab,
    jobs: P.map((_, i) => i),
    ref: (job, side) => ({ table: id, row: side === 0 ? "a" : "b", col: job }),
    seqRef: (pos) => ({ table: `sec${k}`, row: "Sec", col: pos }),
    sides: ["a", "b"],
  });
  return {
    walk: { tables: [timesTable(P), abTable(id, `k = ${k}`, n), seqTable(`sec${k}`, `Secuencia con k = ${k}`, n)], cells: [...cells, ...j.cells] },
    seq: j.seq,
  };
}

/** Palmer: el índice de cada trabajo y la secuencia de mayor a menor índice. */
export function palmerWalk(P: readonly (readonly number[])[]): { walk: TableWalk; seq: number[] } {
  const m = P[0]!.length;
  const n = P.length;
  const weights = Array.from({ length: m }, (_, k) => -(m + 1 - 2 * (k + 1)));
  const term = (w: number, k: number) => `${w === 1 ? "" : w === -1 ? "-" : tex(w)}t_{${k + 1}}`;
  const symParts = weights.map((w, k) => (k === 0 ? term(w, k) : `${w < 0 ? "-" : "+"} ${term(Math.abs(w), k)}`)).join(" ");
  const index = P.map((t) => t.reduce((s, v, k) => s + weights[k]! * v, 0));
  const cells: WalkCell[] = P.map((t, i) => ({
    table: "I",
    row: "I",
    col: i,
    value: plain(index[i]!),
    label: `Índice de ${jName(i)}`,
    sym: `I = ${symParts}`,
    num: `I = ${t
      .map((v, k) => {
        const w = weights[k]!;
        const prod = `${Math.abs(w) === 1 ? "" : `${tex(Math.abs(w))} \\cdot `}${tex(v)}`;
        return k === 0 ? `${w < 0 ? "-" : ""}${prod}` : `${w < 0 ? "-" : "+"} ${prod}`;
      })
      .join(" ")} = ${tex(index[i]!)}`,
    src: t.map((_, k) => tRef(i, k)),
  }));
  const left = P.map((_, i) => i);
  const seq: number[] = [];
  while (left.length) {
    const best = left.reduce((a, b) => (index[b]! > index[a]! ? b : a));
    cells.push({
      table: "secP",
      row: "Sec",
      col: seq.length,
      value: `J${best + 1}`,
      label: `Posición ${seq.length + 1}`,
      sym: r`\max I\ \text{de los que quedan}`,
      num: r`\max I = ${tex(index[best]!)} \Rightarrow ${J(best)}`,
      why: seq.length === 0 ? "Delante, el que más carga tiene al final del taller: así las primeras máquinas no esperan." : undefined,
      src: left.map((x) => ({ table: "I", row: "I", col: x })),
    });
    seq.push(best);
    left.splice(left.indexOf(best), 1);
  }
  const indexTable = makeTable("I", "Índice de Palmer", jobCols(n), [{ key: "I", label: "Índice" }]);
  return { walk: { tables: [timesTable(P), indexTable, seqTable("secP", "Secuencia de Palmer", n)], cells }, seq };
}

// ── Kauffman con ramas ────────────────────────────────────────────────────

export type SetupMatrix = (number | null)[][];

/** Tabla de preparaciones: «–» en la diagonal y «✗» en los cambios imposibles. */
export const setupTable = (S: SetupMatrix | null, n: number) =>
  makeTable(
    "S",
    "Preparaciones (de la fila a la columna)",
    jobCols(n),
    jobCols(n).map((key) => ({ key, label: `Desde ${key}` })),
    (row, c) => {
      const i = Number(row.slice(1)) - 1;
      if (i === c) return "–";
      if (!S) return undefined;
      const v = S[i]![c];
      return v === null || v === undefined ? "✗" : plain(v);
    },
  );
const sRef = (i: number, j: number): WalkRef => ({ table: "S", row: `J${i + 1}`, col: j });

/** Matriz de preparaciones dada por una fórmula simétrica: cada pareja, y su simétrica a la vez. */
export function setupFormulaWalk(
  n: number,
  value: (i: number, j: number) => number,
  limit: number,
  show: (i: number, j: number) => { sym: string; num: string },
): { walk: TableWalk; S: SetupMatrix } {
  const S: SetupMatrix = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? null : value(i, j) > limit ? null : value(i, j))));
  const cells: WalkCell[] = [];
  for (let i = 0; i < n; i += 1)
    for (let j = i + 1; j < n; j += 1) {
      const v = value(i, j);
      const ok = v <= limit;
      const f = show(i, j);
      cells.push({
        ...sRef(i, j),
        value: ok ? plain(v) : "✗",
        label: `De ${jName(i)} a ${jName(j)}, y al revés`,
        sym: f.sym,
        num: ok ? f.num : `${f.num} > ${tex(limit)}`,
        why: ok ? undefined : `Pasa de ${plain(limit)}: ${jName(i)} y ${jName(j)} no pueden ir seguidos.`,
        also: [{ ref: sRef(j, i), value: ok ? plain(v) : "✗" }],
      });
    }
  return { walk: { tables: [setupTable(null, n)], cells }, S };
}

type Branch = { start: number; seq: number[]; steps: { from: number; options: number[]; pick: number; ties: number[] }[]; dead: boolean };

function kauffmanBranches(S: SetupMatrix, start: number): Branch[] {
  const n = S.length;
  const out: Branch[] = [];
  const explore = (seq: number[], steps: Branch["steps"]) => {
    if (seq.length === n) {
      out.push({ start, seq, steps, dead: false });
      return;
    }
    const from = seq[seq.length - 1]!;
    const options = Array.from({ length: n }, (_, j) => j).filter((j) => !seq.includes(j));
    const feasible = options.filter((j) => S[from]![j] !== null);
    if (!feasible.length) {
      out.push({ start, seq, steps: [...steps, { from, options, pick: -1, ties: [] }], dead: true });
      return;
    }
    const v = Math.min(...feasible.map((j) => S[from]![j]!));
    const ties = feasible.filter((j) => S[from]![j] === v);
    for (const pick of ties) explore([...seq, pick], [...steps, { from, options, pick, ties }]);
  };
  explore([start], []);
  return out;
}

/**
 * Kauffman (vecino más próximo) empezando por cada trabajo. Una fila por rama: cuando hay empate se abre una rama por
 * trabajo empatado, y la nueva fila copia el principio de la anterior. Si no queda ningún cambio posible, la rama muere.
 */
export function kauffmanWalk(S: SetupMatrix): { walk: TableWalk; best: { seq: number[]; total: number } } {
  const n = S.length;
  const all = Array.from({ length: n }, (_, s) => kauffmanBranches(S, s));
  const rows: { key: string; label: string; branch: Branch }[] = [];
  all.forEach((branches, s) =>
    branches.forEach((branch, b) =>
      rows.push({
        key: branches.length > 1 ? `J${s + 1}${"abcdefgh"[b]}` : `J${s + 1}`,
        label: `Empezando por J${s + 1}${branches.length > 1 ? `; rama ${"abcdefgh"[b]}` : ""}`,
        branch,
      }),
    ),
  );
  const cols = [...ordinals(n), "Σ s"];
  const table = makeTable("K", "Kauffman", cols, rows, (row, c) => (c === 0 ? `J${rows.find((x) => x.key === row)!.branch.start + 1}` : undefined));
  const cells: WalkCell[] = [];
  let best = { seq: [] as number[], total: Infinity };
  rows.forEach((row, idx) => {
    const prev = idx > 0 && rows[idx - 1]!.branch.start === row.branch.start ? rows[idx - 1]!.branch : null;
    // Lo que comparte con la rama anterior se copia de golpe con su primera casilla nueva.
    let shared = 0;
    if (prev) while (shared < row.branch.steps.length && prev.steps[shared]?.pick === row.branch.steps[shared]!.pick) shared += 1;
    const copied = row.branch.steps.slice(0, shared).map((st, k) => ({
      ref: { table: "K", row: row.key, col: k + 1 },
      value: `J${st.pick + 1} (${plain(S[st.from]![st.pick]!)})`,
    }));
    row.branch.steps.forEach((st, k) => {
      if (k < shared) return;
      const ref = { table: "K", row: row.key, col: k + 1 };
      const options = st.options.map((j) => `${J(j)}\\ ${S[st.from]![j] === null ? r`\text{no}` : tex(S[st.from]![j]!)}`).join(r`;\ `);
      const also = k === shared ? copied : undefined;
      if (st.pick < 0) {
        cells.push({
          ...ref,
          value: "✗",
          label: `${row.label}: desde ${jName(st.from)}`,
          sym: r`\min_j s_{ij}`,
          num: r`\text{de } ${J(st.from)}:\ ${options}`,
          why: `Desde ${jName(st.from)} no se puede pasar a ${list(st.options.map(jName))}: la rama se descarta.`,
          src: st.options.map((j) => sRef(st.from, j)),
          also,
        });
        return;
      }
      const v = S[st.from]![st.pick]!;
      const why =
        st.ties.length > 1
          ? `Empatan ${list(st.ties.map(jName))}: se abre una rama por cada uno; esta sigue por ${jName(st.pick)}.`
          : st.options.length === 1
            ? `Solo queda ${jName(st.pick)}.`
            : `El cambio más barato desde ${jName(st.from)} es a ${jName(st.pick)}.`;
      cells.push({
        ...ref,
        value: `J${st.pick + 1} (${plain(v)})`,
        label: `${row.label}: desde ${jName(st.from)}`,
        sym: r`\min_j s_{ij}\ \text{de los que quedan}`,
        num: st.options.length === 1 ? r`\text{de } ${J(st.from)}:\ ${options}` : r`\text{de } ${J(st.from)}:\ ${options} \Rightarrow ${J(st.pick)}`,
        why,
        src: st.options.map((j) => sRef(st.from, j)),
        also,
      });
    });
    if (row.branch.dead) return;
    const parts = row.branch.steps.map((st) => S[st.from]![st.pick]!);
    const total = parts.reduce((a, b) => a + b, 0);
    if (total < best.total) best = { seq: row.branch.seq, total };
    cells.push({
      table: "K",
      row: row.key,
      col: n,
      value: plain(total),
      label: `${row.label}: preparación total`,
      sym: r`\sum s`,
      num: `\\sum s = ${parts.map((x) => tex(x)).join(" + ")} = ${tex(total)}`,
      src: parts.map((_, k) => ({ table: "K", row: row.key, col: k + 1 })),
    });
  });
  return { walk: { tables: [setupTable(S, n), table], cells }, best };
}

// ── Jackson ───────────────────────────────────────────────────────────────

const routeKind = (route: Route) => route.ops.map((o) => o.m + 1).join("");
const KIND_LABEL: Record<string, string> = { "12": "1 → 2", "21": "2 → 1", "1": "1", "2": "2" };
const routeTime = (route: Route, m: number) => route.ops.find((o) => o.m === m)?.t;

/** Tabla de rutas de un job shop de dos máquinas: tiempo en cada máquina y, si se da, el grupo. */
const routesTable = (routes: readonly Route[], withKind: boolean) =>
  makeTable(
    "R",
    "Rutas",
    jobCols(routes.length),
    [
      { key: "M1", label: "Tiempo en M1" },
      { key: "M2", label: "Tiempo en M2" },
      { key: "Ruta", label: "Orden de las máquinas" },
    ],
    (row, c) => {
      if (row === "Ruta") return withKind ? KIND_LABEL[routeKind(routes[c]!)] : undefined;
      const t = routeTime(routes[c]!, row === "M1" ? 0 : 1);
      return t === undefined ? "" : plain(t);
    },
  );

/**
 * Jackson en tres pasos sobre tablas: el grupo de cada trabajo por su ruta; Johnson en J¹² y en J²¹ (en J²¹ la primera
 * máquina es M2); y el orden de cada máquina, que junta los grupos.
 */
export function jacksonWalks(routes: readonly Route[]): { groups: TableWalk; johnson: TableWalk; machines: TableWalk; m1: number[]; m2: number[] } {
  const groupCells: WalkCell[] = routes.map((route, i) => {
    const kind = routeKind(route);
    const why =
      kind === "12"
        ? "Pasa primero por M1 y después por M2: grupo J¹²."
        : kind === "21"
          ? "Pasa primero por M2 y después por M1: grupo J²¹."
          : `Solo usa M${kind}: grupo J${kind === "1" ? "¹" : "²"}.`;
    return {
      table: "R",
      row: "Ruta",
      col: i,
      value: KIND_LABEL[kind]!,
      label: `Ruta de ${jName(i)}`,
      sym: r`J^{12};\ J^{21};\ J^{1};\ J^{2}`,
      num: `${J(i)}:\\ ${route.ops.map((o) => `M_{${o.m + 1}}\\ (${tex(o.t)})`).join(r` \to `)}`,
      why,
    };
  });
  const ids = routes.map((_, i) => i);
  const g12 = ids.filter((i) => routeKind(routes[i]!) === "12");
  const g21 = ids.filter((i) => routeKind(routes[i]!) === "21");
  const g1 = ids.filter((i) => routeKind(routes[i]!) === "1");
  const g2 = ids.filter((i) => routeKind(routes[i]!) === "2");
  const group = (g: number[], first: 0 | 1, id: string) =>
    johnsonCells({
      ab: g.map((i) => [routeTime(routes[i]!, first)!, routeTime(routes[i]!, 1 - first)!] as const),
      jobs: g,
      ref: (k, side) => ({ table: "R", row: side === 0 ? `M${first + 1}` : `M${2 - first}`, col: g[k]! }),
      seqRef: (pos) => ({ table: id, row: "Sec", col: pos }),
      sides: first === 0 ? ["M₁, la primera máquina", "M₂, la segunda"] : ["M₂, que en este grupo es la primera", "M₁, que aquí es la segunda"],
    });
  const j12 = group(g12, 0, "S12");
  const j21 = group(g21, 1, "S21");
  for (const c of j21.cells) c.sym = r`a = t_{M_2};\ b = t_{M_1}:\ \min(a_i;\ b_i)`;
  for (const c of j12.cells) c.sym = r`a = t_{M_1};\ b = t_{M_2}:\ \min(a_i;\ b_i)`;
  const m1 = [...j12.seq, ...g1, ...j21.seq];
  const m2 = [...j21.seq, ...g2, ...j12.seq];
  const sources = (job: number): WalkRef => {
    const k12 = j12.seq.indexOf(job);
    if (k12 >= 0) return { table: "S12", row: "Sec", col: k12 };
    const k21 = j21.seq.indexOf(job);
    if (k21 >= 0) return { table: "S21", row: "Sec", col: k21 };
    return { table: "R", row: "Ruta", col: job };
  };
  const machineCells: WalkCell[] = [];
  ([
    [m1, "M1", [g12, g1, g21], ["J^{12}", "J^{1}", "J^{21}"]],
    [m2, "M2", [g21, g2, g12], ["J^{21}", "J^{2}", "J^{12}"]],
  ] as const).forEach(([order, name, gs, names]) =>
    order.forEach((job, pos) => {
      const g = gs.findIndex((x) => x.includes(job));
      machineCells.push({
        table: "O",
        row: name,
        col: pos,
        value: `J${job + 1}`,
        label: `${name}; posición ${pos + 1}`,
        sym: `${name === "M1" ? "M_1" : "M_2"}:\\ ${names.join(r` \to `)}`,
        num: `${names[g]}:\\ ${J(job)}`,
        why:
          g === 0
            ? `Primero el grupo que empieza en ${name}, en el orden de Johnson.`
            : g === 1
              ? `Después, los que solo usan ${name}.`
              : `Al final, el grupo que llega a ${name} desde la otra máquina.`,
        src: [sources(job)],
      });
    }),
  );
  const seqT = (id: string, title: string, g: number[]) => makeTable(id, title, ordinals(Math.max(1, g.length)), [{ key: "Sec", label: "Secuencia" }]);
  const s12 = seqT("S12", "Johnson en J¹²", g12);
  const s21 = seqT("S21", "Johnson en J²¹ (M2 primero)", g21);
  const width = Math.max(m1.length, m2.length);
  const order = makeTable("O", "Orden de cada máquina", ordinals(width), [
    { key: "M1", label: "Orden de M1" },
    { key: "M2", label: "Orden de M2" },
  ]);
  return {
    groups: { tables: [routesTable(routes, false)], cells: groupCells },
    johnson: { tables: [routesTable(routes, true), ...(g12.length ? [s12] : []), ...(g21.length ? [s21] : [])], cells: [...j12.cells, ...j21.cells] },
    machines: {
      tables: [...(g12.length ? [doneTable(s12, j12.cells)] : []), ...(g21.length ? [doneTable(s21, j21.cells)] : []), routesTable(routes, true), order],
      cells: machineCells,
    },
    m1,
    m2,
  };
}

/** Fines leídos del Gantt y retraso L = C − d de cada trabajo. */
export function latenessWalk(C: readonly number[], d: readonly number[]): TableWalk {
  const n = C.length;
  const table = makeTable(
    "L",
    "Fines y retrasos",
    jobCols(n),
    [
      { key: "C", label: "Fin" },
      { key: "d", label: "Entrega" },
      { key: "L", label: "Retraso" },
    ],
    (row, c) => (row === "d" ? plain(d[c]!) : undefined),
  );
  const cells: WalkCell[] = [];
  C.forEach((v, i) =>
    cells.push({ table: "L", row: "C", col: i, value: plain(v), label: `Fin de ${jName(i)}`, num: `C_{${i + 1}} = ${tex(v)}`, why: "Fin de su última operación en el Gantt." }),
  );
  C.forEach((v, i) => {
    const L = v - d[i]!;
    cells.push({
      table: "L",
      row: "L",
      col: i,
      value: plain(L),
      label: `Retraso de ${jName(i)}`,
      sym: "L = C - d",
      num: `L_{${i + 1}} = ${tex(v)} - ${tex(d[i]!)} = ${tex(L)}`,
      why: L > 0 ? "Llega tarde." : L === 0 ? "Llega justo a tiempo." : "Llega antes de su entrega.",
      src: [
        { table: "L", row: "C", col: i },
        { table: "L", row: "d", col: i },
      ],
    });
  });
  return { tables: [table], cells };
}

// ── Carga de máquinas: método de los índices ──────────────────────────────

export type LoadOrder = { n: number; cost: readonly [number, number][]; time: readonly [number, number][] };

const machineCols = (m: number) => Array.from({ length: m }, (_, k) => `M${k + 1}`);
const jobRows = (n: number) => jobCols(n).map((key) => ({ key, label: key }));

/**
 * Método de los índices sobre tablas: coste y minutos de cada pedido en cada máquina, índices, carga con el índice 1 y
 * cada cambio a otra máquina hasta que todo cabe. Devuelve un paso con tabla para cada parte.
 */
export function indexWalks(orders: readonly LoadOrder[], cap: readonly number[]) {
  const n = orders.length;
  const m = cap.length;
  const cost = orders.map((o) => o.cost.map(([u, s]) => o.n * u + s));
  const time = orders.map((o) => o.time.map(([u, s]) => o.n * u + s));
  const { steps } = indexMethod({ cost, time, cap: [...cap] });
  const table = (id: string, title: string, values?: number[][], digits = 2) =>
    makeTable(id, title, machineCols(m), jobRows(n), values ? (row, c) => plain(values[Number(row.slice(1)) - 1]![c]!, digits) : undefined);
  const fill = (id: string, values: number[][], sym: string, show: (i: number, k: number) => string, what: string): WalkCell[] =>
    values.flatMap((row, i) =>
      row.map((v, k) => ({ table: id, row: `J${i + 1}`, col: k, value: plain(v), label: `${what} de ${jName(i)} en M${sub(k + 1)}`, sym, num: show(i, k) })),
    );
  const costCells = fill("c", cost, r`c = n \cdot c_u + c_s`, (i, k) => `c = ${tex(orders[i]!.n)} \\cdot ${tex(orders[i]!.cost[k]![0])} + ${tex(orders[i]!.cost[k]![1])} = ${tex(cost[i]![k]!)}`, "Coste");
  const timeCells = fill("t", time, r`t = n \cdot t_u + t_s`, (i, k) => `t = ${tex(orders[i]!.n)} \\cdot ${tex(orders[i]!.time[k]![0])} + ${tex(orders[i]!.time[k]![1])} = ${tex(time[i]![k]!)}`, "Minutos");
  const I = cost.map((row) => row.map((c) => c / Math.min(...row)));
  const indexCells: WalkCell[] = I.flatMap((row, i) =>
    row.map((v, k) => {
      const min = Math.min(...cost[i]!);
      return {
        table: "I",
        row: `J${i + 1}`,
        col: k,
        value: plain(v),
        label: `Índice de ${jName(i)} en M${sub(k + 1)}`,
        sym: r`I = \tfrac{c}{\min c}`,
        num: `I = \\tfrac{${tex(cost[i]![k]!)}}{${tex(min)}} ${rel(v)}`,
        why: v === 1 ? "Es su máquina más barata." : `En M${sub(k + 1)} cuesta un ${plain((v - 1) * 100, 0)} % más.`,
        src: cost[i]!.map((_, x) => ({ table: "c", row: `J${i + 1}`, col: x })),
      };
    }),
  );
  // Tabla de carga: minutos de cada pedido en la máquina donde está, el total y la capacidad.
  const loadRows = [...jobRows(n), { key: "Total", label: "Carga" }, { key: "Cap", label: "Capacidad" }];
  const loadOf = (assign: number[]) => cap.map((_, k) => assign.reduce((s, a, i) => s + (a === k ? time[i]![k]! : 0), 0));
  const loadTable = (assign: number[] | null) =>
    makeTable("L", "Carga (minutos)", machineCols(m), loadRows, (row, c) => {
      if (row === "Cap") return plain(cap[c]!);
      if (!assign) return undefined;
      if (row === "Total") return plain(loadOf(assign)[c]!);
      const i = Number(row.slice(1)) - 1;
      return assign[i] === c ? plain(time[i]![c]!) : "";
    });
  const totalCells = (assign: number[]): WalkCell[] =>
    loadOf(assign).map((l, k) => {
      const parts = assign.flatMap((a, i) => (a === k ? [time[i]![k]!] : []));
      const over = l > cap[k]!;
      return {
        table: "L",
        row: "Total",
        col: k,
        value: plain(l),
        label: `Carga de M${sub(k + 1)}`,
        sym: r`\sum t \le \text{capacidad}`,
        num: `${parts.map((x) => tex(x)).join(" + ")} = ${tex(l)} ${over ? ">" : r`\le`} ${tex(cap[k]!)}`,
        why: over ? `M${sub(k + 1)} se pasa de su capacidad.` : `M${sub(k + 1)} cabe.`,
        src: [...assign.flatMap((a, i) => (a === k ? [{ table: "L", row: `J${i + 1}`, col: k }] : [])), { table: "L", row: "Cap", col: k }],
      };
    });
  const first = steps[0]!.assign;
  const firstCells: WalkCell[] = first.map((k, i) => ({
    table: "L",
    row: `J${i + 1}`,
    col: k,
    value: plain(time[i]![k]!),
    label: `${jName(i)} a M${sub(k + 1)}`,
    sym: r`I = 1`,
    num: `I_{${i + 1}} = 1\\ \\text{en } M_{${k + 1}} \\Rightarrow t = ${tex(time[i]![k]!)}`,
    src: [
      { table: "I", row: `J${i + 1}`, col: k },
      { table: "t", row: `J${i + 1}`, col: k },
    ],
  }));
  const moveWalks = steps.slice(1).map((st, s) => {
    const before = steps[s]!.assign;
    const { job, to } = st.moved!;
    const from = before[job]!;
    const loadBefore = loadOf(before);
    const candidates = before.flatMap((a, i) => (a === from ? [i] : []));
    const cell: WalkCell = {
      table: "L",
      row: `J${job + 1}`,
      col: to,
      value: plain(time[job]![to]!),
      label: `${jName(job)} pasa de M${sub(from + 1)} a M${sub(to + 1)}`,
      sym: r`\min I\ \text{en la otra máquina}`,
      num: `${candidates.map((i) => `I_{${i + 1}} ${rel(I[i]![to]!)}`).join(r`;\ `)} \\Rightarrow ${J(job)}`,
      why: `M${sub(from + 1)} se pasa (${plain(loadBefore[from]!)} > ${plain(cap[from]!)}): se mueve el pedido que menos se encarece en M${sub(to + 1)}.`,
      src: candidates.map((i) => ({ table: "I", row: `J${i + 1}`, col: to })),
      also: [{ ref: { table: "L", row: `J${job + 1}`, col: from }, value: "" }],
    };
    return { tables: [table("I", "Índices", I), loadTable(before)], cells: [cell, ...totalCells(st.assign)] } satisfies TableWalk;
  });
  return {
    cost: { tables: [table("c", "Coste (€)")], cells: costCells } satisfies TableWalk,
    time: { tables: [table("c", "Coste (€)", cost), table("t", "Minutos")], cells: timeCells } satisfies TableWalk,
    index: { tables: [table("c", "Coste (€)", cost), table("I", "Índices")], cells: indexCells } satisfies TableWalk,
    load: { tables: [table("I", "Índices", I), table("t", "Minutos", time), loadTable(null)], cells: [...firstCells, ...totalCells(first)] } satisfies TableWalk,
    moves: moveWalks,
  };
}
