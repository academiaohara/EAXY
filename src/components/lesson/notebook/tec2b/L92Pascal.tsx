"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { ACEITE } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 4. Principio de Pascal y prensa hidráulica. */

const S1 = [1, 2, 4] as const;
const S2 = [40, 130, 200] as const;
/** Fuerza en el émbolo pequeño para sostener 11 760 N, y emboladas de 7 cm para subir 10 cm. */
export const push = (s1: number, s2: number) => (11760 * s1) / s2;
export const strokes = (s1: number, s2: number) => Math.ceil((s2 * 10) / (s1 * 7));
type K = "a" | "b";
export function checkJack({ a, b }: Sel<K>) {
  const [f, k] = [push(S1[a], S2[b]), strokes(S1[a], S2[b])];
  if (f > 200) return mal(`Hay que empujar con ${n(f, 0)} N y el límite es 200 N. Los émbolos se parecen demasiado: la fuerza casi no se multiplica.`);
  if (k > 100) return mal(`Empujas poco, ${n(f, 0)} N, pero hacen falta ${k} emboladas. Lo que ganas en fuerza lo pagas en recorrido.`);
  return bien(`Las secciones están en relación 65: bastan ${n(f, 0)} N y ${k} emboladas para subir 10 cm. El trabajo es el mismo.`);
}
const Prensa = ({ w1, w2, y = 0, down = 0 }: { w1: number; w2: number; y?: number; down?: number }) => (
  <g transform={`translate(0 ${y})`} pointerEvents="none">
    <P d={`M${60 - w1 / 2},70 V210 H${190 + w2 / 2} V70 H${190 - w2 / 2} V178 H${60 + w1 / 2} V70`} f="#ffffff" s="none" />
    <P d={`M${60 - w1 / 2},${120 + down} V210 H${190 + w2 / 2} V${120 - down * 0.3} H${190 - w2 / 2} V178 H${60 + w1 / 2} V${120 + down} Z`} f={ACEITE} s="none" />
    <P d={`M${60 - w1 / 2},70 V210 H${190 + w2 / 2} V70 M${60 + w1 / 2},70 V178 H${190 - w2 / 2} V70`} s={TPAL.steelStroke} w={3.4} />
    <R x={60 - w1 / 2 + 1} y={110 + down} w={w1 - 2} h={10} f={TPAL.steelDark} />
    <R x={190 - w2 / 2 + 1} y={110 - down * 0.3} w={w2 - 2} h={10} f={TPAL.steelDark} />
  </g>
);

export default crear<K>({
  id: "tec2b-92",
  title: "Principio de Pascal y prensa hidráulica",
  hojas: [
    hoja("Ley de Pascal", "La presión llega a todas partes", "Aprieta una botella llena de agua: empuja igual en todas las paredes.", [
      ["La presión que se aplica a un líquido encerrado se transmite **entera en todas las direcciones**. Empuja siempre **perpendicular** a las paredes."],
      ["Si golpeas el tapón de una botella llena con **50 N** sobre **1 cm²**, la presión es de 50 N/cm². El fondo mide **20 cm²**:", "=F = p\\,S = 50\\cdot 20 = 1\\,000\\ \\text{N}", "Por eso se rompe el fondo y no el cuello."],
    ], [
      ["Presión igual en todas las paredes", <>
        <circle cx={240} cy={165} r={82} fill={ACEITE} stroke={TPAL.steelStroke} strokeWidth={4} />
        <R x={218} y={36} w={44} h={56} f={ACEITE} s={TPAL.steelStroke} sw={3} />
        <R x={220} y={48} w={40} h={12} f={TPAL.steelDark} />
        <Flecha x1={240} y1={6} x2={240} y2={44} color={TPAL.accent} width={5} head={10} />
        {[20, 60, 90, 120, 160, 200, 340].map((a) => {
          const [c, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
          return <Flecha key={a} x1={q(240 + 44 * c)} y1={q(165 + 44 * s)} x2={q(240 + 78 * c)} y2={q(165 + 78 * s)} color={TPAL.copperDark} width={3.6} head={8} />;
        })}
        <T x={240} y={290} size={21}>la misma presión en cada punto</T>
      </>],
      ["El fondo de la botella recibe 1 000 newtons", <>
        <P d="M216,40 V100 Q216,122 186,134 V270 H294 V134 Q264,122 264,100 V40 Z" f={ACEITE} s={TPAL.steelStroke} w={4} />
        <Flecha x1={240} y1={4} x2={240} y2={38} color={TPAL.accent} width={5} head={10} />
        <T x={330} y={56} size={21} bold color={TPAL.accent} anchor="start">50 N en 1 cm²</T>
        {[204, 240, 276].map((x) => <Flecha key={x} x1={x} y1={212} x2={x} y2={264} color={TPAL.warn} width={5} head={10} />)}
        <T x={330} y={250} size={21} bold color={TPAL.warn} anchor="start">1 000 N</T>
      </>],
    ]),
    hoja("Prensa hidráulica", "Multiplicar la fuerza", "Es una palanca hecha con aceite.", [
      ["Dos émbolos comunicados tienen la **misma presión**. El grande hace más fuerza, tantas veces como mayor es su **sección**:", "=\\dfrac{F_1}{S_1} = \\dfrac{F_2}{S_2}"],
      ["Con émbolos de **2,5** y **150 cm²**, 50 N se convierten en:", "=F_2 = 50\\cdot\\dfrac{150}{2{,}5} = 3\\,000\\ \\text{N}", "Si lo que conoces son los **diámetros**, la fuerza crece con el cuadrado: cuatro veces más diámetro son **16 veces** más fuerza."],
    ], [
      ["Émbolos comunicados", <>
        <g transform="translate(60 0) scale(1.3)"><Prensa w1={26} w2={104} /></g>
        <Flecha x1={138} y1={90} x2={138} y2={136} color={TPAL.accent} width={4} head={9} />
        <Flecha x1={307} y1={136} x2={307} y2={44} color={TPAL.warn} width={9} head={14} />
        <T x={108} y={118} size={23} bold color={TPAL.accent}>F₁</T>
        <T x={342} y={76} size={23} bold color={TPAL.warn}>F₂</T>
      </>],
      ["De 50 a 3 000 newtons", <>
        <Barras x={130} y={76} w={210} max={3000} h={36} gap={76} size={20} rows={[["entra", 50, "50 N", TPAL.accent], ["sale", 3000, "3 000 N", TPAL.warn]]} />
        <T x={240} y={258} size={21}>60 veces más sección</T>
      </>],
    ]),
    hoja("Recorrido", "Nada sale gratis", "Fuerza por recorrido: el producto no cambia.", [
      ["El aceite que sale de un lado entra en el otro. Si el émbolo grande tiene 60 veces más sección, sube **60 veces menos**:", "=S_1\\,l_1 = S_2\\,l_2", "El trabajo es el mismo en los dos lados."],
      ["Para subir 10 cm hacen falta muchas **emboladas** cortas. Con 7 cm de carrera:", "=n = \\dfrac{150\\cdot 10}{2{,}5\\cdot 7} \\approx 86", "Una válvula **antirretorno** impide que la carga baje mientras el émbolo pequeño vuelve a llenarse."],
    ], [
      ["Baja mucho y sube poco", <>
        <g transform="translate(60 0) scale(1.3)"><Prensa w1={26} w2={104} down={44} /></g>
        <Cota x1={98} y1={143} x2={98} y2={200} text="l₁" tx={80} ty={178} color={TPAL.accent} />
        <Cota x1={400} y1={126} x2={400} y2={143} text="l₂" tx={422} ty={142} color={TPAL.warn} />
      </>],
      ["El antirretorno sujeta la carga", <>
        <P d="M40,190 H130 M150,190 H250" s={TPAL.copperMid} w={9} />
        <P d="M122,172 L140,190 L122,208" w={3.4} />
        <circle cx={150} cy={190} r={12} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <R x={250} y={90} w={130} h={120} f={ACEITE} sw={3} />
        <R x={252} y={76} w={126} h={16} f={TPAL.steelDark} />
        <R x={280} y={22} w={70} h={52} f={TPAL.steelMid} />
        <T x={315} y={55} size={21} bold>carga</T>
        <T x={140} y={246} size={21} bold color={TPAL.accent}>no puede volver</T>
      </>],
    ]),
  ],
  eyebrow: "Diseña el gato",
  reto: "Un gato para 1 200 kg",
  say: "Una relación pequeña cansa el brazo. Una muy grande, la paciencia.",
  pista: "La sección grande debe ser entre 59 y 70 veces la pequeña. Divide cada pareja.",
  lead: "El gato sostiene 11 760 N. Debes empujar el émbolo pequeño con 200 N como mucho y subir la carga 10 cm en 100 emboladas o menos, de 7 cm cada una.",
  hint: "Elige la sección de los dos émbolos.",
  action: "Levantar el coche",
  inicial: { a: 2, b: 0 },
  filas: [["a", "Émbolo pequeño, en cm²", "émbolo pequeño", ["1", "2", "4"]], ["b", "Émbolo grande, en cm²", "émbolo grande", ["40", "130", "200"]]],
  caption: "Gato hidráulico",
  panel: "Condiciones",
  pruebas: ({ a, b }) => {
    const [f, k] = [push(S1[a], S2[b]), strokes(S1[a], S2[b])];
    return [["Empujas ≤ 200 N", `${n(f, 0)} N`, f <= 200], ["Emboladas ≤ 100", String(k), k <= 100]];
  },
  parado: "El coche está en el suelo",
  estado: (_, ok) => (ok ? "Coche levantado" : "Así no se puede usar"),
  placa: ["Gato válido", "No vale"],
  check: checkJack,
  dibujo: ({ a, b }, { tested, ok }) => {
    const [w1, w2] = [[12, 18, 26][a], [44, 80, 100][b]];
    const up = tested && ok ? 40 : 0;
    return (
      <g transform="translate(-8 44)">
        <Prensa w1={w1} w2={w2} down={up} />
        <R x={150} y={62 - up * 0.3} w={80} h={48} f={TPAL.steelMid} rx={6} />
        <T x={190} y={92 - up * 0.3} size={18} bold>1 200 kg</T>
        <Flecha x1={60} y1={46 + up} x2={60} y2={104 + up} color={TPAL.accent} width={5} head={9} />
      </g>
    );
  },
});
