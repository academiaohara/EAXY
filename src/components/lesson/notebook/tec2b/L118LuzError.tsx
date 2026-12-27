"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 9. Transductores de luz y detectores de error. */

const RF = [1, 10, 100] as const;
/** Luz, en lux, a la que se enciende la farola: la LDR tiene 2 kΩ a 100 lux y el umbral es media alimentación. */
export const dusk = (kohm: number) => 200 / kohm;
type K = "pos" | "r" | "mira";
export function checkLamp({ pos, r, mira }: Sel<K>) {
  if (pos === 0) return mal("Con la LDR arriba, la tensión sube cuando hay luz: la farola se enciende de día y se apaga de noche.");
  const e = dusk(RF[r]);
  if (e > 40) return mal(`Con 1 kΩ se enciende ya a ${n(e, 0)} lux, en plena tarde nublada.`);
  if (e < 10) return mal(`Con 100 kΩ no se enciende hasta ${n(e, 0)} lux: noche cerrada.`);
  if (mira === 1) return mal("La LDR ve su propia lámpara: se enciende, se deslumbra, se apaga y vuelve a empezar toda la noche.");
  return bien(`Al anochecer la LDR sube a 10 kΩ y la tensión pasa de la mitad: la farola se enciende a ${n(e, 0)} lux.`);
}

export default crear<K>({
  id: "tec2b-118",
  title: "Transductores de luz y detectores de error",
  hojas: [
    hoja("Sensores de luz", "LDR y fotodiodo", "Uno frena la corriente. El otro la fabrica.", [
      ["La **LDR** es una resistencia que **baja con la luz**. En muchas, si la luz se multiplica por cuatro, la resistencia se divide por cuatro: de 2 000 Ω a 100 lux pasa a 500 Ω a 400 lux."],
      ["El **fotodiodo** **genera corriente** al recibir luz. Los paneles solares son fotodiodos enormes. El **fototransistor** además la amplifica: es más sensible."],
    ], [
      ["Resistencia de una LDR según la luz", <>
        <Curvas p={{ x: 80, y: 240, w: 310, h: 180, x0: 50, x1: 500, y0: 0, y1: 4000 }} xn="lux" yn="ohmios" curvas={[[(t) => 200000 / t, TPAL.accent]]} />
        <T x={260} y={150} size={22} bold color={TPAL.accent}>más luz; menos R</T>
      </>],
      ["El fotodiodo genera corriente", <>
        <P d="M130,170 H210 M270,170 H380 V230 H130 V170" w={3} />
        <P d="M212,140 V200 L266,170 Z" f={TPAL.blueprintSoft} w={3} /><P d="M268,140 V200" w={4} />
        <Flecha x1={190} y1={60} x2={222} y2={120} color={TPAL.copperMid} width={5} head={10} />
        <Flecha x1={230} y1={50} x2={262} y2={110} color={TPAL.copperMid} width={5} head={10} />
        <Flecha x1={300} y1={250} x2={220} y2={250} color={TPAL.accent} width={5} head={10} />
        <T x={156} y={62} size={22} bold color={TPAL.copperDark}>luz</T>
        <T x={262} y={284} size={22} bold color={TPAL.accent}>corriente</T>
      </>],
    ]),
    hoja("Detector de error", "Lo pedido menos lo medido", "Dos cursores y un voltímetro entre ellos.", [
      ["El **detector de error** o comparador da una señal proporcional a la **diferencia** entre lo deseado y lo medido. Con ella trabaja el regulador."],
      ["Con dos potenciómetros iguales en puente:", "=e = \\dfrac{V}{l}\\,(X_1 - X_2)", "12 V, 50 cm, cursores en 35 y 20 cm: **3,6 V**. Si el segundo pasa delante, el error es negativo."],
    ], [
      ["Puente de dos potenciómetros", <>
        {[0, 1].map((k) => <g key={k}><R x={130} y={80 + k * 130} w={260} h={24} f={k ? TPAL.warnSoft : TPAL.blueprintSoft} s={k ? TPAL.warn : TPAL.blueprint} sw={3} /><T x={80} y={99 + k * 130} size={20} bold color={k ? TPAL.warn : TPAL.blueprint}>{k ? "medido" : "pedido"}</T></g>)}
        <P d="M312,106 V157 H284 M234,208 V157 H256" w={3} />
        <circle cx={270} cy={157} r={17} fill="#ffffff" stroke={TPAL.accent} strokeWidth={3} />
        <T x={270} y={164} size={19} bold color={TPAL.accent}>V</T>
        <T x={390} y={164} size={22} bold color={TPAL.accent}>3,6 V</T>
        <T x={312} y={68} size={21}>35 cm</T><T x={234} y={260} size={21}>20 cm</T>
      </>],
      ["Signo del error", <Tabla key="t" x={70} y={70} cols={["posición", "error"]} widths={[180, 160]} rowH={52} size={23} rows={[["X₁ > X₂", "positivo"], ["X₁ = X₂", "cero"], ["X₁ < X₂", "negativo"]]} />],
    ]),
    hoja("Un divisor con LDR", "De la luz a los voltios", "La resistencia que gana se queda con la tensión.", [
      ["Dos resistencias en serie se **reparten** la tensión: la mayor se lleva más. Con la LDR abajo, a **oscuras** su resistencia crece y la salida **sube**."],
      ["Un comparador enciende la farola cuando la salida pasa de la mitad. Eso ocurre cuando la LDR **iguala** a la resistencia fija.", "Eligiendo la fija, eliges a qué luz se enciende."],
    ], [
      ["Divisor de tensión con la LDR abajo", <>
        <P d="M190,40 V66 M190,130 V180 M190,244 V270 M190,155 H330" w={3} />
        <R x={174} y={66} w={32} h={64} s={TPAL.ink} sw={3} /><R x={174} y={180} w={32} h={64} f={TPAL.accentSoft} s={TPAL.accent} sw={3} />
        <Flecha x1={110} y1={176} x2={164} y2={200} color={TPAL.copperMid} width={4} head={9} />
        <T x={250} y={104} size={22} bold>fija</T><T x={250} y={220} size={22} bold color={TPAL.accent}>LDR</T>
        <T x={376} y={162} size={22} bold color={TPAL.warn}>salida</T>
      </>],
      ["Salida al anochecer", <>
        <Curvas p={{ x: 70, y: 240, w: 280, h: 180, x0: 0, x1: 10, y0: 0, y1: 5 }} xn="la tarde" yn="salida" target={2.5} curvas={[[(t) => 5 / (1 + Math.exp((5 - t) * 0.9)), TPAL.accent]]} />
        <T x={410} y={156} size={21} bold color={TPAL.muted}>la mitad</T>
      </>],
    ]),
  ],
  eyebrow: "Monta la farola",
  reto: "Que se encienda al anochecer",
  say: "Primero decide cuándo sube la tensión. Después, a qué luz.",
  pista: "A 20 lux esta LDR tiene 10 kΩ. La resistencia fija debe valer lo mismo.",
  lead: "La farola se enciende si la salida pasa de la mitad de la alimentación. Debe ocurrir entre 10 y 40 lux. La LDR tiene 2 kΩ a 100 lux.",
  hint: "Elige dónde va la LDR, la resistencia fija y hacia dónde mira.",
  action: "Esperar la noche",
  inicial: { pos: 0, r: 0, mira: 1 },
  filas: [["pos", "La LDR va", "LDR", ["Arriba", "Abajo"]], ["r", "Resistencia fija, en kΩ", "resistencia", ["1", "10", "100"]], ["mira", "La LDR mira", "mira", ["Al cielo", "A la lámpara"]]],
  caption: "Circuito de la farola",
  panel: "Durante el día",
  pruebas: ({ pos, r, mira }) => [["Se enciende", pos ? "al oscurecer" : "de día", pos === 1], ["De 10 a 40 lux", `${n(dusk(RF[r]), 0)} lux`, dusk(RF[r]) >= 10 && dusk(RF[r]) <= 40], ["Luz fija", mira ? "parpadea" : "sí", mira === 0]],
  parado: "Es mediodía",
  estado: (_, ok) => (ok ? "Encendida a su hora" : "La farola falla"),
  placa: ["Bien montada", "Revisa"],
  check: checkLamp,
  dibujo: ({ pos, r, mira }, { tested, ok }) => {
    const pieza = (y: number, ldr: boolean) => (
      <g key={y}>
        <R x={56} y={y} w={28} h={58} f={ldr ? TPAL.accentSoft : "#ffffff"} s={ldr ? TPAL.accent : TPAL.ink} sw={3} />
        <T x={92} y={y + 36} size={17} bold color={ldr ? TPAL.accent : TPAL.ink} anchor="start">{ldr ? "LDR" : `${RF[r]} kΩ`}</T>
        {ldr && <Flecha x1={mira ? 50 : 22} y1={mira ? y - 6 : y + 6} x2={mira ? 58 : 50} y2={mira ? y - 4 : y + 24} color={TPAL.copperMid} width={mira ? 0.1 : 4} head={mira ? 0.1 : 8} />}
        {ldr && mira === 1 && <Flecha x1={186} y1={y + 8} x2={136} y2={y + 26} color={TPAL.copperMid} width={4} head={8} />}
      </g>
    );
    return (
      <>
        <P d="M70,40 V58 M70,116 V176 M70,234 V252 M70,146 H140" w={3} />
        <T x={92} y={50} size={16} color={TPAL.muted}>5 V</T>
        {pieza(58, pos === 0)}{pieza(176, pos === 1)}
        <P d="M140,122 V170 L178,146 Z" f={TPAL.blueprintSoft} w={3} />
        <P d="M178,146 H204 V130" w={3} />
        <circle cx={204} cy={112} r={18} fill={tested && ok ? "#ffe27a" : "#ffffff"} stroke={TPAL.ink} strokeWidth={3} />
        <P d="M192,100 L216,124 M216,100 L192,124" w={2.4} />
      </>
    );
  },
});
