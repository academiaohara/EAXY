/**
 * Modo «acotar» como datos: qué medidas se pueden poner, dónde y cómo se corrigen. Sin React.
 * Cada medida une dos referencias de un grupo (anchos, alturas, diámetros…). Un grupo está bien acotado cuando sus cotas unen
 * todas las referencias sin dar la vuelta: si hay un ciclo, sobra una (cadena cerrada o repetida); si queda algo suelto, falta.
 */
import type { CotaDe } from "./vistas";
import type { Corte, Modelo, NombreVista } from "./pieza";

export type Colocacion = { donde: string; cota: CotaDe; /** Por qué está mal puesta ahí. */ mal?: string };
export type Medida = {
  id: string;
  nombre: string;
  grupo?: string;
  entre?: readonly [string, string];
  /** Cota total: tiene que estar. */
  total?: boolean;
  /** Por qué esta cota no se pone nunca. */
  mal?: string;
  lados: readonly Colocacion[];
};
/** Colocación de las vistas: fija, para que el dibujo no salte al poner cotas. */
export type HojaCotas = {
  modelo: Modelo;
  vistas: readonly NombreVista[];
  cortes?: readonly Corte[];
  w: number;
  h: number;
  margen: readonly [number, number];
  hueco: number;
};
export type Acotar = HojaCotas & { medidas: readonly Medida[]; bien: string };
export type EstadoAcotar = { cotas: string[]; checked: boolean };

export const clave = (m: Medida, lado: number) => `${m.id}@${lado}`;
export function leer(a: Acotar, c: string): { m: Medida; k: number; l: Colocacion } | null {
  const [id, n] = c.split("@");
  const m = a.medidas.find((x) => x.id === id);
  const l = m?.lados[Number(n)];
  return m && l ? { m, k: Number(n), l } : null;
}
export function validarAcotar(a: Acotar, raw: unknown): EstadoAcotar {
  const s = (raw ?? {}) as Partial<EstadoAcotar>;
  const cotas = Array.isArray(s.cotas) ? s.cotas.filter((c, k, l) => typeof c === "string" && leer(a, c) && l.indexOf(c) === k) : [];
  return { cotas, checked: s.checked === true };
}

/** Conjuntos disjuntos: `une` devuelve `false` si los dos ya estaban unidos (sobraría la cota). */
export function grupos() {
  const padre = new Map<string, string>();
  const raiz = (x: string): string => {
    const p = padre.get(x);
    if (p === undefined || p === x) return x;
    const r = raiz(p);
    padre.set(x, r);
    return r;
  };
  return {
    une(a: string, b: string) {
      const [x, y] = [raiz(a), raiz(b)];
      if (x === y) return false;
      padre.set(x, y);
      return true;
    },
    raiz,
  };
}

export type Juicio = "bien" | "sobra" | "mal";
export type CorreccionAcotar = { ok: boolean; message: string; juicio: Record<string, Juicio>; faltan: Record<string, number>; faltanTotales: string[] };

export function corregirAcotar(a: Acotar, e: Pick<EstadoAcotar, "cotas">): CorreccionAcotar {
  const juicio: Record<string, Juicio> = {};
  const motivos = { sobra: [] as string[], mal: [] as string[] };
  const anota = (c: string, j: "sobra" | "mal", texto: string) => {
    juicio[c] = j;
    motivos[j].push(texto);
  };
  const union = grupos();
  const puestas = new Set<string>();
  // Las totales entran primero: si hay una cadena cerrada, la que se señala es una parcial.
  const orden = e.cotas.map((c) => ({ c, x: leer(a, c)! })).sort((p, q) => Number(q.x.m.total ?? false) - Number(p.x.m.total ?? false));
  for (const { c, x: { m, l } } of orden) {
    if (m.mal) { anota(c, "sobra", m.mal); continue; }
    if (puestas.has(m.id)) { anota(c, "sobra", `«${m.nombre}» está puesta dos veces: cada medida aparece una sola vez.`); continue; }
    puestas.add(m.id);
    if (m.grupo && m.entre && !union.une(`${m.grupo}:${m.entre[0]}`, `${m.grupo}:${m.entre[1]}`)) {
      anota(c, "sobra", `«${m.nombre}» ya sale de sumar o restar otras cotas: has cerrado la cadena.`);
      continue;
    }
    if (l.mal) anota(c, "mal", l.mal);
    else juicio[c] = "bien";
  }
  // Referencias que han quedado sueltas en cada grupo.
  const sueltas = new Map<string, Set<string>>();
  for (const m of a.medidas) {
    if (m.mal || !m.grupo || !m.entre) continue;
    const s = sueltas.get(m.grupo) ?? new Set<string>();
    m.entre.forEach((x) => s.add(union.raiz(`${m.grupo}:${x}`)));
    sueltas.set(m.grupo, s);
  }
  const faltan: Record<string, number> = {};
  for (const [g, s] of sueltas) if (s.size > 1) faltan[g] = s.size - 1;
  const faltanTotales = a.medidas.filter((m) => m.total && !puestas.has(m.id)).map((m) => m.grupo ?? m.nombre);
  const ok = !motivos.sobra.length && !motivos.mal.length && !Object.keys(faltan).length && !faltanTotales.length;
  const frases: string[] = [];
  if (motivos.sobra.length) frases.push(`En rojo, ${motivos.sobra.length === 1 ? "sobra 1" : `sobran ${motivos.sobra.length}`}. ${motivos.sobra[0]}`);
  if (motivos.mal.length) frases.push(`En ámbar, ${motivos.mal.length} mal ${motivos.mal.length === 1 ? "puesta" : "puestas"}. ${motivos.mal[0]}`);
  if (Object.keys(faltan).length) frases.push(`Faltan cotas de ${Object.entries(faltan).map(([g, k]) => `${g} (${k})`).join("; ")}.`);
  if (faltanTotales.length) frases.push(`No está la medida total de ${faltanTotales.join("; ")}.`);
  return { ok, message: ok ? a.bien : frases.join(" "), juicio, faltan, faltanTotales };
}

/** Reparte en filas las cotas de cada lado: las cortas pegadas a la vista y sin montarse unas sobre otras. */
export function nivelar(cotas: readonly CotaDe[]): CotaDe[] {
  const out: CotaDe[] = [...cotas];
  const filas = new Map<string, [number, number][][]>();
  const tramo = (c: CotaDe): [number, number] => {
    if ("r" in c) return [0, 0];
    const k = c.t === "h" ? 0 : 1;
    return [Math.min(c.de[k], c.a[k]), Math.max(c.de[k], c.a[k])];
  };
  cotas
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => !("r" in c) && c.en === undefined)
    .sort((p, q) => tramo(p.c)[1] - tramo(p.c)[0] - (tramo(q.c)[1] - tramo(q.c)[0]))
    .forEach(({ c, i }) => {
      if ("r" in c) return;
      const id = `${c.vista}:${c.lado ?? (c.t === "h" ? "abajo" : "der")}`;
      const lista = filas.get(id) ?? [];
      filas.set(id, lista);
      const [x, y] = tramo(c);
      // Las cotas muy cortas sacan la cifra y las flechas fuera: se les deja aire.
      const aire = y - x < 8 ? 6 : 0;
      let k = 0;
      while (lista[k]?.some(([p, q]) => x - aire < q && y + aire > p)) k += 1;
      (lista[k] ??= []).push([x - aire, y + aire]);
      out[i] = { ...c, nivel: k + 1 };
    });
  return out;
}

// ── Atajos para escribir cotas ──────────────────────────────────────────

type Lado = "arriba" | "abajo" | "izq" | "der";
/** Cota lineal en una vista, de `de` a `a`; el lado decide si mide en horizontal o en vertical. */
export const cl = (vista: NombreVista, lado: Lado, de: readonly [number, number], a: readonly [number, number], extra: { pre?: string; texto?: string; en?: number } = {}): CotaDe =>
  ({ vista, t: lado === "arriba" || lado === "abajo" ? "h" : "v", lado, de, a, ...extra });
/** Diámetro con línea de referencia. */
export const cd = (vista: NombreVista, c: readonly [number, number], d: number, ang: number, texto?: string, largo?: number): CotaDe =>
  ({ vista, t: "diam", c, r: d / 2, ang, ...(texto ? { texto } : {}), ...(largo ? { largo } : {}) });
