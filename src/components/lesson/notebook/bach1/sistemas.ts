/**
 * 1.º Bachillerato · 02 Álgebra, lecciones 12 a 15 (n1b-27 a n1b-30):
 * sistemas. Las gemelas de CCSS I · 03 abren las mismas libretas.
 * Correcciones sin React.
 */

import { es } from "./algebra";

export type Check = { ok: boolean; message: string };
export type Row = number[];

/** n1b-27 · Sistema de solución (1, 2, 3), en forma de matriz ampliada. */
export const SYS27: Row[] = [
  [1, 1, 1, 6],
  [2, 3, 1, 11],
  [1, 2, 3, 14],
];
const add = (r: Row, s: Row, k: number) => r.map((v, i) => v + k * s[i]!);

/** Filas tras F2 ← F2 + c21·F1 y F3 ← F3 + c31·F1 + c32·F2 (la F2 ya transformada). */
export function gaussRows(c21: number, c31: number, c32: number): Row[] {
  const [f1, f2, f3] = SYS27 as [Row, Row, Row];
  const g2 = add(f2, f1, c21);
  const g3 = add(add(f3, f1, c31), g2, c32);
  return [f1, g2, g3];
}

export function checkGauss(c21: number, c31: number, c32: number): Check {
  const [, g2, g3] = gaussRows(c21, c31, c32) as [Row, Row, Row];
  if (g2[0] !== 0) return { ok: false, message: `La fila 2 empieza por ${es(g2[0]!)}: hay que anular su x con la fila 1.` };
  if (g3[0] !== 0) return { ok: false, message: `La fila 3 empieza por ${es(g3[0]!)}: hay que anular su x con la fila 1.` };
  if (g3[1] !== 0) return { ok: false, message: `En la fila 3 queda ${es(g3[1]!)}y: anúlala con la fila 2, que ya no tiene x.` };
  return { ok: true, message: `Conseguido: queda ${es(g3[2]!)}z = ${es(g3[3]!)}, así que z = 3; después y − z = −1 da y = 2 y la primera fila, x = 1.` };
}

/** n1b-28 · Última fila escalonada (m − 2)z = n − 1: compatible indeterminado con m = 2 y n = 1. */
export function clasifica(m: number, n: number) {
  if (m - 2 !== 0) return "SCD" as const;
  return n - 1 === 0 ? ("SCI" as const) : ("SI" as const);
}
export function checkIndeterminado(m: number, n: number): Check {
  const c = clasifica(m, n);
  if (c === "SCI") return { ok: true, message: "Conseguido: la última fila queda 0z = 0, que se cumple siempre. z es libre: infinitas soluciones, con un parámetro." };
  if (c === "SI") return { ok: false, message: `Queda 0z = ${es(n - 1)}, que no se cumple nunca: el sistema es incompatible.` };
  return { ok: false, message: `Queda ${es(m - 2)}z = ${es(n - 1)}: se despeja z y hay una única solución (compatible determinado).` };
}

/** n1b-29 · Precios (en medios euros) de cuaderno, bolígrafo y carpeta: 2 €, 1 € y 4 €. */
export const ITEMS = ["cuaderno", "bolígrafo", "carpeta"] as const;
export const TICKETS: { qty: [number, number, number]; total: number }[] = [
  { qty: [1, 1, 1], total: 7 },
  { qty: [2, 3, 0], total: 7 },
  { qty: [1, 0, 2], total: 10 },
];
export const ticketTotal = (qty: number[], halves: number[]) => qty.reduce((acc, q, i) => acc + q * halves[i]!, 0) / 2;
export function checkPrecios(halves: number[]): Check {
  const bad = TICKETS.findIndex((t) => ticketTotal(t.qty, halves) !== t.total);
  if (bad < 0) return { ok: true, message: "Conseguido: cuaderno 2 €, bolígrafo 1 € y carpeta 4 €. Es la única solución del sistema x + y + z = 7, 2x + 3y = 7, x + 2z = 10." };
  return { ok: false, message: `El ticket ${bad + 1} sale ${es(ticketTotal(TICKETS[bad]!.qty, halves))} € y tiene que salir ${es(TICKETS[bad]!.total)} €.` };
}

/** n1b-30 · Región x + y ≤ 4, x − y ≥ 1, y ≥ 0. Cada recta a·x + b·y = c; `side` true = se toma el lado a·x + b·y ≤ c. */
export const HALF_PLANES = [
  { a: 1, b: 1, c: 4, text: "x + y ≤ 4", le: true },
  { a: 1, b: -1, c: 1, text: "x − y ≥ 1", le: false },
  { a: 0, b: 1, c: 0, text: "y ≥ 0", le: false },
] as const;
export function checkRegion(sides: boolean[]): Check {
  const bad = HALF_PLANES.findIndex((h, i) => sides[i] !== h.le);
  if (bad < 0) return { ok: true, message: "Conseguido: la región es el triángulo de vértices (1, 0), (4, 0) y (2,5; 1,5). Por ejemplo, (2, 0,5) cumple las tres." };
  const h = HALF_PLANES[bad]!;
  return { ok: false, message: `El semiplano de ${h.text} está al otro lado de su recta. Prueba con un punto, por ejemplo el origen.` };
}

/** Recorta un polígono por el semiplano a·x + b·y ≤ c (o ≥ si `le` es falso). */
export function clipPolygon(poly: [number, number][], a: number, b: number, c: number, le: boolean): [number, number][] {
  const val = ([x, y]: [number, number]) => (le ? c - (a * x + b * y) : a * x + b * y - c);
  const out: [number, number][] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length]!;
    const vp = val(p);
    const vq = val(q);
    if (vp >= 0) out.push(p);
    if (vp * vq < 0) {
      const t = vp / (vp - vq);
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
    }
  });
  return out;
}
