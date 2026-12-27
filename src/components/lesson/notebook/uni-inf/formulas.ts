/**
 * Un pequeño motor de hoja de cálculo (Fundamentos de Informática; Tema 7): lee fórmulas escritas como en Excel en español
 * («;» entre argumentos y coma decimal), las calcula y las copia moviendo las referencias que no llevan «$». Con él se
 * dibujan las hojas de las lecciones y de los ejercicios, y se corrigen los retos.
 */

/** Lo escrito en cada celda, tal como se teclea: `12,5`, `Física` o `=B2*C2`. */
export type HojaCalc = Readonly<Record<string, string>>;
/** Rangos con nombre: cada uno puede tener varios trozos separados por «;» («B3:B4;B6»). */
export type Nombres = Readonly<Record<string, string>>;
export type Fallo = { error: string };
export type Valor = number | string | boolean | Fallo;
type Area = { area: string[] };

export const esFallo = (v: unknown): v is Fallo => typeof v === "object" && v !== null && "error" in v;
const esArea = (v: unknown): v is Area => typeof v === "object" && v !== null && "area" in v;
const DIV0: Fallo = { error: "#¡DIV/0!" };
const VALOR: Fallo = { error: "#¡VALOR!" };
const NOMBRE: Fallo = { error: "#¿NOMBRE?" };
const NUM: Fallo = { error: "#¡NUM!" };
const REF = "#¡REF!";

// ── Referencias ──────────────────────────────────────────────────────────
export const letra = (col: number) => String.fromCharCode(64 + col);
export const columna = (l: string) => l.charCodeAt(0) - 64;

/** Celdas de un rango («B2:C3») o de varios trozos («B3:B4;B6»), fila a fila. */
export function celdas(rango: string): string[] {
  return rango.split(";").flatMap((trozo) => {
    const [a, b = a] = trozo.replace(/\$/g, "").split(":") as [string, string?];
    const [c1, c2] = [columna(a), columna(b!)].sort((x, y) => x - y) as [number, number];
    const [f1, f2] = [Number(a.slice(1)), Number(b!.slice(1))].sort((x, y) => x - y) as [number, number];
    const out: string[] = [];
    for (let f = f1; f <= f2; f += 1) for (let c = c1; c <= c2; c += 1) out.push(`${letra(c)}${f}`);
    return out;
  });
}

/** Celdas sueltas de una columna escritas como en Excel: las seguidas, con «:»; los trozos, con «;». */
export function enTrozos(col: string, filas: readonly number[]): string {
  const orden = [...filas].sort((a, b) => a - b);
  const trozos: [number, number][] = [];
  for (const f of orden) {
    const u = trozos[trozos.length - 1];
    if (u && f === u[1] + 1) u[1] = f;
    else trozos.push([f, f]);
  }
  return trozos.map(([a, b]) => (a === b ? `${col}${a}` : `${col}${a}:${col}${b}`)).join(";");
}

/** La fórmula que queda al copiarla `df` filas abajo y `dc` columnas a la derecha. Lo escrito entre comillas no cambia. */
export function copia(formula: string, df: number, dc = 0): string {
  return formula
    .split(/("[^"]*")/)
    .map((trozo, k) =>
      k % 2 === 1
        ? trozo
        : trozo.replace(/(?<![\p{L}\d.$])(\$?)([A-Z])(\$?)(\d+)(?![\p{L}\d.(])/gu, (_, fc: string, c: string, ff: string, f: string) => {
            const col = columna(c) + (fc ? 0 : dc);
            const fila = Number(f) + (ff ? 0 : df);
            return col < 1 || fila < 1 ? REF : `${fc}${letra(col)}${ff}${fila}`;
          }),
    )
    .join("");
}

/** Los cuatro modos de una referencia, en el orden de la tecla F4: B2; $B$2; B$2; $B2. */
export const MODOS = 4;
export const conModo = (ref: string, modo: number) => {
  const [c, f] = [ref[0]!, ref.slice(1)];
  return [`${c}${f}`, `$${c}$${f}`, `${c}$${f}`, `$${c}${f}`][modo]!;
};

// ── Lectura de la fórmula ────────────────────────────────────────────────
type Nodo =
  | { t: "valor"; v: number | string }
  | { t: "rango"; r: string }
  | { t: "nombre"; n: string }
  | { t: "fn"; n: string; args: Nodo[] }
  | { t: "op"; op: string; a: Nodo; b: Nodo }
  | { t: "neg"; a: Nodo }
  | { t: "pct"; a: Nodo };

const PIEZA = /\s*(?:(\d+(?:,\d+)?)|"([^"]*)"|(\$?[A-Z]\$?\d+)(?![\p{L}\d.(])|(\p{L}[\p{L}\d._]*)|(>=|<=|<>|[-+*/&=<>();:%]))/uy;
type Pieza = { t: "num" | "txt" | "ref" | "nom" | "sig"; s: string };

function piezas(texto: string): Pieza[] | null {
  const out: Pieza[] = [];
  PIEZA.lastIndex = 0;
  while (PIEZA.lastIndex < texto.length) {
    const m = PIEZA.exec(texto);
    if (!m) return null;
    const k = [1, 2, 3, 4, 5].find((i) => m[i] !== undefined)!;
    out.push({ t: (["num", "txt", "ref", "nom", "sig"] as const)[k - 1]!, s: m[k]! });
  }
  return out;
}

/** De menos a más prioridad. */
const NIVELES = [["=", "<>", ">", "<", ">=", "<="], ["&"], ["+", "-"], ["*", "/"]];

function lee(texto: string): Nodo | null {
  const p = piezas(texto);
  if (!p) return null;
  let i = 0;
  const es = (s: string) => p[i]?.t === "sig" && p[i]!.s === s;
  const pide = (s: string) => {
    if (!es(s)) throw new Error(s);
    i += 1;
  };
  const nivel = (n: number): Nodo => {
    if (n === NIVELES.length) return unario();
    let a = nivel(n + 1);
    while (p[i]?.t === "sig" && NIVELES[n]!.includes(p[i]!.s)) {
      const op = p[i]!.s;
      i += 1;
      a = { t: "op", op, a, b: nivel(n + 1) };
    }
    return a;
  };
  const unario = (): Nodo => {
    if (es("-")) {
      i += 1;
      return { t: "neg", a: unario() };
    }
    let a = atomo();
    while (es("%")) {
      i += 1;
      a = { t: "pct", a };
    }
    return a;
  };
  const atomo = (): Nodo => {
    const u = p[i];
    if (!u) throw new Error("fin");
    i += 1;
    if (u.t === "num") return { t: "valor", v: Number(u.s.replace(",", ".")) };
    if (u.t === "txt") return { t: "valor", v: u.s };
    if (u.t === "ref") {
      if (!es(":")) return { t: "rango", r: u.s };
      i += 1;
      const b = p[i];
      if (b?.t !== "ref") throw new Error("rango");
      i += 1;
      return { t: "rango", r: `${u.s}:${b.s}` };
    }
    if (u.t === "nom") {
      if (!es("(")) return { t: "nombre", n: u.s };
      i += 1;
      const args: Nodo[] = [];
      if (!es(")")) {
        args.push(nivel(0));
        while (es(";")) {
          i += 1;
          args.push(nivel(0));
        }
      }
      pide(")");
      return { t: "fn", n: u.s.toUpperCase(), args };
    }
    if (u.s === "(") {
      const a = nivel(0);
      pide(")");
      return a;
    }
    throw new Error(u.s);
  };
  try {
    const n = nivel(0);
    return i === p.length ? n : null;
  } catch {
    return null;
  }
}

// ── Cálculo ──────────────────────────────────────────────────────────────
/** Un número escrito con coma decimal, o `null` si es texto. */
const comoNumero = (s: string) => (/^[-−]?\d+(,\d+)?$/.test(s.trim()) ? Number(s.trim().replace("−", "-").replace(",", ".")) : null);
const numero = (v: Valor): number | Fallo => {
  if (typeof v === "number" || esFallo(v)) return v;
  if (typeof v === "boolean") return v ? 1 : 0;
  if (v === "") return VALOR;
  return comoNumero(v) ?? VALOR;
};
/** Orden de Excel: los números van antes que los textos, y el texto no distingue mayúsculas. */
function compara(a: Valor, b: Valor): number {
  if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) < 1e-9 ? 0 : a - b;
  if (typeof a === "string" && typeof b === "string") {
    const [x, y] = [a.toLowerCase(), b.toLowerCase()];
    return x === y ? 0 : x < y ? -1 : 1;
  }
  const rango = (v: Valor) => (typeof v === "number" ? 0 : typeof v === "string" ? 1 : 2);
  return rango(a) - rango(b) || Number(a) - Number(b);
}
const cumple = (op: string, a: Valor, b: Valor) => {
  const c = compara(a, b);
  return op === "=" ? c === 0 : op === "<>" ? c !== 0 : op === ">" ? c > 0 : op === "<" ? c < 0 : op === ">=" ? c >= 0 : c <= 0;
};
export const redondea = (v: number, dec: number) => (Math.sign(v) * Math.round(Math.abs(v) * 10 ** dec + 1e-7)) / 10 ** dec;

/** Lo que vale una celda: `null` si está vacía. */
export function valorDe(hoja: HojaCalc, ref: string, nombres: Nombres = {}, pila: readonly string[] = []): Valor | null {
  const escrito = hoja[ref];
  if (escrito === undefined || escrito === "") return null;
  if (!escrito.startsWith("=")) return comoNumero(escrito) ?? escrito;
  if (pila.includes(ref)) return { error: REF };
  return calcula(escrito, hoja, nombres, [...pila, ref]);
}

/** Calcula una fórmula suelta («=SUMA(B2:B4)») sobre una hoja. */
export function calcula(formula: string, hoja: HojaCalc, nombres: Nombres = {}, pila: readonly string[] = []): Valor {
  const raiz = lee(formula.replace(/^=/, ""));
  if (!raiz) return NOMBRE;

  const dentro = (r: string) => valorDe(hoja, r, nombres, pila);
  const bruto = (n: Nodo): Valor | Area => {
    if (n.t === "rango") return { area: celdas(n.r) };
    if (n.t === "nombre") {
      const r = nombres[n.n];
      return r === undefined ? NOMBRE : { area: r === "" ? [] : celdas(r) };
    }
    return escalar(n);
  };
  const vacia = (n: Nodo) => n.t === "rango" && !n.r.includes(":") && dentro(n.r.replace(/\$/g, "")) === null;
  const escalar = (n: Nodo): Valor => {
    if (n.t === "valor") return n.v;
    if (n.t === "rango" || n.t === "nombre") {
      const a = bruto(n);
      if (!esArea(a)) return a;
      return a.area.length === 1 ? (dentro(a.area[0]!) ?? 0) : VALOR;
    }
    if (n.t === "neg" || n.t === "pct") {
      const v = numero(escalar(n.a));
      return esFallo(v) ? v : n.t === "neg" ? -v : v / 100;
    }
    if (n.t === "fn") return funcion(n.n, n.args);
    let [a, b] = [escalar(n.a), escalar(n.b)];
    // Una celda vacía es igual a 0 y también a "": depende de con qué se compare.
    if (typeof b === "string" && vacia(n.a)) a = "";
    if (typeof a === "string" && vacia(n.b)) b = "";
    if (esFallo(a)) return a;
    if (esFallo(b)) return b;
    if (n.op === "&") return `${muestra(a)}${muestra(b)}`;
    if (NIVELES[0]!.includes(n.op)) return cumple(n.op, a, b);
    const [x, y] = [numero(a), numero(b)];
    if (esFallo(x)) return x;
    if (esFallo(y)) return y;
    if (n.op === "/") return y === 0 ? DIV0 : x / y;
    return n.op === "+" ? x + y : n.op === "-" ? x - y : x * y;
  };
  /** Números de los argumentos: en un rango, el texto y las celdas vacías no cuentan. */
  const numeros = (args: Nodo[]): number[] | Fallo => {
    const out: number[] = [];
    for (const arg of args) {
      const v = bruto(arg);
      const lista = esArea(v) ? v.area.map(dentro) : [v];
      for (const u of lista) {
        if (esFallo(u)) return u;
        if (typeof u === "number") out.push(u);
      }
    }
    return out;
  };
  const funcion = (n: string, args: Nodo[]): Valor => {
    if (n === "SI") {
      const c = escalar(args[0]!);
      if (esFallo(c)) return c;
      if (typeof c === "string") return VALOR;
      return c ? escalar(args[1]!) : args[2] ? escalar(args[2]) : false;
    }
    if (n === "Y" || n === "O") {
      const vs = args.map(escalar);
      const mal = vs.find(esFallo);
      return mal ?? (n === "Y" ? vs.every(Boolean) : vs.some(Boolean));
    }
    if (n === "REDONDEAR") {
      const [v, d] = [numero(escalar(args[0]!)), numero(escalar(args[1]!))];
      return esFallo(v) ? v : esFallo(d) ? d : redondea(v, d);
    }
    if (n === "CONTAR.SI") {
      const a = bruto(args[0]!);
      const criterio = escalar(args[1]!);
      if (esFallo(a)) return a;
      if (!esArea(a)) return VALOR;
      const m = typeof criterio === "string" ? /^(>=|<=|<>|=|>|<)?(.*)$/.exec(criterio)! : null;
      const op = m?.[1] ?? "=";
      const meta: Valor = m ? (comoNumero(m[2]!) ?? m[2]!) : criterio;
      return a.area.filter((r) => {
        const v = dentro(r);
        if (v === null) return false;
        return op === "=" || op === "<>" ? cumple(op, v, meta) : typeof v === typeof meta && cumple(op, v, meta);
      }).length;
    }
    if (n === "K.ESIMO.MENOR" || n === "K.ESIMO.MAYOR") {
      const vs = numeros([args[0]!]);
      const k = numero(escalar(args[1]!));
      if (esFallo(vs)) return vs;
      if (esFallo(k)) return k;
      const orden = [...vs].sort((x, y) => (n === "K.ESIMO.MENOR" ? x - y : y - x));
      return orden[k - 1] ?? NUM;
    }
    const vs = numeros(args);
    if (esFallo(vs)) return vs;
    const suma = vs.reduce((s, v) => s + v, 0);
    if (n === "SUMA") return suma;
    if (n === "CONTAR") return vs.length;
    if (n === "PROMEDIO") return vs.length ? suma / vs.length : DIV0;
    if (n === "MIN") return vs.length ? Math.min(...vs) : 0;
    if (n === "MAX") return vs.length ? Math.max(...vs) : 0;
    return NOMBRE;
  };
  return escalar(raiz);
}

// ── Lo que se ve en la celda ─────────────────────────────────────────────
export type Formato = { dec?: number; pct?: boolean };

/** Escribe un valor con su formato. Sin decimales fijados, los que tenga (hasta 6). */
export function muestra(v: Valor | null, { dec, pct = false }: Formato = {}): string {
  if (v === null) return "";
  if (esFallo(v)) return v.error;
  if (typeof v === "boolean") return v ? "VERDADERO" : "FALSO";
  if (typeof v === "string") return v;
  const x = pct ? v * 100 : v;
  const d = dec ?? (pct ? 0 : undefined);
  const s = d === undefined ? String(redondea(x, 6)) : redondea(x, d).toFixed(d);
  return `${s.replace("-", "−").replace(".", ",")}${pct ? " %" : ""}`;
}
