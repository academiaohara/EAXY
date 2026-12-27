"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 9. El sistema automatizado. */

type K = "o" | "p" | "a" | "c";
const PIEZA = ["panel", "contactor", "motor", "detector"] as const;
export function checkSystem(s: Sel<K>) {
  if (s.o !== 0) return mal("Falta por dónde dar las órdenes: quien maneja la cinta necesita un panel con la marcha y el paro.");
  if (s.p === 2) return mal("El autómata da una señal de 24 V y poca corriente: conectado directamente, el motor no arranca.");
  if (s.p !== 1) return mal("Entre el autómata y el motor hace falta algo que reciba una señal débil y deje pasar la corriente grande.");
  if (s.a !== 2) return mal(`La cinta la tiene que mover algo, y ${s.a === 1 ? "un contactor solo abre y cierra circuitos" : `un ${PIEZA[s.a]} solo da información`}.`);
  if (s.c !== 3) return mal("Nadie avisa al autómata de que ha llegado una caja: no sabrá cuándo parar.");
  return bien("El panel da la orden, el autómata decide, el contactor da paso a la corriente, el motor mueve la cinta y el detector cierra el lazo.");
}

export default crear<K>({
  id: "tec2b-150",
  title: "El sistema automatizado",
  hojas: [
    hoja("Para qué", "Por qué se automatiza", "No todo es ahorrar.", [
      ["Automatizar busca **reducir costes** de mano de obra, energía y material, y obtener productos de **más calidad y más iguales** entre sí."],
      ["También **mejora las condiciones de trabajo** y permite tareas que una persona no puede hacer, como manejar una pieza al rojo."],
    ], [
      ["Producir mejor", <>{[[52, 44, 58, 40, 50], [50, 50, 50, 50, 50]].map((v, i) => <g key={i}>{v.map((h, k) => <R key={k} x={180 + k * 52} y={134 + i * 110 - h} w={34} h={h} f={i ? TPAL.okSoft : TPAL.warnSoft} s={i ? TPAL.ok : TPAL.warn} sw={2.6} />)}<P d={`M166,${134 + i * 110} H444`} w={3} /><T x={90} y={116 + i * 110} size={23} bold color={i ? TPAL.ok : TPAL.warn}>{i ? "automático" : "a mano"}</T></g>)}</>],
      ["Trabajar mejor", <><P d="M240,30 V96 M190,96 H290 M196,96 V186 M284,96 V186" s={TPAL.steelDark} w={9} /><R x={206} y={134} w={68} h={62} f={TPAL.warnSoft} s={TPAL.warn} sw={4} rx={4} /><T x={240} y={172} size={18} bold color={TPAL.warn}>900 °C</T><P d="M110,250 H370" w={3} /><Flecha x1={330} y1={196} x2={330} y2={140} width={4} head={10} /><T x={240} y={284} size={22}>nadie se acerca a la pieza</T></>],
    ]),
    hoja("Dos partes", "La que hace y la que piensa", "Piensa en un ascensor.", [
      ["La **parte operativa** es la que actúa: cabina, motor, puertas y cables. La **parte de mando** recibe información, decide y da órdenes."],
      ["Entre las dos hay un **diálogo**: las órdenes van en un sentido y la información vuelve en el otro. La persona habla con la parte de mando."],
    ], [
      ["Las dos partes de un ascensor", <><Caja x={130} y={150} w={160} h={90} text="mando" size={27} /><Caja x={350} y={150} w={160} h={90} text="operativa" size={27} color={TPAL.accent} fill={TPAL.accentSoft} /><T x={130} y={226} size={21}>decide</T><T x={350} y={226} size={21}>mueve la cabina</T></>],
      ["Órdenes e información", <><Caja x={110} y={170} w={140} h={90} text="mando" size={26} /><Caja x={370} y={170} w={140} h={90} text="operativa" size={26} color={TPAL.accent} fill={TPAL.accentSoft} /><Flecha x1={184} y1={148} x2={296} y2={148} width={4} head={10} /><T x={240} y={134} size={21} bold>sube</T><Flecha x1={296} y1={194} x2={184} y2={194} width={4} head={10} color={TPAL.ok} /><T x={240} y={222} size={21} bold color={TPAL.ok}>piso 3</T><Flecha x1={110} y1={74} x2={110} y2={121} width={4} head={10} color={TPAL.blueprint} /><T x={110} y={62} size={22} bold color={TPAL.blueprint}>botones</T></>],
    ]),
    hoja("Componentes", "Del aviso al movimiento", "Cinco papeles que se repiten en todas las máquinas.", [
      ["Los **captadores** informan: detectores y finales de carrera. Los **accionadores** mueven: motores y cilindros."],
      ["El autómata trabaja con señales débiles. Los **preaccionadores**, como contactores y válvulas, las reciben y dan paso a la **energía grande** que necesita el accionador."],
    ], [
      ["Los que informan y los que mueven", <Tabla key="t" x={50} y={80} cols={["captadores", "accionadores"]} widths={[190, 190]} rowH={50} size={24} rows={[["detector", "motor"], ["final de carrera", "cilindro"]]} />],
      ["De la señal a la fuerza", <><Caja x={76} y={150} w={116} h={64} text="autómata" size={22} /><Caja x={240} y={150} w={126} h={64} text="contactor" size={23} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={404} y={150} w={110} h={64} text="motor" size={24} color={TPAL.accent} fill={TPAL.accentSoft} /><Flecha x1={136} y1={150} x2={174} y2={150} width={2.4} head={8} /><Flecha x1={306} y1={150} x2={346} y2={150} width={6} head={12} /><T x={155} y={98} size={21} bold>24 V</T><T x={326} y={98} size={21} bold color={TPAL.warn}>400 V</T></>],
    ]),
  ],
  eyebrow: "Monta el sistema",
  reto: "Una cinta que se para sola",
  say: "Sigue la señal desde la persona hasta la cinta y vuelve.",
  pista: "El autómata no puede alimentar el motor directamente.",
  lead: "Una cinta lleva cajas hasta el final y allí se para. Coloca los cuatro componentes que faltan alrededor del autómata.",
  hint: "Pulsa cada recuadro para cambiar el componente.",
  action: "Poner en marcha",
  inicial: { o: 3, p: 2, a: 1, c: 0 },
  toques: ([["o", "componente que recibe a la persona"], ["p", "componente tras el autómata"], ["a", "componente que llega a la cinta"], ["c", "componente que vuelve al autómata"]] as const).map(([k, t]) => [k, t, 4] as const),
  caption: "Cinta de cajas",
  parado: "Cinta parada",
  estado: (_, ok) => (ok ? "La caja llega y la cinta se para" : "La cinta no funciona"),
  pie: [240, 304],
  check: checkSystem,
  dibujo: (s, { tested, ok, toca }) => (
    <>
      <Caja x={240} y={66} w={120} h={50} text="autómata" size={22} color={TPAL.ink} fill="#ffffff" />
      <Flecha x1={150} y1={66} x2={177} y2={66} width={3.4} head={8} /><Flecha x1={302} y1={66} x2={330} y2={66} width={3.4} head={8} />
      <Flecha x1={398} y1={92} x2={398} y2={134} width={5} head={10} /><Flecha x1={398} y1={188} x2={398} y2={222} width={5} head={10} />
      <Flecha x1={82} y1={224} x2={82} y2={189} width={3.4} head={8} color={TPAL.ok} /><P d="M150,142 L196,96 l-12,3 M196,96 l-3,12" s={TPAL.ok} w={3.4} />
      <R x={40} y={240} w={400} h={16} f={TPAL.steelMid} s={TPAL.steelDark} rx={8} /><circle cx={54} cy={262} r={9} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={2.4} /><circle cx={426} cy={262} r={9} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={2.4} />
      <R x={tested && ok ? 110 : 270} y={204} w={46} h={35} f={TPAL.accentSoft} s={TPAL.accent} sw={2.4} rx={3} />
      {([["o", 82, 66], ["p", 398, 66], ["a", 398, 162], ["c", 82, 162]] as const).map(([k, x, y]) => (
        <Press key={k} {...toca(k)}><R x={x - 66} y={y - 25} w={132} h={50} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={2.4} rx={8} /><T x={x} y={y + 8} size={22} bold color={TPAL.blueprint}>{PIEZA[s[k]]}</T></Press>
      ))}
    </>
  ),
});
