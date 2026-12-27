"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Bobina, Contacto } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 11. Conexión de entradas y salidas. */

type K = "m" | "n" | "a" | "v" | "r";
const BORNE = ["24 V", "entrada", "0 V"] as const;
/** Sitio de cada borne en el dibujo, para que los hilos no caigan rectos. */
const SITIO = [1, 2, 0] as const;
export function checkWiring({ m, n, a, v, r }: Sel<K>) {
  if (m !== 0) return mal("El hilo marrón alimenta el detector: tiene que ir a los 24 V. Así está apagado.");
  if (a !== 2) return mal("El hilo azul es el retorno de la alimentación: sin los 0 V, el circuito no se cierra y el detector no funciona.");
  if (n !== 1) return mal(n === 0 ? "El hilo negro lleva la señal. Unido a los 24 V, el autómata no se entera de nada." : "El hilo negro lleva la señal. Unido a 0 V, al detectar algo se provoca un cortocircuito.");
  if (r !== 1) return mal("La resistencia trabaja a 230 V y la salida solo da 24 V: necesita un relé que cierre el otro circuito.");
  if (v !== 0) return mal("La electroválvula funciona a 24 V y consume menos de lo que da la salida. El relé sobra y añade retraso.");
  return bien("Marrón a 24 V, azul a 0 V y negro a la entrada. La electroválvula va directa y la resistencia, con relé.");
}

export default crear<K>({
  id: "tec2b-152",
  title: "Conexión de entradas y salidas",
  hojas: [
    hoja("Entradas simples", "Un contacto y nada más", "Cierra el circuito o no lo cierra.", [
      ["Un **pulsador** o un **final de carrera** solo deja pasar la corriente. Se conecta entre los **24 V** y una entrada."],
      ["Con el contacto **cerrado**, llegan 24 V a la entrada: el autómata lee un **1**. Con el contacto **abierto**, lee un **0**."],
    ], [
      ["Contacto abierto: 0", <><P d="M60,160 H160 M210,160 H300" w={3.4} /><g transform="translate(185 160) rotate(-90)"><Contacto x={0} y={0} /></g><T x={66} y={140} size={24} bold color={TPAL.warn}>24 V</T><Caja x={370} y={160} w={136} h={70} text="entrada: 0" size={24} color={TPAL.ink} fill="#ffffff" /></>],
      ["Contacto cerrado: 1", <><P d="M60,160 H300" s={TPAL.warn} w={4} /><circle cx={170} cy={160} r={6} fill={TPAL.warn} /><circle cx={204} cy={160} r={6} fill={TPAL.warn} /><T x={66} y={140} size={24} bold color={TPAL.warn}>24 V</T><Caja x={370} y={160} w={136} h={70} text="entrada: 1" size={24} color={TPAL.ok} fill={TPAL.okSoft} /></>],
    ]),
    hoja("Detectores", "Los que necesitan comer", "Tres hilos, cada uno con su color.", [
      ["Los detectores **inductivos**, **capacitivos** y **ópticos** llevan electrónica dentro. Necesitan **alimentación** además de dar la señal."],
      ["En los de tres hilos más comunes, el **marrón** va a 24 V, el **azul** a 0 V y el **negro** lleva la **señal** a la entrada. Aun así, hay que mirar el catálogo."],
    ], [
      ["Un detector con tres hilos", <><Caja x={120} y={160} w={130} h={150} text="detector" size={24} />{[["#92400e", 104], ["#111827", 160], ["#2563eb", 216]].map(([c, y]) => <P key={c} d={`M186,${y} H400`} s={String(c)} w={5} />)}</>],
      ["Dónde va cada hilo", <><Caja x={120} y={160} w={130} h={150} text="detector" size={24} />{([["#92400e", 104, "24 V"], ["#111827", 160, "entrada"], ["#2563eb", 216, "0 V"]] as const).map(([c, y, t]) => <g key={c}><P d={`M186,${y} H330`} s={c} w={5} /><Caja x={386} y={y} w={104} h={42} text={t} size={22} color={TPAL.ink} fill="#ffffff" /></g>)}</>],
    ]),
    hoja("Salidas", "Directa o con relé", "La salida es débil: no sirve para todo.", [
      ["Una salida suele dar **24 V y medio amperio**. Basta para una **electroválvula** pequeña o un piloto, que se conectan **directamente**."],
      ["Si la carga pide otra tensión o más corriente, la salida alimenta la bobina de un **relé**. Su contacto cierra el **circuito grande**, separado del autómata."],
    ], [
      ["Conexión directa", <><Caja x={110} y={150} w={130} h={64} text="salida 24 V" size={22} color={TPAL.accent} fill={TPAL.accentSoft} /><P d="M176,150 H290" w={3.4} /><Caja x={360} y={150} w={136} h={64} text="electroválvula" size={21} /><T x={360} y={212} size={21}>24 V; 0,2 A</T></>],
      ["Conexión con relé", <><Caja x={80} y={110} w={116} h={56} text="salida 24 V" size={20} color={TPAL.accent} fill={TPAL.accentSoft} /><P d="M139,110 H200 V122 M200,178 V210 H80" w={3} /><T x={62} y={217} size={20} bold>0 V</T><Bobina x={200} y={150} text="K" /><P d="M232,150 H296" w={2} dash="6 5" /><P d="M310,60 V125 M310,175 V200 H354" w={3.4} /><Contacto x={310} y={150} /><T x={310} y={48} size={21} bold color={TPAL.warn}>230 V</T><Caja x={410} y={200} w={110} h={56} text="motor" size={23} /></>],
    ]),
  ],
  eyebrow: "Conecta el autómata",
  reto: "Una máquina de sellar bolsas",
  say: "Empieza por alimentar el detector. Las salidas, después.",
  pista: "El relé hace falta cuando la salida se queda corta, no siempre.",
  lead: "Un detector de tres hilos ve la bolsa. Una electroválvula de 24 V y 0,2 A baja la mordaza, y una resistencia de 230 V la sella. Cada salida da 24 V y 0,5 A.",
  hint: "Pulsa cada hilo para cambiarlo de borne y elige cómo va cada salida.",
  action: "Sellar una bolsa",
  inicial: { m: 1, n: 0, a: 1, v: 1, r: 0 },
  filas: [["v", "Electroválvula; 24 V", "electroválvula", ["directa", "con relé"]], ["r", "Resistencia; 230 V", "resistencia", ["directa", "con relé"]]],
  toques: [["m", "hilo marrón", 3], ["n", "hilo negro", 3], ["a", "hilo azul", 3]],
  caption: "Detector y bornes",
  panel: "Prueba",
  pruebas: ({ m, n, a, v, r }) => [["Detector", m === 0 && a === 2 && n === 1 ? "se lee" : "no se lee", m === 0 && a === 2 && n === 1], ["Mordaza", v ? "baja tarde" : "baja", !v], ["Calor", r ? "sella" : "no calienta", r === 1]],
  parado: "Sin tensión",
  estado: (_, ok) => (ok ? "Bolsa sellada" : "La bolsa sale abierta"),
  placa: ["Bien conectado", "Revisa"],
  check: checkWiring,
  dibujo: (s, { toca }) => (
    <>
      {BORNE.map((t, b) => [t, SITIO[b]] as const).map(([t, k]) => <g key={t}><R x={16 + k * 74} y={36} w={68} h={34} f="#ffffff" s={TPAL.steelDark} rx={4} /><T x={50 + k * 74} y={60} size={18} bold>{t}</T><circle cx={50 + k * 74} cy={82} r={6} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={2.4} /></g>)}
      {([["m", "#92400e", "marrón"], ["n", "#111827", "negro"], ["a", "#2563eb", "azul"]] as const).map(([k, c, t], i) => (
        <g key={k}><P d={`M${50 + i * 74},194 V${164} L${50 + SITIO[s[k]] * 74 + (i - 1) * 3},${106} V88`} s={c} w={4.4} /><Press {...toca(k)}><R x={18 + i * 74} y={176} w={64} h={32} s={c} sw={2.2} rx={6} /><T x={50 + i * 74} y={198} size={18} bold color={c}>{t}</T></Press></g>
      ))}
      <Caja x={124} y={236} w={212} h={44} text="detector" size={21} />
    </>
  ),
});
