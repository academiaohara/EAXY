"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { AIRE, Embolo } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 6. Fuerza y consumo de aire de un cilindro. */

const DIAM = [63, 80, 100] as const;
const BAR = [4, 5, 6, 7] as const;
const ROD = 2.5;
const area = (cm: number) => (Math.PI * cm * cm) / 4;
/** Fuerza de avance y de retroceso con un 10 % de rozamiento, y aire libre por minuto con 70 cm de carrera y 5 ciclos. */
export const forward = (mm: number, bar: number) => 0.9 * area(mm / 10) * bar * 10;
export const backward = (mm: number, bar: number) => 0.9 * (area(mm / 10) - area(ROD)) * bar * 10;
export const airUse = (mm: number, bar: number) => ((2 * area(mm / 10) - area(ROD)) * 70 * (bar + 1) * 5) / 1000;

type S = Sel<"d" | "p">;
export function checkPress({ d, p }: S) {
  const [f, b, a] = [forward(DIAM[d], BAR[p]), backward(DIAM[d], BAR[p]), airUse(DIAM[d], BAR[p])];
  if (f < 2500) return mal(`En el avance empuja ${n(f, 0)} N, ya descontado el rozamiento. Hacen falta 2 500 N.`);
  if (b < 2300) return mal(`En el retroceso tira con ${n(b, 0)} N: el vástago quita superficie. Hacen falta 2 300 N.`);
  if (a > 250) return mal(`Cumple en fuerza, pero gasta ${n(a, 0)} l/min de aire libre y solo hay 250.`);
  return bien(`Avanza con ${n(f, 0)} N y vuelve con ${n(b, 0)} N. Gasta ${n(a, 0)} l/min de aire libre: hay de sobra con 250.`);
}

export default crear<"d" | "p">({
  id: "tec2b-84",
  title: "Fuerza y consumo de aire de un cilindro",
  hojas: [
    hoja("Avance", "La fuerza de verdad", "Lo que calculas con la presión no llega entero a la pieza: las juntas rozan.", [
      ["La fuerza teórica es la superficie por la presión. Las juntas se quedan con un **10 %** y, si hay **muelle**, él se lleva otro **6 %**:", "=F_n = S\\,p - F_r \\quad \\text{(doble efecto)}", "=F_n = S\\,p - F_r - F_m \\quad \\text{(simple)}"],
      ["Con un émbolo de **80 mm** a **6 bar**, que son 60 N/cm²:", "=F_t = 50{,}27\\cdot 60 = 3\\,016\\ \\text{N}", "=F_n = 0{,}9\\cdot 3\\,016 = 2\\,714\\ \\text{N}", "Si el movimiento debe ser rápido, se añade un 20 o 30 % de margen."],
    ], [
      ["Presión y rozamiento en el émbolo", <>
        <Embolo x={70} y={90} w={240} h={110} pos={0.45} tras={AIRE} rod={18} />
        {[112, 145, 178].map((y) => <Flecha key={y} x1={96} y1={y} x2={166} y2={y} color={TPAL.blueprint} width={4} head={8} />)}
        <T x={124} y={232} size={21} bold color={TPAL.blueprint}>S · p</T>
        <Flecha x1={250} y1={72} x2={180} y2={72} color={TPAL.warn} width={4} head={8} />
        <T x={216} y={56} size={21} bold color={TPAL.warn}>rozamiento</T>
        <Flecha x1={350} y1={232} x2={440} y2={232} color={TPAL.accent} width={5} head={10} />
        <T x={394} y={264} size={21} bold color={TPAL.accent}>fuerza útil</T>
      </>],
      ["De la fuerza teórica a la real", <>
        <Barras x={120} y={80} w={230} max={3016} h={38} gap={72} size={20} rows={[["teórica", 3016, "3 016 N", TPAL.blueprint], ["real", 2714, "2 714 N", TPAL.accent]]} />
        <T x={240} y={260} size={20} color={TPAL.warn} bold>302 N se van en rozamiento</T>
      </>],
    ]),
    hoja("Retroceso", "El vástago estorba", "En la vuelta, el aire empuja en una corona, no en un círculo.", [
      ["Al volver, el aire entra por el lado del vástago y solo empuja en la **corona** que lo rodea:", "=S' = \\pi\\,(R^2 - r^2)"],
      ["Con un vástago de **25 mm**, la corona mide 45,36 cm²:", "=F_n = 0{,}9\\cdot 45{,}36\\cdot 60 = 2\\,450\\ \\text{N}", "Con la misma presión, el retroceso tiene **menos fuerza** que el avance."],
    ], [
      ["Círculo entero y corona", <>
        <circle cx={130} cy={140} r={78} fill={AIRE} stroke={TPAL.ink} strokeWidth={3} />
        <circle cx={350} cy={140} r={78} fill={AIRE} stroke={TPAL.ink} strokeWidth={3} />
        <circle cx={350} cy={140} r={24} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.4} />
        <T x={130} y={148} size={23} bold color={TPAL.blueprintDark}>S</T>
        <T x={350} y={98} size={23} bold color={TPAL.blueprintDark}>S′</T>
        <T x={130} y={252} size={21} bold>avance</T>
        <T x={350} y={252} size={21} bold>retroceso</T>
      </>],
      ["Avance y retroceso a 6 bar", <>
        <Embolo x={40} y={50} w={160} h={64} pos={0.5} tras={AIRE} />
        <Flecha x1={230} y1={56} x2={300} y2={56} color={TPAL.blueprint} width={5} head={10} />
        <T x={390} y={63} size={22} bold color={TPAL.blueprint}>2 714 N</T>
        <Embolo x={40} y={180} w={160} h={64} pos={0.5} del={AIRE} />
        <Flecha x1={300} y1={186} x2={230} y2={186} color={TPAL.accent} width={5} head={10} />
        <T x={390} y={193} size={22} bold color={TPAL.accent}>2 450 N</T>
      </>],
    ]),
    hoja("Gasto", "Cuánto aire gasta", "En cada ciclo se llenan dos cámaras y ese aire se tira a la calle.", [
      ["Un ciclo de doble efecto llena las dos cámaras. Su volumen se pasa a aire libre multiplicando por la presión absoluta:", "=V_{cil} = \\dfrac{\\pi}{4}\\,(2D^2 - d^2)\\,l", "=V_{aire} = (p_{man} + 1)\\,V_{cil}"],
      ["Con **80 y 25 mm**, **70 cm** de carrera, **6 bar** y **5 ciclos** por minuto: 6,69 L por ciclo, que son 46,9 L de aire libre.", "=Q = 46{,}9\\cdot 5 = 234\\ \\text{l/min}", "Un cilindro de **simple efecto** gasta más o menos la **mitad**: solo llena una cámara."],
    ], [
      ["Un ciclo llena dos cámaras", <>
        <Embolo x={70} y={50} w={210} h={76} pos={1} tras={AIRE} />
        <Embolo x={70} y={176} w={210} h={76} pos={0} del={AIRE} />
        <T x={160} y={96} size={21} bold color={TPAL.blueprintDark}>avance</T>
        <T x={186} y={202} size={19} bold color={TPAL.blueprintDark}>retroceso</T>
        <T x={400} y={64} size={21} bold>π D² l / 4</T>
        <T x={390} y={240} size={21} bold>menos vástago</T>
      </>],
      ["Aire libre por ciclo", <>
        <Barras x={160} y={70} w={210} max={46.9} h={36} gap={76} size={20} rows={[["en el cilindro", 6.69, "6,69 L", TPAL.accent], ["aire libre", 46.9, "46,9 L", TPAL.blueprint]]} />
        <T x={240} y={254} size={22} bold>5 ciclos; 234 l/min</T>
      </>],
    ]),
  ],
  eyebrow: "Dimensiona",
  reto: "Un cilindro para una compactadora",
  say: "Más diámetro da más fuerza, pero también gasta más aire. Busca el punto justo.",
  pista: "Descarta primero los que no llegan a 2 500 N. De los que quedan, mira cuál gasta menos de 250 l/min.",
  lead: "Un cilindro de doble efecto, con vástago de 25 mm y 700 mm de carrera, hace 5 ciclos por minuto. Necesita 2 500 N al avanzar y 2 300 N al volver.",
  hint: "Elige el diámetro del émbolo y la presión. El compresor da 250 l/min de aire libre.",
  action: "Compactar",
  inicial: { d: 0, p: 0 },
  filas: [["d", "Diámetro del émbolo, en mm", "diámetro", ["63", "80", "100"]], ["p", "Presión, en bar", "presión", ["4", "5", "6", "7"]]],
  caption: "Compactadora de cartón",
  panel: "Condiciones",
  pruebas: ({ d, p }) => {
    const [f, b, a] = [forward(DIAM[d], BAR[p]), backward(DIAM[d], BAR[p]), airUse(DIAM[d], BAR[p])];
    return [["Avance ≥ 2 500", `${n(f, 0)} N`, f >= 2500], ["Vuelta ≥ 2 300", `${n(b, 0)} N`, b >= 2300], ["Aire ≤ 250", `${n(a, 0)} l/min`, a <= 250]];
  },
  parado: "Compactadora parada",
  estado: (_, ok) => (ok ? "Compacta cada caja" : "No cumple las tres"),
  placa: ["Bien dimensionado", "No vale"],
  check: checkPress,
  dibujo: ({ d }, { tested, ok }) => {
    const h = DIAM[d] * 0.8;
    return (
      <>
        <Embolo x={16} y={150 - h / 2} w={110} h={h} pos={tested && ok ? 0.7 : 0.1} tras={AIRE} rod={16} />
        <R x={tested && ok ? 200 : 140} y={100} w={14} h={100} f={TPAL.steelDark} />
        <R x={216} y={108} w={tested && ok ? 18 : 24} h={84} f={TPAL.woodMid} s={TPAL.woodStroke} />
        <P d="M242,92 V208" s={TPAL.stoneStroke} w={5} />
        <T x={70} y={226} size={18} color={TPAL.muted}>{`Ø ${DIAM[d]} mm`}</T>
      </>
    );
  },
});
