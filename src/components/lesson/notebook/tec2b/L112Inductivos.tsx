"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 3. Finales de carrera y detectores inductivos. */

const D0 = [2, 8, 15] as const;
type K = "tipo" | "d";
export function checkCans({ tipo, d }: Sel<K>) {
  if (tipo === 0) return mal("El final de carrera toca todo lo que pasa: cuenta también las botellas, se desgasta y vuelca las latas.");
  if (tipo === 2) return mal("El detector magnético solo nota materiales ferromagnéticos. El aluminio no lo es.");
  if (D0[d] < 6) return mal("Las latas pasan a 6 mm y el detector solo llega a 2. No ve ninguna.");
  if (D0[d] > 12) return mal("Con 15 mm de alcance detecta también la guía metálica, que está a 12 mm: se queda siempre activado.");
  return bien("El inductivo reacciona al aluminio, no al plástico. Con 8 mm llega a las latas, a 6, y no a la guía, a 12.");
}
const Lata = ({ x, y }: { x: number; y: number }) => <g pointerEvents="none"><R x={x - 14} y={y - 46} w={28} h={46} f={TPAL.steelMid} rx={4} sw={2.4} /><P d={`M${x - 14},${y - 32} h28 M${x - 14},${y - 14} h28`} s={TPAL.steelStroke} w={2} /></g>;
const Botella = ({ x, y }: { x: number; y: number }) => <P d={`M${x - 11},${y} V${y - 32} L${x - 5},${y - 42} V${y - 54} H${x + 5} V${y - 42} L${x + 11},${y - 32} V${y} Z`} f={TPAL.waterSoft} s={TPAL.water} w={2.6} />;

export default crear<K>({
  id: "tec2b-112",
  title: "Finales de carrera y detectores inductivos",
  hojas: [
    hoja("Final de carrera", "Detectar tocando", "El interruptor de la luz de la nevera es uno de ellos.", [
      ["Un **final de carrera** es un interruptor que cambia sus contactos cuando una pieza **empuja** su palanca, su émbolo o su varilla."],
      ["Es sencillo, barato y detecta **cualquier material**. Pero necesita contacto: **se desgasta**, y el polvo y la humedad pueden estropearlo."],
    ], [
      ["Final de carrera de palanca", <>
        <R x={270} y={120} w={110} h={90} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <P d="M290,120 L232,64" s={TPAL.steelStroke} w={8} />
        <circle cx={228} cy={60} r={13} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={3} />
        <R x={70} y={36} w={110} h={64} f={TPAL.copperLight} s={TPAL.copperDark} sw={3} />
        <Flecha x1={84} y1={130} x2={170} y2={130} color={TPAL.accent} width={5} head={10} />
        <T x={125} y={76} size={22} bold color={TPAL.copperDark}>pieza</T>
        <T x={325} y={173} size={21} bold color={TPAL.blueprint}>contactos</T>
      </>],
      ["Ventajas e inconvenientes", <Tabla key="t" x={50} y={70} cols={["a favor", "en contra"]} widths={[180, 200]} rowH={50} size={21} rows={[["barato", "se desgasta"], ["sencillo", "teme el polvo"], ["todo material", "tiene que tocar"]]} />],
    ]),
    hoja("El inductivo", "Detectar metal sin tocarlo", "Crea un campo magnético y nota cuándo algo le roba energía.", [
      ["Lleva un circuito **oscilador** cuya bobina crea un **campo magnético variable**. Si se acerca un metal, aparecen en él **corrientes de Foucault** que consumen energía."],
      ["La oscilación se debilita y la salida cambia. Solo funciona con **metales**, hasta unos **40 mm**. Al no tocar, no se desgasta."],
    ], [
      ["Campo de un detector inductivo", <>
        <R x={60} y={110} w={150} h={80} f={TPAL.steelMid} s={TPAL.ink} sw={3} rx={6} />
        <R x={210} y={116} w={16} h={68} f={TPAL.blueprint} s={TPAL.ink} />
        {[26, 48, 70].map((r) => <P key={r} d={`M230,${150 - r} Q${230 + r * 1.5},150 230,${150 + r}`} s={TPAL.accent} w={3} />)}
        <R x={350} y={90} w={30} h={120} f={TPAL.steelLight} s={TPAL.ink} sw={3} />
        <T x={365} y={240} size={22} bold>metal</T>
        <T x={280} y={60} size={21} bold color={TPAL.accent}>campo</T>
      </>],
      ["La oscilación se amortigua ante el metal", <>
        <Curvas p={{ x: 50, y: 150, w: 380, h: 100, x0: 0, x1: 20, y0: -1.2, y1: 1.2 }} xn="" curvas={[[(t) => (t < 9 ? 1 : 0.25 + 0.75 * Math.exp(-(t - 9))) * Math.sin(t * 4), TPAL.accent]]} />
        <T x={136} y={200} size={21} bold>sin metal</T>
        <T x={330} y={200} size={21} bold color={TPAL.warn}>metal cerca</T>
      </>],
    ]),
    hoja("El catálogo", "Alcance e histéresis", "Conecta a una distancia y suelta un poco más lejos.", [
      ["El fabricante da la **distancia de reacción**. La **histéresis** suele ser el **15 %**: con 8 mm conecta a 8 y desconecta a 9,2 mm. Así no parpadea."],
      ["El cable lleva tres hilos: **marrón**, positivo; **azul**, negativo; **negro**, salida.", "Hay detectores **magnéticos** sin alimentación, pero solo ven materiales ferromagnéticos, como el acero."],
    ], [
      ["Conecta a 8 mm y desconecta a 9,2 mm", <>
        <R x={50} y={110} w={90} h={70} f={TPAL.steelMid} s={TPAL.ink} sw={3} rx={6} />
        <P d="M280,70 V220" s={TPAL.ok} dash="8 6" w={3.4} />
        <P d="M330,70 V220" s={TPAL.warn} dash="8 6" w={3.4} />
        <Cota x1={140} y1={250} x2={280} y2={250} text="8 mm" tx={210} ty={280} size={21} />
        <T x={234} y={60} size={21} bold color={TPAL.ok}>conecta</T>
        <T x={390} y={60} size={21} bold color={TPAL.warn}>desconecta</T>
      </>],
      ["Los tres hilos del detector", <>
        <R x={40} y={90} w={120} h={130} f={TPAL.steelMid} s={TPAL.ink} sw={3} rx={8} />
        {[["positivo", "#8b5a2b", 115], ["salida", TPAL.ink, 155], ["negativo", TPAL.blueprint, 195]].map(([t, c, y]) => <g key={String(t)}><P d={`M160,${y} H310`} s={String(c)} w={7} /><T x={376} y={Number(y) + 7} size={22} bold color={String(c)}>{String(t)}</T></g>)}
      </>],
    ]),
  ],
  eyebrow: "Elige el detector",
  reto: "Contar solo las latas",
  say: "Pasan latas de aluminio y botellas de plástico. ¿Qué tienen las unas que no tengan las otras?",
  pista: "El aluminio es metal, pero no lo atrae un imán. El alcance debe quedar entre las latas y la guía.",
  lead: "Por la cinta pasan latas de aluminio y botellas de plástico, a 6 mm del detector. Detrás, a 12 mm, hay una guía de metal.",
  hint: "Elige el tipo de detector y su distancia de reacción.",
  action: "Mover la cinta",
  inicial: { tipo: 0, d: 0 },
  filas: [["tipo", "Detector", "detector", ["Palanca", "Inductivo", "Magnético"]], ["d", "Alcance, en mm", "alcance", ["2", "8", "15"]]],
  caption: "Cinta vista de frente",
  panel: "Recuento",
  pruebas: ({ tipo, d }) => {
    const ve = tipo === 0 || (tipo === 1 && d > 0);
    return [["Latas", ve ? "las cuenta" : "no las ve", ve], ["Botellas", tipo === 0 ? "las cuenta" : "las ignora", tipo > 0], ["Guía de metal", tipo > 0 && d === 2 ? "la detecta" : "la ignora", !(tipo > 0 && d === 2)]];
  },
  parado: "Cinta parada",
  estado: (_, ok) => (ok ? "Cuenta solo las latas" : "El recuento sale mal"),
  placa: ["Buen detector", "Otro detector"],
  check: checkCans,
  dibujo: ({ tipo, d }, { tested, ok }) => (
    <>
      <R x={16} y={96} w={210} h={12} f={TPAL.steelDark} />
      <T x={186} y={84} size={16} bold color={TPAL.muted}>guía</T>
      <R x={14} y={176} w={212} h={12} f={TPAL.stoneMid} s={TPAL.stoneStroke} />
      <Botella x={52} y={175} /><Lata x={120} y={175} /><Botella x={190} y={175} />
      {tipo > 0 && <path d={`M96,212 Q120,${212 - [30, 120, 226][d]} 144,212 Z`} fill={TPAL.accent} opacity={0.22} />}
      <R x={96} y={212} w={48} h={48} f={tested && ok ? TPAL.okSoft : TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={5} />
      {tipo === 0 && <P d="M112,212 L98,190" s={TPAL.steelStroke} w={5} />}
      <T x={176} y={242} size={16} bold color={TPAL.blueprint}>{`${D0[d]} mm`}</T>
    </>
  ),
});
