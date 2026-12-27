"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { CampoZ, Conden, Devanado, Hilos, Inducido, Nudo, Resis } from "../../tec2b/electricas";
import { P } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "La órbita de un protón",
    level: "basico",
    lesson: 3,
    statement: String.raw`Un protón entra a $2 \cdot 10^6$ m/s en un campo magnético de 0,5 T perpendicular a su velocidad. ¿Qué radio tiene su órbita? Masa: $1{,}67 \cdot 10^{-27}$ kg; carga: $1{,}6 \cdot 10^{-19}$ C.`,
    datos: true,
    steps: [
      { tex: String.raw`q \cdot v \cdot B = \frac{m \cdot v^2}{r}`, say: "La fuerza magnética es perpendicular a la velocidad: es la fuerza centrípeta de un giro." },
      { tex: String.raw`r = \frac{m \cdot v}{q \cdot B}`, say: "Despejamos el radio." },
      { tex: String.raw`r = \frac{1{,}67 \cdot 10^{-27} \cdot 2 \cdot 10^6}{1{,}6 \cdot 10^{-19} \cdot 0{,}5} \approx 0{,}042\ \text{m}`, say: "Sustituimos." },
    ],
    answer: "4,2 cm",
  },
  {
    title: "La fuerza sobre un cable",
    level: "basico",
    lesson: 3,
    statement: "Un conductor de 25 cm del rotor de un motor lleva 20 A y está en un campo de 0,8 T perpendicular a él. ¿Qué fuerza recibe?",
    steps: [
      { tex: String.raw`F = B \cdot I \cdot l`, say: "Como el conductor es perpendicular al campo, la fuerza es el producto de los tres." },
      { tex: String.raw`F = 0{,}8 \cdot 20 \cdot 0{,}25 = 4\ \text{N}`, say: "Sustituimos, con la longitud en metros." },
    ],
    answer: "4 N",
  },
  {
    title: "El par de una bobina",
    level: "basico",
    lesson: 4,
    statement: "Una bobina cuadrada de 10 cm de lado tiene 100 espiras y lleva 2 A. Está en un campo de 0,5 T. ¿Cuál es el par máximo que la hace girar?",
    steps: [
      { tex: String.raw`S = 0{,}1 \cdot 0{,}1 = 0{,}01\ \text{m}^2`, say: "Calculamos la superficie de cada espira." },
      { tex: String.raw`M = N \cdot B \cdot I \cdot S = 100 \cdot 0{,}5 \cdot 2 \cdot 0{,}01 = 1\ \text{N}\cdot\text{m}`, say: "El par es máximo cuando el plano de la bobina es paralelo al campo.", note: "Al girar un cuarto de vuelta el par se anula. Por eso los motores llevan muchas bobinas giradas." },
    ],
    answer: "1 N·m",
  },
  {
    title: "Tensión en una bobina",
    level: "basico",
    lesson: 5,
    statement: "El flujo que atraviesa una bobina de 200 espiras baja de 0,04 a 0,01 Wb en 0,1 s. ¿Qué fuerza electromotriz se induce?",
    steps: [
      { tex: String.raw`\Delta\Phi = 0{,}01 - 0{,}04 = -0{,}03\ \text{Wb}`, say: "Calculamos cuánto cambia el flujo." },
      { tex: String.raw`E = -N \cdot \frac{\Delta\Phi}{\Delta t} = -200 \cdot \frac{-0{,}03}{0{,}1} = 60\ \text{V}`, say: "Aplicamos la ley de Faraday." },
      { say: "Por la ley de Lenz, la corriente que aparece intenta que el flujo no baje." },
    ],
    answer: "60 V",
  },
  {
    title: "La tensión del enchufe",
    level: "basico",
    lesson: 10,
    statement: "La tensión de un enchufe es de 230 V eficaces y 50 Hz. ¿Qué valor máximo alcanza? ¿Cuánto dura un ciclo? Escribe su ecuación.",
    steps: [
      { tex: String.raw`U_m = \sqrt{2} \cdot 230 \approx 325\ \text{V}`, say: "El valor máximo es el eficaz por raíz de dos." },
      { tex: String.raw`T = \frac{1}{50} = 0{,}02\ \text{s}`, say: "El periodo es el inverso de la frecuencia." },
      { tex: String.raw`\omega = 2\pi \cdot 50 \approx 314\ \text{rad/s}`, say: "Calculamos la pulsación." },
      { tex: String.raw`u = 325 \cdot \sin(314\,t)`, say: "Juntamos los datos en la ecuación." },
    ],
    answer: "325 V; 0,02 s; u = 325 · sen (314 t)",
  },
  {
    title: "El deslizamiento",
    level: "basico",
    lesson: 15,
    statement: "Un motor trifásico de 2 pares de polos conectado a 50 Hz gira a 1440 rpm. ¿A qué velocidad gira su campo? ¿Qué deslizamiento tiene?",
    steps: [
      { tex: String.raw`n_1 = \frac{60 \cdot f}{p} = \frac{60 \cdot 50}{2} = 1500\ \text{rpm}`, say: "Calculamos la velocidad del campo, la de sincronismo." },
      { tex: String.raw`s = \frac{1500 - 1440}{1500} = 0{,}04`, say: "El deslizamiento es lo que se retrasa el rotor, comparado con el campo." },
    ],
    answer: "1500 rpm; un 4 %",
  },
  {
    title: "Un cortocircuito dobla las pletinas",
    level: "medio",
    lesson: 2,
    statement: String.raw`Dos pletinas de cobre paralelas de 1,5 m, separadas 5 cm, llevan la ida y la vuelta de un circuito. En un cortocircuito pasan 10 000 A. ¿Qué fuerza hay entre ellas? ¿Se atraen o se repelen? Dato: $\mu_0 = 4\pi \cdot 10^{-7}$.`,
    steps: [
      { tex: String.raw`F = \frac{\mu_0 \cdot I_1 \cdot I_2}{2\pi \cdot d} \cdot l`, say: "Escribimos la fuerza entre dos corrientes paralelas." },
      { tex: String.raw`F = \frac{2 \cdot 10^{-7} \cdot 10\,000^2}{0{,}05} \cdot 1{,}5 = 600\ \text{N}`, say: "Sustituimos y simplificamos el número pi." },
      { say: "Son la ida y la vuelta: corrientes de sentidos contrarios, que se repelen.", note: "Con la corriente normal, de 100 A, la fuerza es diez mil veces menor: 0,06 N." },
    ],
    answer: "600 N, de repulsión",
  },
  {
    title: "Un motor de imán permanente",
    level: "medio",
    lesson: 6,
    statement: "Un motor de corriente continua de imán permanente se conecta a 240 V y consume 20 A. Su inducido tiene 0,5 ohmios. Halla la fuerza contraelectromotriz, la potencia que pasa a mecánica y la intensidad de arranque.",
    datos: true,
    steps: [
      { tex: String.raw`E' = U - r_i \cdot I_i = 240 - 0{,}5 \cdot 20 = 230\ \text{V}`, say: "Restamos a la tensión la caída en la resistencia." },
      { tex: String.raw`P = E' \cdot I_i = 230 \cdot 20 = 4600\ \text{W}`, say: "La parte eléctrica que se convierte en mecánica es esta." },
      { tex: String.raw`I_a = \frac{U}{r_i} = \frac{240}{0{,}5} = 480\ \text{A}`, say: "Al arrancar está parado: no hay fuerza contraelectromotriz.", note: "Es 24 veces la normal. Por eso los motores grandes necesitan un sistema de arranque." },
    ],
    answer: "230 V; 4600 W; 480 A al arrancar",
  },
  {
    title: "Un circuito RLC",
    level: "medio",
    lesson: 11,
    statement: "En serie hay una resistencia de 30 ohmios, una bobina con una reactancia de 70 y un condensador con una de 30. Se conectan a 230 V. Halla la impedancia, la intensidad y el factor de potencia.",
    datos: true,
    steps: [
      { tex: String.raw`X = X_L - X_C = 70 - 30 = 40\ \Omega`, say: "La bobina y el condensador se oponen: restamos sus reactancias." },
      { tex: String.raw`Z = \sqrt{30^2 + 40^2} = 50\ \Omega`, say: "La impedancia es la hipotenusa del triángulo que forman R y X." },
      { tex: String.raw`I = \frac{230}{50} = 4{,}6\ \text{A}`, say: "Aplicamos la ley de Ohm." },
      { tex: String.raw`\cos\varphi = \frac{R}{Z} = \frac{30}{50} = 0{,}6`, say: "Calculamos el factor de potencia. La intensidad va retrasada, porque manda la bobina." },
    ],
    answer: "50 ohmios; 4,6 A; factor de potencia 0,6",
    answerTex: String.raw`Z = 50\ \Omega \qquad I = 4{,}6\ \text{A} \qquad \cos\varphi = 0{,}6`,
  },
  {
    title: "El triángulo de potencias",
    level: "medio",
    lesson: 12,
    statement: "Un taller conectado a 230 V monofásicos consume 40 A con un factor de potencia de 0,75. Halla sus tres potencias.",
    steps: [
      { tex: String.raw`S = U \cdot I = 230 \cdot 40 = 9200\ \text{VA}`, say: "Calculamos la potencia aparente." },
      { tex: String.raw`P = S \cdot \cos\varphi = 9200 \cdot 0{,}75 = 6900\ \text{W}`, say: "La activa es la que hace el trabajo." },
      { tex: String.raw`Q = \sqrt{S^2 - P^2} = \sqrt{9200^2 - 6900^2} \approx 6085\ \text{var}`, say: "La reactiva es el otro cateto del triángulo." },
    ],
    answer: "9200 VA, 6900 W y 6085 var",
  },
  {
    title: "La intensidad de un motor trifásico",
    level: "medio",
    lesson: 16,
    statement: "Un motor trifásico da 5 kW con un rendimiento del 90 % y un factor de potencia de 0,85. Se conecta a 400 V. ¿Qué intensidad de línea consume? ¿Cuánta potencia pierde?",
    steps: [
      { tex: String.raw`P_a = \frac{5000}{0{,}9} \approx 5556\ \text{W}`, say: "Calculamos la potencia que toma de la red." },
      { tex: String.raw`I = \frac{P_a}{\sqrt{3} \cdot U \cdot \cos\varphi} = \frac{5556}{\sqrt{3} \cdot 400 \cdot 0{,}85} \approx 9{,}4\ \text{A}`, say: "Despejamos la intensidad de la potencia trifásica." },
      { tex: String.raw`5556 - 5000 = 556\ \text{W}`, say: "Restamos para hallar las pérdidas." },
    ],
    answer: "9,4 A; pierde 556 W",
  },
  {
    title: "Balance de un motor derivación",
    level: "reto",
    lesson: 8,
    statement: "Un motor derivación se conecta a 250 V. Su inducido tiene 0,5 ohmios y genera 230 V; la excitación tiene 250 ohmios. Pierde 600 W por rozamiento y en el hierro. Gira a 1500 rpm. Halla las intensidades, el rendimiento y el par útil.",
    datos: true,
    steps: [
      { tex: String.raw`I_i = \frac{U - E'}{r_i} = \frac{250 - 230}{0{,}5} = 40\ \text{A}`, say: "Calculamos la intensidad del inducido." },
      { tex: String.raw`I_e = \frac{250}{250} = 1\ \text{A} \qquad I = 40 + 1 = 41\ \text{A}`, say: "La excitación está en paralelo: la red da la suma de las dos." },
      { tex: String.raw`P_a = 250 \cdot 41 = 10\,250\ \text{W}`, say: "Hallamos la potencia absorbida." },
      { tex: String.raw`P_u = 230 \cdot 40 - 600 = 8600\ \text{W}`, say: "A la que se transforma en mecánica le quitamos las pérdidas por rozamiento y en el hierro." },
      { tex: String.raw`\eta = \frac{8600}{10\,250} \approx 0{,}84`, say: "Calculamos el rendimiento." },
      { tex: String.raw`M = \frac{P_u}{\omega} = \frac{8600}{157{,}1} \approx 54{,}7\ \text{N}\cdot\text{m}`, say: "Dividimos entre la velocidad: 1500 rpm son 157,1 rad/s." },
    ],
    answer: "40, 1 y 41 A; rendimiento del 84 %; 54,7 N·m",
  },
  {
    title: "Arrancar un motor serie",
    level: "reto",
    lesson: 9,
    statement: "Un motor serie de 220 V consume 20 A. Su inducido y su excitación tienen 0,25 ohmios cada uno. a) ¿Qué intensidad toma al arrancar? b) ¿Qué resistencia hay que poner en serie para que no pase de 2,5 veces la nominal?",
    steps: [
      { part: "a) Arranque directo", tex: String.raw`I_a = \frac{U}{r_i + r_s} = \frac{220}{0{,}5} = 440\ \text{A}`, say: "Parado no hay fuerza contraelectromotriz: solo frenan las dos resistencias, en serie." },
      { part: "b) Con resistencia", tex: String.raw`I = 2{,}5 \cdot 20 = 50\ \text{A}`, say: "Calculamos el máximo permitido." },
      { tex: String.raw`R_t = \frac{220}{50} = 4{,}4\ \Omega`, say: "Hallamos la resistencia total que hace falta." },
      { tex: String.raw`R_a = 4{,}4 - 0{,}5 = 3{,}9\ \Omega`, say: "Restamos la que ya tiene el motor.", note: "Al coger velocidad se va quitando: si se dejara, se perdería mucha energía en ella." },
    ],
    answer: "a) 440 A; b) 3,9 ohmios",
  },
  {
    title: "El condensador que falta",
    level: "reto",
    lesson: 13,
    statement: "Una instalación de 6900 W a 230 V y 50 Hz tiene un factor de potencia de 0,75. ¿Qué condensador hay que poner en paralelo para subirlo a 0,95?",
    datos: true,
    steps: [
      { tex: String.raw`\tan\varphi_1 = 0{,}882 \qquad \tan\varphi_2 = 0{,}329`, say: "Pasamos cada factor de potencia a la tangente de su ángulo." },
      { tex: String.raw`Q_C = P\,(\tan\varphi_1 - \tan\varphi_2)`, say: "El condensador debe dar la potencia reactiva que sobra. La activa no cambia." },
      { tex: String.raw`Q_C = 6900 \cdot (0{,}882 - 0{,}329) \approx 3816\ \text{var}`, say: "Sustituimos.", fig: { from: 0 } },
      { tex: String.raw`C = \frac{Q_C}{\omega \cdot U^2} = \frac{3816}{314 \cdot 230^2} \approx 0{,}00023\ \text{F}`, say: "Despejamos la capacidad." },
    ],
    answer: "Unos 230 microfaradios",
  },
  {
    title: "Estrella o triángulo",
    level: "reto",
    lesson: 16,
    statement: "La placa de un motor trifásico dice: 4 kW; 230/400 V; factor de potencia, 0,8; rendimiento, 80 %. ¿Cómo se conecta y qué intensidad pasa por la línea y por cada bobina a) en una red de 230 V; b) en una de 400 V?",
    steps: [
      { tex: String.raw`P_a = \frac{4000}{0{,}8} = 5000\ \text{W}`, say: "Calculamos la potencia absorbida, igual en los dos casos." },
      { say: "Cada bobina soporta la tensión menor, 230 V. Con eso se decide la conexión." },
      { part: "a) Red de 230 V: triángulo", tex: String.raw`I_L = \frac{5000}{\sqrt{3} \cdot 230 \cdot 0{,}8} \approx 15{,}7\ \text{A}`, say: "Cada bobina recibe la tensión de línea. Calculamos la intensidad de línea." },
      { tex: String.raw`I_F = \frac{15{,}7}{\sqrt{3}} \approx 9\ \text{A}`, say: "En triángulo, la de cada bobina es menor." },
      { part: "b) Red de 400 V: estrella", tex: String.raw`I_L = I_F = \frac{5000}{\sqrt{3} \cdot 400 \cdot 0{,}8} \approx 9\ \text{A}`, say: "En estrella, por la bobina pasa la misma que por la línea." },
    ],
    answer: "a) Triángulo: 15,7 A y 9 A; b) estrella: 9 A y 9 A",
  },
];

const Orbita = () => (
  <Dibujo id="ele-orb" label="Protón que gira dentro de un campo magnético perpendicular al dibujo" h={250}>
    <CampoZ x={150} y={14} w={290} h={222} />
    <P d="M40,196 H250 A76,76 0 1 0 174,120" s={TPAL.warn} w={3} dash="7 6" />
    <circle cx={70} cy={196} r={12} fill={TPAL.warn} />
    <T x={70} y={202} size={18} bold color="#ffffff">+</T>
    <Flecha x1={86} y1={196} x2={132} y2={196} color={TPAL.warn} width={4} head={9} />
    <T x={108} y={182} size={21} bold color={TPAL.warn}>v</T>
    <P d="M250,120 L304,66" s={TPAL.blueprint} w={2.6} />
    <circle cx={250} cy={120} r={4} fill={TPAL.blueprint} />
    <R0 x={264} y={84} />
  </Dibujo>
);
const R0 = ({ x, y }: { x: number; y: number }) => <T x={x} y={y} size={22} bold color={TPAL.blueprint}>r</T>;

const Iman = () => (
  <Dibujo id="ele-ima" label="Motor alimentado a 240 voltios: resistencia interna de medio ohmio y fuerza contraelectromotriz" h={220}>
    <Hilos d="M70,90 V40 H140 M240,40 H370 V84 M370,140 V190 H70 V110" />
    <P d="M48,90 H92" w={3} /><P d="M58,108 H82" w={6} />
    <T x={128} y={128} size={21} bold>240 V</T>
    <Resis x={190} y={40} len={100} />
    <T x={190} y={82} size={20}>0,5 ohmios</T>
    <Inducido x={370} y={112} text="M" />
    <Flecha x1={280} y1={24} x2={336} y2={24} color={TPAL.warn} width={3} head={8} />
    <T x={384} y={30} size={20} bold color={TPAL.warn}>20 A</T>
    <T x={426} y={118} size={22} bold color={TPAL.accent}>{"E'"}</T>
  </Dibujo>
);

const Rlc = () => (
  <Dibujo id="ele-rlc" label="Resistencia de 30, bobina de 70 y condensador de 30 ohmios en serie a 230 voltios" h={210}>
    <Hilos d="M50,86 V50 H70 M160,50 H190 M280,50 H310 M400,50 H430 V170 H50 V126" />
    <circle cx={50} cy={106} r={20} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
    <P d="M40,106 q5,-10 10,0 t10,0" w={2.6} />
    <Resis x={115} y={50} /><Devanado x={235} y={50} /><Conden x={355} y={50} />
    <T x={115} y={92} size={20} bold>R = 30</T><T x={235} y={92} size={20} bold color={TPAL.copperDark}>bobina; 70</T><T x={355} y={92} size={20} bold color={TPAL.blueprint}>cond.; 30</T>
    <T x={110} y={132} size={21}>230 V</T>
  </Dibujo>
);

const Derivacion = () => (
  <Dibujo id="ele-der" label="Motor derivación: el inducido y la excitación en paralelo a 250 voltios" h={240}>
    <Hilos d="M50,40 H370 V76 M370,166 V206 H50 M210,40 V66 M210,166 V206" />
    <Nudo x={210} y={40} /><Nudo x={210} y={206} />
    <T x={52} y={128} size={21} bold>250 V</T>
    <Inducido x={210} y={92} text="M" />
    <Hilos d="M210,118 V166" />
    <Devanado x={370} y={121} deg={90} />
    <T x={272} y={98} size={20}>230 V</T>
    <T x={424} y={116} size={20}>250</T><T x={426} y={138} size={20}>ohmios</T>
    <Flecha x1={90} y1={26} x2={150} y2={26} color={TPAL.warn} width={3} head={8} /><T x={78} y={30} size={21} bold color={TPAL.warn}>I</T>
  </Dibujo>
);

const Potencias = ({ beat }: { beat: number }) => (
  <Dibujo id="ele-pot" label="Triángulo de potencias antes y después de poner el condensador" h={270}>
    <P d="M60,30 H300 V242 Z" f={TPAL.warnSoft} s={TPAL.warn} w={3} />
    <T x={180} y={22} size={20} bold color={TPAL.blueprint}>P = 6900 W</T>
    <T x={120} y={160} size={20} bold color={TPAL.warn}>factor 0,75</T>
    <Show at={3} beat={beat}>
      <P d="M60,30 H300 V109 Z" f={TPAL.okSoft} s={TPAL.ok} w={3} />
      <T x={236} y={66} size={18} bold color={TPAL.ok}>factor 0,95</T>
      <P d="M318,109 V242 M310,109 H326 M310,242 H326" s={TPAL.accent} w={2.4} />
      <T x={392} y={172} size={20} bold color={TPAL.accent}>condensador</T>
      <T x={392} y={196} size={20} bold color={TPAL.accent}>3816 var</T>
    </Show>
    {beat < 3 && <T x={332} y={146} size={22} bold color={TPAL.warn}>Q</T>}
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [Orbita, null, null, null, null, null, null, Iman, Rlc, null, null, Derivacion, null, Potencias, null];

export default function ElectricosEjercicios() {
  return <ExerciseNotebook id="t2b-electricos" title="Magnetismo y electricidad. Motores eléctricos" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ELECTRICOS_T2B_EJERCICIOS };
