"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { AIRE, Accionamiento, Distribuidora, Embolo, Fuente } from "../../tec2b/fluidos";
import { P } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Caja, Dibujo } from "./dibujo";

/** Tecnología Industrial II · 08 Automatización neumática: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Lo que marca el manómetro",
    level: "basico",
    lesson: 1,
    statement: "El manómetro de un depósito marca 7 bar. ¿Cuál es su presión absoluta? ¿Qué fuerza hace el aire sobre una tapa de 20 cm²? Presión atmosférica: 1 bar.",
    steps: [
      { tex: String.raw`p_{abs} = 7 + 1 = 8\ \text{bar}`, say: "El manómetro mide la presión por encima de la atmosférica: la sumamos." },
      { tex: String.raw`7\ \text{bar} = 70\ \text{N/cm}^2`, say: "Para la fuerza usamos la relativa, porque la atmósfera empuja la tapa desde fuera." },
      { tex: String.raw`F = 70 \cdot 20 = 1400\ \text{N}`, say: "Multiplicamos por la superficie." },
    ],
    answer: "8 bar absolutos; 1400 N",
  },
  {
    title: "Inflar un depósito",
    level: "basico",
    lesson: 1,
    statement: "Un depósito de 200 L está lleno de aire a 6 bar de presión relativa. ¿Cuántos litros ocuparía ese aire a la presión atmosférica, de 1 bar, con la misma temperatura?",
    steps: [
      { tex: String.raw`p_1 = 6 + 1 = 7\ \text{bar}`, say: "La ley de los gases usa presiones absolutas." },
      { tex: String.raw`p_1 \cdot V_1 = p_2 \cdot V_2`, say: "La temperatura no cambia: el producto es constante." },
      { tex: String.raw`V_2 = \frac{7 \cdot 200}{1} = 1400\ \text{L}`, say: "Despejamos el volumen." },
    ],
    answer: "1400 L",
  },
  {
    title: "El caudal de una tubería",
    level: "basico",
    lesson: 2,
    statement: "Por una tubería de 20 mm de diámetro interior circula aire a 8 m/s. ¿Qué caudal lleva, en L/min?",
    steps: [
      { tex: String.raw`S = \frac{\pi \cdot 2^2}{4} \approx 3{,}14\ \text{cm}^2`, say: "Calculamos la sección." },
      { tex: String.raw`Q = S \cdot v = 3{,}14 \cdot 800 \approx 2513\ \text{cm}^3/\text{s}`, say: "La multiplicamos por la velocidad, en cm/s." },
      { tex: String.raw`2{,}513 \cdot 60 \approx 151\ \text{L/min}`, say: "Pasamos a litros y a minutos." },
    ],
    answer: "151 L/min",
  },
  {
    title: "Abrir una puerta",
    level: "basico",
    lesson: 7,
    statement: "Al apretar un pulsador, un cilindro de simple efecto abre una puerta; al soltarlo, la puerta se cierra sola. ¿Qué válvula hace falta? Explica qué ocurre en cada posición.",
    datos: true,
    steps: [
      { say: "El cilindro de simple efecto tiene una sola toma de aire: basta una válvula 3/2, de tres vías y dos posiciones." },
      { say: "En reposo, la vía 1 está cerrada y el cilindro se comunica con el escape: el muelle lo mantiene recogido." },
      { say: "Al pulsar, la vía 1 se une con la 2: entra aire y el cilindro sale.", fig: { from: 0 } },
      { say: "Al soltar, el muelle de la válvula la devuelve al reposo: el aire sale por la vía 3 y el cilindro vuelve." },
    ],
    answer: "Una válvula 3/2 normalmente cerrada, con pulsador y muelle",
  },
  {
    title: "Las fuerzas de un cilindro",
    level: "medio",
    lesson: 6,
    statement: "Un cilindro de doble efecto tiene un émbolo de 80 mm y un vástago de 25 mm. Trabaja a 6 bar y pierde un 10 % por rozamiento. ¿Qué fuerza hace al avanzar? ¿Y al retroceder?",
    datos: true,
    steps: [
      { tex: String.raw`S = \pi \cdot 4^2 \approx 50{,}27\ \text{cm}^2`, say: "Calculamos la superficie del émbolo." },
      { tex: String.raw`F_a = 60 \cdot 50{,}27 \cdot 0{,}9 \approx 2714\ \text{N}`, say: "Seis bar son 60 N/cm². Quitamos el 10 % de rozamiento." },
      { tex: String.raw`S' = \pi\,(4^2 - 1{,}25^2) \approx 45{,}36\ \text{cm}^2`, say: "Al retroceder, el vástago ocupa parte del émbolo." },
      { tex: String.raw`F_r = 60 \cdot 45{,}36 \cdot 0{,}9 \approx 2449\ \text{N}`, say: "Repetimos el cálculo con esa superficie." },
    ],
    answer: "2714 N al avanzar y 2449 N al retroceder",
  },
  {
    title: "El aire que gasta",
    level: "medio",
    lesson: 6,
    statement: "Un cilindro de doble efecto tiene un émbolo de 80 mm, un vástago de 25 mm y 500 mm de carrera. Trabaja a 6 bar y hace 5 ciclos por minuto. ¿Qué caudal de aire gasta, medido a la presión atmosférica?",
    steps: [
      { tex: String.raw`V_{cil} = \frac{\pi}{4}\,(2D^2 - d^2) \cdot l`, say: "En un ciclo llena dos cámaras: la del avance y la del retroceso, que es algo menor." },
      { tex: String.raw`V_{cil} = \frac{\pi}{4}\,(2 \cdot 0{,}8^2 - 0{,}25^2) \cdot 5 \approx 4{,}78\ \text{L}`, say: "Sustituimos en decímetros: así sale en litros." },
      { tex: String.raw`V_{aire} = (6 + 1) \cdot 4{,}78 \approx 33{,}5\ \text{L}`, say: "Lo pasamos a la presión atmosférica." },
      { tex: String.raw`Q = 5 \cdot 33{,}5 \approx 167\ \text{L/min}`, say: "Multiplicamos por los ciclos de cada minuto." },
    ],
    answer: "Unos 167 L/min",
  },
  {
    title: "Elegir un cilindro con muelle",
    level: "medio",
    lesson: 6,
    statement: "Un cilindro de simple efecto debe empujar con 1000 N a 6 bar. El rozamiento le quita un 10 % de la fuerza teórica y el muelle, un 6 %. ¿Qué diámetro necesita? Los comerciales son 32, 40, 50, 63 y 80 mm.",
    steps: [
      { tex: String.raw`F_n = p \cdot S \cdot (1 - 0{,}1 - 0{,}06) = 0{,}84 \cdot p \cdot S`, say: "Restamos las dos pérdidas a la fuerza teórica." },
      { tex: String.raw`S = \frac{1000}{0{,}84 \cdot 60} \approx 19{,}84\ \text{cm}^2`, say: "Despejamos la superficie." },
      { tex: String.raw`D = \sqrt{\frac{4 \cdot 19{,}84}{\pi}} \approx 5{,}03\ \text{cm}`, say: "Calculamos el diámetro." },
      { say: "El de 50 mm se queda corto por muy poco: tomamos el siguiente, de 63 mm." },
    ],
    answer: "50,3 mm; se elige el de 63 mm",
  },
  {
    title: "La relación de compresión",
    level: "medio",
    lesson: 3,
    statement: "Un compresor de dos etapas toma aire a 1 bar absoluto y lo entrega a 15 bar de presión relativa. Las dos etapas tienen la misma relación de compresión. ¿Cuál es? ¿Qué presión hay entre ellas?",
    steps: [
      { tex: String.raw`r = \frac{15 + 1}{1} = 16`, say: "La relación total usa presiones absolutas." },
      { tex: String.raw`r_1 = \sqrt{16} = 4`, say: "Las relaciones de las etapas se multiplican. Si son iguales, cada una es la raíz." },
      { tex: String.raw`p = 4 \cdot 1 = 4\ \text{bar absolutos}`, say: "Calculamos la presión de salida de la primera.", note: "Entre las dos etapas se enfría el aire: así la segunda gasta menos energía." },
    ],
    answer: "4 en cada etapa; 4 bar absolutos, 3 relativos",
  },
  {
    title: "El agua de la red",
    level: "medio",
    lesson: 2,
    statement: "Un compresor aspira 10 m³ de aire a 25 °C con un 60 % de humedad relativa. Una vez comprimido y enfriado a la misma temperatura, ocupa 1,25 m³. El aire a 25 °C admite como mucho 23 g de agua por m³. ¿Cuánta agua se condensa?",
    steps: [
      { tex: String.raw`0{,}6 \cdot 23 = 13{,}8\ \text{g/m}^3`, say: "Calculamos el agua que lleva cada metro cúbico de aire." },
      { tex: String.raw`13{,}8 \cdot 10 = 138\ \text{g}`, say: "En los 10 metros cúbicos entra esta." },
      { tex: String.raw`23 \cdot 1{,}25 = 28{,}75\ \text{g}`, say: "El límite depende del volumen y de la temperatura. Comprimido, el aire admite mucha menos." },
      { tex: String.raw`138 - 28{,}75 = 109{,}25\ \text{g}`, say: "El resto se convierte en líquido.", note: "Por eso los depósitos llevan una llave de purga en la parte de abajo." },
    ],
    answer: "Unos 109 g",
  },
  {
    title: "Seguridad con las dos manos",
    level: "medio",
    lesson: 8,
    statement: "Una prensa solo debe bajar si el operario aprieta dos pulsadores a la vez, uno con cada mano. Cada pulsador es una válvula 3/2. ¿Qué válvula hay que poner entre ellos y el cilindro? ¿Y si bastara con uno cualquiera?",
    datos: true,
    steps: [
      { say: "Necesitamos señal de los dos: es una función Y. La cumple la válvula de simultaneidad.", fig: { from: 0 } },
      { say: "Si llega aire por un solo lado, la corredera se desplaza y cierra ese paso. Con los dos, el aire sale." },
      { say: "Si bastara con uno, sería una función O: la válvula selectora de circuito." },
    ],
    answer: "Una de simultaneidad; si bastara con uno, una selectora",
  },
  {
    title: "Sujetar y taladrar",
    level: "reto",
    lesson: 10,
    statement: "El cilindro A sujeta una pieza y el B baja un taladro. El orden es: sale A, sale B, vuelve B y vuelve A. Escribe la secuencia y di qué señal da paso a cada movimiento. ¿Hay alguna señal que se bloquee?",
    datos: true,
    steps: [
      { tex: String.raw`A^{+}\;B^{+}\;B^{-}\;A^{-}`, say: "Escribimos la secuencia: el signo más es salir y el menos, volver." },
      { say: "Ponemos un detector en cada extremo: a0 y a1 en el cilindro A; b0 y b1 en el B." },
      { say: "La marcha hace salir a A. Al llegar, a1 hace salir a B. Al llegar B, b1 lo hace volver. De vuelta, b0 hace volver a A." },
      { say: "Buscamos señales que se estorben. Cuando b1 ordena volver a B, el detector a1 sigue pisado y le ordena salir." },
      { say: "Al empezar pasa lo mismo en A: b0 está pisado y le ordena volver cuando la marcha le pide salir." },
      { say: "Hay que anular a1 y b0 en cuanto han cumplido: con rodillos abatibles o alimentándolos por grupos." },
    ],
    answer: "A+ B+ B− A−; se bloquean a1 y b0",
    answerTex: String.raw`A^{+}\;B^{+}\;B^{-}\;A^{-}`,
  },
];

function Puerta({ beat }: { beat: number }) {
  const on = beat === 3;
  const k = useTween(on ? 1 : 0, beat, 900);
  return (
    <Dibujo id="neu-pue" label="Cilindro de simple efecto gobernado por una válvula 3/2 con pulsador y muelle" h={270}>
      <Embolo x={150} y={24} w={150} h={52} pos={0.08 + 0.55 * k} muelle tras={on ? AIRE : undefined} />
      <P d={`M182,150 V112 H162 V76`} w={3} s={on ? TPAL.blueprint : TPAL.ink} />
      <Distribuidora x={on ? 166 : 114} y={150} s={52} tipo="3/2" act={on ? 0 : 1} tubos={false} />
      <Accionamiento x={on ? 166 : 114} y={176} tipo="pulsador" lado={-1} />
      <Accionamiento x={on ? 270 : 218} y={176} tipo="muelle" lado={1} />
      <P d="M182,202 V228" w={3} />
      <Fuente x={182} y={240} />
      <T x={390} y={120} size={22} bold color={on ? TPAL.ok : TPAL.muted}>{on ? "pulsado" : "en reposo"}</T>
    </Dibujo>
  );
}

const Doble = () => (
  <Dibujo id="neu-dob" label="Cilindro de doble efecto con émbolo de 80 milímetros y vástago de 25" h={200}>
    <Embolo x={120} y={50} w={200} h={90} pos={0.35} tras={AIRE} rod={26} />
    <P d="M100,50 V140 M92,50 H108 M92,140 H108" s={TPAL.blueprint} w={1.8} />
    <T x={56} y={102} size={21} color={TPAL.blueprint}>80 mm</T>
    <T x={404} y={66} size={21} color={TPAL.blueprint}>25 mm</T>
    <P d="M140,140 V166 M300,140 V166" w={3} />
    <T x={140} y={188} size={20}>avance</T><T x={300} y={188} size={20}>retroceso</T>
  </Dibujo>
);

const Manos = ({ beat }: { beat: number }) => (
  <Dibujo id="neu-man" label="Dos pulsadores unidos a una válvula que alimenta el cilindro de la prensa" h={250}>
    <P d="M120,176 V124 H186 M360,176 V124 H294 M240,102 V74" w={3} />
    <Caja x={240} y={50} w={130} t="cilindro" color={TPAL.steelStroke} fill={TPAL.steelLight} />
    <Caja x={240} y={124} w={108} t={beat > 0 ? "Y" : "?"} size={26} color={TPAL.accent} fill={TPAL.accentSoft} />
    <Caja x={120} y={198} w={140} t="pulsador 1" /><Caja x={360} y={198} w={140} t="pulsador 2" />
  </Dibujo>
);

const Secuencia = () => (
  <Dibujo id="neu-sec" label="Diagrama de movimientos: sale A, sale B, vuelve B y vuelve A" h={210}>
    {[1, 2, 3, 4].map((k) => <P key={k} d={`M${70 + k * 76},30 V176`} s={TPAL.steelMid} w={1.4} dash="5 5" />)}
    <P d="M70,80 H374" s={TPAL.steelMid} w={1.4} /><P d="M70,160 H374" s={TPAL.steelMid} w={1.4} />
    <P d="M70,80 L146,40 H298 L374,80" s={TPAL.blueprint} w={4} />
    <P d="M70,160 H146 L222,120 L298,160 H374" s={TPAL.warn} w={4} />
    <T x={44} y={68} size={24} bold color={TPAL.blueprint}>A</T><T x={44} y={148} size={24} bold color={TPAL.warn}>B</T>
    {[1, 2, 3, 4].map((k) => <T key={k} x={32 + k * 76} y={198} size={19} color={TPAL.muted}>{String(k)}</T>)}
    <T x={426} y={48} size={18}>fuera</T><T x={426} y={84} size={18}>dentro</T>
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, Puerta, Doble, null, null, null, null, Manos, Secuencia];

export default function NeumaticaEjercicios() {
  return <ExerciseNotebook id="t2b-neumatica" title="Automatización neumática" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as NEUMATICA_T2B_EJERCICIOS };
