"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Contacto, Bobina, Crono } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 5. Elementos del control cableado. */

type K = "ma" | "pa" | "rel" | "kt";
export function checkFan({ ma, pa, rel, kt }: Sel<K>) {
  if (ma) return mal("Con la marcha normalmente cerrada, el extractor arranca solo al dar tensión, sin que nadie pulse.");
  if (!pa) return mal("El paro debe ir normalmente cerrado: deja pasar corriente hasta que se pulsa. Además, si se corta su cable, la máquina se detiene.");
  if (!rel) return mal("Los contactos de un relé auxiliar aguantan poca corriente. Un motor de 5 kW los quemaría: hace falta un contactor.");
  if (!kt) return mal("A la conexión cuenta al dar la orden: el extractor arrancaría 3 minutos tarde y se pararía de golpe.");
  return bien("Marcha abierta, paro cerrado, contactor para la potencia y un temporizador que cuenta al quitar la orden.");
}

export default crear<K>({
  id: "tec2b-138",
  title: "Elementos del control cableado",
  hojas: [
    hoja("Dar órdenes", "Interruptores y pulsadores", "Uno se queda donde lo dejas. El otro vuelve solo.", [
      ["Un **interruptor** conserva su posición. Un **pulsador** solo actúa **mientras se pulsa**: un muelle lo devuelve a su sitio."],
      ["En reposo, un contacto **normalmente abierto (NA)** no deja pasar corriente y uno **cerrado (NC)**, sí. La **marcha** usa un NA, con bornes 13-14. El **paro**, un NC, con bornes 11-12."],
    ], [
      ["Al soltar, el pulsador vuelve", <Crono key="c" x={150} y={90} w={44} gap={76} h={36} size={21} filas={[["mano", [0, 1, 0, 0, 1, 0], TPAL.steelDark], ["interruptor", [0, 1, 1, 1, 0, 0], TPAL.blueprint], ["pulsador", [0, 1, 0, 0, 1, 0], TPAL.accent]]} />],
      ["Contacto abierto y contacto cerrado", <>
        <g transform="translate(140 130) scale(2.2)"><Contacto x={0} y={0} color={TPAL.ok} /></g><g transform="translate(340 130) scale(2.2)"><Contacto x={0} y={0} nc color={TPAL.warn} /></g>
        <T x={172} y={88} size={20} color={TPAL.muted}>13</T><T x={172} y={184} size={20} color={TPAL.muted}>14</T><T x={390} y={88} size={20} color={TPAL.muted}>11</T><T x={372} y={184} size={20} color={TPAL.muted}>12</T>
        <T x={140} y={232} size={24} bold color={TPAL.ok}>NA; marcha</T><T x={340} y={232} size={24} bold color={TPAL.warn}>NC; paro</T>
      </>],
    ]),
    hoja("Mandar mucha potencia", "El contactor", "Una corriente pequeña mueve una grande.", [
      ["Al alimentar su **bobina**, de bornes **A1-A2**, un electroimán atrae una pieza que cierra **todos sus contactos a la vez**. Al quitar la tensión, un muelle los abre."],
      ["Tiene tres contactos **principales**, para el motor, y otros **auxiliares**, para la maniobra. El **contactor** se nombra **KM**. El relé de maniobra, solo con auxiliares, **KA**."],
    ], [
      ["Contactor con bobina y contactos", <>
        <Bobina x={90} y={150} text="KM₁" w={70} /><P d="M125,150 H420" s={TPAL.steelDark} dash="8 6" w={2.4} />
        {[190, 240, 290].map((x) => <Contacto key={x} x={x} y={150} color={TPAL.warn} />)}<Contacto x={380} y={150} color={TPAL.blueprint} />
        <T x={240} y={216} size={22} bold color={TPAL.warn}>principales</T><T x={392} y={216} size={22} bold color={TPAL.blueprint}>auxiliar</T><T x={104} y={112} size={19} color={TPAL.muted}>A1</T><T x={104} y={198} size={19} color={TPAL.muted}>A2</T>
      </>],
      ["Cómo se nombra cada aparato", <Tabla key="t" x={60} y={46} cols={["letras", "aparato"]} widths={[100, 260]} rowH={46} size={23} rows={[["SB", "pulsador"], ["KM", "contactor de potencia"], ["KA", "relé auxiliar"], ["KT", "temporizador"]]} />],
    ]),
    hoja("Esperar", "Temporizadores", "¿Cuenta al encender o al apagar?", [
      ["**A la conexión**: al recibir la orden **espera** y después cambia sus contactos. Con 8 s y una orden de 20 s, la salida dura **12 s**."],
      ["**A la desconexión**: cambia **al instante**, y cuando se quita la orden **aguanta** el tiempo fijado. Con 5 s y una orden de 12 s, la salida dura **17 s**. Así va la luz de una escalera."],
    ], [
      ["Temporizador a la conexión", <><Crono x={100} y={110} w={28} gap={90} h={40} size={22} filas={[["orden", [0, 1, 1, 1, 1, 1, 0, 0, 0, 0], TPAL.blueprint], ["salida", [0, 0, 0, 1, 1, 1, 0, 0, 0, 0], TPAL.accent]]} /><Cota x1={128} y1={234} x2={184} y2={234} text="8 s" tx={156} ty={262} size={21} /></>],
      ["Temporizador a la desconexión", <><Crono x={100} y={110} w={28} gap={90} h={40} size={22} filas={[["orden", [0, 1, 1, 1, 1, 0, 0, 0, 0, 0], TPAL.blueprint], ["salida", [0, 1, 1, 1, 1, 1, 1, 0, 0, 0], TPAL.accent]]} /><Cota x1={240} y1={234} x2={296} y2={234} text="5 s" tx={268} ty={262} size={21} /></>],
    ]),
  ],
  eyebrow: "Elige los aparatos",
  reto: "El extractor de un garaje",
  say: "Repasa uno por uno: qué pasa en reposo y qué pasa al soltar.",
  pista: "¿Cuándo debe empezar a contar el temporizador: al dar la orden o al quitarla?",
  lead: "Un extractor de 5 kW arranca con un pulsador y se para con otro. Al quitar la orden debe seguir 3 minutos para limpiar el aire.",
  hint: "Elige los contactos de los pulsadores, el aparato que mueve el motor y el temporizador.",
  action: "Dar tensión",
  inicial: { ma: 1, pa: 0, rel: 0, kt: 0 },
  filas: [["ma", "Pulsador de marcha", "marcha", ["NA", "NC"]], ["pa", "Pulsador de paro", "paro", ["NA", "NC"]], ["rel", "Mueve el motor", "aparato", ["Relé KA", "Contactor KM"]], ["kt", "Temporizador", "temporizador", ["A la conexión", "A la desconex."]]],
  caption: "Pulsadores, aparato y motor",
  panel: "Al probar",
  pruebas: ({ ma, rel }) => [["Arranque", ma ? "solo" : "al pulsar", ma === 0], ["Potencia", rel ? "aguanta" : "se quema", rel === 1]],
  parado: "Sin tensión",
  estado: (_, ok) => (ok ? "Extrae y luego espera" : "Algo no va bien"),
  check: checkFan,
  dibujo: ({ ma, pa, rel, kt }) => (
    <>
      <P d="M40,50 H204" s={TPAL.steelDark} w={3} />
      <Contacto x={70} y={75} nc={ma === 1} color={TPAL.ok} /><T x={112} y={82} size={17} bold color={TPAL.ok}>marcha</T>
      <Contacto x={172} y={75} nc={pa === 1} color={TPAL.warn} /><T x={212} y={82} size={17} bold color={TPAL.warn}>paro</T>
      <Bobina x={70} y={150} text={rel ? "KM" : "KA"} w={60} /><Bobina x={172} y={150} text="KT" w={60} color={TPAL.blueprint} fill={TPAL.blueprintSoft} />
      <P d={kt ? "M142,166 H202 V178 H142 Z" : "M142,166 H202 V178 H142 Z M142,166 L202,178 M202,166 L142,178"} f={kt ? TPAL.blueprint : "#ffffff"} s={TPAL.blueprint} w={2.6} />
      <circle cx={122} cy={236} r={34} fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={3} />
      <P d="M122,236 Q134,214 122,206 Q110,214 122,236 Q144,248 150,238 Q144,226 122,236 Q100,248 94,238 Q100,226 122,236" f={TPAL.steelMid} s={TPAL.steelStroke} w={2.2} />
    </>
  ),
});
