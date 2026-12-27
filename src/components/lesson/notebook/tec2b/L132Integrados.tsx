"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Bit } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 12. Circuitos combinacionales integrados. */

type K = "m2" | "m1" | "m0" | "d2" | "d1" | "d0";
const MK = ["m2", "m1", "m0"] as const;
const DK = ["d2", "d1", "d0"] as const;
const val = (b: readonly number[]) => b.reduce((s, x) => s * 2 + x, 0);
export function checkRoute(s: Sel<K>) {
  const [m, d] = [val(MK.map((k) => s[k])), val(DK.map((k) => s[k]))];
  if (m !== 5) return mal(`El multiplexor está leyendo el sensor ${m}. El 5 en binario es 4 + 1.`);
  if (d !== 6) return mal(`El dato llega bien, pero el demultiplexor lo manda a la lámpara ${d}. El 6 en binario es 4 + 2.`);
  return bien("101 elige el sensor 5 y 110 elige la lámpara 6. Un solo cable de datos basta para ocho sensores y ocho lámparas.");
}
const Trapecio = ({ x, y, h, inv = false, t }: { x: number; y: number; h: number; inv?: boolean; t: string }) => <><P d={inv ? `M${x},${y + 22} L${x + 62},${y} V${y + h} L${x},${y + h - 22} Z` : `M${x},${y} L${x + 62},${y + 22} V${y + h - 22} L${x},${y + h} Z`} f={TPAL.blueprintSoft} s={TPAL.blueprint} w={3} /><T x={x + 31} y={y + h / 2 + 7} size={inv ? 15 : 18} bold color={TPAL.blueprint}>{t}</T></>;

export default crear<K>({
  id: "tec2b-132",
  title: "Circuitos combinacionales integrados",
  hojas: [
    hoja("Codificar", "De muchas teclas a pocos cables", "Un teclado de ocho teclas no necesita ocho cables.", [
      ["Un **codificador** tiene muchas entradas y pocas salidas: da el **código binario** de la entrada activa. Con 8 entradas bastan 3 salidas."],
      ["Si se pulsan dos a la vez, uno **con prioridad**, como el 74148, atiende a la de número **mayor**. Un **decodificador**, como el 74138, hace lo contrario: con 3 bits activa **una de 8** salidas."],
    ], [
      ["Codificador con la tecla 5 pulsada", <>
        <Caja x={250} y={150} w={120} h={200} text="codificador" size={20} />
        {Array.from({ length: 8 }, (_, k) => <g key={k}><P d={`M130,${66 + k * 24} H190`} s={k === 5 ? TPAL.accent : TPAL.steelMid} w={k === 5 ? 5 : 2.6} /><T x={112} y={72 + k * 24} size={18} bold color={k === 5 ? TPAL.accent : TPAL.muted}>{String(k)}</T></g>)}
        {[1, 0, 1].map((b, k) => <g key={k}><P d={`M310,${100 + k * 50} H362`} w={3} /><Bit x={384} y={100 + k * 50} v={b} w={34} h={36} /></g>)}
      </>],
      ["Decodificador con el código 110", <>
        <Caja x={230} y={150} w={134} h={200} text="decodificador" size={19} />
        {[1, 1, 0].map((b, k) => <g key={k}><Bit x={84} y={100 + k * 50} v={b} w={34} h={36} /><P d={`M106,${100 + k * 50} H163`} w={3} /></g>)}
        {Array.from({ length: 8 }, (_, k) => <g key={k}><P d={`M297,${66 + k * 24} H350`} s={k === 6 ? TPAL.accent : TPAL.steelMid} w={k === 6 ? 5 : 2.6} /><T x={370} y={72 + k * 24} size={18} bold color={k === 6 ? TPAL.accent : TPAL.muted}>{String(k)}</T></g>)}
      </>],
    ]),
    hoja("Elegir", "Multiplexor", "Un conmutador gobernado por bits.", [
      ["El **multiplexor** deja pasar a la salida **una** de sus entradas: la que indican los **bits de selección**. El 74151 tiene 8 entradas y 3 bits."],
      ["El **demultiplexor** reparte un dato hacia **una** de varias salidas. Juntos, permiten que muchos sensores **compartan un cable**, por turnos."],
    ], [
      ["Multiplexor de cuatro entradas", <>
        <Trapecio x={210} y={50} h={170} t="MUX" />
        {[0, 1, 2, 3].map((k) => <g key={k}><P d={`M130,${82 + k * 36} H208`} s={k === 2 ? TPAL.accent : TPAL.steelDark} w={k === 2 ? 5 : 2.8} /><T x={110} y={89 + k * 36} size={20} bold color={k === 2 ? TPAL.accent : TPAL.muted}>{String(k)}</T></g>)}
        <P d="M274,135 H370" s={TPAL.accent} w={5} /><P d="M230,214 V250 M252,206 V250" w={2.8} />
        <T x={241} y={278} size={23} bold color={TPAL.copperDark}>1 0</T><T x={360} y={118} size={21} bold color={TPAL.accent}>salida</T>
      </>],
      ["Multiplexor y demultiplexor con un cable", <><Trapecio x={90} y={60} h={170} t="MUX" /><Trapecio x={328} y={60} h={170} inv t="DEMUX" /><P d="M154,145 H326" s={TPAL.accent} w={5} /><P d="M50,92 H88 M50,127 H88 M50,163 H88 M50,198 H88 M392,92 H430 M392,127 H430 M392,163 H430 M392,198 H430" s={TPAL.steelDark} w={2.8} /><T x={240} y={128} size={22} bold color={TPAL.accent}>un cable</T></>],
    ]),
    hoja("Comparar", "¿Cuál es mayor?", "Empieza por el bit que más pesa.", [
      ["Un **comparador** recibe dos números y da tres salidas: **mayor**, **igual** o **menor**. El 7485 compara números de 4 bits y se puede encadenar."],
      ["Para dos bits, **iguales** es una XOR negada. Con varios se mira primero el de **más peso**; si empatan, el siguiente."],
    ], [
      ["Comparador de cuatro bits", <><Caja x={220} y={150} w={140} h={150} text="7485" size={26} /><P d="M100,110 H150 M100,190 H150 M290,100 H350 M290,150 H350 M290,200 H350" w={3.4} /><T x={66} y={117} size={23} bold>0110</T><T x={66} y={197} size={23} bold>0101</T><T x={394} y={108} size={23} bold color={TPAL.accent}>A &gt; B</T><T x={394} y={158} size={23} color={TPAL.muted}>A = B</T><T x={394} y={208} size={23} color={TPAL.muted}>A &lt; B</T></>],
      ["Qué integrado hace cada cosa", <Tabla key="t" x={50} y={40} cols={["integrado", "función"]} widths={[130, 250]} rowH={46} size={22} rows={[["74148", "codificador"], ["74138", "decodificador"], ["74151", "multiplexor"], ["7485", "comparador"]]} />],
    ]),
  ],
  eyebrow: "Encamina el dato",
  reto: "Del sensor 5 a la lámpara 6",
  say: "Tres bits eligen de dónde viene. Otros tres, adónde va.",
  pista: "Los pesos de los bits de selección son 4, 2 y 1.",
  lead: "Ocho sensores y ocho lámparas comparten un único cable. Lleva el dato del sensor 5 a la lámpara 6.",
  hint: "Pulsa los bits de selección de los dos integrados.",
  action: "Enviar el dato",
  inicial: { m2: 0, m1: 1, m0: 1, d2: 0, d1: 0, d0: 1 },
  toques: [...MK.map((k, i) => [k, `multiplexor, bit de ${[4, 2, 1][i]}`, 2] as const), ...DK.map((k, i) => [k, `demultiplexor, bit de ${[4, 2, 1][i]}`, 2] as const)],
  caption: "Ocho sensores, un cable y ocho lámparas",
  parado: "Sin enviar",
  estado: (_, ok) => (ok ? "Luce la lámpara 6" : "El dato se pierde"),
  pie: [240, 292],
  check: checkRoute,
  dibujo: (s, { tested, ok, toca }) => {
    const [m, d] = [val(MK.map((k) => s[k])), val(DK.map((k) => s[k]))];
    const col = tested ? (ok ? TPAL.ok : TPAL.warn) : TPAL.steelDark;
    return (
      <>
        <Trapecio x={96} y={34} h={184} t="MUX" /><Trapecio x={322} y={34} h={184} inv t="DEMUX" />
        <P d="M160,126 H320" s={col} w={5} />
        {Array.from({ length: 8 }, (_, k) => {
          const y = 49 + k * 22;
          const [a, b] = [tested && k === m, tested && k === d];
          return <g key={k}><P d={`M56,${y} H94`} s={a ? col : TPAL.steelMid} w={a ? 5 : 2.4} /><T x={40} y={y + 6} size={17} bold color={k === 5 ? TPAL.accent : TPAL.muted}>{String(k)}</T><P d={`M386,${y} H418`} s={b ? col : TPAL.steelMid} w={b ? 5 : 2.4} /><circle cx={428} cy={y} r={8} fill={b ? "#ffe27a" : "#ffffff"} stroke={TPAL.steelDark} strokeWidth={2} /><T x={452} y={y + 6} size={17} bold color={k === 6 ? TPAL.accent : TPAL.muted}>{String(k)}</T></g>;
        })}
        {MK.map((k, i) => <Bit key={k} x={95 + i * 34} y={250} v={s[k]} w={30} h={34} toca={toca(k)} />)}
        {DK.map((k, i) => <Bit key={k} x={319 + i * 34} y={250} v={s[k]} w={30} h={34} toca={toca(k)} />)}
      </>
    );
  },
});
