import { givenKey, type TableWalk, type WalkCell, type WalkRef, type WalkTable } from "../ejercicios/table-walk";
import { colName, DNI_LETTERS, dniRest, lookupApprox, manhattan, simPeriod, type SimCosts } from "./hoja";

/**
 * Pasos con tabla del Tema 8 (Excel y bases de datos) para los ejercicios (`ejercicios/table-walk.tsx`): la hoja con
 * la fórmula tal como queda copiada en cada celda y su resultado, la simulación periodo a periodo, las tablas que se
 * parten al normalizar y la cuadrícula de la consulta columna a columna. Los números salen de `uni-pcp/hoja.ts`.
 */

const r = String.raw;

/** Entero con espacio fino de miles desde cinco cifras (10 000), como en el resto de la asignatura. */
export function miles(v: number) {
  const neg = v < 0;
  const [i, d] = String(Math.abs(v)).split(".");
  const int = i!.length >= 5 ? i!.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202F") : i!;
  return (neg ? "−" : "") + int + (d ? `,${d}` : "");
}
/** Lo mismo en TeX. */
export const milesTex = (v: number) => miles(v).replace(",", "{,}").replace(/\u202F/g, r`\,`).replace("−", "-");
/** Probabilidad con dos decimales (0,10). */
const prob = (v: number) => v.toFixed(2).replace(".", ",");
const probTex = (v: number) => prob(v).replace(",", "{,}");
/** Texto de hoja dentro de TeX: el dólar y el «&» van escapados. */
const cell = (s: string) => r`\text{${s.replace(/\$/g, r`\$`).replace(/&/g, r`\&`)}}`;

const rowsOf = (keys: readonly string[], label: (k: string, i: number) => string = (k) => k) =>
  keys.map((k, i) => ({ key: k, label: label(k, i) }));

function given(values: Record<string, readonly (string | number | null)[]>) {
  const g: Record<string, string> = {};
  for (const [row, vs] of Object.entries(values))
    vs.forEach((v, c) => v !== null && (g[givenKey(row, c)] = typeof v === "number" ? miles(v) : v));
  return g;
}

/** Una tabla entera que aparece de golpe: su primera casilla y las demás con `also`. */
function wholeTable(table: WalkTable, data: readonly (readonly string[])[], cellData: Omit<WalkCell, "value" | keyof WalkRef>): WalkCell {
  const refs = data.flatMap((row, i) => row.map((value, c) => ({ ref: { table: table.id, row: table.rows[i]!.key, col: c }, value })));
  const [first, ...rest] = refs;
  return { ...first!.ref, value: first!.value, also: rest, ...cellData };
}

// ── Matriz de distancias ──────────────────────────────────────────────────

/**
 * La fórmula de F2 copiada a toda la matriz: en cada casilla, cómo ha quedado (la columna B y C fija, la fila 1 fija)
 * y la distancia que da. Se recorre el triángulo de arriba; la casilla simétrica se escribe a la vez.
 */
export function distanceWalk(points: readonly (readonly [string, number, number])[]): TableWalk {
  const names = points.map((p) => p[0]);
  const datos: WalkTable = {
    id: "datos",
    title: "A2:C6; datos",
    cols: ["x (B)", "y (C)"],
    rows: rowsOf(names, (k, i) => `Punto ${k}; fila ${i + 2}`),
    given: Object.fromEntries(points.flatMap((p) => [[givenKey(p[0], 0), String(p[1])], [givenKey(p[0], 1), String(p[2])]])),
  };
  const matrix: WalkTable = {
    id: "m",
    title: "F2:J6; distancias (fila: punto de la fila; columna: punto de la cabecera)",
    cols: names.map((n, j) => `${colName(6 + j)}; ${n}`),
    rows: rowsOf(names, (k, i) => `Fila ${i + 2}; punto ${k}`),
    given: {},
  };
  const cells: WalkCell[] = [];
  points.forEach((a, i) =>
    points.forEach((b, j) => {
      if (j < i) return;
      const d = manhattan([a[1], a[2]], [b[1], b[2]]);
      const at = `${colName(6 + j)}${i + 2}`;
      const head = `${colName(6 + j)}$1`;
      const why =
        i === j
          ? "Un punto consigo mismo: la diagonal sale 0."
          : j === i + 1 && i === 0
            ? "Al copiar a la derecha, F$1 pasa a G$1: cambia el punto de la columna, y $B2 se queda en la columna B."
            : j === i + 1
              ? `Al bajar a la fila ${i + 2}, $B2 pasa a $B${i + 2}: cambia el punto de la fila; la fila 1 sigue fija.`
              : `La casilla simétrica, de ${b[0]} a ${a[0]}, da lo mismo y se escribe a la vez.`;
      cells.push({
        table: "m",
        row: a[0],
        col: j,
        value: String(d),
        label: `${at}; de ${a[0]} a ${b[0]}`,
        sym: `${cell(`=ABS($B${i + 2}-BUSCARV(${head};datos;2;0))`)}\\quad ${cell(`+ABS($C${i + 2}-BUSCARV(${head};datos;3;0))`)}`,
        num: r`|${a[1]} - ${b[1]}| + |${a[2]} - ${b[2]}| = ${Math.abs(a[1] - b[1])} + ${Math.abs(a[2] - b[2])} = ${d}`,
        why,
        src: [
          { table: "datos", row: a[0], col: 0 },
          { table: "datos", row: a[0], col: 1 },
          { table: "datos", row: b[0], col: 0 },
          { table: "datos", row: b[0], col: 1 },
        ],
        also: i === j ? undefined : [{ ref: { table: "m", row: b[0], col: i }, value: String(d) }],
      });
    }),
  );
  return { tables: [datos, matrix], cells };
}

// ── Tablero de barcos ─────────────────────────────────────────────────────

export type Ship = readonly [name: string, col: string, row: number, size: number];

/** La lista con la clave de cada casilla (columna A): columna y fila unidas en un texto. */
export function shipKeyWalk(ships: readonly Ship[]) {
  const list: WalkTable = {
    id: "lista",
    title: "A3:D22; lista de casillas ocupadas (primeras filas)",
    cols: ["A; clave", "B; columna", "C; fila", "D; tamaño"],
    rows: rowsOf(
      ships.map((_, k) => String(k + 3)),
      (k) => `Fila ${k}`,
    ),
    given: given(Object.fromEntries(ships.map((s, k) => [String(k + 3), [null, s[1], String(s[2]), String(s[3])]]))),
  };
  const keys: WalkCell[] = ships.map((s, k) => ({
    table: "lista",
    row: String(k + 3),
    col: 0,
    value: `${s[1]}${s[2]}`,
    label: `A${k + 3}; clave de ${s[0].toLowerCase()} en ${s[1]}${s[2]}`,
    sym: cell(`=B${k + 3}&C${k + 3}`),
    num: r`\text{"${s[1]}"} \,\&\, \text{"${s[2]}"} = \text{"${s[1]}${s[2]}"}`,
    why: k === 0 ? "El «&» une dos textos: la casilla queda con una sola clave, que es lo que sabe buscar BUSCARV." : undefined,
    src: [
      { table: "lista", row: String(k + 3), col: 1 },
      { table: "lista", row: String(k + 3), col: 2 },
    ],
  }));
  const done = { ...list, given: { ...list.given, ...Object.fromEntries(ships.map((s, k) => [givenKey(String(k + 3), 0), `${s[1]}${s[2]}`])) } };
  return { walk: { tables: [list], cells: keys } satisfies TableWalk, list: done };
}

/**
 * Un trozo del tablero (columnas A a F, filas 1 a 5) con la fórmula de G3 copiada: en cada casilla, la clave que arma
 * y lo que devuelve. Donde no hay barco, BUSCARV da error y SI.ERROR deja la casilla vacía.
 */
export function boardWalk(ships: readonly Ship[], list: WalkTable, visit: readonly string[]): TableWalk {
  const COLS = ["A", "B", "C", "D", "E", "F"];
  const board: WalkTable = {
    id: "t",
    title: "G3:L7; trozo del tablero (columnas A a F en la fila 2; filas 1 a 5 en la columna F)",
    cols: COLS.map((c, k) => `${colName(7 + k)}; ${c}`),
    rows: rowsOf(["1", "2", "3", "4", "5"], (k) => `Fila ${Number(k) + 2} de la hoja; fila ${k} del tablero`),
    given: {},
  };
  const cells: WalkCell[] = visit.map((key, n) => {
    const c = COLS.indexOf(key[0]!);
    const row = Number(key.slice(1));
    const at = `${colName(7 + c)}${row + 2}`;
    const k = ships.findIndex((s) => `${s[1]}${s[2]}` === key);
    const ref = `${colName(7 + c)}$2&$F${row + 2}`;
    return {
      table: "t",
      row: String(row),
      col: c,
      value: k < 0 ? "" : String(ships[k]![3]),
      label: `${at}; casilla ${key}`,
      sym: cell(`BUSCARV(${ref};$A$3:$D$22;4;0)`),
      num: k < 0 ? r`\text{"${key}" no está} \Rightarrow \text{error} \Rightarrow \text{""}` : r`\text{"${key}" en la fila ${k + 3}} \Rightarrow ${ships[k]![3]}`,
      why:
        n === 0
          ? `En ${at}, G$2 se ha movido a ${colName(7 + c)}$2 y $F3 a $F${row + 2}; la lista no se mueve. No hay barco: SI.ERROR deja la casilla vacía.`
          : k < 0
            ? "Sin barco: vacía."
            : `Hay ${ships[k]![0].toLowerCase()}: se escribe su tamaño.`,
      src: k < 0 ? [] : [{ table: "lista", row: String(k + 3), col: 0 }],
    };
  });
  return { tables: [list, board], cells };
}

// ── Letra del DNI ─────────────────────────────────────────────────────────

/** La fórmula anidada evaluada de dentro afuera, una celda auxiliar por paso, y la letra en la tabla. */
export function dniWalk(n: number): TableWalk {
  const q = Math.trunc(n / 23);
  const rest = dniRest(n);
  const div = Math.round((n / 23) * 100) / 100;
  const calc: WalkTable = {
    id: "c",
    title: "La fórmula de dentro afuera",
    cols: ["Valor"],
    rows: rowsOf(["E1", "n/23", "q", "23q", "resto", "letra"], (k) =>
      ({ E1: "Número escrito en E1", "n/23": "E1/23", q: "Cociente entero", "23q": "23 por el cociente", resto: "Resto", letra: "Letra" })[k]!,
    ),
    given: { [givenKey("E1", 0)]: miles(n) },
  };
  const letters: WalkTable = {
    id: "l",
    title: "A2:B24; letra de cada resto",
    cols: DNI_LETTERS.split("").map((_, k) => String(k)),
    rows: [{ key: "B", label: "Letra" }],
    given: Object.fromEntries(DNI_LETTERS.split("").map((ch, k) => [givenKey("B", k), ch])),
  };
  const at = (row: string): WalkRef => ({ table: "c", row, col: 0 });
  const cells: WalkCell[] = [
    {
      ...at("n/23"),
      value: `≈ ${miles(div)}`,
      label: "E1/23",
      sym: cell("E1/23"),
      num: r`${milesTex(n)} / 23 \approx ${milesTex(div)}`,
      why: "Sale con decimales: hay que quedarse con la parte entera.",
      src: [at("E1")],
    },
    {
      ...at("q"),
      value: miles(q),
      label: "Cociente entero",
      sym: cell("REDONDEAR.MENOS(E1/23;0)"),
      num: r`${milesTex(div)} \to ${milesTex(q)}`,
      why: "Con 0 decimales y hacia abajo: se quitan los decimales.",
      src: [at("n/23")],
    },
    {
      ...at("23q"),
      value: miles(23 * q),
      label: "23 por el cociente",
      sym: cell("23*REDONDEAR.MENOS(E1/23;0)"),
      num: r`23 \cdot ${milesTex(q)} = ${milesTex(23 * q)}`,
      src: [at("q")],
    },
    {
      ...at("resto"),
      value: String(rest),
      label: "Resto",
      sym: cell("E1-23*REDONDEAR.MENOS(E1/23;0)"),
      num: r`${milesTex(n)} - ${milesTex(23 * q)} = ${rest}`,
      why: "El resto siempre queda entre 0 y 22.",
      src: [at("E1"), at("23q")],
    },
    {
      ...at("letra"),
      value: DNI_LETTERS[rest]!,
      label: "Letra",
      sym: cell("=BUSCARV(resto;A2:B24;2;0)"),
      num: r`\text{resto } ${rest} \to ${DNI_LETTERS[rest]}`,
      why: `Se busca el ${rest} exacto en la columna A y se devuelve la columna 2: la letra.`,
      src: [at("resto"), { table: "l", row: "B", col: rest }],
    },
  ];
  return { tables: [calc, letters], cells };
}

// ── Simulación de un perecedero ───────────────────────────────────────────

/** La tabla de tramos (límite inferior de cada demanda), la hoja periodo a periodo y el beneficio esperado. */
export function simulationWalks(c: SimCosts, demand: readonly number[], pr: readonly number[], randoms: readonly number[]) {
  const limits = pr.map((_, k) => pr.slice(0, k).reduce((a, b) => a + b, 0));
  const rows = demand.map((_, k) => String(k + 8));
  const tramosBase = (withLimits: boolean): WalkTable => ({
    id: "tr",
    title: "A8:B11; tramos de la demanda",
    cols: ["A; desde", "B; demanda", "Probabilidad"],
    rows: rowsOf(rows, (k) => `Fila ${k}`),
    given: given(Object.fromEntries(rows.map((row, k) => [row, [withLimits ? prob(limits[k]!) : null, demand[k]!, prob(pr[k]!)]]))),
  });
  const tr = (k: number, col: number): WalkRef => ({ table: "tr", row: rows[k]!, col });
  const tramos: TableWalk = {
    tables: [tramosBase(false)],
    cells: limits.map((lim, k) => ({
      ...tr(k, 0),
      value: prob(lim),
      label: `A${k + 8}; desde dónde da ${miles(demand[k]!)}`,
      sym: k === 0 ? undefined : r`\text{desde}_k = \text{desde}_{k-1} + p_{k-1}`,
      num: k === 0 ? r`0` : r`${probTex(limits[k - 1]!)} + ${probTex(pr[k - 1]!)} = ${probTex(lim)}`,
      why:
        k === 0
          ? "El primer tramo empieza en 0."
          : k === limits.length - 1
            ? `El último llega hasta 1: mide ${prob(pr[k]!)}, su probabilidad.`
            : "Cada tramo empieza donde acaba el anterior.",
      src: k === 0 ? [] : [tr(k - 1, 0), tr(k - 1, 2)],
    })),
  };

  // La hoja de la simulación, con aleatorios fijos de ejemplo.
  const simRows = randoms.map((_, k) => String(k + 5));
  const sim: WalkTable = {
    id: "sim",
    title: `E5:I${randoms.length + 4}; periodos con aleatorios de ejemplo`,
    cols: ["E; aleatorio", "F; demanda", "G; vendido", "H; desechado", "I; beneficio"],
    rows: rowsOf(simRows, (k) => `Periodo de la fila ${k}`),
    given: given(Object.fromEntries(simRows.map((row, k) => [row, [prob(randoms[k]!)]]))),
  };
  const s = (k: number, col: number): WalkRef => ({ table: "sim", row: simRows[k]!, col });
  const simCells: WalkCell[] = randoms.flatMap((u, k) => {
    const row = k + 5;
    const d = lookupApprox(u, limits, demand);
    const j = demand.indexOf(d);
    const p = simPeriod(c, d);
    const upper = j + 1 < limits.length ? r` < ${probTex(limits[j + 1]!)}` : "";
    return [
      {
        ...s(k, 1),
        value: miles(d),
        label: `F${row}; demanda`,
        sym: cell(`=BUSCARV(E${row};$A$8:$B$11;2;1)`),
        num: r`${probTex(limits[j]!)} \le ${probTex(u)}${upper} \Rightarrow ${milesTex(d)}`,
        why: k === 0 ? "Búsqueda aproximada: el último límite que no pasa del aleatorio." : undefined,
        src: [s(k, 0), tr(j, 0), tr(j, 1)],
      },
      {
        ...s(k, 2),
        value: miles(p.sold),
        label: `G${row}; vendido`,
        sym: cell(`=MIN(F${row};$B$5)`),
        num: r`\min(${milesTex(d)};\ ${milesTex(c.production)}) = ${milesTex(p.sold)}`,
        why: d > c.production ? "Piden más de lo fabricado: solo se vende lo fabricado." : undefined,
        src: [s(k, 1)],
      },
      {
        ...s(k, 3),
        value: miles(p.waste),
        label: `H${row}; desechado`,
        sym: cell(`=$B$5-G${row}`),
        num: r`${milesTex(c.production)} - ${milesTex(p.sold)} = ${milesTex(p.waste)}`,
        src: [s(k, 2)],
      },
      {
        ...s(k, 4),
        value: miles(p.profit),
        label: `I${row}; beneficio`,
        sym: cell(`=$B$1*G${row}-$B$2-$B$3*$B$5-$B$4*H${row}`),
        num: r`3 \cdot ${milesTex(p.sold)} = ${milesTex(3 * p.sold)};\ ${milesTex(3 * p.sold)} - ${milesTex(c.fixed)} - ${milesTex(c.variable * c.production)} - ${milesTex(c.scrap * p.waste)} = ${milesTex(p.profit)}`,
        why: k === 0 ? "Al bajar una fila solo cambian G y H; los datos de B1:B5 van fijos." : undefined,
        src: [s(k, 2), s(k, 3)],
      },
    ];
  });
  const simulation: TableWalk = { tables: [tramosBase(true), sim], cells: simCells };

  // Beneficio esperado: cada demanda con su probabilidad.
  const profits = demand.map((d) => simPeriod(c, d).profit);
  const weighted = profits.map((b, k) => Math.round(b * pr[k]! * 100) / 100);
  const total = weighted.reduce((a, b) => a + b, 0);
  const exp: WalkTable = {
    id: "e",
    title: "Beneficio esperado (€)",
    cols: [...demand.map((d) => miles(d)), "Total"],
    rows: [
      { key: "p", label: "Probabilidad" },
      { key: "B", label: "Beneficio con esa demanda" },
      { key: "p·B", label: "Probabilidad por beneficio" },
    ],
    given: given({ p: pr.map(prob) }),
  };
  const e = (row: string, col: number): WalkRef => ({ table: "e", row, col });
  const expected: TableWalk = {
    tables: [exp],
    cells: [
      ...demand.map((d, k) => {
        const p = simPeriod(c, d);
        return {
          ...e("B", k),
          value: miles(p.profit),
          label: `Beneficio con demanda ${miles(d)}`,
          sym: k === 0 ? r`B = 3V - ${milesTex(c.fixed)} - 0{,}45\,Q - 0{,}5\,(Q - V)` : undefined,
          num: r`${milesTex(3 * p.sold)} - ${milesTex(c.fixed)} - ${milesTex(c.variable * c.production)} - ${milesTex(c.scrap * p.waste)} = ${milesTex(p.profit)}`,
          why:
            k === 0
              ? `Se venden ${miles(p.sold)} y se desechan ${miles(p.waste)}.`
              : d >= c.production && demand[k - 1]! >= c.production
                ? `Igual que con ${miles(demand[k - 1]!)}: no se vende más de lo fabricado.`
                : d >= c.production
                  ? "Se vende todo y no se desecha nada."
                  : undefined,
        } satisfies WalkCell;
      }),
      ...weighted.map(
        (w, k) =>
          ({
            ...e("p·B", k),
            value: miles(w),
            label: `Peso de la demanda ${miles(demand[k]!)}`,
            num: r`${probTex(pr[k]!)} \cdot ${profits[k]! < 0 ? `(${milesTex(profits[k]!)})` : milesTex(profits[k]!)} = ${milesTex(w)}`,
            src: [e("p", k), e("B", k)],
          }) satisfies WalkCell,
      ),
      {
        ...e("p·B", demand.length),
        value: miles(total),
        label: "Beneficio esperado",
        sym: r`E[B] = \textstyle\sum p \cdot B`,
        num: `${weighted.map((w, k) => (k > 0 && w >= 0 ? "+ " : "") + milesTex(w)).join(" ")} = ${milesTex(total)}`,
        why: "Con muchas réplicas, la media de la columna I se acerca a este valor.",
        src: demand.map((_, k) => e("p·B", k)),
      },
    ],
  };
  return { tramos, simulation, expected, limits, total };
}

// ── Formas normales ───────────────────────────────────────────────────────

export type NormTable = { id: string; title: string; cols: string[]; data: string[][] };

/**
 * Una tabla con datos de ejemplo y, debajo, una fila de comprobación que se rellena campo a campo (de qué depende cada
 * campo, cuántos valores tiene cada celda…). `check[c]` es lo que se escribe y por qué.
 */
export function checkWalk(t: NormTable, row: { key: string; label: string }, check: readonly { value: string; num: string; why?: string; src?: number[] }[]) {
  const table: WalkTable = {
    id: t.id,
    title: t.title,
    cols: t.cols,
    rows: [...rowsOf(t.data.map((_, k) => String(k + 1)), (k) => `Fila ${k}`), row],
    given: given(Object.fromEntries(t.data.map((d, k) => [String(k + 1), d]))),
    keyWidth: "3.4em",
  };
  const walk: TableWalk = {
    tables: [table],
    unit: "Campo",
    cells: check.map((ch, c) => ({
      table: t.id,
      row: row.key,
      col: c,
      value: ch.value,
      label: t.cols[c]!,
      num: ch.num,
      why: ch.why,
      src: (ch.src ?? []).map((k) => ({ table: t.id, row: String(k + 1), col: c })),
    })),
  };
  const done: WalkTable = { ...table, given: { ...table.given, ...Object.fromEntries(check.map((ch, c) => [givenKey(row.key, c), ch.value])) } };
  return { walk, done };
}

/** La tabla partida en otras: cada posición del controlador escribe una tabla nueva entera. */
export function splitWalk(source: WalkTable, parts: readonly (NormTable & { num: string; why: string })[]): TableWalk {
  const tables = parts.map(
    (p): WalkTable => ({
      id: p.id,
      title: p.title,
      cols: p.cols,
      rows: rowsOf(
        p.data.map((_, k) => String(k + 1)),
        (k) => `Fila ${k}`,
      ),
      given: {},
    }),
  );
  return {
    tables: [source, ...tables],
    unit: "Tabla",
    side: true,
    cells: parts.map((p, k) => wholeTable(tables[k]!, p.data, { label: p.title, num: p.num, why: p.why })),
  };
}

// ── Diseño en tercera forma normal ────────────────────────────────────────

export type DesignField = { name: string; table: number; why: string; key?: "PK" | "FK" };

/** Los campos del enunciado van, uno a uno, a la tabla de la cosa de la que son dato; después, las claves. */
export function designWalk(tables: readonly string[], fields: readonly DesignField[]): TableWalk {
  const order = [...fields.filter((f) => !f.key), ...fields.filter((f) => f.key === "PK"), ...fields.filter((f) => f.key === "FK")];
  // La fila de cada campo en su columna: primero la clave primaria, luego los datos, y al final las claves ajenas.
  const placed = tables.map((_, t) => [
    ...fields.filter((f) => f.table === t && f.key === "PK"),
    ...fields.filter((f) => f.table === t && !f.key),
    ...fields.filter((f) => f.table === t && f.key === "FK"),
  ]);
  const height = Math.max(...placed.map((p) => p.length));
  const design: WalkTable = {
    id: "d",
    title: "Tablas y sus campos",
    cols: [...tables],
    rows: rowsOf(Array.from({ length: height }, (_, k) => String(k + 1))),
    given: {},
  };
  return {
    tables: [design],
    unit: "Campo",
    cells: order.map((f) => {
      const row = placed[f.table]!.indexOf(f);
      return {
        table: "d",
        row: String(row + 1),
        col: f.table,
        value: f.key ? `${f.key} ${f.name}` : f.name,
        label: f.key === "PK" ? `Clave primaria de ${tables[f.table]}` : f.key === "FK" ? `Clave ajena en ${tables[f.table]}` : f.name,
        num: f.key ? r`\text{${f.key}: ${f.name.replace(/_/g, r`\_`)}}` : r`\text{${f.name.replace(/_/g, r`\_`)}} \to \text{${tables[f.table]}}`,
        why: f.why,
      };
    }),
  };
}

// ── Cuadrícula de la consulta ─────────────────────────────────────────────

export type QueryColumn = { field: string; table: string; total: string; sort?: string; show: boolean; criteria?: string; num: string; why: string };

const QUERY_ROWS = [
  { key: "Tabla", label: "Tabla" },
  { key: "Total", label: "Total" },
  { key: "Orden", label: "Orden" },
  { key: "Mostrar", label: "Mostrar" },
  { key: "Criterio", label: "Criterios" },
];

/** La cuadrícula de diseño de la consulta, una columna (un campo) por posición del controlador. */
export function queryWalk(columns: readonly QueryColumn[]): TableWalk {
  const grid: WalkTable = {
    id: "q",
    title: "Cuadrícula de diseño de la consulta",
    cols: columns.map((c) => c.field),
    rows: QUERY_ROWS,
    given: {},
    keyWidth: "5em",
  };
  return {
    tables: [grid],
    unit: "Columna",
    cells: columns.map((c, k) => {
      const values = [c.table, c.total, c.sort ?? "", c.show ? "Sí" : "No", c.criteria ?? ""];
      const [first, ...rest] = values;
      return {
        table: "q",
        row: "Tabla",
        col: k,
        value: first!,
        also: rest.map((value, i) => ({ ref: { table: "q", row: QUERY_ROWS[i + 1]!.key, col: k }, value })),
        label: `${c.field}; de ${c.table}`,
        num: c.num,
        why: c.why,
      };
    }),
  };
}
