/** Colocación de las vistas en primer diedro, a la misma escala y alineadas. Sin React. */
import { CAMARAS, limites, type Corte, type Modelo, type NombreVista, type V2, type V3 } from "./pieza";

const r2 = (v: number) => Math.round(v * 100) / 100 + 0;
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Dónde cae una vista: pasa de milímetros de la vista (u, v) a coordenadas del dibujo. */
export type Marco = { X: (u: number) => number; Y: (v: number) => number; k: number; u0: number; u1: number; v0: number; v1: number };
export type Montaje = { k: number; w: number; h: number; vistas: Partial<Record<NombreVista, Marco>> };

/** Límites de una vista en milímetros. */
export function cajaVista(m: Modelo, nombre: NombreVista): readonly [number, number, number, number] {
  const [lo, hi] = limites(m);
  const { r, up } = CAMARAS[nombre];
  const [a, b, c, d] = [dot(lo, r), dot(hi, r), dot(lo, up), dot(hi, up)];
  return [Math.min(a, b), Math.min(c, d), Math.max(a, b), Math.max(c, d)];
}
const COLUMNA: Record<NombreVista, number> = { perfilDerecho: 0, alzado: 1, planta: 1, inferior: 1, perfil: 2, posterior: 3 };
const FILA: Record<NombreVista, number> = { inferior: 0, alzado: 1, perfil: 1, perfilDerecho: 1, posterior: 1, planta: 2 };

/** Reparte las vistas en un marco de `w` × `h`. `escala` = píxeles por milímetro como máximo. */
export function montar(m: Modelo, nombres: readonly NombreVista[], w: number, h: number, o: { margen?: number | readonly [number, number]; hueco?: number; escala?: number; /** Hueco de más por debajo. */ bajo?: number } = {}): Montaje {
  const [mx, my] = typeof o.margen === "object" ? o.margen : [o.margen ?? 30, o.margen ?? 30];
  const hueco = o.hueco ?? 40;
  const util = h - (o.bajo ?? 0);
  const cajas = nombres.map((n) => ({ n, c: cajaVista(m, n) }));
  const anchos = [0, 0, 0, 0];
  const altos = [0, 0, 0];
  for (const { n, c } of cajas) {
    anchos[COLUMNA[n]] = Math.max(anchos[COLUMNA[n]]!, c[2] - c[0]);
    altos[FILA[n]] = Math.max(altos[FILA[n]]!, c[3] - c[1]);
  }
  const suma = (l: number[]) => l.reduce((s, v) => s + v, 0);
  const huecos = (l: number[]) => (l.filter((v) => v > 0).length - 1) * hueco;
  const k = Math.min((w - 2 * mx - huecos(anchos)) / suma(anchos), (util - 2 * my - huecos(altos)) / suma(altos), o.escala ?? 1e9);
  const [ancho, alto] = [suma(anchos) * k + huecos(anchos), suma(altos) * k + huecos(altos)];
  const antes = (l: number[], q: number) => l.slice(0, q).reduce((s, v) => s + (v > 0 ? v * k + hueco : 0), 0);
  const vistas: Montaje["vistas"] = {};
  for (const { n, c } of cajas) {
    const x = (w - ancho) / 2 + antes(anchos, COLUMNA[n]);
    const y = (util - alto) / 2 + antes(altos, FILA[n]);
    vistas[n] = { k, u0: c[0], v0: c[1], u1: c[2], v1: c[3], X: (u) => r2(x + (u - c[0]) * k), Y: (v) => r2(y + (c[3] - v) * k) };
  }
  return { k, w, h, vistas };
}

/** Traza del plano de corte en otra vista: puntos en milímetros de esa vista y hacia dónde se mira. `null` si ahí no se ve de canto. */
export function trazaDe(m: Modelo, corte: Corte, en: NombreVista, vuelo: number): { pts: V2[]; dir: V2 } | null {
  const [c, t] = [CAMARAS[corte.vista], CAMARAS[en]];
  if (en === corte.vista || Math.abs(dot(c.f, t.f)) > 0.5) return null;
  const dir: V2 = [dot(c.f, t.r) + 0, dot(c.f, t.up) + 0];
  if (corte.traza) return { pts: [...corte.traza], dir };
  const porU = Math.abs(dot(c.r, t.f)) < 0.5;
  const [largo, q] = [porU ? c.r : c.up, cajaVista(m, corte.vista)];
  const [a, b] = porU ? [q[0], q[2]] : [q[1], q[3]];
  const eje: V3 = [Math.abs(c.f[0]), Math.abs(c.f[1]), Math.abs(c.f[2])];
  const pts: V2[] = [];
  for (const z of corte.zonas) {
    const lim = porU ? z.u : z.v;
    for (const s of [Math.max(a - vuelo, lim?.[0] ?? -1e9), Math.min(b + vuelo, lim?.[1] ?? 1e9)]) {
      const p: V3 = [largo[0] * s + eje[0] * z.en, largo[1] * s + eje[1] * z.en, largo[2] * s + eje[2] * z.en];
      const x: V2 = [dot(p, t.r) + 0, dot(p, t.up) + 0];
      const u = pts[pts.length - 1];
      if (!u || Math.hypot(u[0] - x[0], u[1] - x[1]) > 1e-6) pts.push(x);
    }
  }
  return { pts, dir };
}
