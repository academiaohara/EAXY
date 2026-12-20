import { decimalNumber } from "../format";
import { givenKey, type TableWalk, type WalkCell, type WalkRef, type WalkTable } from "../ejercicios/table-walk";
import { chaseShifts, levelShifts, rrp, whatIf, type RrpLine, type WhatIfData } from "./agregado";

/**
 * Pasos con tabla del Tema 3 (Planificación agregada) para los ejercicios (`ejercicios/table-walk.tsx`): el método
 * tabular mes a mes, el plan nivelado y el de caza por semanas y la lista de recursos. Los números salen de
 * `uni-pcp/agregado.ts`, así que coinciden con la teoría.
 */

const r = String.raw;
/** Miles con espacio fino (50 000) a partir de 10 000, como en el resto del tema. */
function num(v: number, digits = 2) {
  const n = decimalNumber(v, digits);
  const group = (s: string, sep: string) => {
    const neg = s.startsWith("-") || s.startsWith("−");
    const body = neg ? s.slice(1) : s;
    const [int, ...rest] = body.split(/(?=[,{])/);
    if (int!.length < 5) return s;
    const g = int!.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return `${neg ? s[0] : ""}${g}${rest.join("")}`;
  };
  return { plain: group(n.plain, "\u202F"), tex: group(n.tex, r`\,`), exact: n.exact };
}
const plain = (v: number) => num(v).plain;
const tex = (v: number) => num(v).tex;
const cols = (n: number) => Array.from({ length: n }, (_, t) => `${t + 1}`);

function table(id: string, title: string, n: number, rows: { key: string; label: string }[], values: Record<string, readonly (number | null | undefined)[]>, lead?: { head: string; values: Record<string, number> }): WalkTable {
  const given: Record<string, string> = {};
  for (const [row, vs] of Object.entries(values)) vs.forEach((v, t) => v !== null && v !== undefined && (given[givenKey(row, t)] = plain(v)));
  if (lead) for (const [row, v] of Object.entries(lead.values)) given[givenKey(row, -1)] = plain(v);
  return { id, title, cols: cols(n), lead: lead?.head, rows, given };
}

// ── Método tabular ────────────────────────────────────────────────────────

/**
 * Método tabular con plantilla fija: cada mes, los precocinados que de verdad hay que hacer (restando el stock del mes
 * anterior), los obreros que pide el mes y, según sobren o falten, el stock o la falta, lo subcontratado y lo que
 * queda sin servir. Después, el plan: repostería propia y precocinados que se fabrican.
 */
export function whatIfWalks(d: WhatIfData) {
  const res = whatIf(d);
  const n = d.days.length;
  const id = "T";
  const rows = [
    { key: "Días", label: "Días laborables" },
    { key: "Rep", label: "Necesidad de repostería" },
    { key: "Pre", label: "Necesidad de precocinados" },
    { key: "Pre'", label: "Precocinados que hay que hacer" },
    { key: "W", label: "Obreros que pide el mes" },
    { key: "S", label: "Stock de precocinados" },
    { key: "Falta", label: "Repostería que falta" },
    { key: "Sub", label: "Subcontratada" },
    { key: "No", label: "Sin servir" },
  ];
  const data = { Días: d.days, Rep: d.needB, Pre: d.needA };
  const ref = (row: string, t: number): WalkRef => ({ table: id, row, col: t });
  const cells: WalkCell[] = [];
  res.need.forEach((w, t) => {
    const prevS = t === 0 ? 0 : res.stock[t - 1]!;
    const a = res.realA[t]!;
    cells.push({
      ...ref("Pre'", t),
      value: plain(a),
      label: `Precocinados que hay que hacer; mes ${t + 1}`,
      sym: r`\text{Pre}' = \text{Pre}_t - S_{t-1}`,
      num: prevS ? `\\text{Pre}' = ${tex(d.needA[t]!)} - ${tex(prevS)} = ${tex(a)}` : `\\text{Pre}' = ${tex(a)}`,
      why: prevS ? "El stock del mes anterior ya está hecho." : t === 0 ? "No hay stock del mes anterior." : "El mes anterior no quedó stock.",
      src: [ref("Pre", t), ...(t > 0 ? [ref("S", t - 1)] : [])],
    });
    cells.push({
      ...ref("W", t),
      value: plain(w),
      label: `Obreros; mes ${t + 1}`,
      sym: r`W = \tfrac{\text{Rep}}{${tex(d.rateB)} \cdot \text{días}} + \tfrac{\text{Pre}'}{${tex(d.rateA)} \cdot \text{días}}`,
      num: `W_{${t + 1}} = \\tfrac{${tex(d.needB[t]!)}}{${tex(d.rateB * d.days[t]!)}} + \\tfrac{${tex(a)}}{${tex(d.rateA * d.days[t]!)}} ${Math.abs(d.needB[t]! / (d.rateB * d.days[t]!) + a / (d.rateA * d.days[t]!) - w) < 1e-9 ? "=" : r`\approx`} ${tex(w)}`,
      why: w < d.workers ? `Menos que los ${plain(d.workers)} de la plantilla: sobran obreros.` : w > d.workers ? `Más que los ${plain(d.workers)} de la plantilla: faltan obreros.` : undefined,
      src: [ref("Rep", t), ref("Pre'", t), ref("Días", t)],
    });
    const spare = d.workers - w;
    if (spare > 0) {
      const made = spare * d.rateA * d.days[t]!;
      const s = res.stock[t]!;
      cells.push({
        ...ref("S", t),
        value: plain(s),
        label: `Stock de precocinados; mes ${t + 1}`,
        sym: r`S = \min(${tex(d.maxStock)};\ (W_0 - W) \cdot ${tex(d.rateA)} \cdot \text{días})`,
        num:
          made > d.maxStock
            ? `S = \\min(${tex(d.maxStock)};\\ ${tex(spare)} \\cdot ${tex(d.rateA)} \\cdot ${tex(d.days[t]!)}) = \\min(${tex(d.maxStock)};\\ ${tex(made)}) = ${tex(s)}`
            : `S = ${tex(spare)} \\cdot ${tex(d.rateA)} \\cdot ${tex(d.days[t]!)} = ${tex(s)}`,
        why:
          made > d.maxStock
            ? `Se podrían hacer ${plain(made)}, pero el tope es ${plain(d.maxStock)}: el resto del tiempo, mantenimiento.`
            : "Los obreros que sobran hacen precocinados para stock.",
        src: [ref("W", t)],
      });
    } else if (spare < 0) {
      const lack = res.lack[t]!;
      const sub = res.sub[t]!;
      cells.push({
        ...ref("Falta", t),
        value: plain(lack),
        label: `Repostería que falta; mes ${t + 1}`,
        sym: r`\text{falta} = (W - W_0) \cdot ${tex(d.rateB)} \cdot \text{días}`,
        num: `\\text{falta} = ${tex(-spare)} \\cdot ${tex(d.rateB)} \\cdot ${tex(d.days[t]!)} = ${tex(lack)}`,
        why: "Los obreros que faltan se pasan a piezas de repostería.",
        src: [ref("W", t)],
      });
      cells.push({
        ...ref("Sub", t),
        value: plain(sub),
        label: `Subcontratada; mes ${t + 1}`,
        sym: r`\text{sub} = \min(\text{falta};\ ${tex(d.maxSub)})`,
        num: `\\text{sub} = \\min(${tex(lack)};\\ ${tex(d.maxSub)}) = ${tex(sub)}`,
        why: lack > d.maxSub ? "La falta pasa del tope de subcontratación." : "Cabe entera en el tope de subcontratación.",
        src: [ref("Falta", t)],
      });
      if (lack > sub)
        cells.push({
          ...ref("No", t),
          value: plain(lack - sub),
          label: `Sin servir; mes ${t + 1}`,
          sym: r`\text{sin servir} = \text{falta} - \text{sub}`,
          num: `${tex(lack)} - ${tex(sub)} = ${tex(lack - sub)}`,
          why: "Lo que no cabe en la subcontratación se queda sin servir.",
          src: [ref("Falta", t), ref("Sub", t)],
        });
    }
  });
  const rule: WalkTable = table(id, "Regla, mes a mes", n, rows, data);
  const ruleDone: WalkTable = {
    ...rule,
    given: {
      ...rule.given,
      ...Object.fromEntries(cells.map((c) => [givenKey(c.row!, c.col!), c.value])),
    },
  };
  // Plan agregado.
  const planId = "Plan";
  const own = d.needB.map((b, t) => b - res.lack[t]!);
  const made = res.realA.map((a, t) => a + res.stock[t]!);
  const planRows = [
    { key: "Rep", label: "Repostería propia" },
    { key: "Sub", label: "Repostería subcontratada" },
    { key: "Pre", label: "Precocinados que se fabrican" },
  ];
  const pref = (row: string, t: number): WalkRef => ({ table: planId, row, col: t });
  const planCells: WalkCell[] = [
    ...own.map((v, t) => ({
      ...pref("Rep", t),
      value: plain(v),
      label: `Repostería propia; mes ${t + 1}`,
      sym: r`\text{propia} = \text{Rep} - \text{falta}`,
      num: res.lack[t] ? `${tex(d.needB[t]!)} - ${tex(res.lack[t]!)} = ${tex(v)}` : `${tex(v)}`,
      why: res.lack[t] ? undefined : "No falta nada: la hace toda la plantilla.",
      src: [ref("Rep", t), ...(res.lack[t] ? [ref("Falta", t)] : [])],
    })),
    ...made.map((v, t) => ({
      ...pref("Pre", t),
      value: plain(v),
      label: `Precocinados; mes ${t + 1}`,
      sym: r`\text{Pre}' + S_t`,
      num: res.stock[t] ? `${tex(res.realA[t]!)} + ${tex(res.stock[t]!)} = ${tex(v)}` : `${tex(v)}`,
      why: res.stock[t] ? "Lo necesario ese mes más lo que se fabrica para stock." : undefined,
      src: [ref("Pre'", t), ...(res.stock[t] ? [ref("S", t)] : [])],
    })),
  ];
  return {
    res,
    rule: { tables: [rule], cells } satisfies TableWalk,
    plan: { tables: [ruleDone, table(planId, "Plan agregado", n, planRows, { Sub: res.sub.map((s) => s || null) })], cells: planCells } satisfies TableWalk,
  };
}

// ── Nivelar y perseguir por turnos ────────────────────────────────────────

/**
 * Taller por turnos: semanas niveladas (el mismo número de coches por turno) y semanas de caza (lo justo para dejar los
 * pendientes deseados). Una tabla por semanas con turnos, llegadas, coches por turno, preparados, pendientes y mecánicos.
 */
export function shiftWalks(o: {
  b0: number;
  bLevel: number;
  levelReceived: readonly number[];
  chaseReceived: readonly number[];
  desired: readonly number[];
  shifts: readonly number[];
  perMechanic: number;
  turns: number;
}) {
  const nl = o.levelReceived.length;
  const level = levelShifts(o.b0, o.bLevel, o.levelReceived, o.shifts.slice(0, nl));
  const chase = chaseShifts(o.bLevel, o.desired, o.chaseReceived, o.shifts.slice(nl));
  const n = o.shifts.length;
  const id = "S";
  const rows = [
    { key: "Turnos", label: "Turnos de la semana" },
    { key: "Llegan", label: "Coches que llegan" },
    { key: "c/t", label: "Coches por turno" },
    { key: "P", label: "Coches preparados" },
    { key: "B", label: "Pendientes" },
    { key: "Mec", label: "Mecánicos" },
  ];
  const received = [...o.levelReceived, ...o.chaseReceived];
  const mechLevel = (level.perShift * o.turns) / o.perMechanic;
  const ref = (row: string, t: number): WalkRef => ({ table: id, row, col: t });
  const base = { Turnos: o.shifts, Llegan: received };
  const levelKnown = { ...base, "c/t": [...Array(nl).fill(level.perShift)], Mec: [...Array(nl).fill(mechLevel)] };
  const t0 = (extra: Record<string, readonly (number | null | undefined)[]>) => table(id, "Taller, semana a semana", n, rows, extra, { head: "0", values: { B: o.b0 } });

  const prodCells: WalkCell[] = level.production.map((p, t) => ({
    ...ref("P", t),
    value: plain(p),
    label: `Preparados; semana ${t + 1}`,
    sym: r`P_t = \text{coches por turno} \cdot \text{turnos}_t`,
    num: `P_{${t + 1}} = ${tex(level.perShift)} \\cdot ${tex(o.shifts[t]!)} = ${tex(p)}`,
    why: o.shifts[t]! < Math.max(...o.shifts) ? "Semana con fiesta: menos turnos." : undefined,
    src: [ref("c/t", t), ref("Turnos", t)],
  }));
  const backlogCells = (from: number, prod: readonly number[], values: readonly number[]): WalkCell[] =>
    values.map((b, k) => {
      const t = from + k;
      const prev = t === 0 ? o.b0 : t === nl ? o.bLevel : values[k - 1]!;
      return {
        ...ref("B", t),
        value: plain(b),
        label: `Pendientes; semana ${t + 1}`,
        sym: r`B_t = B_{t-1} + \text{llegan}_t - P_t`,
        num: `B_{${t + 1}} = ${tex(prev)} + ${tex(received[t]!)} - ${tex(prod[k]!)} = ${tex(b)}`,
        why: b > prev ? "Llegan más de los que se preparan: los pendientes suben." : undefined,
        src: [ref("B", t - 1), ref("Llegan", t), ref("P", t)],
      };
    });
  const levelB = backlogCells(0, level.production, level.backlog);
  const chaseCells: WalkCell[] = chase.production.flatMap((p, k) => {
    const t = nl + k;
    const prev = k === 0 ? o.bLevel : o.desired[k - 1]!;
    return [
      {
        ...ref("B", t),
        value: plain(o.desired[k]!),
        label: `Pendientes deseados; semana ${t + 1}`,
        sym: r`B_t = B_{t-1} - 1`,
        num: `B_{${t + 1}} = ${tex(prev)} - 1 = ${tex(o.desired[k]!)}`,
        src: [ref("B", t - 1)],
      },
      {
        ...ref("P", t),
        value: plain(p),
        label: `Preparados; semana ${t + 1}`,
        sym: r`P_t = B_{t-1} + \text{llegan}_t - B_t`,
        num: `P_{${t + 1}} = ${tex(prev)} + ${tex(o.chaseReceived[k]!)} - ${tex(o.desired[k]!)} = ${tex(p)}`,
        why: k === 0 ? "Lo justo para dejar un pendiente menos." : undefined,
        src: [ref("B", t - 1), ref("Llegan", t), ref("B", t)],
      },
    ];
  });
  const mechCells: WalkCell[] = chase.perShift.flatMap((c, k) => {
    const t = nl + k;
    const mec = Math.ceil((c * o.turns) / o.perMechanic - 1e-9);
    return [
      {
        ...ref("c/t", t),
        value: plain(c),
        label: `Coches por turno; semana ${t + 1}`,
        sym: r`\tfrac{P_t}{\text{turnos}_t}`,
        num: `\\tfrac{${tex(chase.production[k]!)}}{${tex(o.shifts[t]!)}} = ${tex(c)}`,
        src: [ref("P", t), ref("Turnos", t)],
      },
      {
        ...ref("Mec", t),
        value: plain(mec),
        label: `Mecánicos; semana ${t + 1}`,
        sym: `\\text{mecánicos} = \\tfrac{\\text{coches por turno} \\cdot ${o.turns}\\ \\text{turnos}}{${o.perMechanic}\\ \\text{por mecánico}}`,
        num: `\\tfrac{${tex(c)} \\cdot ${o.turns}}{${o.perMechanic}} = ${tex(mec)}`,
        why: mec > mechLevel ? `${plain(mec - mechLevel)} más que la plantilla nivelada: vienen de la ETT.` : undefined,
        src: [ref("c/t", t)],
      },
    ];
  });
  const afterLevel = { ...levelKnown, P: level.production, B: level.backlog };
  const afterChase = { ...afterLevel, P: [...level.production, ...chase.production], B: [...level.backlog, ...o.desired] };
  return {
    level,
    chase,
    mechLevel,
    production: { tables: [t0(levelKnown)], cells: prodCells } satisfies TableWalk,
    backlog: { tables: [t0({ ...levelKnown, P: level.production })], cells: levelB } satisfies TableWalk,
    chaseProduction: { tables: [t0(afterLevel)], cells: chaseCells } satisfies TableWalk,
    mechanics: { tables: [t0(afterChase)], cells: mechCells } satisfies TableWalk,
  };
}

// ── Lista de recursos ─────────────────────────────────────────────────────

/** Lista de recursos: consumo de la unidad media de cada línea, carga de cada recurso y relación con lo disponible. */
export function rrpWalks(lines: readonly (RrpLine & { name: string })[], available: readonly number[], resources: readonly string[]) {
  const res = rrp(lines, available);
  const famId = "F";
  const famRows = lines.flatMap((l, j) => l.families.map((_, f) => ({ key: `L${j + 1}F${f + 1}`, label: `${l.name}; familia ${f + 1}` })));
  const fam: WalkTable = {
    id: famId,
    title: "Consumo por unidad (horas) y mix",
    cols: ["Mix", ...resources],
    rows: famRows,
    given: Object.fromEntries(
      lines.flatMap((l, j) =>
        l.families.flatMap((f, k) => [
          [givenKey(`L${j + 1}F${k + 1}`, 0), `${plain(f.mix * 100)} %`],
          ...resources.map((_, x) => [givenKey(`L${j + 1}F${k + 1}`, x + 1), plain(f.use[x] ?? 0)]),
        ]),
      ),
    ),
  };
  const uId = "U";
  const uTable = (done: number): WalkTable => ({
    id: uId,
    title: "Unidad media (horas)",
    cols: [...resources],
    rows: lines.map((l, j) => ({ key: `L${j + 1}`, label: l.name })),
    given: Object.fromEntries(lines.slice(0, done).flatMap((_, j) => resources.map((_, x) => [givenKey(`L${j + 1}`, x), plain(res.perUnit[j]![x]!)]))),
  });
  const unitCells = (j: number): WalkCell[] =>
    resources.map((name, x) => {
      const fs = lines[j]!.families.filter((f) => (f.use[x] ?? 0) !== 0);
      return {
        table: uId,
        row: `L${j + 1}`,
        col: x,
        value: plain(res.perUnit[j]![x]!),
        label: `${lines[j]!.name}; ${name}`,
        sym: r`u = \textstyle\sum \text{mix}_i \cdot h_i`,
        num: fs.length ? `${fs.map((f) => `${tex(f.mix)} \\cdot ${tex(f.use[x]!)}`).join(" + ")} = ${tex(res.perUnit[j]![x]!)}` : "u = 0",
        why: fs.length < lines[j]!.families.length ? "Las familias que no usan este recurso (o se subcontratan) cuentan con 0." : undefined,
        src: lines[j]!.families.map((_, k) => ({ table: famId, row: `L${j + 1}F${k + 1}`, col: x + 1 })),
      };
    });
  const lId = "C";
  const loadRows = [...lines.map((l, j) => ({ key: `L${j + 1}`, label: `Carga de la ${l.name.toLowerCase()}` })), { key: "Total", label: "Carga total" }, { key: "Disp", label: "Disponible" }, { key: "%", label: "Carga entre disponible" }];
  const loadTable = (withLoad: boolean): WalkTable => ({
    id: lId,
    title: "Carga (horas)",
    cols: [...resources],
    rows: loadRows,
    given: Object.fromEntries([
      ...available.map((a, x) => [givenKey("Disp", x), plain(a)]),
      ...(withLoad ? [...lines.flatMap((_, j) => resources.map((_, x) => [givenKey(`L${j + 1}`, x), plain(res.load[j]![x]!)])), ...res.total.map((v, x) => [givenKey("Total", x), plain(v)])] : []),
    ]),
  });
  const loadCells: WalkCell[] = [
    ...lines.flatMap((l, j) =>
      resources.map((name, x) => ({
        table: lId,
        row: `L${j + 1}`,
        col: x,
        value: plain(res.load[j]![x]!),
        label: `${l.name}; ${name}`,
        sym: r`\text{carga} = Q \cdot u`,
        num: `${tex(l.qty)} \\cdot ${tex(res.perUnit[j]![x]!)} = ${tex(res.load[j]![x]!)}`,
        src: [{ table: uId, row: `L${j + 1}`, col: x }],
      })),
    ),
    ...resources.map((name, x) => ({
      table: lId,
      row: "Total",
      col: x,
      value: plain(res.total[x]!),
      label: `Carga total; ${name}`,
      sym: r`\textstyle\sum \text{carga}`,
      num: `${lines.map((_, j) => tex(res.load[j]![x]!)).join(" + ")} = ${tex(res.total[x]!)}`,
      src: lines.map((_, j) => ({ table: lId, row: `L${j + 1}`, col: x })),
    })),
  ];
  const ratioCells: WalkCell[] = resources.map((name, x) => {
    const v = res.total[x]! / available[x]!;
    return {
      table: lId,
      row: "%",
      col: x,
      value: `${plain(v * 100)} %`,
      label: `${name}: carga entre disponible`,
      sym: r`\tfrac{\text{carga}}{\text{disponible}}`,
      num: `\\tfrac{${tex(res.total[x]!)}}{${tex(available[x]!)}} = ${tex(v)}`,
      why: v <= 1 ? "Cabe." : v < 1.3 ? `Se pasa un ${plain((v - 1) * 100)} %: se puede cubrir con horas extra.` : "Se pasa mucho: así no es viable.",
      src: [
        { table: lId, row: "Total", col: x },
        { table: lId, row: "Disp", col: x },
      ],
    };
  });
  return {
    res,
    line: (j: number) => ({ tables: [fam, uTable(j)], cells: unitCells(j) }) satisfies TableWalk,
    load: { tables: [uTable(lines.length), loadTable(false)], cells: loadCells } satisfies TableWalk,
    ratio: { tables: [loadTable(true)], cells: ratioCells } satisfies TableWalk,
  };
}
