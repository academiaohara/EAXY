/**
 * Diédrico como datos (sin React). El papel está en milímetros: u a la derecha y v hacia arriba, con la línea de tierra en
 * v = 0. Un punto del espacio es [x, alejamiento, cota]: su alzado es (x, cota) y su planta (x, −alejamiento).
 */
export type V = readonly [number, number];
export type V3 = readonly [number, number, number];
export type Estilo = "dato" | "fino" | "oculta" | "ref" | "aux" | "res" | "eje" | "traza";
type Base = { p?: number; q?: number };
export type El = Base &
  (
    | { k: "l"; a: V; b: V; e: Estilo }
    | { k: "g"; pts: readonly V[]; e: Estilo; cerrado?: boolean; relleno?: string }
    | { k: "p"; a: V; n: string; dx: number; dy: number; color?: string }
    | { k: "t"; a: V; t: string; dx: number; dy: number; color?: string; size: number; anchor: "start" | "middle" | "end" }
    | { k: "ang"; v: V; a: V; b: V; t: string; r: number }
    | { k: "rec"; v: V; a: V; b: V }
    | { k: "lt"; a: V; b: V; n?: readonly [string, string] }
  );

export const suma = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
export const resta = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
export const por = (a: V, k: number): V => [a[0] * k, a[1] * k];
export const escalar = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
export const largo = (a: V) => Math.hypot(a[0], a[1]);
export const dist = (a: V, b: V) => largo(resta(a, b));
export const unit = (a: V): V => por(a, 1 / (largo(a) || 1));
export const perp = (a: V): V => [-a[1], a[0]];
export const dist3 = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const grados = (r: number) => (r * 180) / Math.PI;
/** Ángulo en `v` entre los puntos `a` y `b`, en grados (en el espacio). */
export function angulo3(v: V3, a: V3, b: V3) {
  const x = [a[0] - v[0], a[1] - v[1], a[2] - v[2]], y = [b[0] - v[0], b[1] - v[1], b[2] - v[2]];
  return grados(Math.acos((x[0]! * y[0]! + x[1]! * y[1]! + x[2]! * y[2]!) / (Math.hypot(...x) * Math.hypot(...y))));
}
/** Pie de la perpendicular desde `p` a la recta ab (en el papel). */
export const pie = (p: V, a: V, b: V): V => {
  const d = unit(resta(b, a));
  return suma(a, por(d, escalar(resta(p, a), d)));
};
export const alz = (p: V3): V => [p[0], p[2]];
export const pla = (p: V3): V => [p[0], -p[1]];

/** Giro de `p` alrededor de un eje vertical que pasa por `eje`, hasta quedar frontal; `lado` 1 a la derecha, −1 a la izquierda. */
export function girar(p: V3, eje: V3, lado: 1 | -1): V3 {
  return [eje[0] + lado * Math.hypot(p[0] - eje[0], p[1] - eje[1]), eje[1], p[2]];
}
/** Abatimiento sobre el plano horizontal que pasa por la charnela ab (una horizontal): devuelve el punto en la planta. */
export function abatir(p: V3, a: V3, b: V3, lado: 1 | -1 = 1): V {
  const o = pie(pla(p), pla(a), pla(b));
  const r = Math.hypot(dist(pla(p), o), p[2] - a[2]);
  return suma(o, por(unit(resta(pla(p), o)), lado * r));
}
/** Cambio de plano: nueva vista sobre la línea que pasa por `o` con dirección `linea`; `lejos` apunta hacia donde crece la cota. */
export function nueva(p: V3, o: V, linea: V, lejos: V): V {
  const n = unit(linea);
  return suma(suma(o, por(n, escalar(resta(pla(p), o), n))), por(unit(lejos), p[2]));
}
/** Trazas de la recta ab: h (donde corta al plano horizontal) y v (donde corta al vertical). `null` si es paralela. */
export function trazasRecta(a: V3, b: V3): { h: V3 | null; v: V3 | null } {
  const en = (i: 1 | 2): V3 | null => {
    if (a[i] === b[i]) return null;
    const t = a[i] / (a[i] - b[i]);
    return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])];
  };
  return { h: en(2), v: en(1) };
}

// ── elementos ──
export const linea = (a: V, b: V, e: Estilo = "dato"): El => ({ k: "l", a, b, e });
export const ref = (a: V, b: V): El => linea(a, b, "ref");
export const poli = (pts: readonly V[], e: Estilo = "dato", o: { cerrado?: boolean; relleno?: string } = {}): El => ({ k: "g", pts, e, ...o });
/** Circunferencia o arco (grados, sentido contrario al reloj). */
export function circ(c: V, r: number, e: Estilo = "aux", a0 = 0, a1 = 360): El {
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 5));
  return poli(Array.from({ length: n + 1 }, (_, k) => {
    const t = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)] as V;
  }), e);
}
export const elipse = (c: V, a: number, b: number, e: Estilo = "dato", a0 = 0, a1 = 360): El => {
  const n = 72;
  return poli(Array.from({ length: n + 1 }, (_, k) => {
    const t = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180;
    return [c[0] + a * Math.cos(t), c[1] + b * Math.sin(t)] as V;
  }), e);
};
export const punto = (a: V, n = "", dx = 7, dy = -7, color?: string): El => ({ k: "p", a, n, dx, dy, color });
export const texto = (a: V, t: string, o: { dx?: number; dy?: number; color?: string; size?: number; anchor?: "start" | "middle" | "end" } = {}): El =>
  ({ k: "t", a, t, dx: o.dx ?? 0, dy: o.dy ?? 0, color: o.color, size: o.size ?? 16, anchor: o.anchor ?? "middle" });
export const angulo = (v: V, a: V, b: V, t: string, r = 26): El => ({ k: "ang", v, a, b, t, r });
export const recto = (v: V, a: V, b: V): El => ({ k: "rec", v, a, b });
/** Línea de tierra (v = 0), con sus dos trazos cortos. */
export const tierra = (u0: number, u1: number): El => ({ k: "lt", a: [u0, 0], b: [u1, 0] });
/** Línea de un cambio de plano, con los nombres de los dos planos a cada lado. */
export const cambio = (a: V, b: V, n: readonly [string, string]): El => ({ k: "lt", a, b, n });
/** Las dos proyecciones de un punto con sus nombres (A′ en planta, A″ en alzado) y la línea de referencia. */
export const proy = (p: V3, n: string, dx = 7): El[] => [
  ref(pla(p), alz(p)),
  punto(alz(p), `${n}''`, dx, -7),
  punto(pla(p), `${n}'`, dx, 15),
];
/** Un segmento del espacio dibujado en alzado y en planta. */
export const segmento = (a: V3, b: V3, e: Estilo = "dato"): El[] => [linea(alz(a), alz(b), e), linea(pla(a), pla(b), e)];
/** Traza de un plano: la recta completa entre dos de sus puntos, en el alzado (vertical, α″) o en la planta (horizontal, α′). */
export const traza = (a: V, b: V, nombre: string): El[] => [linea(a, b, "traza"), texto(b, nombre, { dx: 12, dy: 4, color: "#7c3aed" })];
/** Los elementos de `els` aparecen a partir del paso `p` (y, con `q`, desaparecen después de `q`). */
export const desde = (p: number, els: readonly (El | readonly El[])[], q?: number): El[] => els.flat().map((e) => ({ ...e, p, q }));
