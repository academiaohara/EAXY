import { decimalNumber } from "../format";
import { givenKey, type TableWalk, type WalkCell, type WalkRef, type WalkTable } from "../ejercicios/table-walk";
import { atp, mpsDemand, mpsItem, optionForecast, type MpsLot } from "./mps";

/**
 * Pasos con tabla del Tema 4 (MPS y ATP) para los ejercicios (`ejercicios/table-walk.tsx`): la demanda de cada
 * semana, el MPS y el inventario proyectado, el ATP con su corrección de atrás adelante, la previsión de una opción y la
 * semana en que se empieza cada lote. Los números salen de `uni-pcp/mps.ts`, así que coinciden con la teoría.
 */

const r = String.raw;
const plain = (v: number) => decimalNumber(v, 2).plain;
const tex = (v: number) => decimalNumber(v, 2).tex;
const dec = tex;

export type MpsWalkItem = {
  id: string;
  title: string;
  /** Previsión (de las partes comunes). En una opción se calcula a partir de su `parent`. */
  forecast?: readonly number[];
  firm: readonly number[];
  i0: number;
  lot: MpsLot;
  dtf?: number;
  /** Semanas que tarda un lote: se empieza `lt` semanas antes de terminarlo. */
  lt?: number;
  /** Sin ATP (cuando el problema no lo pide). */
  noAtp?: boolean;
  /** Opción de un MPS de dos niveles: su porcentaje de lo que aún no está vendido del padre. */
  option?: { parent: MpsWalkItem; share: number };
};

type Row = "Prev" | "PF" | "D" | "MPS" | "Emp" | "I" | "ATP";

/** Números de un artículo: los mismos que da `mps.ts`. */
export function mpsNumbers(item: MpsWalkItem) {
  const forecast = item.option
    ? optionForecast(item.option.parent.forecast!, item.option.parent.firm, item.option.share, item.dtf ?? 0)
    : [...item.forecast!];
  const demand = item.option ? forecast.map((f, t) => f + (item.firm[t] ?? 0)) : mpsDemand(forecast, item.firm, item.dtf ?? 0);
  const row = mpsItem({ demand, i0: item.i0, lot: item.lot, lt: item.lt });
  const a = atp(item.i0, row.mps, item.firm);
  return { forecast, ...row, demand, atpRaw: a.raw, atp: a.atp };
}

const ROW_LABEL = (item: MpsWalkItem): Record<Row, string> => ({
  Prev: item.option ? "Previsión de la opción" : "Previsión",
  PF: "Pedidos en firme",
  D: "Demanda del MPS",
  MPS: item.lt ? "Se termina" : "MPS",
  Emp: "Se empieza",
  I: "Inventario proyectado",
  ATP: "Disponible para prometer",
});

/** Tabla de un artículo con las filas `known` ya escritas (las de pasos anteriores). */
export function mpsTable(item: MpsWalkItem, known: readonly Row[] = []): WalkTable {
  const n = item.firm.length;
  const num = mpsNumbers(item);
  const rows: Row[] = ["Prev", "PF", "D", "MPS", ...(item.lt ? (["Emp"] as const) : []), "I", ...(item.noAtp ? [] : (["ATP"] as const))];
  const labels = ROW_LABEL(item);
  const given: Record<string, string> = { [givenKey("I", -1)]: plain(item.i0) };
  const show = new Set<Row>(["PF", ...(item.option ? [] : (["Prev"] as const)), ...known]);
  for (let t = 0; t < n; t += 1) {
    if (show.has("Prev")) given[givenKey("Prev", t)] = plain(num.forecast[t]!);
    if (show.has("PF")) given[givenKey("PF", t)] = plain(item.firm[t] ?? 0);
    if (show.has("D")) given[givenKey("D", t)] = plain(num.demand[t]!);
    if (show.has("MPS") && num.mps[t]) given[givenKey("MPS", t)] = plain(num.mps[t]!);
    if (show.has("Emp") && num.start[t]) given[givenKey("Emp", t)] = plain(num.start[t]!);
    if (show.has("I")) given[givenKey("I", t)] = plain(num.inv[t]!);
    if (show.has("ATP") && num.atp[t] !== null) given[givenKey("ATP", t)] = plain(num.atp[t]!);
  }
  const dtf = item.dtf ? `; DTF = ${item.dtf}` : "";
  return {
    id: item.id,
    title: `${item.title}${dtf}`,
    cols: Array.from({ length: n }, (_, t) => `${t + 1}`),
    lead: "0",
    rows: rows.map((key) => ({ key, label: labels[key] })),
    given,
  };
}

const ref = (item: MpsWalkItem, row: Row, col: number): WalkRef => ({ table: item.id, row, col });

/** Previsión de una opción: su porcentaje de lo que aún no se ha vendido de las partes comunes. */
export function optionForecastCells(item: MpsWalkItem): WalkCell[] {
  const { parent, share } = item.option!;
  const num = mpsNumbers(item);
  const pct = tex(share);
  return num.forecast.map((v, t) => {
    const inside = t < (item.dtf ?? 0);
    const free = Math.max(0, parent.forecast![t]! - (parent.firm[t] ?? 0));
    const raw = share * free;
    return {
      ...ref(item, "Prev", t),
      value: plain(v),
      label: `Previsión de la opción; semana ${t + 1}`,
      sym: r`D^{op} = \lceil ${pct} \cdot (\text{prev} - PF) \rceil`,
      num: inside
        ? r`t = ${t + 1} \le DTF \Rightarrow D^{op} = 0`
        : free === 0
          ? r`\text{prev} - PF = ${dec(parent.forecast![t]!)} - ${dec(parent.firm[t] ?? 0)} \le 0 \Rightarrow 0`
          : r`D^{op} = \lceil ${pct} \cdot (${tex(parent.forecast![t]!)} - ${tex(parent.firm[t] ?? 0)}) \rceil = \lceil ${tex(raw)} \rceil = ${tex(v)}`,
      why: inside
        ? "Dentro de la barrera la previsión no cuenta: solo los pedidos de la propia opción."
        : free === 0
          ? "No queda nada por vender de las partes comunes."
          : Number.isInteger(raw)
            ? undefined
            : "Se redondea hacia arriba: no se fabrica media opción.",
      src: inside ? [] : [ref(parent, "Prev", t), ref(parent, "PF", t)],
    };
  });
}

/** Demanda con la que se calcula el MPS de cada semana. */
function demandCell(item: MpsWalkItem, t: number): WalkCell {
  const num = mpsNumbers(item);
  const v = num.demand[t]!;
  const pf = item.firm[t] ?? 0;
  if (item.option)
    return {
      ...ref(item, "D", t),
      value: plain(v),
      label: `Demanda de la opción; semana ${t + 1}`,
      sym: r`D = D^{op} + PF`,
      num: `D_{${t + 1}} = ${tex(num.forecast[t]!)} + ${tex(pf)} = ${tex(v)}`,
      src: [ref(item, "Prev", t), ref(item, "PF", t)],
    };
  if (t < (item.dtf ?? 0))
    return {
      ...ref(item, "D", t),
      value: plain(v),
      label: `Demanda; semana ${t + 1}`,
      sym: r`t \le DTF:\ D = PF`,
      num: `D_{${t + 1}} = PF_{${t + 1}} = ${tex(v)}`,
      why: t === 0 ? "Dentro de la barrera solo cuentan los pedidos en firme." : undefined,
      src: [ref(item, "PF", t)],
    };
  const f = num.forecast[t]!;
  return {
    ...ref(item, "D", t),
    value: plain(v),
    label: `Demanda; semana ${t + 1}`,
    sym: r`D = \max(\text{prev};\ PF)`,
    num: `D_{${t + 1}} = \\max(${tex(f)};\\ ${tex(pf)}) = ${tex(v)}`,
    why: pf > f ? "Hay más pedidos que previsión: manda lo pedido." : f === 0 && pf === 0 ? undefined : pf === f ? undefined : "La previsión es mayor: aún faltan pedidos por llegar.",
    src: [ref(item, "Prev", t), ref(item, "PF", t)],
  };
}

const prevInv = (item: MpsWalkItem, t: number): WalkRef => ref(item, "I", t - 1);

/** Por semana: la demanda (si `withDemand`), el MPS si el inventario no llega y el inventario proyectado. */
export function planCells(item: MpsWalkItem, withDemand = false): WalkCell[] {
  const num = mpsNumbers(item);
  const cells: WalkCell[] = [];
  num.demand.forEach((D, t) => {
    if (withDemand) cells.push(demandCell(item, t));
    const prev = t === 0 ? item.i0 : num.inv[t - 1]!;
    const q = num.mps[t]!;
    if (q > 0) {
      const need = D - prev;
      const lot = item.lot;
      const lots = lot.kind === "mult" ? q / lot.q : 1;
      cells.push({
        ...ref(item, "MPS", t),
        value: plain(q),
        label: `${item.lt ? "Lote que se termina" : "MPS"}; semana ${t + 1}`,
        sym: lot.kind === "mult" ? r`I_{t-1} < D_t \Rightarrow \text{múltiplo de } ${tex(lot.q)}` : r`I_{t-1} < D_t \Rightarrow \max(\text{falta};\ ${tex(lot.q)})`,
        num:
          lot.kind === "mult"
            ? `D - I = ${tex(D)} - ${tex(prev)} = ${tex(need)} \\to ${lots > 1 ? `${lots} \\cdot ${tex(lot.q)} = ` : ""}${tex(q)}`
            : `D - I = ${tex(D)} - ${tex(prev)} = ${tex(need)} \\to \\max(${tex(need)};\\ ${tex(lot.q)}) = ${tex(q)}`,
        why:
          lot.kind === "mult"
            ? `El inventario no llega: faltan ${plain(need)} y ${lots > 1 ? `entran ${lots} lotes` : "entra un lote"} de ${plain(lot.q)}.`
            : need < lot.q
              ? `Faltan ${plain(need)}, menos que el lote mínimo: se piden ${plain(lot.q)}.`
              : `Faltan ${plain(need)}, más que el lote mínimo: se pide justo eso y el inventario queda en 0.`,
        src: [prevInv(item, t), ref(item, "D", t)],
      });
    }
    const inv = num.inv[t]!;
    cells.push({
      ...ref(item, "I", t),
      value: plain(inv),
      label: `Inventario; semana ${t + 1}`,
      sym: r`I_t = I_{t-1} + MPS_t - D_t`,
      num: q > 0 ? `I_{${t + 1}} = ${tex(prev)} + ${tex(q)} - ${tex(D)} = ${tex(inv)}` : `I_{${t + 1}} = ${tex(prev)} - ${tex(D)} = ${tex(inv)}`,
      why: q > 0 ? undefined : D === 0 ? "No hay demanda esta semana." : "Lo que queda cubre la demanda: no hace falta lote.",
      src: [prevInv(item, t), ...(q > 0 ? [ref(item, "MPS", t)] : []), ref(item, "D", t)],
    });
  });
  return cells;
}

/** Semana en que se empieza cada lote: `lt` semanas antes de la que se termina. */
export function startCells(item: MpsWalkItem): WalkCell[] {
  const num = mpsNumbers(item);
  const lt = item.lt ?? 0;
  return num.mps.flatMap((q, t) =>
    q > 0 && t - lt >= 0
      ? [
          {
            ...ref(item, "Emp", t - lt),
            value: plain(q),
            label: `Lote que se termina en la semana ${t + 1}`,
            sym: `\\text{empezar}_{t - ${lt}} = MPS_t`,
            num: `\\text{empezar}_{${t + 1 - lt}} = MPS_{${t + 1}} = ${tex(q)}`,
            why: `Tarda ${lt === 1 ? "una semana" : `${lt} semanas`}: se empieza en la ${t + 1 - lt} para tenerlo en la ${t + 1}.`,
            src: [ref(item, "MPS", t)],
          },
        ]
      : [],
  );
}

/**
 * ATP: en la semana 1 y en cada semana con MPS, lo que entra (más el inventario inicial en la 1) menos los pedidos hasta
 * el siguiente MPS. Después, de atrás adelante, cada negativo se deja en 0 y lo que falta se pide al ATP anterior.
 */
export function atpCells(item: MpsWalkItem): WalkCell[] {
  const num = mpsNumbers(item);
  const n = num.mps.length;
  const at = num.mps.flatMap((m, t) => (t === 0 || m > 0 ? [t] : []));
  const cells: WalkCell[] = at.map((t, k) => {
    const end = at[k + 1] ?? n;
    const orders = Array.from({ length: end - t }, (_, s) => item.firm[t + s] ?? 0);
    const v = num.atpRaw[t]!;
    const inflow = [...(t === 0 ? [item.i0] : []), ...(num.mps[t]! > 0 ? [num.mps[t]!] : [])];
    const shown = orders.length > 1 ? `(${orders.map(tex).join(" + ")})` : tex(orders[0]!);
    return {
      ...ref(item, "ATP", t),
      value: plain(v),
      label: `ATP; semana ${t + 1}`,
      sym: t === 0 ? r`ATP_1 = I_0 + MPS_1 - \sum PF` : r`ATP = MPS - \sum PF\ \text{hasta el siguiente MPS}`,
      num: `ATP_{${t + 1}} = ${inflow.map(tex).join(" + ") || "0"} - ${shown} = ${dec(v)}`,
      why:
        v < 0
          ? `Negativo: los pedidos hasta el siguiente lote no caben en lo que entra.`
          : end - t > 1
            ? `El lote cubre sus pedidos y los de ${end - t === 2 ? "la semana siguiente" : "las semanas siguientes"}, que no tienen lote.`
            : undefined,
      src: [
        ...(t === 0 ? [ref(item, "I", -1)] : []),
        ...(num.mps[t]! > 0 ? [ref(item, "MPS", t)] : []),
        ...orders.map((_, s) => ref(item, "PF", t + s)),
      ],
    };
  });
  // Corrección de atrás adelante.
  let debt = 0;
  for (let k = at.length - 1; k >= 0; k -= 1) {
    const t = at[k]!;
    const raw = num.atpRaw[t]!;
    const v = raw - debt;
    if (debt > 0 || v < 0) {
      const fixed = Math.max(0, v);
      const before = debt;
      cells.push({
        ...ref(item, "ATP", t),
        value: plain(fixed),
        label: `Corrección del ATP; semana ${t + 1}`,
        sym: r`ATP < 0 \Rightarrow 0;\ \text{lo que falta, del ATP anterior}`,
        num:
          before > 0
            ? `ATP_{${t + 1}} = ${dec(raw)} - ${tex(before)} = ${dec(v)}${v < 0 ? r` \to 0` : ""}`
            : `ATP_{${t + 1}} = ${dec(raw)} \\to 0`,
        why:
          v < 0
            ? `${before > 0 ? "Tampoco llega" : "No llega"}: queda en 0 y los ${plain(-v)} que faltan salen del ATP anterior.`
            : `Cubre los ${plain(before)} que faltaban y quedan ${plain(v)} para prometer.`,
        src: [ref(item, "ATP", t), ...(k + 1 < at.length ? [ref(item, "ATP", at[k + 1]!)] : [])],
      });
      debt = v < 0 ? -v : 0;
    } else debt = 0;
  }
  return cells;
}

/** Los pasos con tabla de un artículo. */
export function mpsWalks(item: MpsWalkItem, before: readonly WalkTable[] = []) {
  const t = (known: Row[]) => [...before, mpsTable(item, known)];
  const plan: Row[] = item.option ? ["Prev", "D", "MPS", "I"] : ["D", "MPS", "I"];
  return {
    forecast: { tables: t([]), cells: item.option ? optionForecastCells(item) : [] } satisfies TableWalk,
    demand: { tables: t(item.option ? ["Prev"] : []), cells: Array.from({ length: item.firm.length }, (_, k) => demandCell(item, k)) } satisfies TableWalk,
    plan: { tables: t(item.option ? ["Prev", "D"] : ["D"]), cells: planCells(item) } satisfies TableWalk,
    /** Demanda, MPS e inventario en un solo paso. */
    planWithDemand: { tables: t(item.option ? ["Prev"] : []), cells: planCells(item, true) } satisfies TableWalk,
    atp: { tables: t(plan), cells: atpCells(item) } satisfies TableWalk,
    start: { tables: t(plan), cells: startCells(item) } satisfies TableWalk,
    done: mpsTable(item, ["Prev", "D", "MPS", "Emp", "I", "ATP"]),
  };
}

/** Plan contra pedido (cartera) sobre una tabla por periodos: días, demanda, producción y cartera. */
export function backlogTable(opts: { id: string; title: string; b0: number; demand: readonly number[]; days?: readonly number[]; desired?: readonly number[]; withDesired?: boolean; production?: readonly number[]; backlog?: readonly number[] }): WalkTable {
  const n = opts.demand.length;
  const rows = [
    ...(opts.days ? [{ key: "Días", label: "Días laborables" }] : []),
    { key: "D", label: "Entra (horas)" },
    ...(opts.desired || opts.withDesired ? [{ key: "B*", label: "Cartera deseada" }] : []),
    { key: "P", label: "Producción" },
    { key: "B", label: "Cartera" },
  ];
  const given: Record<string, string> = { [givenKey("B", -1)]: plain(opts.b0) };
  for (let t = 0; t < n; t += 1) {
    if (opts.days) given[givenKey("Días", t)] = plain(opts.days[t]!);
    given[givenKey("D", t)] = plain(opts.demand[t]!);
    if (opts.desired) given[givenKey("B*", t)] = plain(opts.desired[t]!);
    if (opts.production) given[givenKey("P", t)] = plain(opts.production[t]!);
    if (opts.backlog) given[givenKey("B", t)] = plain(opts.backlog[t]!);
  }
  return { id: opts.id, title: opts.title, cols: Array.from({ length: n }, (_, t) => `${t + 1}`), lead: "0", rows, given };
}

export const backlogCells = {
  /** Producción nivelada: el mismo ritmo cada día laborable. */
  level: (id: string, rate: number, days: readonly number[]): WalkCell[] =>
    days.map((d, t) => ({
      table: id,
      row: "P",
      col: t,
      value: plain(rate * d),
      label: `Producción; mes ${t + 1}`,
      sym: r`P_t = r \cdot \text{días}_t`,
      num: `P_{${t + 1}} = ${tex(rate)} \\cdot ${tex(d)} = ${tex(rate * d)}`,
      src: [{ table: id, row: "Días", col: t }],
    })),
  /** Cartera: la anterior más lo que entra menos lo que se produce. */
  backlog: (id: string, b0: number, demand: readonly number[], production: readonly number[], unit = "mes"): WalkCell[] => {
    let b = b0;
    return demand.map((D, t) => {
      const prev = b;
      b = b + D - production[t]!;
      return {
        table: id,
        row: "B",
        col: t,
        value: plain(b),
        label: `Cartera; ${unit} ${t + 1}`,
        sym: r`B_t = B_{t-1} + D_t - P_t`,
        num: `B_{${t + 1}} = ${tex(prev)} + ${tex(D)} - ${tex(production[t]!)} = ${tex(b)}`,
        why: b > prev ? "Entra más de lo que se produce: la cartera sube." : undefined,
        src: [
          { table: id, row: "B", col: t - 1 },
          { table: id, row: "D", col: t },
          { table: id, row: "P", col: t },
        ],
      };
    });
  },
  /** Cartera deseada: baja `step` por periodo hasta `floor`. */
  desired: (id: string, b0: number, desired: readonly number[], step: number, floor: number): WalkCell[] =>
    desired.map((v, t) => {
      const prev = t === 0 ? b0 : desired[t - 1]!;
      return {
        table: id,
        row: "B*",
        col: t,
        value: plain(v),
        label: `Cartera deseada; semana ${t + 1}`,
        sym: `B^* = \\max(B^*_{t-1} - ${tex(step)};\\ ${tex(floor)})`,
        num: `B^*_{${t + 1}} = \\max(${tex(prev)} - ${tex(step)};\\ ${tex(floor)}) = ${tex(v)}`,
        why: v === floor && prev === floor ? `Ya está en ${plain(floor)}: se mantiene.` : undefined,
        src: [t === 0 ? { table: id, row: "B", col: -1 } : { table: id, row: "B*", col: t - 1 }],
      };
    }),
  /** Caza de la demanda: lo que entra más lo que hay que bajar la cartera. */
  chase: (id: string, b0: number, demand: readonly number[], desired: readonly number[]): WalkCell[] =>
    demand.map((D, t) => {
      const prev = t === 0 ? b0 : desired[t - 1]!;
      const p = D + prev - desired[t]!;
      return {
        table: id,
        row: "P",
        col: t,
        value: plain(p),
        label: `Producción; semana ${t + 1}`,
        sym: r`P_t = D_t + B^*_{t-1} - B^*_t`,
        num: `P_{${t + 1}} = ${tex(D)} + ${tex(prev)} - ${tex(desired[t]!)} = ${tex(p)}`,
        why: prev === desired[t] ? "La cartera ya no baja: se produce justo lo que entra." : undefined,
        src: [{ table: id, row: "D", col: t }, t === 0 ? { table: id, row: "B", col: -1 } : { table: id, row: "B*", col: t - 1 }, { table: id, row: "B*", col: t }],
      };
    }),
};

/** Coste de cambiar el ritmo semana a semana: una tabla con el cambio y su coste. */
export function changeWalk(opts: { id: string; p0: number; production: readonly number[]; up: number; down: number }): TableWalk {
  const n = opts.production.length;
  const table: WalkTable = {
    id: opts.id,
    title: "Cambios de ritmo",
    cols: Array.from({ length: n }, (_, t) => `${t + 1}`),
    lead: "0",
    rows: [
      { key: "P", label: "Producción" },
      { key: "ΔP", label: "Cambio" },
      { key: "€", label: "Coste" },
    ],
    given: Object.fromEntries([[givenKey("P", -1), plain(opts.p0)], ...opts.production.map((p, t) => [givenKey("P", t), plain(p)])]),
  };
  const cells: WalkCell[] = [];
  let prev = opts.p0;
  opts.production.forEach((p, t) => {
    const d = p - prev;
    const ref0 = { table: opts.id, row: "P", col: t - 1 };
    const ref1 = { table: opts.id, row: "P", col: t };
    cells.push({
      table: opts.id,
      row: "ΔP",
      col: t,
      value: plain(d),
      label: `Cambio; semana ${t + 1}`,
      sym: r`\Delta P = P_t - P_{t-1}`,
      num: `\\Delta P_{${t + 1}} = ${tex(p)} - ${tex(prev)} = ${dec(d)}`,
      src: [ref0, ref1],
    });
    const c = d > 0 ? d * opts.up : -d * opts.down;
    cells.push({
      table: opts.id,
      row: "€",
      col: t,
      value: plain(c),
      label: `Coste del cambio; semana ${t + 1}`,
      sym: d >= 0 ? `\\text{subir}:\\ ${tex(opts.up)}\\ \\text{€/h}` : `\\text{bajar}:\\ ${tex(opts.down)}\\ \\text{€/h}`,
      num: d === 0 ? r`\Delta P = 0 \Rightarrow 0` : `${tex(Math.abs(d))} \\cdot ${tex(d > 0 ? opts.up : opts.down)} = ${tex(c)}`,
      why: d === 0 ? "El ritmo no cambia: no cuesta nada." : d > 0 ? "Sube el ritmo." : "Baja el ritmo.",
      src: [{ table: opts.id, row: "ΔP", col: t }],
    });
    prev = p;
  });
  return { tables: [table], cells };
}
