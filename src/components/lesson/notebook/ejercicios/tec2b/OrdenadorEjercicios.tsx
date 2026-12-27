"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { Etapa, Programa } from "../../tec2b/maquina";
import { P } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "¿ROM o RAM?",
    level: "basico",
    lesson: 3,
    statement: "Una lavadora con microprocesador guarda el programa de lavado, la temperatura que acaba de medir y los minutos que faltan. ¿Qué va en la ROM y qué en la RAM? ¿Qué se pierde si se va la luz?",
    steps: [
      { say: "El programa no cambia nunca y debe estar listo al encender: va en la ROM." },
      { say: "La temperatura y los minutos cambian todo el rato: van en la RAM, que se puede escribir." },
      { say: "Sin corriente, la RAM se borra y la ROM no: se pierden la temperatura y los minutos." },
    ],
    answer: "El programa, en la ROM; los otros dos, en la RAM, que es lo que se pierde",
  },
  {
    title: "Las líneas de dirección",
    level: "basico",
    lesson: 7,
    statement: "Un microprocesador tiene 16 líneas en su bus de direcciones y 8 en el de datos. ¿Cuánta memoria puede manejar? ¿Cuántas líneas necesita para 1 MB?",
    steps: [
      { tex: String.raw`2^{16} = 65\,536`, say: "Cada línea vale 0 o 1: calculamos cuántas direcciones distintas salen." },
      { tex: String.raw`\frac{65\,536}{1024} = 64\ \text{KB}`, say: "Cada una guarda 8 bits, que son un byte. Pasamos a KB." },
      { tex: String.raw`1\ \text{MB} = 2^{20}\ \text{bytes}`, say: "Para 1 MB hacen falta 20 líneas: 4 más multiplican la memoria por 16." },
    ],
    answer: "64 KB; 20 líneas",
  },
  {
    title: "Seguir un programa",
    level: "basico",
    lesson: 5,
    statement: "Un programa pone 1 en la variable A. Después repite 4 veces esta orden: A pasa a valer el doble de A más 1. ¿Cuánto vale A al final?",
    datos: true,
    steps: [
      { tex: String.raw`2 \cdot 1 + 1 = 3`, say: "Seguimos las órdenes una a una. Tras la primera vuelta, A vale 3." },
      { tex: String.raw`2 \cdot 3 + 1 = 7`, say: "Segunda vuelta: usamos el valor nuevo." },
      { tex: String.raw`2 \cdot 7 + 1 = 15`, say: "Tercera vuelta." },
      { tex: String.raw`2 \cdot 15 + 1 = 31`, say: "Cuarta vuelta, y termina.", note: "En binario son 1, 11, 111, 1111 y 11111: cada vuelta añade un 1.", fig: { from: 0 } },
    ],
    answer: "31",
  },
  {
    title: "La memoria de una imagen",
    level: "medio",
    lesson: 4,
    statement: "¿Cuánta memoria ocupa una imagen de 1024 por 768 puntos con 16 777 216 colores? ¿Cuántas caben en un CD de 700 MB?",
    steps: [
      { tex: String.raw`16\,777\,216 = 2^{24}`, say: "Buscamos cuántos bits hacen falta para tantos colores: 24, que son 3 bytes por punto." },
      { tex: String.raw`1024 \cdot 768 \cdot 3 = 2\,359\,296\ \text{bytes}`, say: "Multiplicamos los puntos por los bytes de cada uno." },
      { tex: String.raw`\frac{2\,359\,296}{1024 \cdot 1024} = 2{,}25\ \text{MB}`, say: "Lo pasamos a MB." },
      { tex: String.raw`\frac{700}{2{,}25} \approx 311`, say: "Dividimos la capacidad del CD.", note: "Comprimidas en JPG caben muchas más." },
    ],
    answer: "2,25 MB; 311 imágenes",
  },
  {
    title: "Escanear una foto",
    level: "medio",
    lesson: 4,
    statement: "Se escanea una foto de 14 por 10 cm a 600 puntos por pulgada y 24 bits de color. ¿Cuántos puntos tiene la imagen? ¿Cuántos MB ocupa? Una pulgada son 2,54 cm.",
    steps: [
      { tex: String.raw`\frac{14}{2{,}54} \cdot 600 \approx 3307 \qquad \frac{10}{2{,}54} \cdot 600 \approx 2362`, say: "Pasamos cada lado a pulgadas y multiplicamos por los puntos." },
      { tex: String.raw`3307 \cdot 2362 = 7\,811\,134`, say: "Son casi 8 millones de puntos." },
      { tex: String.raw`\frac{7\,811\,134 \cdot 3}{1024 \cdot 1024} \approx 22{,}3\ \text{MB}`, say: "Cada uno ocupa 3 bytes. Lo pasamos a MB." },
      { say: "A 300 puntos por pulgada ocuparía la cuarta parte: se reducen a la mitad los dos lados." },
    ],
    answer: "3307 por 2362 puntos; 22,3 MB",
  },
  {
    title: "Mandar un libro por un cable",
    level: "medio",
    lesson: 7,
    statement: "Se envían por un puerto serie, a 9600 bits por segundo, 100 páginas de 64 líneas con 80 caracteres. Cada carácter lleva 8 bits de datos, uno de inicio y uno de parada. ¿Cuánto tarda?",
    steps: [
      { tex: String.raw`100 \cdot 64 \cdot 80 = 512\,000`, say: "Contamos los caracteres." },
      { tex: String.raw`512\,000 \cdot 10 = 5\,120\,000\ \text{bits}`, say: "Cada uno ocupa 10 bits en el cable." },
      { tex: String.raw`t = \frac{5\,120\,000}{9600} \approx 533\ \text{s}`, say: "Dividimos entre la velocidad." },
      { tex: String.raw`\frac{533}{60} \approx 8{,}9\ \text{min}`, say: "Lo pasamos a minutos." },
    ],
    answer: "Casi 9 minutos",
  },
  {
    title: "Un archivo a trozos",
    level: "medio",
    lesson: 7,
    statement: "Un disco lee 10 MB por segundo y tarda 10 ms en colocarse sobre cada trozo de un archivo. ¿Cuánto tarda en leer uno de 5,5 MB partido en 5 trozos? ¿Y si estuviera en 500?",
    steps: [
      { tex: String.raw`\frac{5{,}5}{10} = 0{,}55\ \text{s}`, say: "Calculamos el tiempo de lectura: no depende de los trozos." },
      { tex: String.raw`5 \cdot 0{,}01 = 0{,}05\ \text{s} \quad \Rightarrow \quad t = 0{,}6\ \text{s}`, say: "Sumamos el tiempo de colocarse cinco veces." },
      { tex: String.raw`500 \cdot 0{,}01 = 5\ \text{s} \quad \Rightarrow \quad t = 5{,}55\ \text{s}`, say: "Con 500 trozos, casi todo el tiempo se va en colocarse.", note: "Para evitarlo se desfragmenta el disco. Los discos sin piezas móviles no tienen este problema." },
    ],
    answer: "0,6 s; con 500 trozos, 5,55 s",
  },
  {
    title: "Preguntar o esperar el aviso",
    level: "medio",
    lesson: 8,
    statement: "Un microprocesador pregunta a un teclado 1000 veces por segundo si hay una tecla pulsada, y cada pregunta le cuesta 20 microsegundos. ¿Qué parte de su tiempo gasta? Con interrupciones, atender una tecla cuesta 50 microsegundos y se pulsan 5 por segundo. ¿Cuánto gasta ahora?",
    steps: [
      { tex: String.raw`1000 \cdot 20 = 20\,000\ \mu\text{s}`, say: "Calculamos el tiempo que dedica a preguntar en cada segundo." },
      { tex: String.raw`\frac{20\,000}{1\,000\,000} = 0{,}02`, say: "Un segundo tiene un millón de microsegundos: gasta el 2 %." },
      { tex: String.raw`\frac{5 \cdot 50}{1\,000\,000} = 0{,}00025`, say: "Con interrupciones solo trabaja cuando hay una tecla." },
      { tex: String.raw`\frac{0{,}02}{0{,}00025} = 80`, say: "Comparamos: gasta 80 veces menos." },
    ],
    answer: "Un 2 %; con interrupciones, un 0,025 %",
  },
  {
    title: "Una barrera con autómata",
    level: "medio",
    lesson: 10,
    statement: "En un aparcamiento, la barrera sube (salida Y1) si llega un coche (entrada B1) y hay sitio (B2), o si el vigilante gira una llave (S1). En los tres casos, la emergencia S0 lo impide. Escribe la condición y la instrucción para el autómata.",
    steps: [
      { tex: String.raw`B_1 \cdot B_2 + S_1`, say: "Hay dos formas de subirla: coche y sitio, o la llave." },
      { tex: String.raw`Y_1 = \overline{S_0} \cdot (B_1 \cdot B_2 + S_1)`, say: "La emergencia afecta a todo: va fuera del paréntesis." },
      { say: "En el programa queda así: IF N S0 AND ( B1 AND B2 OR S1 ) THEN SET Y1." },
      { say: "Para cambiar la condición basta con cambiar el programa. En un control cableado habría que rehacer el cableado." },
    ],
    answer: "La barrera sube sin emergencia y con coche y sitio, o con la llave",
    answerTex: String.raw`Y_1 = \overline{S_0} \cdot (B_1 \cdot B_2 + S_1)`,
  },
  {
    title: "El Grafcet de dos cilindros",
    level: "reto",
    lesson: 12,
    statement: "Dibuja el Grafcet de esta secuencia: sale A, sale B, vuelve A y vuelve B. Los detectores a0 y a1 dicen si A está dentro o fuera; b0 y b1, lo mismo de B. Empieza con el pulsador de marcha.",
    steps: [
      { say: "La etapa 0 es la inicial, de espera: se dibuja con doble marco." },
      { say: "Al pulsar marcha pasa a la 1, en la que sale A. Termina cuando a1 avisa de que está fuera." },
      { say: "En la 2 sale B, hasta que avisa b1." },
      { say: "En la 3 vuelve A, hasta a0." },
      { say: "En la 4 vuelve B. Con b0 se cierra el ciclo y regresa a la etapa 0.", fig: { from: 0 } },
    ],
    answer: "Cinco etapas, de la 0 a la 4, separadas por marcha, a1, b1, a0 y b0",
  },
  {
    title: "Programar una secuencia",
    level: "reto",
    lesson: 13,
    statement: "Dos cilindros llevan electroválvulas con muelle: Y1 hace salir a A, e Y2, a B; al quitar la señal, vuelven. La secuencia es: sale A, sale B, vuelve B y vuelve A. Los detectores son a0, a1, b0 y b1. Escribe el programa por pasos.",
    steps: [
      { say: "Paso 1: con la marcha S1 y los dos cilindros dentro, activamos Y1. Sale A." },
      { say: "Paso 2: cuando a1 avisa, activamos Y2. Sale B. No tocamos Y1: con SET se mantiene." },
      { say: "Paso 3: cuando b1 avisa, desactivamos Y2 con RESET. Vuelve B." },
      { say: "Paso 4: cuando b0 avisa, desactivamos Y1. Vuelve A y el programa empieza de nuevo.", fig: { from: 0 } },
      { say: "Nos fijamos en que a1 sigue activo en el paso 3, pero no estorba: cada paso solo mira su propia condición." },
    ],
    answer: "Cuatro pasos: SET Y1, SET Y2, RESET Y2 y RESET Y1",
  },
];

const VALORES = ["3", "7", "15", "31"];
const Bucle = ({ beat }: { beat: number }) => (
  <Dibujo id="ord-buc" label="Programa con un bucle que se repite cuatro veces" h={200}>
    <Programa x={24} y={26} w={262} row={44} size={24} lineas={["A = 1", "repite 4 veces:", "A = 2 · A + 1"]} hot={beat > 0 ? 2 : 0} />
    <T x={384} y={62} size={21} color={TPAL.muted}>A vale</T>
    <T x={384} y={122} size={46} bold color={TPAL.accent}>{beat > 0 ? VALORES[Math.min(beat, 4) - 1] : "1"}</T>
  </Dibujo>
);

const ETAPAS = ["espera", "sale A", "sale B", "vuelve A", "vuelve B"];
const PASOS = ["marcha", "a1", "b1", "a0", "b0"];
const Grafcet = ({ beat }: { beat: number }) => (
  <Dibujo id="ord-gra" label="Grafcet que se completa etapa a etapa" h={330}>
    {ETAPAS.map((t, k) => beat > k && (
      <g key={t}>
        {k > 0 && <><P d={`M150,${26 + (k - 1) * 62 + 15} V${26 + k * 62 - 15} M138,${26 + k * 62 - 31} H162`} w={2.6} /><T x={170} y={26 + k * 62 - 24} size={19} color={TPAL.warn} anchor="start">{PASOS[k - 1]}</T></>}
        <Etapa x={150} y={26 + k * 62} num={k} text={t} inicial={k === 0} on={beat === k + 1} size={20} />
      </g>
    ))}
    {beat >= 5 && <><P d="M150,289 V312 H80 V26 H135 M138,301 H162 M126,20 L135,26 L126,32" w={2.6} /><T x={170} y={312} size={19} color={TPAL.warn} anchor="start">b0</T></>}
  </Dibujo>
);

const LINEAS = ["IF S1 AND a0 AND b0 THEN SET Y1", "IF a1 THEN SET Y2", "IF b1 THEN RESET Y2", "IF b0 THEN RESET Y1"];
const PorPasos = ({ beat }: { beat: number }) => (
  <Dibujo id="ord-pas" label="Programa de cuatro pasos" h={210}>
    {beat < 1 ? <T x={240} y={110} size={24} color={TPAL.muted}>programa por pasos</T> : <Programa x={18} y={16} w={444} row={42} size={18} lineas={LINEAS.slice(0, Math.min(beat, 4))} hot={beat - 1} />}
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [null, null, Bucle, null, null, null, null, null, null, Grafcet, PorPasos];

export default function OrdenadorEjercicios() {
  return <ExerciseNotebook id="t2b-ordenador" title="El ordenador y el microprocesador" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ORDENADOR_T2B_EJERCICIOS };
