"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Thermo } from "../tec3/control";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Curvas } from "./lazo";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 1. La automática: definiciones. */

type K = "a" | "b" | "c" | "d";
const PAPEL = ["Planta", "Mando", "Salida", "Perturb."] as const;
export function checkRoles({ a, b, c, d }: Sel<K>) {
  if (a !== 0) return mal("El invernadero es el conjunto que se controla: recibe calor y contiene el aire. Eso es la planta.");
  if (b !== 1) return mal("El dial dice qué temperatura quieres. No mide ni calienta: es el mando.");
  if (c !== 2) return mal("Lo que hay que mantener en su valor es la temperatura del aire. Es la variable controlada, la salida.");
  if (d !== 3) return mal("Nadie ha pedido la nube, y enfría el aire. Es una perturbación.");
  return bien("El mando fija 24 °C, la planta es el invernadero y la salida, la temperatura del aire. La nube es la perturbación que el control debe compensar.");
}
const Inver = ({ x, y, k = 1, color = TPAL.blueprint, fill = TPAL.waterSoft }: { x: number; y: number; k?: number; color?: string; fill?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} pointerEvents="none">
    <P d="M0,0 V-60 L60,-100 L120,-60 V0 Z" f={fill} s={color} w={3.4} />
    <P d="M0,-60 H120 M60,-100 V-60" s={color} w={2} />
    {[25, 60, 95].map((a) => <P key={a} d={`M${a},-2 V-22 M${a},-14 q-14,-2 -14,-14 q14,0 14,14 M${a},-18 q14,-2 14,-14 q-14,0 -14,14`} s={TPAL.ok} f={TPAL.okSoft} w={2} />)}
  </g>
);

export default crear<K>({
  id: "tec2b-99",
  title: "La automática: definiciones",
  hojas: [
    hoja("Regular", "Mantener un valor", "Regular es que algo se quede donde quieres, aunque todo lo demás cambie.", [
      ["El **control automático** mantiene una magnitud, como la temperatura, la velocidad o un nivel, en el **valor deseado** sin que nadie intervenga."],
      ["Está en la industria (composición de un producto), en casa (termostato, lavadora) y en el coche (ABS, dirección asistida).", "La **teoría de control** estudia cómo responde un sistema a las órdenes y a las perturbaciones."],
    ], [
      ["Temperatura mantenida en su valor", <Curvas key="c" p={{ x: 60, y: 240, w: 360, h: 180, x0: 0, x1: 10, y0: 10, y1: 26 }} xn="tiempo" yn="temperatura" target={21} curvas={[[(t) => 21 - 7 * Math.exp(-1.4 * t), TPAL.warn]]} />],
      ["Sistemas de control en tres sectores", <Tabla key="t" x={40} y={54} cols={["dónde", "qué se controla"]} widths={[150, 250]} rowH={50} size={21} rows={[["industria", "tensión de la red"], ["vivienda", "nivel de la cisterna"], ["automóvil", "frenada de cada rueda"]]} />],
    ]),
    hoja("Planta y proceso", "Sobre qué se actúa", "La planta no tiene por qué ser una fábrica: puede ser tu cisterna.", [
      ["La **planta** es el conjunto sobre el que actúa el control. Le entran y le salen flujos de **materia, energía o información**. El **proceso** es la serie de operaciones que ocurre en ella."],
      ["Una **señal** es información que representa una magnitud y su evolución. La temperatura es la magnitud; la tensión que da la sonda, la señal."],
    ], [
      ["Flujos de una planta de confección", <>
        <Caja x={240} y={150} w={140} h={90} text="planta" size={26} />
        {["telas", "energía", "diseño"].map((t, k) => <g key={t}><Flecha x1={110} y1={90 + k * 60} x2={164} y2={122 + k * 28} color={TPAL.blueprint} width={4} head={9} /><T x={60} y={96 + k * 60} size={21} bold color={TPAL.blueprint}>{t}</T></g>)}
        {["vestidos", "calor", "datos"].map((t, k) => <g key={t}><Flecha x1={316} y1={122 + k * 28} x2={370} y2={90 + k * 60} color={TPAL.warn} width={4} head={9} /><T x={420} y={96 + k * 60} size={21} bold color={TPAL.warn}>{t}</T></g>)}
      </>],
      ["De la magnitud a la señal", <>
        <Thermo x={110} y={210} temp={26} />
        <Flecha x1={150} y1={160} x2={214} y2={160} color={TPAL.accent} width={5} head={10} />
        <Curvas p={{ x: 250, y: 210, w: 180, h: 110, x0: 0, x1: 10, y0: 0, y1: 5 }} xn="tiempo" yn="voltios" curvas={[[(t) => 3 + Math.sin(t * 0.9), TPAL.blueprint]]} />
        <T x={110} y={256} size={21} bold color={TPAL.warn}>temperatura</T>
      </>],
    ]),
    hoja("Perturbaciones", "Lo que nadie ha pedido", "Si nada molestara, no haría falta controlar.", [
      ["Una **perturbación** es una señal indeseada que altera la salida. Puede ser **interna**, como el desgaste, o **externa**, como abrir una ventana en invierno."],
      ["Girar el termostato **no** es una perturbación: es la **señal de mando**, lo que quieres. El control debe obedecer al mando y **compensar** las perturbaciones."],
    ], [
      ["Se abre una ventana", <>
        <Curvas p={{ x: 60, y: 240, w: 360, h: 180, x0: 0, x1: 10, y0: 10, y1: 26 }} xn="tiempo" target={21} curvas={[[(t) => (t < 3 ? 21 : 21 - 8 * (t - 3) * Math.exp(-0.9 * (t - 3))), TPAL.warn]]} />
        <Flecha x1={168} y1={60} x2={168} y2={92} color={TPAL.accent} width={4} head={9} />
        <T x={168} y={46} size={21} bold color={TPAL.accent}>ventana abierta</T>
      </>],
      ["Mando y perturbación entran por sitios distintos", <>
        <Caja x={250} y={170} w={156} h={64} text="control y planta" size={18} />
        <Flecha x1={90} y1={170} x2={182} y2={170} color={TPAL.blueprint} width={5} head={10} />
        <Flecha x1={250} y1={80} x2={250} y2={134} color={TPAL.warn} width={5} head={10} />
        <Flecha x1={318} y1={170} x2={400} y2={170} color={TPAL.ok} width={5} head={10} />
        <T x={114} y={150} size={21} bold color={TPAL.blueprint}>mando</T>
        <T x={250} y={66} size={21} bold color={TPAL.warn}>perturbación</T>
        <T x={374} y={150} size={21} bold color={TPAL.ok}>salida</T>
      </>],
    ]),
  ],
  eyebrow: "Pon cada nombre",
  reto: "¿Quién es quién en un invernadero?",
  say: "Pregúntate qué se controla, quién pide, qué se mide y qué estorba.",
  pista: "La planta es el conjunto que se controla. La salida es la magnitud que hay que mantener.",
  lead: "El invernadero debe mantener 24 °C. De pronto, una nube tapa el sol.",
  hint: "Da a cada elemento su nombre: planta, mando, salida o perturbación.",
  action: "Comprobar los nombres",
  inicial: { a: 2, b: 0, c: 1, d: 1 },
  filas: [["a", "El invernadero", "invernadero", PAPEL], ["b", "El dial a 24 °C", "dial", PAPEL], ["c", "Temperatura del aire", "temperatura", PAPEL], ["d", "La nube", "nube", PAPEL]],
  caption: "Invernadero a 24 °C",
  pie: [122, 308],
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "Todos en su sitio" : "Hay un nombre mal puesto"),
  check: checkRoles,
  dibujo: ({ a, b, c, d }) => (
    <>
      <P d="M36,96 q-16,0 -16,-14 q0,-14 16,-14 q4,-18 24,-16 q18,-8 28,10 q20,0 20,18 q0,16 -18,16 Z" f={TPAL.steelLight} s={TPAL.steelStroke} w={3} />
      <T x={66} y={122} size={18} bold color={TPAL.accent}>{PAPEL[d]}</T>
      <Inver x={30} y={250} k={1.05} />
      <T x={93} y={276} size={18} bold color={TPAL.accent}>{PAPEL[a]}</T>
      <Thermo x={184} y={176} temp={24} />
      <T x={186} y={206} size={18} bold color={TPAL.accent}>{PAPEL[c]}</T>
      <circle cx={186} cy={238} r={17} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={3} />
      <P d="M186,238 L196,227" s={TPAL.blueprint} w={3} />
      <T x={186} y={276} size={18} bold color={TPAL.accent}>{PAPEL[b]}</T>
    </>
  ),
});
