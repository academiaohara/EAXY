/** Expresión Gráfica; Tema 3: sistema acotado. Datos, dibujos por pasos y corrección de las láminas. */
import type { Check } from "../uni-inf/tema1";
import { abatido, aleros, coma, cotasNudos, curvas, en, enCurva, girado, limas, pieTalud, plano, recta, vol, volCubierta, type Cubierta, type Terreno, type Via } from "./acotado-geo";
import { angulo, circ, desde, dist, linea, perp, poli, por, punto, recto, ref, suma, texto, unit, resta, type El, type V } from "./diedrico-geo";

export const LEVEL = "Expresión Gráfica; Tema 3";
const MORADO = "#7c3aed", VERDE = "#15803d", AZUL = "#1d4ed8";
const suelo = (x0: number, x1: number, y0: number, y1: number) => poli([vol(x0, y0), vol(x1, y0), vol(x1, y1), vol(x0, y1)], "ref", { cerrado: true, relleno: "#f1f5f9" });

// ── 1. La recta ──
const A1: V = [0, 0], B1: V = [8, 6];
export const R1 = recta(A1, 2, B1, 6);
const N1 = perp(unit(resta(B1, A1)));
const abat1 = (p: V, c: number) => suma(p, por(N1, c));
const M1: V[] = [3, 4, 5].map((c) => R1.en(c));
export const L1_DATOS: El[] = [linea(A1, B1), punto(A1, "A(2)", 8, 16), punto(B1, "B(6)", 8, 4), texto(en(A1, B1, 0.7), "10 m en planta", { dx: 58, dy: 30, size: 15 })];
export const L1_VOL: El[] = [
  suelo(-2, 10, -2, 8),
  ...desde(0, [linea(vol(0, 0), vol(8, 6), "oculta"), punto(vol(0, 0), "a", -8, 16), punto(vol(8, 6), "b", 8, 14)]),
  ...desde(1, [linea(vol(0, 0), vol(0, 0, 2), "aux"), linea(vol(8, 6), vol(8, 6, 6), "aux"), punto(vol(0, 0, 2), "A; cota 2", -8, -6), punto(vol(8, 6, 6), "B; cota 6", -8, -8), linea(vol(0, 0, 2), vol(8, 6, 6), "res")]),
  ...desde(2, [linea(vol(0, 0, 2), vol(8, 6, 2), "traza"), angulo(vol(0, 0, 2), vol(8, 6, 2), vol(8, 6, 6), "pendiente", 80), texto(vol(8, 6, 4), "4 m", { dx: 18, size: 15, color: MORADO })]),
];
export const L1_PASOS: El[] = [
  ...L1_DATOS,
  ...desde(1, [ref(A1, abat1(A1, 2)), ref(B1, abat1(B1, 6)), linea(A1, abat1(A1, 2), "aux"), linea(B1, abat1(B1, 6), "aux"), punto(abat1(A1, 2), "(A)", -6, -4, AZUL), punto(abat1(B1, 6), "(B)", -6, -6, AZUL), recto(A1, B1, abat1(A1, 2))]),
  ...desde(2, [linea(abat1(A1, 2), abat1(B1, 6), "res"), texto(en(abat1(A1, 2), abat1(B1, 6), 0.45), "≈ 10,77 m reales", { dx: -20, dy: -16, color: VERDE, size: 15 })]),
  ...desde(3, M1.flatMap((p, k) => [linea(p, abat1(p, k + 3), "oculta"), punto(p, String(k + 3), 6, 16, MORADO)])),
  ...desde(4, [linea(suma(M1[0]!, por(N1, -1.1)), suma(M1[1]!, por(N1, -1.1)), "traza"), texto(suma(en(M1[0]!, M1[1]!, 0.5), por(N1, -2)), "i = 2,5 m", { color: MORADO, size: 15 })]),
];
// reto
export const A1R: V = [0, 0], B1R: V = [32, 24];
export const RETO1 = { objetivo: en(A1R, B1R, 30 / 40), paso: 1, inicial: 4 };
export function checkR1(p: readonly V[]): Check {
  const s = dist(A1R, p[0]!);
  if (Math.abs(s - 30) < 0.5) return { ok: true, message: "Eso es: 6 m de cota a 5 m de planta por metro son 30 m desde A." };
  if (Math.abs(s - 10) < 0.5) return { ok: false, message: "Has contado desde B. La distancia de 30 m se mide desde A, que tiene cota 3." };
  return { ok: false, message: `Ahí la cota es ${coma(3 + s / 5)} y buscamos la 9. Calcula primero el intervalo.` };
}

// ── 2. El plano ──
export const P2 = { A: [0, 0] as V, B: [40, 0] as V, C: [20, 35] as V, ca: 1, cb: 7, cc: 11 };
export const PL2 = plano(P2.A, 1, P2.B, 7, P2.C, 11);
export const D2: V = recta(P2.A, 1, P2.C, 11).en(7);
const puntos2: El[] = [punto(P2.A, "A(1)", -8, 16), punto(P2.B, "B(7)", 8, 14), punto(P2.C, "C(11)", 8, -6)];
export const L2_DATOS: El[] = [poli([P2.A, P2.B, P2.C], "dato", { cerrado: true }), ...puntos2];
const v2 = (p: V, c: number) => vol(p[0], p[1], c * 2);
const enAB = (c: number) => recta(P2.A, 1, P2.B, 7).en(c), enAC = (c: number) => recta(P2.A, 1, P2.C, 11).en(c), enBC = (c: number) => recta(P2.B, 7, P2.C, 11).en(c);
export const L2_VOL: El[] = [
  suelo(-5, 45, -5, 40),
  poli([vol(0, 0), vol(40, 0), vol(20, 35)], "oculta", { cerrado: true }),
  ...desde(1, [linea(vol(0, 0), v2(P2.A, 1), "ref"), linea(vol(40, 0), v2(P2.B, 7), "ref"), linea(vol(20, 35), v2(P2.C, 11), "ref"),
    poli([v2(P2.A, 1), v2(P2.B, 7), v2(P2.C, 11)], "dato", { cerrado: true, relleno: "#dbeafe" }), punto(v2(P2.A, 1), "A", -8, 4), punto(v2(P2.B, 7), "B", 8, 4), punto(v2(P2.C, 11), "C", 0, -10)]),
  ...desde(2, [3, 5].map((c) => linea(v2(enAB(c), c), v2(enAC(c), c), "traza")).concat([linea(v2(P2.B, 7), v2(D2, 7), "res"), linea(v2(enBC(9), 9), v2(enAC(9), 9), "traza")])),
];
const LMP0: V = suma(P2.A, por(PL2.dir, -14));
const hor2 = (k: number, largo: number): El[] => {
  const p = PL2.pie(LMP0, k);
  return [linea(p, suma(p, por(PL2.dir, largo)), k === 7 ? "res" : "aux"), texto(suma(p, por(PL2.dir, -2.6)), String(k), { dy: 5, size: 14, color: AZUL })];
};
export const L2_PASOS: El[] = [
  ...L2_DATOS,
  ...desde(1, [punto(D2, "D(7)", -16, 16, VERDE), ...[3, 5, 9].map((c) => punto(enAC(c), "", 0, 0, AZUL))]),
  ...desde(2, [linea(D2, P2.B, "res")]),
  ...desde(3, [...hor2(1, 20), ...hor2(3, 28), ...hor2(5, 34), ...hor2(7, 36), ...hor2(9, 30), ...hor2(11, 26)]),
  ...desde(4, [linea(LMP0, PL2.pie(LMP0, 11), "traza"), linea(suma(LMP0, por(PL2.dir, -1)), suma(PL2.pie(LMP0, 11), por(PL2.dir, -1)), "traza"), recto(PL2.pie(LMP0, 7), PL2.pie(LMP0, 11), suma(PL2.pie(LMP0, 7), PL2.dir))]),
];
// reto
export const P2R = { A: [0, 0] as V, B: [50, 0] as V, C: [15, 32] as V };
export function checkR2(p: readonly V[]): Check {
  const s = dist(P2R.A, p[0]!);
  if (Math.abs(s - 30) < 0.5) return { ok: true, message: "Eso es: D tiene cota 9, como C, y CD es una horizontal del plano." };
  if (Math.abs(s - 25) < 0.5) return { ok: false, message: "Ese es el punto medio, de cota 8. El punto que buscas no está en la mitad." };
  return { ok: false, message: `En ese punto AB tiene cota ${coma(3 + s / 5)} y C tiene 9: la línea no es horizontal.` };
}

// ── 3. Recta de pendiente dada en un plano ──
const g3 = girado(12);
const hor3 = (k: number, k0: number, i: number, medio: number, nombre = true): El[] => [
  linea(g3(-medio, i * (k - k0)), g3(medio, i * (k - k0)), "fino"),
  ...(nombre ? [texto(g3(-medio - 1.3, i * (k - k0)), String(k), { dy: 5, size: 14, color: "#475569" })] : []),
];
export const L3_DATOS: El[] = [...[1, 2, 3, 4, 5].flatMap((k) => hor3(k, 2, 3, 11)), punto(g3(0, 0), "P(2)", 8, 18)];
export const L3_PASOS: El[] = [
  ...L3_DATOS,
  ...desde(1, [circ(g3(0, 0), 5, "aux", 12, 192), linea(g3(0, 0), g3(4, 3), "ref"), texto(g3(3.4, 1.2), "r = 5 m", { dx: 16, color: AZUL, size: 15 })]),
  ...desde(2, [punto(g3(4, 3), "Q(3)", -8, -10, VERDE), punto(g3(-4, 3), "R(3)", 4, -13, MORADO)]),
  ...desde(3, [linea(g3(-1.33, -1), g3(12, 9), "res"), punto(g3(8, 6), "4", 8, 4, VERDE), punto(g3(12, 9), "5", 8, 4, VERDE)]),
  ...desde(4, [linea(g3(0, 0), g3(-10.67, 8), "traza"), texto(g3(-10.67, 8), "otra solución", { dx: -16, dy: -28, color: MORADO, size: 15 })]),
];
const v3 = (s: number, t: number) => vol(s, t, t * 0.55);
export const L3_VOL: El[] = [
  suelo(-12, 12, -3, 11),
  poli([v3(-11, -3), v3(11, -3), v3(11, 9), v3(-11, 9)], "fino", { cerrado: true, relleno: "#dbeafe" }),
  ...[0, 3, 6, 9].map((t) => linea(v3(-11, t), v3(11, t), "ref")),
  ...desde(0, [punto(v3(0, 0), "P", -8, 16)]),
  ...desde(1, [linea(v3(0, 0), v3(0, 9), "traza"), texto(v3(0, 9), "máxima pendiente", { dy: -10, color: MORADO, size: 15 })]),
  ...desde(2, [linea(v3(0, 0), v3(10.67, 8), "res"), linea(v3(0, 0), v3(-10.67, 8), "res"), texto(v3(10.67, 8), "20 %", { dx: 24, dy: -6, color: VERDE, size: 15 })]),
];
// reto
export const RETO3: readonly [V, V] = [g3(-14, 6), g3(14, 6)];
export const L3R: El[] = [...[1, 2, 3].flatMap((k) => hor3(k, 1, 6, 15)), punto(g3(0, 0), "P(1)", -6, 18)];
export function checkR3(p: readonly V[]): Check {
  const s = dist(RETO3[0], p[0]!) - 14;
  if (Math.abs(Math.abs(s) - 8) < 0.5) return { ok: true, message: "Eso es: a 10 m de P en planta se sube 1 m, un 10 %. Al otro lado hay otra solución." };
  if (Math.abs(s) < 0.5) return { ok: false, message: "Esa es la de máxima pendiente: 1 m en 6 m, un 16,7 %. Te piden un 10 %." };
  return { ok: false, message: `Ahí la recta mide ${coma(Math.hypot(6, s))} m en planta y sube 1 m: es un ${coma(100 / Math.hypot(6, s), 1)} %.` };
}

// ── 4. Cubierta ──
const rect = (x0: number, y0: number, x1: number, y1: number): V[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const C4: Cubierta = { fuera: rect(0, 0, 18, 12), pend: [0.5, 1, 0.5, 0.5] };
const rotulos4: El[] = [texto([9, 0], "p = 0,5", { dy: 18, size: 15 }), texto([9, 12], "p = 0,5", { dy: -8, size: 15 }), texto([0, 6], "p = 0,5", { dx: -10, anchor: "end", size: 15 }), texto([18, 6], "p = 1", { dx: 10, anchor: "start", size: 15 })];
export const L4_DATOS: El[] = [...aleros(C4), ...rotulos4];
export const L4_VOL: El[] = [...volCubierta(C4, 1.2)];
export const L4_PASOS: El[] = [
  ...L4_DATOS,
  ...desde(1, [linea([0, 2], [18, 2], "aux"), linea([0, 10], [18, 10], "aux"), linea([2, 0], [2, 12], "aux"), linea([17, 0], [17, 12], "aux"), texto([9, 2], "cota 1", { dy: -5, color: AZUL, size: 14 })]),
  ...desde(2, [...limas(C4, "dato", (x) => x.tipo === "limatesa"), punto([2, 2], "", 0, 0, AZUL), punto([17, 2], "", 0, 0, AZUL), punto([2, 10], "", 0, 0, AZUL), punto([17, 10], "", 0, 0, AZUL)]),
  ...desde(3, limas(C4, "res", (x) => x.tipo === "cumbrera")),
  ...desde(4, cotasNudos(C4, 0, -9)),
];
// reto
export const C4R: Cubierta = { fuera: rect(0, 0, 24, 12), pend: [1, 0.5, 1, 1] };
export function checkR4(p: readonly V[]): Check {
  const [a, b] = [...p].sort((x, y) => x[0] - y[0]) as [V, V];
  const es = (q: V, u: number) => Math.abs(q[0] - u) < 0.1 && Math.abs(q[1] - 6) < 0.1;
  if (es(a, 6) && es(b, 12)) return { ok: true, message: "Eso es: la cumbrera va a cota 6, y el faldón de menos pendiente la acorta por la derecha." };
  if (es(a, 6) && es(b, 18)) return { ok: false, message: "A la derecha la pendiente es la mitad: su intervalo es el doble y ese faldón llega más lejos." };
  if (Math.abs(a[1] - 6) > 0.1 || Math.abs(b[1] - 6) > 0.1) return { ok: false, message: "Los faldones largos son iguales: la cumbrera va justo entre sus dos aleros." };
  return { ok: false, message: "La altura está bien. Revisa hasta dónde llega cada faldón corto con su intervalo." };
}

// ── 5. Cubierta con patio ──
export const C5: Cubierta = { fuera: rect(0, 0, 24, 20), pend: [1, 1, 1, 1], patio: rect(8, 6, 16, 14), pendPatio: [1, 1, 1, 1] };
export const L5_DATOS: El[] = [...aleros(C5), texto([12, 10], "patio", { size: 16, dy: 5 }), texto([12, 0], "p = 1 en todos los aleros", { dy: 20, size: 15 })];
export const L5_VOL: El[] = volCubierta(C5, 1, 2);
const abat5 = abatido(C5, 0);
export const L5_PASOS: El[] = [
  ...L5_DATOS.slice(0, 3),
  ...desde(1, [poli(rect(2, 2, 22, 18), "aux", { cerrado: true }), poli(rect(6, 4, 18, 16), "aux", { cerrado: true }), texto([12, 2], "cota 2", { dy: 14, color: AZUL, size: 14 })]),
  ...desde(2, limas(C5, "dato", (x) => x.tipo !== "cumbrera")),
  ...desde(3, [...limas(C5, "res", (x) => x.tipo === "cumbrera"), ...cotasNudos(C5, 3, -4).filter((e) => e.k === "p" && e.a[0] <= 6 && e.a[1] <= 6)]),
  ...desde(4, [...abat5.bordes.map(([a, b]) => linea(a, b, "traza")), texto([12, -2.4], "verdadera forma", { color: MORADO, size: 15, dy: 4 })]),
];
// reto
const P5: V = [22, 8];
export const RETO5: readonly [V, V] = [[22, 0], [22, -16]];
export const L5R: El[] = [
  poli([[0, 0], [30, 0], P5, [8, 8]], "dato", { cerrado: true, relleno: "#dbeafe" }), punto(P5, "P; cota 6", 8, -6), punto([8, 8], "Q; cota 6", -8, -6),
  texto([8, 0], "alero; cota 0", { dy: -8, size: 15 }), linea([15, 0], [15, 8], "oculta"), texto([15, 4], "8 m en planta", { dx: 8, anchor: "start", size: 15 }),
  linea(P5, [22, -16], "ref"), texto([10, 4], "75 %", { size: 16 }),
];
export function checkR5(p: readonly V[]): Check {
  const s = -p[0]![1];
  if (Math.abs(s - 10) < 0.5) return { ok: true, message: "Eso es: sobre el faldón hay √(8² + 6²) = 10 m desde el alero hasta P." };
  if (Math.abs(s - 8) < 0.5) return { ok: false, message: "Has copiado la medida de la planta. El faldón está inclinado y mide más." };
  if (Math.abs(s - 6) < 0.5) return { ok: false, message: "6 m es la altura, no lo que hay sobre el faldón." };
  if (Math.abs(s - 14) < 0.5) return { ok: false, message: "La planta y la altura no se suman: son los catetos de un triángulo." };
  return { ok: false, message: `Has puesto (P) a ${coma(s)} m del alero. Calcula la hipotenusa con 8 m de planta y 6 m de altura.` };
}

// ── 6. Carretera ──
export const T6: Terreno = { cotas: [265, 270, 275, 280, 285, 290, 295], x: [10, 24, 36, 46, 56, 68, 84], forma: (v) => (v * v) / 60, v0: -20, v1: 20 };
export const V6: Via = { z: 280, ancho: 8, desmonte: 1.25, terraplen: 1.25 };
const via = (x0: number, x1: number, a: number): El[] => [linea([x0, a], [x1, a], "traza"), linea([x0, -a], [x1, -a], "traza"), linea([x0 - 2, 0], [x1 + 2, 0], "eje")];
export const L6_DATOS: El[] = [...curvas(T6), ...via(2, 100, 4), texto([100, 4], "cota 280", { dy: -6, anchor: "end", size: 14, color: MORADO })];
/** Dos secciones de la calzada: a la izquierda se excava y a la derecha se rellena. */
export const L6_VOL: El[] = [
  ...desde(0, [linea([0, 8], [16, 8], "traza"), linea([30, 8], [46, 8], "traza"), texto([8, 8], "calzada", { dy: 18, size: 15, color: MORADO }), texto([38, 8], "calzada", { dy: -10, size: 15, color: MORADO })]),
  ...desde(1, [poli([[-6, 14], [-2, 15], [20, 18], [25.5, 19.1]], "dato"), poli([[0, 8], [-5, 14.25]], "res"), poli([[16, 8], [24.76, 18.95]], "res"), texto([8, 17], "terreno", { dy: -8, size: 15 }), texto([8, 2], "desmonte", { size: 17, color: VERDE })]),
  ...desde(2, [poli([[25, 2.4], [30, 1.6], [46, 0], [53.5, -0.75]], "dato"), poli([[30, 8], [25.46, 2.33]], "res"), poli([[46, 8], [52.96, -0.7]], "res"), texto([38, -4], "terraplén", { size: 17, color: VERDE })]),
];
const norte = pieTalud(T6, V6, 1), sur = pieTalud(T6, V6, -1);
const horizontalesTalud: El[] = [1, 2, 3].flatMap((k) => {
  const d = 4 + 4 * k;
  return [linea([2, d], [100, d], "aux"), linea([2, -d], [100, -d], "aux")];
});
/** Perfil longitudinal por el eje, debajo de la planta (la altura, al doble). */
const perfil: El[] = [
  poli(T6.cotas.map((k, j): V => [T6.x[j]!, -52 + (k - 280) * 0.8]), "dato"),
  linea([10, -52], [84, -52], "traza"),
  ...T6.cotas.map((k, j) => ref([T6.x[j]!, 0], [T6.x[j]!, -52 + (k - 280) * 0.8])),
  texto([86, -52], "rasante 280", { anchor: "start", size: 14, color: MORADO, dy: 4 }),
  texto([10, -40], "perfil por el eje", { anchor: "start", size: 15 }),
];
export const L6_PASOS: El[] = [
  ...L6_DATOS,
  ...desde(1, [punto(enCurva(T6, 280, 4), "", 0, 0, VERDE), punto(enCurva(T6, 280, -4), "", 0, 0, VERDE), texto(enCurva(T6, 280, -4), "paso", { dy: -4, dx: 22, size: 15, color: VERDE })]),
  ...desde(2, horizontalesTalud),
  ...desde(3, [...norte, ...sur].filter((x) => x.k !== 280).map((x) => punto(x.p, "", 0, 0, VERDE))),
  ...desde(4, [poli(norte.map((x) => x.p), "res"), poli(sur.map((x) => x.p), "res")]),
  ...desde(5, perfil),
];
// reto
export const T6R: Terreno = { cotas: [270, 275, 280, 285, 290], x: [16, 28, 40, 52, 64], forma: (v) => (v * v) / 24, v0: -16, v1: 16 };
export const RETO6 = { norte: [[0, 12], [84, 12]] as const, sur: [[0, -12], [84, -12]] as const };
export const L6R: El[] = [
  ...curvas(T6R), ...via(0, 84, 4), texto([0, 0], "280", { dx: -8, dy: 5, anchor: "end", size: 15, color: MORADO }),
  linea(RETO6.norte[0], RETO6.norte[1], "aux"), linea(RETO6.sur[0], RETO6.sur[1], "aux"),
  texto([0, 12], "talud 290", { dx: -8, dy: 5, anchor: "end", size: 15, color: AZUL }), texto([0, -12], "talud 270", { dx: -8, dy: 5, anchor: "end", size: 15, color: AZUL }),
];
export function checkR6(p: readonly V[]): Check {
  const [n, s] = p as [V, V];
  const okN = Math.abs(n[0] - 70) < 0.5, okS = Math.abs(s[0] - 22) < 0.5;
  if (okN && okS) return { ok: true, message: "Eso es: cada horizontal del talud corta a la curva de nivel de su misma cota." };
  if (okN) return { ok: false, message: "El desmonte está bien. En el terraplén, lleva el punto a la curva 270." };
  if (okS) return { ok: false, message: "El terraplén está bien. En el desmonte, lleva el punto a la curva 290." };
  return { ok: false, message: "Ningún punto está aún sobre la curva de su cota. Sigue cada horizontal hasta la curva del mismo número." };
}