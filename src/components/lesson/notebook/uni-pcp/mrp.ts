/** Cálculos del Tema 6 (MRP): tabla de un artículo, tipos de lote, explosión de necesidades y costes. */

export type LotRule =
  | { kind: "L4L"; min?: number; mult?: number }
  | { kind: "POQ"; periods: number; min?: number }
  | { kind: "PP"; epp: number; min?: number }
  | { kind: "FOQ"; q: number };

export type MrpInput = {
  /** Necesidades brutas por periodo (1…n). */
  nb: readonly number[];
  /** Pedidos pendientes (recepciones ya lanzadas) por periodo. */
  pp?: readonly number[];
  ex0: number;
  ss: number;
  /** Tiempo de suministro, en periodos. */
  lt: number;
  rule: LotRule;
};

export type MrpRow = {
  nn: number[];
  rp: number[];
  lp: number[];
  ex: number[];
  /** Lanzamientos que tendrían que haberse hecho antes del periodo 1 (pedido atrasado). */
  late: number;
  /** Número de pedidos (recepciones). */
  orders: number;
};

const at = (v: readonly number[] | undefined, t: number) => v?.[t] ?? 0;

/** Necesidad neta: lo que falta para cubrir las brutas y dejar el stock de seguridad. */
export const netReq = (nb: number, ss: number, pp: number, exPrev: number) => Math.max(0, nb + ss - (pp + exPrev));

/** Necesidades netas de los periodos siguientes si desde `from` se pidiera lote a lote, con existencias `exPrev`. */
function futureL4L(inp: MrpInput, from: number, exPrev: number): number[] {
  const out: number[] = [];
  let ex = exPrev;
  for (let t = from; t < inp.nb.length; t += 1) {
    const nn = netReq(inp.nb[t]!, inp.ss, at(inp.pp, t), ex);
    out.push(nn);
    ex = ex + at(inp.pp, t) + nn - inp.nb[t]!;
  }
  return out;
}

/** Cuántos periodos agrupa la regla partes-período: mientras la suma pp(k) = pp(k−1) + (k−1)·NNₖ no pase de EPP. */
export function ppGroup(nns: readonly number[], epp: number): { take: number; trace: number[] } {
  const trace = [0];
  let take = 1;
  for (let k = 2; k <= nns.length; k += 1) {
    const next = trace[k - 2]! + (k - 1) * nns[k - 1]!;
    if (next > epp) break;
    trace.push(next);
    take = k;
  }
  return { take, trace };
}

const roundLot = (q: number, rule: LotRule) => {
  let lot = q;
  if ("min" in rule && rule.min) lot = Math.max(lot, rule.min);
  if (rule.kind === "L4L" && rule.mult) lot = Math.ceil(lot / rule.mult) * rule.mult;
  if (rule.kind === "FOQ") lot = Math.ceil(q / rule.q) * rule.q;
  return lot;
};

/** Tabla MRP de un artículo, periodo a periodo. */
export function mrpItem(inp: MrpInput): MrpRow {
  const n = inp.nb.length;
  const nn = Array.from({ length: n }, () => 0);
  const rp = Array.from({ length: n }, () => 0);
  const lp = Array.from({ length: n }, () => 0);
  const ex = Array.from({ length: n }, () => 0);
  let late = 0;
  let orders = 0;
  let prev = inp.ex0;
  for (let t = 0; t < n; t += 1) {
    nn[t] = netReq(inp.nb[t]!, inp.ss, at(inp.pp, t), prev);
    if (nn[t]! > 0) {
      let q = nn[t]!;
      if (inp.rule.kind === "POQ" || inp.rule.kind === "PP") {
        const future = futureL4L(inp, t, prev);
        const take = inp.rule.kind === "POQ" ? inp.rule.periods : ppGroup(future, inp.rule.epp).take;
        q = future.slice(0, take).reduce((a, b) => a + b, 0);
      }
      rp[t] = roundLot(q, inp.rule);
      orders += 1;
      if (t - inp.lt >= 0) lp[t - inp.lt] = rp[t]!;
      else late += rp[t]!;
    }
    ex[t] = prev + at(inp.pp, t) + rp[t]! - inp.nb[t]!;
    prev = ex[t]!;
  }
  return { nn, rp, lp, ex, late, orders };
}

/** Necesidades brutas de un componente: lanzamientos de cada padre por su multiplicidad, más la demanda externa. */
export function gross(parents: readonly { lp: readonly number[]; qty: number }[], n: number, ext?: readonly number[]): number[] {
  return Array.from({ length: n }, (_, t) => parents.reduce((s, p) => s + p.qty * (p.lp[t] ?? 0), at(ext, t)));
}

/** Periodos del POQ: √(2·cL / (δ·ch)), con δ la demanda neta media por periodo. */
export function poqPeriods(nnTotal: number, horizon: number, cl: number, ch: number, round: "up" | "nearest" = "up") {
  const delta = nnTotal / horizon;
  const raw = Math.sqrt((2 * cl) / (delta * ch));
  return { delta, raw, periods: Math.max(1, round === "up" ? Math.ceil(raw - 1e-9) : Math.round(raw)) };
}

/** Coste de una tabla: lanzamientos por cL y existencias de final de periodo por ch. */
export function mrpCost(row: MrpRow, cl: number, ch: number) {
  const stock = row.ex.reduce((a, b) => a + b, 0);
  return { orders: row.orders, stock, total: row.orders * cl + stock * ch };
}

/** Coste de la mejor agrupación de unas necesidades netas (Wagner-Whitin): cada lote cubre periodos seguidos. */
export function bestGrouping(nns: readonly number[], cl: number, ch: number): { cost: number; cuts: number[] } {
  const n = nns.length;
  const best: number[] = [0];
  const from: number[] = [0];
  for (let j = 1; j <= n; j += 1) {
    best[j] = Infinity;
    for (let i = 0; i < j; i += 1) {
      if (nns.slice(i, j).every((v) => v === 0) && i > 0) continue;
      const hold = nns.slice(i, j).reduce((s, v, k) => s + v * k * ch, 0);
      const order = nns.slice(i, j).some((v) => v > 0) ? cl : 0;
      const c = best[i]! + order + hold;
      if (c < best[j]!) {
        best[j] = c;
        from[j] = i;
      }
    }
  }
  const cuts: number[] = [];
  for (let j = n; j > 0; j = from[j]!) cuts.unshift(from[j]!);
  return { cost: best[n]!, cuts };
}

/** Coste de agrupar unas necesidades netas en lotes que empiezan en `starts` (índices de periodo). */
export function groupingCost(nns: readonly number[], starts: readonly number[], cl: number, ch: number) {
  const s = [...new Set([0, ...starts])].sort((a, b) => a - b);
  let orders = 0;
  let hold = 0;
  s.forEach((i, k) => {
    const j = s[k + 1] ?? nns.length;
    const slice = nns.slice(i, j);
    if (slice.some((v) => v > 0)) orders += 1;
    hold += slice.reduce((acc, v, d) => acc + v * d, 0);
  });
  return { orders, hold, total: orders * cl + hold * ch };
}
