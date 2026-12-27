"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 8. Transductores de presión y temperatura. */

type K = "a" | "b" | "c";
const SONDA = ["NTC", "Platino", "Tipo K", "Piróm."] as const;
/** Resistencia de una sonda de platino de 100 Ω a 0 °C. */
export const platinum = (t: number) => 100 * (1 + 0.00385 * t);
export function checkProbes({ a, b, c }: Sel<K>) {
  if (a !== 1) return mal(["La NTC no es lineal y no soporta 300 °C.", "", "El termopar llega, pero no da la precisión que se pide a esa temperatura.", "El pirómetro mide cuerpos muy calientes desde fuera. Aquí se puede meter la sonda."][a]);
  if (b !== 2) return mal(["A 900 °C la NTC se destruye.", "La sonda de platino llega hasta unos 750 °C. El horno está a 900.", "", "Dentro de un horno cerrado el pirómetro no ve la pieza."][b]);
  if (c !== 3) return mal("El acero fundido a 1 600 °C cae en un chorro: cualquier sonda que lo toque se destruye. Hay que medir sin contacto.");
  return bien("Platino, exacto y lineal, hasta 750 °C. Tipo K, de 500 a 1 000 °C y en atmósfera oxidante. Y el pirómetro, por la radiación, sin tocar.");
}

export default crear<K>({
  id: "tec2b-117",
  title: "Transductores de presión y temperatura",
  hojas: [
    hoja("Presión", "Algo que se deforma", "La presión no se ve, pero dobla cosas.", [
      ["Los manómetros **mecánicos** comparan la presión con una columna de líquido o deforman una pieza. El **tubo Bourdon**, curvado, tiende a **enderezarse** y mueve una aguja. El diafragma y el fuelle sirven para presiones pequeñas."],
      ["Para obtener una **señal eléctrica** se añade un transductor: un potenciómetro, una galga en la membrana o un cristal **piezoeléctrico**, que genera cargas al comprimirse. Son tan pequeñas que hay que amplificarlas."],
    ], [
      ["Tubo Bourdon", <>
        <P d="M240,250 V214 A78,78 0 1 1 318,136" s={TPAL.copperMid} w={18} />
        <P d="M318,136 L262,140" s={TPAL.steelStroke} w={4} />
        <P d="M240,140 L296,84" s={TPAL.warn} w={6} />
        <circle cx={240} cy={140} r={9} fill={TPAL.ink} />
        <Flecha x1={240} y1={296} x2={240} y2={262} color={TPAL.accent} width={5} head={10} />
        <T x={310} y={290} size={22} bold color={TPAL.accent}>presión</T>
        <T x={376} y={90} size={22} bold color={TPAL.warn}>aguja</T>
      </>],
      ["Cristal piezoeléctrico", <>
        <R x={150} y={110} w={150} h={80} f={TPAL.accentSoft} s={TPAL.accent} sw={3} />
        <R x={140} y={96} w={170} h={14} f={TPAL.steelMid} /><R x={140} y={190} w={170} h={14} f={TPAL.steelMid} />
        <Flecha x1={225} y1={30} x2={225} y2={90} color={TPAL.warn} width={6} head={11} />
        <P d="M310,103 H370 V130 M310,197 H370 V170" w={3} />
        <circle cx={370} cy={150} r={20} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={3} />
        <T x={370} y={158} size={22} bold color={TPAL.blueprint}>V</T>
        <T x={225} y={158} size={23} bold color={TPAL.accent}>cuarzo</T>
      </>],
    ]),
    hoja("Con resistencias", "Conductores y semiconductores", "Una sube despacio y en línea recta. La otra se desploma.", [
      ["**Termorresistencia**: un hilo de platino, níquel o cobre cuya resistencia crece **en línea recta**:", "=R_T = R_0\\,(1 + \\alpha\\,T)", "La de platino suele ser de 100 Ω a 0 °C y llega a unos 750 °C."],
      ["**Termistor**: un semiconductor mucho más sensible, pero **no lineal** y para temperaturas bajas. En la **NTC** la resistencia baja al calentarse; en la **PTC**, sube."],
    ], [
      ["Termorresistencia de platino", <>
        <Curvas p={{ x: 90, y: 240, w: 300, h: 180, x0: 0, x1: 400, y0: 0, y1: 270 }} xn="°C" yn="ohmios" curvas={[[platinum, TPAL.blueprint]]} />
        <T x={66} y={180} size={21} bold color={TPAL.blueprint}>100</T>
        <T x={300} y={86} size={21} bold color={TPAL.blueprint}>recta</T>
      </>],
      ["Termistor NTC", <>
        <Curvas p={{ x: 90, y: 240, w: 300, h: 180, x0: 0, x1: 100, y0: 0, y1: 100 }} xn="°C" yn="resistencia" curvas={[[(t) => 95 * Math.exp(-t / 24), TPAL.warn]]} />
        <T x={250} y={140} size={22} bold color={TPAL.warn}>NTC</T>
      </>],
    ]),
    hoja("Mucho calor", "Termopares y pirómetros", "Cuando la sonda no aguanta, se mide desde fuera.", [
      ["Un **termopar** son dos metales **unidos por un extremo**. Al calentar la unión aparece una tensión proporcional a la diferencia de temperatura. El **tipo J** cubre de 300 a 750 °C y el **K**, de 500 a 1 000."],
      ["El **pirómetro** mide la **radiación** que emite el cuerpo, que crece con la cuarta potencia de su temperatura absoluta. **No lo toca**: sirve para metal fundido."],
    ], [
      ["Termopar con la unión caliente", <>
        <P d="M90,150 Q180,70 340,90" s={TPAL.warn} w={6} /><P d="M90,150 Q180,230 340,210" s={TPAL.blueprint} w={6} />
        <circle cx={90} cy={150} r={13} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={3} />
        <P d="M340,90 H390 V124 M340,210 H390 V176" w={3} />
        <circle cx={390} cy={150} r={26} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <T x={390} y={158} size={21} bold>mV</T>
        <T x={80} y={206} size={21} bold color={TPAL.copperDark}>unión</T>
        <T x={236} y={56} size={21} bold color={TPAL.warn}>metal 1</T>
        <T x={236} y={256} size={21} bold color={TPAL.blueprint}>metal 2</T>
      </>],
      ["Temperatura que alcanza cada sensor", <Barras key="b" x={130} y={44} w={200} max={2000} h={30} gap={56} size={20} rows={[["NTC", 150, "150 °C", TPAL.blueprint], ["platino", 750, "750 °C", TPAL.ok], ["tipo K", 1000, "1 000 °C", TPAL.copperMid], ["pirómetro", 2000, "sin límite", TPAL.warn]]} />],
    ]),
  ],
  eyebrow: "Reparte las sondas",
  reto: "Tres temperaturas en una acería",
  say: "Mira tres cosas: cuántos grados, qué precisión y si se puede tocar.",
  pista: "El platino llega a 750 °C. El tipo K, a 1 000. Y a 1 600 °C no conviene tocar nada.",
  lead: "Hay que medir un baño de aceite a 300 °C con mucha precisión, un horno a 900 °C por dentro y un chorro de acero a 1 600 °C.",
  hint: "Elige la sonda de cada punto.",
  action: "Medir",
  inicial: { a: 0, b: 1, c: 2 },
  filas: [["a", "Aceite a 300 °C", "aceite", SONDA], ["b", "Horno a 900 °C", "horno", SONDA], ["c", "Acero a 1 600 °C", "acero", SONDA]],
  caption: "Tres puntos de medida",
  panel: "¿Miden bien?",
  pruebas: ({ a, b, c }) => [["Aceite", a === 1 ? "sí" : a === 2 ? "poco exacta" : "no", a === 1], ["Horno", b === 2 ? "sí" : b === 3 ? "no lo ve" : "se quema", b === 2], ["Acero", c === 3 ? "sí" : "se destruye", c === 3]],
  parado: "Sin medir",
  estado: (_, ok) => (ok ? "Las tres miden" : "Hay una sonda mal"),
  placa: ["Bien elegidas", "Revisa"],
  check: checkProbes,
  dibujo: ({ a, b, c }, { tested }) => (
    <>
      {([[a, 1, "300 °C", "#fde9b8"], [b, 2, "900 °C", "#f7b27a"], [c, 3, "1 600 °C", "#f1785a"]] as const).map(([v, good, t, f], k) => {
        const y = 40 + k * 82;
        const col = !tested ? TPAL.blueprint : v === good ? TPAL.ok : TPAL.warn;
        return (
          <g key={t}>
            <R x={22} y={y} w={104} h={62} f={f} s={TPAL.steelStroke} sw={3} rx={k === 2 ? 30 : 5} />
            <T x={66} y={y + 38} size={18} bold>{t}</T>
            <P d={v === 3 ? `M168,${y + 32} H134` : `M168,${y + 32} H118`} s={col} w={5} dash={v === 3 ? "5 7" : undefined} />
            <T x={204} y={y + 38} size={18} bold color={col}>{SONDA[v]}</T>
          </g>
        );
      })}
    </>
  ),
});
