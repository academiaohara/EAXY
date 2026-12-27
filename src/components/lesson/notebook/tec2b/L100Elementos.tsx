"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Resta } from "../tec1b/automatica";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Lazo, Fila, Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 2. Elementos de un sistema de control. */

type K = "a" | "b" | "c" | "d";
const PIEZA = ["Comparador", "Amplificador", "Actuador", "Captador"] as const;
export function checkLoop({ a, b, c, d }: Sel<K>) {
  if (new Set([a, b, c, d]).size < 4) return mal("Hay un elemento repetido y otro que falta. El lazo necesita los cuatro.");
  if (d !== 3) return mal(`En el camino de vuelta hace falta algo que mida la salida. ${["El comparador", "El amplificador", "El actuador"][d]} no mide.`);
  if (a !== 0) return mal("Lo primero es saber cuánto falta: hay que restar la medida a lo pedido.");
  if (b !== 1) return mal("La señal de error es muy débil: antes de llegar al actuador hay que darle potencia.");
  return bien("El comparador calcula el error, el amplificador le da potencia, el actuador mueve la planta y el captador devuelve la medida.");
}

export default crear<K>({
  id: "tec2b-100",
  title: "Elementos de un sistema de control",
  hojas: [
    hoja("El lazo", "Medir, comparar, actuar", "Es lo que haces en la ducha: notas el agua, comparas y giras el grifo.", [
      ["El **mando** fija el valor deseado. Un transductor lo convierte en la **señal de referencia**. La **variable controlada** es la salida que debe seguirla."],
      ["El **comparador** resta la salida medida a la referencia. El resultado es la **señal de error**:", "=e = r - y", "Si es cero, no hay nada que corregir."],
    ], [
      ["Lazo de control con sus elementos", <Lazo key="l" y={40} />],
      ["El comparador resta", <><Resta x={240} y={140} r={44} /><Flecha x1={70} y1={140} x2={188} y2={140} width={5} head={10} color={TPAL.blueprint} /><Flecha x1={240} y1={270} x2={240} y2={192} width={5} head={10} color={TPAL.warn} /><Flecha x1={292} y1={140} x2={410} y2={140} width={5} head={10} color={TPAL.accent} /><T x={106} y={118} size={23} bold color={TPAL.blueprint}>21 °C</T><T x={290} y={256} size={23} bold color={TPAL.warn}>18 °C</T><T x={350} y={118} size={23} bold color={TPAL.accent}>faltan 3 °C</T></>],
    ]),
    hoja("Con potencia", "Del error a la planta", "La señal de error no mueve ni una mosca: hay que amplificarla.", [
      ["El **amplificador** multiplica la señal de error y le da potencia. El **actuador** interviene con esa potencia en la planta: una válvula, un motor, una resistencia."],
      ["El **captador** mide la salida y la convierte en una señal que se pueda comparar con la referencia. Un **filtro** elimina las señales extrañas."],
    ], [
      ["La señal gana potencia", <>
        <Fila x={34} y={130} items={["amplificador", "actuador"]} w={130} size={20} />
        <T x={48} y={176} size={20} bold color={TPAL.accent}>mV</T>
        <T x={222} y={84} size={20} bold color={TPAL.warn}>230 V</T>
        <T x={390} y={176} size={20} bold color={TPAL.warn}>calor</T>
      </>],
      ["Una boya mide el nivel", <>
        <P d="M80,60 V250 H280 V60" s={TPAL.steelStroke} w={5} />
        <R x={83} y={140} w={194} h={107} f={TPAL.waterSoft} s="none" />
        <P d="M83,140 H277" s={TPAL.water} w={3} />
        <circle cx={180} cy={138} r={20} fill={TPAL.copperMid} stroke={TPAL.ink} strokeWidth={3} />
        <P d="M198,130 L330,80" s={TPAL.steelStroke} w={6} />
        <circle cx={330} cy={80} r={8} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.4} />
        <T x={180} y={200} size={22} bold color={TPAL.copperDark}>captador</T>
        <T x={384} y={86} size={21} bold>señal</T>
      </>],
    ]),
    hoja("Ver el sistema", "La foto y la película", "Puedes mirar todo en un instante o una cosa a lo largo del tiempo.", [
      ["El **estado** o fotograma reúne los valores de todas las variables en **un instante**, como el mapa de temperaturas de un depósito."],
      ["El **cronograma** muestra cómo cambia una variable **con el tiempo**, como el nivel de un pantano durante el año. Un osciloscopio dibuja cronogramas."],
    ], [
      ["Fotograma de un depósito", <>
        {[["80 °C", TPAL.warnSoft, TPAL.warn], ["55 °C", TPAL.copperLight, TPAL.copperDark], ["30 °C", TPAL.waterSoft, TPAL.water]].map(([t, f, c], k) => <g key={t}><R x={150} y={50 + k * 66} w={180} h={66} f={f} s="none" /><T x={240} y={91 + k * 66} size={23} bold color={c}>{t}</T></g>)}
        <R x={150} y={50} w={180} h={198} f="none" sw={4} rx={6} />
        <T x={240} y={284} size={21}>las 12 en punto</T>
      </>],
      ["Cronograma del nivel de un pantano", <Curvas key="c" p={{ x: 60, y: 240, w: 360, h: 170, x0: 0, x1: 12, y0: 0, y1: 10 }} xn="meses" yn="nivel" curvas={[[(t) => 6 + 3 * Math.sin((t - 1) * 0.55), TPAL.water]]} />],
    ]),
  ],
  eyebrow: "Monta el lazo",
  reto: "El horno que se regula solo",
  say: "Sigue la señal: qué falta, darle fuerza, actuar y volver a medir.",
  pista: "El camino de vuelta, abajo, solo puede medir. El primero de arriba recibe dos señales y las resta.",
  lead: "El horno debe quedarse en 200 °C. Coloca los cuatro elementos del lazo en su hueco.",
  hint: "Toca cada hueco del esquema hasta que aparezca el elemento correcto.",
  action: "Encender el horno",
  inicial: { a: 3, b: 0, c: 0, d: 1 },
  toques: [["a", "primer hueco", 4], ["b", "segundo hueco", 4], ["c", "tercer hueco", 4], ["d", "hueco de vuelta", 4]],
  caption: "Lazo de control del horno",
  panel: "El lazo",
  pruebas: ({ a, b, c, d }) => [["Calcula el error", a === 0 ? "sí" : "no", a === 0], ["Da potencia", b === 1 ? "sí" : "no", b === 1], ["Mueve la planta", c === 2 ? "sí" : "no", c === 2], ["Mide la salida", d === 3 ? "sí" : "no", d === 3]],
  parado: "Horno apagado",
  estado: (_, ok) => (ok ? "Estable a 200 °C" : "El lazo no regula"),
  placa: ["Lazo completo", "Algo no encaja"],
  check: checkLoop,
  dibujo: ({ a, b, c, d }, { toca }) => (
    <>
      <P d="M152,66 V212 M100,232 H50 V56 H96" s={TPAL.steelStroke} w={3} />
      <Flecha x1={64} y1={56} x2={98} y2={56} color={TPAL.steelStroke} width={3} head={8} />
      <Flecha x1={236} y1={56} x2={208} y2={56} color={TPAL.blueprint} width={3} head={8} />
      <T x={228} y={42} size={16} bold color={TPAL.blueprint}>200 °C</T>
      <Flecha x1={152} y1={74} x2={152} y2={95} color={TPAL.steelStroke} width={3} head={8} />
      <Flecha x1={152} y1={130} x2={152} y2={151} color={TPAL.steelStroke} width={3} head={8} />
      <Flecha x1={152} y1={186} x2={152} y2={209} color={TPAL.steelStroke} width={3} head={8} />
      <Caja x={152} y={232} w={104} h={42} text="horno" color={TPAL.copperDark} fill={TPAL.copperLight} size={20} />
      {([["a", a, 152, 56], ["b", b, 152, 114], ["c", c, 152, 170]] as const).map(([k, v, x, y]) => <Press key={k} {...toca(k)}><Caja x={x} y={y} w={104} h={36} text={PIEZA[v]} color={TPAL.accent} fill={TPAL.accentSoft} size={17} /></Press>)}
      <Press {...toca("d")}><Caja x={50} y={142} w={88} h={36} text={PIEZA[d]} color={TPAL.accent} fill={TPAL.accentSoft} size={14} /></Press>
    </>
  ),
});
