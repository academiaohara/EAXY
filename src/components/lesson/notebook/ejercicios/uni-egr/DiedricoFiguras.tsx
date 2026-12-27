/** Láminas de los ejercicios del tema 2: los puntos del espacio [x, alejamiento, cota] y el trazado de cada paso. */
import {
  angulo, cambio, circ, desde, elipse, linea, poli, proy, punto, recto, ref, segmento, texto, tierra, type El, type V3,
} from "../../uni-egr/diedrico-geo";
import { ochoPuntos } from "../../uni-egr/tema2";

const AZUL = "#2563eb", VERDE = "#059669", MORADO = "#7c3aed";
const vm = (a: readonly [number, number], t: string, dx = 0, dy = 0) => texto(a, t, { dx, dy, color: VERDE });

export const E = {
  vientos: { M: [40, 30, 60] as V3, P: [20, 45, 0] as V3, Q: [67, 66, 0] as V3 },
  ramal: { A: [0, 70, 30] as V3, B: [80, 10, 30] as V3, P: [58, 64, 46] as V3, Q: [40, 40, 30] as V3 },
  rampa: { A: [10, 40, 10] as V3, B: [42, 16, 40] as V3 },
  placa: { A: [72, 44, 50] as V3, B: [40, 20, 50] as V3, C: [14, 38, 10] as V3, D: [46, 62, 10] as V3, F: [22, 44, 10] as V3 },
  codo: { A: [10, 20, 10] as V3, B: [34, 44, 42] as V3, C: [76, 26, 18] as V3, H: [90, 20, 10] as V3 },
  cara: { A: [20, 50, 10] as V3, B: [60, 50, 10] as V3, C: [32, 26, 42] as V3, D: [72, 26, 42] as V3 },
  pliegue: { A: [0, 70, 20] as V3, B: [32, 46, 20] as V3, C: [17.6, 26.8, 52] as V3, D: [53.6, 74.8, 35] as V3 },
  agujero: { d: 28, alfa: 60, centro: 18, ancho: 36 },
  conducto: { alto: 24, fondo: 36, abajo: 80, arriba: 48, corte: 36 },
  cono: { D: 36, d: 24, tronco: 24 },
};

const vientos: El[] = [
  ...desde(0, [tierra(2, 98), linea([40, 0], [40, 60], "fino"), segmento(E.vientos.M, E.vientos.P), segmento(E.vientos.M, E.vientos.Q), proy(E.vientos.M, "M"), proy(E.vientos.P, "P", -7), ref([67, -66], [67, 0]), punto([67, 0], "Q''", -5, 17), punto([67, -66], "Q'", 7, 15)]),
  ...desde(1, [linea([40, -16], [40, 70], "eje"), texto([40, 70], "eje e", { dy: -4, size: 14 })]),
  ...desde(2, [circ([40, -30], 25, "aux", 180, 216.87), circ([40, -30], 45, "aux", 306.87, 360), linea([40, -30], [15, -30], "aux"), linea([40, -30], [85, -30], "aux"),
    punto([15, -30], "P'1", -6, -8, AZUL), punto([85, -30], "Q'1", 6, -8, AZUL)]),
  ...desde(3, [ref([15, -30], [15, 0]), ref([85, -30], [85, 0]), punto([15, 0], "P''1", -6, 17, AZUL), punto([85, 0], "Q''1", 6, 17, AZUL)]),
  ...desde(4, [linea([40, 60], [15, 0], "res"), linea([40, 60], [85, 0], "res"), vm([27.5, 30], "65", -14), vm([62.5, 30], "75", 16)]),
  ...desde(5, [angulo([15, 0], [40, 0], [40, 60], "67,4°", 20), angulo([85, 0], [40, 0], [40, 60], "53,1°", 16)]),
];
const ramal: El[] = [
  ...desde(0, [tierra(-4, 92), segmento(E.ramal.A, E.ramal.B), proy(E.ramal.A, "A", -7), proy(E.ramal.B, "B"), proy(E.ramal.P, "P")]),
  ...desde(1, [linea([58, -64], [40, -40], "res"), punto([40, -40], "Q'", -7, -5), recto([40, -40], [58, -64], [80, -10])]),
  ...desde(2, [ref([40, -40], [40, 30]), punto([40, 30], "Q''", -7, 15), linea([58, 46], [40, 30], "res")]),
  ...desde(3, [circ([40, -40], 30, "aux", 306.87, 360), linea([40, -40], [70, -40], "aux"), punto([70, -40], "P'1", 7, -6, AZUL), ref([70, -40], [70, 46]),
    linea([58, 46], [70, 46], "aux"), punto([70, 46], "P''1", 8, -5, AZUL)]),
  ...desde(4, [linea([40, 30], [70, 46], "res"), vm([59, 36], "34", 12, 8)]),
];
const rampa: El[] = [
  ...desde(0, [tierra(4, 56), segmento(E.rampa.A, E.rampa.B), proy(E.rampa.A, "A", -7), proy(E.rampa.B, "B")]),
  ...desde(1, [cambio([66, -16.75], [15, -55], ["H", "V1"])]),
  ...desde(2, [ref([10, -40], [25, -60]), ref([42, -16], [75, -60]), punto([25, -60], "A''1", 0, 17, AZUL), punto([75, -60], "B''1", 6, 15, AZUL), linea([25, -60], [75, -60], "res"), vm([57, -60], "50", 0, -7)]),
  ...desde(3, [linea([25, -60], [8.33, -60], "fino"), linea([8.33, -60], [19, -52], "fino"), angulo([8.33, -60], [25, -60], [19, -52], "36,9°", 26)]),
  ...desde(4, [cambio([90, -40], [90, -80], ["V1", "H2"]), linea([75, -60], [105, -60], "ref"), punto([105, -60], "A2 = B2", 0, -9, VERDE), texto([97.5, -60], "15", { dy: 16, size: 14 })]),
];
const placa: El[] = [
  ...desde(0, [tierra(0, 82), poli([[72, 50], [40, 50], [14, 10], [46, 10]], "dato", { cerrado: true }), poli([[72, -44], [40, -20], [14, -38], [46, -62]], "dato", { cerrado: true }),
    proy(E.placa.A, "A"), ref([40, -20], [40, 50]), punto([40, 50], "B''"), punto([40, -20], "B'", 7, -8), proy(E.placa.C, "C", -7), proy(E.placa.D, "D")]),
  ...desde(1, [linea([72, -44], [40, -20], "traza"), texto([60, -28], "h'", { dx: 8, color: MORADO })]),
  ...desde(2, [linea([40, -20], [22, -44], "res"), recto([40, -20], [72, -44], [22, -44]), punto([22, -44], "F'", -7, 14), ref([22, -44], [22, 10]), punto([22, 10], "F''", -2, 16), linea([40, 50], [22, 10], "res")]),
  ...desde(3, [linea([40, -52], [40, 62], "eje"), circ([40, -20], 30, "aux", 180, 233.13), linea([40, -20], [10, -20], "aux"), punto([10, -20], "F'1", -6, -7, AZUL), ref([10, -20], [10, 10]),
    linea([22, 10], [10, 10], "aux"), punto([10, 10], "F''1", -6, 16, AZUL)]),
  ...desde(4, [linea([10, 10], [40, 50], "res"), angulo([10, 10], [30, 10], [40, 50], "53,1°", 22)]),
];
const codo: El[] = [
  ...desde(0, [tierra(0, 100), linea([10, 10], [34, 42]), linea([34, 42], [76, 18]), linea([10, -20], [34, -44]), linea([34, -44], [76, -26]),
    proy(E.codo.A, "A", -7), ref([34, -44], [34, 42]), punto([34, 42], "B''"), punto([34, -44], "B'", -9, 4), proy(E.codo.C, "C")]),
  ...desde(1, [linea([10, 10], [90, 10], "aux"), linea([76, 18], [90, 10], "fino"), linea([76, -26], [90, -20], "fino"), ref([90, 10], [90, -20]), punto([90, 10], "H''", 7, 4), punto([90, -20], "H'", 7, -4)]),
  ...desde(2, [linea([2, -20], [96, -20], "traza"), linea([34, -20], [34, -44], "aux"), punto([34, -20], "O", -6, -7), recto([34, -20], [34, -44], [90, -20])]),
  ...desde(3, [linea([34, -44], [66, -44], "aux"), linea([34, -20], [66, -44], "aux"), texto([52, -44], "32", { dy: -5, size: 14 }), texto([52, -32], "R = 40", { dx: 14, size: 14, color: AZUL })]),
  ...desde(4, [circ([34, -20], 40, "aux", 270, 323.13), linea([34, -44], [34, -60], "aux"), punto([34, -60], "(B)", -8, 12, VERDE), linea([34, -60], [90, -20], "aux"), ref([76, -26], [76, -30]),
    punto([76, -30], "(C)", 8, 23, VERDE), poli([[10, -20], [34, -60], [76, -30]], "res")]),
  ...desde(5, [angulo([34, -60], [10, -20], [76, -30], "85,4°", 14)]),
];
const cara: El[] = [
  ...desde(0, [tierra(8, 84), poli([[20, 10], [60, 10], [72, 42], [32, 42]], "dato", { cerrado: true }), poli([[20, -50], [60, -50], [72, -26], [32, -26]], "dato", { cerrado: true }),
    proy(E.cara.A, "A", -7), proy(E.cara.B, "B"), proy(E.cara.C, "C", -7), proy(E.cara.D, "D")]),
  ...desde(1, [linea([8, -50], [84, -50], "traza"), texto([84, -50], "charnela", { dx: 6, dy: 4, color: MORADO, size: 14, anchor: "start" })]),
  ...desde(2, [linea([32, -26], [32, -50], "aux"), punto([32, -50], "O", -6, 14), linea([32, -26], [64, -26], "aux"), linea([32, -50], [64, -26], "aux"), texto([50, -38], "R = 40", { dx: 18, size: 14, color: AZUL })]),
  ...desde(3, [circ([32, -50], 40, "aux", 270, 396.87), linea([32, -50], [32, -90], "aux"), ref([72, -26], [72, -90]), punto([32, -90], "(C)", -7, 13, VERDE), punto([72, -90], "(D)", 7, 13, VERDE)]),
  ...desde(4, [poli([[20, -50], [60, -50], [72, -90], [32, -90]], "res", { cerrado: true }), angulo([20, -50], [60, -50], [32, -90], "73,3°", 18)]),
];
const pliegue: El[] = [
  ...desde(0, [tierra(-8, 60), poli([[0, 20], [32, 20], [17.6, 52]], "fino", { cerrado: true }), poli([[0, 20], [32, 20], [53.6, 35]], "fino", { cerrado: true }), linea([0, 20], [32, 20]),
    poli([[0, -70], [32, -46], [17.6, -26.8]], "fino", { cerrado: true }), poli([[0, -70], [32, -46], [53.6, -74.8]], "fino", { cerrado: true }), linea([0, -70], [32, -46]),
    proy(E.pliegue.A, "A", -7), proy(E.pliegue.B, "B"), proy(E.pliegue.C, "C", -7), proy(E.pliegue.D, "D")]),
  ...desde(1, [cambio([93, -52], [47, 9], ["H", "V1"]), recto([68, -19], [32, -46], [47, 9])]),
  ...desde(2, [ref([0, -70], [84, -7]), punto([84, -7], "A1 = B1", -4, -8, AZUL)]),
  ...desde(3, [ref([17.6, -26.8], [95.2, 31.4]), ref([53.6, -74.8], [117.6, -26.8]), linea([84, -7], [95.2, 31.4], "res"), linea([84, -7], [117.6, -26.8], "res"),
    punto([95.2, 31.4], "C1", 8, -5, VERDE), punto([117.6, -26.8], "D1", 8, 4, VERDE)]),
  ...desde(4, [angulo([84, -7], [95.2, 31.4], [117.6, -26.8], "104,25°", 20)]),
];
const C2 = [-9, 15.59] as const, C1 = [-9, -30] as const;
const OCHO = ochoPuntos(14, 60, [C2[0], C2[1]], [C1[0], C1[1]], [-48, -30]);
// La cara sube hacia la izquierda: en alzado, los puntos van al otro lado.
const alzadoOcho = OCHO.map((p) => [2 * C2[0] - p.alzado[0], p.alzado[1]] as const);
const agujero: El[] = [
  ...desde(0, [tierra(-66, 40), linea([0, 0], [28, 0]), linea([0, 0], [-18, 31.18]), punto(C2, "C''", 8, -4), angulo([0, 0], [28, 0], [-18, 31.18], "120°", 14),
    poli([[0, -12], [28, -12], [28, -48], [0, -48]], "dato", { cerrado: true }), linea([0, -12], [-9, -12]), linea([0, -48], [-9, -48]), elipse(C1, 9, 18, "dato", 90, 270),
    punto(C1, "C'", 8, -5), ref(C2, C1)]),
  ...desde(1, [linea([-2, 3.47], [-16, 27.71], "res"), texto([-16, 27.71], "28", { dx: -14, color: VERDE })]),
  ...desde(2, [linea([-9, -16], [-9, -44], "res"), texto([-9, -48], "eje mayor 28", { dy: 17, size: 14, color: VERDE })]),
  ...desde(3, [ref([-2, 3.47], [-2, -30]), ref([-16, 27.71], [-16, -30]), linea([-16, -30], [-2, -30], "res"), texto([14, -30], "eje menor 14", { dy: 5, size: 13, color: VERDE })]),
  ...desde(4, [circ([-48, -30], 14, "fino"), ...OCHO.flatMap((p, k) => [punto(p.abatido, String(k + 1), k > 2 && k < 6 ? -5 : 5, k > 4 ? 13 : -4), ref(p.abatido, p.planta),
    punto(p.planta, "", 0, 0, VERDE), punto(alzadoOcho[k]!, "", 0, 0, AZUL)])]),
  ...desde(5, [elipse(C1, 7, 14, "res")]),
];
const PIEZAS = [100, 124, 160, 184, 220] as const;
const ARRIBA = [44, 28, 28, 44, 44], ABAJO = [36, 20, 20, 36, 36];
const conducto: El[] = [
  ...desde(0, [poli([[0, 0], [80, 0], [64, 24], [16, 24]], "dato", { cerrado: true }), poli([[0, -12], [80, -12], [80, -48], [0, -48]], "dato", { cerrado: true }),
    linea([16, -12], [16, -48]), linea([64, -12], [64, -48]), texto([53, 24], "48", { dy: -7, size: 14 }), texto([58, 0], "80", { dy: 15, size: 14 }), texto([40, -48], "fondo 36", { dy: 17, size: 14 })]),
  ...desde(1, [linea([36, -6], [36, 34], "traza"), texto([36, 34], "sección", { dy: -6, size: 14, color: MORADO }), punto([36, 0], "1", -6, 15), punto([36, 24], "2", -6, -5)]),
  ...desde(2, [linea([94, 0], [226, 0], "traza"), ...PIEZAS.flatMap((u, k) => [linea([u, -42], [u, 50], "ref"), punto([u, 0], String((k % 4) + 1), 5, -5, MORADO)]),
    texto([112, 0], "24", { dy: 15, size: 14 }), texto([142, 0], "36", { dy: 15, size: 14 }), texto([172, 0], "24", { dy: 15, size: 14 }), texto([202, 0], "36", { dy: 15, size: 14 })]),
  ...desde(3, [...PIEZAS.map((u, k) => punto([u, ARRIBA[k]!], "", 0, 0, AZUL)), texto([100, 44], "44", { dy: -7, size: 14 }), texto([124, 28], "28", { dy: -7, size: 14 })]),
  ...desde(4, [...PIEZAS.map((u, k) => punto([u, -ABAJO[k]!], "", 0, 0, AZUL)), texto([100, -36], "36", { dy: 16, size: 14 }), texto([124, -20], "20", { dy: 16, size: 14 })]),
  ...desde(5, [poli([...PIEZAS.map((u, k) => [u, ARRIBA[k]!] as const), ...PIEZAS.map((u, k) => [u, -ABAJO[k]!] as const).reverse()], "res", { cerrado: true })]),
];
const cono: El[] = [
  ...desde(0, [poli([[0, 0], [36, 0], [30, 23.24], [6, 23.24]], "dato", { cerrado: true }), linea([18, -5], [18, 76], "eje"), texto([18, 0], "Ø36", { dy: 17, size: 14 }), texto([18, 23.24], "Ø24", { dy: -6, size: 14 }),
    texto([33, 11], "24", { dx: 8, size: 14 })]),
  ...desde(1, [poli([[6, 23.24], [18, 69.71], [30, 23.24]], "aux"), punto([18, 69.71], "V", 7, -3), texto([28, 46], "g = 72", { dx: 8, size: 14, anchor: "start" })]),
  ...desde(2, [linea([130, 69.71], [79.09, 18.8]), linea([130, 69.71], [180.91, 18.8]), punto([130, 69.71], "V", 7, -3), angulo([130, 69.71], [79.09, 18.8], [180.91, 18.8], "90°", 24)]),
  ...desde(3, [circ([130, 69.71], 72, "res", 225, 315), circ([130, 69.71], 48, "res", 225, 315), linea([96.06, 35.77], [79.09, 18.8], "res"), linea([163.94, 35.77], [180.91, 18.8], "res"),
    texto([180.91, 18.8], "R 72", { dy: 18, size: 14 }), texto([163.94, 35.77], "R 48", { dx: 10, size: 14, anchor: "start" })]),
  ...desde(4, [linea([79.09, 18.8], [180.91, 18.8], "aux"), texto([130, 18.8], "cuerda 101,8", { dy: 16, size: 14, color: AZUL })]),
];

export const LAMINAS: readonly { els: El[]; label: string }[] = [
  { els: vientos, label: "Mástil y dos vientos en alzado y planta" },
  { els: ramal, label: "Ramal perpendicular a una tubería horizontal" },
  { els: rampa, label: "Cambios de plano de la rampa AB" },
  { els: placa, label: "Placa ABCD y el giro de su línea de máxima pendiente" },
  { els: codo, label: "Abatimiento de la tubería acodada ABC" },
  { els: cara, label: "Abatimiento de la cara ABDC" },
  { els: pliegue, label: "Chapa plegada y cambio de plano que pone la arista de punta" },
  { els: agujero, label: "Agujero en la cara inclinada de una chapa plegada" },
  { els: conducto, label: "Conducto rectangular y su desarrollo" },
  { els: cono, label: "Tronco de cono y su desarrollo" },
];
