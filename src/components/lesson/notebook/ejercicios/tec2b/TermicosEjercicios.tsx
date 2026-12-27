"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { Focos } from "../../tec2b/termicas";
import { P, R } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dot, Ejes } from "../ejes";
import { Cota, Dibujo } from "./dibujo";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Un motor de Carnot",
    level: "basico",
    lesson: 2,
    statement: "Un motor de Carnot trabaja entre 327 °C y 27 °C. Recibe 1200 J del foco caliente en cada ciclo. ¿Qué rendimiento tiene? ¿Cuánto trabajo da y cuánto calor suelta?",
    datos: true,
    steps: [
      { tex: String.raw`T_1 = 327 + 273 = 600\ \text{K} \qquad T_2 = 27 + 273 = 300\ \text{K}`, say: "Pasamos las temperaturas a kelvin." },
      { tex: String.raw`\eta = 1 - \frac{T_2}{T_1} = 1 - \frac{300}{600} = 0{,}5`, say: "Calculamos el rendimiento.", note: "Con grados Celsius saldría un 92 %, un disparate: hay que usar siempre kelvin." },
      { tex: String.raw`W = 0{,}5 \cdot 1200 = 600\ \text{J}`, say: "Es la parte del calor que se convierte en trabajo." },
      { tex: String.raw`Q_2 = 1200 - 600 = 600\ \text{J}`, say: "El resto va al foco frío." },
    ],
    answer: "50 %; 600 J de trabajo y 600 J de calor cedido",
  },
  {
    title: "Trabajo en cada ciclo",
    level: "basico",
    lesson: 5,
    statement: "Un motor de cuatro tiempos da 30 kW a 3000 rpm. ¿Qué trabajo realiza en una hora? ¿Y en cada ciclo?",
    steps: [
      { tex: String.raw`W = 30 \cdot 1 = 30\ \text{kWh} = 108\,000\ \text{kJ}`, say: "En una hora, el trabajo es la potencia por el tiempo." },
      { tex: String.raw`\frac{3000}{2 \cdot 60} = 25\ \text{ciclos por segundo}`, say: "En cuatro tiempos, cada ciclo ocupa dos vueltas." },
      { tex: String.raw`W = \frac{30\,000}{25} = 1200\ \text{J}`, say: "Repartimos la energía de cada segundo entre los 25 ciclos." },
    ],
    answer: "30 kWh en una hora; 1200 J por ciclo",
  },
  {
    title: "Calentar una casa sin quemar nada",
    level: "basico",
    lesson: 11,
    statement: "Una bomba de calor da 6 kW a una casa y consume 1,5 kW de electricidad. ¿Cuál es su eficiencia? ¿Cuánto se ahorra frente a unas estufas eléctricas?",
    steps: [
      { tex: String.raw`\varepsilon = \frac{Q_1}{W} = \frac{6}{1{,}5} = 4`, say: "En calefacción, la eficiencia es el calor entregado entre el trabajo consumido." },
      { tex: String.raw`6 - 1{,}5 = 4{,}5\ \text{kW}`, say: "El resto del calor lo toma del aire de la calle." },
      { tex: String.raw`\frac{4{,}5}{6} = 0{,}75`, say: "Unas estufas gastarían los 6 kW: esos 4,5 kW son el ahorro." },
    ],
    answer: "Eficiencia 4; se ahorra un 75 %",
  },
  {
    title: "Un ciclo en el diagrama",
    level: "medio",
    lesson: 1,
    statement: "Un gas recorre el ciclo A-B-C-A del dibujo. ¿Qué trabajo hace en cada tramo? ¿Y en total? ¿Es un motor?",
    datos: true,
    steps: [
      { tex: String.raw`1\ \text{kPa} \cdot 1\ \text{L} = 1\ \text{J}`, say: "El trabajo es el área bajo cada tramo. Con kPa y litros sale directamente en julios." },
      { tex: String.raw`W_{AB} = 100 \cdot (3 - 1) = 200\ \text{J}`, say: "De A a B el gas se expande: trabajo positivo." },
      { tex: String.raw`W_{BC} = 0`, say: "De B a C no cambia el volumen: no hay trabajo." },
      { tex: String.raw`W_{CA} = -\frac{400 + 100}{2} \cdot 2 = -500\ \text{J}`, say: "De C a A se comprime. Es el área de un trapecio, con signo negativo." },
      { tex: String.raw`W = 200 + 0 - 500 = -300\ \text{J}`, say: "Sumamos: coincide con el área del triángulo." },
      { say: "Sale negativo: hay que darle trabajo. Es una máquina frigorífica. Al recorrer el ciclo al revés sería un motor y daría 300 J." },
    ],
    answer: "200, 0 y −500 J; en total −300 J: no es un motor",
  },
  {
    title: "Una turbina de gas",
    level: "medio",
    lesson: 4,
    statement: String.raw`Una turbina de gas sigue el ciclo Brayton con una relación de presiones de 8. ¿Qué rendimiento ideal tiene? Toma $\gamma = 1{,}4$.`,
    steps: [
      { tex: String.raw`\eta = 1 - \frac{1}{r_p^{(\gamma - 1)/\gamma}}`, say: "Escribimos el rendimiento del ciclo Brayton." },
      { tex: String.raw`\frac{\gamma - 1}{\gamma} = \frac{0{,}4}{1{,}4} \approx 0{,}286`, say: "Calculamos el exponente." },
      { tex: String.raw`\eta = 1 - \frac{1}{8^{0{,}286}} = 1 - \frac{1}{1{,}81} \approx 0{,}448`, say: "Sustituimos.", note: "Es el máximo ideal. En una turbina real, el compresor y el rozamiento lo bajan bastante." },
    ],
    answer: "44,8 %",
  },
  {
    title: "Las medidas de un motor",
    level: "medio",
    lesson: 6,
    statement: String.raw`Un motor Otto de 4 cilindros tiene 80 mm de diámetro, 90 mm de carrera y una relación de compresión de 10. Halla la cilindrada, el volumen de la cámara de combustión y el rendimiento ideal ($\gamma = 1{,}4$).`,
    datos: true,
    steps: [
      { tex: String.raw`V_u = \frac{\pi \cdot 8^2}{4} \cdot 9 \approx 452{,}4\ \text{cm}^3`, say: "Calculamos el volumen de un cilindro, en centímetros." },
      { tex: String.raw`4 \cdot 452{,}4 \approx 1810\ \text{cm}^3`, say: "La cilindrada es la de los cuatro." },
      { tex: String.raw`r = \frac{V_u + V_c}{V_c} = 10`, say: "La relación de compresión compara el volumen de abajo con el de arriba." },
      { tex: String.raw`V_c = \frac{V_u}{r - 1} = \frac{452{,}4}{9} \approx 50{,}3\ \text{cm}^3`, say: "Despejamos la cámara." },
      { tex: String.raw`\eta = 1 - \frac{1}{10^{0{,}4}} \approx 0{,}602`, say: "Calculamos el rendimiento del ciclo Otto." },
    ],
    answer: "1810 cm³; cámaras de 50,3 cm³; 60,2 %",
  },
  {
    title: "Lo que gasta un diésel",
    level: "medio",
    lesson: 7,
    statement: "Un motor diésel consume 8 kg de gasóleo a la hora, de 43 000 kJ/kg. Su rendimiento es del 30 %. ¿Qué potencia da, en kW y en CV? ¿Cuánta se pierde?",
    steps: [
      { tex: String.raw`P_a = \frac{8 \cdot 43\,000}{3600} \approx 95{,}6\ \text{kW}`, say: "Calculamos la potencia que entra con el combustible." },
      { tex: String.raw`P_u = 0{,}3 \cdot 95{,}6 \approx 28{,}7\ \text{kW}`, say: "Solo el 30 % sale por el eje." },
      { tex: String.raw`\frac{28\,700}{735} \approx 39\ \text{CV}`, say: "La pasamos a caballos." },
      { tex: String.raw`95{,}6 - 28{,}7 = 66{,}9\ \text{kW}`, say: "El resto se va en los gases de escape y la refrigeración." },
    ],
    answer: "28,7 kW, 39 CV; se pierden 66,9 kW",
  },
  {
    title: "Consumo por cada kWh",
    level: "medio",
    lesson: 7,
    statement: "Un motor diésel tiene un rendimiento global de 0,35. ¿Cuántos gramos de combustible gasta por cada kWh que entrega? Poder calorífico: 43 200 kJ/kg.",
    steps: [
      { tex: String.raw`E_u = 1\ \text{kWh} = 3600\ \text{kJ}`, say: "Partimos de la energía que entrega." },
      { tex: String.raw`E_a = \frac{3600}{0{,}35} \approx 10\,286\ \text{kJ}`, say: "Calculamos la que debe aportar el combustible." },
      { tex: String.raw`m = \frac{10\,286}{43\,200} \approx 0{,}238\ \text{kg}`, say: "Dividimos entre el poder calorífico." },
    ],
    answer: "238 g por kWh",
  },
  {
    title: "Una máquina frigorífica real",
    level: "medio",
    lesson: 9,
    statement: "Una máquina frigorífica trabaja entre 250 K y 300 K. Su eficiencia es la mitad de la de Carnot. Si toma 1000 J del foco frío, ¿qué trabajo consume? ¿Cuánto calor cede?",
    datos: true,
    steps: [
      { tex: String.raw`\varepsilon_C = \frac{T_2}{T_1 - T_2} = \frac{250}{300 - 250} = 5`, say: "Calculamos la eficiencia de Carnot." },
      { tex: String.raw`\varepsilon = \frac{5}{2} = 2{,}5`, say: "La real es la mitad." },
      { tex: String.raw`W = \frac{Q_2}{\varepsilon} = \frac{1000}{2{,}5} = 400\ \text{J}`, say: "Despejamos el trabajo." },
      { tex: String.raw`Q_1 = 1000 + 400 = 1400\ \text{J}`, say: "Al foco caliente va el calor tomado más el trabajo.", note: "Por eso la parte de atrás de una nevera está caliente." },
    ],
    answer: "Consume 400 J y cede 1400 J",
  },
  {
    title: "El motor de un congelador",
    level: "reto",
    lesson: 9,
    statement: "Un congelador a −13 °C está en una cocina a 27 °C y debe sacar 900 kJ cada hora. a) ¿Qué potencia necesita con un ciclo de Carnot? b) ¿Y si alcanza el 60 % de esa eficiencia?",
    steps: [
      { tex: String.raw`T_2 = 260\ \text{K} \qquad T_1 = 300\ \text{K}`, say: "Pasamos las temperaturas a kelvin." },
      { part: "a) Carnot", tex: String.raw`\varepsilon = \frac{260}{300 - 260} = 6{,}5`, say: "Calculamos la eficiencia ideal." },
      { tex: String.raw`\frac{900\,000}{3600} = 250\ \text{W}`, say: "Pasamos a vatios el calor que hay que sacar." },
      { tex: String.raw`P = \frac{250}{6{,}5} \approx 38{,}5\ \text{W}`, say: "Dividimos entre la eficiencia." },
      { part: "b) Real", tex: String.raw`\varepsilon' = 0{,}6 \cdot 6{,}5 = 3{,}9 \qquad P' = \frac{250}{3{,}9} \approx 64\ \text{W}`, say: "Repetimos con el 60 % de la eficiencia." },
    ],
    answer: "a) 38,5 W; b) 64 W",
  },
  {
    title: "Pista de hielo y duchas",
    level: "reto",
    lesson: 11,
    statement: "Un polideportivo usa una sola máquina para mantener una pista de hielo a −5 °C y dar calor a 40 °C. Consume el doble de trabajo que una de Carnot. Saca 100 kW de la pista y da 90 kW a la piscina. ¿Cuánto queda para las duchas?",
    datos: true,
    steps: [
      { tex: String.raw`\varepsilon_C = \frac{268}{313 - 268} \approx 5{,}96`, say: "Calculamos la eficiencia de Carnot, en kelvin." },
      { tex: String.raw`W_C = \frac{100}{5{,}96} \approx 16{,}8\ \text{kW}`, say: "Hallamos el trabajo que consumiría la ideal." },
      { tex: String.raw`W = 2 \cdot 16{,}8 = 33{,}6\ \text{kW}`, say: "La real consume el doble." },
      { tex: String.raw`Q_1 = 100 + 33{,}6 = 133{,}6\ \text{kW}`, say: "Al lado caliente llega todo: lo sacado de la pista y el trabajo." },
      { tex: String.raw`133{,}6 - 90 = 43{,}6\ \text{kW}`, say: "Restamos lo que va a la piscina." },
    ],
    answer: "43,6 kW",
  },
  {
    title: "Un viaje de 200 km",
    level: "reto",
    lesson: 7,
    statement: "Un coche recorre 200 km en 2 horas y gasta 12 L de gasolina (0,75 kg/L; 43 700 kJ/kg). El motor rinde un 27 % y la transmisión, un 95 %. ¿Qué potencia media da el motor? ¿Qué fuerza media empuja al coche?",
    steps: [
      { tex: String.raw`Q = 12 \cdot 0{,}75 \cdot 43\,700 = 393\,300\ \text{kJ}`, say: "Calculamos la energía de la gasolina." },
      { tex: String.raw`W = 0{,}27 \cdot 393\,300 \approx 106\,200\ \text{kJ}`, say: "Hallamos el trabajo del motor." },
      { tex: String.raw`P = \frac{106\,200}{7200} \approx 14{,}75\ \text{kW}`, say: "Lo repartimos entre los segundos de las 2 horas." },
      { tex: String.raw`W_r = 0{,}95 \cdot 106\,200 \approx 100\,900\ \text{kJ}`, say: "A las ruedas llega el 95 %." },
      { tex: String.raw`F = \frac{W_r}{s} = \frac{100\,900}{200} \approx 504\ \text{N}`, say: "Dividimos entre el recorrido: kJ entre km da newtons." },
    ],
    answer: "14,75 kW; 504 N",
  },
  {
    title: "Aprovechar el calor que sobra",
    level: "reto",
    lesson: 12,
    statement: "Un hospital quema 100 kW de gas en un equipo de cogeneración. Obtiene 35 kW eléctricos y 45 kW de calor útil. ¿Cuánto combustible haría falta para lo mismo con una central (rendimiento 0,4) y una caldera (0,9) por separado?",
    steps: [
      { tex: String.raw`\eta = \frac{35 + 45}{100} = 0{,}8`, say: "Calculamos el rendimiento de la cogeneración." },
      { tex: String.raw`\frac{35}{0{,}4} = 87{,}5\ \text{kW} \qquad \frac{45}{0{,}9} = 50\ \text{kW}`, say: "Calculamos el combustible de cada equipo por separado." },
      { tex: String.raw`87{,}5 + 50 = 137{,}5\ \text{kW}`, say: "Los sumamos." },
      { tex: String.raw`\frac{137{,}5 - 100}{137{,}5} \approx 0{,}27`, say: "Calculamos el ahorro." },
    ],
    answer: "137,5 kW; con la cogeneración se ahorra un 27 %",
  },
];

const Carnot = () => (
  <Dibujo id="ter-car" label="Motor entre un foco a 327 grados y otro a 27; recibe 1200 julios" h={320}>
    <Focos x={210} hot="327 °C" cold="27 °C" name="motor" qc="1200 J" qf="Q" w="W" />
  </Dibujo>
);
const Frigorifica = () => (
  <Dibujo id="ter-fri" label="Máquina frigorífica entre 250 y 300 kelvin; toma 1000 julios del foco frío" h={320}>
    <Focos x={210} hot="300 K" cold="250 K" name="máquina" qc="Q" qf="1000 J" w="W" reverse />
  </Dibujo>
);
const Polideportivo = () => (
  <Dibujo id="ter-pol" label="Máquina que saca 100 kilovatios de la pista a 5 bajo cero y da calor a 40 grados" h={320}>
    <Focos x={210} hot="40 °C" cold="−5 °C" name="máquina" qc="Q" qf="100 kW" w="W" reverse />
  </Dibujo>
);

const CicloTriangulo = () => (
  <Ejes x0={0} x1={4} y0={0} y1={500} sy={100} label="Ciclo triangular: A en 1 litro y 100 kilopascales, B en 3 y 100, C en 3 y 400">
    {(a) => (
      <>
        <P d={`M${a.X(1)},${a.Y(100)} H${a.X(3)} V${a.Y(400)} Z`} s={TPAL.accent} f={TPAL.accentSoft} w={3} />
        <P d={`M${a.X(2) - 6},${a.Y(100) - 7} l10,7 l-10,7 M${a.X(3) - 7},${a.Y(240) + 5} l7,-10 l7,10 M${a.X(2) + 12},${a.Y(250) - 11} l-9,11 l14,-1`} s={TPAL.accent} w={3} />
        <Dot a={a} x={1} y={100} /><Dot a={a} x={3} y={100} /><Dot a={a} x={3} y={400} />
        <T x={a.X(1) - 14} y={a.Y(100) - 8} size={22} bold>A</T><T x={a.X(3) + 18} y={a.Y(100) - 6} size={22} bold>B</T><T x={a.X(3) + 18} y={a.Y(400)} size={22} bold>C</T>
        <T x={a.X(0) + 26} y={a.Y(500) + 18} size={18} color={TPAL.muted}>kPa</T><T x={a.X(4) - 10} y={a.Y(0) - 8} size={18} color={TPAL.muted}>L</T>
      </>
    )}
  </Ejes>
);

const Cilindro = () => (
  <Dibujo id="ter-cil" label="Cilindro de 80 milímetros de diámetro y 90 de carrera, con su cámara de combustión" h={280}>
    <R x={180} y={44} w={120} h={24} f="#fde2d3" s="none" />
    <R x={180} y={68} w={120} h={112} f={TPAL.waterSoft} s="none" />
    <P d="M180,232 V44 H300 V232" w={5} />
    <R x={182} y={180} w={116} h={36} f="url(#ter-cil-ac)" />
    <P d="M240,216 V262" w={9} s={TPAL.steelStroke} />
    <P d="M180,68 H300" s={TPAL.muted} dash="6 5" w={1.6} />
    <Cota x1={180} x2={300} y={33} t="80 mm" />
    <P d="M330,68 V180 M322,68 H338 M322,180 H338" s={TPAL.blueprint} w={1.8} />
    <T x={378} y={130} size={20} color={TPAL.blueprint}>90 mm</T>
    <T x={110} y={62} size={20} color={TPAL.warn}>cámara</T>
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [Carnot, null, null, CicloTriangulo, null, Cilindro, null, null, Frigorifica, null, Polideportivo, null, null];

export default function TermicosEjercicios() {
  return <ExerciseNotebook id="t2b-termicos" title="Motores térmicos. Circuitos frigoríficos" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as TERMICOS_T2B_EJERCICIOS };
