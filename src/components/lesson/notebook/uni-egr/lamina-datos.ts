/**
 * La lámina interactiva como datos: qué se da, qué se pide y cómo se corrige. Sin React.
 * La solución no se escribe: sale de `pieza.ts`.
 */
import {
  corteTotal, enGeo, enRecta, largo, rectaDe, unirSpans, vista, type Corte, type Geo, type Modelo, type NombreVista, type Tramo, type V2, type Zona,
} from "./pieza";
import { cajaVista } from "./montaje";

export type TipoLinea = "vista" | "oculta" | "eje";
export type Marca = TipoLinea | "nada";
export type Linea = { geo: Geo; tipo: TipoLinea };
type Span = [number, number];

// ── Comparar dibujos ────────────────────────────────────────────────────

const VUELTA = 2 * Math.PI;
/** Una línea como intervalo sobre la curva que la lleva: así da igual en cuántos trozos se dibuje. */
type Base = { clave: string; spans: Span[]; geo: (s: Span) => Geo; escala: number };
function base(g: Geo): Base {
  if (g.k === "seg") {
    const r = rectaDe(g.a, g.b);
    return { clave: r.clave, spans: [[r.t0, r.t1]], escala: 1, geo: ([a, b]) => ({ k: "seg", a: enRecta(r.d, r.h, a), b: enRecta(r.d, r.h, b) }) };
  }
  if (g.k === "arc") {
    const f = (v: number) => (Math.round(v * 100) / 100 + 0).toFixed(2);
    const a0 = ((g.a0 % VUELTA) + VUELTA) % VUELTA;
    const a1 = a0 + (g.a1 - g.a0);
    return {
      clave: `c${f(g.c[0])},${f(g.c[1])},${f(g.r)}`, escala: g.r,
      spans: a1 > VUELTA + 1e-6 ? (g.a1 - g.a0 > VUELTA - 1e-6 ? [[0, VUELTA]] : [[a0, VUELTA], [0, a1 - VUELTA]]) : [[a0, a1]],
      geo: ([x, y]) => ({ k: "arc", c: g.c, r: g.r, a0: x, a1: y }),
    };
  }
  const p = [0, 0.5, 1].map((t) => enGeo(g, t).map((v) => v.toFixed(1)).join()).join("|");
  return { clave: `p${p}`, spans: [[0, 1]], escala: largo(g), geo: () => g };
}
export function restaSpans(a: readonly Span[], b: readonly Span[]): Span[] {
  let r = [...a];
  for (const [x, y] of b) r = r.flatMap(([p, q]): Span[] => (y <= p || x >= q ? [[p, q]] : [...(x > p ? [[p, x] as Span] : []), ...(y < q ? [[y, q] as Span] : [])]));
  return r;
}
const cruceSpans = (a: readonly Span[], b: readonly Span[]) => a.flatMap(([p, q]) => b.map(([x, y]): Span => [Math.max(p, x), Math.min(q, y)]).filter(([x, y]) => y > x));

type Reparto = Map<string, { b: Base } & Record<TipoLinea, Span[]>>;
function repartir(lineas: readonly Linea[], mapa: Reparto = new Map()): Reparto {
  for (const l of lineas) {
    const b = base(l.geo);
    const g = mapa.get(b.clave) ?? { b, vista: [], oculta: [], eje: [] };
    g[l.tipo] = unirSpans([...g[l.tipo], ...b.spans]) as Span[];
    mapa.set(b.clave, g);
  }
  return mapa;
}
const NINGUNA = { vista: [] as Span[], oculta: [] as Span[], eje: [] as Span[] };
/**
 * Compara dos dibujos tramo a tramo. `cambian` = la línea está, pero con otro tipo (lleva el correcto). Los ejes se comparan con
 * `holgura`: basta que cubran la parte central y no se pasen mucho.
 */
export function comparar(dibujo: readonly Linea[], solucion: readonly Linea[], holgura = 6): { faltan: Linea[]; sobran: Linea[]; cambian: Linea[] } {
  const [D, S] = [repartir(dibujo), repartir(solucion)];
  const out = { faltan: [] as Linea[], sobran: [] as Linea[], cambian: [] as Linea[] };
  for (const clave of new Set([...S.keys(), ...D.keys()])) {
    const d = D.get(clave) ?? NINGUNA;
    const s = S.get(clave) ?? NINGUNA;
    const b = (S.get(clave) ?? D.get(clave)!).b;
    const mete = (a: Linea[], tipo: TipoLinea, sp: Span[]) => sp.filter(([x, y]) => (y - x) * b.escala > 0.3).forEach((x) => a.push({ tipo, geo: b.geo(x) }));
    let falta: Record<TipoLinea, Span[]>;
    let sobra: Record<TipoLinea, Span[]>;
    {
      const h = holgura / b.escala;
      const curvo = b.clave.startsWith("c");
      const nucleo = curvo ? s.eje : s.eje.map(([x, y]): Span => {
        const e = Math.min(h, (y - x) * 0.35);
        return [x + e, y - e];
      });
      falta = { vista: restaSpans(s.vista, d.vista), oculta: restaSpans(s.oculta, d.oculta), eje: restaSpans(restaSpans(nucleo, d.eje), [...s.vista, ...s.oculta]) };
      sobra = { vista: restaSpans(d.vista, s.vista), oculta: restaSpans(d.oculta, s.oculta), eje: restaSpans(d.eje, s.eje.map(([x, y]): Span => [x - 2 * h, y + 2 * h])) };
    }
    const mal = (["vista", "oculta", "eje"] as const).flatMap((t) => (["vista", "oculta", "eje"] as const).filter((o) => o !== t).flatMap((o) => cruceSpans(falta[t], sobra[o]).map((x) => ({ t, x }))));
    for (const { t, x } of mal) {
      mete(out.cambian, t, [x]);
      falta[t] = restaSpans(falta[t], [x]);
      for (const o of ["vista", "oculta", "eje"] as const) sobra[o] = restaSpans(sobra[o], [x]);
    }
    for (const t of ["vista", "oculta", "eje"] as const) {
      mete(out.faltan, t, falta[t]);
      mete(out.sobran, t, sobra[t]);
    }
  }
  return out;
}
/** Añade un trazo a lo dibujado: lo nuevo manda sobre lo que había debajo; con `nada`, borra ese trozo. */
export function ponerTrazo(lista: readonly Linea[], geo: Geo, tipo: Marca): Linea[] {
  const mapa = repartir(lista);
  const b = base(geo);
  const g = mapa.get(b.clave) ?? { b, vista: [], oculta: [], eje: [] };
  for (const t of ["vista", "oculta", "eje"] as const) g[t] = restaSpans(g[t], b.spans);
  if (tipo !== "nada") g[tipo] = unirSpans([...g[tipo], ...b.spans]) as Span[];
  mapa.set(b.clave, g);
  return [...mapa.values()].flatMap((x) => (["vista", "oculta", "eje"] as const).flatMap((tipo2) => x[tipo2].map((s) => ({ tipo: tipo2, geo: x.b.geo(s) }))));
}
/** Trocea varios dibujos en tramos comunes: cada tramo tiene un solo tipo en cada dibujo. */
function refinar(dibujos: readonly (readonly Linea[])[]): { geo: Geo; marcas: Marca[] }[] {
  const mapas = dibujos.map((d) => repartir(d));
  const bases = new Map<string, Base>();
  for (const m of mapas) for (const [k, g] of m) if (!bases.has(k)) bases.set(k, g.b);
  const out: { geo: Geo; marcas: Marca[] }[] = [];
  for (const [clave, b] of bases) {
    const marcas = mapas.map((m) => m.get(clave) ?? NINGUNA);
    const cortes = marcas.flatMap((g) => [...g.vista, ...g.oculta, ...g.eje].flat()).sort((x, y) => x - y).filter((t, k, l) => k === 0 || t - l[k - 1]! > 1e-4);
    const trozos: { s: Span; m: Marca[] }[] = [];
    for (let k = 0; k + 1 < cortes.length; k += 1) {
      const t = (cortes[k]! + cortes[k + 1]!) / 2;
      const m = marcas.map((g): Marca => (["vista", "oculta", "eje"] as const).find((x) => g[x].some(([p, q]) => t > p && t < q)) ?? "nada");
      const u = trozos[trozos.length - 1];
      if (m.every((x) => x === "nada")) continue;
      if (u && Math.abs(u.s[1] - cortes[k]!) < 1e-6 && u.m.join() === m.join()) u.s[1] = cortes[k + 1]!;
      else trozos.push({ s: [cortes[k]!, cortes[k + 1]!], m });
    }
    const [pri, ult] = [trozos[0], trozos[trozos.length - 1]];
    if (clave.startsWith("c") && pri && ult && pri !== ult && pri.s[0] < 1e-6 && ult.s[1] > VUELTA - 1e-6 && pri.m.join() === ult.m.join()) {
      ult.s[1] = VUELTA + pri.s[1];
      trozos.shift();
    }
    for (const x of trozos) if ((x.s[1] - x.s[0]) * b.escala > 0.3) out.push({ geo: b.geo(x.s), marcas: x.m });
  }
  const orden = (g: Geo) => {
    const p = [0, 0.5, 1].map((t) => enGeo(g, t));
    return [Math.round(Math.min(...p.map((x) => x[0])) * 10), Math.round(Math.min(...p.map((x) => x[1])) * 10), Math.round(largo(g) * 10)];
  };
  return out.sort((a, b) => {
    const [x, y] = [orden(a.geo), orden(b.geo)];
    return x[0]! - y[0]! || x[1]! - y[1]! || x[2]! - y[2]!;
  });
}

// ── Definición de una lámina ────────────────────────────────────────────

export type OpcionCorte = {
  corte: Corte;
  /** Nombre del botón cuando se elige entre varios: «Medio corte». */
  nombre?: string;
  /** `false` = opción que no vale. */
  valido?: boolean;
  /** Por qué no vale (o qué tiene de mejor). */
  porque?: string;
};
export type DatosLamina = {
  modelo: Modelo;
  vistas: readonly NombreVista[];
  /** Vista en la que se trabaja. */
  trabajo: NombreVista;
  /** Qué se hace: cambiar tipos de línea, rayar zonas y/o trazar la vista desde cero. */
  tareas: readonly ("tipos" | "rayar" | "trazar")[];
  /** Cortes posibles de `trabajo`. Sin cortes, la solución es la vista con sus ocultas. */
  cortes?: readonly OpcionCorte[];
  /** Cómo se elige el corte: deslizando el plano (corte total) o con botones. Sin esto, el corte es `cortes[0]` y ya está puesto. */
  plano?: { modo: "desliza"; min: number; max: number; paso: number; inicial: number; aviso?: string } | { modo: "elige" };
  /** Tipo de partida de cada línea. Por defecto: con corte, la vista sin cortar; sin corte, todas vistas. */
  inicial?: (solucion: Marca, geo: Geo, sinCortar: Marca) => Marca;
  /** Líneas de más que hay que borrar (láminas para corregir). */
  sobrantes?: readonly Linea[];
  /** Zonas ya rayadas al empezar (índices de `zonas`). */
  zonasIniciales?: readonly number[];
  /** Al trazar: separación de la rejilla en mm (5) y si también se piden los ejes (sí). */
  rejilla?: number;
  ejes?: boolean;
  /** En un conjunto: en vez de rayar, hay que marcar todas las zonas de la pieza con este índice (el rayado sale ya hecho). */
  marcar?: number;
  /** Texto cuando está todo bien. */
  bien: string;
};
/** Lo que se guarda. `t`: una letra por tramo (v, o, e, n). `s`: trazos `[tipo, u0, v0, u1, v1]` o, si es circunferencia, `[tipo, u, v, r]`. */
export type EstadoLamina = { c: number | null; t: string; z: number[]; s: (readonly [string, ...number[]])[]; checked: boolean };

const LETRA: Record<Marca, string> = { vista: "v", oculta: "o", eje: "e", nada: "n" };
export const MARCA: Record<string, Marca> = { v: "vista", o: "oculta", e: "eje", n: "nada" };
type Solucion = { lineas: Linea[]; zonas: Zona[]; corte?: Corte };
export type Lamina = DatosLamina & {
  soluciones: Solucion[];
  validas: number[];
  tramos: { geo: Geo; inicial: Marca; sol: Marca[] }[];
  estadoInicial: EstadoLamina;
  paso: number;
  juzgaEjes: boolean;
  /** Al trazar: lo que se da ya dibujado porque no se traza con regla ni circunferencia entera. */
  dadas: Linea[];
};

const juzgables = (t: readonly Tramo[], ejes: boolean): Linea[] =>
  t.filter((x) => !x.rosca && (x.tipo === "vista" || x.tipo === "oculta" || (ejes && x.tipo === "eje"))).map((x) => ({ geo: x.geo, tipo: x.tipo as TipoLinea }));
const noSeTraza = (g: Geo) => g.k === "poli" || (g.k === "arc" && g.a1 - g.a0 < VUELTA - 1e-6);

export function definirLamina(d: DatosLamina): Lamina {
  const trazar = d.tareas.includes("trazar");
  const juzgaEjes = trazar && d.ejes !== false;
  const opciones: readonly (OpcionCorte | null)[] = d.cortes?.length ? d.cortes : [null];
  const soluciones = opciones.map((o): Solucion => {
    const v = vista(d.modelo, d.trabajo, o?.corte);
    const lineas = juzgables(v.tramos, juzgaEjes).filter((l) => !o || l.tipo !== "oculta");
    return { lineas, zonas: d.marcar === undefined ? v.zonas : v.zonas.map((z) => ({ ...z, rayada: z.pz === d.marcar })), corte: o?.corte };
  });
  const validas = opciones.flatMap((o, k) => (o?.valido === false ? [] : [k]));
  const sinCortar = juzgables(vista(d.modelo, d.trabajo).tramos, false);
  const tramos = trazar ? [] : refinar([sinCortar, ...validas.map((k) => soluciones[k]!.lineas), d.sobrantes ?? []]).map(({ geo, marcas }) => {
    const [antes, ...resto] = marcas as [Marca, ...Marca[]];
    const extra = resto.pop()!;
    const sol = resto;
    const inicial = d.inicial?.(sol[0]!, geo, antes) ?? (extra !== "nada" ? extra : d.cortes?.length ? antes : "vista");
    return { geo, inicial, sol: opciones.map((_, k) => sol[validas.indexOf(k)] ?? "nada") };
  });
  return {
    ...d, soluciones, validas, tramos, paso: d.rejilla ?? 5, juzgaEjes,
    dadas: trazar ? soluciones[validas[0]!]!.lineas.filter((l) => noSeTraza(l.geo)) : [],
    estadoInicial: { c: d.plano?.modo === "desliza" ? d.plano.inicial : null, t: tramos.map((x) => LETRA[x.inicial]).join(""), z: [...(d.zonasIniciales ?? [])], s: [], checked: false },
  };
}
export const conMarca = (t: string, k: number, m: Marca) => t.slice(0, k) + LETRA[m] + t.slice(k + 1);

/** Qué opción de corte está puesta: −1 si ninguna. */
export function opcion(l: Lamina, e: EstadoLamina): number {
  if (!l.cortes?.length) return 0;
  if (!l.plano) return 0;
  if (e.c === null) return -1;
  if (l.plano.modo === "elige") return e.c;
  return l.cortes.findIndex((o) => o.corte.zonas.length === 1 && Math.abs(o.corte.zonas[0]!.en - e.c!) < 1e-6);
}
/** Zonas que se pueden rayar ahora: las del corte puesto o, si no vale, las del primero que vale. */
export const zonasDe = (l: Lamina, e: EstadoLamina): Zona[] => {
  const o = opcion(l, e);
  return l.soluciones[l.validas.includes(o) ? o : l.validas[0]!]!.zonas;
};
/** Plano de corte que se está enseñando (también si no vale). */
export function corteActual(l: Lamina, e: EstadoLamina): Corte | undefined {
  if (!l.cortes?.length) return undefined;
  if (l.plano?.modo === "desliza") return corteTotal(l.trabajo, e.c ?? l.plano.inicial);
  return l.cortes[opcion(l, e)]?.corte;
}
/** Líneas que ha dibujado el alumno. */
export function dibujado(l: Lamina, e: EstadoLamina): Linea[] {
  if (l.tareas.includes("trazar"))
    return e.s.map(([t, a, b, c, d]): Linea => ({
      tipo: MARCA[t] as TipoLinea,
      geo: d === undefined ? { k: "arc", c: [a!, b!], r: c!, a0: 0, a1: VUELTA } : { k: "seg", a: [a!, b!], b: [c!, d] },
    }));
  return l.tramos.flatMap((x, k) => (e.t[k] === "n" ? [] : [{ geo: x.geo, tipo: MARCA[e.t[k]!] as TipoLinea }]));
}
export const guardar = (s: readonly Linea[]): EstadoLamina["s"] =>
  s.map(({ geo, tipo }) => (geo.k === "seg" ? [LETRA[tipo], ...geo.a, ...geo.b] : geo.k === "arc" ? [LETRA[tipo], ...geo.c, geo.r] : [LETRA[tipo]]) as [string, ...number[]]);

/** Estado resuelto con la opción de corte `k` (la primera válida): para «Resolver», el manifiesto y los tests. */
export function resuelta(l: Lamina, k = l.validas[0]!): Omit<EstadoLamina, "checked"> {
  const s = l.soluciones[k]!;
  return {
    c: !l.plano ? null : l.plano.modo === "desliza" ? l.cortes![k]!.corte.zonas[0]!.en : k,
    t: l.tareas.includes("tipos") ? l.tramos.map((x) => LETRA[x.sol[k]!]).join("") : l.estadoInicial.t,
    z: l.tareas.includes("rayar") ? s.zonas.flatMap((z, q) => (z.rayada ? [q] : [])) : l.estadoInicial.z,
    s: l.tareas.includes("trazar") ? guardar(s.lineas.filter((x) => !noSeTraza(x.geo)).map(aRejilla(l))) : [],
  };
}
/** Los ejes sobresalen lo que sea; al trazar se llevan al nudo de la rejilla más cercano. */
const aRejilla = (l: Lamina) => (x: Linea): Linea => {
  if (x.tipo !== "eje" || x.geo.k !== "seg") return x;
  const { a, b } = x.geo;
  const eje = Math.abs(a[0] - b[0]) > Math.abs(a[1] - b[1]) ? 0 : 1;
  const r = (p: V2, f: (v: number) => number): V2 => (eje === 0 ? [f(p[0] / l.paso) * l.paso, p[1]] : [p[0], f(p[1] / l.paso) * l.paso]);
  const [lo, hi] = a[eje] < b[eje] ? [a, b] : [b, a];
  return { ...x, geo: { k: "seg", a: r(lo, Math.round), b: r(hi, Math.round) } };
};
/** Extremos de la solución que no caen en la rejilla: con esta lista vacía, la vista se puede trazar. */
export function fueraDeRejilla(l: Lamina): V2[] {
  const en = (v: number) => Math.abs(v / l.paso - Math.round(v / l.paso)) < 1e-6;
  return l.soluciones[l.validas[0]!]!.lineas.filter((x) => !noSeTraza(x.geo) && x.tipo !== "eje").flatMap(({ geo }) => {
    const p: V2[] = geo.k === "seg" ? [geo.a, geo.b] : geo.k === "arc" ? [geo.c, [geo.c[0] + geo.r, geo.c[1]]] : [];
    return p.filter(([u, v]) => !en(u) || !en(v));
  });
}

export function validarEstado(l: Lamina, raw: unknown): EstadoLamina {
  const e = (raw ?? {}) as Partial<EstadoLamina>;
  const i = l.estadoInicial;
  const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
  const p = l.plano;
  const c = !p ? null : p.modo === "desliza" ? (num(e.c) && e.c >= p.min && e.c <= p.max ? e.c : p.inicial) : num(e.c) && Number.isInteger(e.c) && e.c >= 0 && e.c < l.cortes!.length ? e.c : null;
  const zonas = Math.max(...l.soluciones.map((s) => s.zonas.length));
  return {
    c,
    t: typeof e.t === "string" && e.t.length === i.t.length && /^[voen]*$/.test(e.t) ? e.t : i.t,
    z: Array.isArray(e.z) ? [...new Set(e.z.filter((k) => Number.isInteger(k) && k >= 0 && k < zonas))] : i.z,
    s: Array.isArray(e.s) ? e.s.filter((x) => Array.isArray(x) && /^[voe]$/.test(x[0]) && (x.length === 5 || x.length === 4) && x.slice(1).every(num)) : i.s,
    checked: e.checked === true,
  };
}

// ── Corrección ──────────────────────────────────────────────────────────

export type Correccion = { ok: boolean; message: string; faltan: Geo[]; sobran: Geo[]; zFaltan: number[]; zSobran: number[] };
const cuenta = (n: number, uno: string, varios: string) => (n === 1 ? uno : varios.replace("#", String(n)));

export function corregir(l: Lamina, e: EstadoLamina): Correccion {
  const mal = (message: string, x: Partial<Correccion> = {}): Correccion => ({ ok: false, message, faltan: [], sobran: [], zFaltan: [], zSobran: [], ...x });
  const o = opcion(l, e);
  const verbo = l.plano?.modo === "elige" ? "Elige primero el corte." : "Coloca primero el plano de corte.";
  if (l.plano?.modo === "elige" && o < 0) return mal(verbo);
  if (!l.validas.includes(o)) {
    if (l.plano?.modo === "elige") return mal(l.cortes![o]!.porque ?? "Con ese corte quedan formas sin definir. Prueba otro.");
    const caja = cajaVista(l.modelo, l.vistas.find((v) => v !== l.trabajo) ?? l.trabajo);
    const c = e.c ?? 0;
    const fuera = l.trabajo === "alzado" && l.vistas.includes("planta") && (c <= caja[1] || c >= caja[3]);
    return mal((l.cortes?.[o]?.porque) ?? (fuera ? "El plano aún no toca la pieza: llévalo hasta los ejes de los agujeros." : (l.plano as { aviso?: string }).aviso ?? "Ese plano no pasa por los ejes de los agujeros: el corte no enseñaría su diámetro. Muévelo."));
  }
  const s = l.soluciones[o]!;
  const partes: string[] = [];
  let [faltan, sobran]: Geo[][] = [[], []] as [Geo[], Geo[]];
  if (l.tareas.includes("trazar")) {
    const r = comparar(dibujado(l, e), s.lineas.filter((x) => !noSeTraza(x.geo)), l.paso);
    faltan = [...r.faltan, ...r.cambian].map((x) => x.geo);
    sobran = r.sobran.map((x) => x.geo);
    const de = (t: TipoLinea) => r.faltan.filter((x) => x.tipo === t).length;
    if (de("vista")) partes.push(cuenta(de("vista"), "Falta un tramo de línea vista.", "Faltan # tramos de línea vista."));
    if (de("oculta")) partes.push(cuenta(de("oculta"), "Falta un tramo oculto: hay una arista tapada.", "Faltan # tramos ocultos: hay aristas tapadas."));
    if (r.cambian.length) partes.push(cuenta(r.cambian.length, "Un tramo lleva otro tipo de línea.", "# tramos llevan otro tipo de línea."));
    if (r.sobran.length) partes.push(cuenta(r.sobran.length, "Sobra el tramo en rojo.", "Sobran los # tramos en rojo."));
    if (!partes.length && de("eje")) partes.push(cuenta(de("eje"), "Falta un eje.", "Faltan # ejes."));
  } else if (l.tareas.includes("tipos")) {
    const n = { aVista: 0, aOculta: 0, falta: 0, sobraO: 0, sobraV: 0 };
    l.tramos.forEach((x, k) => {
      const [hay, toca] = [MARCA[e.t[k]!]!, x.sol[o]!];
      if (hay === toca) return;
      if (toca === "nada") {
        sobran.push(x.geo);
        if (hay === "oculta") n.sobraO += 1;
        else n.sobraV += 1;
      } else {
        faltan.push(x.geo);
        if (hay === "nada") n.falta += 1;
        else if (toca === "vista") n.aVista += 1;
        else n.aOculta += 1;
      }
    });
    const corte = Boolean(l.cortes?.length);
    if (n.aVista) partes.push(corte ? cuenta(n.aVista, "Una oculta queda a la vista tras el corte: pásala a gruesa.", "# ocultas quedan a la vista tras el corte: pásalas a gruesa.") : cuenta(n.aVista, "Una línea se ve de frente: va gruesa.", "# líneas se ven de frente: van gruesas."));
    if (n.falta) partes.push(cuenta(n.falta, "Has borrado una arista que se ve: está en ámbar.", "Has borrado # aristas que se ven: están en ámbar."));
    if (n.aOculta) partes.push(cuenta(n.aOculta, "Una arista está tapada: va a trazos.", "# aristas están tapadas: van a trazos."));
    if (n.sobraO) partes.push(corte ? cuenta(n.sobraO, "Sobra una oculta: en el corte no se dibujan.", "Sobran # ocultas: en el corte no se dibujan.") : cuenta(n.sobraO, "Sobra una línea.", "Sobran # líneas."));
    if (n.sobraV) partes.push(corte ? cuenta(n.sobraV, "Sobra una línea gruesa: el plano corta material continuo y ahí no hay arista.", "Sobran # líneas gruesas: ahí el corte es continuo.") : cuenta(n.sobraV, "Sobra una línea.", "Sobran # líneas."));
  }
  let [zFaltan, zSobran]: number[][] = [[], []] as [number[], number[]];
  if (l.tareas.includes("rayar")) {
    zFaltan = s.zonas.flatMap((z, k) => (z.rayada && !e.z.includes(k) ? [k] : []));
    zSobran = e.z.filter((k) => !s.zonas[k]?.rayada);
    const nervios = l.marcar === undefined ? zSobran.filter((k) => s.zonas[k]?.nervio).length : 0;
    if (nervios) partes.push("Un nervio cortado a lo largo no se raya.");
    if (zSobran.length > nervios) partes.push(cuenta(zSobran.length - nervios, ...(l.marcar === undefined ? ["Has rayado una zona que el plano no corta.", "Has rayado # zonas que el plano no corta."] : ["Has marcado una zona que es de otra pieza.", "Has marcado # zonas que son de otras piezas."]) as [string, string]));
    if (zFaltan.length) partes.push(cuenta(zFaltan.length, ...(l.marcar === undefined ? ["Falta una zona por rayar.", "Faltan # zonas por rayar."] : ["Falta una zona de esa pieza.", "Faltan # zonas de esa pieza."]) as [string, string]));
  }
  if (!partes.length) return { ok: true, message: l.bien, faltan: [], sobran: [], zFaltan: [], zSobran: [] };
  return mal(partes.slice(0, 3).join(" "), { faltan, sobran, zFaltan, zSobran });
}
