/**
 * 1.º Bachillerato · 05 Geometría, lecciones 1 a 7 (n1b-54 a n1b-60):
 * vectores y rectas en el plano. Correcciones sin React.
 */

import { es } from "./algebra";

export { es };
export type Check = { ok: boolean; message: string };
export type V = [number, number];

export const pt = ([x, y]: V) => `(${es(x)}, ${es(y)})`;
export const add = (p: V, q: V): V => [p[0] + q[0], p[1] + q[1]];
export const sub = (p: V, q: V): V => [p[0] - q[0], p[1] - q[1]];
export const dot = (p: V, q: V) => p[0] * q[0] + p[1] * q[1];
export const len = (p: V) => Math.hypot(p[0], p[1]);
const same = (p: V, q: V) => p[0] === q[0] && p[1] === q[1];

/** n1b-54 · Paralelogramo ABCD con A(−3, −2), B(2, −1), C(3, 3): D = A + C − B = (−2, 2). */
export const PAR54 = { A: [-3, -2] as V, B: [2, -1] as V, C: [3, 3] as V };
export function checkParalelogramo(D: V): Check {
  const ab = sub(PAR54.B, PAR54.A);
  const dc = sub(PAR54.C, D);
  if (same(ab, dc)) return { ok: true, message: `Conseguido: AB = DC = ${pt(ab)}. D = A + C − B = (−2, 2).` };
  return { ok: false, message: `AB = ${pt(ab)}, pero DC = ${pt(dc)}. En un paralelogramo, los lados opuestos son vectores iguales.` };
}

/** n1b-55 · w = (4, 1) = a·u + b·v con u = (1, 2), v = (3, −1): a = 1, b = 1. */
export const U55: V = [1, 2];
export const V55: V = [3, -1];
export const W55: V = [4, 1];
export function checkCombinacion(a: number, b: number): Check {
  const w: V = [a * U55[0] + b * V55[0], a * U55[1] + b * V55[1]];
  if (same(w, W55)) return { ok: true, message: "Conseguido: (4, 1) = 1 · (1, 2) + 1 · (3, −1). Las coordenadas de w en la base {u, v} son (1, 1)." };
  return { ok: false, message: `${es(a)}u + ${es(b)}v = ${pt(w)}, no (4, 1).` };
}

/** n1b-56 · u = (2, 1) y u · v = 10: v en la recta 2x + y = 10. */
export const U56: V = [2, 1];
export function checkProductoEscalar(v: V): Check {
  const p = dot(U56, v);
  if (p === 10) return { ok: true, message: `Conseguido: (2, 1) · ${pt(v)} = 10. Todos los v con u · v = 10 están en una recta perpendicular a u.` };
  return { ok: false, message: `u · v = 2 · ${es(v[0])} + 1 · ${es(v[1])} = ${es(p)}, no 10.` };
}

/** n1b-57 · Base ortogonal con u = (2, 1): v ⟂ u y |v| = |u|: (1, −2) o (−1, 2). */
export const U57: V = [2, 1];
export function checkOrtogonal(v: V): Check {
  const d = dot(U57, v);
  if (d !== 0) return { ok: false, message: `u · v = ${es(d)}: no son perpendiculares.` };
  if (len(v) !== len(U57)) return { ok: false, message: `Son perpendiculares, pero |v| = ${es(len(v), 2)} y |u| = √5.` };
  return { ok: true, message: "Conseguido: u · v = 0 y |u| = |v| = √5. Dividiendo los dos entre √5 se obtiene una base ortonormal." };
}

/** n1b-58 · Dos puntos distintos de 3x − 2y = 1. */
export const onLine58 = ([x, y]: V) => 3 * x - 2 * y === 1;
export function checkDosPuntos(p: V, q: V): Check {
  const bad = [p, q].find((r) => !onLine58(r));
  if (bad) return { ok: false, message: `${pt(bad)} no está en la recta: 3 · ${es(bad[0])} − 2 · ${es(bad[1])} = ${es(3 * bad[0] - 2 * bad[1])}, no 1.` };
  if (same(p, q)) return { ok: false, message: "Los dos puntos coinciden: hacen falta dos puntos distintos para fijar la recta." };
  return { ok: true, message: `Conseguido: ${pt(p)} y ${pt(q)} cumplen 3x − 2y = 1. Su vector, ${pt(sub(q, p))}, es un vector director: proporcional a (2, 3).` };
}

/** n1b-59 · Corte de x + y = 4 y 2x − y = −1: (1, 3). */
export function checkCorte(p: V): Check {
  const r = p[0] + p[1] === 4;
  const s = 2 * p[0] - p[1] === -1;
  if (r && s) return { ok: true, message: "Conseguido: (1, 3) cumple las dos ecuaciones. Las rectas son secantes: sus coeficientes no son proporcionales." };
  if (r) return { ok: false, message: `${pt(p)} está en x + y = 4, pero no en 2x − y = −1.` };
  if (s) return { ok: false, message: `${pt(p)} está en 2x − y = −1, pero no en x + y = 4.` };
  return { ok: false, message: `${pt(p)} no está en ninguna de las dos rectas.` };
}

/** n1b-60 · P(3, 2) y la recta x + y = 1 (puntos (t, 1 − t)): el más cercano es H(1, 0); d = 2√2. */
export const P60: V = [3, 2];
export function checkPie(t: number): Check {
  const H: V = [t, 1 - t];
  const PH = sub(P60, H);
  if (t === 1) return { ok: true, message: "Conseguido: H = (1, 0) y PH = (2, 2) es perpendicular a la recta. d = |3 + 2 − 1| / √2 = 4/√2 = 2√2 ≈ 2,83." };
  return { ok: false, message: `Desde ${pt(H)}, la distancia a P es ${es(len(PH), 2)}. El punto más cercano es el pie de la perpendicular.` };
}

/* ── Lecciones 8 a 13 (n1b-61 a n1b-66): lugares geométricos y cónicas ── */

/** n1b-61 · Mediatriz de A(−3, 1) y B(1, −3): la recta y = x. */
export const A61: V = [-3, 1];
export const B61: V = [1, -3];
const d2 = (p: V, q: V) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
export function checkMediatriz(p: V, q: V): Check {
  const bad = [p, q].find((r) => d2(r, A61) !== d2(r, B61));
  if (bad) return { ok: false, message: `${pt(bad)} está a √${d2(bad, A61)} de A y a √${d2(bad, B61)} de B: no equidista.` };
  if (same(p, q)) return { ok: false, message: "Los dos puntos coinciden: busca otro que también equidiste." };
  return { ok: true, message: "Conseguido: los dos equidistan de A y de B. Todos esos puntos forman la mediatriz, y = x: perpendicular a AB por su punto medio." };
}

/** n1b-62 · x² + y² − 4x + 2y − 4 = 0: centro (2, −1) y radio 3. */
export function checkCircunferencia(c: V, r: number): Check {
  if (same(c, [2, -1]) && r === 3) return { ok: true, message: "Conseguido: (x − 2)² + (y + 1)² = 9. Centro (2, −1) y radio √(4 + 1 + 4) = 3." };
  if (!same(c, [2, -1])) return { ok: false, message: `Con centro ${pt(c)} la ecuación tendría −${es(2 * c[0])}x y ${es(-2 * c[1])}y. Mira los coeficientes de x y de y: −4 = −2a y 2 = −2b.` };
  return { ok: false, message: `El centro está bien. Con radio ${es(r)}, el término independiente sería ${es(c[0] ** 2 + c[1] ** 2 - r * r)}, no −4.` };
}

/** n1b-63 · Focos de x²/25 + y²/9 = 1: c = √(25 − 9) = 4. */
export function checkFocosElipse(f1: V, f2: V): Check {
  const ok = (p: V) => p[1] === 0 && Math.abs(p[0]) === 4;
  if (ok(f1) && ok(f2) && f1[0] !== f2[0]) return { ok: true, message: "Conseguido: c² = a² − b² = 25 − 9 = 16, c = 4. La suma de distancias a los focos es 2a = 10 en todos los puntos." };
  if (f1[1] !== 0 || f2[1] !== 0) return { ok: false, message: "Los focos están en el eje mayor, que aquí es el eje X." };
  return { ok: false, message: "En la elipse, c² = a² − b²: los focos quedan dentro, más cerca del centro que los vértices." };
}

/** n1b-64 · x²/9 − y²/16 = 1: asíntotas y = ±(4/3)x. P tiene que estar en una de ellas. */
export function checkAsintota(p: V): Check {
  if (p[0] !== 0 && Math.abs(p[1] / p[0]) === 4 / 3) return { ok: true, message: "Conseguido: las asíntotas son y = ±(b/a)x = ±(4/3)x. La hipérbola se acerca a ellas sin llegar a tocarlas." };
  return { ok: false, message: `La recta OP tiene pendiente ${p[0] === 0 ? "infinita" : es(p[1] / p[0], 2)}. Las asíntotas tienen pendiente ±b/a.` };
}

/** n1b-65 · y² = 8x: 2p = 8 (forma y² = 4fx con f = 2): foco (2, 0) y directriz x = −2. */
export function checkParabola(f: V, d: number): Check {
  if (same(f, [2, 0]) && d === -2) return { ok: true, message: "Conseguido: y² = 4 · 2 · x, así que el foco es (2, 0) y la directriz x = −2. Cada punto equidista de los dos." };
  if (!same(f, [2, 0])) return { ok: false, message: `Con foco ${pt(f)} no sale y² = 8x: el foco está en el eje, a distancia p/2 del vértice.` };
  return { ok: false, message: "El foco está bien. La directriz está a la misma distancia del vértice, al otro lado." };
}

/** n1b-66 · (x + 1)²/9 + (y − 1)²/4 = 1: centro (−1, 1). */
export function checkCentro(c: V): Check {
  if (same(c, [-1, 1])) return { ok: true, message: "Conseguido: (x − h)² con h = −1 y (y − k)² con k = 1: centro (−1, 1). La elipse es la de x²/9 + y²/4 = 1 trasladada." };
  return { ok: false, message: `Con centro ${pt(c)} la ecuación tendría (x ${c[0] <= 0 ? "+" : "−"} ${es(Math.abs(c[0]))})² y (y ${c[1] <= 0 ? "+" : "−"} ${es(Math.abs(c[1]))})². Fíjate en los signos.` };
}
