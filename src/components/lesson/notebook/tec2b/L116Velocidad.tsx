"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T, Turn } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 7. Transductores de velocidad. */

const RAN = [10, 100, 500, 1000] as const;
/** Impulsos por segundo a `rpm`, y rpm que vale un impulso si se cuenta durante una décima de segundo. */
export const pulses = (slots: number, rpm = 3000) => (slots * rpm) / 60;
export const step = (slots: number) => 600 / slots;
type K = "r" | "p";
export function checkMotor({ r, p }: Sel<K>) {
  const [f, e] = [pulses(RAN[r]), step(RAN[r])];
  if (e > 10) return mal(`Con ${RAN[r]} ranuras, cada impulso vale ${n(e, 0)} rpm. La lectura da saltos demasiado grandes.`);
  if (f > 10000) return mal(`A 3 000 rpm salen ${n(f / 1000, 0)} kHz y el contador solo admite 10: pierde impulsos y marca de menos.`);
  if (p === 0) return mal("La velocidad se mide bien, pero con una sola pista los impulsos son iguales en los dos sentidos: no sabes hacia dónde gira.");
  return bien(`A 3 000 rpm salen ${n(f / 1000, 0)} kHz, cada impulso vale ${n(e, 0)} rpm y las dos pistas dicen el sentido.`);
}
const Ranuras = ({ x, y, r, count, dos = false }: { x: number; y: number; r: number; count: number; dos?: boolean }) => {
  const at = (rad: number, a: number) => `${q(x + rad * Math.cos(a))},${q(y + rad * Math.sin(a))}`;
  const pista = (r0: number, r1: number, off: number) => Array.from({ length: count }, (_, k) => ((k + off) * 2 * Math.PI) / count).map((a) => `M${at(r0, a)} L${at(r1, a)}`).join(" ");
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={3} />
      <path d={pista(r * 0.78, r * 0.94, 0)} stroke="#ffffff" strokeWidth={q(Math.min(9, (r * 2.6) / count))} />
      {dos && <path d={pista(r * 0.54, r * 0.7, 0.25)} stroke={TPAL.accentSoft} strokeWidth={q(Math.min(9, (r * 1.9) / count))} />}
      <circle cx={x} cy={y} r={r * 0.16} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.6} />
    </g>
  );
};

export default crear<K>({
  id: "tec2b-116",
  title: "Transductores de velocidad",
  hojas: [
    hoja("Tacómetro", "Una dinamo que mide", "La dinamo de la bici: cuanto más corres, más luz.", [
      ["Un **tacómetro** eléctrico es un pequeño generador unido al eje. Con imanes permanentes, su tensión es **proporcional a la velocidad**:", "=e = K\\,B\\,\\omega"],
      ["Si da 6 V a 1 200 rpm, a 1 800 rpm da **9 V**. La **dinamo tacométrica** entrega corriente continua, con colector y escobillas. El **tacoalternador**, alterna."],
    ], [
      ["Tacómetro unido al eje de un motor", <>
        <Caja x={110} y={140} w={130} h={90} text="motor" size={24} />
        <P d="M178,140 H268" s={TPAL.steelStroke} w={10} />
        <Caja x={336} y={140} w={126} h={66} text="tacómetro" color={TPAL.accent} fill={TPAL.accentSoft} size={21} />
        <P d="M336,174 V230 H400" s={TPAL.accent} w={3.4} />
        <T x={434} y={237} size={23} bold color={TPAL.accent}>9 V</T>
        <Turn cx={222} cy={140} r={36} from={-120} to={120} width={3.6} />
      </>],
      ["Tensión según la velocidad", <>
        <Curvas p={{ x: 80, y: 240, w: 310, h: 180, x0: 0, x1: 2000, y0: 0, y1: 10 }} xn="rpm" yn="voltios" curvas={[[(t) => t / 200, TPAL.accent]]} />
        <P d="M266,240 V132 H80 M359,240 V78 H80" dash="6 5" s={TPAL.steelDark} />
        <T x={62} y={139} size={21} bold>6</T><T x={62} y={85} size={21} bold>9</T>
        <T x={266} y={266} size={20} bold>1 200</T>
      </>],
    ]),
    hoja("Contar impulsos", "Una muesca en el eje", "Cuenta cuántas veces pasa y tendrás las vueltas.", [
      ["Un detector inductivo u óptico da **un impulso** cada vez que pasa una muesca. Con varias ranuras hay más impulsos por vuelta."],
      ["La frecuencia es el número de ranuras por las vueltas por segundo:", "=f = \\dfrac{N\\,n}{60}", "Con 100 ranuras a 300 rpm, 500 impulsos por segundo."],
    ], [
      ["Disco ranurado con su detector", <>
        <Ranuras x={190} y={160} r={110} count={16} />
        <R x={296} y={136} w={96} h={48} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <T x={344} y={168} size={21} bold color={TPAL.blueprint}>detector</T>
        <Turn cx={190} cy={160} r={126} from={-130} to={-60} width={4} />
      </>],
      ["Impulsos a poca y a mucha velocidad", <>
        {[4, 10].map((c, k) => <g key={c}><P d={`M60,${120 + k * 110} ${`h${q(180 / c)} v-50 h${q(180 / c)} v50 `.repeat(c)}`} s={k ? TPAL.warn : TPAL.blueprint} w={3.6} /><T x={240} y={150 + k * 110} size={21} bold color={k ? TPAL.warn : TPAL.blueprint}>{k ? "deprisa" : "despacio"}</T></g>)}
      </>],
    ]),
    hoja("Encoder", "Velocidad, posición y sentido", "Una segunda pista lo cambia todo.", [
      ["Un **encoder incremental** da impulsos que se cuentan. Con un reloj, miden la velocidad. Con un tornillo y una tuerca, también **longitudes**."],
      ["Con **dos pistas** desfasadas un cuarto de paso, se sabe el **sentido de giro**: basta mirar cuál llega antes.", "Más ranuras dan más finura, pero también más impulsos por segundo que contar."],
    ], [
      ["Encoder con un tornillo", <>
        <Ranuras x={90} y={150} r={56} count={16} />
        <P d="M146,150 H440" s={TPAL.steelStroke} w={14} />
        <P d={Array.from({ length: 16 }, (_, k) => `M${170 + k * 16},142 l8,16`).join(" ")} s="#ffffff" w={2.4} />
        <R x={280} y={116} w={60} h={68} f={TPAL.copperLight} s={TPAL.copperDark} sw={3} />
        <Flecha x1={270} y1={216} x2={360} y2={216} color={TPAL.accent} width={5} head={10} />
        <T x={310} y={102} size={21} bold color={TPAL.copperDark}>tuerca</T>
        <T x={314} y={250} size={21} bold color={TPAL.accent}>avanza</T>
      </>],
      ["Dos pistas desfasadas", <>
        {[0, 1].map((k) => <g key={k}><P d={`M90,${120 + k * 100} h${k ? 40 : 10} ${Array.from({ length: 3 }, () => "v-46 h50 v46 h50").join(" ")}`} s={k ? TPAL.accent : TPAL.blueprint} w={3.8} /><T x={54} y={108 + k * 100} size={24} bold color={k ? TPAL.accent : TPAL.blueprint}>{k ? "B" : "A"}</T></g>)}
        <T x={240} y={270} size={22}>A sube antes que B</T>
      </>],
    ]),
  ],
  eyebrow: "Elige el disco",
  reto: "Medir un motor a 3 000 rpm",
  say: "Pocas ranuras, poca finura. Demasiadas, y el contador no da abasto.",
  pista: "Frecuencia: ranuras por 3 000 entre 60. No puede pasar de 10 000 por segundo.",
  lead: "El motor gira hasta 3 000 rpm en los dos sentidos. Se cuenta cada décima de segundo, con saltos de 10 rpm como mucho. El contador admite 10 kHz.",
  hint: "Elige las ranuras del disco y cuántas pistas lleva.",
  action: "Girar el motor",
  inicial: { r: 0, p: 0 },
  filas: [["r", "Ranuras por vuelta", "ranuras", ["10", "100", "500", "1000"]], ["p", "Pistas", "pistas", ["Una", "Dos"]]],
  caption: "Disco del motor",
  panel: "A 3 000 rpm",
  pruebas: ({ r, p }) => [["Salto ≤ 10 rpm", `${n(step(RAN[r]), 1)} rpm`, step(RAN[r]) <= 10], ["kHz ≤ 10", n(pulses(RAN[r]) / 1000, 1), pulses(RAN[r]) <= 10000], ["Sabe el sentido", p ? "sí" : "no", p === 1]],
  parado: "Motor parado",
  estado: (_, ok) => (ok ? "Velocidad y sentido" : "La medida falla"),
  placa: ["Disco adecuado", "Otro disco"],
  check: checkMotor,
  dibujo: ({ r, p }) => <><Ranuras x={122} y={156} r={96} count={[10, 36, 72, 110][r]} dos={p === 1} /></>,
});
