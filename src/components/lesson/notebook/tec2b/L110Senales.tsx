"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Fila, Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 1. Señales y transductores. */

const BITS = [4, 5, 6, 10] as const;
/** Salto de temperatura entre dos lecturas seguidas al repartir 200 °C en 2ⁿ valores. */
export const jump = (bits: number) => 200 / (2 ** bits - 1);
type K = "sonda" | "bits";
export function checkOven({ sonda, bits }: Sel<K>) {
  if (sonda === 0) return mal("El contacto bimetálico solo distingue dos estados: frío o caliente. Por muchos bits que uses, no hay más información.");
  const j = jump(BITS[bits]);
  if (j > 5) return mal(`Con ${BITS[bits]} bits hay ${2 ** BITS[bits]} valores: la lectura salta de ${n(j, 1)} en ${n(j, 1)} °C. El salto máximo es de 5 °C.`);
  if (BITS[bits] === 10) return mal("Con 10 bits hay 1 024 valores. Cumple de sobra, pero cuesta más y nadie nota décimas de grado en un horno.");
  return bien(`La sonda da una señal analógica y 6 bits la reparten en 64 valores: un salto de ${n(j, 1)} °C.`);
}

export default crear<K>({
  id: "tec2b-110",
  title: "Señales y transductores",
  hojas: [
    hoja("De qué hablamos", "Todo acaba en voltios", "Una tensión se transporta, se amplifica y se procesa con facilidad.", [
      ["El **sensor** es el elemento que está en contacto con la magnitud. El **transductor** la convierte en una señal eléctrica y el **transmisor** la deja en un valor **normalizado**."],
      ["En una cisterna, la **boya** toca el agua: es el sensor. Al subir, mueve un **reóstato**, que da una tensión proporcional al nivel.", "A menudo se usan las palabras sensor, captador y transductor como sinónimos."],
    ], [
      ["Cadena de medida", <><Fila x={6} y={130} items={["sensor", "transductor", "transmisor"]} w={108} size={17} /><T x={208} y={196} size={21} bold color={TPAL.accent}>voltios</T><T x={376} y={196} size={21} bold color={TPAL.accent}>4 a 20 mA</T></>],
      ["Boya unida a un reóstato", <>
        <P d="M60,70 V250 H230 V70" s={TPAL.steelStroke} w={5} />
        <R x={63} y={160} w={164} h={87} f={TPAL.waterSoft} s="none" />
        <P d="M63,160 H227" s={TPAL.water} w={3} />
        <circle cx={145} cy={157} r={19} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={3} />
        <P d="M145,138 V50 H330 V130" s={TPAL.steelStroke} w={5} />
        <Flecha x1={330} y1={130} x2={350} y2={130} color={TPAL.steelStroke} width={5} head={9} />
        <R x={366} y={60} w={26} h={140} s={TPAL.blueprint} sw={3} f={TPAL.blueprintSoft} />
        <T x={145} y={216} size={21} bold color={TPAL.copperDark}>sensor</T>
        <T x={378} y={232} size={21} bold color={TPAL.blueprint}>reóstato</T>
      </>],
    ]),
    hoja("Tres tipos de señal", "Continua, a saltos o sí o no", "La misma temperatura se puede contar de tres maneras.", [
      ["**Analógica**: cambia de forma continua, como el mercurio de un termómetro. **Digital**: salta de un valor a otro, como un visualizador que pasa de 118 a 119 °C."],
      ["**Binaria**: es digital con solo **dos estados**: marcha o paro, abierto o cerrado. Una luz que se enciende al llegar a 120 °C es binaria."],
    ], [
      ["Señal analógica y señal digital", <>
        <Curvas p={{ x: 40, y: 210, w: 170, h: 130, x0: 0, x1: 8, y0: 0, y1: 8 }} xn="" curvas={[[(t) => 1 + t * 0.8, TPAL.blueprint]]} />
        <Curvas p={{ x: 270, y: 210, w: 170, h: 130, x0: 0, x1: 8, y0: 0, y1: 8 }} xn="" curvas={[[(t) => 1 + Math.floor(t) * 0.8, TPAL.accent]]} />
        <T x={125} y={252} size={22} bold color={TPAL.blueprint}>analógica</T>
        <T x={355} y={252} size={22} bold color={TPAL.accent}>digital</T>
      </>],
      ["Señal binaria", <>
        <P d="M60,210 H200 V100 H350 V210 H420" s={TPAL.warn} w={5} />
        <P d="M60,60 V230 H430" w={2.6} />
        <T x={275} y={84} size={22} bold color={TPAL.warn}>encendido</T>
        <T x={130} y={194} size={22} bold color={TPAL.muted}>apagado</T>
        <T x={40} y={108} size={22} bold>1</T><T x={40} y={218} size={22} bold>0</T>
      </>],
    ]),
    hoja("Pasar a bits", "El conversor A/D", "Más bits, escalones más pequeños.", [
      ["Un **conversor analógico-digital** reparte el rango en intervalos y da a cada uno un código binario. Con n bits hay 2ⁿ intervalos:", "=\\text{resolución} = \\dfrac{\\text{rango}}{2^n}"],
      ["Con 12 V y **8 bits**, 12/256 = 0,047 V por escalón. Cada bit más **divide el escalón por dos**: con 10 bits es cuatro veces menor que con 8."],
    ], [
      ["Una rampa repartida en ocho escalones", <>
        <Curvas p={{ x: 60, y: 240, w: 340, h: 180, x0: 0, x1: 8, y0: 0, y1: 8 }} xn="" curvas={[[(t) => t, TPAL.blueprint], [(t) => Math.min(7, Math.floor(t)), TPAL.accent]]} />
        <T x={340} y={210} size={22} bold color={TPAL.accent}>3 bits; 8 valores</T>
      </>],
      ["Escalón según los bits", <Barras key="b" x={110} y={70} w={210} max={1.5} h={34} gap={66} size={21} rows={[["3 bits", 1.5, "1,5 V", TPAL.warn], ["4 bits", 0.75, "0,75 V", TPAL.copperMid], ["8 bits", 0.047, "0,047 V", TPAL.ok]]} />],
    ]),
  ],
  eyebrow: "Digitaliza",
  reto: "El termómetro digital de un horno",
  say: "Cuenta cuántos valores distintos necesitas. Luego busca la potencia de 2 que los cubre.",
  pista: "De 50 a 250 °C de 5 en 5 hay 41 valores.",
  lead: "El horno trabaja entre 50 y 250 °C y el visor debe dar saltos de 5 °C como mucho, sin gastar más de lo necesario.",
  hint: "Elige el sensor y los bits del conversor.",
  action: "Calentar el horno",
  inicial: { sonda: 0, bits: 0 },
  filas: [["sonda", "Sensor", "sensor", ["Contacto", "Sonda"]], ["bits", "Bits del conversor", "bits", ["4", "5", "6", "10"]]],
  caption: "Lectura al calentar",
  panel: "El visor",
  pruebas: ({ sonda, bits }) => [["Valores", sonda ? n(2 ** BITS[bits], 0) : "2", sonda === 1 && 2 ** BITS[bits] >= 41], ["Salto ≤ 5 °C", sonda ? `${n(jump(BITS[bits]), 1)} °C` : "200 °C", sonda === 1 && jump(BITS[bits]) <= 5], ["Precio", bits === 3 ? "alto" : "ajustado", bits < 3]],
  parado: "Horno frío",
  estado: (_, ok) => (ok ? "Lectura fina" : "El visor no convence"),
  placa: ["Bien elegido", "No vale"],
  check: checkOven,
  dibujo: ({ sonda, bits }, { tested }) => {
    const j = jump(BITS[bits]);
    return <Curvas p={{ x: 36, y: 250, w: 190, h: 180, x0: 50, x1: 250, y0: 30, y1: 260 }} xn="temperatura" yn="lectura" size={16} curvas={[[(t) => t, TPAL.steelDark, "6 5"], ...(tested ? [[sonda ? (t: number) => 50 + Math.round((t - 50) / j) * j : (t: number) => (t < 150 ? 50 : 250), TPAL.accent] as const] : [])]} />;
  },
});
