"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Lazo, Fila, Curvas } from "./lazo";
import { bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 3. Control en lazo abierto y en lazo cerrado. */

type K = "sonda" | "signo" | "k";
const KP = [1, 20, 200] as const;
/** Error que queda, en °C, tras una perturbación de −6 °C con ganancia `k`. */
export const residual = (k: number) => 6 / (1 + k);
export function checkIncubator({ sonda, signo, k }: Sel<K>) {
  if (sonda === 0) return mal("Sin sonda, la incubadora no se entera de que han abierto la puerta. Es un lazo abierto: se queda 6 °C por debajo.");
  if (sonda === 1) return mal("La sonda está en la calle: mide otra cosa. El lazo solo se cierra si mide la salida.");
  if (signo === 0) return mal("Al sumar la medida, cuanto más calor hay, más calienta: la temperatura se dispara. La realimentación debe restar.");
  if (KP[k] === 1) return mal(`Con ganancia 1 todavía faltan ${n(residual(1), 0)} °C. El regulador corrige con muy poca fuerza.`);
  if (KP[k] === 200) return mal("Con ganancia 200 el regulador reacciona con tanta violencia que la temperatura oscila sin parar.");
  return bien(`El lazo mide el aire, resta y corrige con ganancia 20. Solo quedan ${n(residual(20), 1)} °C de error.`);
}
const incub = ({ sonda, signo, k }: Sel<K>) => (t: number) => {
  if (t < 2) return 37;
  const u = t - 2;
  if (sonda < 2) return 37 - 6 * (1 - Math.exp(-1.3 * u));
  if (signo === 0) return 37 - 6 * (Math.exp(0.35 * u) - 1);
  if (KP[k] === 200) return 37 + 3.4 * Math.sin(5 * u);
  return 37 - residual(KP[k]) * (1 - Math.exp(-3 * u)) - 2.4 * u * Math.exp(-2.6 * u);
};

export default crear<K>({
  id: "tec2b-101",
  title: "Control en lazo abierto y en lazo cerrado",
  hojas: [
    hoja("Lazo abierto", "Actuar sin mirar", "La tostadora no sabe si el pan se quema: solo cuenta el tiempo.", [
      ["En **lazo abierto** la salida **no influye** en el control. La tostadora trabaja un tiempo fijo, salga como salga la tostada."],
      ["Es **sencillo, barato y estable**. Pero si algo cambia, como un pan congelado, el resultado sale mal y el sistema **no puede corregirlo**."],
    ], [
      ["Cadena en lazo abierto", <><Fila x={32} y={130} items={["tiempo", "resistencia"]} w={132} size={21} /><T x={426} y={184} size={21} bold color={TPAL.copperDark}>tostada</T></>],
      ["Con otro pan el resultado cambia", <Barras key="b" x={150} y={80} w={200} max={10} h={38} gap={78} size={21} rows={[["pan normal", 7, "bien", TPAL.ok], ["congelado", 3, "crudo", TPAL.warn]]} />],
    ]),
    hoja("Lazo cerrado", "Mirar y corregir", "La salida vuelve a la entrada y se resta: eso cierra el lazo.", [
      ["En **lazo cerrado** hay **realimentación**: un captador mide la salida y un comparador la **resta** de la referencia. El error resultante entra en el regulador."],
      ["Así se compensan las perturbaciones. El **ABS** mide la velocidad de cada rueda y, si se bloquea, afloja el freno. A cambio, el sistema es más caro y puede **volverse inestable**."],
    ], [
      ["Lazo cerrado con realimentación", <Lazo key="l" y={40} hot="cap" />],
      ["Respuesta a la misma perturbación", <>
        <Curvas p={{ x: 50, y: 240, w: 270, h: 180, x0: 0, x1: 10, y0: 0, y1: 10 }} xn="tiempo" target={8} curvas={[[(t) => (t < 3 ? 8 : 8 - 5 * (1 - Math.exp(-1.2 * (t - 3)))), TPAL.warn], [(t) => (t < 3 ? 8 : 8 - 6 * (t - 3) * Math.exp(-1.6 * (t - 3))), TPAL.ok]]} />
        <T x={384} y={100} size={21} bold color={TPAL.ok}>cerrado</T>
        <T x={384} y={192} size={21} bold color={TPAL.warn}>abierto</T>
      </>],
    ]),
    hoja("Señales y error", "Cuánto queda por corregir", "Con ganancia se reduce el error, pero no desaparece.", [
      ["Para poder restar, las señales deben ser del mismo tipo. Se usan valores **normalizados**: de **4 a 20 mA** o de 1 a 5 V. En neumática, de 0,2 a 1 kg/cm².", "Se empieza en 4 mA para distinguir un valor bajo de un **cable cortado**."],
      ["Con un regulador que multiplica el error por una ganancia K, una perturbación d deja un error de:", "=e = \\dfrac{d}{1 + K}", "Más ganancia, menos error. Pero si es excesiva, el sistema oscila."],
    ], [
      ["Señal de 4 a 20 miliamperios", <>
        <Curvas p={{ x: 90, y: 230, w: 300, h: 160, x0: 0, x1: 100, y0: 0, y1: 20 }} xn="magnitud" yn="corriente" curvas={[[(t) => 4 + 0.16 * t, TPAL.blueprint]]} />
        <T x={72} y={206} size={20} bold color={TPAL.blueprint}>4</T>
        <T x={68} y={78} size={20} bold color={TPAL.blueprint}>20</T>
      </>],
      ["Error según la ganancia", <Barras key="b" x={120} y={64} w={230} max={6} h={34} gap={66} size={21} rows={[["sin lazo", 6, "6 °C", TPAL.warn], ["K = 2", 2, "2 °C", TPAL.copperMid], ["K = 20", 0.29, "0,3 °C", TPAL.ok]]} />],
    ]),
  ],
  eyebrow: "Cierra el lazo",
  reto: "Alguien abre la incubadora",
  say: "Primero mide lo que importa. Luego resta. Y después decide con cuánta fuerza corriges.",
  pista: "Con ganancia 20 el error es 6/21. Con 200 sería menor, pero el sistema no lo aguanta.",
  lead: "La incubadora está a 37 °C. Al abrirla pierde 6 °C. El error final no puede pasar de 0,5 °C.",
  hint: "Elige dónde va la sonda, qué hace el comparador con la medida y la ganancia.",
  action: "Abrir la puerta",
  inicial: { sonda: 0, signo: 0, k: 0 },
  filas: [["sonda", "Sonda de temperatura", "sonda", ["Ninguna", "En la calle", "Dentro"]], ["signo", "El comparador", "comparador", ["Suma", "Resta"]], ["k", "Ganancia", "ganancia", ["1", "20", "200"]]],
  caption: "Temperatura de la incubadora",
  panel: "Al abrir la puerta",
  pruebas: ({ sonda, signo, k }) => {
    const lazo = sonda === 2 && signo === 1;
    return [["Mide la salida", sonda === 2 ? "sí" : "no", sonda === 2], ["Corrige", lazo ? "sí" : sonda === 2 ? "al revés" : "no", lazo], ["Error ≤ 0,5 °C", !lazo ? "enorme" : k === 2 ? "oscila" : `${n(residual(KP[k]), 1)} °C`, lazo && k === 1]];
  },
  parado: "Puerta cerrada",
  estado: (_, ok) => (ok ? "Vuelve casi a 37 °C" : "Los huevos peligran"),
  placa: ["Bien regulada", "No regula"],
  check: checkIncubator,
  dibujo: (s, { tested }) => (
    <Curvas p={{ x: 36, y: 250, w: 190, h: 170, x0: 0, x1: 10, y0: 28, y1: 42 }} xn="tiempo" yn="°C" size={16} target={37} banda={[36.5, 37.5]} curvas={[[tested ? incub(s) : () => 37, TPAL.accent]]} />
  ),
});
