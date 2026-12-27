"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { ACEITE, Embolo } from "../../tec2b/fluidos";
import { P, R } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Lo que pesa el aceite",
    level: "basico",
    lesson: 1,
    statement: "Un depósito tiene 900 L de aceite de densidad 0,9 kg/L. ¿Qué masa de aceite hay? ¿Qué presión hace sobre el fondo, si el nivel está a 1,2 m?",
    steps: [
      { tex: String.raw`m = d \cdot V = 0{,}9 \cdot 900 = 810\ \text{kg}`, say: "Despejamos la masa de la densidad." },
      { tex: String.raw`p = d \cdot g \cdot h = 900 \cdot 9{,}8 \cdot 1{,}2 \approx 10\,584\ \text{Pa}`, say: "La presión depende de la altura, no de la cantidad de aceite." },
      { tex: String.raw`p \approx 0{,}106\ \text{bar}`, say: "La pasamos a bar: es muy pequeña al lado de los 100 o 200 de un circuito." },
    ],
    answer: "810 kg; 0,106 bar",
  },
  {
    title: "Subir un coche con una mano",
    level: "basico",
    lesson: 4,
    statement: "En un gato hidráulico, el émbolo pequeño tiene 2 cm² y el grande, 100 cm². Se empuja el pequeño con 240 N. ¿Qué fuerza hace el grande? ¿Cuánto sube si el pequeño baja 20 cm?",
    datos: true,
    steps: [
      { tex: String.raw`\frac{F_1}{S_1} = \frac{F_2}{S_2}`, say: "Por el principio de Pascal, la presión es la misma en los dos émbolos." },
      { tex: String.raw`F_2 = 240 \cdot \frac{100}{2} = 12\,000\ \text{N}`, say: "Despejamos: la fuerza se multiplica por 50." },
      { tex: String.raw`l_2 = \frac{S_1 \cdot l_1}{S_2} = \frac{2 \cdot 20}{100} = 0{,}4\ \text{cm}`, say: "El aceite que sale de un lado entra en el otro: el recorrido se divide entre 50.", note: "El trabajo es el mismo en los dos lados: se gana fuerza y se pierde recorrido." },
    ],
    answer: "12 000 N; sube 0,4 cm",
  },
  {
    title: "Un estrechamiento",
    level: "basico",
    lesson: 5,
    statement: "Por un tubo de 40 mm de diámetro pasa aceite a 1 m/s. El tubo se estrecha a 20 mm. ¿A qué velocidad va ahora?",
    steps: [
      { tex: String.raw`S_1 \cdot v_1 = S_2 \cdot v_2`, say: "El caudal es el mismo en los dos tramos." },
      { tex: String.raw`v_2 = v_1 \cdot \left(\frac{D_1}{D_2}\right)^2 = 1 \cdot \left(\frac{40}{20}\right)^2 = 4\ \text{m/s}`, say: "La sección depende del diámetro al cuadrado: con la mitad de diámetro, va cuatro veces más rápido." },
    ],
    answer: "4 m/s",
  },
  {
    title: "La potencia de una bomba",
    level: "basico",
    lesson: 6,
    statement: "Una bomba da 30 L/min a 100 bar con un rendimiento del 80 %. ¿Qué potencia necesita su motor?",
    steps: [
      { tex: String.raw`P = \frac{p \cdot Q}{600 \cdot \eta}`, say: "Usamos la fórmula con la presión en bar, el caudal en L/min y la potencia en kW." },
      { tex: String.raw`P = \frac{100 \cdot 30}{600 \cdot 0{,}8} = 6{,}25\ \text{kW}`, say: "Sustituimos." },
    ],
    answer: "6,25 kW",
  },
  {
    title: "¿Flujo ordenado o con remolinos?",
    level: "medio",
    lesson: 3,
    statement: "Por un tubo de 20 mm circula aceite a 3 m/s. Su viscosidad cinemática es de 40 mm²/s. ¿Es laminar el flujo? ¿A qué velocidad deja de serlo? Límite: 2300.",
    steps: [
      { tex: String.raw`Re = \frac{v \cdot D}{\nu} = \frac{3000 \cdot 20}{40} = 1500`, say: "Calculamos el número de Reynolds, todo en milímetros." },
      { say: "Es menor que 2300: el flujo es laminar, con pocas pérdidas." },
      { tex: String.raw`v = \frac{2300 \cdot 40}{20} = 4600\ \text{mm/s}`, say: "Despejamos la velocidad que da justo el límite." },
    ],
    answer: "Es laminar (1500); lo es hasta 4,6 m/s",
  },
  {
    title: "Elegir el cilindro",
    level: "medio",
    lesson: 9,
    statement: "Un cilindro debe levantar 2000 kg con aceite a 120 bar y pierde un 10 % por rozamiento. ¿Qué diámetro necesita? Los normalizados son 40, 50, 63 y 80 mm.",
    steps: [
      { tex: String.raw`F = 2000 \cdot 9{,}8 = 19\,600\ \text{N}`, say: "Calculamos el peso." },
      { tex: String.raw`F_t = \frac{19\,600}{0{,}9} \approx 21\,778\ \text{N}`, say: "La fuerza teórica tiene que ser mayor, para compensar el rozamiento." },
      { tex: String.raw`S = \frac{F_t}{p} = \frac{21\,778}{1200} \approx 18{,}15\ \text{cm}^2`, say: "Hallamos la superficie: 120 bar son 1200 N/cm²." },
      { tex: String.raw`D = \sqrt{\frac{4 \cdot 18{,}15}{\pi}} \approx 4{,}81\ \text{cm}`, say: "Calculamos el diámetro y tomamos el siguiente normalizado." },
    ],
    answer: "48,1 mm; se elige el de 50 mm",
  },
  {
    title: "Sale despacio, vuelve deprisa",
    level: "medio",
    lesson: 9,
    statement: "A un cilindro de doble efecto le llegan 30 L/min. Su émbolo tiene 63 mm y su vástago, 45 mm. ¿A qué velocidad sale? ¿Y a cuál vuelve?",
    datos: true,
    steps: [
      { tex: String.raw`Q = \frac{30\,000}{60} = 500\ \text{cm}^3/\text{s}`, say: "Pasamos el caudal a centímetros cúbicos por segundo." },
      { tex: String.raw`S = \frac{\pi \cdot 6{,}3^2}{4} \approx 31{,}2 \qquad S' = \frac{\pi\,(6{,}3^2 - 4{,}5^2)}{4} \approx 15{,}3\ \text{cm}^2`, say: "Calculamos la superficie de cada lado." },
      { tex: String.raw`v_a = \frac{500}{31{,}2} \approx 16\ \text{cm/s}`, say: "Al salir, el aceite llena todo el émbolo." },
      { tex: String.raw`v_r = \frac{500}{15{,}3} \approx 32{,}7\ \text{cm/s}`, say: "Al volver llena la mitad de espacio: va el doble de rápido.", note: "En una prensa interesa: baja con fuerza y vuelve sin perder tiempo." },
    ],
    answer: "Sale a 16 cm/s y vuelve a 32,7 cm/s",
  },
  {
    title: "Hasta dónde sube el chorro",
    level: "medio",
    lesson: 6,
    statement: "¿Hasta qué altura puede subir una bomba de 30 bar un aceite de 900 kg/m³? ¿Y agua? No cuentes las pérdidas.",
    steps: [
      { tex: String.raw`h = \frac{p}{d \cdot g}`, say: "Toda la presión se emplea en sostener la columna de líquido." },
      { tex: String.raw`h = \frac{30 \cdot 10^5}{900 \cdot 9{,}8} \approx 340\ \text{m}`, say: "Sustituimos los datos del aceite." },
      { tex: String.raw`h = \frac{30 \cdot 10^5}{1000 \cdot 9{,}8} \approx 306\ \text{m}`, say: "Con el agua, más densa, la altura es menor." },
    ],
    answer: "340 m con aceite; 306 m con agua",
  },
  {
    title: "El ascensor en invierno",
    level: "medio",
    lesson: 2,
    statement: "Un ascensor hidráulico baja más despacio en las mañanas frías de invierno, aunque la válvula se abre igual. ¿Por qué? ¿Qué aceite conviene?",
    steps: [
      { say: "Al bajar, el peso de la cabina empuja el aceite del cilindro hacia el depósito a través de una válvula." },
      { say: "Con frío, el aceite es más viscoso: le cuesta más pasar y la cabina baja más despacio." },
      { say: "Conviene un aceite cuya viscosidad cambie poco con la temperatura: uno con índice de viscosidad alto." },
    ],
    answer: "El frío hace más viscoso el aceite; conviene un índice de viscosidad alto",
  },
  {
    title: "Una prensa a palanca",
    level: "reto",
    lesson: 4,
    statement: "Una prensa manual tiene un émbolo pequeño de 10 mm de diámetro y 40 mm de carrera, y uno grande de 60 mm. Hay que hacer 36 000 N y subir el grande 2 cm. ¿Qué fuerza se aplica al pequeño? ¿Cuántas emboladas hacen falta?",
    steps: [
      { tex: String.raw`\frac{S_2}{S_1} = \left(\frac{60}{10}\right)^2 = 36`, say: "Las superficies guardan la relación de los diámetros al cuadrado." },
      { tex: String.raw`F_1 = \frac{36\,000}{36} = 1000\ \text{N}`, say: "La fuerza se divide entre 36.", note: "Con una palanca de brazos 1 a 5, la mano solo hace 200 N." },
      { tex: String.raw`l_1 = 36 \cdot 20 = 720\ \text{mm}`, say: "El recorrido total del pequeño se multiplica por 36." },
      { tex: String.raw`\frac{720}{40} = 18`, say: "Lo dividimos entre la carrera de una embolada." },
    ],
    answer: "1000 N; 18 emboladas",
  },
  {
    title: "La presión cambia con la velocidad",
    level: "reto",
    lesson: 5,
    statement: "Por un tubo horizontal de 80 mm circula agua a 4 bar y 5 m/s. Se estrecha hasta que la presión baja a 2 bar. ¿Qué velocidad lleva ahí? ¿Qué diámetro tiene?",
    datos: true,
    steps: [
      { tex: String.raw`p_1 + \frac{1}{2}\,d\,v_1^2 = p_2 + \frac{1}{2}\,d\,v_2^2`, say: "Aplicamos Bernoulli. El tubo es horizontal y la altura se simplifica." },
      { tex: String.raw`v_2^2 = v_1^2 + \frac{2\,(p_1 - p_2)}{d} = 25 + \frac{2 \cdot 200\,000}{1000} = 425`, say: "Despejamos el cuadrado de la velocidad, con las presiones en pascales." },
      { tex: String.raw`v_2 = \sqrt{425} \approx 20{,}6\ \text{m/s}`, say: "Hacemos la raíz." },
      { tex: String.raw`D_2 = D_1 \cdot \sqrt{\frac{v_1}{v_2}} = 80 \cdot \sqrt{\frac{5}{20{,}6}} \approx 39{,}4\ \text{mm}`, say: "El caudal es el mismo: de ahí sale el diámetro.", fig: { from: 0 } },
    ],
    answer: "20,6 m/s; 39,4 mm",
  },
  {
    title: "Lo que se pierde por el camino",
    level: "reto",
    lesson: 6,
    statement: "Una bomba envía 30 L/min de aceite de 900 kg/m³ por 20 m de tubo de 16 mm. El coeficiente de rozamiento es 0,04. ¿Cuánta presión se pierde? ¿Cuánta potencia?",
    steps: [
      { tex: String.raw`v = \frac{Q}{S} = \frac{0{,}0005}{\pi \cdot 0{,}008^2} \approx 2{,}49\ \text{m/s}`, say: "Calculamos la velocidad, con el caudal en metros cúbicos por segundo." },
      { tex: String.raw`h_f = \psi \cdot \frac{l}{D} \cdot \frac{v^2}{2g} = 0{,}04 \cdot \frac{20}{0{,}016} \cdot \frac{2{,}49^2}{19{,}6} \approx 15{,}8\ \text{m}`, say: "Calculamos la pérdida de carga, en metros de aceite." },
      { tex: String.raw`p = d \cdot g \cdot h_f = 900 \cdot 9{,}8 \cdot 15{,}8 \approx 139\,000\ \text{Pa}`, say: "La pasamos a presión: son 1,39 bar." },
      { tex: String.raw`P = p \cdot Q = 139\,000 \cdot 0{,}0005 \approx 70\ \text{W}`, say: "Multiplicamos por el caudal.", note: "Esa potencia calienta el aceite. Con un tubo más ancho baja muchísimo." },
    ],
    answer: "1,39 bar; unos 70 W",
  },
];

const Gato = () => (
  <Dibujo id="hid-gat" label="Gato hidráulico con un émbolo de 2 centímetros cuadrados y otro de 100" h={260}>
    <path d="M70,110 V226 H400 V126 H250 V190 H106 V110 Z" fill={ACEITE} />
    <P d="M70,80 V226 H400 V80 M106,80 V190 H250 V80" s={TPAL.steelStroke} w={4} />
    <R x={72} y={96} w={32} h={16} f="url(#hid-gat-ac)" /><R x={252} y={112} w={146} h={18} f="url(#hid-gat-ac)" />
    <Flecha x1={88} y1={36} x2={88} y2={92} color={TPAL.warn} width={5} head={11} />
    <T x={136} y={58} size={21} bold color={TPAL.warn}>240 N</T>
    <Flecha x1={325} y1={108} x2={325} y2={42} color={TPAL.ok} width={5} head={11} />
    <T x={356} y={66} size={21} bold color={TPAL.ok}>F2</T>
    <T x={88} y={250} size={20} color={TPAL.blueprint}>2 cm²</T><T x={325} y={250} size={20} color={TPAL.blueprint}>100 cm²</T>
  </Dibujo>
);

const Diferencial = () => (
  <Dibujo id="hid-dif" label="Cilindro con émbolo de 63 milímetros y vástago de 45" h={200}>
    <Embolo x={120} y={44} w={200} h={98} pos={0.4} tras={ACEITE} rod={68} />
    <P d="M100,44 V142 M92,44 H108 M92,142 H108" s={TPAL.blueprint} w={1.8} />
    <T x={54} y={98} size={21} color={TPAL.blueprint}>63 mm</T>
    <T x={420} y={46} size={21} color={TPAL.blueprint}>45 mm</T>
    <Flecha x1={140} y1={184} x2={140} y2={146} color={TPAL.warn} width={4} head={10} />
    <T x={208} y={182} size={20} bold color={TPAL.warn}>30 L/min</T>
  </Dibujo>
);

const Venturi = ({ beat }: { beat: number }) => (
  <Dibujo id="hid-ven" label="Tubo horizontal de 80 milímetros que se estrecha" h={210}>
    <path d="M30,50 H200 L260,75 H450 V125 H260 L200,150 H30 Z" fill={TPAL.waterSoft} />
    <P d="M30,50 H200 L260,75 H450 M30,150 H200 L260,125 H450" s={TPAL.steelStroke} w={4} />
    <Flecha x1={70} y1={100} x2={120} y2={100} color={TPAL.water} width={5} head={11} />
    <Flecha x1={290} y1={100} x2={410} y2={100} color={TPAL.water} width={5} head={11} />
    <T x={110} y={82} size={20} bold color={TPAL.water}>5 m/s</T>
    {beat >= 3 && <T x={350} y={62} size={20} bold color={TPAL.water}>20,6 m/s</T>}
    <T x={110} y={184} size={21} bold>4 bar; 80 mm</T><T x={350} y={184} size={21} bold>{beat >= 4 ? "2 bar; 39,4 mm" : "2 bar"}</T>
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [null, Gato, null, null, null, null, Diferencial, null, null, null, Venturi, null];

export default function HidraulicaEjercicios() {
  return <ExerciseNotebook id="t2b-hidraulica" title="Automatismos oleohidráulicos" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as HIDRAULICA_T2B_EJERCICIOS };
