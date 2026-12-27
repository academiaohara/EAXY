/** Expresión Gráfica; Tema 1: diédrico sin línea de tierra. Geometría, trazados de las lecciones y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import { alz, desde, linea, pla, poli, proy, punto, ref, segmento, texto, type El, type V, type V3 } from "./diedrico-geo";

export const LEVEL = "Expresión Gráfica; Tema 1";

const AZUL = "#2563eb", VERDE = "#059669", ROJO = "#dc2626", MORADO = "#7c3aed";
const AGUA = "rgba(56,189,248,0.14)", ARENA = "rgba(251,191,36,0.20)";

// ── geometría ──
export type Tri = readonly [V3, V3, V3];
export type Vista = "alzado" | "planta";
export const ver = (p: V3, v: Vista): V => (v === "alzado" ? alz(p) : pla(p));
export const mez = (a: V3, b: V3, t: number): V3 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]), a[2] + t * (b[2] - a[2])];
/** Corte de las rectas ab y cd del papel: `t` es el parámetro en ab y `s` el de cd. */
export function cruce(a: V, b: V, c: V, d: V) {
  const rx = b[0] - a[0], ry = b[1] - a[1], sx = d[0] - c[0], sy = d[1] - c[1];
  const den = rx * sy - ry * sx;
  const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den;
  const s = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
  return { p: [a[0] + t * rx, a[1] + t * ry] as V, t, s };
}
const lados = ([a, b, c]: Tri) => [[a, b], [b, c], [c, a]] as const;
/** Intersección de la recta RS con el triángulo, por el plano auxiliar de canto que contiene a la recta. */
export function atraviesa(R: V3, S: V3, tri: Tri) {
  const cortes = lados(tri).flatMap(([P, Q]) => {
    const c = cruce(alz(R), alz(S), alz(P), alz(Q));
    return c.s >= 0 && c.s <= 1 ? [mez(P, Q, c.s)] : [];
  });
  const [uno, dos] = cortes as [V3, V3];
  const c = cruce(pla(R), pla(S), pla(uno), pla(dos));
  return { uno, dos, I: mez(R, S, c.t), t: c.t, s: c.s };
}
/** Tramos [t0, t1] de la recta RS que el triángulo tapa en una vista. */
export function ocultos(R: V3, S: V3, tI: number, tri: Tri, v: Vista): [number, number][] {
  const d = v === "alzado" ? 1 : 2; // delante = más alejamiento; encima = más cota
  return lados(tri).flatMap(([P, Q]): [number, number][] => {
    const c = cruce(ver(R, v), ver(S, v), ver(P, v), ver(Q, v));
    if (c.s < 0 || c.s > 1 || c.t < 0 || c.t > 1) return [];
    return mez(R, S, c.t)[d] < mez(P, Q, c.s)[d] ? [[Math.min(tI, c.t), Math.max(tI, c.t)]] : [];
  });
}
/** La recta RS en una vista, a trazos en los tramos ocultos. */
export function trozos(R: V3, S: V3, tapados: readonly [number, number][], v: Vista): El[] {
  const cortes = [...new Set([0, 1, ...tapados.flat()])].sort((a, b) => a - b);
  return cortes.slice(1).map((t1, k) => {
    const t0 = cortes[k]!, m = (t0 + t1) / 2;
    const tapado = tapados.some(([a, b]) => m > a && m < b);
    return linea(ver(mez(R, S, t0), v), ver(mez(R, S, t1), v), tapado ? "oculta" : "dato");
  });
}
export const visible = (R: V3, S: V3, tI: number, tri: Tri): El[] =>
  [...trozos(R, S, ocultos(R, S, tI, tri, "alzado"), "alzado"), ...trozos(R, S, ocultos(R, S, tI, tri, "planta"), "planta")];
/** El triángulo (o polígono) en las dos vistas. */
export const cara = (pts: readonly V3[], relleno = AGUA): El[] => [
  poli(pts.map(alz), "dato", { cerrado: true, relleno }),
  poli(pts.map(pla), "dato", { cerrado: true, relleno }),
];
const nombres = (lista: readonly (readonly [V3, string, number?])[]): El[] => lista.flatMap(([p, n, dx]) => proy(p, n, dx ?? 7));
const par = (p: V3, n: string, color = AZUL, dx = 7): El[] => [ref(pla(p), alz(p)), punto(alz(p), `${n}''`, dx, -7, color), punto(pla(p), `${n}'`, dx, 15, color)];
const fmt = (x: number) => String(Math.round(x * 10) / 10).replace(".", ",").replace("-", "−");

// ── 1. Punto, recta y plano sin línea de tierra ──
const A1: V3 = [20, 25, 20], B1: V3 = [65, 40, 50];
export const L1_VISTAS: El[] = [
  ...desde(0, [punto(alz(A1), "A''", 7, -7), punto(pla(A1), "A'", 7, 15), texto([75, 35], "alzado", { color: "#64748b", size: 14 }), texto([75, -35], "planta", { color: "#64748b", size: 14 })]),
  ...desde(1, [ref(pla(A1), alz(A1))]),
  ...desde(2, proy(B1, "B")),
];
export const L1_DIF: El[] = [
  ...desde(0, [...nombres([[A1, "A", -7], [B1, "B"]])]),
  ...desde(1, [linea(alz(A1), [65, 20], "aux"), linea([65, 20], alz(B1), "res"), texto([65, 35], "Δ cota = 30", { dx: 10, anchor: "start", color: VERDE })]),
  ...desde(2, [linea(pla(A1), [65, -25], "aux"), linea([65, -25], pla(B1), "res"), texto([65, -32.5], "Δ alej. = 15", { dx: 10, anchor: "start", color: VERDE })]),
];
export const L1_RECTAS: El[] = [
  ...desde(0, [segmento([0, 10, 45], [30, 35, 45]), ...par([0, 10, 45], "A", "#111827", -7), ...par([30, 35, 45], "B", "#111827"), texto([15, 58], "horizontal", { color: AZUL, size: 14 })]),
  ...desde(1, [segmento([50, 25, 20], [80, 25, 50]), ...par([50, 25, 20], "C", "#111827", -7), ...par([80, 25, 50], "D", "#111827"), texto([65, 58], "frontal", { color: AZUL, size: 14 })]),
  ...desde(2, [segmento([100, 10, 20], [130, 35, 45]), ...par([100, 10, 20], "E", "#111827", -7), ...par([130, 35, 45], "F", "#111827"), texto([115, 58], "oblicua", { color: AZUL, size: 14 })]),
];
export const R1 = { A: [20, 25, 20] as V3, B: [65, 40, 45] as V3, inicial: [45, -15] as V, paso: 5 };
export function checkR1([u, v]: V): Check {
  if (u !== R1.B[0]) return { ok: false, message: "B′ tiene que quedar en la misma línea de referencia que B″: justo debajo." };
  if (v === -R1.B[1]) return { ok: true, message: "Eso es: debajo de B″ y 15 mm más abajo que A′, porque B está más alejado." };
  if (v === -10) return { ok: false, message: "Has subido 15 mm: eso es MENOS alejamiento. En planta, más alejado significa más abajo." };
  return { ok: false, message: "La referencia es correcta. Revisa cuánto baja B′ respecto de A′: son 15 mm de diferencia." };
}

// ── 2. Pertenencia a un plano ──
export const P2 = { A: [10, 20, 20] as V3, B: [45, 45, 65] as V3, C: [80, 10, 35] as V3 };
const tri2: Tri = [P2.A, P2.B, P2.C];
const UNO2 = mez(P2.B, P2.C, 0.5), PP = mez(P2.A, UNO2, 0.8);
const base2: El[] = [...cara(tri2), ...nombres([[P2.A, "A", -7], [P2.B, "B"], [P2.C, "C"]])];
export const L2_PUNTO: El[] = [
  ...desde(0, [...base2, punto(alz(PP), "P''", -7, -7, ROJO)]),
  ...desde(1, [linea(alz(P2.A), alz(UNO2), "aux"), punto(alz(UNO2), "1''", 8, -5, AZUL)]),
  ...desde(2, [ref(alz(UNO2), pla(UNO2)), punto(pla(UNO2), "1'", 8, 13, AZUL)]),
  ...desde(3, [linea(pla(P2.A), pla(UNO2), "aux")]),
  ...desde(4, [ref(alz(PP), pla(PP)), punto(pla(PP), "P'", -7, 15, VERDE)]),
];
export const H2 = mez(P2.A, P2.B, (P2.C[2] - P2.A[2]) / (P2.B[2] - P2.A[2]));
export const F2 = mez(P2.B, P2.C, (P2.B[1] - P2.A[1]) / (P2.B[1] - P2.C[1]));
export const L2_HF: El[] = [
  ...desde(0, base2),
  ...desde(1, [linea(alz(P2.C), alz(H2), "aux"), punto(alz(H2), "H''", -7, -5, AZUL), texto(alz(P2.C), "h''", { dx: 22, dy: 14, color: AZUL })]),
  ...desde(2, [ref(alz(H2), pla(H2)), punto(pla(H2), "H'", -7, 14, AZUL), linea(pla(P2.C), pla(H2), "res"), texto(pla(P2.C), "h'", { dx: 22, dy: 0, color: VERDE })]),
  ...desde(3, [linea(pla(P2.A), pla(F2), "aux"), punto(pla(F2), "F'", 8, 14, MORADO), texto(pla(mez(P2.A, F2, 0.3)), "f'", { dy: -6, color: MORADO })]),
  ...desde(4, [ref(pla(F2), alz(F2)), punto(alz(F2), "F''", 8, -4, MORADO), linea(alz(P2.A), alz(F2), "res"), texto(alz(mez(P2.A, F2, 0.45)), "f''", { dx: 6, dy: 18, color: VERDE })]),
];
export const R2 = { UNO: mez(P2.B, P2.C, 0.6), inicial: [25, -55] as V, paso: 1 };
export const R2_Q = mez(P2.A, R2.UNO, 0.5);
export function checkR2([u, v]: V): Check {
  const [x, y] = pla(R2.UNO);
  if (Math.abs(u - x) <= 1 && Math.abs(v - y) <= 1) return { ok: true, message: "Eso es: 1′ está sobre B′C′ y bajo 1″. La recta A′1′ pasa por Q′." };
  if (Math.abs(u - x) > 1) return { ok: false, message: "1′ no está debajo de 1″: sigue la línea de referencia vertical." };
  return { ok: false, message: "La referencia está bien, pero 1 es un punto del lado BC: 1′ tiene que caer sobre B′C′." };
}

// ── 3. Cruce y visibilidad ──
export const P3 = { R1: [10, 15, 15] as V3, R2: [80, 50, 55] as V3, S1: [10, 60, 55] as V3, S2: [80, 10, 5] as V3 };
/** Los dos puntos (uno de cada recta) que se confunden en el cruce aparente de una vista. */
export function cruceAparente(a: V3, b: V3, c: V3, d: V3, v: Vista): [V3, V3] {
  const k = cruce(ver(a, v), ver(b, v), ver(c, v), ver(d, v));
  return [mez(a, b, k.t), mez(c, d, k.s)];
}
const [U1, U2] = cruceAparente(P3.R1, P3.R2, P3.S1, P3.S2, "planta");
const [U3, U4] = cruceAparente(P3.R1, P3.R2, P3.S1, P3.S2, "alzado");
const rectas3: El[] = [
  ...segmento(P3.R1, P3.R2), ...segmento(P3.S1, P3.S2),
  texto(alz(P3.R2), "r''", { dx: 14 }), texto(pla(P3.R2), "r'", { dx: 14, dy: 6 }), texto(alz(P3.S1), "s''", { dx: -14 }), texto(pla(P3.S1), "s'", { dx: -14, dy: 6 }),
];
const tramo = (a: V3, b: V3, p: V3, v: Vista) => {
  const t = (p[0] - a[0]) / (b[0] - a[0]);
  return linea(ver(mez(a, b, t - 0.12), v), ver(mez(a, b, t + 0.12), v), "res");
};
export const L3_PLANTA: El[] = [
  ...desde(0, rectas3),
  ...desde(1, [punto(pla(U1), "1'≡2'", 10, 5, ROJO)]),
  ...desde(2, [ref(pla(U1), alz(U1)), punto(alz(U1), "1''", -9, -4, AZUL), punto(alz(U2), "2''", 9, 14, MORADO)]),
  ...desde(3, [tramo(P3.R1, P3.R2, U1, "planta")]),
];
export const L3_ALZADO: El[] = [
  ...desde(0, rectas3),
  ...desde(1, [punto(alz(U3), "3''≡4''", -12, 4, ROJO)]),
  ...desde(2, [ref(alz(U3), pla(U4)), punto(pla(U3), "3'", -9, -4, AZUL), punto(pla(U4), "4'", 9, 14, MORADO)]),
  ...desde(3, [tramo(P3.S1, P3.S2, U4, "alzado")]),
];
export const R3 = { M1: [10, 40, 50] as V3, M2: [70, 10, 10] as V3, N1: [10, 10, 10] as V3, N2: [70, 50, 30] as V3, inicial: [55, 45] as V, paso: 1 };
export const [R3_M, R3_N] = cruceAparente(R3.M1, R3.M2, R3.N1, R3.N2, "planta");
export function checkR3([u, v]: V): Check {
  if (Math.hypot(u - R3_M[0], v - R3_M[2]) <= 3) return { ok: true, message: "Eso es: sobre m tiene más cota, así que en planta se ve m y tapa a n." };
  if (Math.hypot(u - R3_N[0], v - R3_N[2]) <= 3) return { ok: false, message: "Ese es el punto de abajo. Mirando desde arriba se ve el de mayor cota." };
  return { ok: false, message: "Sube una referencia desde el cruce de la planta y quédate con el punto más alto de los dos que encuentre." };
}

// ── 4. Intersecciones ──
export const P4 = { A: [10, 20, 20] as V3, B: [40, 55, 70] as V3, C: [80, 25, 30] as V3, R: [10, 50, 30] as V3, S: [80, 15, 55] as V3 };
const tri4: Tri = [P4.A, P4.B, P4.C];
export const X4 = atraviesa(P4.R, P4.S, tri4);
const base4: El[] = [...cara(tri4), ...nombres([[P4.A, "A", -7], [P4.B, "B"], [P4.C, "C"]]), texto(alz(P4.S), "r''", { dx: 14 }), texto(pla(P4.S), "r'", { dx: 14, dy: 6 })];
export const L4_RECTA: El[] = [
  ...desde(0, [...base4, ...segmento(P4.R, P4.S, "fino")]),
  ...desde(1, [linea(alz(X4.uno), alz(X4.dos), "aux"), punto(alz(X4.uno), "1''", -8, -4, AZUL), punto(alz(X4.dos), "2''", 6, -8, AZUL)]),
  ...desde(2, [ref(alz(X4.uno), pla(X4.uno)), ref(alz(X4.dos), pla(X4.dos)), punto(pla(X4.uno), "1'", -8, -4, AZUL), punto(pla(X4.dos), "2'", 6, 16, AZUL), linea(pla(X4.uno), pla(X4.dos), "aux")]),
  ...desde(3, [punto(pla(X4.I), "I'", 4, 17, ROJO), ref(pla(X4.I), alz(X4.I)), punto(alz(X4.I), "I''", -6, -10, ROJO)]),
  // el último paso repinta la recta: primero la borra en blanco y la traza con sus ocultas
  ...desde(4, [...visible(P4.R, P4.S, X4.t, tri4), punto(alz(X4.I), "", 0, 0, ROJO), punto(pla(X4.I), "", 0, 0, ROJO)]),
].filter((e) => !(e.p === 0 && e.k === "l" && e.e === "fino"))
  .concat(desde(0, segmento(P4.R, P4.S, "fino"), 3));
export const P4b = { D: [40, 10, 60] as V3, E: [25, 60, 25] as V3, F: [60, 55, 40] as V3 };
export const I4 = atraviesa(P4b.D, P4b.E, tri4).I, J4 = atraviesa(P4b.D, P4b.F, tri4).I;
export const L4_PLANOS: El[] = [
  ...desde(0, [...cara(tri4), ...cara([P4b.D, P4b.E, P4b.F], ARENA), ...nombres([[P4.A, "A", -7], [P4.B, "B"], [P4.C, "C"], [P4b.D, "D", -7], [P4b.E, "E", -7], [P4b.F, "F"]])]),
  ...desde(1, par(I4, "I", ROJO, -7)),
  ...desde(2, par(J4, "J", ROJO)),
  ...desde(3, segmento(I4, J4, "res")),
];
export const R4 = { D: [10, 50, 30] as V3, E: [45, 15, 75] as V3, F: [80, 40, 25] as V3, R: [10, 20, 35] as V3, S: [80, 50, 60] as V3, inicial: [60, -55] as V, paso: 1 };
export const X4R = atraviesa(R4.R, R4.S, [R4.D, R4.E, R4.F]);
export function checkR4([u, v]: V): Check {
  const [x, y] = pla(X4R.I);
  if (Math.hypot(u - x, v - y) <= 2) return { ok: true, message: "Eso es: I′ es donde r′ corta a la recta 1′2′, la que el plano auxiliar saca del triángulo." };
  const enR = cruce(pla(R4.R), pla(R4.S), [u, -100], [u, 100]).p[1];
  if (Math.abs(v - enR) <= 2) return { ok: false, message: "Estás sobre r′, pero en otro punto. Une 1′ con 2′ y mira dónde la cruza." };
  return { ok: false, message: "I pertenece a la recta: I′ tiene que estar sobre r′, y además sobre la recta 1′2′." };
}

// ── 5. Cuerpos ──
export const PIR = { A: [10, 40, 10] as V3, B: [55, 68, 10] as V3, C: [75, 30, 10] as V3, V: [42, 45, 75] as V3 };
/** Plano de canto z = z0 + m·x: punto en que corta a la arista PQ. */
export function corteCanto(P: V3, Q: V3, z0: number, m: number): V3 {
  const f = (p: V3) => p[2] - z0 - m * p[0];
  return mez(P, Q, f(P) / (f(P) - f(Q)));
}
export const piramide = (base: readonly V3[], v: V3): El[] => [
  ...cara(base), ...base.flatMap((p) => segmento(p, v)),
];
const prisma = (base: readonly V3[], z0: number, z1: number): El[] => {
  const xs = base.map((p) => p[0]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  return [
    poli([[x0, z0], [x1, z0], [x1, z1], [x0, z1]], "dato", { cerrado: true, relleno: AGUA }),
    // la arista del vértice más adelantado se ve; las demás coinciden con el contorno
    ...base.filter((p) => p[0] > x0 && p[0] < x1).map((p) => linea([p[0], z0], [p[0], z1], "dato")),
    poli(base.map(pla), "dato", { cerrado: true, relleno: AGUA }),
  ];
};
export { prisma };
export const S5 = [PIR.A, PIR.B, PIR.C].map((p) => corteCanto(p, PIR.V, 30, 0.25)) as [V3, V3, V3];
const nombresPir: El[] = [...nombres([[PIR.A, "A", -7], [PIR.B, "B"], [PIR.C, "C"]]), punto(alz(PIR.V), "V''", 7, -4), punto(pla(PIR.V), "V'", 7, -5)];
export const L5_SECCION: El[] = [
  ...desde(0, [...piramide([PIR.A, PIR.B, PIR.C], PIR.V), ...nombresPir]),
  ...desde(1, [linea([0, 30], [88, 52], "traza"), texto([88, 52], "plano de canto", { dy: -8, color: MORADO, size: 14, anchor: "end" })]),
  ...desde(2, [punto(alz(S5[0]), "1''", -8, -5, AZUL), punto(alz(S5[1]), "2''", -2, -10, AZUL), punto(alz(S5[2]), "3''", 8, -5, AZUL)]),
  ...desde(3, S5.flatMap((p, k) => [ref(alz(p), pla(p)), punto(pla(p), `${k + 1}'`, k === 0 ? -8 : 8, 14, AZUL)])),
  ...desde(4, [poli(S5.map(pla), "res", { cerrado: true, relleno: "rgba(16,185,129,0.25)" }), linea(alz(S5[0]), alz(S5[2]), "res")]),
];
export const PRI = { base: [[20, 20, 10], [50, 55, 10], [80, 25, 10]] as V3[], z1: 65, M: [5, 45, 20] as V3, N: [95, 30, 60] as V3 };
/** Puntos en que una recta atraviesa las caras verticales PQ de un prisma: se leen en la planta. */
export function enCara(M: V3, N: V3, P: V3, Q: V3) {
  const c = cruce(pla(M), pla(N), pla(P), pla(Q));
  return { I: mez(M, N, c.t), t: c.t, s: c.s };
}
export const X5 = [enCara(PRI.M, PRI.N, PRI.base[0]!, PRI.base[1]!), enCara(PRI.M, PRI.N, PRI.base[1]!, PRI.base[2]!)] as const;
export const atravesando = (M: V3, N: V3, I: V3, J: V3): El[] => [
  ...segmento(M, I), ...segmento(I, J, "oculta"), ...segmento(J, N),
];
export const L5_PRISMA: El[] = [
  ...desde(0, [...prisma(PRI.base, 10, PRI.z1), texto(alz(PRI.N), "m''", { dx: 14 }), texto(pla(PRI.N), "m'", { dx: 14 })]),
  ...desde(0, segmento(PRI.M, PRI.N, "fino"), 2),
  ...desde(1, [punto(pla(X5[0].I), "I'", -8, -5, ROJO), punto(pla(X5[1].I), "J'", 8, -5, ROJO)]),
  ...desde(2, [ref(pla(X5[0].I), alz(X5[0].I)), ref(pla(X5[1].I), alz(X5[1].I)), punto(alz(X5[0].I), "I''", -8, -6, ROJO), punto(alz(X5[1].I), "J''", 8, -6, ROJO)]),
  ...desde(3, [...atravesando(PRI.M, PRI.N, X5[0].I, X5[1].I), punto(alz(X5[0].I), "", 0, 0, ROJO), punto(alz(X5[1].I), "", 0, 0, ROJO), punto(pla(X5[0].I), "", 0, 0, ROJO), punto(pla(X5[1].I), "", 0, 0, ROJO)]),
];
/** Recta que atraviesa una pirámide: sección por el plano de canto que la contiene y corte en planta. */
export function enPiramide(M: V3, N: V3, base: readonly V3[], v: V3) {
  const m = (N[2] - M[2]) / (N[0] - M[0]);
  const sec = base.map((p) => corteCanto(p, v, M[2] - m * M[0], m));
  const cortes = sec.flatMap((p, k) => {
    const x = enCara(M, N, p, sec[(k + 1) % sec.length]!);
    return x.s >= 0 && x.s <= 1 ? [x] : [];
  }).sort((a, b) => a.t - b.t);
  return { sec, I: cortes[0]!.I, J: cortes[1]!.I };
}
export const PL = { M: [5, 55, 25] as V3, N: [90, 40, 45] as V3 };
export const XL = enPiramide(PL.M, PL.N, [PIR.A, PIR.B, PIR.C], PIR.V);
export const L5_PIRAMIDE: El[] = [
  ...desde(0, [...piramide([PIR.A, PIR.B, PIR.C], PIR.V), ...nombresPir, texto(alz(PL.N), "n''", { dx: 14 }), texto(pla(PL.N), "n'", { dx: 14 })]),
  ...desde(0, segmento(PL.M, PL.N, "fino"), 3),
  ...desde(1, XL.sec.flatMap((p, k) => [punto(alz(p), `${k + 1}''`, k === 0 ? -8 : k === 1 ? -5 : 7, k === 0 ? -7 : 17, AZUL), ref(alz(p), pla(p)), punto(pla(p), `${k + 1}'`, k === 0 ? -8 : 8, 14, AZUL)])),
  ...desde(2, [poli(XL.sec.map(pla), "aux", { cerrado: true })]),
  ...desde(3, [...par(XL.I, "I", ROJO, -7), ...par(XL.J, "J", ROJO)]),
  ...desde(4, [...atravesando(PL.M, PL.N, XL.I, XL.J), punto(alz(XL.I), "", 0, 0, ROJO), punto(alz(XL.J), "", 0, 0, ROJO), punto(pla(XL.I), "", 0, 0, ROJO), punto(pla(XL.J), "", 0, 0, ROJO)]),
];
export const R5 = { z0: 55, m: -0.25, inicial: [40, -60] as V, paso: 1 };
export const R5_P = corteCanto(PIR.C, PIR.V, R5.z0, R5.m);
export function checkR5([u, v]: V): Check {
  const [x, y] = pla(R5_P);
  if (Math.hypot(u - x, v - y) <= 2) return { ok: true, message: "Eso es: el punto se lee en el alzado, donde el plano corta a V″C″, y se baja hasta V′C′." };
  if (Math.abs(u - x) <= 2) return { ok: false, message: "La referencia está bien, pero el punto es de la arista VC: tiene que quedar sobre V′C′." };
  return { ok: false, message: "Mira en el alzado dónde corta el plano a V″C″ y baja la referencia desde ahí." };
}
export { fmt };
