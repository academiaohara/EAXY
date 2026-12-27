"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { AIRE, Accionamiento, Distribuidora, Embolo, type TipoValvula } from "./fluidos";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 7. Válvulas distribuidoras: símbolo y nombre. */

const TIPOS: readonly TipoValvula[] = ["2/2", "3/2", "4/2", "5/2", "4/3"];
type K = "a" | "b";
export function checkValves({ a, b }: Sel<K>) {
  if (a === 0) return mal("La 2/2 deja entrar el aire, pero no tiene escape: el cilindro de la izquierda no vuelve.");
  if (a > 1) return mal(`La ${TIPOS[a]} tiene dos salidas y el cilindro de la izquierda solo una toma: sobra una vía.`);
  if (b < 2) return mal(`La ${TIPOS[b]} tiene una sola salida. El cilindro de la derecha necesita dos: una para cada cámara.`);
  if (b < 4) return mal(`Con la ${TIPOS[b]} el elevador solo puede estar arriba o abajo. No tiene una posición que lo pare a media altura.`);
  return bien("La 3/2 llena y vacía la única cámara de la izquierda. La 4/3 sube, baja y, en el centro, cierra las cuatro vías: el elevador se queda quieto.");
}
const Vertical = ({ x, y, h, pos, muelle = false }: { x: number; y: number; h: number; pos: number; muelle?: boolean }) => <g transform={`rotate(-90 ${x} ${y})`}><Embolo x={x} y={y} w={h} h={44} pos={pos} muelle={muelle} tras={AIRE} /></g>;

export default crear<K>({
  id: "tec2b-85",
  title: "Válvulas distribuidoras: símbolo y nombre",
  hojas: [
    hoja("Leer el símbolo", "Cuadrados y flechas", "Cada cuadrado es una foto de la válvula en una posición.", [
      ["Una válvula une sus orificios, las **vías**, de varias maneras, las **posiciones**. Cada posición es un **cuadrado**. Las flechas marcan por dónde pasa el aire y las barras, lo que está cerrado."],
      ["El nombre dice primero las **vías** y después las **posiciones**: una **3/2** tiene tres vías y dos posiciones. Las vías se cuentan en **un solo cuadrado**.", "Los tubos se dibujan en la posición de **reposo**, la que adopta sin accionarla."],
    ], [
      ["Dos posiciones de una válvula", <>
        <Distribuidora x={130} y={100} s={110} tipo="3/2" act={1} nums={0} tubos={false} />
        <T x={185} y={76} size={21} bold color={TPAL.accent}>deja pasar</T>
        <T x={295} y={248} size={21} bold color={TPAL.blueprint}>cierra la entrada</T>
      </>],
      ["Nombre de una válvula 3/2", <>
        <Distribuidora x={140} y={90} s={100} tipo="3/2" act={1} nums={20} />
        <Accionamiento x={140} y={140} tipo="pulsador" lado={-1} />
        <Accionamiento x={340} y={140} tipo="muelle" lado={1} />
        <T x={70} y={110} size={19}>pulsador</T>
        <T x={400} y={118} size={19}>muelle</T>
        <T x={240} y={278} size={23} bold color={TPAL.accent}>3 vías / 2 posiciones</T>
      </>],
    ], ["¿Quién fija el reposo?", "El muelle. Al soltar el pulsador, empuja la corredera y deja conectada la casilla que tiene a su lado."]),
    hoja("Nombre de las vías", "Entrada, salida y escape", "Con los números puedes montar cualquier válvula sin conocerla.", [
      ["La vía **1** (P) es la entrada de presión. La **2** y la **4** (A y B) van al cilindro. La **3** y la **5** (R y S) son escapes."],
      ["Una 3/2 es **normalmente cerrada** si en reposo tapa la entrada 1 y une la salida con el escape. Al accionarla, 1 se une con 2 y el cilindro sale."],
    ], [
      ["Vías numeradas de una 5/2", <>
        <Distribuidora x={130} y={90} s={110} tipo="5/2" act={1} nums={22} />
        <T x={64} y={76} size={20} bold color={TPAL.blueprint}>al cilindro</T>
        <T x={296} y={266} size={20} bold color={TPAL.blueprint}>presión y escapes</T>
      </>],
      ["Una 3/2 accionada mueve un cilindro", <>
        <Embolo x={150} y={40} w={150} h={52} pos={0.8} muelle tras={AIRE} />
        <P d="M166,92 V140" w={5} s={TPAL.blueprint} />
        <Distribuidora x={146} y={152} s={68} tipo="3/2" act={0} nums={18} arriba={false} />
        <Accionamiento x={146} y={186} tipo="pulsador" lado={-1} color={TPAL.accent} />
        <Accionamiento x={282} y={186} tipo="muelle" lado={1} />
        <T x={76} y={160} size={20} bold color={TPAL.accent}>pulsado</T>
      </>],
    ]),
    hoja("Qué válvula usar", "De la 2/2 a la 4/3", "Cuenta las tomas del cilindro y tendrás casi toda la respuesta.", [
      ["La **2/2** solo abre o cierra. La **3/2** gobierna cilindros de **simple efecto**: llena y vacía una cámara. La **4/2** y la **5/2** gobiernan los de **doble efecto**. La 5/2 tiene un escape para cada cámara."],
      ["La **4/3** añade una **posición central**. Si cierra las cuatro vías, el cilindro queda **parado a media carrera**.", "Por dentro, una válvula puede ser de **asiento** (una bola o un plato) o de **corredera**, que pierde algo más de presión."],
    ], [
      ["Válvulas y cilindros", <Tabla key="t" x={36} y={50} cols={["válvula", "gobierna"]} widths={[130, 280]} rowH={48} size={21} rows={[["2/2", "abrir o cerrar un tubo"], ["3/2", "simple efecto"], ["4/2 y 5/2", "doble efecto"], ["4/3", "doble, con parada"]]} />],
      ["Posición central cerrada de una 4/3", <>
        <Embolo x={140} y={40} w={180} h={54} pos={0.5} tras={AIRE} del={AIRE} />
        <Distribuidora x={120} y={150} s={78} tipo="4/3" act={1} nums={18} arriba={false} />
        <P d="M156,94 V118 H221.4 V138 M306,94 V118 H252.6 V138" w={4} s={TPAL.blueprint} />
        <T x={240} y={296} size={22} bold color={TPAL.accent}>centro cerrado: parado</T>
      </>],
    ]),
  ],
  eyebrow: "Elige las válvulas",
  reto: "Un tope y un elevador",
  say: "Cuenta las tomas de cada cilindro. Después piensa si alguno debe pararse a medias.",
  pista: "El tope tiene una sola toma. El elevador tiene dos y necesita una tercera posición.",
  lead: "El tope de la izquierda es de simple efecto. El elevador de la derecha es de doble efecto y debe poder pararse a media altura.",
  hint: "Elige la válvula de cada cilindro, sin vías de sobra.",
  action: "Dar aire",
  inicial: { a: 0, b: 0 },
  filas: [["a", "Válvula del tope", "tope", TIPOS], ["b", "Válvula del elevador", "elevador", TIPOS]],
  caption: "Tope y elevador",
  panel: "Movimientos",
  pruebas: ({ a, b }) => [["El tope vuelve", a ? "sí" : "no", a > 0], ["Vías del tope", a > 1 ? "sobran" : a ? "justas" : "faltan", a === 1], ["Sube y baja", b > 1 ? "sí" : "no", b > 1], ["Para a media", b === 4 ? "sí" : "no", b === 4]],
  parado: "Sin aire",
  estado: (_, ok) => (ok ? "Los dos funcionan" : "Hay una válvula mal"),
  placa: ["Válvulas correctas", "Revisa las válvulas"],
  check: checkValves,
  dibujo: ({ a, b }) => {
    const port = (k: number) => 30 * (k ? 1.3 : 1.5);
    return (
      <>
        <Vertical x={36} y={160} h={76} pos={0.3} muelle />
        <Vertical x={150} y={160} h={76} pos={0.5} />
        <P d={`M58,160 V180 M172,160 V170 H${139 + port(b)} V180`} w={4} s={TPAL.blueprint} />
        <P d={b > 1 ? "M194,92 H208 V170 H190 V180" : "M194,92 H208 V120"} w={4} s={TPAL.blueprint} />
        <Distribuidora x={58 - port(a)} y={190} s={30} tipo={TIPOS[a]} act={1} nums={0} />
        <Distribuidora x={139} y={190} s={30} tipo={TIPOS[b]} act={1} nums={0} />
        <T x={58} y={256} size={20} bold color={TPAL.accent}>{TIPOS[a]}</T>
        <T x={184} y={256} size={20} bold color={TPAL.accent}>{TIPOS[b]}</T>
      </>
    );
  },
});
