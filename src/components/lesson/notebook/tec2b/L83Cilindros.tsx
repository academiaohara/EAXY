"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { AIRE, Distribuidora, Embolo } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 5. Simbología y cilindros neumáticos. */

type K = "muelle" | "toma" | "rod" | "freno";
export function checkDoor({ muelle, toma, rod, freno }: Sel<K>) {
  if (muelle && toma) return mal("Tiene muelle y dos tomas de aire. Con 600 mm de carrera, el muelle estorba al avanzar y casi no ayuda al volver.");
  if (muelle) return mal("Con el muelle, la puerta solo vuelve con la fuerza del muelle: no puede abrir una puerta pesada.");
  if (!toma) return mal("Sin muelle y sin aire por delante, el vástago sale y se queda fuera: nada lo hace volver.");
  if (!rod) return mal("El vástago fino, con 600 mm de largo y empujando, se dobla: es el pandeo.");
  if (!freno) return mal("El émbolo llega rápido al final y golpea la tapa en cada carrera. Falta la amortiguación.");
  return bien("Un doble efecto empuja con aire en los dos sentidos. El vástago grueso no se dobla y la amortiguación evita el golpe final.");
}

export default crear<K>({
  id: "tec2b-83",
  title: "Simbología y cilindros neumáticos",
  hojas: [
    hoja("Símbolos", "Un idioma común", "El símbolo dice qué hace la pieza. No dice qué aspecto tiene.", [
      ["Los circuitos se dibujan con los **símbolos normalizados** de la ISO 1219, que en España recoge la norma UNE 101 149. Un símbolo explica el **funcionamiento**, no la forma real."],
      ["Los **cilindros** se dibujan como un rectángulo con émbolo y vástago. Las **válvulas**, con cuadrados y flechas. El **antirretorno**, con una bola en su asiento. Los aparatos de medida son círculos."],
    ], [
      ["Un cilindro y su símbolo", <>
        <R x={30} y={90} w={160} h={70} f={TPAL.steelMid} rx={8} sw={3} />
        <R x={22} y={82} w={22} h={86} f={TPAL.steelDark} />
        <R x={176} y={82} w={22} h={86} f={TPAL.steelDark} />
        <R x={198} y={116} w={50} h={18} f={TPAL.steelLight} />
        <T x={120} y={200} size={21}>la pieza</T>
        <Flecha x1={258} y1={126} x2={300} y2={126} color={TPAL.accent} width={4} head={9} />
        <Embolo x={316} y={98} w={100} h={56} pos={0.3} />
        <T x={380} y={200} size={21} bold color={TPAL.accent}>el símbolo</T>
      </>],
      ["Cuatro símbolos básicos", <>
        <Embolo x={40} y={60} w={100} h={46} pos={0.3} />
        <T x={110} y={142} size={20} bold>cilindro</T>
        <Distribuidora x={290} y={66} s={46} tipo="3/2" act={1} nums={0} />
        <T x={340} y={148} size={20} bold>válvula</T>
        <P d="M50,230 H98 M122,230 H170 M98,216 L112,230 L98,244" w={3} />
        <circle cx={117} cy={230} r={10} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <T x={110} y={284} size={20} bold>antirretorno</T>
        <circle cx={340} cy={226} r={26} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <Flecha x1={326} y1={240} x2={356} y2={210} width={3} head={8} />
        <T x={340} y={284} size={20} bold>manómetro</T>
      </>],
    ]),
    hoja("Dos familias", "Simple y doble efecto", "La pregunta es quién hace el retroceso.", [
      ["El de **simple efecto** tiene **una toma** de aire. El aire hace el avance y un **muelle** lo devuelve. Solo trabaja en un sentido, con carreras cortas, y gasta más o menos la mitad de aire. Sirve para sujetar, expulsar o apretar."],
      ["El de **doble efecto** tiene **dos tomas**, una a cada lado del émbolo. Hace fuerza en el **avance y en el retroceso**, y admite carreras largas."],
    ], [
      ["Cilindro de simple efecto", <>
        <Embolo x={90} y={110} w={210} h={80} pos={0.35} muelle tras={AIRE} rod={14} />
        <P d="M106,190 V240" w={6} s={TPAL.blueprint} />
        <T x={122} y={240} size={21} bold color={TPAL.blueprint} anchor="start">aire</T>
        <T x={240} y={92} size={21} bold color={TPAL.steelStroke}>muelle</T>
      </>],
      ["Cilindro de doble efecto", <>
        <Embolo x={90} y={110} w={210} h={80} pos={0.5} tras={AIRE} del={TPAL.waterSoft} rod={14} />
        <P d="M106,190 V240 M284,190 V240" w={6} s={TPAL.blueprint} />
        <T x={106} y={266} size={21} bold color={TPAL.blueprint}>avance</T>
        <T x={284} y={266} size={21} bold color={TPAL.blueprint}>retroceso</T>
      </>],
    ]),
    hoja("Por dentro", "Un vástago que no se doble", "Una regla de plástico, apretada por las puntas, se arquea. Al vástago le pasa lo mismo.", [
      ["El **émbolo** convierte la presión en fuerza y lleva juntas. Lo rodea la **camisa**, cerrada por dos tapas. El **anillo rascador** limpia el vástago al entrar. La **cámara anular** es la del lado del vástago."],
      ["El vástago sufre tracción, compresión y **pandeo**: al empujar, una pieza larga y fina se arquea. Por eso se pone **más grueso** cuanto mayor es la carrera.", "Si el émbolo llega rápido, una **amortiguación** interna lo frena al final."],
    ], [
      ["Partes de un cilindro", <>
        <Embolo x={80} y={110} w={260} h={90} pos={0.45} tras={AIRE} rod={18} />
        <P d="M196,96 V72 M120,204 V236 M300,190 V236 M400,140 V96" s={TPAL.muted} w={1.8} />
        <T x={196} y={62} size={20} bold>émbolo</T>
        <T x={120} y={258} size={20} bold color={TPAL.blueprint}>cámara trasera</T>
        <T x={306} y={258} size={20} bold color={TPAL.blueprint}>cámara anular</T>
        <T x={400} y={86} size={20} bold>vástago</T>
      </>],
      ["Pandeo de un vástago fino", <>
        <R x={30} y={70} w={110} h={54} sw={3} />
        <P d="M140,97 Q260,40 380,97" w={7} s={TPAL.warn} />
        <Flecha x1={450} y1={97} x2={392} y2={97} color={TPAL.accent} width={4} head={9} />
        <T x={260} y={118} size={21} bold color={TPAL.warn}>fino: se arquea</T>
        <R x={30} y={190} w={110} h={54} sw={3} />
        <R x={140} y={208} w={240} h={18} f={TPAL.steelMid} />
        <Flecha x1={450} y1={217} x2={392} y2={217} color={TPAL.accent} width={4} head={9} />
        <T x={260} y={256} size={21} bold color={TPAL.ok}>grueso: aguanta recto</T>
      </>],
    ]),
  ],
  eyebrow: "Prepara el cilindro",
  reto: "La puerta de un horno",
  say: "Imagina la puerta cerrándose y abriéndose. ¿Qué hace fuerza en cada movimiento?",
  pista: "La puerta pesa en los dos sentidos: hace falta aire por los dos lados y ningún muelle.",
  lead: "El cilindro cierra y abre una puerta pesada, con 600 mm de carrera. Llega rápido al final y no debe golpear.",
  hint: "Pulsa el interior para poner o quitar el muelle. Pulsa también la toma delantera, el vástago y el freno del final.",
  action: "Mover la puerta",
  inicial: { muelle: 1, toma: 0, rod: 0, freno: 0 },
  toques: [["muelle", "interior: poner o quitar el muelle", 2], ["toma", "toma delantera: abrir o tapar", 2], ["rod", "vástago: cambiar el grosor", 2], ["freno", "freno del final: poner o quitar", 2]],
  caption: "Cilindro de 600 milímetros de carrera",
  panel: "La puerta",
  pruebas: ({ muelle, toma, rod, freno }) => [["Cierra con fuerza", muelle ? "a medias" : "sí", !muelle], ["Abre con fuerza", toma && !muelle ? "sí" : "no", !!toma && !muelle], ["Vástago", rod ? "recto" : "se dobla", !!rod], ["Al llegar", freno ? "suave" : "golpea", !!freno]],
  parado: "La puerta está quieta",
  estado: (_, ok) => (ok ? "Cierra y abre bien" : "La puerta falla"),
  placa: ["Doble efecto listo", "Revisa el cilindro"],
  check: checkDoor,
  dibujo: ({ muelle, toma, rod, freno }, { toca }) => (
    <>
      <Embolo x={20} y={100} w={150} h={70} pos={0.25} muelle={!!muelle} tras={AIRE} rod={rod ? 18 : 6} />
      <P d="M34,170 V212" w={6} s={TPAL.blueprint} />
      <T x={34} y={232} size={16} bold color={TPAL.blueprint}>aire</T>
      <Press {...toca("muelle")}><R x={76} y={104} w={64} h={62} f="transparent" s="none" /></Press>
      <Press {...toca("rod")}><R x={172} y={114} w={60} h={42} f="transparent" s="none" /></Press>
      <Press {...toca("freno")}>
        <R x={144} y={62} w={34} h={106} f="transparent" s="none" />
        {freno ? <R x={156} y={102} w={13} h={66} f={TPAL.accent} s={TPAL.accent} /> : <R x={150} y={66} w={24} h={24} f={TPAL.accentSoft} s={TPAL.accent} rx={5} />}
        {!freno && <T x={162} y={85} size={20} bold color={TPAL.accent}>+</T>}
      </Press>
      <Press {...toca("toma")}>
        <R x={130} y={172} w={44} h={66} f="transparent" s="none" />
        <P d="M150,171 V212" w={6} s={toma ? TPAL.blueprint : TPAL.steelDark} />
        {!toma && <P d="M138,212 H162" w={6} s={TPAL.warn} />}
        <T x={150} y={232} size={16} bold color={toma ? TPAL.blueprint : TPAL.warn}>{toma ? "aire" : "tapón"}</T>
      </Press>
    </>
  ),
});
