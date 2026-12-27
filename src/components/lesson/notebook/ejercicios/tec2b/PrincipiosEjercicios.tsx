"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { Muelle } from "../../tec2b/principios";
import { P, R } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 05 Principios generales de las máquinas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "La presión de una rueda",
    level: "basico",
    lesson: 1,
    statement: "El manómetro de una gasolinera marca 2,3 bar. Expresa esa presión en pascales y en kp/cm².",
    steps: [
      { tex: String.raw`2{,}3 \cdot 10^5 = 230\,000\ \text{Pa}`, say: "Un bar son cien mil pascales." },
      { tex: String.raw`1\ \text{kp/cm}^2 = \frac{9{,}8\ \text{N}}{0{,}0001\ \text{m}^2} = 98\,000\ \text{Pa}`, say: "Buscamos cuántos pascales tiene un kp/cm²." },
      { tex: String.raw`\frac{230\,000}{98\,000} \approx 2{,}35\ \text{kp/cm}^2`, say: "Dividimos.", note: "Bar, atmósfera y kp/cm² son casi iguales: por eso en los talleres se mezclan." },
    ],
    answer: "230 000 Pa; 2,35 kp/cm²",
  },
  {
    title: "Mover una lavadora",
    level: "basico",
    lesson: 2,
    statement: "Una lavadora de 80 kg se empuja en horizontal. El coeficiente de rozamiento es 0,4 en reposo y 0,3 en movimiento. a) ¿Qué fuerza la arranca? b) ¿Qué trabajo cuesta moverla 5 m? c) ¿Qué potencia, si se tarda 10 s?",
    steps: [
      { part: "a) Fuerza para arrancar", tex: String.raw`F = 0{,}4 \cdot 80 \cdot 9{,}8 = 313{,}6\ \text{N}`, say: "Hay que vencer el rozamiento en reposo." },
      { part: "b) Trabajo", tex: String.raw`F' = 0{,}3 \cdot 80 \cdot 9{,}8 = 235{,}2\ \text{N}`, say: "Una vez en marcha, el rozamiento es menor." },
      { tex: String.raw`W = 235{,}2 \cdot 5 = 1176\ \text{J}`, say: "Multiplicamos la fuerza por el recorrido." },
      { part: "c) Potencia", tex: String.raw`P = \frac{1176}{10} = 117{,}6\ \text{W}`, say: "Dividimos el trabajo entre el tiempo." },
    ],
    answer: "a) 313,6 N; b) 1176 J; c) 117,6 W",
  },
  {
    title: "La grúa del taller",
    level: "basico",
    lesson: 7,
    statement: "Una grúa sube un motor de 200 kg a 0,5 m/s. Su rendimiento es del 80 %. ¿Qué potencia consume?",
    steps: [
      { tex: String.raw`P_u = m \cdot g \cdot v = 200 \cdot 9{,}8 \cdot 0{,}5 = 980\ \text{W}`, say: "La potencia útil es el peso por la velocidad de subida." },
      { tex: String.raw`P_a = \frac{P_u}{\eta} = \frac{980}{0{,}8} = 1225\ \text{W}`, say: "La consumida es mayor: dividimos entre el rendimiento." },
    ],
    answer: "1225 W",
  },
  {
    title: "La potencia de una presa",
    level: "basico",
    lesson: 10,
    statement: "Por la tubería de una presa bajan 1,5 m³ de agua por segundo desde 80 m de altura. ¿Qué potencia pueden dar las turbinas, si no hubiera pérdidas?",
    steps: [
      { tex: String.raw`P = d \cdot Q \cdot g \cdot h`, say: "Cada segundo cae una masa de agua, que es la densidad por el caudal." },
      { tex: String.raw`P = 1000 \cdot 1{,}5 \cdot 9{,}8 \cdot 80 = 1\,176\,000\ \text{W}`, say: "Sustituimos." },
      { tex: String.raw`P = 1176\ \text{kW}`, say: "Lo pasamos a kilovatios." },
    ],
    answer: "1176 kW",
  },
  {
    title: "Un muelle que lanza",
    level: "medio",
    lesson: 3,
    statement: "Un muelle se comprime 3 cm con una fuerza de 60 N. Se comprime 5 cm y se suelta, y lanza hacia arriba una bola de 100 g. ¿A qué altura llega?",
    datos: true,
    steps: [
      { tex: String.raw`k = \frac{F}{x} = \frac{60}{0{,}03} = 2000\ \text{N/m}`, say: "Calculamos la constante del muelle." },
      { tex: String.raw`E = \frac{1}{2}\,k\,x^2 = \frac{1}{2} \cdot 2000 \cdot 0{,}05^2 = 2{,}5\ \text{J}`, say: "Calculamos la energía que guarda con 5 cm.", note: "No vale fuerza por distancia: la fuerza crece mientras se comprime." },
      { tex: String.raw`m\,g\,h = 2{,}5`, say: "Toda pasa a energía potencial en el punto más alto.", fig: { from: 0 } },
      { tex: String.raw`h = \frac{2{,}5}{0{,}1 \cdot 9{,}8} \approx 2{,}55\ \text{m}`, say: "Despejamos la altura." },
    ],
    answer: "2,55 m",
  },
  {
    title: "El disco de una lijadora",
    level: "medio",
    lesson: 5,
    statement: "El disco de una lijadora tiene 2 kg y 10 cm de radio. Gira a 3000 rpm. ¿Qué energía tiene? ¿Qué potencia necesita el motor para ponerlo a esa velocidad en 2 s?",
    steps: [
      { tex: String.raw`I = \frac{1}{2}\,m\,r^2 = \frac{1}{2} \cdot 2 \cdot 0{,}1^2 = 0{,}01\ \text{kg}\cdot\text{m}^2`, say: "Calculamos el momento de inercia de un disco macizo." },
      { tex: String.raw`\omega = \frac{2\pi \cdot 3000}{60} \approx 314\ \text{rad/s}`, say: "Pasamos la velocidad a radianes por segundo." },
      { tex: String.raw`E = \frac{1}{2}\,I\,\omega^2 = \frac{1}{2} \cdot 0{,}01 \cdot 314^2 \approx 493\ \text{J}`, say: "Calculamos la energía de rotación." },
      { tex: String.raw`P = \frac{493}{2} \approx 247\ \text{W}`, say: "La repartimos entre los 2 segundos." },
    ],
    answer: "493 J; 247 W",
  },
  {
    title: "Mezclar el agua del baño",
    level: "medio",
    lesson: 6,
    statement: "En una bañera hay 100 L de agua a 20 °C. Se añaden 50 L a 44 °C. ¿A qué temperatura queda? ¿Cuánta más a 44 °C hay que echar para llegar a 32 °C?",
    steps: [
      { tex: String.raw`100\,(T - 20) = 50\,(44 - T)`, say: "El calor que gana la fría es el que pierde la caliente. El calor específico es el mismo y se simplifica." },
      { tex: String.raw`T = \frac{100 \cdot 20 + 50 \cdot 44}{150} = 28\ ^{\circ}\text{C}`, say: "Despejamos la temperatura." },
      { tex: String.raw`150\,(32 - 28) = m\,(44 - 32)`, say: "Repetimos la igualdad con los 150 L que ya hay a 28 °C." },
      { tex: String.raw`m = \frac{600}{12} = 50\ \text{L}`, say: "Despejamos la cantidad." },
    ],
    answer: "Queda a 28 °C; hacen falta otros 50 L",
  },
  {
    title: "Los frenos se calientan",
    level: "medio",
    lesson: 6,
    statement: "Un coche de 1200 kg que va a 90 km/h frena hasta pararse. El 90 % del calor se queda en los cuatro discos de freno, de 10 kg cada uno. ¿Cuánto se calientan? Calor específico del acero: 450 J/(kg·°C).",
    steps: [
      { tex: String.raw`v = \frac{90}{3{,}6} = 25\ \text{m/s}`, say: "Pasamos la velocidad a metros por segundo." },
      { tex: String.raw`E_c = \frac{1}{2} \cdot 1200 \cdot 25^2 = 375\,000\ \text{J}`, say: "Calculamos la energía cinética que hay que quitar." },
      { tex: String.raw`Q = 0{,}9 \cdot 375\,000 = 337\,500\ \text{J}`, say: "Tomamos la parte que va a los discos." },
      { tex: String.raw`\Delta T = \frac{337\,500}{40 \cdot 450} = 18{,}75\ ^{\circ}\text{C}`, say: "La repartimos entre los 40 kg de acero.", note: "Bajando un puerto se frena decenas de veces seguidas: por eso conviene usar el freno motor." },
    ],
    answer: "18,75 °C",
  },
  {
    title: "El par de un motor",
    level: "medio",
    lesson: 8,
    statement: "Un motor de coche da 100 CV a 5000 rpm. ¿Qué par ejerce a esa velocidad? Dato: 1 CV = 735 W.",
    steps: [
      { tex: String.raw`P = 100 \cdot 735 = 73\,500\ \text{W}`, say: "Pasamos la potencia a vatios." },
      { tex: String.raw`\omega = \frac{2\pi \cdot 5000}{60} \approx 523{,}6\ \text{rad/s}`, say: "Pasamos la velocidad a radianes por segundo." },
      { tex: String.raw`M = \frac{P}{\omega} = \frac{73\,500}{523{,}6} \approx 140\ \text{N}\cdot\text{m}`, say: "Despejamos el par de la fórmula de la potencia." },
    ],
    answer: "140 N·m",
  },
  {
    title: "Calentar un termo eléctrico",
    level: "medio",
    lesson: 10,
    statement: "Un termo de 2000 W y 230 V calienta 50 L de agua de 15 a 55 °C. ¿Cuánto tarda, sin pérdidas? ¿Qué intensidad consume? Calor específico del agua: 4180 J/(kg·°C).",
    steps: [
      { tex: String.raw`Q = 50 \cdot 4180 \cdot (55 - 15) = 8\,360\,000\ \text{J}`, say: "Calculamos el calor que necesita el agua." },
      { tex: String.raw`t = \frac{Q}{P} = \frac{8\,360\,000}{2000} = 4180\ \text{s}`, say: "Dividimos entre la potencia." },
      { tex: String.raw`\frac{4180}{60} \approx 70\ \text{min}`, say: "Lo pasamos a minutos." },
      { tex: String.raw`I = \frac{P}{U} = \frac{2000}{230} \approx 8{,}7\ \text{A}`, say: "Calculamos la intensidad." },
    ],
    answer: "70 minutos; 8,7 A",
  },
  {
    title: "Subir un puerto a tope",
    level: "reto",
    lesson: 7,
    statement: "Un coche de 1200 kg sube una pendiente del 15 % con el motor a 90 CV. La transmisión rinde un 95 %. ¿A qué velocidad máxima sube, si solo contamos el peso? Dato: 1 CV = 735 W.",
    datos: true,
    steps: [
      { tex: String.raw`P = 0{,}95 \cdot 90 \cdot 735 \approx 62\,840\ \text{W}`, say: "Calculamos la potencia que llega a las ruedas." },
      { tex: String.raw`\alpha = \arctan 0{,}15 \approx 8{,}53^{\circ}`, say: "Una pendiente del 15 % sube 15 m por cada 100 en horizontal. De ahí sale el ángulo." },
      { tex: String.raw`F = 1200 \cdot 9{,}8 \cdot \sin 8{,}53^{\circ} \approx 1744\ \text{N}`, say: "Calculamos la parte del peso que tira hacia abajo de la cuesta." },
      { tex: String.raw`v = \frac{P}{F} = \frac{62\,840}{1744} \approx 36\ \text{m/s}`, say: "La velocidad es la potencia entre la fuerza." },
      { tex: String.raw`36 \cdot 3{,}6 \approx 130\ \text{km/h}`, say: "Lo pasamos a km/h.", note: "En la realidad sería bastante menos: a esa velocidad, el aire frena mucho." },
    ],
    answer: "Unos 130 km/h",
  },
  {
    title: "El trabajo de un gas",
    level: "reto",
    lesson: 9,
    statement: "Un cilindro tiene 2 L de gas a 3 bar. Se expande hasta 6 L. Calcula el trabajo a) si la presión no cambia; b) si no cambia la temperatura. ¿A qué presión termina en el segundo caso?",
    datos: true,
    steps: [
      { part: "a) Presión constante", tex: String.raw`W = p \cdot \Delta V = 3 \cdot 10^5 \cdot 0{,}004 = 1200\ \text{J}`, say: "El trabajo es el área del rectángulo que queda bajo la recta.", fig: { from: 0 } },
      { part: "b) Temperatura constante", tex: String.raw`p_2 = \frac{p_1 \cdot V_1}{V_2} = \frac{3 \cdot 2}{6} = 1\ \text{bar}`, say: "El producto de la presión por el volumen no cambia." },
      { tex: String.raw`W = p_1 \cdot V_1 \cdot \ln\frac{V_2}{V_1} = 600 \cdot \ln 3 \approx 659\ \text{J}`, say: "El trabajo es el área bajo la curva, y se calcula con un logaritmo." },
      { say: "Es menor: al expandirse sin que entre tanto calor, la presión va bajando." },
    ],
    answer: "a) 1200 J; b) 659 J y termina a 1 bar",
  },
];

function Lanzador({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Dibujo id="pri-mue" label="Muelle que se comprime 3 centímetros con 60 newtons, y el mismo muelle comprimido 5 con una bola encima" h={250}>
      <P d="M40,226 H440" s={TPAL.steelStroke} w={4} />
      <g transform="translate(130 222) rotate(-90)"><Muelle x={0} y={0} len={104} r={18} /></g>
      <R x={100} y={106} w={60} h={12} f="url(#pri-mue-ac)" />
      <Flecha x1={130} y1={50} x2={130} y2={102} color={TPAL.warn} width={5} head={11} />
      <T x={168} y={74} size={21} bold color={TPAL.warn}>60 N</T>
      <T x={200} y={118} size={20} color={TPAL.blueprint}>3 cm</T>
      <g transform="translate(330 222) rotate(-90)"><Muelle x={0} y={0} len={70 + 60 * k} r={18} /></g>
      <R x={300} y={140 - 60 * k} w={60} h={12} f="url(#pri-mue-ac)" />
      <circle cx={330} cy={124 - 96 * k} r={15} fill={TPAL.copperMid} stroke={TPAL.copperDark} strokeWidth={2.4} />
      {beat < 3 && <T x={400} y={150} size={20} color={TPAL.blueprint}>5 cm</T>}
    </Dibujo>
  );
}

const Cuesta = () => (
  <Dibujo id="pri-cue" label="Coche en una cuesta que sube 15 metros por cada 100" h={230}>
    <path d="M40,196 H430 V120 Z" fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2.4} strokeLinejoin="round" />
    <g transform="translate(236 158) rotate(-11)">
      <path d="M-52,-10 V-26 L-34,-30 L-20,-48 H20 L36,-30 L54,-26 V-10 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} strokeLinejoin="round" />
      <circle cx={-30} cy={-10} r={10} fill={TPAL.steelStroke} /><circle cx={32} cy={-10} r={10} fill={TPAL.steelStroke} />
    </g>
    <Flecha x1={300} y1={92} x2={364} y2={79} color={TPAL.ok} width={5} head={11} />
    <T x={330} y={66} size={21} bold color={TPAL.ok}>v</T>
    <T x={235} y={220} size={20} color={TPAL.blueprint}>100</T>
    <T x={452} y={164} size={20} color={TPAL.blueprint}>15</T>
  </Dibujo>
);

const Gas = ({ beat }: { beat: number }) => (
  <Ejes x0={0} x1={8} y0={0} y1={4} label="Presión en bares y volumen en litros: recta a 3 bar y curva que baja hasta 1 bar">
    {(a) => (
      <>
        {beat >= 1 && <R x={a.X(2)} y={a.Y(3)} w={a.X(6) - a.X(2)} h={a.Y(0) - a.Y(3)} f={`${TPAL.blueprint}18`} s="none" />}
        <Curve a={a} f={() => 3} from={2} to={6} color={TPAL.blueprint} />
        <Curve a={a} f={(v) => 6 / v} from={2} to={6} color={TPAL.warn} />
        <Dot a={a} x={2} y={3} color={TPAL.ink} />
        <T x={a.X(4)} y={a.Y(3.2)} size={20} bold color={TPAL.blueprint}>a) presión constante</T>
        <T x={a.X(5.6)} y={a.Y(2.15)} size={20} bold color={TPAL.warn}>b) misma temperatura</T>
        <T x={a.X(0.5)} y={a.Y(3.7)} size={18} color={TPAL.muted}>bar</T>
        <T x={a.X(7.7)} y={a.Y(0.15)} size={18} color={TPAL.muted}>L</T>
      </>
    )}
  </Ejes>
);

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, null, Lanzador, null, null, null, null, null, Cuesta, Gas];

export default function PrincipiosEjercicios() {
  return <ExerciseNotebook id="t2b-principios" title="Principios generales de las máquinas" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as PRINCIPIOS_T2B_EJERCICIOS };
