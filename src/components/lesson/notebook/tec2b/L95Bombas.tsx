"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { ACEITE } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Dentada } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 7. Instalaciones hidráulicas y bombas. */

const TIPO = ["Engran.", "Paletas", "Pistones"] as const;
const PMAX = [200, 175, 700] as const;
const CC = [16, 28, 40] as const;
/** Caudal real, en l/min, a 1 450 rpm con un rendimiento volumétrico del 95 %. */
export const pumpFlow = (cc: number, eta = 0.95) => (cc * 1450 * eta) / 1000;
type K = "tipo" | "cc";
export function checkBomba({ tipo, cc }: Sel<K>) {
  if (PMAX[tipo] < 350) return mal(`Una bomba de ${tipo ? "paletas" : "engranajes"} llega a unos ${PMAX[tipo]} bar. La prensa trabaja a 350: se rompería.`);
  const q0 = pumpFlow(CC[cc]);
  if (q0 < 35) return mal(`Con ${CC[cc]} cm³ por vuelta entrega ${n(q0, 0)} l/min. La prensa necesita 35 para bajar a tiempo.`);
  if (q0 > 45) return mal(`Con ${CC[cc]} cm³ por vuelta entrega ${n(q0, 0)} l/min. A 350 bar pediría más potencia de la que tiene el motor.`);
  return bien(`Una bomba de pistones aguanta los 350 bar. Con 28 cm³ por vuelta y 1 450 rpm entrega ${n(q0, 0)} l/min.`);
}
const Bomba = ({ x, y, tipo, k = 1 }: { x: number; y: number; tipo: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} pointerEvents="none">
    {tipo === 0 && (
      <>
        <R x={-34} y={-58} w={68} h={116} f={ACEITE} s={TPAL.steelStroke} sw={3} rx={32} />
        <Dentada x={0} y={-24} r={28} z={11} />
        <Dentada x={0} y={24} r={28} z={11} />
      </>
    )}
    {tipo === 1 && (
      <>
        <circle r={46} fill={ACEITE} stroke={TPAL.steelStroke} strokeWidth={3} />
        <circle cx={0} cy={9} r={33} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
        {[30, 90, 150, 210, 270, 330].map((a) => {
          const [c, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
          const far = -9 * s + Math.sqrt(81 * s * s + 46 * 46 - 81);
          return <P key={a} d={`M${q(18 * c)},${q(9 + 18 * s)} L${q(far * c)},${q(9 + far * s)}`} s={TPAL.accent} w={3.2} />;
        })}
      </>
    )}
    {tipo === 2 && (
      <>
        <R x={-14} y={-46} w={58} h={92} f={TPAL.steelMid} sw={3} />
        {[-30, 30].map((y0) => <g key={y0}><R x={-12} y={y0 - 9} w={54} h={18} f={ACEITE} sw={2} /><R x={-36} y={y0 - 7} w={y0 < 0 ? 40 : 58} h={14} f={TPAL.steelLight} sw={2} /></g>)}
        <P d="M-46,-50 L-28,50" s={TPAL.accent} w={7} />
        <P d="M-66,0 H-40" s={TPAL.steelStroke} w={8} />
      </>
    )}
  </g>
);

export default crear<K>({
  id: "tec2b-95",
  title: "Instalaciones hidráulicas y bombas",
  hojas: [
    hoja("¿Aire o aceite?", "Cuándo merece la pena", "Si hay que mover toneladas o parar con precisión, aceite.", [
      ["La hidráulica trabaja a **más de 150 bar**: hace grandes esfuerzos con piezas pequeñas. Regula bien la velocidad, invierte el sentido al instante y **para en cualquier punto**. Una limitadora la protege de sobrecargas."],
      ["El aire es limpio, barato y se tira a la calle, sin retorno. Pero es **compresible**: cuesta mantener una velocidad o una posición.", "El aceite necesita tubos de vuelta, y su instalación es corta: el grupo se pone **junto a la máquina**."],
    ], [
      ["Presiones de trabajo habituales", <Barras key="b" x={130} y={90} w={210} max={200} h={36} gap={76} size={20} rows={[["neumática", 6, "6 bar", TPAL.blueprint], ["hidráulica", 200, "200 bar", TPAL.copperMid]]} />],
      ["Comparación entre aire y aceite", <Tabla key="t" x={24} y={50} cols={["", "aire", "aceite"]} widths={[152, 130, 150]} rowH={48} size={20} rows={[["fuerza", "pequeña", "enorme"], ["parar a medias", "difícil", "fácil"], ["retorno", "no", "sí"], ["red", "larga", "corta"]]} />],
    ]),
    hoja("La instalación", "Del motor al trabajo", "Sigue la energía: eléctrica, mecánica, hidráulica y otra vez mecánica.", [
      ["El **motor eléctrico** mueve la **bomba**, que empuja el aceite. Las **tuberías** lo llevan, las **válvulas** lo dirigen y los **cilindros** o motores hacen el trabajo."],
      ["Las bombas de automatización son **hidrostáticas**: mueven un volumen fijo por vuelta, la **cilindrada**. El caudal real es algo menor por las fugas:", "=\\eta_v = \\dfrac{Q_{real}}{Q_{te\\acute{o}rico}}"],
    ], [
      ["Cadena de una instalación hidráulica", <>
        {[["motor", 84, 70], ["bomba", 240, 70], ["tuberías", 396, 70], ["válvulas", 396, 210], ["cilindro", 240, 210]].map(([t, x, y]) => <Caja key={String(t)} x={Number(x)} y={Number(y)} w={112} h={54} text={String(t)} size={21} />)}
        <Flecha x1={144} y1={70} x2={180} y2={70} color={TPAL.accent} width={4} head={9} />
        <Flecha x1={300} y1={70} x2={336} y2={70} color={TPAL.accent} width={4} head={9} />
        <Flecha x1={396} y1={100} x2={396} y2={180} color={TPAL.accent} width={4} head={9} />
        <Flecha x1={336} y1={210} x2={300} y2={210} color={TPAL.accent} width={4} head={9} />
      </>],
      ["Caudal teórico y real", <Barras key="b" x={120} y={90} w={210} max={54.3} h={36} gap={76} size={20} rows={[["teórico", 54.3, "54,3 l/min", TPAL.blueprint], ["real", 43.4, "43,4 l/min", TPAL.accent]]} />],
    ]),
    hoja("Tipos de bomba", "Engranajes, paletas y pistones", "Cuanta más presión, más caras y más ajustadas.", [
      ["**Engranajes**: sencilla y barata, hasta unos 200 bar. Con 12 dientes, módulo 4, 30 mm de ancho y 1 500 rpm:", "=Q = \\dfrac{\\pi\\,z\\,m^2\\,h\\,n}{500\\,000} = 54{,}3\\ \\text{l/min}", "Con un rendimiento volumétrico de 0,8 quedan 43,4 l/min."],
      ["**Paletas**: más silenciosa; si se mueve el rotor, cambia el caudal. **Pistones**: la más cara, hasta **700 bar** y con un rendimiento volumétrico del 95 %. **Tornillo**: muy silenciosa y sin vibraciones."],
    ], [
      ["Bomba de engranajes", <>
        <Bomba x={240} y={150} tipo={0} k={1.9} />
        <Flecha x1={70} y1={150} x2={160} y2={150} color={TPAL.copperDark} width={6} head={11} />
        <Flecha x1={320} y1={150} x2={410} y2={150} color={TPAL.warn} width={6} head={11} />
        <T x={112} y={128} size={21} bold color={TPAL.copperDark}>aspira</T>
        <T x={368} y={128} size={21} bold color={TPAL.warn}>impulsa</T>
        <T x={240} y={294} size={20}>el aceite va por fuera, entre los dientes</T>
      </>],
      ["Bombas de paletas y de pistones", <>
        <Bomba x={120} y={130} tipo={1} k={1.6} />
        <Bomba x={362} y={130} tipo={2} k={1.5} />
        <T x={120} y={246} size={22} bold>paletas</T>
        <T x={362} y={246} size={22} bold>pistones</T>
        <T x={120} y={274} size={20} color={TPAL.muted}>silenciosa</T>
        <T x={362} y={274} size={20} color={TPAL.accent}>hasta 700 bar</T>
      </>],
    ]),
  ],
  eyebrow: "Elige la bomba",
  reto: "Una prensa a 350 bar",
  say: "La presión descarta tipos. El caudal decide el tamaño.",
  pista: "Solo un tipo pasa de 200 bar. El caudal es la cilindrada por las vueltas, menos un 5 %.",
  lead: "La prensa trabaja a 350 bar y necesita entre 35 y 45 l/min. El motor gira a 1 450 rpm y la bomba pierde un 5 % de caudal.",
  hint: "Elige el tipo de bomba y su cilindrada, el volumen que mueve en cada vuelta.",
  action: "Prensar",
  inicial: { tipo: 0, cc: 0 },
  filas: [["tipo", "Tipo de bomba", "tipo", TIPO], ["cc", "Cilindrada, en cm³ por vuelta", "cilindrada", ["16", "28", "40"]]],
  caption: "Bomba de la prensa",
  panel: "Condiciones",
  pruebas: ({ tipo, cc }) => {
    const v = pumpFlow(CC[cc]);
    return [["Aguanta 350", `${PMAX[tipo]} bar`, PMAX[tipo] >= 350], ["De 35 a 45", `${n(v, 0)} l/min`, v >= 35 && v <= 45]];
  },
  parado: "Bomba parada",
  estado: (_, ok) => (ok ? "Prensa a 350 bar" : "La bomba no sirve"),
  placa: ["Bomba adecuada", "No vale"],
  check: checkBomba,
  dibujo: ({ tipo, cc }) => (
    <>
      <Bomba x={124} y={150} tipo={tipo} k={1.05 + cc * 0.22} />
      <T x={124} y={266} size={19} color={TPAL.muted}>{`${CC[cc]} cm³ por vuelta`}</T>
    </>
  ),
});
