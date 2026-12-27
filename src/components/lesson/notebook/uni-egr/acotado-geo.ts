/**
 * Sistema acotado como datos (sin React): rectas y planos graduados, cubiertas y terreno. El papel va en metros (u a la
 * derecha, v hacia arriba) y la cota aparte. Los dibujos son elementos de `./diedrico-geo`.
 */
import { dist, escalar, largo, linea, perp, poli, por, punto, resta, suma, texto, unit, type El, type Estilo, type V } from "./diedrico-geo";

export const coma = (x: number, d = 2) => String(Math.round(x * 10 ** d) / 10 ** d).replace(".", ",").replace("-", "−");
export const en = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Vista en volumen: y entra en el papel y z sube. */
export const vol = (x: number, y: number, z = 0): V => [x + 0.5 * y, 0.42 * y + z];
export const girado = (grados: number) => {
  const c = Math.cos((grados * Math.PI) / 180), s = Math.sin((grados * Math.PI) / 180);
  return (x: number, y: number): V => [x * c - y * s, x * s + y * c];
};

/** Recta que pasa por `a` (cota `ca`) y `b` (cota `cb`). */
export function recta(a: V, ca: number, b: V, cb: number) {
  const d = dist(a, b), dz = cb - ca;
  return {
    d,
    pendiente: Math.abs(dz) / d,
    intervalo: d / Math.abs(dz),
    longitud: Math.hypot(d, dz),
    grados: (Math.atan(Math.abs(dz) / d) * 180) / Math.PI,
    en: (c: number) => en(a, b, (c - ca) / dz),
    cota: (p: V) => ca + (dz * escalar(resta(p, a), resta(b, a))) / (d * d),
  };
}

/** Plano dado por su gradiente `g` (metros de cota por metro de planta) y un punto `a` de cota `ca`. */
export function planoG(g: V, a: V, ca: number) {
  const m = largo(g), sube = unit(g), dir = perp(sube);
  const cota = (p: V) => ca + escalar(g, resta(p, a));
  /** Proyección de `p` sobre la horizontal de cota `k`. */
  const pie = (p: V, k: number) => suma(p, por(sube, (k - cota(p)) / m));
  return { g, pendiente: m, intervalo: 1 / m, sube, dir, cota, pie };
}
export function plano(a: V, ca: number, b: V, cb: number, c: V, cc: number) {
  const u = resta(b, a), v = resta(c, a), det = u[0] * v[1] - u[1] * v[0];
  return planoG([((cb - ca) * v[1] - u[1] * (cc - ca)) / det, (u[0] * (cc - ca) - (cb - ca) * v[0]) / det], a, ca);
}

// ── cubiertas ──
/** Planta convexa (sentido contrario al reloj); `pend[i]` es la pendiente del alero i (de fuera[i] a fuera[i+1]); null = medianera. */
export type Cubierta = { fuera: readonly V[]; pend: readonly (number | null)[]; patio?: readonly V[]; pendPatio?: readonly number[] };
export type Arista = { a: V; b: V; za: number; zb: number; caras: readonly [string, string]; tipo: "cumbrera" | "limatesa" | "limahoya" };
type Af = readonly [number, number, number];
const val = (f: Af, p: V) => f[0] + f[1] * p[0] + f[2] * p[1];
const menos = (f: Af, g: Af): Af => [f[0] - g[0], f[1] - g[1], f[2] - g[2]];
/** Cota del faldón que sube a la izquierda del alero a→b con pendiente m. */
function faldon(a: V, b: V, m: number): Af {
  const L = dist(a, b), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
  return [-m * (nx * a[0] + ny * a[1]), m * nx, m * ny];
}
/** La parte del polígono en la que f ≤ 0. */
function recorta(pol: readonly V[], f: Af): V[] {
  const r: V[] = [];
  pol.forEach((p, k) => {
    const s = pol[(k + 1) % pol.length]!, fp = val(f, p), fs = val(f, s);
    if (fp <= 1e-9) r.push(p);
    if ((fp < -1e-9 && fs > 1e-9) || (fp > 1e-9 && fs < -1e-9)) r.push(en(p, s, fp / (fp - fs)));
  });
  return r;
}
const area = (p: readonly V[]) => Math.abs(p.reduce((t, a, k) => { const b = p[(k + 1) % p.length]!; return t + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const lados = (p: readonly V[]) => p.map((a, k) => [a, p[(k + 1) % p.length]!] as const);

/** Resuelve la cubierta: piezas de cada faldón, limas y cumbreras, nudos y cota de cualquier punto. */
export function cubierta(c: Cubierta) {
  const F = lados(c.fuera).flatMap(([a, b], i) => (c.pend[i] == null ? [] : [{ id: `f${i}`, f: faldon(a, b, c.pend[i]!) }]));
  const G = lados(c.patio ?? []).map(([a, b], j) => ({ id: `p${j}`, f: faldon(a, b, -c.pendPatio![j]!) }));
  const piezas: { id: string; pts: V[] }[] = [];
  for (const i of F) {
    let base: V[] = [...c.fuera];
    for (const k of F) if (k !== i) base = recorta(base, menos(i.f, k.f));
    if (!G.length) { piezas.push({ id: i.id, pts: base }); continue; }
    for (const j of G) {
      let b = base;
      for (const k of G) if (k !== j) b = recorta(b, menos(k.f, j.f));
      b = recorta(b, [-j.f[0], -j.f[1], -j.f[2]]);
      piezas.push({ id: i.id, pts: recorta(b, menos(i.f, j.f)) }, { id: j.id, pts: recorta(b, menos(j.f, i.f)) });
    }
  }
  const validas = piezas.filter((p) => p.pts.length > 2 && area(p.pts) > 1e-6);
  const cota = (p: V) => Math.min(...F.map((x) => val(x.f, p)), G.length ? Math.max(...G.map((x) => val(x.f, p))) : Infinity);
  const plan = (id: string) => [...F, ...G].find((x) => x.id === id)!.f;

  const grupos = new Map<string, { o: V; d: V; caras: [string, string]; tramos: [number, number][] }>();
  for (const a of validas) for (const b of validas) {
    if (a.id >= b.id) continue;
    for (const [p1, p2] of lados(a.pts)) {
      if (dist(p1, p2) < 1e-6) continue;
      let d = unit(resta(p2, p1));
      if (d[0] < -1e-9 || (Math.abs(d[0]) < 1e-9 && d[1] < 0)) d = por(d, -1);
      const t = (q: V) => escalar(q, d);
      const fuera = (q: V) => Math.abs(d[0] * (q[1] - p1[1]) - d[1] * (q[0] - p1[0])) > 1e-6;
      for (const [q1, q2] of lados(b.pts)) {
        if (fuera(q1) || fuera(q2)) continue;
        const lo = Math.max(Math.min(t(p1), t(p2)), Math.min(t(q1), t(q2))), hi = Math.min(Math.max(t(p1), t(p2)), Math.max(t(q1), t(q2)));
        if (hi - lo < 1e-6) continue;
        const key = `${a.id}|${b.id}|${d[0].toFixed(5)}|${d[1].toFixed(5)}|${(d[0] * p1[1] - d[1] * p1[0]).toFixed(4)}`;
        const g = grupos.get(key) ?? { o: suma(p1, por(d, -t(p1))), d, caras: [a.id, b.id] as [string, string], tramos: [] };
        g.tramos.push([lo, hi]);
        grupos.set(key, g);
      }
    }
  }
  const aristas: Arista[] = [];
  for (const g of grupos.values()) {
    const juntos: [number, number][] = [];
    for (const [lo, hi] of g.tramos.sort((x, y) => x[0] - y[0])) {
      const u = juntos[juntos.length - 1];
      if (u && lo <= u[1] + 1e-6) u[1] = Math.max(u[1], hi);
      else juntos.push([lo, hi]);
    }
    for (const [lo, hi] of juntos) {
      const a = suma(g.o, por(g.d, lo)), b = suma(g.o, por(g.d, hi)), za = cota(a), zb = cota(b);
      const tipo = Math.abs(za - zb) < 1e-6 ? "cumbrera" : g.caras.every((x) => x.startsWith("p")) ? "limahoya" : "limatesa";
      aristas.push({ a, b, za, zb, caras: g.caras, tipo });
    }
  }
  const nodos: { p: V; z: number }[] = [];
  for (const x of aristas) for (const p of [x.a, x.b]) if (!nodos.some((n) => dist(n.p, p) < 1e-5)) nodos.push({ p, z: cota(p) });
  return { piezas: validas, aristas, nodos, cota, plan };
}

const TINTES: Record<string, string> = { f0: "#bfdbfe", f1: "#dbeafe", f2: "#93c5fd", f3: "#e0e7ff", p0: "#fde68a", p1: "#fef3c7", p2: "#fcd34d", p3: "#fef9c3" };
/** Contorno de los aleros y del patio. */
export const aleros = (c: Cubierta, e: Estilo = "dato"): El[] => [poli(c.fuera, e, { cerrado: true }), ...(c.patio ? [poli(c.patio, e, { cerrado: true })] : [])];
export const limas = (c: Cubierta, e: Estilo = "dato", filtro: (a: Arista) => boolean = () => true): El[] =>
  cubierta(c).aristas.filter(filtro).map((x) => linea(x.a, x.b, e));
/** Cotas escritas en los nudos. */
export const cotasNudos = (c: Cubierta, dx = 5, dy = -5): El[] => cubierta(c).nodos.map((n) => punto(n.p, coma(n.z), dx, dy, "#15803d"));
/** La cubierta en volumen, con los muros delanteros; `kz` exagera la altura. */
export function volCubierta(c: Cubierta, kz = 1, alto = 3): El[] {
  const r = cubierta(c);
  const muros = lados(c.fuera).filter(([a, b]) => b[0] > a[0] + 1e-9).map(([a, b]) =>
    poli([vol(a[0], a[1], 0), vol(b[0], b[1], 0), vol(b[0], b[1], -alto), vol(a[0], a[1], -alto)], "fino", { cerrado: true, relleno: "#f1f5f9" }));
  const derecha = lados(c.fuera).filter(([a, b]) => b[1] > a[1] + 1e-9 && a[0] >= Math.max(...c.fuera.map((p) => p[0])) - 1e-9).map(([a, b]) =>
    poli([vol(a[0], a[1], 0), vol(b[0], b[1], 0), vol(b[0], b[1], -alto), vol(a[0], a[1], -alto)], "fino", { cerrado: true, relleno: "#e2e8f0" }));
  // Del fondo hacia delante, cada faldón con sus limas y aleros: lo que queda detrás lo tapa el siguiente.
  const fondo = (p: readonly V[]) => p.reduce((t, q) => t + q[1] - 0.5 * q[0] - 0.42 * kz * r.cota(q), 0) / p.length;
  const sobre = (p: V, a: V, b: V) => Math.abs(dist(a, p) + dist(p, b) - dist(a, b)) < 1e-6;
  const dibujadas: (readonly [V, V])[] = [...r.aristas.map((x) => [x.a, x.b] as const), ...lados(c.fuera), ...lados(c.patio ?? [])];
  // Los faldones que miran hacia atrás no se ven (su proyección queda con el giro al revés).
  const deFrente = (p: readonly V[]) => lados(p.map((q) => vol(q[0], q[1], kz * r.cota(q)))).reduce((t, [u, v]) => t + u[0] * v[1] - u[1] * v[0], 0) > 1e-6;
  const caras = r.piezas.filter((p) => deFrente(p.pts)).sort((a, b) => fondo(b.pts) - fondo(a.pts)).flatMap((p) => [
    poli(p.pts.map((q) => vol(q[0], q[1], kz * r.cota(q))), "ref", { cerrado: true, relleno: TINTES[p.id] ?? "#dbeafe" }),
    ...lados(p.pts)
      .filter(([a, b]) => dibujadas.some(([u, v]) => sobre(a, u, v) && sobre(b, u, v)))
      .map(([a, b]) => linea(vol(a[0], a[1], kz * r.cota(a)), vol(b[0], b[1], kz * r.cota(b)), "fino")),
  ]);
  return [...muros, ...derecha, ...caras];
}
/** Verdadera forma del faldón i, abatido hacia fuera sobre el plano de su alero: borde y punto transformado. */
export function abatido(c: Cubierta, i: number) {
  const a = c.fuera[i]!, b = c.fuera[(i + 1) % c.fuera.length]!, m = c.pend[i]!;
  const L = dist(a, b), n: V = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L];
  const T = (p: V): V => suma(p, por(n, -escalar(resta(p, a), n) * (1 + Math.hypot(1, m))));
  const bordes = cubierta(c).aristas.filter((x) => x.caras.includes(`f${i}`)).map((x) => [T(x.a), T(x.b)] as const);
  return { T, bordes: [...bordes, [a, b] as const] };
}

// ── terreno y carretera ──
/** Curvas de nivel: la de cota `cotas[k]` es u = x[k] + giro(v), con v entre `v0` y `v1`. */
export type Terreno = { cotas: readonly number[]; x: readonly number[]; forma: (v: number) => number; v0: number; v1: number };
export const enCurva = (t: Terreno, k: number, v: number): V => [t.x[t.cotas.indexOf(k)]! + t.forma(v), v];
export const curva = (t: Terreno, k: number): V[] => Array.from({ length: 23 }, (_, j) => enCurva(t, k, t.v0 + ((t.v1 - t.v0) * j) / 22));
export const curvas = (t: Terreno): El[] => t.cotas.flatMap((k) => [poli(curva(t, k), "fino"), texto(enCurva(t, k, t.v1), String(k), { dy: -6, size: 14, color: "#475569" })]);
export type Via = { z: number; ancho: number; desmonte: number; terraplen: number };
/** Distancia desde el borde de la calzada a la horizontal de cota k del talud. */
export const retranqueo = (v: Via, k: number) => (k >= v.z ? (k - v.z) / v.desmonte : (v.z - k) / v.terraplen);
/** Línea donde el talud del lado `lado` (1 arriba, −1 abajo) toca el terreno, curva a curva. */
export const pieTalud = (t: Terreno, v: Via, lado: 1 | -1): { p: V; k: number }[] =>
  t.cotas.map((k) => ({ k, p: enCurva(t, k, lado * (v.ancho / 2 + retranqueo(v, k))) }));
