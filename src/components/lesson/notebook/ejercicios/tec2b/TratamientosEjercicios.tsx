"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { BCC, Celda, FCC } from "../../tec2b/piezas";
import { P, R } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Una lima que se parte",
    level: "basico",
    lesson: 3,
    statement: "Una lima recién templada está muy dura, pero se parte al caer al suelo. ¿Qué tratamiento le falta?",
    steps: [
      { say: "Pensamos en lo que hace el temple: forma martensita, muy dura, pero frágil y llena de tensiones internas." },
      { say: "Buscamos un tratamiento que quite tensiones sin perder casi dureza: el revenido." },
      { say: "Se calienta la lima por debajo de 723 °C y se deja enfriar.", note: "Para una lima basta con unos 200 °C. Cuanto más se calienta, más tenaz y menos dura queda." },
    ],
    answer: "Un revenido",
  },
  {
    title: "Los dientes de un engranaje",
    level: "basico",
    lesson: 4,
    statement: "Un engranaje de acero con poco carbono debe tener dientes duros por fuera, para no gastarse, y un interior tenaz, para aguantar golpes. ¿Cómo se consigue?",
    steps: [
      { say: "Con poco carbono, el acero apenas endurece al templarlo: el interior quedará tenaz, como queremos." },
      { say: "Falta carbono en la superficie. Se lo añadimos calentando la pieza en un medio rico en carbono: es la cementación." },
      { say: "Después la templamos: solo endurece la capa que ha ganado carbono." },
    ],
    answer: "Cementación y, después, temple",
  },
  {
    title: "Una pila de hierro y cobre",
    level: "basico",
    lesson: 5,
    statement: "Se unen un electrodo de hierro (−0,44 V) y uno de cobre (+0,34 V), cada uno en una disolución 1 M de sus iones. ¿Cuál se corroe? ¿Qué tensión da la pila?",
    datos: true,
    steps: [
      { say: "Se corroe el de potencial más bajo, el hierro: es el ánodo." },
      { tex: String.raw`\mathrm{Fe} \to \mathrm{Fe}^{2+} + 2e^{-}`, say: "El hierro pierde electrones y pasa a la disolución." },
      { tex: String.raw`\mathrm{Cu}^{2+} + 2e^{-} \to \mathrm{Cu}`, say: "En el cobre, los iones los recogen y se depositan." },
      { tex: String.raw`E = 0{,}34 - (-0{,}44) = 0{,}78\ \text{V}`, say: "La tensión es la diferencia entre los dos potenciales." },
    ],
    answer: "Se corroe el hierro; 0,78 V",
  },
  {
    title: "El tubo del calentador",
    level: "basico",
    lesson: 7,
    statement: "Un fontanero une el tubo de cobre de un calentador directamente al tubo de acero del agua. A los pocos meses hay una fuga. ¿Dónde? ¿Cómo se evita?",
    datos: true,
    steps: [
      { say: "Dos metales distintos en contacto y con agua forman una pila: es corrosión galvánica." },
      { tex: String.raw`-0{,}44\ \text{V} < 0{,}34\ \text{V}`, say: "Comparamos los potenciales del hierro y del cobre: el acero es el ánodo." },
      { say: "Se perfora el acero, justo al lado de la unión.", fig: { from: 0 } },
      { say: "Para evitarlo, cortamos el paso de corriente con un manguito aislante entre los dos tubos." },
    ],
    answer: "En el acero, junto a la unión; se evita con un manguito aislante",
  },
  {
    title: "Una pieza demasiado gruesa",
    level: "medio",
    lesson: 2,
    statement: "Un eje de 100 mm de acero al carbono se templa en agua. La superficie queda en 60 HRC y el centro, en 25 HRC. ¿Por qué? ¿Qué acero elegirías para que endurezca hasta el centro?",
    steps: [
      { say: "Comparamos las velocidades de enfriamiento: la superficie toca el agua; el calor del centro tarda mucho en salir." },
      { say: "Fuera se supera la velocidad crítica y se forma martensita. Dentro no: sale perlita, más blanda." },
      { say: "Necesitamos un acero con velocidad crítica más baja: uno aleado con cromo, níquel o molibdeno.", note: "Se dice que tiene más templabilidad. No es más duro en la superficie: es duro hasta más adentro." },
      { say: "Además podrá templarse en aceite, con menos riesgo de grietas." },
    ],
    answer: "El centro se enfría despacio; hace falta un acero aleado",
  },
  {
    title: "Cuando se cambian los papeles",
    level: "medio",
    lesson: 6,
    statement: String.raw`Una pila tiene un electrodo de níquel (−0,25 V) en una disolución 1 M y otro de estaño (−0,14 V) en una disolución $10^{-5}$ M. Los dos iones tienen valencia 2. ¿Cuál se corroe?`,
    steps: [
      { tex: String.raw`E = E_0 + \frac{0{,}0592}{n}\,\log C`, say: "Usamos la ley de Nernst: con pocos iones, el potencial baja." },
      { tex: String.raw`E_{Ni} = -0{,}25\ \text{V}`, say: "El del níquel no cambia: a 1 M, el logaritmo vale cero." },
      { tex: String.raw`E_{Sn} = -0{,}14 + 0{,}0296 \cdot (-5) = -0{,}288\ \text{V}`, say: "Calculamos el del estaño." },
      { tex: String.raw`E = -0{,}25 - (-0{,}288) = 0{,}038\ \text{V}`, say: "Ahora el estaño tiene el potencial más bajo, y es él quien se corroe.", note: "Con las dos disoluciones a 1 M se corroería el níquel." },
    ],
    answer: "El estaño; la pila da 0,038 V",
  },
  {
    title: "Cincar unas chapas",
    level: "medio",
    lesson: 6,
    statement: "Se quiere cubrir una superficie de acero de 4 m² con una capa de cinc de 0,02 mm en 2 horas. ¿Qué intensidad hace falta? Cinc: densidad, 7,13 g/cm³; masa atómica, 65,38; valencia, 2. Constante de Faraday: 96 500 C/mol.",
    steps: [
      { tex: String.raw`V = 40\,000 \cdot 0{,}002 = 80\ \text{cm}^3`, say: "Calculamos el volumen de la capa, todo en centímetros." },
      { tex: String.raw`m = 7{,}13 \cdot 80 = 570{,}4\ \text{g}`, say: "Lo pasamos a masa con la densidad." },
      { tex: String.raw`I = \frac{m \cdot n \cdot F}{M \cdot t}`, say: "Despejamos la intensidad de la ley de Faraday." },
      { tex: String.raw`I = \frac{570{,}4 \cdot 2 \cdot 96\,500}{65{,}38 \cdot 7200} \approx 234\ \text{A}`, say: "Sustituimos, con el tiempo en segundos." },
    ],
    answer: "Unos 234 A",
  },
  {
    title: "¿Protege su óxido?",
    level: "medio",
    lesson: 8,
    statement: String.raw`Compara el volumen del óxido con el del metal que lo forma en el aluminio ($\mathrm{Al_2O_3}$; 4 g/cm³) y en el magnesio ($\mathrm{MgO}$; 3,58 g/cm³). ¿En cuál forma una capa protectora? Metales: Al, 27 g/mol y 2,7 g/cm³; Mg, 24,3 g/mol y 1,74 g/cm³. Oxígeno, 16.`,
    steps: [
      { tex: String.raw`r = \frac{M_{ox} \cdot d_m}{n \cdot M_m \cdot d_{ox}}`, say: "Escribimos la relación de volúmenes: n son los átomos de metal que hay en cada molécula de óxido." },
      { tex: String.raw`r_{Al} = \frac{102 \cdot 2{,}7}{2 \cdot 27 \cdot 4} = 1{,}275`, say: "En el aluminio, el óxido ocupa algo más que el metal: lo cubre bien." },
      { tex: String.raw`r_{Mg} = \frac{40{,}3 \cdot 1{,}74}{24{,}3 \cdot 3{,}58} \approx 0{,}81`, say: "En el magnesio ocupa menos: no llega a cubrirlo y quedan huecos." },
    ],
    answer: "En el aluminio (1,275); en el magnesio (0,81), no",
  },
  {
    title: "El acero crece al enfriarse",
    level: "reto",
    lesson: 1,
    statement: "Al enfriarse, el hierro pasa de red FCC, con 4 átomos por celda, a red BCC, con 2. Si el radio r de los átomos no cambia, ¿qué porcentaje aumenta su volumen?",
    datos: true,
    steps: [
      { tex: String.raw`a_F = \frac{4r}{\sqrt{2}} \qquad a_B = \frac{4r}{\sqrt{3}}`, say: "En la FCC los átomos se tocan en la diagonal de la cara; en la BCC, en la del cubo. De ahí salen los lados." },
      { tex: String.raw`V_F = \frac{a_F^3}{4} \approx 5{,}66\,r^3`, say: "Dividimos el volumen de la celda FCC entre sus 4 átomos." },
      { tex: String.raw`V_B = \frac{a_B^3}{2} \approx 6{,}16\,r^3`, say: "Hacemos lo mismo con la BCC y sus 2 átomos." },
      { tex: String.raw`\frac{6{,}16 - 5{,}66}{5{,}66} \approx 0{,}088`, say: "Comparamos los dos volúmenes.", note: "Este aumento repentino es una de las causas de que las piezas se agrieten en el temple." },
    ],
    answer: "Cerca de un 9 %",
  },
  {
    title: "El grosor del óxido",
    level: "reto",
    lesson: 8,
    statement: String.raw`En una chapa de 2 m² se oxida una capa de hierro de 0,03 mm y se convierte en $\mathrm{Fe_2O_3}$. ¿Qué masa de óxido se forma? ¿Qué grosor tiene? Hierro: 55,85 g/mol y 7,87 g/cm³. Óxido: 159,7 g/mol y 5,3 g/cm³.`,
    steps: [
      { tex: String.raw`m_{Fe} = 7{,}87 \cdot 20\,000 \cdot 0{,}003 = 472{,}2\ \text{g}`, say: "Calculamos la masa de hierro oxidado: densidad por superficie y por espesor, en centímetros." },
      { tex: String.raw`n_{Fe} = \frac{472{,}2}{55{,}85} \approx 8{,}455\ \text{mol}`, say: "La pasamos a moles." },
      { tex: String.raw`m_{ox} = \frac{8{,}455}{2} \cdot 159{,}7 \approx 675\ \text{g}`, say: "Cada molécula de óxido lleva 2 átomos de hierro: hay la mitad de moles de óxido." },
      { tex: String.raw`e = \frac{675}{5{,}3 \cdot 20\,000} \approx 0{,}0064\ \text{cm} = 0{,}064\ \text{mm}`, say: "Dividimos el volumen de óxido entre la superficie.", note: "El óxido es más del doble de grueso que el hierro perdido: por eso levanta la pintura." },
    ],
    answer: "675 g de óxido, con 0,064 mm de grosor",
  },
  {
    title: "Una oxidación cada vez más lenta",
    level: "reto",
    lesson: 8,
    statement: String.raw`La capa de óxido de un acero crece según $y = \sqrt{k\,t}$. A las 2500 horas mide 1 mm. ¿Cuándo medirá 3 mm?`,
    steps: [
      { tex: String.raw`k = \frac{y^2}{t} = \frac{1^2}{2500} = 0{,}0004\ \text{mm}^2/\text{h}`, say: "Despejamos la constante con el dato que tenemos." },
      { tex: String.raw`t = \frac{y^2}{k} = \frac{3^2}{0{,}0004} = 22\,500\ \text{h}`, say: "Despejamos el tiempo para 3 mm." },
      { tex: String.raw`\frac{22\,500}{8760} \approx 2{,}6\ \text{años}`, say: "Lo pasamos a años." },
      { say: "Para triplicar la capa hace falta nueve veces más tiempo: el propio óxido frena el paso del oxígeno." },
    ],
    answer: "A las 22 500 horas, unos 2,6 años",
  },
];

function Pila() {
  return (
    <Dibujo id="tra-pil" label="Pila con un electrodo de hierro y otro de cobre unidos por un cable" h={258}>
      {[0, 1].map((k) => (
        <g key={k}>
          <path d={`M${50 + k * 210},120 H${220 + k * 210} V222 H${50 + k * 210} Z`} fill={k ? "#dbeafe" : TPAL.okSoft} />
          <P d={`M${50 + k * 210},100 V222 H${220 + k * 210} V100`} s={TPAL.steelStroke} />
          <R x={117 + k * 210} y={70} w={36} h={124} f={k ? TPAL.copperMid : "url(#tra-pil-ac)"} s={k ? TPAL.copperDark : TPAL.steelStroke} />
          <T x={135 + k * 210} y={244} size={20} bold>{k ? "cobre; +0,34 V" : "hierro; −0,44 V"}</T>
        </g>
      ))}
      <R x={220} y={150} w={40} h={40} f={TPAL.stoneLight} s={TPAL.stoneStroke} />
      <P d="M135,70 V36 H345 V70" w={3} />
      <Flecha x1={200} y1={24} x2={280} y2={24} color={TPAL.warn} width={3} head={8} />
      <T x={308} y={28} size={18} color={TPAL.warn}>e−</T>
    </Dibujo>
  );
}

function Tubos({ beat }: { beat: number }) {
  return (
    <Dibujo id="tra-tub" label="Tubo de cobre unido a uno de acero" h={190}>
      <R x={40} y={64} w={200} h={56} f={TPAL.copperMid} s={TPAL.copperDark} />
      <R x={240} y={64} w={200} h={56} f="url(#tra-tub-ac)" />
      <T x={130} y={150} size={21} bold color={TPAL.copperDark}>cobre</T>
      <T x={350} y={150} size={21} bold color={TPAL.steelStroke}>acero</T>
      <P d="M240,58 V126" w={4} />
      {beat >= 3 && (
        <g>
          <path d="M250,120 q8,-22 18,-14 q12,-10 20,14 Z" fill={TPAL.warn} />
          <T x={276} y={44} size={20} bold color={TPAL.warn}>se perfora aquí</T>
        </g>
      )}
    </Dibujo>
  );
}

const Redes = () => (
  <Dibujo id="tra-red" label="Celda cúbica centrada en las caras y celda cúbica centrada en el cuerpo" h={240}>
    <Celda x={60} y={184} s={110} groups={FCC} r={10} />
    <Celda x={290} y={184} s={110} groups={BCC} r={10} />
    <T x={132} y={226} size={21} bold color={TPAL.blueprint}>FCC: 4 átomos</T>
    <T x={362} y={226} size={21} bold color={TPAL.blueprint}>BCC: 2 átomos</T>
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [null, null, Pila, Tubos, null, null, null, null, Redes, null, null];

export default function TratamientosEjercicios() {
  return <ExerciseNotebook id="t2b-tratamientos" title="Tratamientos térmicos y superficiales. Corrosión" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as TRATAMIENTOS_T2B_EJERCICIOS };
