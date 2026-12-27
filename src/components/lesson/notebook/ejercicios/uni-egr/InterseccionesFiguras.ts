/** Láminas de los ejercicios del tema 1: puntos [x, alejamiento, cota] y el trazado de cada paso. */
import { alz, desde, linea, pla, poli, proy, punto, ref, segmento, texto, type El, type V3 } from "../../uni-egr/diedrico-geo";
import { atraviesa, cara, corteCanto, cruceAparente, enCara, mez, piramide, prisma, visible, atravesando, type Tri } from "../../uni-egr/tema1";

const AZUL = "#2563eb", ROJO = "#dc2626", MORADO = "#7c3aed";
const names = (lista: readonly (readonly [V3, string, number?])[]): El[] => lista.flatMap(([p, n, dx]) => proy(p, n, dx ?? 7));
const par = (p: V3, n: string, color = AZUL, dx = 7): El[] => [ref(pla(p), alz(p)), punto(alz(p), `${n}''`, dx, -7, color), punto(pla(p), `${n}'`, dx, 15, color)];
const marca = (p: V3): El[] => [punto(alz(p), "", 0, 0, ROJO), punto(pla(p), "", 0, 0, ROJO)];

// 1. Lectura
export const E1 = { A: [15, 40, 25] as V3, B: [60, 18, 55] as V3, C: [90, 40, 55] as V3 };
const lectura: El[] = [
  ...desde(0, [...proy(E1.A, "A", -7), punto(alz(E1.B), "B''", 2, -9)]),
  ...desde(1, [ref(alz(E1.B), pla(E1.B)), linea(pla(E1.A), [60, -40], "ref"), texto([60, -29], "22", { dx: 14, color: AZUL }), punto(pla(E1.B), "B'", 9, 2, AZUL), ...segmento(E1.A, E1.B)]),
  ...desde(2, [linea(alz(E1.B), alz(E1.C), "res"), punto(alz(E1.C), "C''", 7, -7, AZUL)]),
  ...desde(3, [ref(alz(E1.C), pla(E1.C)), punto(pla(E1.C), "C'", 7, 15, AZUL), linea(pla(E1.B), pla(E1.C), "res")]),
  ...desde(4, [texto([75, -29], "VM ≈ 37,2", { dx: 36, color: "#059669" })]),
];

// 2. Cuadrilátero
export const E2 = { A: [10, 16, 20] as V3, B: [30, 53, 57] as V3, C: [80, 40, 64] as V3, D: [57, 8, 30] as V3, O: [45, 28, 42] as V3 };
const cuadrilatero: El[] = [
  ...desde(0, [poli([E2.A, E2.B, E2.C, E2.D].map(pla), "dato", { cerrado: true }), poli([E2.A, E2.B, E2.C].map(alz), "dato"),
    ...names([[E2.A, "A", -7], [E2.B, "B", -7], [E2.C, "C"]]), punto(pla(E2.D), "D'", 7, -5)]),
  ...desde(1, [linea(pla(E2.A), pla(E2.C), "aux"), linea(pla(E2.B), pla(E2.D), "aux"), punto(pla(E2.O), "O'", 9, 4, AZUL)]),
  ...desde(2, [linea(alz(E2.A), alz(E2.C), "aux"), ref(pla(E2.O), alz(E2.O)), punto(alz(E2.O), "O''", 2, 17, AZUL)]),
  ...desde(3, [linea(alz(E2.B), alz(mez(E2.B, E2.D, 1.15)), "aux")]),
  ...desde(4, [ref(pla(E2.D), alz(E2.D)), punto(alz(E2.D), "D''", 8, 12, ROJO)]),
  ...desde(5, [linea(alz(E2.C), alz(E2.D), "res"), linea(alz(E2.D), alz(E2.A), "res")]),
];

// 3. Horizontal y frontal
export const E3 = { A: [10, 35, 15] as V3, B: [50, 10, 60] as V3, C: [85, 55, 30] as V3 };
export const E3H = mez(E3.A, E3.B, (E3.C[2] - E3.A[2]) / (E3.B[2] - E3.A[2]));
export const E3F = mez(E3.B, E3.C, (E3.A[1] - E3.B[1]) / (E3.C[1] - E3.B[1]));
const rectas: El[] = [
  ...desde(0, [...cara([E3.A, E3.B, E3.C]), ...names([[E3.A, "A", -7], [E3.B, "B"], [E3.C, "C"]])]),
  ...desde(1, [linea(alz(E3.C), alz(E3H), "res"), punto(alz(E3H), "H''", -7, -5, AZUL)]),
  ...desde(2, [ref(alz(E3H), pla(E3H)), punto(pla(E3H), "H'", -8, 4, AZUL), linea(pla(E3.C), pla(E3H), "res")]),
  ...desde(3, [linea(pla(E3.A), pla(E3F), "res"), punto(pla(E3F), "F'", 7, 14, MORADO)]),
  ...desde(4, [ref(pla(E3F), alz(E3F)), punto(alz(E3F), "F''", 8, -4, MORADO), linea(alz(E3.A), alz(E3F), "res")]),
];

// 4. Visibilidad de un tetraedro
export const E4 = { A: [10, 30, 15] as V3, B: [75, 20, 25] as V3, C: [45, 65, 55] as V3, D: [65, 55, 65] as V3 };
export const E4P = cruceAparente(E4.A, E4.D, E4.B, E4.C, "planta");
export const E4A = cruceAparente(E4.A, E4.D, E4.B, E4.C, "alzado");
const contorno = [[E4.A, E4.B], [E4.B, E4.D], [E4.D, E4.C], [E4.C, E4.A]] as const;
const tetraedro: El[] = [
  ...desde(0, [...contorno.flatMap(([p, q]) => segmento(p, q, "fino")), linea(alz(E4.B), alz(E4.C), "fino"), linea(pla(E4.A), pla(E4.D), "fino"),
    ...names([[E4.A, "A", -7], [E4.B, "B"], [E4.C, "C", -7], [E4.D, "D"]])]),
  ...desde(0, [linea(pla(E4.B), pla(E4.C), "fino")], 2),
  ...desde(0, [linea(alz(E4.A), alz(E4.D), "fino")], 4),
  ...desde(1, contorno.flatMap(([p, q]) => segmento(p, q))),
  ...desde(2, [ref(pla(E4P[0]), alz(E4P[0])), punto(pla(E4P[0]), "", 0, 0, ROJO), punto(alz(E4P[0]), "1''", -8, -4, AZUL), punto(alz(E4P[1]), "2''", 8, 14, MORADO)], 3),
  ...desde(3, [linea(pla(E4.A), pla(E4.D)), linea(pla(E4.B), pla(E4.C), "oculta")]),
  ...desde(4, [ref(alz(E4A[0]), pla(E4A[1])), punto(alz(E4A[0]), "", 0, 0, ROJO), punto(pla(E4A[0]), "3'", -8, -4, AZUL), punto(pla(E4A[1]), "4'", 8, 14, MORADO)], 4),
  ...desde(5, [linea(alz(E4.B), alz(E4.C)), linea(alz(E4.A), alz(E4.D), "oculta")]),
];

// 5. Recta y triángulo
export const E5 = { A: [15, 25, 15] as V3, B: [45, 60, 65] as V3, C: [90, 20, 30] as V3, R: [10, 40, 45] as V3, S: [90, 35, 40] as V3 };
const t5: Tri = [E5.A, E5.B, E5.C];
export const X5E = atraviesa(E5.R, E5.S, t5);
const v5 = visible(E5.R, E5.S, X5E.t, t5);
const esAlzado = (e: El) => e.k === "l" && e.a[1] > 0;
const recta: El[] = [
  ...desde(0, [...cara(t5), ...names([[E5.A, "A", -7], [E5.B, "B"], [E5.C, "C"]]), texto(alz(E5.S), "r''", { dx: 14 }), texto(pla(E5.S), "r'", { dx: 14, dy: 6 })]),
  ...desde(0, [linea(alz(E5.R), alz(E5.S), "fino")], 3),
  ...desde(0, [linea(pla(E5.R), pla(E5.S), "fino")], 4),
  ...desde(1, [punto(alz(X5E.uno), "1''", -8, -5, AZUL), punto(alz(X5E.dos), "2''", 8, -6, AZUL)]),
  ...desde(2, [ref(alz(X5E.uno), pla(X5E.uno)), ref(alz(X5E.dos), pla(X5E.dos)), punto(pla(X5E.uno), "1'", -8, -3, AZUL), punto(pla(X5E.dos), "2'", 8, 14, AZUL), linea(pla(X5E.uno), pla(X5E.dos), "aux")]),
  ...desde(3, [...par(X5E.I, "I", ROJO, -5)]),
  ...desde(4, [...v5.filter(esAlzado), punto(alz(X5E.I), "", 0, 0, ROJO)]),
  ...desde(5, [...v5.filter((e) => !esAlzado(e)), punto(pla(X5E.I), "", 0, 0, ROJO)]),
];

// 6. Dos triángulos
export const E6 = { A: [10, 25, 15] as V3, B: [45, 60, 70] as V3, C: [90, 20, 25] as V3, D: [60, 12, 62] as V3, E: [25, 62, 28] as V3, F: [68, 58, 32] as V3 };
const t6: Tri = [E6.A, E6.B, E6.C];
export const X6I = atraviesa(E6.D, E6.E, t6), X6J = atraviesa(E6.D, E6.F, t6);
const planos: El[] = [
  ...desde(0, [...cara(t6), ...cara([E6.D, E6.E, E6.F], "rgba(251,191,36,0.2)"), ...names([[E6.A, "A", -7], [E6.B, "B"], [E6.C, "C"], [E6.D, "D"], [E6.E, "E", -7], [E6.F, "F"]])]),
  ...desde(1, [punto(alz(X6I.uno), "1''", -7, -5, AZUL), punto(alz(X6I.dos), "2''", 7, -6, AZUL), punto(pla(X6I.uno), "1'", -8, 4, AZUL), punto(pla(X6I.dos), "2'", 7, 14, AZUL),
    ref(alz(X6I.uno), pla(X6I.uno)), ref(alz(X6I.dos), pla(X6I.dos)), linea(pla(X6I.uno), pla(X6I.dos), "aux")], 1),
  ...desde(2, par(X6I.I, "I", ROJO, -5)),
  ...desde(3, par(X6J.I, "J", ROJO, 5)),
  ...desde(4, segmento(X6I.I, X6J.I, "res")),
];

// 7. Pirámide cortada
export const E7 = { base: [[8, 45, 10], [25, 72, 10], [72, 55, 10], [58, 28, 10]] as V3[], V: [40, 50, 80] as V3, z0: 25, m: 0.35 };
export const S7 = E7.base.map((p) => corteCanto(p, E7.V, E7.z0, E7.m));
const nombresBase = ["A", "B", "C", "D"];
const seccion: El[] = [
  ...desde(0, [...piramide(E7.base, E7.V), ...names(E7.base.map((p, k) => [p, nombresBase[k]!, k < 2 ? -7 : 7] as const)), punto(alz(E7.V), "V''", 7, -4), punto(pla(E7.V), "V'", 7, -5),
    linea([0, E7.z0], [85, E7.z0 + E7.m * 85], "traza")]),
  ...desde(1, S7.map((p, k) => punto(alz(p), `${k + 1}''`, k === 2 ? 7 : -7, -7, AZUL))),
  ...desde(2, [0, 1].flatMap((k) => [ref(alz(S7[k]!), pla(S7[k]!)), punto(pla(S7[k]!), `${k + 1}'`, -8, 4, AZUL)])),
  ...desde(3, [2, 3].flatMap((k) => [ref(alz(S7[k]!), pla(S7[k]!)), punto(pla(S7[k]!), `${k + 1}'`, 8, 4, AZUL)])),
  ...desde(4, [poli(S7.map(pla), "res", { cerrado: true, relleno: "rgba(16,185,129,0.25)" }), poli(S7.map(alz), "res", { cerrado: true })]),
];

// 8. Recta y prisma
export const E8 = { base: [[15, 20, 10], [45, 58, 10], [75, 25, 10]] as V3[], z1: 70, M: [0, 42, 55] as V3, N: [90, 35, 20] as V3 };
export const X8 = [enCara(E8.M, E8.N, E8.base[0]!, E8.base[1]!), enCara(E8.M, E8.N, E8.base[1]!, E8.base[2]!)] as const;
const [I8, J8] = [X8[0].I, X8[1].I];
const v8 = atravesando(E8.M, E8.N, I8, J8);
const prismaEls: El[] = [
  ...desde(0, [...prisma(E8.base, 10, E8.z1), texto(alz(E8.N), "r''", { dx: 14 }), texto(pla(E8.N), "r'", { dx: 14 })]),
  ...desde(0, [linea(alz(E8.M), alz(E8.N), "fino")], 3),
  ...desde(0, [linea(pla(E8.M), pla(E8.N), "fino")], 2),
  ...desde(1, [punto(pla(I8), "I'", -10, 16, ROJO), punto(pla(J8), "J'", 10, 16, ROJO)]),
  ...desde(2, [ref(pla(I8), alz(I8)), ref(pla(J8), alz(J8)), punto(alz(I8), "I''", -8, 16, ROJO), punto(alz(J8), "J''", 8, -6, ROJO)]),
  // atravesando() devuelve por tramos [alzado, planta]: los impares son de planta
  ...desde(3, [...v8.filter((_, k) => k % 2 === 1), ...marca(I8).slice(1), ...marca(J8).slice(1)]),
  ...desde(4, [...v8.filter((_, k) => k % 2 === 0), ...marca(I8).slice(0, 1), ...marca(J8).slice(0, 1)]),
];

export const LAMINAS = [lectura, cuadrilatero, rectas, tetraedro, recta, planos, seccion, prismaEls] as const;
export const ETIQUETAS = [
  "Alzado y planta de A, B y C", "Cuadrilátero ABCD con su alzado incompleto", "Horizontal y frontal del triángulo ABC", "Visibilidad del tetraedro ABCD",
  "Intersección de la recta r con el triángulo ABC", "Intersección de los triángulos ABC y DEF", "Sección de una pirámide de base ABCD", "Recta r que atraviesa un prisma",
] as const;
