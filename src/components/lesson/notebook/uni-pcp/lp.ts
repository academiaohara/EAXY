/**
 * Planificación y Control de la Producción; Tema 1 Modelos lineales: cálculos puros de los dibujos y de los retos.
 * Región factible de un modelo de dos variables (recorte del rectángulo del dibujo por cada semiplano), vértices,
 * óptimo y frontera de Pareto.
 */

export type Pt = { x: number; y: number };

/** Restricción a·x + b·y (≤ | ≥ | =) c. */
export type Constraint = { a: number; b: number; sense: "<=" | ">="; c: number };

const EPS = 1e-9;

/** Valor de a·x + b·y − c: negativo o cero si (≤) se cumple. */
const slack = (k: Constraint, p: Pt) => (k.sense === "<=" ? k.a * p.x + k.b * p.y - k.c : k.c - (k.a * p.x + k.b * p.y));

/** Recorta un polígono convexo por el semiplano de una restricción (Sutherland–Hodgman). */
export function clip(poly: Pt[], k: Constraint): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i += 1) {
    const p = poly[i]!;
    const q = poly[(i + 1) % poly.length]!;
    const sp = slack(k, p);
    const sq = slack(k, q);
    if (sp <= EPS) out.push(p);
    if ((sp < -EPS && sq > EPS) || (sp > EPS && sq < -EPS)) {
      const t = sp / (sp - sq);
      out.push({ x: p.x + t * (q.x - p.x), y: p.y + t * (q.y - p.y) });
    }
  }
  return dedupe(out);
}

function dedupe(poly: Pt[]): Pt[] {
  return poly.filter((p, i) => {
    const q = poly[(i + 1) % poly.length]!;
    return poly.length === 1 || Math.hypot(p.x - q.x, p.y - q.y) > 1e-7;
  });
}

/** Región factible dentro del rectángulo [0, xmax] × [0, ymax] (incluye x, y ≥ 0). */
export function feasible(constraints: Constraint[], xmax: number, ymax: number): Pt[] {
  let poly: Pt[] = [
    { x: 0, y: 0 },
    { x: xmax, y: 0 },
    { x: xmax, y: ymax },
    { x: 0, y: ymax },
  ];
  for (const k of constraints) poly = clip(poly, k);
  return poly;
}

export const isFeasible = (constraints: Constraint[], p: Pt) =>
  p.x >= -EPS && p.y >= -EPS && constraints.every((k) => slack(k, p) <= 1e-7);

/** Corte de dos rectas a1·x + b1·y = c1 y a2·x + b2·y = c2 (null si son paralelas). */
export function intersect(k1: Constraint, k2: Constraint): Pt | null {
  const det = k1.a * k2.b - k2.a * k1.b;
  if (Math.abs(det) < EPS) return null;
  return { x: (k1.c * k2.b - k2.c * k1.b) / det, y: (k1.a * k2.c - k2.a * k1.c) / det };
}

/** Objetivo c1·x + c2·y. */
export type Objective = { cx: number; cy: number; sense: "max" | "min" };

export const value = (o: Objective, p: Pt) => o.cx * p.x + o.cy * p.y;

/** Vértice óptimo de un polígono (el primero, si hay empate). */
export function optimum(o: Objective, poly: Pt[]): { point: Pt; z: number } {
  let best = poly[0]!;
  for (const p of poly) {
    const better = o.sense === "max" ? value(o, p) > value(o, best) + EPS : value(o, p) < value(o, best) - EPS;
    if (better) best = p;
  }
  return { point: best, z: value(o, best) };
}

/** Vértices con el mismo valor óptimo (dos si hay infinitas soluciones en una arista). */
export function optimalVertices(o: Objective, poly: Pt[]): Pt[] {
  const { z } = optimum(o, poly);
  return poly.filter((p) => Math.abs(value(o, p) - z) < 1e-7);
}

/* ── Modelo de la lección 2 (y su reto) ─────────────────────────────────────── */

/** Dos productos A (x) y B (y): montaje x + y ≤ 8, máquina 2x + y ≤ 12, mercado de B y ≤ 6. max z = 3x + 2y. */
export const L2_CONSTRAINTS: Constraint[] = [
  { a: 1, b: 1, sense: "<=", c: 8 },
  { a: 2, b: 1, sense: "<=", c: 12 },
  { a: 0, b: 1, sense: "<=", c: 6 },
];
export const L2_OBJECTIVE: Objective = { cx: 3, cy: 2, sense: "max" };
export const L2_BOX = { xmax: 9, ymax: 9 };

/** Objetivo del reto de la lección 2 (otro que el de la explicación): max z = x + 2y, óptimo en (2; 6). */
export const L2_CHALLENGE: Objective = { cx: 1, cy: 2, sense: "max" };

/** Reto de la lección 2: el punto que el alumno arrastra está en el vértice óptimo de `L2_CHALLENGE`. */
export function checkL2(p: Pt): { ok: boolean; message: string } {
  if (!isFeasible(L2_CONSTRAINTS, p)) return { ok: false, message: "Ese punto se sale de la región factible: incumple alguna restricción." };
  const poly = feasible(L2_CONSTRAINTS, L2_BOX.xmax, L2_BOX.ymax);
  const { point, z } = optimum(L2_CHALLENGE, poly);
  if (Math.abs(p.x - point.x) < 1e-7 && Math.abs(p.y - point.y) < 1e-7)
    return { ok: true, message: `Es el vértice óptimo: la recta de nivel z = ${z} toca la región solo ahí.` };
  const here = value(L2_CHALLENGE, p);
  return {
    ok: false,
    message: `Es factible, pero da z = ${here}. Desplaza la recta de nivel en el sentido de la flecha hasta el último punto de la región.`,
  };
}

/* ── Pareto (lección 6 y su reto) ───────────────────────────────────────────── */

export type Criterion = "max" | "min";

/** a domina a b: igual o mejor en los dos criterios y estrictamente mejor en alguno. */
export function dominates(a: Pt, b: Pt, f1: Criterion, f2: Criterion): boolean {
  const ge = (u: number, v: number, c: Criterion) => (c === "max" ? u >= v : u <= v);
  const gt = (u: number, v: number, c: Criterion) => (c === "max" ? u > v : u < v);
  return ge(a.x, b.x, f1) && ge(a.y, b.y, f2) && (gt(a.x, b.x, f1) || gt(a.y, b.y, f2));
}

/** a es estrictamente mejor que b en los dos criterios. */
export function strictlyBetter(a: Pt, b: Pt, f1: Criterion, f2: Criterion): boolean {
  const gt = (u: number, v: number, c: Criterion) => (c === "max" ? u > v : u < v);
  return gt(a.x, b.x, f1) && gt(a.y, b.y, f2);
}

/** Índices de los puntos Pareto-óptimos (ninguno los domina). */
export const paretoSet = (pts: Pt[], f1: Criterion, f2: Criterion) =>
  pts.map((p, i) => (pts.some((q, j) => j !== i && dominates(q, p, f1, f2)) ? -1 : i)).filter((i) => i >= 0);

/** Índices de los débilmente Pareto-óptimos (ninguno es mejor en los dos a la vez). */
export const weakParetoSet = (pts: Pt[], f1: Criterion, f2: Criterion) =>
  pts.map((p, i) => (pts.some((q, j) => j !== i && strictlyBetter(q, p, f1, f2)) ? -1 : i)).filter((i) => i >= 0);

/** Alternativas de la explicación: f1 se maximiza y f2 se minimiza. */
export const L6_POINTS: Pt[] = [
  { x: 1, y: 1 },
  { x: 2, y: 3 },
  { x: 3, y: 2 },
  { x: 4, y: 4 },
  { x: 5, y: 3 },
  { x: 6, y: 6 },
  { x: 4, y: 5 },
  { x: 2, y: 5 },
  { x: 6, y: 5 },
];

/** Alternativas del reto (otras que las de la explicación): f1 se maximiza y f2 se minimiza. */
export const L6_CHALLENGE: Pt[] = [
  { x: 1, y: 2 },
  { x: 2, y: 4 },
  { x: 3, y: 1 },
  { x: 3, y: 3 },
  { x: 4, y: 5 },
  { x: 5, y: 2 },
  { x: 5, y: 4 },
  { x: 6, y: 6 },
  { x: 6, y: 3 },
  { x: 2, y: 1 },
];

export function checkL6(marked: number[]): { ok: boolean; message: string } {
  const L6_POINTS = L6_CHALLENGE;
  const want = paretoSet(L6_POINTS, "max", "min");
  const extra = marked.filter((i) => !want.includes(i));
  const missing = want.filter((i) => !marked.includes(i));
  if (extra.length === 0 && missing.length === 0)
    return { ok: true, message: "Esa es la frontera de Pareto: ninguno de los marcados está dominado y todos los demás sí." };
  if (extra.length > 0) {
    const i = extra[0]!;
    const by = L6_POINTS.findIndex((q, j) => j !== i && dominates(q, L6_POINTS[i]!, "max", "min"));
    const weak = weakParetoSet(L6_POINTS, "max", "min").includes(i);
    return {
      ok: false,
      message: weak
        ? `P${i + 1} solo es débilmente Pareto-óptimo: P${by + 1} es igual en un criterio y mejor en el otro.`
        : `P${i + 1} está dominado por P${by + 1}: tiene más f₁ y menos f₂ a la vez (o igual en uno y mejor en el otro).`,
    };
  }
  return { ok: false, message: `Falta algún punto: P${missing[0]! + 1} no lo domina ninguno.` };
}

/**
 * Lección 9 (funciones por tramos): coste de comprar x unidades con descuento por volumen, aproximado por tres tramos
 * rectos entre c = 80; 100; 120; 140. En el tramo i el coste es a_i·x + b_i.
 */
/** Entero con espacio de miles: 35 500. */
export const miles = (v: number) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
export const TRAMOS = { c: [80, 100, 120, 140], f: [32000, 35000, 36000, 36500], target: 110, step: 10, max: 140 } as const;
export const TRAMO_LINES = TRAMOS.c.slice(0, -1).map((c, i) => {
  const a = (TRAMOS.f[i + 1]! - TRAMOS.f[i]!) / (TRAMOS.c[i + 1]! - c);
  return { a, b: TRAMOS.f[i]! - a * c };
});
/** Coste que da el modelo con las binarias δ y las cantidades x de cada tramo: Σ(a_i·x_i + b_i·δ_i). */
export const tramoCost = (delta: readonly boolean[], x: readonly number[]) =>
  TRAMO_LINES.reduce((s, l, i) => s + l.a * x[i]! + (delta[i] ? l.b : 0), 0);
export function checkTramos(delta: readonly boolean[], x: readonly number[]): { ok: boolean; message: string } {
  const on = delta.filter(Boolean).length;
  if (on !== 1) return { ok: false, message: on === 0 ? "Ninguna δ vale 1: falta elegir el tramo de x." : "Hay más de una δ a 1, y Σδᵢ = 1 solo deja una." };
  for (let i = 0; i < delta.length; i++) {
    const lo = TRAMOS.c[i]!;
    const hi = TRAMOS.c[i + 1]!;
    if (!delta[i] && x[i] !== 0) return { ok: false, message: `Con δ${"₁₂₃"[i]} = 0, x${"₁₂₃"[i]} tiene que ser 0: su tramo está apagado.` };
    if (delta[i] && (x[i]! < lo || x[i]! > hi)) return { ok: false, message: `Con δ${"₁₂₃"[i]} = 1, x${"₁₂₃"[i]} tiene que estar entre ${lo} y ${hi}.` };
  }
  const total = x.reduce((a, b) => a + b, 0);
  if (total !== TRAMOS.target) return { ok: false, message: `Las restricciones se cumplen, pero x = Σxᵢ = ${total}, no ${TRAMOS.target}.` };
  const k = delta.indexOf(true);
  return { ok: true, message: `x = ${TRAMOS.target} cae en el tramo ${k + 1}; solo se enciende δ${"₁₂₃"[k]} y el coste es ${miles(tramoCost(delta, x))} €.` };
}
