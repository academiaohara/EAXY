"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Curvas, segundo, Polo } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 6. Función de transferencia, polos y estabilidad. */

const RE = [1, 0, -0.5, -3] as const;
const IM = [0, 4] as const;
type K = "re" | "im";
export function checkGate({ re, im }: Sel<K>) {
  if (RE[re] > 0) return mal("Con parte real positiva la respuesta crece sin límite: el sistema es inestable.");
  if (RE[re] === 0) return mal(im ? "Sobre el eje vertical la oscilación no se apaga nunca: la puerta va y viene sin parar." : "Con el polo en el origen la puerta nunca se asienta. Es el límite de estabilidad.");
  if (IM[im] > 0) return mal("Es estable, pero la parte imaginaria hace que oscile: la puerta golpearía al llegar.");
  if (RE[re] === -0.5) return mal("Es estable y no oscila, pero tarda unos 8 s. Cuanto más a la izquierda, más rápido.");
  return bien("El polo en −3 da una respuesta estable, sin oscilación, y la puerta llega en poco más de 1 s.");
}
const gate = (re: number, im: number) => (t: number) => (im ? 1 - (RE[re] > 0 ? 0.3 * Math.exp(0.28 * t) : Math.exp(RE[re] * 0.5 * t)) * Math.cos(IM[im] * t) : RE[re] === 0 ? t * 0.35 : RE[re] > 0 ? 0.12 * (Math.exp(RE[re] * t) - 1) : 1 - Math.exp(RE[re] * t));

export default crear<K>({
  id: "tec2b-104",
  title: "Función de transferencia, polos y estabilidad",
  hojas: [
    hoja("G(s)", "Salida entre entrada", "Una sola fracción resume cómo se comporta el sistema.", [
      ["La **función de transferencia** es el cociente entre las transformadas de la **salida** y de la **entrada**, con el sistema en reposo al empezar:", "=G(s) = \\dfrac{C(s)}{R(s)}"],
      ["Conocida G, la salida ante cualquier entrada es un producto:", "=C(s) = G(s)\\,R(s)", "Dos sistemas muy distintos, uno mecánico y otro eléctrico, pueden tener la **misma** G."],
    ], [
      ["Bloque con su función de transferencia", <><Caja x={240} y={140} w={140} h={84} text="G(s)" size={32} /><Flecha x1={60} y1={140} x2={164} y2={140} width={5} head={10} color={TPAL.blueprint} /><Flecha x1={314} y1={140} x2={420} y2={140} width={5} head={10} color={TPAL.warn} /><T x={104} y={116} size={23} bold color={TPAL.blueprint}>entrada</T><T x={372} y={116} size={23} bold color={TPAL.warn}>salida</T></>],
      ["Dos sistemas con la misma función", <><Caja x={120} y={90} w={170} h={56} text="condensador" size={21} /><Caja x={120} y={210} w={170} h={56} text="depósito" color={TPAL.water} fill={TPAL.waterSoft} size={21} /><Flecha x1={212} y1={96} x2={286} y2={136} width={4} head={9} color={TPAL.accent} /><Flecha x1={212} y1={204} x2={286} y2={164} width={4} head={9} color={TPAL.accent} /><T x={376} y={158} size={24} bold color={TPAL.accent}>misma G(s)</T></>],
    ]),
    hoja("El circuito RC", "Cargar un condensador", "Con la ley de Ohm y un poco de Laplace, sale sola.", [
      ["En una bobina, la tensión es L por la derivada de la corriente. Como derivar es multiplicar por s, su función es **L s**. En un condensador es **1/(C s)**."],
      ["Resistencia y condensador forman un divisor:", "=G(s) = \\dfrac{1}{RC\\,s + 1} = \\dfrac{1}{\\tau s + 1}", "Con 10 kΩ y 100 µF, τ = 1 s. En ese tiempo llega al **63 %** del valor final."],
    ], [
      ["Circuito con resistencia y condensador", <>
        <P d="M70,90 H150 M230,90 H400 M330,90 V148 M330,166 V230 M70,230 H400" w={3} />
        <R x={150} y={74} w={80} h={32} s={TPAL.ink} sw={3} />
        <P d="M302,148 H358 M302,166 H358" s={TPAL.blueprint} w={5} />
        <T x={190} y={58} size={23} bold>R</T>
        <T x={284} y={166} size={23} bold color={TPAL.blueprint}>C</T>
        <T x={66} y={168} size={21} bold>entrada</T>
        <T x={416} y={168} size={21} bold color={TPAL.warn}>salida</T>
      </>],
      ["Carga del condensador", <>
        <Curvas p={{ x: 70, y: 240, w: 330, h: 170, x0: 0, x1: 5, y0: 0, y1: 1.1 }} xn="tiempo" yn="tensión" target={1} curvas={[[(t) => 1 - Math.exp(-t), TPAL.blueprint]]} />
        <P d="M136,240 V142 H70" s={TPAL.accent} dash="6 5" />
        <circle cx={136} cy={142} r={6} fill={TPAL.accent} />
        <T x={136} y={264} size={22} bold color={TPAL.accent}>τ</T>
        <T x={40} y={150} size={20} bold color={TPAL.accent}>63 %</T>
      </>],
    ]),
    hoja("Los polos", "Mira a la izquierda", "Basta saber dónde caen los polos para adivinar la respuesta.", [
      ["El denominador de G igualado a cero es la **ecuación característica**. Sus soluciones son los **polos**. El sistema es **estable** si todos tienen **parte real negativa**: el lado izquierdo del plano."],
      ["Cuanto más a la **izquierda**, más rápido se apaga. Si hay **parte imaginaria**, oscila.", "Sobre el eje vertical, la oscilación no se apaga nunca: es el **límite de estabilidad**, que en la práctica se da por inestable."],
    ], [
      ["Zona estable del plano complejo", <>
        <R x={60} y={40} w={180} h={220} f={TPAL.okSoft} s="none" />
        <R x={240} y={40} w={180} h={220} f={TPAL.warnSoft} s="none" />
        <P d="M50,150 H430 M240,34 V266" w={2.6} />
        <Polo x={130} y={150} color={TPAL.ok} r={10} />
        <Polo x={330} y={150} color={TPAL.warn} r={10} />
        <T x={150} y={76} size={23} bold color={TPAL.ok}>estable</T>
        <T x={330} y={76} size={23} bold color={TPAL.warn}>inestable</T>
        <T x={240} y={292} size={20} color={TPAL.muted}>parte real cero</T>
      </>],
      ["Polo real y polos con parte imaginaria", <>
        {([[0, "no oscila"], [1, "oscila"]] as const).map(([k, t]) => <g key={t}><P d={`M30,${90 + k * 140} H190 M150,${34 + k * 140} V${146 + k * 140}`} w={2.2} />{k ? <><Polo x={90} y={196} /><Polo x={90} y={264} /></> : <Polo x={90} y={90} />}<Curvas p={{ x: 250, y: 140 + k * 140, w: 130, h: 90, x0: 0, x1: 8, y0: 0, y1: 1.7 }} xn="" target={1} curvas={[[k ? segundo(0.2, 2.4) : (u) => 1 - Math.exp(-u), TPAL.accent]]} /><T x={432} y={98 + k * 140} size={20} bold color={TPAL.accent}>{t}</T></g>)}
      </>],
    ]),
  ],
  eyebrow: "Coloca el polo",
  reto: "Una puerta que no golpee",
  say: "Mueve el polo por el plano. La curva de abajo es lo que haría la puerta.",
  pista: "A la izquierda, para que sea estable. Sin parte imaginaria, para que no oscile. Y lejos del eje, para que sea rápida.",
  lead: "El motor de una puerta de garaje debe llevarla a su sitio en menos de 2 s, sin oscilar.",
  hint: "Elige la parte real y la parte imaginaria del polo.",
  action: "Abrir la puerta",
  inicial: { re: 0, im: 1 },
  filas: [["re", "Parte real", "parte real", ["1", "0", "−0,5", "−3"]], ["im", "Parte imaginaria", "parte imaginaria", ["0", "±4"]]],
  caption: "Plano de los polos y respuesta",
  panel: "La puerta",
  pruebas: ({ re, im }) => [["Estable", RE[re] < 0 ? "sí" : RE[re] ? "se dispara" : "en el límite", RE[re] < 0], ["No oscila", im ? "oscila" : "bien", im === 0], ["Llega en 2 s", re === 3 ? "sí" : re === 2 ? "tarda 8 s" : "no llega", re === 3]],
  parado: "Puerta quieta",
  estado: (_, ok) => (ok ? "Llega suave" : "La puerta falla"),
  placa: ["Polo bien puesto", "Mueve el polo"],
  check: checkGate,
  dibujo: ({ re, im }, { tested }) => {
    const x = 156 + RE[re] * 34;
    return (
      <>
        <R x={24} y={36} w={132} h={110} f={TPAL.okSoft} s="none" />
        <R x={156} y={36} w={66} h={110} f={TPAL.warnSoft} s="none" />
        <P d="M20,91 H226 M156,32 V150" w={2.2} />
        {im ? <><Polo x={x} y={55} /><Polo x={x} y={127} /></> : <Polo x={x} y={91} />}
        <Curvas p={{ x: 34, y: 256, w: 188, h: 74, x0: 0, x1: 4, y0: 0, y1: 2 }} xn="4 s" size={15} target={1} curvas={tested ? [[gate(re, im), TPAL.accent]] : []} />
      </>
    );
  },
});
