/** Expresión Gráfica; Tema 2: diédrico, medir y desarrollar. Dibujos de las lecciones (como datos) y corrección de los retos. */
import type { Check } from "../uni-inf/tema1";
import {
  alz, angulo, cambio, circ, desde, elipse, linea, pla, poli, proy, punto, recto, ref, segmento, texto, tierra, type El, type V, type V3,
} from "./diedrico-geo";

export const LEVEL = "Expresión Gráfica; Tema 2";
const num = (x: number) => String(x).replace("-", "−").replace(".", ",");
const triangulo = (a: V3, b: V3, c: V3, e: "dato" | "fino" = "dato"): El[] => [
  poli([alz(a), alz(b), alz(c)], e, { cerrado: true }),
  poli([pla(a), pla(b), pla(c)], e, { cerrado: true }),
];

// ── 1. Longitud por giro ──
const M: V3 = [32, 20, 30], A1: V3 = [0, 44, 0];
export const B1_CORTA: El[] = [
  ...desde(0, [tierra(-6, 100), segmento(A1, M), proy(A1, "A", -7), proy(M, "M")]),
  ...desde(1, [linea([38, 0], [38, 30], "aux"), texto([38, 15], "30 de cota", { dx: 6, anchor: "start" }), texto([16, -32], "40 en planta", { dx: 14, dy: 14, anchor: "start" })]),
  ...desde(2, [poli([[60, -40], [100, -40], [100, -10]], "aux", { cerrado: true }), linea([60, -40], [100, -10], "res"),
    texto([80, -40], "40", { dy: 18 }), texto([100, -25], "30", { dx: 14 }), texto([76, -22], "AM = 50", { dx: -18 })]),
];
export const B1_GIRO: El[] = [
  ...desde(0, [tierra(-20, 56), segmento(A1, M), proy(A1, "A", -7), proy(M, "M"), linea([32, -28], [32, 42], "eje"), texto([32, 42], "eje e", { dy: -6 })]),
  ...desde(1, [circ(pla(M), 40, "aux", 180, 216.87), linea(pla(M), [-8, -20], "aux"), punto([-8, -20], "A'1", -7, -8, "#2563eb")]),
  ...desde(2, [ref([-8, -20], [-8, 0]), linea([0, 0], [-8, 0], "aux"), punto([-8, 0], "A''1", -7, -8, "#2563eb")]),
  ...desde(3, [linea([-8, 0], [32, 30], "res"), angulo([-8, 0], [32, 0], [32, 30], "36,9°", 30), texto([10, 19], "50", { dx: -10, color: "#059669" })]),
];
export const R1 = { inicial: [54, 0] as V, paso: 2, M: [30, 15, 30] as V3, A: [54, 47, 0] as V3 };
export function checkR1([u, v]: V): Check {
  if (v !== 0) return { ok: false, message: "En un giro de eje vertical cada punto se mueve en horizontal: la cota de A no cambia." };
  const d = Math.abs(u - 30);
  if (d === 40) return { ok: true, message: "Eso es: el radio es M′A′ = 40 y ahora M″A″1 = 50 está en verdadera magnitud." };
  if (d === 24) return { ok: false, message: "Ahí A″ sigue sin girar: estás a 24 del eje, lo que se ve de frente." };
  return { ok: false, message: `Has llevado A″1 a ${num(d)} del eje. El radio del giro es la longitud M′A′ de la planta: mídela en diagonal.` };
}

// ── 2. Distancia de un punto a una recta ──
const RA: V3 = [0, 10, 20], RB: V3 = [80, 70, 20], P: V3 = [58, 16, 60], Q: V3 = [40, 40, 20];
export const B2_RECTO: El[] = [
  ...desde(0, [tierra(-6, 96), segmento(RA, RB), proy(P, "P"), texto(alz(RB), "r''", { dx: 14 }), texto(pla(RB), "r'", { dx: 14 })]),
  ...desde(1, [linea(pla(P), pla(Q), "res"), recto(pla(Q), pla(P), pla(RB)), punto(pla(Q), "Q'", -8, 14)]),
  ...desde(2, [ref(pla(Q), alz(Q)), punto(alz(Q), "Q''", -8, 15), linea(alz(P), alz(Q), "res")]),
];
export const B2_VM: El[] = [
  ...desde(0, [tierra(-6, 96), segmento(RA, RB, "fino"), segmento(P, Q), proy(P, "P"), proy(Q, "Q", -7)]),
  ...desde(1, [circ(pla(Q), 30, "aux", 0, 53.13), linea(pla(Q), [70, -40], "aux"), punto([70, -40], "P'1", 7, 14, "#2563eb")]),
  ...desde(2, [ref([70, -40], [70, 60]), linea(alz(P), [70, 60], "aux"), punto([70, 60], "P''1", 7, -7, "#2563eb")]),
  ...desde(3, [linea([40, 20], [70, 60], "res"), texto([58, 36], "50", { dx: 16, color: "#059669" })]),
];
export const R2 = { inicial: [20, -45] as V, paso: 5, a: [0, -60] as V, b: [80, 0] as V, p: [64, -62] as V };
export function checkR2([u, v]: V): Check {
  if (u * 3 - (v + 60) * 4 !== 0) return { ok: false, message: "Q es un punto de la tubería: Q′ tiene que quedar encima de r′." };
  if (u === 40 && v === -30) return { ok: true, message: "Eso es: P′Q′ forma 90° con r′, y como r es horizontal ese ángulo recto es el de verdad." };
  return { ok: false, message: "Q′ está en la tubería, pero P′Q′ no es perpendicular a r′. Busca el ángulo recto en la planta." };
}

// ── 3. Cambio de plano ──
export const B3_RECTA: El[] = [
  ...desde(0, [tierra(0, 70), segmento([10, 15, 10], [34, 47, 40]), proy([10, 15, 10], "A", -7), proy([34, 47, 40], "B", -7)]),
  ...desde(1, [cambio([24, 8], [56, -35], ["H", "V1"]), texto([56, -35], "paralela a r'", { dx: 8, dy: 8, anchor: "start", size: 14 })]),
  ...desde(2, [ref([10, -15], [38, 6]), ref([34, -47], [86, -8]), recto([30, 0], [38, 6], [56, -35])]),
  ...desde(3, [punto([38, 6], "A''1", 6, -8, "#2563eb"), punto([86, -8], "B''1", 7, -7, "#2563eb"), linea([38, 6], [86, -8], "res"),
    texto([62, -1], "verdadera magnitud", { dy: -10, color: "#059669", size: 14 })]),
];
export const B3_PUNTA: El[] = [
  ...desde(0, [cambio([24, 8], [56, -35], ["H", "V1"]), linea([10, -15], [34, -47]), linea([38, 6], [86, -8]), ref([10, -15], [38, 6]), ref([34, -47], [86, -8]),
    punto([10, -15], "A'", -7, 4), punto([34, -47], "B'", -7, 12), punto([38, 6], "A''1", -4, -9), punto([86, -8], "B''1", -4, -9)]),
  ...desde(1, [cambio([94.8, -31.4], [106, 7], ["V1", "H2"]), recto([100.4, -12.2], [86, -8], [106, 7])]),
  ...desde(2, [linea([86, -8], [124.4, -19.2], "ref"), punto([124.4, -19.2], "A2 = B2", 0, 20, "#059669"), texto([112, -15.6], "25", { dy: -8 }),
    texto([24, -5], "25", { dx: -6, dy: -4 })]),
];
/** Placa ABC con AB horizontal: el cambio perpendicular a AB la pone de canto. */
export const B3_CANTO: El[] = [
  ...desde(0, [tierra(-4, 70), triangulo([0, 70, 20], [32, 46, 20], [17.6, 26.8, 52]), proy([0, 70, 20], "A", -7), proy([32, 46, 20], "B"), proy([17.6, 26.8, 52], "C")]),
  ...desde(1, [cambio([81.2, -36.6], [44, 13], ["H", "V1"]), recto([68, -19], [32, -46], [44, 13])]),
  ...desde(2, [ref([0, -70], [84, -7]), ref([17.6, -26.8], [95.2, 31.4]), punto([84, -7], "A1 = B1", 7, 12, "#2563eb"), punto([95.2, 31.4], "C1", 7, -6, "#2563eb")]),
  ...desde(3, [linea([84, -7], [95.2, 31.4], "res"), angulo([84, -7], [69.6, 12.2], [95.2, 31.4], "53,1°", 24), texto([95.2, 31.4], "plano de canto", { dx: 8, dy: 16, anchor: "start", color: "#059669", size: 14 })]),
];
export const R3 = { inicial: [56, -38] as V, paso: 2 };
export function checkR3([u, v]: V): Check {
  if ((u - 40) * 3 - (v + 50) * 4 !== 0) return { ok: false, message: "La línea de referencia sale de B′ perpendicular a la nueva línea de tierra: B″1 está sobre ella." };
  const cota = (u - 40) * 0.8 + (v + 50) * 0.6 - 20;
  if (cota === 30) return { ok: true, message: "Eso es: desde la nueva línea se lleva la cota de B, 30. Ahora A″1B″1 mide la longitud real." };
  if (cota < 0) return { ok: false, message: "La nueva vista se levanta al otro lado de la línea: allí se miden las cotas." };
  return { ok: false, message: `Has llevado ${num(Math.round(cota * 10) / 10)}. Lo que se conserva es la cota de B: mídela en el alzado, desde la línea de tierra.` };
}

// ── 4. Ángulo de un plano con el horizontal ──
const PA: V3 = [42, 74, 60], PB: V3 = [84, 68, 20], PC: V3 = [21, 2, 0], PD: V3 = [28, 26, 20], PE: V3 = [60, 50, 20];
export const B4_LMP: El[] = [
  ...desde(0, [tierra(8, 100), triangulo(PA, PB, PC), proy(PA, "A"), proy(PB, "B"), proy(PC, "C", -7)]),
  ...desde(1, [segmento(PB, PD, "aux"), proy(PD, "D", -7), texto([72, 20], "h''", { dy: -8, color: "#2563eb" }), texto(pla([74, 60.5, 20]), "h'", { dx: 8, dy: 12, color: "#2563eb" })]),
  ...desde(2, [linea(pla(PA), pla(PE), "res"), recto(pla(PE), pla(PA), pla(PB)), punto(pla(PE), "E'", 9, -4)]),
  ...desde(3, [ref(pla(PE), alz(PE)), punto(alz(PE), "E''", 4, 16), linea(alz(PA), alz(PE), "res")]),
];
export const B4_GIRO: El[] = [
  ...desde(0, [tierra(20, 110), segmento(PA, PE), proy(PA, "A", -7), proy(PE, "E", -7)]),
  ...desde(1, [linea([60, -60], [60, 68], "eje"), circ(pla(PE), 30, "aux", 233.13, 360), linea(pla(PE), [90, -50], "aux"), punto([90, -50], "A'1", 8, 4, "#2563eb")]),
  ...desde(2, [ref([90, -50], [90, 60]), linea(alz(PA), [90, 60], "aux"), punto([90, 60], "A''1", 8, -4, "#2563eb")]),
  ...desde(3, [linea(alz(PE), [90, 60], "res"), linea(alz(PE), [96, 20], "fino"), angulo(alz(PE), [90, 20], [90, 60], "53,1°", 30)]),
];
export const R4 = { inicial: [64, 50] as V, paso: 2, E: [40, 30, 20] as V3, A: [64, 62, 50] as V3 };
export function checkR4([u, v]: V): Check {
  if (v !== 50) return { ok: false, message: "El giro tiene eje vertical: A″ se mueve en horizontal, sin cambiar de cota." };
  const d = Math.abs(u - 40);
  if (d === 40) return { ok: true, message: "Eso es: con el radio E′A′ = 40 la recta queda frontal y el alzado enseña su ángulo, 36,9°." };
  if (d === 30) return { ok: false, message: "30 es la diferencia de cotas. El radio del giro es la distancia E′A′ de la planta." };
  return { ok: false, message: `Estás a ${num(d)} del eje. Mide E′A′ en la planta (en diagonal) y llévalo en horizontal.` };
}

// ── 5. Verdadera forma y ángulo entre rectas ──
const TA: V3 = [0, 40, 20], TB: V3 = [30, 10, 60], TC: V3 = [80, 40, 20];
export const B5_ABATIR: El[] = [
  ...desde(0, [tierra(-6, 96), triangulo(TA, TB, TC, "fino"), proy(TA, "A", -7), proy(TB, "B", -7), proy(TC, "C")]),
  ...desde(1, [linea([-8, -40], [90, -40], "traza"), texto([90, -40], "charnela", { dx: 4, dy: 18, color: "#7c3aed", size: 14 }), linea([30, -10], [30, -40], "aux"), punto([30, -40], "O", -7, 15), recto([30, -40], [30, -10], [80, -40])]),
  ...desde(2, [linea([30, -10], [70, -10], "aux"), linea([30, -40], [70, -10], "aux"), texto([50, -10], "Δ cota = 40", { dy: -7, size: 14 }), texto([52, -24], "R = 50", { dx: 18, size: 14, color: "#2563eb" })]),
  ...desde(3, [circ([30, -40], 50, "aux", -90, 36.87), linea([30, -40], [30, -90], "aux"), punto([30, -90], "(B)", 8, 12, "#059669"),
    poli([[0, -40], [30, -90], [80, -40]], "res"), angulo([30, -90], [0, -40], [80, -40], "76°", 22)]),
];
export const B5_HORIZONTAL: El[] = [
  ...desde(0, [tierra(-6, 90), triangulo([0, 40, 10], [30, 70, 50], [80, 20, 30]), proy([0, 40, 10], "A", -7), proy([30, 70, 50], "B", -7), proy([80, 20, 30], "C")]),
  ...desde(1, [linea([80, 30], [15, 30], "aux"), punto([15, 30], "H''", -7, -5), texto([50, 30], "h'' (misma cota que C)", { dy: -8, size: 14, color: "#2563eb" })]),
  ...desde(2, [ref([15, 30], [15, -55]), punto([15, -55], "H'", -8, 6), linea([80, -20], [15, -55], "traza"), texto([52, -40], "h': la charnela", { dy: 16, dx: 14, color: "#7c3aed", size: 14 })]),
];
export const R5 = { inicial: [50, -70] as V, paso: 2 };
export function checkR5([u, v]: V): Check {
  if (u !== 50) return { ok: false, message: "Al abatir, el punto se mueve en perpendicular a la charnela: (B) sigue en la vertical de B′." };
  const d = Math.abs(v + 30);
  if (d === 50) return { ok: true, message: "Eso es: R = √(40² + 30²) = 50. El triángulo A′(B)C′ es la forma real." };
  if (d === 40) return { ok: false, message: "40 es la distancia que se ve en planta. El radio real también cuenta los 30 de diferencia de cota." };
  return { ok: false, message: `Has puesto (B) a ${num(d)} de la charnela. El radio es la hipotenusa de la distancia en planta y la diferencia de cotas.` };
}

// ── 6. Ángulo de plegado ──
const chapa: El[] = [
  tierra(-30, 74),
  poli([[0, 20], [32, 20]]), poli([[0, 20], [-18, 50], [14, 50], [32, 20]], "fino"), poli([[0, 20], [24, 50], [56, 50], [32, 20]], "fino"),
  poli([[0, -70], [-18, -46], [14, -22], [32, -46]], "fino", { cerrado: true }), poli([[0, -70], [24, -102], [56, -78], [32, -46]], "fino", { cerrado: true }),
  linea([0, -70], [32, -46]),
  punto([0, 20], "A''", -7, 4), punto([32, 20], "B''", 7, 4), punto([14, 50], "C''", 0, -9), punto([56, 50], "D''", 0, -9),
  punto([0, -70], "A'", -7, 4), punto([32, -46], "B'", 9, 4), punto([14, -22], "C'", 0, -9), punto([56, -78], "D'", 9, 4),
];
export const B6_CHAPA: El[] = [
  ...desde(0, chapa),
  ...desde(1, [cambio([92, -51], [44, 13], ["H", "V1"]), recto([68, -19], [32, -46], [44, 13])]),
  ...desde(2, [ref([0, -70], [84, -7]), punto([84, -7], "A1 = B1", 4, 30, "#2563eb")]),
  ...desde(3, [ref([14, -22], [90, 35]), ref([56, -78], [132, -21]), linea([84, -7], [90, 35], "res"), linea([84, -7], [132, -21], "res"),
    punto([90, 35], "C1", 7, -6, "#059669"), punto([132, -21], "D1", 8, 4, "#059669"), angulo([84, -7], [90, 35], [132, -21], "98°", 22)]),
];
export const R6 = { inicial: [44, 13] as V, paso: 1 };
export function checkR6([u, v]: V): Check {
  if ((u - 8) * -3 + (v + 14) * 4 !== 0) return { ok: false, message: "C1 sale de C′ en perpendicular a la nueva línea de tierra." };
  const cota = Math.round(((u - 68) * 0.8 + (v + 19) * 0.6) * 10) / 10;
  if (cota === 40) return { ok: true, message: "Eso es: se lleva la cota de C, 40. Las dos caras quedan como dos líneas y se ve que forman 90°." };
  if (cota === 30) return { ok: false, message: "30 es lo que C sube sobre la arista. Desde la línea de tierra se lleva la cota entera." };
  return { ok: false, message: `Has llevado ${num(cota)} desde la nueva línea. Hay que llevar la cota de C, la que se lee en el alzado.` };
}

// ── 7. Circunferencia en un plano inclinado ──
const K = Math.PI / 180;
export function ochoPuntos(R: number, alfa: number, c2: V, c1: V, aux: V) {
  return Array.from({ length: 8 }, (_, k) => {
    const t = k * 45 * K, a = R * Math.cos(t), b = R * Math.sin(t);
    return {
      abatido: [aux[0] + a, aux[1] + b] as V,
      planta: [c1[0] + a * Math.cos(alfa * K), c1[1] + b] as V,
      alzado: [c2[0] + a * Math.cos(alfa * K), c2[1] + a * Math.sin(alfa * K)] as V,
    };
  });
}
const C2: V = [15, 25.98], C1: V = [15, -35];
export const B7_EJES: El[] = [
  ...desde(0, [tierra(-10, 50), linea([0, 0], [30, 51.96]), linea([5, 8.66], [25, 43.3], "res"), punto(C2, "C''", -8, -3), angulo([0, 0], [20, 0], [15, 25.98], "60°", 22),
    punto(C1, "C'", 7, -6), ref(C2, C1)]),
  ...desde(1, [linea([15, -15], [15, -55], "res"), texto([15, -55], "eje mayor = 2R = 40", { dy: 18, size: 14, color: "#059669" })]),
  ...desde(2, [ref([5, 8.66], [5, -35]), ref([25, 43.3], [25, -35]), linea([5, -35], [25, -35], "res"), texto([25, -35], "eje menor = 20", { dx: 8, dy: 5, size: 14, color: "#059669", anchor: "start" })]),
  ...desde(3, [elipse(C1, 10, 20)]),
];
const OCHO = ochoPuntos(20, 60, C2, C1, [65, -35]);
export const B7_OCHO: El[] = [
  ...desde(0, [tierra(-10, 50), linea([0, 0], [30, 51.96]), punto(C2, "C''", -8, -3), punto(C1, "", 0, 0), circ([65, -35], 20, "fino"),
    ...OCHO.map((p, k) => punto(p.abatido, String(k + 1), k > 2 && k < 6 ? -6 : 6, k > 4 ? 14 : -5))]),
  ...desde(1, [...OCHO.flatMap((p) => [ref(p.abatido, p.planta), ref(p.planta, p.alzado), punto(p.alzado, "", 0, 0, "#2563eb"), punto(p.planta, "", 0, 0, "#059669")])]),
  ...desde(2, [elipse(C1, 10, 20, "res")]),
];
export const R7 = { inicial: [24, -40] as V, paso: 2 };
export function checkR7([u, v]: V): Check {
  if (v !== -40) return { ok: false, message: "El eje menor es perpendicular al mayor: en este dibujo es horizontal y pasa por C′." };
  const d = Math.abs(u - 24);
  if (d === 18) return { ok: true, message: "Eso es: semieje menor = R · cos α = 30 · 0,6 = 18, justo bajo el extremo del alzado." };
  if (d === 30) return { ok: false, message: "30 es el radio real. En planta, la dirección de máxima pendiente se acorta." };
  return { ok: false, message: `Has marcado un semieje de ${num(d)}. Baja en vertical el extremo del diámetro que se ve en el alzado.` };
}

// ── 8. Desarrollos ──
const PIEZAS: V[] = [[110, 0], [140, 0], [160, 0], [190, 0], [210, 0]];
const ARRIBA = [50, 35, 35, 50, 50], ABAJO = [40, 25, 25, 40, 40];
export const B8_CONDUCTO: El[] = [
  ...desde(0, [poli([[0, 0], [90, 0], [75, 30], [15, 30]], "dato", { cerrado: true }), poli([[0, -15], [90, -15], [90, -35], [0, -35]], "dato", { cerrado: true }),
    linea([15, -15], [15, -35]), linea([75, -15], [75, -35]), texto([62, 30], "alzado", { dy: -8, size: 14 }), texto([45, -35], "planta: fondo 20", { dy: 18, size: 14 })]),
  ...desde(1, [linea([40, -6], [40, 38], "traza"), texto([40, 38], "sección recta", { dy: -16, size: 14, color: "#7c3aed" }), punto([40, 0], "1", -6, 16), punto([40, 30], "2", -6, -6)]),
  ...desde(2, [linea([105, 0], [215, 0], "traza"), ...PIEZAS.flatMap((p, k) => [linea([p[0], -45], [p[0], 55], "ref"), punto(p, String((k % 4) + 1), 5, -5, "#7c3aed")]),
    texto([125, 0], "30", { dy: 15, size: 14 }), texto([150, 0], "20", { dy: 15, size: 14 }), texto([175, 0], "30", { dy: 15, size: 14 }), texto([200, 0], "20", { dy: 15, size: 14 })]),
  ...desde(3, [...PIEZAS.flatMap((p, k) => [punto([p[0], ARRIBA[k]!], "", 0, 0, "#2563eb"), punto([p[0], -ABAJO[k]!], "", 0, 0, "#2563eb")]),
    texto([110, 50], "50", { dy: -7, size: 14 }), texto([140, 35], "35", { dy: -7, size: 14 }), texto([110, -40], "40", { dy: 17, size: 14 }), texto([140, -25], "25", { dy: 17, size: 14 })]),
  ...desde(4, [poli([...PIEZAS.map((p, k) => [p[0], ARRIBA[k]!] as V), ...PIEZAS.map((p, k) => [p[0], -ABAJO[k]!] as V).reverse()], "res", { cerrado: true })]),
];
export const B8_CONO: El[] = [
  ...desde(0, [poli([[0, 0], [40, 0], [30, 38.73], [10, 38.73]], "dato", { cerrado: true }), linea([20, -6], [20, 84], "eje"), texto([30, 0], "r = 20", { dy: 17, size: 14 })]),
  ...desde(1, [poli([[10, 38.73], [20, 77.46], [30, 38.73]], "aux"), punto([20, 77.46], "V", 7, -3), texto([32, 40], "g = 80", { dx: 6, size: 14, anchor: "start" })]),
  ...desde(2, [circ([150, 77.46], 80, "dato", 225, 315), linea([150, 77.46], [93.43, 20.89]), linea([150, 77.46], [206.57, 20.89]), punto([150, 77.46], "V", 7, -3),
    angulo([150, 77.46], [93.43, 20.89], [206.57, 20.89], "90°", 26)]),
  ...desde(3, [circ([150, 77.46], 40, "res", 225, 315), circ([150, 77.46], 80, "res", 225, 315), linea([121.72, 49.18], [93.43, 20.89], "res"), linea([178.28, 49.18], [206.57, 20.89], "res"),
    texto([178, 49], "g' = 40", { dx: 8, size: 14, anchor: "start" })]),
];
export const R8 = { inicial: [60, 0] as V, paso: 5, g: 60, r: 20 };
export const extremoArco = ([a]: V): V => [R8.g * Math.cos((210 + a) * K), R8.g * Math.sin((210 + a) * K)];
export function leerArco([u, v]: V): V {
  const a = (((Math.atan2(v, u) / K - 210) % 360) + 360) % 360;
  return [Math.min(355, Math.max(5, a)), 0];
}
export function checkR8([a]: V): Check {
  if (a === 120) return { ok: true, message: "Eso es: θ = 360 · 20 / 60 = 120°. El arco del sector mide lo mismo que la circunferencia de la base." };
  if (a === 180) return { ok: false, message: "Con 180° has usado el diámetro. La fórmula lleva el radio: 360 · r / g." };
  return { ok: false, message: `Has abierto ${num(a)}°. El arco del sector tiene que medir 2πr: θ = 360 · r / g.` };
}
