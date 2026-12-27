"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { ACEITE, AIRE, Embolo, Fuente, Tanque } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota, Suelo } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 1. Fluidos hidráulicos: densidad y presión de vapor. */

const VOL = [700, 1100, 1500] as const;
const ALT = [1, 3, 6] as const;
const TUBO = [10, 16, 25] as const;
export const mass = (litres: number) => litres * 0.9;
/** Presión absoluta a la entrada de la bomba, en bar, con 30 l/min: atmósfera menos altura y menos lo que gasta el tubo. */
export function inlet(height: number, mm: number) {
  const v = 5e-4 / (Math.PI * (mm / 2000) ** 2);
  return Math.max(0, 1.013 - (900 * 9.8 * height + 5 * 450 * v * v) / 1e5);
}
type K = "vol" | "alt" | "tubo";
export function checkPump({ vol, alt, tubo }: Sel<K>) {
  if (VOL[vol] < 1000) return mal(`Con ${VOL[vol]} l no se llega a los 1 000 l que pide la instalación.`);
  if (mass(VOL[vol]) > 1000) return mal(`${n(VOL[vol], 0)} l de aceite son ${n(mass(VOL[vol]), 0)} kg y la bancada aguanta 1 000 kg.`);
  const p = inlet(ALT[alt], TUBO[tubo]);
  if (p < 0.8) return mal(`A la bomba llegan ${n(p)} bar absolutos. ${ALT[alt] > 1 ? "Está demasiado alta: la atmósfera gasta su presión en subir el aceite." : "El tubo es estrecho y el aceite va muy deprisa."} Con tan poca presión se forman burbujas.`);
  return bien(`El aceite pesa ${n(mass(VOL[vol]), 0)} kg y a la bomba llegan ${n(p)} bar absolutos: no hay cavitación.`);
}

export default crear<K>({
  id: "tec2b-89",
  title: "Fluidos hidráulicos: densidad y presión de vapor",
  hojas: [
    hoja("Aire o aceite", "Un fluido que no se encoge", "Aprieta una jeringa con aire y otra con agua: esa es toda la diferencia.", [
      ["El aire se comprime. El **aceite**, casi nada: a **70 bar** se encoge un **0,5 %**. Por eso se toma como **incompresible** y mueve cargas enormes con mucha precisión."],
      ["El aire usado se suelta a la calle. El aceite vuelve al depósito por un **circuito de retorno**.", ">Con la bomba parada puede quedar **presión residual**. Un tubo roto a alta presión corta como un cuchillo: antes de abrir, se descarga el circuito."],
    ], [
      ["El aire se encoge y el aceite no", <>
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${70 + k * 210} 0)`}>
            <R x={0} y={70} w={110} h={150} sw={3} />
            <R x={0} y={k ? 92 : 170} w={110} h={k ? 128 : 50} f={k ? ACEITE : AIRE} sw={3} />
            <R x={2} y={k ? 78 : 156} w={106} h={14} f={TPAL.steelDark} />
            <R x={48} y={40} w={14} h={k ? 38 : 116} f={TPAL.steelMid} />
            <Flecha x1={86} y1={16} x2={86} y2={62} color={TPAL.accent} width={5} head={10} />
            <T x={55} y={250} size={22} bold color={k ? TPAL.copperDark : TPAL.blueprint}>{k ? "aceite" : "aire"}</T>
          </g>
        ))}
        <T x={240} y={292} size={21}>la misma fuerza en los dos</T>
      </>],
      ["El aceite vuelve al depósito", <>
        <Tanque x={150} y={200} w={180} h={80} nivel={0.7} />
        <Embolo x={150} y={40} w={150} h={54} pos={0.5} tras={ACEITE} del="#fdebc8" />
        <P d="M166,94 V240" w={6} s={TPAL.copperMid} />
        <P d="M284,94 V210" w={6} s={TPAL.copperMid} />
        <Fuente x={166} y={158} r={18} aceite />
        <Flecha x1={284} y1={120} x2={284} y2={190} color={TPAL.accent} width={5} head={10} />
        <T x={344} y={162} size={21} bold color={TPAL.accent}>retorno</T>
        <T x={104} y={164} size={21} bold>bomba</T>
      </>],
    ]),
    hoja("Densidad", "Cuánto pesa un depósito", "Kilos por litro: con eso y el volumen tienes la masa.", [
      ["La **densidad** es la masa entre el volumen. La **relativa** la compara con el agua y no lleva unidades:", "=d = \\dfrac{m}{V}", "Un aceite hidráulico ronda **0,9 kg/dm³**: 0,9 veces la del agua."],
      ["Un depósito de **1 100 l** contiene:", "=m = d\\,V = 0{,}9\\cdot 1\\,100 = 990\\ \\text{kg}", "Como el aceite es incompresible, su densidad no cambia al subir la presión."],
    ], [
      ["Un litro de agua y uno de aceite", <>
        {[["agua", "1 kg", TPAL.waterSoft, 100], ["aceite", "0,9 kg", ACEITE, 290]].map(([name, m, f, x]) => (
          <g key={String(name)}>
            <R x={Number(x)} y={90} w={100} h={100} f={String(f)} sw={3} />
            <T x={Number(x) + 50} y={148} size={24} bold>{String(m)}</T>
            <T x={Number(x) + 50} y={222} size={22} bold>{String(name)}</T>
          </g>
        ))}
        <T x={245} y={64} size={21} color={TPAL.muted}>un litro de cada uno</T>
      </>],
      ["Depósito de 1 100 litros", <>
        <Tanque x={90} y={60} w={200} h={150} nivel={0.8} />
        <T x={190} y={150} size={25} bold color={TPAL.copperDark}>1 100 l</T>
        <T x={390} y={130} size={25} bold color={TPAL.accent}>990 kg</T>
        <Suelo x1={70} x2={310} y={214} />
      </>],
    ]),
    hoja("Presión de vapor", "Hervir en frío", "Un líquido hierve cuando a su alrededor no hay presión que lo impida.", [
      ["Cada líquido tiene una **presión de vapor**, que solo depende de la temperatura. Si la presión baja hasta ella, el líquido **hierve** aunque esté frío. El agua a 20 °C lo hace a **0,024 bar**."],
      ["En un estrechamiento o a la entrada de una bomba la presión puede bajar tanto que aparecen burbujas. Al llegar a una zona de más presión, **implosionan** y arrancan metal: es la **cavitación**.", "El **golpe de ariete** es otra cosa: el tirón de presión al cortar el flujo de repente."],
    ], [
      ["Presión y ebullición del agua a 20 grados", <>
        <Barras x={170} y={76} w={210} max={1} h={36} gap={76} size={20} rows={[["atmósfera", 1.013, "1,013 bar", TPAL.blueprint], ["hierve a", 0.024, "0,024 bar", TPAL.warn]]} />
        <T x={240} y={262} size={21}>agua a 20 °C</T>
      </>],
      ["Burbujas en un estrechamiento", <>
        <P d="M20,90 H160 L210,130 H270 L320,90 H460 V210 H320 L270,170 H210 L160,210 H20 Z" f={ACEITE} s={TPAL.steelStroke} w={3} />
        {[[218, 142], [236, 158], [252, 142], [268, 156], [290, 146]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={6} fill="#ffffff" stroke={TPAL.warn} strokeWidth={2.2} />)}
        {[[340, 120], [356, 176], [378, 140]].map(([x, y]) => <P key={x} d={`M${x - 9},${y} H${x + 9} M${x},${y - 9} V${y + 9} M${x - 6},${y - 6} L${x + 6},${y + 6}`} s={TPAL.warn} w={2.6} />)}
        <T x={240} y={108} size={20} bold color={TPAL.warn}>burbujas</T>
        <T x={376} y={240} size={20} bold color={TPAL.warn}>implosionan</T>
        <Flecha x1={50} y1={150} x2={130} y2={150} color={TPAL.copperDark} width={5} head={10} />
      </>],
    ]),
  ],
  eyebrow: "Coloca la bomba",
  reto: "Una bomba sin burbujas",
  say: "La atmósfera empuja el aceite hacia la bomba. No le pidas demasiado.",
  pista: "Calcula la masa con 0,9 kg por litro. Para la bomba, cuanto más baja y más ancho el tubo, mejor.",
  lead: "Hacen falta al menos 1 000 l de aceite y la bancada aguanta 1 000 kg. A la bomba deben llegar 0,8 bar absolutos o más.",
  hint: "Elige el volumen de aceite, la altura de la bomba sobre el aceite y el tubo de aspiración. El caudal es de 30 l/min.",
  action: "Arrancar la bomba",
  inicial: { vol: 0, alt: 2, tubo: 0 },
  filas: [["vol", "Aceite, en litros", "volumen", ["700", "1 100", "1 500"]], ["alt", "Altura de la bomba, en metros", "altura", ["1", "3", "6"]], ["tubo", "Tubo de aspiración, en mm", "tubo", ["10", "16", "25"]]],
  caption: "Depósito y bomba",
  panel: "Condiciones",
  pruebas: ({ vol, alt, tubo }) => {
    const p = inlet(ALT[alt], TUBO[tubo]);
    return [["Hay 1 000 l", VOL[vol] >= 1000 ? "sí" : "no", VOL[vol] >= 1000], ["Peso ≤ 1 000 kg", `${n(mass(VOL[vol]), 0)} kg`, mass(VOL[vol]) <= 1000], ["Entrada ≥ 0,8", `${n(p)} bar`, p >= 0.8]];
  },
  parado: "Bomba parada",
  estado: ({ alt, tubo }, ok) => (ok ? "Aspira sin burbujas" : inlet(ALT[alt], TUBO[tubo]) < 0.8 ? "La bomba cavita" : "El depósito no vale"),
  placa: ["Bomba bien puesta", "No vale"],
  check: checkPump,
  dibujo: ({ vol, alt, tubo }, { tested }) => {
    const y = [172, 118, 64][alt];
    const w = [4, 7, 12][tubo];
    const bubbles = tested && inlet(ALT[alt], TUBO[tubo]) < 0.8;
    return (
      <>
        <Tanque x={30} y={190} w={130} h={80} nivel={[0.45, 0.7, 0.95][vol]} />
        <P d={`M110,254 V${y}`} s={TPAL.steelStroke} w={w + 4} />
        <P d={`M110,254 V${y}`} s={ACEITE} w={w} />
        {bubbles && [0, 1, 2].map((k) => <circle key={k} cx={110 + (k % 2 ? 9 : -9)} cy={y + 26 + k * 11} r={4} fill="#ffffff" stroke={TPAL.warn} strokeWidth={2} />)}
        <Fuente x={110} y={y} r={17} aceite />
        <Cota x1={186} y1={y} x2={186} y2={214} text={`${ALT[alt]} m`} tx={196} ty={(y + 214) / 2 + 6} anchor="start" size={18} />
      </>
    );
  },
});
