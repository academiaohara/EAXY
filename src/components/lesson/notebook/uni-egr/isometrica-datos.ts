/**
 * Perspectiva isométrica y caballera. Un sólido son prismas que suman, prismas que quitan y taladros; de ahí salen la pieza de las
 * vistas y las aristas vistas de la perspectiva. Sin React.
 */
import { mas, menos, pieza, prisma, taladro, type Pieza } from "./pieza";

export type P3 = readonly [number, number, number];
export type Ejes = "x" | "y" | "z";
/** Perfil cerrado extruido a lo largo de `eje`. Puntos: (y, z) en "x", (x, z) en "y", (x, y) en "z". */
export type Prismatico = { eje: Ejes; pts: readonly (readonly [number, number])[]; desde: number; hasta: number };
export type Agujero = { eje: Ejes; c: readonly [number, number]; r: number; desde: number; hasta: number };
export type Solido3 = { mas: readonly Prismatico[]; menos?: readonly Prismatico[]; agujeros?: readonly Agujero[] };

export const bloque = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): Prismatico => ({
  eje: "y", pts: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], desde: y0, hasta: y1,
});

export const piezaDe = (nombre: string, s: Solido3): Pieza =>
  pieza(nombre, [
    ...s.mas.map((p) => mas(prisma(p.eje, p.pts, p.desde, p.hasta))),
    ...(s.menos ?? []).map((p) => menos(prisma(p.eje, p.pts, p.desde, p.hasta))),
    ...(s.agujeros ?? []).map((a) => taladro(a.eje, a.c, 2 * a.r, a.desde, a.hasta)),
  ]);

const E = 1e-6;
const local = (eje: Ejes, p: P3) => (eje === "x" ? [p[1], p[2], p[0]] : eje === "y" ? [p[0], p[2], p[1]] : [p[0], p[1], p[2]]) as [number, number, number];
const global3 = (eje: Ejes, a: number, b: number, t: number): P3 => (eje === "x" ? [t, a, b] : eje === "y" ? [a, t, b] : [a, b, t]);

/** Distancia al contorno y si cae dentro. */
function enPoligono(pts: Prismatico["pts"], a: number, b: number) {
  let dentroP = false;
  let borde = false;
  for (let i = 0; i < pts.length; i += 1) {
    const [x1, y1] = pts[i]!;
    const [x2, y2] = pts[(i + 1) % pts.length]!;
    const [dx, dy] = [x2 - x1, y2 - y1];
    const t = Math.max(0, Math.min(1, ((a - x1) * dx + (b - y1) * dy) / (dx * dx + dy * dy)));
    if (Math.hypot(a - x1 - t * dx, b - y1 - t * dy) < E) borde = true;
    if (y1 > b !== y2 > b && a < x1 + ((b - y1) * dx) / dy) dentroP = !dentroP;
  }
  return { dentro: dentroP, borde };
}

/** ¿Hay material en el punto? La superficie cuenta como fuera. */
export function dentro(s: Solido3, p: P3): boolean {
  const lleno = s.mas.some((q) => {
    const [a, b, t] = local(q.eje, p);
    if (t < q.desde + E || t > q.hasta - E) return false;
    const r = enPoligono(q.pts, a, b);
    return r.dentro && !r.borde;
  });
  if (!lleno) return false;
  const quitado = (s.menos ?? []).some((q) => {
    const [a, b, t] = local(q.eje, p);
    if (t < q.desde - E || t > q.hasta + E) return false;
    const r = enPoligono(q.pts, a, b);
    return r.dentro || r.borde;
  });
  if (quitado) return false;
  return !(s.agujeros ?? []).some((h) => {
    const [a, b, t] = local(h.eje, p);
    return t >= h.desde - E && t <= h.hasta + E && Math.hypot(a - h.c[0], b - h.c[1]) < h.r - E;
  });
}

export type Proy = { tipo: "iso" } | { tipo: "caballera"; cy: number; ang: number };
export const ISO: Proy = { tipo: "iso" };
const RAD = Math.PI / 180;
/** Del espacio al papel (milímetros, v hacia arriba). En isométrica se toman las medidas reales sobre los ejes. */
export function proyectar(t: Proy, p: P3): [number, number] {
  if (t.tipo === "iso") return [(p[0] - p[1]) * Math.cos(30 * RAD), (p[0] + p[1]) / 2 + p[2]];
  return [p[0] + p[1] * t.cy * Math.cos(t.ang * RAD), p[2] + p[1] * t.cy * Math.sin(t.ang * RAD)];
}
/** Dirección hacia quien mira: moverse por ella no cambia el punto del papel. */
function haciaMi(t: Proy): P3 {
  const d: P3 = t.tipo === "iso" ? [-1, -1, 1] : [t.cy * Math.cos(t.ang * RAD), -1, t.cy * Math.sin(t.ang * RAD)];
  const l = Math.hypot(...d);
  return [d[0] / l, d[1] / l, d[2] / l];
}

function caja3(s: Solido3): [P3, P3] {
  const todos = s.mas.flatMap((q) => q.pts.flatMap(([a, b]) => [global3(q.eje, a, b, q.desde), global3(q.eje, a, b, q.hasta)]));
  const f = (g: (...v: number[]) => number) => [0, 1, 2].map((k) => g(...todos.map((p) => p[k]!))) as unknown as P3;
  return [f(Math.min), f(Math.max)];
}
export { caja3 };

function visible(s: Solido3, p: P3, d: P3, hasta: number) {
  for (let t = 0.06; t < hasta; t += 0.4) if (dentro(s, [p[0] + d[0] * t, p[1] + d[1] * t, p[2] + d[2] * t])) return false;
  return true;
}
/** Arista de verdad: alrededor no hay ni material macizo, ni vacío, ni una cara lisa. */
function arista(s: Solido3, p: P3, dir: P3) {
  const l = Math.hypot(...dir);
  const n = [dir[0] / l, dir[1] / l, dir[2] / l] as const;
  const a: P3 = Math.abs(n[0]) < 0.9 ? [0, n[2], -n[1]] : [-n[2], 0, n[0]];
  const la = Math.hypot(...a);
  const u = [a[0] / la, a[1] / la, a[2] / la] as const;
  const w = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]] as const;
  let llenos = 0;
  for (let k = 0; k < 48; k += 1) {
    const g = (k + 0.37) * 7.5 * RAD;
    const [c, z] = [0.03 * Math.cos(g), 0.03 * Math.sin(g)];
    if (dentro(s, [p[0] + u[0] * c + w[0] * z, p[1] + u[1] * c + w[1] * z, p[2] + u[2] * c + w[2] * z])) llenos += 1;
  }
  const f = llenos / 48;
  return (f > 0.02 && f < 0.45) || (f > 0.55 && f < 0.98);
}

/** Trozos vistos de una línea quebrada del espacio. */
function trozos(s: Solido3, pts: readonly P3[], d: P3, hasta: number): P3[][] {
  const out: P3[][] = [];
  let act: P3[] | null = null;
  for (let i = 0; i + 1 < pts.length; i += 1) {
    const [a, b] = [pts[i]!, pts[i + 1]!];
    const dir: P3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const n = Math.max(1, Math.ceil(Math.hypot(...dir) / 0.6));
    const en = (t: number): P3 => [a[0] + dir[0] * t, a[1] + dir[1] * t, a[2] + dir[2] * t];
    for (let k = 0; k < n; k += 1) {
      const m = en((k + 0.5) / n);
      if (arista(s, m, dir) && visible(s, m, d, hasta)) {
        if (!act) act = [en(k / n)];
        act.push(en((k + 1) / n));
      } else if (act) {
        out.push(act);
        act = null;
      }
    }
  }
  if (act) out.push(act);
  return out;
}

const resta = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const punto3 = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const vec = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const caras = (q: Prismatico): P3[][] => [
  ...[q.desde, q.hasta].map((t) => q.pts.map(([a, b]) => global3(q.eje, a, b, t))),
  ...q.pts.map(([a, b], i) => {
    const [c, e] = q.pts[(i + 1) % q.pts.length]!;
    return [global3(q.eje, a, b, q.desde), global3(q.eje, c, e, q.desde), global3(q.eje, c, e, q.hasta), global3(q.eje, a, b, q.hasta)];
  }),
];
const normal = (c: readonly P3[]): P3 => c.reduce<P3>((s, a, i) => {
  const v = vec(a, c[(i + 1) % c.length]!);
  return [s[0] + v[0], s[1] + v[1], s[2] + v[2]];
}, [0, 0, 0]);
/** Los trozos de la recta `o + t·d` que caen dentro de una cara. */
function dentroDeCara(c: readonly P3[], n: P3, o: P3, d: P3): [number, number][] {
  const lado = vec(n, d);
  const ts: number[] = [];
  c.forEach((a, i) => {
    const b = c[(i + 1) % c.length]!;
    const [sa, sb] = [punto3(resta(a, o), lado), punto3(resta(b, o), lado)];
    if (sa > 1e-6 === sb > 1e-6) return;
    const k = sa / (sa - sb);
    const x: P3 = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
    ts.push(punto3(resta(x, o), d) / punto3(d, d));
  });
  ts.sort((x, y) => x - y);
  return Array.from({ length: Math.floor(ts.length / 2) }, (_, i) => [ts[2 * i]!, ts[2 * i + 1]!]);
}
/** Líneas donde una cara de un prisma atraviesa una cara de otro (la boca de una ventana en una cara inclinada). */
function cruces(prismas: readonly Prismatico[]): P3[][] {
  const out: P3[][] = [];
  prismas.forEach((q, i) => prismas.slice(i + 1).forEach((r) => {
    for (const f of caras(q)) for (const g of caras(r)) {
      const [nf, ng] = [normal(f), normal(g)];
      const d = vec(nf, ng);
      const d2 = punto3(d, d);
      if (d2 < 1e-6 * punto3(nf, nf) * punto3(ng, ng)) continue;
      const [a, b] = [vec(ng, d), vec(d, nf)];
      const [cf, cg] = [punto3(nf, f[0]!), punto3(ng, g[0]!)];
      const o: P3 = [(cf * a[0] + cg * b[0]) / d2, (cf * a[1] + cg * b[1]) / d2, (cf * a[2] + cg * b[2]) / d2];
      const en = (t: number): P3 => [o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t];
      for (const [f0, f1] of dentroDeCara(f, nf, o, d)) for (const [g0, g1] of dentroDeCara(g, ng, o, d)) {
        const [t0, t1] = [Math.max(f0, g0), Math.min(f1, g1)];
        if (t1 > t0 && (t1 - t0) * Math.sqrt(d2) > 0.1) out.push([en(t0), en(t1)]);
      }
    }
  }));
  return out;
}

const guardadas = new WeakMap<Solido3, Map<string, P3[][]>>();
/** Las líneas vistas de la pieza en esa perspectiva, como quebradas del espacio. */
export function aristasVistas(s: Solido3, t: Proy): P3[][] {
  const clave = t.tipo === "iso" ? "iso" : `c${t.cy},${t.ang}`;
  const mapa = guardadas.get(s) ?? new Map<string, P3[][]>();
  guardadas.set(s, mapa);
  const ya = mapa.get(clave);
  if (ya) return ya;
  const d = haciaMi(t);
  const [lo, hi] = caja3(s);
  const hasta = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) + 1;
  const lineas: P3[][] = [];
  for (const q of [...s.mas, ...(s.menos ?? [])]) {
    q.pts.forEach(([a, b], i) => {
      const [c, e] = q.pts[(i + 1) % q.pts.length]!;
      lineas.push([global3(q.eje, a, b, q.desde), global3(q.eje, c, e, q.desde)]);
      lineas.push([global3(q.eje, a, b, q.hasta), global3(q.eje, c, e, q.hasta)]);
      lineas.push([global3(q.eje, a, b, q.desde), global3(q.eje, a, b, q.hasta)]);
    });
  }
  lineas.push(...cruces([...s.mas, ...(s.menos ?? [])]));
  for (const h of s.agujeros ?? []) for (const z of [h.desde, h.hasta]) lineas.push(circulo(h.eje, h.c, h.r, z));
  const out = lineas.flatMap((l) => trozos(s, l, d, hasta));
  mapa.set(clave, out);
  return out;
}
/** Circunferencia del espacio perpendicular a `eje`, a la altura `z` de ese eje. */
export const circulo = (eje: Ejes, c: readonly [number, number], r: number, z: number): P3[] =>
  Array.from({ length: 97 }, (_, k) => global3(eje, c[0] + r * Math.cos((k * Math.PI) / 48), c[1] + r * Math.sin((k * Math.PI) / 48), z));

// ── Trama isométrica ────────────────────────────────────────────────────

/** Nudo (i, j, k) de la rejilla del espacio → columna y media fila de la trama. */
export const nodo = (i: number, j: number, k: number): [number, number] => [i - j, i + j + 2 * k];
const mcd = (a: number, b: number): number => (b ? mcd(b, a % b) : a);
/** Los tramos elementales de una línea de la trama. */
export function tramosTrama(a1: number, b1: number, a2: number, b2: number): string[] {
  const [p, q, p2, q2] = [(a1 + b1) / 2, (b1 - a1) / 2, (a2 + b2) / 2, (b2 - a2) / 2];
  const n = mcd(Math.abs(p2 - p), Math.abs(q2 - q));
  return Array.from({ length: n }, (_, k) => {
    const ex = (t: number) => `${p + ((p2 - p) / n) * t},${q + ((q2 - q) / n) * t}`;
    return [ex(k), ex(k + 1)].sort().join("|");
  });
}
/** Tramos de la trama que hay que dibujar: aristas vistas de una pieza cuyas medidas son múltiplos de `g`. */
export function solucionTrama(s: Solido3, g: number): string[] {
  const [lo, hi] = caja3(s);
  const d = haciaMi(ISO);
  const out = new Set<string>();
  const pasos = (k: number) => Array.from({ length: Math.round((hi[k]! - lo[k]!) / g) + 1 }, (_, i) => lo[k]! + i * g);
  for (const x of pasos(0)) for (const y of pasos(1)) for (const z of pasos(2)) {
    for (let e = 0; e < 3; e += 1) {
      const a: P3 = [x, y, z];
      const b = a.map((v, k) => v + (k === e ? g : 0)) as unknown as P3;
      if (b[e]! > hi[e]! + E) continue;
      const m: P3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      if (!arista(s, m, [b[0] - a[0], b[1] - a[1], b[2] - a[2]]) || !visible(s, m, d, 200)) continue;
      for (const t of tramosTrama(...nodo(a[0] / g, a[1] / g, a[2] / g), ...nodo(b[0] / g, b[1] / g, b[2] / g))) out.add(t);
    }
  }
  return [...out].sort();
}
