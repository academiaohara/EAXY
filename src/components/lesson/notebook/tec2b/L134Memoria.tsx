"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Puerta, Crono } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 1. Circuitos secuenciales y memoria. */

const KEYS = ["t1", "t2", "t3", "t4", "t5", "t6"] as const;
type K = (typeof KEYS)[number];
const M = [0, 1, 0, 0, 0, 0, 0] as const;
const PARO = [0, 0, 0, 0, 1, 0, 0] as const;
/** Estado de una memoria con prioridad al paro, tramo a tramo. */
export function memory(set: readonly number[], reset: readonly number[]) {
  let state = 0;
  return set.map((s, k) => (state = reset[k] ? 0 : s ? 1 : state));
}
const BIEN = memory(M, PARO);
export function checkMemory(s: Sel<K>) {
  const bad = KEYS.findIndex((k, i) => s[k] !== BIEN[i + 1]);
  if (bad < 0) return bien("Arranca con la marcha, sigue sola al soltar y no para hasta que se pulsa el paro. En los tramos 3, 4, 6 y 7 no se toca nada, y sin embargo la salida es distinta.");
  const t = bad + 1;
  if (M[t]) return mal(`En el tramo ${t + 1} se pulsa la marcha: el motor tiene que arrancar.`);
  if (PARO[t]) return mal(`En el tramo ${t + 1} se pulsa el paro: el motor tiene que detenerse.`);
  return mal(`En el tramo ${t + 1} no se pulsa nada: el motor conserva el estado que tenía, ${BIEN[t] ? "en marcha" : "parado"}.`);
}

export default crear<K>({
  id: "tec2b-134",
  title: "Circuitos secuenciales y memoria",
  hojas: [
    hoja("Dos familias", "Con memoria y sin ella", "¿Basta con mirar lo que se pulsa ahora?", [
      ["En un circuito **combinacional**, la salida depende **solo de las entradas de ese momento**. El timbre suena mientras se pulsa."],
      ["En uno **secuencial**, depende también de **lo que pasó antes**. Las mismas entradas pueden dar salidas distintas: necesita **memoria**."],
    ], [
      ["El timbre: sin memoria", <Crono key="c" x={130} y={130} w={46} gap={90} h={40} size={22} filas={[["pulsador", [0, 1, 1, 0, 0, 1, 0], TPAL.blueprint], ["timbre", [0, 1, 1, 0, 0, 1, 0], TPAL.accent]]} />],
      ["El motor: con memoria", <Crono key="c" x={130} y={100} w={46} gap={76} h={36} size={22} filas={[["marcha", [0, 1, 0, 0, 0, 0, 0], TPAL.ok], ["paro", [0, 0, 0, 0, 1, 0, 0], TPAL.warn], ["motor", [0, 1, 1, 1, 0, 0, 0], TPAL.accent]]} />],
    ]),
    hoja("Cómo recordar", "La salida vuelve a la entrada", "Un circuito que se escucha a sí mismo.", [
      ["La memoria se consigue con **realimentación**: la salida entra de nuevo en el circuito y mantiene su propio estado."],
      ["Aquí, al pulsar la marcha la salida pasa a 1. Al soltar, la propia salida **sigue alimentando la OR**. No hay forma de volver a 0: falta el paro."],
    ], [
      ["Bloque combinacional con memoria", <>
        <Caja x={240} y={110} w={170} h={70} text="combinacional" size={21} /><Caja x={240} y={226} w={130} h={52} text="memoria" color={TPAL.accent} fill={TPAL.accentSoft} size={21} />
        <Flecha x1={60} y1={92} x2={150} y2={92} width={4} head={9} /><Flecha x1={328} y1={110} x2={430} y2={110} width={4} head={9} />
        <P d="M380,110 V226 H310" w={3.4} /><Flecha x1={330} y1={226} x2={309} y2={226} width={3.4} head={9} /><P d="M172,226 H110 V130 H140" w={3.4} /><Flecha x1={120} y1={130} x2={150} y2={130} width={3.4} head={9} />
        <T x={62} y={76} size={20} bold color={TPAL.blueprint}>entradas</T><T x={414} y={94} size={20} bold color={TPAL.ok}>salidas</T>
      </>],
      ["Una OR que se realimenta", <>
        <Puerta x={230} y={160} g="OR" k={2} /><P d="M310,160 V80 H130 V142 H150 M318,160 H390" w={3} /><P d="M80,178 H150" w={3} />
        <circle cx={310} cy={160} r={6} fill={TPAL.ink} /><T x={96} y={212} size={22} bold color={TPAL.ok}>marcha</T><T x={390} y={142} size={22} bold color={TPAL.accent}>salida</T>
      </>],
    ]),
    hoja("El reloj", "Asíncronos y síncronos", "Unos cambian cuando quieren; otros esperan la señal.", [
      ["En los **asíncronos**, la salida cambia **en cuanto** cambian las entradas. Son rápidos, pero los retrasos entre puertas pueden dar errores."],
      ["En los **síncronos**, solo cambia cuando lo marca una **señal de reloj**: un tren de impulsos iguales. Todo avanza a la vez."],
    ], [
      ["Respuesta inmediata", <Crono key="c" x={140} y={130} w={44} gap={90} h={40} size={22} filas={[["entrada", [0, 1, 1, 1, 0, 0, 0], TPAL.blueprint], ["salida", [0, 1, 1, 1, 0, 0, 0], TPAL.accent]]} />],
      ["Respuesta con reloj", <Crono key="c" x={130} y={100} w={34} gap={76} h={36} size={22} filas={[["reloj", [0, 1, 0, 1, 0, 1, 0, 1, 0], TPAL.steelDark], ["entrada", [0, 0, 1, 1, 1, 1, 0, 0, 0], TPAL.blueprint], ["salida", [0, 0, 0, 1, 1, 1, 1, 0, 0], TPAL.accent]]} />],
    ]),
  ],
  eyebrow: "Dibuja la salida",
  reto: "¿Cuándo está el motor en marcha?",
  say: "Avanza tramo a tramo. Si no se pulsa nada, todo sigue como estaba.",
  pista: "Al soltar la marcha, el motor no se para.",
  lead: "Un motor arranca con un toque de marcha y se detiene con un toque de paro. Dibuja su estado en cada tramo.",
  hint: "Pulsa cada tramo del motor para subirlo o bajarlo.",
  action: "Comprobar el motor",
  inicial: { t1: 1, t2: 0, t3: 0, t4: 0, t5: 0, t6: 0 },
  toques: KEYS.map((k, i) => [k, `motor en el tramo ${i + 2}`, 2] as const),
  caption: "Marcha, paro y motor",
  parado: "Sin comprobar",
  estado: (_, ok) => (ok ? "Así recuerda el motor" : "Hay un tramo mal"),
  pie: [260, 286],
  check: checkMemory,
  dibujo: (s, { tested, toca }) => {
    const v = [0, ...KEYS.map((k) => s[k])];
    return (
      <>
        <Crono x={106} y={92} w={50} gap={62} h={32} size={20} filas={[["marcha", M, TPAL.ok], ["paro", PARO, TPAL.warn]]} />
        {KEYS.map((k, i) => <Press key={k} {...toca(k)}><R x={158 + i * 50} y={186} w={46} h={54} f={v[i + 1] ? TPAL.accentSoft : "#ffffff"} s={tested && v[i + 1] !== BIEN[i + 1] ? TPAL.warn : TPAL.steelMid} sw={1.8} rx={4} /></Press>)}
        <Crono x={106} y={232} w={50} h={36} size={20} filas={[["motor", v, TPAL.accent]]} />
        {v.map((_, k) => <T key={k} x={131 + k * 50} y={260} size={16} color={TPAL.muted}>{String(k + 1)}</T>)}
      </>
    );
  },
});
