"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { AIRE, Accionamiento, Embolo } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 8. Accionamientos, válvulas de bloqueo y regulación. */

const BAR = [3, 5, 8] as const;
/** Fuerza real de un émbolo de 63 mm con un 10 % de rozamiento, en N. */
export const pressForce = (bar: number) => 0.9 * ((Math.PI * 6.3 ** 2) / 4) * bar * 10;
type K = "union" | "flujo" | "bar";
export function checkTwoHands({ union, flujo, bar }: Sel<K>) {
  if (union === 0) return mal("Con una selectora (O) basta un pulsador: la prensa baja con la otra mano dentro.");
  if (union === 2) return mal("Un antirretorno solo impide que el aire vuelva. No comprueba que las dos manos estén pulsando.");
  if (BAR[bar] === 3) return mal(`A 3 bar aprieta con ${n(pressForce(3), 0)} N y la pieza necesita 1 200 N: no la marca.`);
  if (BAR[bar] === 8) return mal(`A 8 bar aprieta con ${n(pressForce(8), 0)} N y el molde se rompe a partir de 2 000 N.`);
  if (flujo === 0) return mal("Sin estrangular, la prensa cae de golpe: hay que frenar el aire.");
  if (flujo === 1) return mal("Al estrangular la entrada, la velocidad depende de la carga y el émbolo avanza a tirones.");
  return bien("La simultaneidad pide las dos manos, la reductora deja 5 bar y el aire de escape hace de colchón: baja despacio y sin tirones.");
}
const Logica = ({ x, y, tipo, k = 1 }: { x: number; y: number; tipo: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} pointerEvents="none">
    <R x={-40} y={-20} w={80} h={40} s={TPAL.ink} sw={3} />
    {tipo === 0 && <><P d="M-40,0 H-26 M40,0 H26 M0,-20 V-34 M-24,-10 L-14,0 L-24,10 M24,-10 L14,0 L24,10" w={3} /><circle cx={-4} cy={0} r={8} fill={TPAL.accent} /></>}
    {tipo === 1 && <P d="M-40,0 H-28 M40,0 H28 M0,-20 V-34 M-22,-12 V12 M22,-12 V12 M-22,0 H22" w={3.4} />}
    {tipo === 2 && <><P d="M-40,0 H-10 M22,0 H40 M-10,-12 L4,0 L-10,12" w={3} /><circle cx={12} cy={0} r={9} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} /></>}
  </g>
);

export default crear<K>({
  id: "tec2b-86",
  title: "Accionamientos, válvulas de bloqueo y regulación",
  hojas: [
    hoja("Mandos", "Quién mueve la válvula", "Fíjate en la energía que empuja la corredera.", [
      ["El mando se dibuja al costado del cuadrado que activa. Puede ser **manual** (pulsador, palanca, pedal) o **mecánico** (rodillo, palpador, muelle)."],
      ["También puede ser **neumático**: la presión de un pilotaje. O **eléctrico**: un electroimán. El eléctrico es el más usado, porque deja la lógica a un autómata y los cables pueden ser muy largos."],
    ], [
      ["Mandos manuales y mecánicos", <>
        {([["pulsador", "pulsador", 70, 90], ["palanca", "palanca", 270, 90], ["rodillo", "rodillo", 70, 210], ["muelle", "muelle", 270, 210]] as const).map(([tipo, name, x, y]) => (
          <g key={name}>
            <R x={x + 40} y={y - 26} w={52} h={52} f={TPAL.blueprintSoft} s={TPAL.ink} sw={2.6} />
            <Accionamiento x={x + 40} y={y} tipo={tipo} lado={-1} color={TPAL.accent} />
            <T x={x + 50} y={y + 52} size={21} bold>{name}</T>
          </g>
        ))}
      </>],
      ["Mandos neumáticos y eléctricos", <>
        {([["neumático", "neumático", "presión", 60], ["eléctrico", "eléctrico", "electroimán", 270]] as const).map(([tipo, name, sub, x]) => (
          <g key={name}>
            <g transform={`translate(${x} 80) scale(1.7)`}>
              <R x={30} y={0} w={52} h={52} f={TPAL.blueprintSoft} s={TPAL.ink} sw={2.6} />
              <Accionamiento x={30} y={26} tipo={tipo} lado={-1} color={TPAL.accent} />
            </g>
            <T x={x + 70} y={206} size={22} bold>{name}</T>
            <T x={x + 70} y={234} size={20} color={TPAL.muted}>{sub}</T>
          </g>
        ))}
      </>],
    ]),
    hoja("Bloqueo", "Una vía, O e Y", "Dos entradas y una bolita bastan para hacer lógica sin electricidad.", [
      ["El **antirretorno** deja pasar el aire en un sentido y lo corta en el otro. La **selectora** hace la función **O**: hay salida si llega presión por **alguna** entrada. Permite mandar un cilindro desde dos sitios."],
      ["La de **simultaneidad** hace la función **Y**: solo hay salida si llega presión por **las dos**. Es la de las prensas, que obligan a tener ocupadas ambas manos.", "El **escape rápido** tira el aire junto al cilindro para que se mueva más deprisa."],
    ], [
      ["Selectora: basta una entrada", <>
        <Logica x={240} y={170} tipo={0} k={2.2} />
        <Flecha x1={60} y1={170} x2={144} y2={170} color={TPAL.blueprint} width={6} head={11} />
        <Flecha x1={240} y1={92} x2={240} y2={46} color={TPAL.blueprint} width={6} head={11} />
        <T x={96} y={148} size={21} bold color={TPAL.blueprint}>aire</T>
        <T x={384} y={178} size={21} color={TPAL.muted}>sin aire</T>
        <T x={300} y={64} size={21} bold color={TPAL.blueprint} anchor="start">sale</T>
        <T x={240} y={266} size={24} bold color={TPAL.accent}>función O</T>
      </>],
      ["Simultaneidad: hacen falta las dos", <>
        <Logica x={240} y={170} tipo={1} k={2.2} />
        <Flecha x1={60} y1={170} x2={144} y2={170} color={TPAL.blueprint} width={6} head={11} />
        <Flecha x1={420} y1={170} x2={336} y2={170} color={TPAL.blueprint} width={6} head={11} />
        <Flecha x1={240} y1={92} x2={240} y2={46} color={TPAL.blueprint} width={6} head={11} />
        <T x={96} y={148} size={20} bold color={TPAL.blueprint}>una mano</T>
        <T x={386} y={148} size={20} bold color={TPAL.blueprint}>la otra</T>
        <T x={240} y={266} size={24} bold color={TPAL.accent}>función Y</T>
      </>],
    ]),
    hoja("Regulación", "Velocidad y presión", "Frenar el aire que sale es como apoyar el émbolo en un colchón.", [
      ["La **estranguladora unidireccional** frena el aire en un sentido y lo deja libre en el otro. En un doble efecto se frena el **escape**: el émbolo avanza sobre un colchón de aire y la velocidad casi no depende de la carga."],
      ["Tres válvulas de presión: la **limitadora** abre un escape si la presión se pasa; la de **secuencia** abre un camino de trabajo al llegar a una presión; la **reductora** da a su salida una presión menor y constante."],
    ], [
      ["Colchón de aire en el escape", <>
        <Embolo x={80} y={70} w={220} h={84} pos={0.5} tras={AIRE} del={TPAL.waterSoft} />
        <P d="M96,154 V216 M284,154 V186" w={6} s={TPAL.blueprint} />
        <P d="M268,186 Q282,200 268,214 M300,186 Q286,200 300,214" w={3.4} s={TPAL.accent} />
        <Flecha x1={284} y1={216} x2={284} y2={256} color={TPAL.blueprint} width={4} head={9} />
        <T x={314} y={206} size={21} bold color={TPAL.accent} anchor="start">frena la salida</T>
        <T x={96} y={242} size={21} bold color={TPAL.blueprint}>entra libre</T>
        <T x={246} y={58} size={20}>colchón</T>
      </>],
      ["Qué hace cada válvula de presión", <Tabla key="t" x={24} y={60} cols={["válvula", "qué hace"]} widths={[150, 282]} rowH={50} size={21} rows={[["limitadora", "suelta lo que sobra"], ["secuencia", "abre otro camino"], ["reductora", "baja la presión"]]} />],
    ]),
  ],
  eyebrow: "Protege las manos",
  reto: "Una prensa con dos pulsadores",
  say: "Primero la seguridad. Después, la fuerza y la suavidad.",
  pista: "Las dos manos a la vez es una función Y. El colchón de aire se forma al frenar la salida.",
  lead: "La prensa solo debe bajar con las dos manos en los pulsadores. Necesita entre 1 200 y 2 000 N y tiene que bajar despacio, sin tirones.",
  hint: "El émbolo es de 63 mm. Elige cómo se unen los pulsadores, dónde se estrangula el aire y la presión de la reductora.",
  action: "Bajar la prensa",
  inicial: { union: 0, flujo: 0, bar: 2 },
  filas: [["union", "Unión de los pulsadores", "unión", ["Selectora", "Simultán.", "Antirret."]], ["flujo", "Estrangular el aire", "estrangular", ["En ninguno", "Al entrar", "Al salir"]], ["bar", "Presión de la reductora, en bar", "presión", ["3", "5", "8"]]],
  caption: "Prensa de 63 milímetros",
  panel: "La prensa",
  pruebas: ({ union, flujo, bar }) => [["Dos manos", union === 1 ? "obliga" : "no obliga", union === 1], ["Fuerza", `${n(pressForce(BAR[bar]), 0)} N`, bar === 1], ["Bajada", ["de golpe", "a tirones", "suave"][flujo], flujo === 2]],
  parado: "Prensa arriba",
  estado: (_, ok) => (ok ? "Baja segura y suave" : "La prensa no vale"),
  placa: ["Prensa segura", "No la uses"],
  check: checkTwoHands,
  dibujo: ({ union, flujo }, { tested, ok }) => (
    <>
      <g transform="rotate(90 150 34)"><Embolo x={150} y={34} w={84} h={50} pos={tested && ok ? 0.6 : 0.1} tras={AIRE} /></g>
      <R x={92} y={tested && ok ? 172 : 142} w={66} h={12} f={TPAL.steelDark} />
      <R x={84} y={184} w={82} h={18} f={TPAL.woodMid} s={TPAL.woodStroke} />
      {flujo > 0 && <g transform={`translate(${flujo === 1 ? 44 : 44} ${flujo === 1 ? 48 : 106})`}><P d="M-12,-8 Q0,0 -12,8 M12,-8 Q0,0 12,8" s={TPAL.accent} w={3} /><P d="M56,0 H-34" w={2} s={TPAL.blueprint} /></g>}
      <Logica x={196} y={252} tipo={union} k={0.72} />
      {[26, 78].map((x) => <g key={x}><R x={x - 15} y={252} w={30} h={14} f={TPAL.steelMid} /><circle cx={x} cy={246} r={9} fill={TPAL.warn} /></g>)}
      <P d="M94,258 H164" dash="4 4" s={TPAL.muted} w={2} />
    </>
  ),
});
