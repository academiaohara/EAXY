import { decimalNumber } from "../format";
import { givenKey, type TableWalk, type WalkCell, type WalkRef, type WalkTable } from "../ejercicios/table-walk";
import { mrpItem, netReq, ppGroup, type MrpInput, type MrpRow } from "./mrp";

/**
 * Tabla MRP de un artículo como paso con tabla (`ejercicios/table-walk.tsx`): las casillas en el orden en que se
 * calculan a mano, semana a semana (NN, RP, LP, EX), cada una con su regla en símbolos, la cuenta y qué significa. Los
 * números salen de `mrpItem`, así que coinciden con la tabla de la teoría.
 */

const r = String.raw;
const ROWS = [
  { key: "NB", label: "Necesidades brutas" },
  { key: "PP", label: "Pedidos pendientes" },
  { key: "NN", label: "Necesidades netas" },
  { key: "RP", label: "Recepción prevista" },
  { key: "LP", label: "Lanzamiento" },
  { key: "EX", label: "Existencias al final" },
];

const plain = (v: number) => decimalNumber(v).plain;
const tex = (v: number) => decimalNumber(v).tex;
/** NN y EX se escriben siempre; PP, RP, LP y NB, solo si no son cero (como en la tabla de la teoría). */
const shown = (row: string, v: number) => (row === "NN" || row === "EX" || v ? plain(v) : "");
const at = (v: readonly number[] | undefined, t: number) => v?.[t] ?? 0;

export type MrpWalkItem = {
  /** Nombre del artículo («A»): id de su tabla. */
  id: string;
  /** Rótulo de la tabla («A; partes-período»). */
  title: string;
  input: MrpInput;
  /** Brutas que salen de la explosión de los padres: si se da, las NB se calculan dentro del paso. */
  explosion?: { parents: { id: string; lp: readonly number[]; qty: number }[]; ext?: readonly number[] };
  /** Frase propia para una casilla («RP|1»: fila y semana desde 0), en lugar de la que se genera. */
  why?: Record<string, string>;
};

/**
 * Tabla MRP ya calculada, para verla en un paso siguiente: de ella salen las brutas de un hijo. Con `only`, solo esas
 * filas (lo normal es `["LP"]`: los lanzamientos del padre, en una franja).
 */
export function mrpDoneTable(item: Omit<MrpWalkItem, "explosion" | "why">, row: MrpRow = mrpItem(item.input), only?: readonly string[]): WalkTable {
  const n = item.input.nb.length;
  const given: Record<string, string> = { [givenKey("EX", -1)]: plain(item.input.ex0) };
  if (row.late) given[givenKey("LP", -1)] = plain(row.late);
  const values: Record<string, readonly number[]> = { NB: item.input.nb, PP: item.input.pp ?? [], NN: row.nn, RP: row.rp, LP: row.lp, EX: row.ex };
  for (const { key } of ROWS) for (let t = 0; t < n; t += 1) given[givenKey(key, t)] = shown(key, at(values[key], t));
  const rows = only ? ROWS.filter((x) => only.includes(x.key)) : ROWS;
  const lead = rows.some((x) => given[givenKey(x.key, -1)] !== undefined);
  return { id: item.id, title: item.title, cols: weekCols(n), ...(lead ? { lead: "0" } : {}), rows, given };
}

const weekCols = (n: number) => Array.from({ length: n }, (_, t) => `Sem. ${t + 1}`);

/** Paso con la tabla MRP de un artículo, casilla a casilla. `before`: tablas ya hechas que se ven encima. */
export function mrpWalk(item: MrpWalkItem, before: WalkTable[] = []): TableWalk {
  const { input, id } = item;
  const n = input.nb.length;
  const row = mrpItem(input);
  const ref = (rowKey: string, col: number): WalkRef => ({ table: id, row: rowKey, col });
  const exRef = (t: number) => ref("EX", t - 1);
  const exName = (t: number) => (t === 0 ? r`EX_0` : r`EX_{${t}}`);
  const exVal = (t: number) => (t === 0 ? input.ex0 : row.ex[t - 1]!);
  const cells: WalkCell[] = [];
  const why = (key: string, fallback: string) => item.why?.[key] ?? fallback;

  // Datos que se ven desde el principio: EX₀, pendientes y, sin explosión, las brutas.
  const given: Record<string, string> = { [givenKey("EX", -1)]: plain(input.ex0) };
  for (let t = 0; t < n; t += 1) {
    given[givenKey("PP", t)] = shown("PP", at(input.pp, t));
    if (!item.explosion) given[givenKey("NB", t)] = shown("NB", input.nb[t]!);
  }

  // Explosión: las brutas que no son cero, de los lanzamientos de los padres (y la demanda externa).
  if (item.explosion) {
    const { parents, ext } = item.explosion;
    const hasExt = Boolean(ext?.some((v) => v));
    for (let t = 0; t < n; t += 1) {
      if (!input.nb[t]) continue;
      const w = t + 1;
      const terms = parents.map((p) => r`${tex(p.qty)} \cdot LP_{${p.id},${w}}`);
      const nums = parents.map((p) => r`${tex(p.qty)} \cdot ${tex(at(p.lp, t))}`);
      if (hasExt) {
        terms.push(r`D_{${w}}`);
        nums.push(tex(at(ext, t)));
      }
      cells.push({
        ...ref("NB", t),
        value: plain(input.nb[t]!),
        label: `Necesidad bruta; semana ${w}`,
        sym: r`NB_{${w}} = ${terms.join(" + ")}`,
        num: r`NB_{${w}} = ${nums.join(" + ")} = ${tex(input.nb[t]!)}`,
        why: why(
          `NB|${t}`,
          hasExt && at(ext, t) ? "Lo que piden los lanzamientos de los padres esa semana, más la demanda externa." : "Cada padre que se lanza esta semana pide sus componentes ahora.",
        ),
        src: parents.filter((p) => at(p.lp, t)).map((p) => ({ table: p.id, row: "LP", col: t })),
      });
    }
  }

  let late = 0;
  for (let t = 0; t < n; t += 1) {
    const w = t + 1;
    const nb = input.nb[t]!;
    const pp = at(input.pp, t);
    const prev = exVal(t);
    const nn = row.nn[t]!;
    const short = nb + input.ss - (pp + prev);
    cells.push({
      ...ref("NN", t),
      value: plain(nn),
      label: `Necesidad neta; semana ${w}`,
      sym: r`NN_{${w}} = \max\{0;\ NB_{${w}} + SS - (PP_{${w}} + ${exName(t)})\}`,
      num: r`NN_{${w}} = \max\{0;\ ${tex(nb)} + ${tex(input.ss)} - (${tex(pp)} + ${tex(prev)})\} = ${tex(nn)}`,
      why: why(
        `NN|${t}`,
        short > 0
          ? `Faltan ${plain(short)} para entregar ${plain(nb)} y dejar las ${plain(input.ss)} de seguridad.`
          : "Lo que hay y lo que llega cubren la semana y el stock de seguridad.",
      ),
      src: [ref("NB", t), ref("PP", t), exRef(t)],
    });

    const rp = row.rp[t]!;
    if (rp) {
      cells.push({ ...ref("RP", t), value: plain(rp), ...rpCalc(input, row, t), why: why(`RP|${t}`, rpWhy(input, row, t)), src: [ref("NN", t)] });
      const lt = input.lt;
      const col = t - lt >= 0 ? t - lt : -1;
      if (col < 0) late += rp;
      cells.push({
        ...ref("LP", col),
        value: plain(col >= 0 ? rp : late),
        label: col >= 0 ? `Lanzamiento; semana ${col + 1}` : "Lanzamiento atrasado",
        sym: r`LP_{t - TS} = RP_t`,
        num: r`LP_{${w} - ${lt}} = LP_{${t + 1 - lt}} = ${tex(rp)}`,
        why: why(
          `LP|${t}`,
          col >= 0
            ? `Tarda ${plain(lt)} ${lt === 1 ? "semana" : "semanas"} en llegar: se lanza en la semana ${col + 1}.`
            : "Habría que haberlo lanzado antes de empezar: es un pedido atrasado y el MRP solo lo avisa.",
        ),
        src: [ref("RP", t)],
      });
    }

    const ex = row.ex[t]!;
    cells.push({
      ...ref("EX", t),
      value: plain(ex),
      label: `Existencias al final; semana ${w}`,
      sym: r`EX_{${w}} = ${exName(t)} + PP_{${w}} + RP_{${w}} - NB_{${w}}`,
      num: r`EX_{${w}} = ${tex(prev)} + ${tex(pp)} + ${tex(rp)} - ${tex(nb)} = ${tex(ex)}`,
      why: why(`EX|${t}`, ex > input.ss ? `Sobran ${plain(ex - input.ss)} por encima del stock de seguridad: pasan a la semana siguiente.` : "Queda justo el stock de seguridad."),
      src: [exRef(t), ref("PP", t), ref("RP", t), ref("NB", t)],
    });
  }

  const table: WalkTable = { id, title: item.title, cols: weekCols(n), lead: "0", rows: ROWS, given };
  return { tables: [...before, table], cells };
}

/** Netas que saldrían con lote a lote desde la semana `t`: las que agrupan POQ y partes-período. */
function futureNets(input: MrpInput, t: number, exPrev: number): number[] {
  const out: number[] = [];
  let ex = exPrev;
  for (let k = t; k < input.nb.length; k += 1) {
    const nn = netReq(input.nb[k]!, input.ss, at(input.pp, k), ex);
    out.push(nn);
    ex = ex + at(input.pp, k) + nn - input.nb[k]!;
  }
  return out;
}

/** Regla y cuenta de la recepción prevista, según el tipo de lote. */
function rpCalc(input: MrpInput, row: MrpRow, t: number): { label: string; sym: string; num: string } {
  const w = t + 1;
  const rp = row.rp[t]!;
  const nn = row.nn[t]!;
  const rule = input.rule;
  const label = `Recepción prevista; semana ${w}`;
  const exPrev = t === 0 ? input.ex0 : row.ex[t - 1]!;
  if (rule.kind === "PP") {
    const future = futureNets(input, t, exPrev);
    const { take, trace } = ppGroup(future, rule.epp);
    const parts: string[] = [];
    for (let k = 2; k <= Math.min(take + 1, future.length); k += 1) {
      const added = (k - 1) * future[k - 1]!;
      const total = trace[k - 2]! + added;
      const sign = total > rule.epp ? ">" : r`\le`;
      parts.push(r`pp(${k}) = ${k > 2 ? `${tex(trace[k - 2]!)} + ` : ""}${k - 1} \cdot ${tex(future[k - 1]!)} = ${tex(total)} ${sign} ${tex(rule.epp)}`);
    }
    const sum = future.slice(0, take).map(tex).join(" + ");
    const total = future.slice(0, take).reduce((a, b) => a + b, 0);
    const sep = r`;\ `;
    const tail = rp !== total ? r` \to ${tex(rp)}` : "";
    return {
      label,
      sym: r`EPP = c_L / c_h = ${tex(rule.epp)}`,
      num: `${parts.join(sep)}${parts.length ? r` \Rightarrow ` : ""}RP_{${w}} = ${take > 1 ? `${sum} = ` : ""}${tex(total)}${tail}`,
    };
  }
  if (rule.kind === "POQ") {
    const future = futureNets(input, t, exPrev).slice(0, rule.periods);
    return {
      label,
      sym: r`RP_t = NN_t + \dots + NN_{t + ${rule.periods - 1}}`,
      num: r`RP_{${w}} = ${future.map(tex).join(" + ")}${rule.min && rp > future.reduce((a, b) => a + b, 0) ? r` \to ${tex(rule.min)}` : ""} = ${tex(rp)}`,
    };
  }
  if (rule.kind === "FOQ") return { label, sym: r`RP_t = \lceil NN_t / Q \rceil \cdot Q`, num: r`RP_{${w}} = \lceil ${tex(nn)} / ${tex(rule.q)} \rceil \cdot ${tex(rule.q)} = ${tex(rp)}` };
  if (rule.min && rp > nn && (!rule.mult || rp === rule.min))
    return { label, sym: r`RP_t = \max\{NN_t;\ Q_{min}\}`, num: r`RP_{${w}} = \max\{${tex(nn)};\ ${tex(rule.min)}\} = ${tex(rp)}` };
  if (rule.mult && rp > nn)
    return { label, sym: r`RP_t = \lceil NN_t / m \rceil \cdot m`, num: r`RP_{${w}} = \lceil ${tex(nn)} / ${tex(rule.mult)} \rceil \cdot ${tex(rule.mult)} = ${tex(rp)}` };
  return { label, sym: r`RP_t = NN_t`, num: r`RP_{${w}} = ${tex(rp)}` };
}

function rpWhy(input: MrpInput, row: MrpRow, t: number): string {
  const rule = input.rule;
  if (rule.kind === "PP") {
    const exPrev = t === 0 ? input.ex0 : row.ex[t - 1]!;
    const future = futureNets(input, t, exPrev);
    const { take } = ppGroup(future, rule.epp);
    const total = future.slice(0, take).reduce((a, b) => a + b, 0);
    if (rule.min && row.rp[t]! > total) return `${take > 1 ? `Se juntan ${take} semanas` : "La neta va sola"}, y el lote sube al mínimo de ${plain(rule.min)}.`;
    if (future.length === 1) return "Es la última semana: no hay nada que juntar.";
    return take > 1
      ? `Guardar lo de ${take - 1 === 1 ? "la semana siguiente" : `las ${take - 1} semanas siguientes`} cuesta menos que otro pedido: se juntan.`
      : "Guardar la semana siguiente costaría más que otro pedido: el lote va solo.";
  }
  if (rule.kind === "POQ") return `Cada pedido cubre las netas de ${rule.periods} semanas seguidas: esta y las ${rule.periods - 1} siguientes.`;
  if (rule.kind === "FOQ") return `Se pide en lotes de ${plain(rule.q)}.`;
  const nn = row.nn[t]!;
  const rp = row.rp[t]!;
  if (rp === nn) return "Lote a lote: se recibe justo lo que falta.";
  if (rule.min && rp === rule.min) return `Faltan ${plain(nn)}, menos que el lote mínimo: se piden ${plain(rule.min)} y sobran ${plain(rp - nn)}.`;
  if (rule.mult === 2) return `Se pide en números pares: ${plain(nn)} sube a ${plain(rp)}.`;
  return `Se pide en múltiplos de ${plain(rule.mult ?? 1)}: ${plain(nn)} sube a ${plain(rp)}.`;
}
