"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Crono } from "./logica";
import { R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 8. Lectura de la memoria e interrupciones. */

const KEYS = ["d", "l", "m", "c"] as const;
type K = (typeof KEYS)[number];
const NOMBRE = ["dirección", "leer", "dato listo", "recoger"] as const;
/** Una señal que empieza en el tramo `k` (0 a 3) y se mantiene hasta el final. */
export const signal = (k: number) => [0, 1, 2, 3, 4].map((t) => (t >= k ? 1 : 0));
export function checkRead({ d, l, m, c }: Sel<K>) {
  if (l <= d) return mal("La memoria recibe la orden de leer antes de tener una dirección estable: no sabe qué celda buscar.");
  if (m <= l) return mal("La memoria avisa de que el dato está listo antes de que le hayan pedido leer.");
  if (c <= m) return mal("La CPU recoge antes de que la memoria avise: se lleva lo que hubiera en el bus, que no es el dato.");
  return bien("Dirección, orden de leer, dato listo y recogida. Cada uno espera la señal del anterior.");
}

export default crear<K>({
  id: "tec2b-149",
  title: "Lectura de la memoria e interrupciones",
  hojas: [
    hoja("Leer", "Una conversación entre chips", "Uno pregunta y el otro responde.", [
      ["Para leer una instrucción, la CPU pone su **dirección** en las patas de dirección. Luego activa la línea de control **leer**."],
      ["La memoria busca la palabra, la pone en las patas de **datos** y activa otra señal: **dato listo**. Entonces la CPU lo **recoge**."],
    ], [
      ["La CPU pregunta", <><Caja x={90} y={160} w={130} h={180} text="CPU" size={27} /><Caja x={390} y={160} w={130} h={180} text="memoria" size={25} color={TPAL.ink} fill="#ffffff" /><Flecha x1={160} y1={110} x2={320} y2={110} width={4} head={10} color={TPAL.accent} /><T x={240} y={96} size={23} bold color={TPAL.accent}>celda 1103</T><Flecha x1={160} y1={180} x2={320} y2={180} width={4} head={10} color={TPAL.warn} /><T x={240} y={166} size={23} bold color={TPAL.warn}>leer</T></>],
      ["La memoria responde", <><Caja x={90} y={160} w={130} h={180} text="CPU" size={27} /><Caja x={390} y={160} w={130} h={180} text="memoria" size={25} color={TPAL.ink} fill="#ffffff" /><Flecha x1={320} y1={140} x2={160} y2={140} width={4} head={10} color={TPAL.ok} /><T x={240} y={126} size={23} bold color={TPAL.ok}>dato: D</T><Flecha x1={320} y1={210} x2={160} y2={210} width={4} head={10} color={TPAL.warn} /><T x={240} y={196} size={23} bold color={TPAL.warn}>listo</T></>],
    ]),
    hoja("Interrupciones", "El timbre de la CPU", "Mejor que llamen a la puerta que ir a mirar cada minuto.", [
      ["Una impresora tarda mucho más que la CPU. En vez de esperarla, la CPU **sigue con otra tarea**."],
      ["Cuando la impresora termina, activa una pata de **interrupción**. La CPU deja lo que hacía, **la atiende** y después **sigue donde estaba**."],
    ], [
      ["La CPU trabaja mientras se imprime", <Crono key="c" x={150} y={130} w={38} gap={90} h={40} size={21} filas={[["impresora", [1, 1, 1, 1, 1, 1, 1], TPAL.accent], ["programa", [1, 1, 1, 1, 1, 1, 1], TPAL.blueprint]]} />],
      ["Llega la interrupción", <Crono key="c" x={150} y={84} w={38} gap={64} h={34} size={21} filas={[["impresora", [1, 1, 1, 0, 0, 0, 0], TPAL.accent], ["aviso", [0, 0, 0, 1, 0, 0, 0], TPAL.warn], ["atenderla", [0, 0, 0, 0, 1, 0, 0], TPAL.ok], ["programa", [1, 1, 1, 1, 0, 1, 1], TPAL.blueprint]]} />],
    ]),
    hoja("Control", "Las demás patas", "Alguien tiene que poner orden en el bus.", [
      ["El bus es compartido. Si dos aparatos lo usaran a la vez, sus señales se mezclarían. Las patas de **arbitraje** deciden a quién le toca."],
      ["Otras patas avisan al **coprocesador**, que hace cálculos especiales, informan del **estado** del micro o lo **reinician**."],
    ], [
      ["Dos quieren el bus; pasa uno", <><Caja x={110} y={90} w={130} h={58} text="disco" size={24} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={110} y={220} w={130} h={58} text="red" size={24} color={TPAL.warn} fill={TPAL.warnSoft} /><Caja x={380} y={155} w={120} h={150} text="bus" size={27} /><Flecha x1={180} y1={90} x2={312} y2={90} width={4} head={10} color={TPAL.ok} /><T x={246} y={78} size={22} bold color={TPAL.ok}>pasa</T><T x={246} y={227} size={22} bold color={TPAL.warn}>espera</T></>],
      ["Patas de control", <Tabla key="t" x={50} y={50} cols={["grupo", "para qué"]} widths={[170, 210]} rowH={44} size={23} rows={[["control del bus", "leer o escribir"], ["interrupción", "pedir atención"], ["arbitraje", "dar el turno"], ["reinicio", "volver a empezar"]]} />],
    ]),
  ],
  eyebrow: "Ordena las señales",
  reto: "Leer una celda sin equivocarse",
  say: "Pregúntate qué necesita saber cada chip antes de actuar.",
  pista: "La CPU no recoge hasta que la memoria avisa.",
  lead: "Estas cuatro señales intervienen en una lectura. Haz que cada una se active un tramo después de aquella de la que depende.",
  hint: "Pulsa una señal para retrasar su comienzo; tras el tramo 4 vuelve al 1.",
  action: "Leer la celda",
  inicial: { d: 1, l: 0, m: 2, c: 2 },
  toques: KEYS.map((k, i) => [k, `comienzo de ${NOMBRE[i]}`, 4] as const),
  caption: "Señales de una lectura",
  parado: "Sin leer",
  estado: (_, ok) => (ok ? "La CPU recibe el dato" : "Lectura fallida"),
  pie: [260, 304],
  check: checkRead,
  dibujo: (s, { toca }) => (
    <>
      {KEYS.map((k, i) => (
        <Press key={k} {...toca(k)}>
          <R x={132} y={36 + i * 58} w={310} h={48} f="#ffffff" s={TPAL.steelMid} sw={1.4} rx={5} />
          <Crono x={137} y={78 + i * 58} w={60} h={30} size={21} filas={[[NOMBRE[i], signal(s[k]), [TPAL.accent, TPAL.warn, TPAL.ok, TPAL.blueprint][i]]]} />
        </Press>
      ))}
      {[1, 2, 3, 4, 5].map((t) => <T key={t} x={107 + t * 60} y={278} size={17} color={TPAL.muted}>{String(t)}</T>)}
    </>
  ),
});
