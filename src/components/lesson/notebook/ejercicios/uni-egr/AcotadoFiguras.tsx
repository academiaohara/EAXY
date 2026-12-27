"use client";

/** Láminas de los ejercicios del sistema acotado: el paso k añade su trazado. */
import type { ExerciseFigure } from "../ExerciseSheet";
import { abatido, aleros, cotasNudos, curvas, enCurva, girado, limas, pieTalud, recta, type Cubierta, type Terreno, type Via } from "../../uni-egr/acotado-geo";
import { Diedrico } from "../../uni-egr/diedrico";
import { circ, desde, linea, perp, poli, por, punto, recto, ref, suma, texto, unit, resta, type El, type V } from "../../uni-egr/diedrico-geo";

const MORADO = "#7c3aed", VERDE = "#15803d", AZUL = "#1d4ed8";
const figura = (els: El[], label: string): ExerciseFigure => function Lamina({ beat }: { beat: number }) {
  return <Diedrico els={els} beat={beat} label={label} />;
};
const rect = (x0: number, y0: number, x1: number, y1: number): V[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const nota = (a: V, t: string, color = AZUL, dx = 0, dy = 0): El => texto(a, t, { color, size: 14, dx, dy });

// 1. graduar
const A: V = [0, 0], B: V = [11.2, 8.4];
const r1 = recta(A, 12, B, 19), n1 = perp(unit(resta(B, A)));
const alto = (c: number) => suma(r1.en(c), por(n1, c - 12));
const F1: El[] = [
  linea(A, B), punto(A, "A(12)", 8, 16), punto(B, "B(19)", 8, 6), texto(r1.en(17), "14 m", { dx: 44, dy: 36, size: 15 }),
  ...desde(1, [linea(B, alto(19), "aux"), recto(B, A, alto(19)), nota(suma(B, por(n1, 3.5)), "7 m", AZUL, 16, 0)]),
  ...desde(2, [linea(A, alto(19), "res"), nota(alto(15.5), "50 %", VERDE, -18, -6)]),
  ...desde(3, [13, 14, 15, 16, 17, 18].flatMap((c) => [linea(r1.en(c), alto(c), "oculta"), punto(r1.en(c), String(c), 6, 15, MORADO)])),
  ...desde(4, [punto(r1.en(14.5), "", 0, 0, VERDE), nota(r1.en(14.5), "P(14,5)", VERDE, 34, 44)]),
  ...desde(5, [nota(alto(17), "≈ 15,65 m", VERDE, -34, -8)]),
];

// 3. plano por tres puntos
const A3: V = [0, 0], B3: V = [100, 0], C3: V = [40, 70], D3: V = [30, 52.5], P3: V = [50, 40];
const u3: V = [0.6, 0.8], h3: V = [-0.8, 0.6];
const pie3 = suma(A3, por(u3, 60));
const F3: El[] = [
  poli([A3, B3, C3], "dato", { cerrado: true }), punto(A3, "A(20)", -8, 16), punto(B3, "B(50)", 8, 16), punto(C3, "C(60)", 0, -10), punto(P3, "P", 8, -4),
  ...desde(1, [punto(D3, "D(50)", -8, -4, VERDE), nota([15, 26], "60,47 m", AZUL, -26, 0)]),
  ...desde(2, [linea(suma(D3, por(h3, 8)), suma(B3, por(h3, -8)), "res"), nota(suma(B3, por(h3, -8)), "50", VERDE, 12, 4)]),
  ...desde(3, [linea(A3, pie3, "traza"), recto(pie3, A3, B3), nota([18, 24], "60 m", MORADO, 24, 6)]),
  ...desde(4, [20, 30, 40, 60].flatMap((k) => { const p = suma(A3, por(u3, (k - 20) * 2)); return [linea(suma(p, por(h3, 14)), suma(p, por(h3, -30)), "aux"), nota(suma(p, por(h3, -30)), String(k), AZUL, 12, 4)]; })),
  ...desde(5, [linea(P3, suma(P3, por(u3, -2)), "ref"), punto(P3, "", 0, 0, VERDE), nota(P3, "51 m", VERDE, 24, 14)]),
];

// 4. recta de pendiente dada
const g4 = girado(-10);
const F4: El[] = [
  ...[4, 5, 6, 7].flatMap((k) => [linea(g4(-7, 3 * (k - 4)), g4(16, 3 * (k - 4)), "fino"), nota(g4(-8.2, 3 * (k - 4)), String(k), "#475569", 0, 5)]),
  punto(g4(0, 0), "P(4)", -8, 18),
  ...desde(1, [linea(g4(-5, 0), g4(-5, 3), "traza"), nota(g4(-5, 1.5), "3 m", MORADO, -16, 4)]),
  ...desde(2, [circ(g4(0, 0), 5, "aux", -20, 190), nota(g4(1.4, 3.8), "r = 5 m", AZUL, -30, -10)]),
  ...desde(3, [punto(g4(4, 3), "Q(5)", 6, 16, VERDE), punto(g4(-4, 3), "R(5)", -8, -6, MORADO), linea(g4(0, 0), g4(-4, 3), "oculta")]),
  ...desde(4, [linea(g4(0, 0), g4(12, 9), "res"), punto(g4(8, 6), "6", 8, 12, VERDE), punto(g4(12, 9), "7", 8, -4, VERDE)]),
  ...desde(5, [nota(g4(7, 5.2), "≈ 15,30 m reales", VERDE, 58, 16)]),
];

// 5. cota desconocida
const C5p: V = [0, 0], B5p: V = [8.66, 5], D5p: V = [7, -4];
const F5: El[] = [
  poli([C5p, B5p, D5p], "fino", { cerrado: true }), punto(C5p, "C(6)", -8, 4), punto(B5p, "B(10)", 8, -6), punto(D5p, "D", 8, 14),
  ...desde(1, [circ(B5p, 5, "aux"), nota([8.66, 10], "r = 5 m", AZUL, 0, -6)]),
  ...desde(2, [linea([-2, 0], [12, 0], "res"), linea([0, 0], [5, 8.66], "oculta"), nota([12, 0], "6", VERDE, 10, 4), nota([5, 8.66], "otra", "#475569", -16, 0)]),
  ...desde(3, [ref(D5p, [7, 0]), recto([7, 0], D5p, [12, 0])]),
  ...desde(4, [linea(D5p, [7, 0], "traza"), nota([7, -2], "4 m", MORADO, 18, 4), nota(D5p, "2,8 m", VERDE, -28, 8)]),
  ...desde(5, [1, 2, -1, -2, -3].flatMap((k) => [linea([-2, k * 1.25], [12, k * 1.25], "ref"), nota([-2, k * 1.25], String(6 + k), "#475569", -10, 4)])),
];

// 6. cubierta a cuatro aguas
export const C6: Cubierta = { fuera: rect(0, 0, 16, 10), pend: [0.75, 0.75, 0.75, 0.75] };
const ab6 = abatido(C6, 0);
const F6: El[] = [
  ...aleros(C6), nota([8, 10], "p = 0,75 en los cuatro aleros; 16 m × 10 m", "#0f172a", 0, -8),
  ...desde(1, limas(C6)),
  ...desde(2, cotasNudos(C6, 0, -9)),
  ...desde(3, [nota([2.5, 2.5], "≈ 8,00 m", MORADO, 36, 4)]),
  ...desde(4, [...ab6.bordes.map(([a, b]) => linea(a, b, "traza")), linea([8, 0], [8, -6.25], "oculta"), nota([8, -3], "6,25 m", MORADO, 28, 0)]),
  ...desde(5, [nota([8, -6.25], "faldón largo: 68,75 m²", VERDE, 0, 18)]),
];

// 7. medianera y pendientes distintas
export const C7: Cubierta = { fuera: rect(0, 0, 14, 10), pend: [0.5, 1, 0.5, null] };
const F7: El[] = [
  ...aleros(C7), ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => linea([0, k], [-0.7, k + 0.7], "fino")),
  nota([7, 0], "p = 0,5", "#0f172a", 0, 18), nota([7, 10], "p = 0,5", "#0f172a", 0, -8), nota([14, 5], "p = 1", "#0f172a", 26, 4), nota([0, 5], "medianera", "#0f172a", -48, 4),
  ...desde(2, [linea([0, 2], [14, 2], "aux"), linea([0, 8], [14, 8], "aux"), linea([13, 0], [13, 10], "aux"), nota([5, 2], "cota 1", AZUL, 0, -5)]),
  ...desde(3, [...limas(C7, "dato", (x) => x.tipo === "limatesa"), punto([13, 2], "", 0, 0, AZUL), punto([13, 8], "", 0, 0, AZUL)]),
  ...desde(4, [...limas(C7, "res", (x) => x.tipo === "cumbrera"), punto([0, 5], "2,5", 6, -8, VERDE), punto([11.5, 5], "2,5", -4, -8, VERDE)]),
  ...desde(5, [nota([12.6, 2.6], "≈ 6,12 m", MORADO, 40, -2)]),
];

// 8. patio con dos pendientes
export const C8: Cubierta = { fuera: rect(0, 0, 30, 22), pend: [1.25, 1.25, 1.25, 1.25], patio: rect(9, 6.75, 21, 15.25), pendPatio: [1, 1, 1, 1] };
const ab8 = abatido(C8, 0);
const F8: El[] = [
  ...aleros(C8), nota([15, 11], "patio; 45°", "#0f172a", 0, 5), nota([15, 22], "fachadas: p = 1,25", "#0f172a", 0, -8),
  ...desde(2, [linea([5.25, 3], [24.75, 3], "aux"), nota([15, 3], "cota 3,75", AZUL, 0, -5)]),
  ...desde(3, [linea([4, 4], [4, 18], "aux"), linea([26, 4], [26, 18], "aux"), nota([4, 12], "cota 5", AZUL, 26, 0)]),
  ...desde(4, [...limas(C8), ...cotasNudos(C8, 3, -4).filter((e) => e.k === "p" && e.a[0] <= 6 && e.a[1] <= 5)]),
  ...desde(5, [...ab8.bordes.map(([a, b]) => linea(a, b, "traza")), nota([15, -4.8], "4,80 m", MORADO, 0, -6), nota([4, -6.4], "6,40 m", MORADO, 0, 16), nota([15, -6.4], "verdadera forma", MORADO, 0, 16)]),
];

// 9. carretera recta
export const T9: Terreno = { cotas: [410, 415, 420, 425, 430], x: [14, 28, 40, 52, 66], forma: (v) => (v * v) / 50, v0: -22, v1: 22 };
export const V9: Via = { z: 420, ancho: 10, desmonte: 1, terraplen: 2 / 3 };
const no9 = pieTalud(T9, V9, 1), su9 = pieTalud(T9, V9, -1);
/** Horizontales de un talud a los dos lados: el desmonte, donde el terreno pasa de 420; el terraplén, donde no llega. */
const hor = (d: number, t: string, x0: number, x1: number, dx: number): El[] => [d, -d].flatMap((y) => [linea([x0, y], [x1, y], "aux"), nota([dx > 0 ? x1 : x0, y], t, AZUL, dx, 5)]);
const F9: El[] = [
  ...curvas(T9), linea([4, 5], [78, 5], "traza"), linea([4, -5], [78, -5], "traza"), linea([2, 0], [80, 0], "eje"), nota([78, 0], "calzada 420", MORADO, 34, 5),
  ...desde(2, [...hor(10, "425", 40, 78, 18), ...hor(15, "430", 40, 78, 18)]),
  ...desde(3, [...hor(12.5, "415", 4, 40, -18), ...hor(20, "410", 4, 40, -18)]),
  ...desde(4, [punto(enCurva(T9, 420, 5), "", 0, 0, VERDE), punto(enCurva(T9, 420, -5), "", 0, 0, VERDE), ...[...no9, ...su9].filter((x) => x.k !== 420).map((x) => punto(x.p, "", 0, 0, VERDE))]),
  ...desde(5, [poli(no9.map((x) => x.p), "res"), poli(su9.map((x) => x.p), "res"), nota(enCurva(T9, 430, 15), "desmonte", VERDE, -50, -8), nota(enCurva(T9, 410, -20), "terraplén", VERDE, 56, 10)]),
  ...desde(6, [
    poli(T9.cotas.map((k, j): V => [T9.x[j]!, -46 + (k - 420)]), "dato"), linea([14, -46], [66, -46], "traza"),
    ...T9.cotas.map((k, j) => ref([T9.x[j]!, 0], [T9.x[j]!, -46 + (k - 420)])), nota([66, -46], "rasante 420", MORADO, 40, 4), nota([14, -36], "perfil por el eje", "#0f172a", 36, 0),
  ]),
];

// 10. carretera curva: curvas de nivel como arcos excéntricos
const arco = (c: V, r: number, e: "fino" | "aux" | "traza" | "eje", a0 = 38, a1 = 142) => circ(c, r, e, a0, a1);
const polar = (c: V, r: number, g: number): V => [c[0] + r * Math.cos((g * Math.PI) / 180), c[1] + r * Math.sin((g * Math.PI) / 180)];
/** Corte de la circunferencia de centro O y radio r con la de centro (cx, 0) y radio R. */
export const corteArcos = (r: number, cx: number, R: number): V => {
  const x = (r * r + cx * cx - R * R) / (2 * cx);
  return [x, Math.sqrt(r * r - x * x)];
};
export const NIVELES10 = [{ k: 430, r: 55, cx: -6, R: 58 }, { k: 425, r: 50, cx: 6, R: 47 }, { k: 415, r: 27.5, cx: -5, R: 30 }, { k: 410, r: 20, cx: 4, R: 19 }] as const;
const F10: El[] = [
  arco([0, 0], 40, "eje"), arco([0, 0], 45, "traza"), arco([0, 0], 35, "traza"), punto([0, 0], "O", 8, 14), ref([0, 0], polar([0, 0], 40, 38)), ref([0, 0], polar([0, 0], 40, 142)),
  ...NIVELES10.flatMap((n) => [arco([n.cx, 0], n.R, "fino", 40, 140), nota(polar([n.cx, 0], n.R, 140), String(n.k), "#475569", -16, 4)]),
  ...desde(2, [nota(polar([0, 0], 45, 90), "R = 45", MORADO, 0, -4), nota(polar([0, 0], 35, 90), "R = 35", MORADO, 0, 14)]),
  ...desde(3, [arco([0, 0], 50, "aux"), arco([0, 0], 55, "aux"), nota(polar([0, 0], 50, 36), "50", AZUL, 8, 4), nota(polar([0, 0], 55, 36), "55", AZUL, 8, 4)]),
  ...desde(4, [arco([0, 0], 27.5, "aux"), arco([0, 0], 20, "aux"), nota(polar([0, 0], 27.5, 36), "27,5", AZUL, 14, 4), nota(polar([0, 0], 20, 36), "20", AZUL, 10, 4)]),
  ...desde(5, [[0, 1], [2, 3]].map((par) => poli(par.map((k) => { const n = NIVELES10[k]!; return corteArcos(n.r, n.cx, n.R); }), "res"))),
  ...desde(5, NIVELES10.map((n) => punto(corteArcos(n.r, n.cx, n.R), String(n.k), 6, -6, VERDE))),
];

export const LAMINAS: Record<string, ExerciseFigure> = {
  "Graduar una recta": figura(F1, "Lámina: graduar la recta AB"),
  "Terreno plano por tres puntos": figura(F3, "Lámina: plano por A, B y C"),
  "Camino con una pendiente dada": figura(F4, "Lámina: recta del 20 % en el plano"),
  "La cota que falta": figura(F5, "Lámina: plano BCD y cota de D"),
  "Cubierta a cuatro aguas": figura(F6, "Lámina: cubierta rectangular"),
  "Medianera y dos pendientes": figura(F7, "Lámina: cubierta con medianera"),
  "Patio con dos pendientes": figura(F8, "Lámina: cubierta con patio"),
  "Desmonte y terraplén en tramo recto": figura(F9, "Lámina: taludes y perfil de la carretera"),
  "Taludes en un tramo curvo": figura(F10, "Lámina: taludes de la carretera en curva"),
};
