"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Lista, Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Bit } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 4. Álgebra de Boole: niveles y tablas de verdad. */

type K = "s0" | "s1" | "s2" | "s3" | "s4" | "s5" | "s6" | "s7";
const KEYS = ["s0", "s1", "s2", "s3", "s4", "s5", "s6", "s7"] as const;
/** El zumbador suena con la puerta abierta si están las luces dadas o la llave puesta. */
export const buzzer = (row: number) => ((row & 4) > 0 && (row & 3) > 0 ? 1 : 0);
export function checkBuzzer(s: Sel<K>) {
  const bad = KEYS.findIndex((k, i) => s[k] !== buzzer(i));
  if (bad < 0) return bien("Suena en tres de las ocho situaciones: puerta abierta con las luces, con la llave o con las dos cosas.");
  const [p, l, k] = [bad & 4, bad & 2, bad & 1];
  return mal(`Fila ${bad}: puerta ${p ? "abierta" : "cerrada"}, luces ${l ? "dadas" : "apagadas"} y llave ${k ? "puesta" : "quitada"}. El zumbador ${buzzer(bad) ? "debe sonar" : "debe callar"}.`);
}

export default crear<K>({
  id: "tec2b-124",
  title: "Álgebra de Boole: niveles y tablas de verdad",
  hojas: [
    hoja("Verdadero o falso", "El álgebra de Boole", "George Boole la publicó en 1847, para razonar. Shannon la llevó a los circuitos.", [
      ["Una **variable booleana** solo vale **0 o 1**. No son cantidades: son estados. Apagado o encendido, abierto o cerrado, falso o verdadero."],
      ["En un circuito, cada estado es un **nivel de tensión**. En **lógica positiva**, el nivel alto es 1. En **lógica negativa**, el alto es 0. Aquí se usa siempre la positiva."],
    ], [
      ["Un interruptor, dos estados", <>
        {[0, 1].map((k) => <g key={k} transform={`translate(${k * 220} 0)`}><P d={`M50,140 H90 M150,140 H190 M94,140 L${k ? "146,140" : "142,104"}`} w={5} /><circle cx={92} cy={140} r={6} fill={TPAL.ink} /><circle cx={150} cy={140} r={6} fill={TPAL.ink} /><T x={120} y={214} size={40} bold color={k ? TPAL.accent : TPAL.muted}>{String(k)}</T></g>)}
      </>],
      ["Niveles de tensión en lógica positiva", <>
        <R x={120} y={50} w={150} h={80} f={TPAL.okSoft} s={TPAL.ok} sw={3} /><R x={120} y={130} w={150} h={50} f={TPAL.stoneLight} s={TPAL.steelMid} sw={3} /><R x={120} y={180} w={150} h={60} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} />
        <T x={195} y={98} size={24} bold color={TPAL.ok}>1</T><T x={195} y={162} size={20} color={TPAL.muted}>prohibido</T><T x={195} y={218} size={24} bold color={TPAL.blueprint}>0</T>
        <T x={330} y={62} size={22} bold>5 V</T><T x={330} y={244} size={22} bold>0 V</T>
      </>],
    ]),
    hoja("Tabla de verdad", "Todos los casos, uno a uno", "Si están todos, no hay sorpresas.", [
      ["Una **función lógica** da una salida para cada combinación de entradas. La **tabla de verdad** las recoge todas."],
      ["Con **n variables** hay **2ⁿ filas**: con 2, cuatro; con 3, ocho; con 4, dieciséis. Se escriben en orden, contando en binario."],
    ], [
      ["Tabla de verdad de una función", <Tabla key="t" x={105} y={46} cols={["b", "a", "S"]} widths={[90, 90, 90]} rowH={46} size={25} rows={[["0", "0", "0"], ["0", "1", "0"], ["1", "0", "0"], ["1", "1", "1"]]} />],
      ["Filas según las variables", <Barras key="b" x={150} y={80} w={210} max={16} h={34} gap={62} size={22} rows={[["2 variables", 4, "4", TPAL.blueprint], ["3 variables", 8, "8", TPAL.accent], ["4 variables", 16, "16", TPAL.warn]]} />],
    ]),
    hoja("Del enunciado a la tabla", "Traducir palabras a unos", "Lo primero es decidir qué significa el 1.", [
      ["Una lámpara con dos interruptores **en serie**: solo luce si los dos están cerrados. Es la función **y**. En **paralelo**, basta uno: es la función **o**."],
      ["Pasos: poner nombre a cada variable, decir **qué significa 1**, escribir todas las filas y pensar la salida **de cada una por separado**."],
    ], [
      ["Dos interruptores en serie", <>
        <P d="M50,120 H110 M114,120 L158,88 M166,120 H220 M224,120 L268,88 M276,120 H340 M380,120 H430 V220 H50 V120" w={4} />
        <circle cx={360} cy={120} r={20} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} /><P d="M346,106 L374,134 M374,106 L346,134" w={2.6} />
        <T x={138} y={74} size={24} bold color={TPAL.accent}>b</T><T x={248} y={74} size={24} bold color={TPAL.accent}>a</T><T x={360} y={84} size={24} bold>S</T>
      </>],
      ["Los pasos, en orden", <Lista key="l" x={110} y={90} items={["1. Nombrar las variables", "2. Decidir qué es 1", "3. Escribir las filas", "4. Pensar cada salida"]} size={24} gap={46} />],
    ]),
  ],
  eyebrow: "Rellena la tabla",
  reto: "El zumbador del coche",
  say: "Ocho filas, ocho preguntas sencillas. Contéstalas de una en una.",
  pista: "Con la puerta cerrada no suena nunca: las cuatro primeras filas son cero.",
  lead: "El zumbador suena si la puerta está abierta y, además, las luces están dadas o la llave está puesta. Con 1: abierta, dadas y puesta.",
  hint: "Pulsa la salida de cada fila.",
  action: "Probar el coche",
  inicial: { s0: 0, s1: 1, s2: 1, s3: 1, s4: 1, s5: 1, s6: 1, s7: 1 },
  toques: KEYS.map((k, i) => [k, `salida de la fila ${i}`, 2] as const),
  caption: "Tabla del zumbador",
  parado: "Sin probar",
  estado: (_, ok) => (ok ? "Suena cuando debe" : "Hay filas mal"),
  pie: [382, 236],
  check: checkBuzzer,
  dibujo: (s, { tested, toca }) => (
    <>
      <Tabla x={24} y={32} cols={["fila", "puerta", "luces", "llave", "suena"]} widths={[40, 62, 58, 58, 62]} rowH={30} size={17} rows={KEYS.map((_, i) => [String(i), String((i >> 2) & 1), String((i >> 1) & 1), String(i & 1), ""])} />
      {KEYS.map((k, i) => <Bit key={k} x={273} y={77 + i * 30} v={s[k]} w={40} h={24} toca={toca(k)} bad={tested && s[k] !== buzzer(i)} />)}
      <P d="M322,150 L340,112 H404 L430,146 H446 V180 H322 Z" f={TPAL.waterSoft} s={TPAL.blueprint} w={3} />
      <circle cx={350} cy={182} r={13} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={3} /><circle cx={418} cy={182} r={13} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={3} />
      <P d="M380,112 V180" s={TPAL.blueprint} w={3} />
    </>
  ),
});
