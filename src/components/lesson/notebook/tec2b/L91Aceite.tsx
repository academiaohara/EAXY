"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { ACEITE, Embolo } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 3. Propiedades del aceite y tipos de flujo. */

const FLUIDEZ = [-10, -15, -24] as const;
const TEMP = [80, 60, 50] as const;
const VEL = [2, 5, 8] as const;
/** Horas de vida del aceite: 4 000 a 60 °C, la mitad por cada 10 °C más. Por debajo de 57 °C ya no mejora. */
export const life = (t: number) => 4000 / 2 ** ((Math.max(57, t) - 60) / 10);
/** Tubo de 16 mm con aceite de 46 mm²/s: número de Reynolds y caudal en l/min. */
export const reynolds = (v: number) => (v * 0.016) / 46e-6;
export const flow = (v: number) => v * Math.PI * 0.008 ** 2 * 60000;
type K = "f" | "t" | "v";
export function checkSnow({ f, t, v }: Sel<K>) {
  if (FLUIDEZ[f] > -20) return mal(`Su punto de fluidez es ${String(FLUIDEZ[f]).replace("-", "−")} °C. Debe quedar 10 °C por debajo de la mínima: −20 °C o menos.`);
  if (life(TEMP[t]) < 3000) return mal(`A 80 °C hay dos saltos de 10 °C sobre 60: se oxida cuatro veces más deprisa y dura ${n(life(80), 0)} h.`);
  if (TEMP[t] === 50) return mal("El radiador grande enfría de más: por debajo de 57 °C la oxidación apenas cambia. Pagas un radiador que no hace falta.");
  if (reynolds(VEL[v]) > 2000) return mal(`A ${VEL[v]} m/s el flujo es turbulento (Reynolds ${n(reynolds(VEL[v]), 0)}): los remolinos gastan presión.`);
  if (flow(VEL[v]) < 50) return mal(`A ${VEL[v]} m/s pasan ${n(flow(VEL[v]), 0)} l/min y la máquina necesita 50.`);
  return bien(`Arranca a −10 °C, el aceite dura 4 000 h y pasan ${n(flow(5), 0)} l/min en régimen laminar.`);
}
const Tubo = ({ y, turb }: { y: number; turb: boolean }) => (
  <>
    <R x={40} y={y} w={400} h={74} f="#fdebc8" s="none" />
    <P d={`M40,${y} H440 M40,${y + 74} H440`} s={TPAL.steelStroke} w={4} />
    {[14, 37, 60].map((dy, k) => <P key={dy} d={turb ? Array.from({ length: 62 }, (_, i) => `${i ? "L" : "M"}${56 + i * 6},${q(y + 37 + (dy - 37) * 0.6 + 9 * Math.sin(i / 2.6 + k * 2) + 6 * Math.sin(i / 1.3 + k * 5))}`).join(" ") : `M56,${y + dy} H424`} s={turb ? TPAL.warn : TPAL.copperDark} w={3} />)}
  </>
);

export default crear<K>({
  id: "tec2b-91",
  title: "Propiedades del aceite y tipos de flujo",
  hojas: [
    hoja("Pedir más al aceite", "Frío, desgaste y oxidación", "El aceite envejece, y el calor es lo que más lo envejece.", [
      ["El **punto de fluidez** es la temperatura más baja a la que todavía fluye. Se busca **10 °C por debajo** de la mínima de trabajo. Además, el aceite debe formar una película que **separe los metales**."],
      ["El oxígeno lo **oxida**: aparecen gomas, lodos y ácidos. Por encima de **57 °C**, cada **10 °C** más **duplican** la velocidad de oxidación. De 60 a 80 °C se oxida **4 veces** más rápido.", "Los fabricantes añaden aditivos antioxidantes y antidesgaste."],
    ], [
      ["Diez grados de margen en frío", <>
        <R x={210} y={40} w={30} h={210} rx={15} sw={3} />
        <R x={218} y={150} w={14} h={96} rx={6} f={TPAL.water} s="none" />
        <P d="M196,110 H254 M196,190 H254" s={TPAL.accent} w={3.4} />
        <T x={268} y={117} size={21} bold anchor="start">mínima; −5 °C</T>
        <T x={268} y={197} size={21} bold anchor="start" color={TPAL.accent}>fluidez; −15 °C</T>
        <Cota x1={170} y1={110} x2={170} y2={190} text="10 °C" tx={156} ty={157} anchor="end" color={TPAL.blueprint} />
      </>],
      ["Velocidad de oxidación con la temperatura", <Barras key="b" x={130} y={70} w={220} max={4} h={34} gap={62} size={20} rows={[["60 °C", 1, "1", TPAL.ok], ["70 °C", 2, "2 veces", TPAL.copperMid], ["80 °C", 4, "4 veces", TPAL.warn]]} />],
    ]),
    hoja("Dos maneras de fluir", "Laminar y turbulento", "Un canal tranquilo y un barranco con rocas.", [
      ["En el flujo **laminar** las capas resbalan sin mezclarse y cada partícula sigue a la anterior. Manda la **viscosidad**. En un tubo, la velocidad es **máxima en el centro** y casi nula en la pared."],
      ["En el **turbulento** hay remolinos y manda la **inercia**. Aparece al ir más rápido, con tubos anchos o con obstáculos. Lo predice el número de Reynolds; por debajo de unos **2 000**, el flujo es laminar:", "=Re = \\dfrac{v\\,D}{\\nu}"],
    ], [
      ["Flujo laminar", <>
        <Tubo y={60} turb={false} />
        <T x={240} y={166} size={22} bold color={TPAL.copperDark}>laminar</T>
        <P d="M140,200 H340 M140,280 H340" s={TPAL.steelStroke} w={4} />
        <P d="M180,202 Q300,240 180,278" s={TPAL.accent} w={3} />
        <Flecha x1={180} y1={240} x2={238} y2={240} color={TPAL.accent} width={3.4} head={8} />
        <T x={300} y={247} size={19}>más rápido</T>
      </>],
      ["Flujo turbulento", <><Tubo y={100} turb /><T x={240} y={216} size={22} bold color={TPAL.warn}>turbulento</T></>],
    ]),
    hoja("La energía", "La lleva la presión", "En un salto de agua cuenta la altura. En una excavadora, no.", [
      ["El aceite puede llevar energía por su altura, por su velocidad o por su **presión**. En oleohidráulica casi toda es de presión: más del **99 %**."],
      ["Los tubos son cortos y el aceite va despacio, así que la altura y la velocidad apenas cuentan.", "Esa presión la pone el **grupo hidráulico**. Por eso el aceite puede ir por un tubo flexible hasta el extremo de una grúa y allí mover toneladas."],
    ], [
      ["Reparto de la energía del aceite", <Barras key="b" x={140} y={70} w={210} max={100} h={34} gap={62} size={20} rows={[["presión", 99.8, "99,8 %", TPAL.accent], ["altura", 0.11, "0,1 %", TPAL.blueprint], ["velocidad", 0.07, "0,1 %", TPAL.copperMid]]} />],
      ["El grupo envía presión al cilindro", <>
        <R x={40} y={150} w={130} h={80} f={TPAL.copperLight} s={TPAL.copperDark} rx={8} sw={3} />
        <T x={105} y={198} size={22} bold color={TPAL.copperDark}>grupo</T>
        <P d="M170,190 Q230,190 230,130 Q230,76 290,76" s={TPAL.copperMid} w={8} />
        <Embolo x={290} y={50} w={100} h={56} pos={0.4} tras={ACEITE} rod={16} />
        <T x={262} y={170} size={21} bold color={TPAL.accent} anchor="start">presión</T>
      </>],
    ]),
  ],
  eyebrow: "Prepara la máquina",
  reto: "Una quitanieves",
  say: "Tres problemas distintos: el arranque en frío, la vida del aceite y los remolinos.",
  pista: "El punto de fluidez, 10 °C por debajo. La temperatura, la mayor que cumpla. La velocidad, justo antes de la turbulencia.",
  lead: "Arranca a −10 °C y necesita 50 l/min por un tubo de 16 mm. El aceite debe durar 3 000 h y circular en régimen laminar.",
  hint: "Elige el punto de fluidez, el radiador, que fija la temperatura de trabajo, y la velocidad del aceite.",
  action: "Salir a la nieve",
  inicial: { f: 0, t: 0, v: 0 },
  filas: [["f", "Punto de fluidez, en °C", "fluidez", ["−10", "−15", "−24"]], ["t", "Radiador; trabaja a", "radiador", ["80 °C", "60 °C", "50 °C"]], ["v", "Velocidad del aceite, en m/s", "velocidad", ["2", "5", "8"]]],
  caption: "Tubo de 16 milímetros",
  panel: "Condiciones",
  pruebas: ({ f, t, v }) => [["Arranca a −10 °C", FLUIDEZ[f] <= -20 ? "sí" : "con riesgo", FLUIDEZ[f] <= -20], ["Dura ≥ 3 000 h", TEMP[t] === 50 ? "radiador caro" : `${n(life(TEMP[t]), 0)} h`, t === 1], ["Flujo", reynolds(VEL[v]) > 2000 ? "turbulento" : "laminar", reynolds(VEL[v]) <= 2000], ["Pasan ≥ 50", `${n(flow(VEL[v]), 0)} l/min`, flow(VEL[v]) >= 50]],
  parado: "Motor apagado",
  estado: (_, ok) => (ok ? "Lista para la nieve" : "Todavía no puede salir"),
  check: checkSnow,
  dibujo: ({ t, v }, { tested }) => (
    <>
      <g transform="translate(0 40) scale(0.5 0.9)"><Tubo y={40} turb={tested && reynolds(VEL[v]) > 2000} /></g>
      <Flecha x1={30} y1={164} x2={30 + VEL[v] * 20} y2={164} color={TPAL.accent} width={4} head={9} />
      <T x={124} y={194} size={19} bold color={TPAL.accent}>{`${VEL[v]} m/s`}</T>
      {Array.from({ length: [2, 4, 6][t] }, (_, k) => <R key={k} x={124 - [2, 4, 6][t] * 9 + k * 18} y={214} w={12} h={48} rx={4} f={TPAL.copperLight} s={TPAL.copperDark} />)}
      <T x={196} y={245} size={18} anchor="start">{`${TEMP[t]} °C`}</T>
    </>
  ),
});
