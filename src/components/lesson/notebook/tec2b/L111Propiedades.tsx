"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 2. Propiedades de los sensores. */

const RANGO = [30, 50, 500] as const;
const HIST = [0.02, 0.05, 0.5] as const;
const VOLT = [5, 10] as const;
type K = "r" | "h" | "v";
export function checkRuler({ r, h, v }: Sel<K>) {
  if (RANGO[r] < 45) return mal("La regla de 30 mm se acaba antes: la pieza llega a 45 mm.");
  if (RANGO[r] === 500) return mal("Con una regla de 500 mm no conviene medir menos de 50. Tu pieza se mueve entre 8 y 45: es usar un camión para llevar una carta.");
  const s = VOLT[v] / RANGO[r];
  if (s < 0.15) return mal(`La sensibilidad es ${n(s)} V/mm. Alimentada a 5 V, la señal es demasiado débil.`);
  const d = (HIST[h] * RANGO[r]) / 100;
  if (d > 0.02) return mal(`La histéresis es de ${n(d, 3)} mm: la lectura al subir y al bajar no coincide. El máximo es 0,02 mm.`);
  return bien(`Cubre el recorrido, da ${n(s)} V por milímetro y su histéresis es de solo ${n(d, 3)} mm.`);
}
const lazoH = (k: number) => [(t: number) => t - k * Math.sin((Math.PI * t) / 10), (t: number) => t + k * Math.sin((Math.PI * t) / 10)] as const;

export default crear<K>({
  id: "tec2b-111",
  title: "Propiedades de los sensores",
  hojas: [
    hoja("Rango", "Ni corto ni enorme", "No pesas una carta en la báscula de un camión.", [
      ["El **rango de medida** es la diferencia entre el valor máximo y el mínimo que se quiere medir. El sensor debe cubrirlo entero."],
      ["Pero no conviene que sobre: por debajo de **1/10** de su máximo, el error pesa demasiado.", "Un captador de 1 000 Pa no debería usarse para medir menos de 100 Pa."],
    ], [
      ["Rango de un sensor", <>
        <P d="M60,150 H420" w={4} />
        {[0, 1, 2, 3, 4, 5].map((k) => <P key={k} d={`M${60 + k * 72},138 V162`} w={3} />)}
        <P d="M132,150 H348" s={TPAL.accent} w={10} />
        <T x={240} y={122} size={23} bold color={TPAL.accent}>rango</T>
        <T x={60} y={192} size={20} color={TPAL.muted}>0</T><T x={420} y={192} size={20} color={TPAL.muted}>máximo</T>
      </>],
      ["La primera décima parte no conviene", <>
        <R x={50} y={120} w={38} h={60} f={TPAL.warnSoft} s={TPAL.warn} />
        <R x={88} y={120} w={342} h={60} f={TPAL.okSoft} s={TPAL.ok} />
        <T x={259} y={158} size={23} bold color={TPAL.ok}>zona buena</T>
        <T x={90} y={210} size={20} bold color={TPAL.warn}>100 Pa</T>
        <T x={410} y={210} size={20} bold color={TPAL.ok}>1 000 Pa</T>
      </>],
    ]),
    hoja("Sensibilidad", "Voltios por cada unidad", "Cuanto más empinada la recta, más fácil es medir.", [
      ["La **sensibilidad** es la pendiente: cuánto cambia la salida por cada unidad de la magnitud.", "=S = \\dfrac{V_2 - V_1}{M_2 - M_1}", "De 2 V con 10 l a 8 V con 40 l: 0,2 V/l."],
      ["La **resolución** es la variación más pequeña que el sensor es capaz de notar."],
    ], [
      ["Dos sensores con distinta sensibilidad", <>
        <Curvas p={{ x: 60, y: 240, w: 280, h: 180, x0: 0, x1: 50, y0: 0, y1: 10 }} xn="milímetros" yn="voltios" curvas={[[(t) => t * 0.19, TPAL.ok], [(t) => t * 0.083, TPAL.warn]]} />
        <T x={402} y={80} size={20} bold color={TPAL.ok}>0,2 V/mm</T>
        <T x={402} y={170} size={20} bold color={TPAL.warn}>0,08 V/mm</T>
      </>],
      ["Resolución fina y resolución gruesa", <>
        {[36, 12].map((d, k) => <g key={d}><P d={`M60,${110 + k * 110} H420`} w={3.4} />{Array.from({ length: Math.floor(360 / d) + 1 }, (_, i) => <P key={i} d={`M${60 + i * d},${110 + k * 110} v-22`} s={k ? TPAL.ok : TPAL.warn} w={2.6} />)}<T x={240} y={72 + k * 110} size={21} bold color={k ? TPAL.ok : TPAL.warn}>{k ? "fina" : "gruesa"}</T></g>)}
      </>],
    ]),
    hoja("Los errores", "Cuánto se equivoca", "Ningún sensor sigue la recta perfecta.", [
      ["**No linealidad**: lo que la curva real se aparta de la recta. **Repetibilidad**: lo que cambian varias medidas de lo mismo."],
      ["**Histéresis**: la lectura **subiendo** no coincide con la lectura **bajando**. Las tres se dan en tanto por ciento del rango:", "=\\%\\ = \\dfrac{\\text{diferencia máxima}}{\\text{rango}}\\cdot 100"],
    ], [
      ["Curva real y recta ideal", <Curvas key="c" p={{ x: 70, y: 250, w: 330, h: 200, x0: 0, x1: 10, y0: 0, y1: 10 }} xn="magnitud" yn="salida" curvas={[[(t) => t, TPAL.steelDark, "8 6"], [(t) => t - 1.2 * Math.sin((Math.PI * t) / 10), TPAL.warn]]} />],
      ["Histéresis: dos caminos distintos", <>
        <Curvas p={{ x: 60, y: 250, w: 300, h: 200, x0: 0, x1: 10, y0: 0, y1: 10 }} xn="magnitud" yn="salida" curvas={[[lazoH(1.5)[0], TPAL.blueprint], [lazoH(1.5)[1], TPAL.accent]]} />
        <T x={146} y={106} size={21} bold color={TPAL.accent}>bajando</T>
        <T x={300} y={196} size={21} bold color={TPAL.blueprint}>subiendo</T>
      </>],
    ]),
  ],
  eyebrow: "Elige la regla",
  reto: "Medir una pieza que se mueve poco",
  say: "Tres catálogos, tres cifras. Mira primero si la pieza cabe.",
  pista: "La sensibilidad es la tensión entre el rango. La histéresis va en tanto por ciento del rango.",
  lead: "Una pieza se mueve entre 8 y 45 mm. Se piden al menos 0,15 V por milímetro y una histéresis de 0,02 mm como mucho.",
  hint: "Elige el rango de la regla, su histéresis y la alimentación.",
  action: "Medir",
  inicial: { r: 0, h: 1, v: 0 },
  filas: [["r", "Rango, en mm", "rango", ["30", "50", "500"]], ["h", "Histéresis, en %", "histéresis", ["0,02", "0,05", "0,5"]], ["v", "Alimentación", "alimentación", ["5 V", "10 V"]]],
  caption: "Salida de la regla",
  panel: "Medida",
  pruebas: ({ r, h, v }) => [["De 8 a 45 mm", ["no llega", "bien", "le sobra"][r], r === 1], ["V/mm ≥ 0,15", n(VOLT[v] / RANGO[r]), VOLT[v] / RANGO[r] >= 0.15], ["mm ≤ 0,02", n((HIST[h] * RANGO[r]) / 100, 3), (HIST[h] * RANGO[r]) / 100 <= 0.02]],
  parado: "Sin medir",
  estado: (_, ok) => (ok ? "Medida fiable" : "La medida no vale"),
  placa: ["Regla adecuada", "Otra regla"],
  check: checkRuler,
  dibujo: ({ r, h, v }) => {
    const top = VOLT[v];
    const k = [0.12, 0.35, 1.1][h];
    const f = (g: (t: number) => number) => (t: number) => (t > RANGO[r] ? top : (g((t * 10) / RANGO[r]) * top) / 10);
    return <Curvas p={{ x: 36, y: 250, w: 190, h: 180, x0: 0, x1: 50, y0: 0, y1: 10.5 }} xn="50 mm" yn="voltios" size={16} curvas={[[f(lazoH(k)[0]), TPAL.blueprint], [f(lazoH(k)[1]), TPAL.accent]]} />;
  },
});
