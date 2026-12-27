"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { AIRE, Accionamiento, Distribuidora, Embolo } from "./fluidos";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 10. Mando de cilindros y ejemplos prácticos. */

type K = "mando" | "memoria" | "vel";
/** Segundos de avance y de retroceso según dónde se regula el aire. */
export const times = (vel: number) => [[0.8, 0.6], [3, 2.6], [3, 0.6]][vel] as [number, number];
export function checkGate({ mando, memoria, vel }: Sel<K>) {
  if (!mando) return mal("Un cilindro de 160 mm pide una válvula grande. A mano cuesta moverla y habría que llevar un tubo grueso hasta el puesto.");
  if (!memoria) return mal("La válvula con muelle vuelve en cuanto se suelta el pulsador: la compuerta se queda a medio camino.");
  if (vel === 0) return mal("Sin regular, la compuerta avanza en 0,8 s y golpea. Debe tardar 3 s.");
  if (vel === 1) return mal("Con las dos estranguladoras, el retroceso tarda 2,6 s y no debe pasar de 1 s.");
  return bien("Un toque en la válvula pequeña pilota la grande, que recuerda la orden. El avance va frenado en 3 s y la vuelta, libre, en 0,6 s.");
}

export default crear<K>({
  id: "tec2b-88",
  title: "Mando de cilindros y ejemplos prácticos",
  hojas: [
    hoja("Mando directo", "Mientras aprietas o hasta nueva orden", "Un timbre y un interruptor de luz: esa es la diferencia.", [
      ["Una válvula **monoestable** tiene muelle. El cilindro sale mientras la accionas y vuelve en cuanto la sueltas."],
      ["Una **biestable** tiene un mando a cada lado y ningún muelle. Se queda donde la dejó la última orden: tiene **memoria**. Le basta un toque."],
    ], [
      ["Válvula monoestable", <>
        <Distribuidora x={140} y={110} s={96} tipo="5/2" act={1} nums={0} />
        <Accionamiento x={140} y={158} tipo="pulsador" lado={-1} color={TPAL.accent} />
        <Accionamiento x={332} y={158} tipo="muelle" lado={1} color={TPAL.accent} />
        <T x={390} y={130} size={21} bold color={TPAL.accent}>muelle</T>
        <T x={236} y={266} size={22} bold>sueltas y vuelve</T>
      </>],
      ["Válvula biestable", <>
        <Distribuidora x={140} y={110} s={96} tipo="5/2" act={0} nums={0} />
        <Accionamiento x={140} y={158} tipo="neumático" lado={-1} color={TPAL.accent} />
        <Accionamiento x={332} y={158} tipo="neumático" lado={1} color={TPAL.accent} />
        <T x={72} y={130} size={21} bold color={TPAL.accent}>sal</T>
        <T x={394} y={130} size={21} bold color={TPAL.accent}>vuelve</T>
        <T x={236} y={266} size={22} bold>recuerda la orden</T>
      </>],
    ]),
    hoja("Mando indirecto", "Una válvula manda a otra", "Con un dedo no se mueve una válvula grande. Con aire, sí.", [
      ["Una válvula grande cuesta de mover. En el **mando indirecto**, una 3/2 pequeña envía una señal de aire que **pilota** la grande, la que alimenta el cilindro."],
      ["La parte de **información** usa tubos finos y poca presión. La de **trabajo**, tubos gruesos y toda la presión. Así se ahorra aire y el puesto de mando puede estar **lejos** del cilindro."],
    ], [
      ["Una 3/2 pilota una 5/2", <>
        <Embolo x={256} y={36} w={150} h={56} pos={0.3} tras={AIRE} />
        <P d="M272,92 V116 H278.4 V128 M390,92 V116 H304 V128" w={4} s={TPAL.blueprint} />
        <Distribuidora x={260} y={140} s={62} tipo="5/2" act={0} nums={0} />
        <Accionamiento x={260} y={171} tipo="neumático" lado={-1} />
        <Accionamiento x={384} y={171} tipo="neumático" lado={1} />
        <Distribuidora x={60} y={210} s={44} tipo="3/2" act={0} nums={0} />
        <Accionamiento x={60} y={232} tipo="pulsador" lado={-1} color={TPAL.accent} />
        <P d="M73,198 V171 H236" s={TPAL.accent} dash="7 5" />
        <T x={150} y={156} size={21} bold color={TPAL.accent}>pilotaje</T>
        <T x={330} y={250} size={21} bold color={TPAL.blueprint}>trabajo</T>
      </>],
      ["Información y trabajo", <Tabla key="t" x={30} y={64} cols={["parte", "presión", "tubos"]} widths={[160, 130, 130]} rowH={56} size={22} rows={[["información", "baja", "finos"], ["trabajo", "toda", "gruesos"]]} />],
    ]),
    hoja("Velocidad", "Frenar o acelerar", "Sin tocar nada, la vuelta ya es más rápida que la ida.", [
      ["A igual caudal, el **avance** es más lento y con más fuerza: llena la cámara completa. El **retroceso** es más rápido y con menos fuerza: el vástago ocupa parte de la cámara."],
      ["Para ir **más rápido**, se pone un **escape rápido** pegado al cilindro. Para ir **más lento**, una estranguladora **unidireccional** que frena el aire de escape de ese movimiento.", "Así trabajan las taladradoras, las fresadoras y las prensas de bloques: avance lento de trabajo y vuelta rápida."],
    ], [
      ["Avance lento y retroceso rápido", <>
        <Embolo x={50} y={56} w={170} h={66} pos={0.6} tras={AIRE} />
        <Embolo x={50} y={186} w={170} h={66} pos={0.6} del={AIRE} />
        <Flecha x1={350} y1={66} x2={390} y2={66} color={TPAL.blueprint} width={5} head={10} />
        <Flecha x1={430} y1={196} x2={350} y2={196} color={TPAL.accent} width={5} head={10} />
        <T x={390} y={48} size={21} bold color={TPAL.blueprint}>avance</T>
        <T x={390} y={178} size={21} bold color={TPAL.accent}>retroceso</T>
      </>],
      ["Tiempos con la regulación", <Barras key="b" x={160} y={76} w={210} max={3} h={36} gap={74} size={20} rows={[["avance", 3, "3 s", TPAL.blueprint], ["retroceso", 0.6, "0,6 s", TPAL.accent]]} />],
    ]),
  ],
  eyebrow: "Monta el mando",
  reto: "La compuerta de un silo",
  say: "Tres decisiones: quién mueve la válvula grande, si recuerda la orden y qué movimiento se frena.",
  pista: "Con un toque debe completar la carrera: hace falta memoria. Solo hay que frenar la ida.",
  lead: "Un cilindro de 160 mm abre la compuerta. El puesto está a 20 m. Con un solo toque debe abrir en unos 3 s y, con otro, volver en menos de 1 s.",
  hint: "Elige el mando, la recuperación de la válvula de trabajo y qué movimiento se estrangula.",
  action: "Dar un toque",
  inicial: { mando: 0, memoria: 0, vel: 0 },
  filas: [["mando", "Mando de la válvula grande", "mando", ["A mano", "Pilotada"]], ["memoria", "La otra posición", "recuperación", ["Con muelle", "Otro pilotaje"]], ["vel", "Movimiento estrangulado", "estrangular", ["Ninguno", "Los dos", "El avance"]]],
  caption: "Compuerta a 20 metros",
  panel: "Compuerta",
  pruebas: ({ mando, memoria, vel }) => [["Mando a 20 m", mando ? "fácil" : "muy duro", !!mando], ["Tras un toque", memoria ? "completa" : "se vuelve", !!memoria], ["Abre en 3 s", `${n(times(vel)[0])} s`, vel > 0], ["Vuelve en < 1 s", `${n(times(vel)[1])} s`, vel !== 1]],
  parado: "Compuerta cerrada",
  estado: (_, ok) => (ok ? "Abre y cierra bien" : "El mando no cumple"),
  check: checkGate,
  dibujo: ({ mando, memoria, vel }) => (
    <>
      <Embolo x={40} y={44} w={130} h={56} pos={0.4} tras={AIRE} />
      <P d="M54,100 V160 H62.6 V174 M156,100 V152 H87.4 V174" w={4} s={TPAL.blueprint} />
      <Distribuidora x={44} y={186} s={62} tipo="5/2" act={0} nums={0} />
      <Accionamiento x={44} y={217} tipo={mando ? "neumático" : "palanca"} lado={-1} color={TPAL.accent} />
      <Accionamiento x={168} y={217} tipo={memoria ? "neumático" : "muelle"} lado={1} color={TPAL.accent} />
      {vel > 0 && <P d="M140,114 Q152,124 140,134 M172,114 Q160,124 172,134" s={TPAL.accent} w={3} />}
      {vel === 1 && <P d="M38,124 Q50,134 38,144 M70,124 Q58,134 70,144" s={TPAL.accent} w={3} />}
    </>
  ),
});
