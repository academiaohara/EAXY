"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Curvas, segundo } from "./lazo";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 10 Sistemas automáticos · 4. Criterios de diseño y respuesta transitoria. */

const Z = [0.2, 0.6, 1.5] as const;
const W = [1, 2, 4] as const;
/** Sobreoscilación en % y tiempo aproximado, en segundos, para entrar en la banda del 2 %. */
export const over = (z: number) => (z < 1 ? 100 * Math.exp((-Math.PI * z) / Math.sqrt(1 - z * z)) : 0);
export const settle = (z: number, w: number) => 4 / (z < 1 ? z * w : w * (z - Math.sqrt(z * z - 1)));
type K = "z" | "w";
export function checkElevator({ z, w }: Sel<K>) {
  const [m, t] = [over(Z[z]), settle(Z[z], W[w])];
  if (m > 15) return mal(`La cabina se pasa un ${n(m, 0)} % y va y viene varias veces. Hace falta más amortiguamiento.`);
  if (t > 2) return mal(`${Z[z] > 1 ? "No oscila, pero llega arrastrándose" : "Casi no oscila, pero tarda"}: ${n(t, 1)} s en asentarse. El máximo son 2 s.`);
  return bien(`Se pasa solo un ${n(m, 0)} % y queda quieto en ${n(t, 1)} s: rápido y casi sin oscilar.`);
}

export default crear<K>({
  id: "tec2b-102",
  title: "Criterios de diseño y respuesta transitoria",
  hojas: [
    hoja("Estabilidad", "O se calma o se rompe", "Un puente que oscila cada vez más no necesita muchos comentarios.", [
      ["Un sistema es **estable** si sus oscilaciones **se apagan** y la salida se asienta en un valor. Es la condición imprescindible de cualquier diseño."],
      ["Si la oscilación **crece**, es **inestable**: la salida se aleja y algo acaba rompiéndose.", "Además se pide que el error final sea pequeño, que responda rápido y que oscile poco."],
    ], [
      ["Respuesta estable", <Curvas key="c" p={{ x: 60, y: 240, w: 360, h: 180, x0: 0, x1: 12, y0: 0, y1: 1.8 }} xn="tiempo" yn="salida" target={1} curvas={[[segundo(0.25, 2), TPAL.ok]]} />],
      ["Respuesta inestable", <Curvas key="c" p={{ x: 60, y: 240, w: 360, h: 180, x0: 0, x1: 12, y0: 0, y1: 2 }} xn="tiempo" yn="salida" target={1} curvas={[[(t) => 1 - 0.18 * Math.exp(0.14 * t) * Math.cos(2 * t), TPAL.warn]]} />],
    ]),
    hoja("La señal escalón", "Dar al interruptor", "Para conocer un sistema, dale una orden brusca y mira qué hace.", [
      ["La **respuesta transitoria** es la de los primeros instantes. Se provoca con un **escalón**: una orden que pasa de golpe de 0 a su valor, como un interruptor."],
      ["La **ganancia** es la salida final entre el escalón. La **sobreoscilación** es lo que se pasa el pico:", "=M_P = \\dfrac{y_{pico} - y_{final}}{y_{final}}\\cdot 100", "Pico 1,25 y final 1: un 25 %."],
    ], [
      ["Señal escalón", <><P d="M60,230 H180 V100 H420" s={TPAL.accent} w={5} /><P d="M60,60 V240 H430" w={2.6} /><T x={300} y={84} size={22} bold color={TPAL.accent}>orden</T><T x={420} y={264} size={19} color={TPAL.muted}>tiempo</T></>],
      ["Pico y valor final", <>
        <Curvas p={{ x: 60, y: 240, w: 300, h: 180, x0: 0, x1: 10, y0: 0, y1: 1.4 }} xn="tiempo" yn="salida" target={1} curvas={[[segundo(0.4, 1.5), TPAL.blueprint]]} />
        <Cota x1={390} y1={79} x2={390} y2={111} text="25 %" tx={402} ty={101} anchor="start" size={21} color={TPAL.accent} />
      </>],
    ]),
    hoja("Los tiempos", "Retardo, subida, pico y asiento", "Cada tiempo mira una parte distinta de la curva.", [
      ["**Retardo**: hasta el 10 % del valor final. **Subida**: del 10 al 90 %. **Pico**: hasta el máximo. **Establecimiento**: hasta quedar dentro de una banda, por ejemplo del ±2 %."],
      ["Todo depende del **amortiguamiento**: con poco, oscila mucho; con demasiado, no oscila pero llega tarde. Lo mejor suele estar **en medio**, entre 0,5 y 0,8."],
    ], [
      ["Tiempos de subida, pico y establecimiento", <>
        <Curvas p={{ x: 50, y: 210, w: 380, h: 160, x0: 0, x1: 10, y0: 0, y1: 1.4 }} xn="" target={1} banda={[0.95, 1.05]} curvas={[[segundo(0.4, 1.5), TPAL.blueprint]]} />
        {[["subida", 92, TPAL.copperDark], ["pico", 137, TPAL.accent], ["asiento", 300, TPAL.ok]].map(([t, x, c]) => <g key={String(t)}><P d={`M${x},70 V218`} s={String(c)} dash="6 5" w={2.4} /><T x={Number(x)} y={t === "pico" ? 268 : 242} size={20} bold color={String(c)}>{String(t)}</T></g>)}
      </>],
      ["Poco, bastante y demasiado amortiguamiento", <>
        <Curvas p={{ x: 40, y: 240, w: 280, h: 180, x0: 0, x1: 8, y0: 0, y1: 1.6 }} xn="tiempo" target={1} curvas={[[segundo(0.2, 2), TPAL.warn], [segundo(0.6, 2), TPAL.ok], [segundo(1.8, 2), TPAL.blueprint]]} />
        <T x={396} y={92} size={21} bold color={TPAL.warn}>poco</T>
        <T x={396} y={142} size={21} bold color={TPAL.ok}>bastante</T>
        <T x={396} y={192} size={21} bold color={TPAL.blueprint}>demasiado</T>
      </>],
    ]),
  ],
  eyebrow: "Ajusta la respuesta",
  reto: "Un ascensor que no maree",
  say: "Busca el equilibrio: ni bailar en cada planta ni eternizarse.",
  pista: "Con amortiguamiento 0,6 la sobreoscilación baja del 15 %. Luego necesitas un sistema más rápido.",
  lead: "Al llegar a la planta, la cabina puede pasarse un 15 % como mucho y debe quedar quieta en 2 s.",
  hint: "Elige el amortiguamiento y la rapidez del sistema, en rad/s.",
  action: "Llamar al ascensor",
  inicial: { z: 0, w: 0 },
  filas: [["z", "Amortiguamiento", "amortiguamiento", ["0,2", "0,6", "1,5"]], ["w", "Rapidez, en rad/s", "rapidez", ["1", "2", "4"]]],
  caption: "Posición de la cabina",
  panel: "Al llegar",
  pruebas: ({ z, w }) => [["Se pasa ≤ 15 %", `${n(over(Z[z]), 0)} %`, over(Z[z]) <= 15], ["Quieta en ≤ 2 s", `${n(settle(Z[z], W[w]), 1)} s`, settle(Z[z], W[w]) <= 2]],
  parado: "Cabina abajo",
  estado: (_, ok) => (ok ? "Llegada suave" : "El viaje no convence"),
  placa: ["Buen ajuste", "No cumple"],
  check: checkElevator,
  dibujo: ({ z, w }, { tested }) => (
    <Curvas p={{ x: 34, y: 250, w: 194, h: 170, x0: 0, x1: 6, y0: 0, y1: 1.7 }} xn="6 s" yn="planta" size={16} target={1} banda={[0.98, 1.02]} curvas={tested ? [[segundo(Z[z], W[w]), TPAL.accent]] : []} />
  ),
});
