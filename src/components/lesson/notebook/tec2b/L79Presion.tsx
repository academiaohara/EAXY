"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { AIRE, Manometro } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 08 Automatización neumática · 1. Presión relativa y absoluta. */

/** Diámetros de ventosa, en mm, y vacíos relativos a la presión local. */
const DIAM = [80, 120, 150] as const;
const VACIO = [0.4, 0.6, 0.8, 1] as const;
export const suction = (mm: number, vacuum: number, patm = 0.9) => patm * 1e5 * vacuum * Math.PI * (mm / 2000) ** 2;

type S = Sel<"d" | "v">;
export function checkCup({ d, v }: S) {
  if (DIAM[d] > 130) return mal("La ventosa de 150 mm sobresale de la placa, que mide 130 mm: entra aire por el borde y no hay vacío.");
  if (VACIO[v] === 1) return mal("Un vacío del 100 % no se alcanza en una fábrica: el límite práctico es el 80 % de la presión atmosférica.");
  const f = suction(DIAM[d], VACIO[v]);
  if (f < 784) return mal(`A 1 000 m la atmósfera solo aprieta 0,9 bar: esta ventosa sujeta ${n(f, 0)} N. Hacen falta 784 N, el doble del peso.`);
  return bien(`La diferencia de presión es 0,8 · 0,9 = 0,72 bar. Sobre 113 cm² da ${n(f, 0)} N: el doble del peso, que es 392 N.`);
}

const Esferas = ({ sep = 0 }: { sep?: number }) => (
  <>
    <P d={`M${238 - sep},80 A70,70 0 0 0 ${238 - sep},220 Z`} f={TPAL.copperLight} s={TPAL.copperDark} w={3} />
    <P d={`M${242 + sep},80 A70,70 0 0 1 ${242 + sep},220 Z`} f={TPAL.copperLight} s={TPAL.copperDark} w={3} />
  </>
);
const Tubo = ({ x, bar, name }: { x: number; bar: number; name: string }) => (
  <>
    <R x={x} y={250 - bar * 50} w={64} h={bar * 50} f={AIRE} s={TPAL.blueprint} />
    <T x={x + 32} y={bar * 50 > 40 ? 250 - bar * 25 + 7 : 250 - bar * 50 - 10} size={20} bold color={TPAL.blueprintDark}>{`${n(bar)} bar`}</T>
    <T x={x + 32} y={276} size={19}>{name}</T>
  </>
);
const Ventosa = ({ x, y, w, color = TPAL.accent }: { x: number; y: number; w: number; color?: string }) => (
  <>
    <P d={`M${x},${y - 78} V${y - 42}`} s={TPAL.steelStroke} w={10} />
    <P d={`M${x - 14},${y - 42} H${x + 14} L${x + w / 2},${y} H${x - w / 2} Z`} f={TPAL.accentSoft} s={color} w={3} />
  </>
);

export default crear<"d" | "v">({
  id: "tec2b-79",
  title: "Presión relativa y absoluta",
  hojas: [
    hoja("Magdeburgo, 1654", "Poca presión, mucha fuerza", "Dentro casi no había aire. Era la atmósfera la que apretaba las dos mitades.", [
      ["Otto von Guericke sacó casi todo el aire de dos semiesferas de **30,5 cm** de diámetro. Fuera quedaba la presión atmosférica, que las apretaba con una diferencia de unos **0,9 bar**. Dieciséis caballos no pudieron separarlas."],
      ["La fuerza es la presión por la superficie. Un bar equivale a 10⁵ Pa:", "=F = p\\,S = 0{,}9\\cdot 10^5\\cdot\\dfrac{\\pi\\cdot 0{,}305^2}{4} \\approx 6\\,575\\ \\text{N}", "Con presiones pequeñas se consiguen fuerzas grandes si hay superficie. Es la base de la neumática."],
    ], [
      ["Dos semiesferas apretadas por el aire exterior", <>
        <Esferas />
        <T x={205} y={157} size={20} color={TPAL.copperDark}>casi</T>
        <T x={275} y={157} size={20} color={TPAL.copperDark}>vacío</T>
        {[[70, 150, 160, 150], [410, 150, 320, 150], [110, 45, 178, 96], [370, 45, 302, 96], [110, 255, 178, 204], [370, 255, 302, 204]].map(([x1, y1, x2, y2]) => <Flecha key={`${x1}${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} color={TPAL.blueprint} width={4} head={9} />)}
        <T x={240} y={300} size={21} bold color={TPAL.blueprint}>presión atmosférica</T>
      </>],
      ["Fuerza que mantiene unidas las semiesferas", <>
        <Esferas />
        <Cota x1={240} y1={80} x2={240} y2={220} text="30,5 cm" tx={249} ty={156} size={16} anchor="start" color={TPAL.copperDark} />
        <Flecha x1={60} y1={150} x2={160} y2={150} color={TPAL.blueprint} width={7} head={12} />
        <Flecha x1={420} y1={150} x2={320} y2={150} color={TPAL.blueprint} width={7} head={12} />
        <T x={86} y={126} size={21} bold color={TPAL.blueprint}>6 575 N</T>
        <T x={394} y={126} size={21} bold color={TPAL.blueprint}>6 575 N</T>
        <T x={240} y={272} size={20}>como colgar unos 670 kg de cada lado</T>
      </>],
    ], ["¿Los caballos sumaban sus fuerzas?", "No. Si un tiro tira de un lado, el otro solo hace de pared. Con un poste y ocho caballos se conseguía lo mismo."]),
    hoja("Dos orígenes", "Relativa y absoluta", "El manómetro cuenta desde la atmósfera. Las leyes de los gases, desde el vacío.", [
      ["El **manómetro** marca cero al aire libre: mide la **presión relativa**, lo que se pasa de la atmosférica. La **presión absoluta** cuenta desde el vacío total:", "=p_{abs} = p_{man} + p_{atm}", "Si no se dice otra cosa, en neumática «presión» es la relativa."],
      ["Una **depresión** es una presión relativa negativa. Con **−0,6 bar** en el manómetro quedan dentro:", "=p_{abs} = -0{,}6 + 1 = 0{,}4\\ \\text{bar}", "La absoluta nunca baja de cero. En las leyes de los gases se usa siempre la absoluta."],
    ], [
      ["Tres bar de manómetro son cuatro absolutos", <>
        <Manometro x={110} y={110} r={56} v={3} max={6} text="3 bar" />
        <T x={110} y={222} size={19}>manómetro</T>
        <Tubo x={260} bar={4} name="absoluta" />
        <P d="M250,200 H440" s={TPAL.warn} dash="7 6" />
        <T x={338} y={192} size={19} bold color={TPAL.warn} anchor="start">atmosférica</T>
        <Cota x1={345} y1={50} x2={345} y2={168} text="3 bar" tx={358} ty={112} anchor="start" color={TPAL.blueprint} />
      </>],
      ["Una depresión de 0,6 bar", <>
        <R x={96} y={60} w={100} h={190} f="#ffffff" s={TPAL.blueprint} />
        <R x={96} y={174} w={100} h={76} f={AIRE} s={TPAL.blueprint} />
        <P d="M60,60 H440" s={TPAL.warn} dash="7 6" />
        <T x={330} y={48} size={20} bold color={TPAL.warn}>atmosférica; 1 bar</T>
        <Cota x1={222} y1={62} x2={222} y2={172} text="faltan 0,6 bar" tx={236} ty={122} anchor="start" color={TPAL.accent} />
        <Cota x1={222} y1={176} x2={222} y2={250} text="quedan 0,4 bar" tx={236} ty={220} anchor="start" color={TPAL.blueprint} />
        <P d="M60,250 H440" w={3} />
        <T x={330} y={276} size={19}>vacío total; 0 bar</T>
      </>],
    ]),
    hoja("Técnica del vacío", "La ventosa no aspira", "Lo que sujeta la pieza está fuera: la atmósfera.", [
      ["Una ventosa saca aire de su interior. La presión de dentro baja y la **atmósfera empuja la pieza** contra ella. En una instalación industrial el vacío no pasa del **80 %** de la presión atmosférica."],
      ["La presión atmosférica baja cerca de un **1 % cada 100 m** de altura. La misma ventosa que levanta **50 kg** al nivel del mar se queda en **45 kg** a 1 000 m.", ">Al elegir una ventosa se usa la presión atmosférica del lugar y se deja un margen de seguridad."],
    ], [
      ["La atmósfera empuja una placa contra la ventosa", <>
        <Ventosa x={240} y={150} w={150} />
        <R x={130} y={150} w={220} h={22} f={TPAL.steelMid} />
        <T x={240} y={141} size={19} bold color={TPAL.accent}>poco aire</T>
        {[185, 240, 295].map((x) => <Flecha key={x} x1={x} y1={244} x2={x} y2={178} color={TPAL.blueprint} width={4.5} head={9} />)}
        <T x={240} y={274} size={21} bold color={TPAL.blueprint}>empuja la atmósfera</T>
      </>],
      ["La misma ventosa levanta menos en altura", <>
        <P d="M20,270 H230 L300,130 H460" s={TPAL.stoneStroke} w={4} />
        <Ventosa x={110} y={140} w={80} />
        <R x={60} y={140} w={100} h={40} f={TPAL.steelMid} />
        <T x={110} y={167} size={21} bold>50 kg</T>
        <Ventosa x={385} y={78} w={80} />
        <R x={339} y={78} w={92} h={32} f={TPAL.steelMid} />
        <T x={385} y={101} size={21} bold>45 kg</T>
        <T x={110} y={298} size={20} color={TPAL.muted}>nivel del mar; 1 bar</T>
        <T x={385} y={164} size={20} color={TPAL.muted}>1 000 m; 0,9 bar</T>
      </>],
    ]),
  ],
  eyebrow: "Sujeta la placa",
  reto: "Una ventosa a 1 000 metros",
  say: "Primero descarta lo que no cabe o no se puede conseguir. Después calcula la fuerza.",
  pista: "Hay que sujetar 784 N con 0,9 bar de atmósfera. Prueba la mayor ventosa que cabe con el mayor vacío posible.",
  lead: "Una fábrica a 1 000 m de altitud mueve placas de 40 kg y 130 mm de ancho. Por seguridad, la ventosa debe sujetar el doble del peso: 784 N.",
  hint: "Elige el diámetro de la ventosa y el vacío que hará la bomba. La presión atmosférica del lugar es de 0,9 bar.",
  action: "Levantar la placa",
  inicial: { d: 0, v: 0 },
  filas: [["d", "Diámetro de la ventosa, en mm", "diámetro", ["80", "120", "150"]], ["v", "Vacío; parte de la atmosférica", "vacío", ["40 %", "60 %", "80 %", "100 %"]]],
  caption: "Placa de 40 kg a 1 000 metros",
  panel: "Condiciones",
  pruebas: ({ d, v }) => [["Cabe en la placa", d < 2 ? "sí" : "no", d < 2], ["Vacío posible", v < 3 ? "sí" : "no", v < 3], ["Fuerza ≥ 784 N", d < 2 ? `${n(suction(DIAM[d], VACIO[v]), 0)} N` : "0 N", d < 2 && suction(DIAM[d], VACIO[v]) >= 784]],
  parado: "La placa está en la mesa",
  estado: (_, ok) => (ok ? "Placa bien sujeta" : "La placa no es segura"),
  placa: ["Sujeta con margen", "No vale"],
  check: checkCup,
  dibujo: ({ d }, { tested, ok }) => {
    const y = tested && ok ? 150 : 212;
    return (
      <>
        <P d="M20,242 H232" s={TPAL.stoneStroke} w={4} />
        <Ventosa x={124} y={y} w={DIAM[d]} color={tested && !ok ? TPAL.warn : TPAL.accent} />
        <R x={59} y={y} w={130} h={26} f={TPAL.steelMid} />
        <T x={124} y={y + 19} size={18} bold>40 kg</T>
        <Cota x1={59} y1={264} x2={189} y2={264} text="130 mm" tx={210} ty={270} anchor="start" size={15} />
      </>
    );
  },
});
