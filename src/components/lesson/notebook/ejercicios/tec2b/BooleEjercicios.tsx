"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { Karnaugh, Puerta } from "../../tec2b/logica";
import { P } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 12 Circuitos combinacionales. Álgebra de Boole: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De binario a decimal y al revés",
    level: "basico",
    lesson: 2,
    statement: "Pasa el número binario 101101 a decimal y el decimal 77 a binario.",
    steps: [
      { tex: String.raw`101101_2 = 32 + 8 + 4 + 1 = 45`, say: "Sumamos los pesos de las cifras que valen 1. De derecha a izquierda son 1, 2, 4, 8, 16 y 32." },
      { tex: String.raw`77 = 64 + 8 + 4 + 1`, say: "Al revés: buscamos qué potencias de dos suman 77, empezando por la mayor que cabe." },
      { tex: String.raw`77 = 1001101_2`, say: "Ponemos un 1 en cada una de ellas y un 0 en las demás." },
    ],
    answer: "45; 1001101",
  },
  {
    title: "Un número largo, en hexadecimal",
    level: "basico",
    lesson: 3,
    statement: "Escribe en hexadecimal el número binario 1110001001010101. ¿Cuánto vale en decimal?",
    steps: [
      { tex: String.raw`1110 \quad 0010 \quad 0101 \quad 0101`, say: "Separamos las cifras de cuatro en cuatro, desde la derecha." },
      { tex: String.raw`\mathrm{E} \quad 2 \quad 5 \quad 5`, say: "Cada grupo es una cifra hexadecimal. El 1110 vale 14, que se escribe E." },
      { tex: String.raw`14 \cdot 4096 + 2 \cdot 256 + 5 \cdot 16 + 5 = 57\,941`, say: "Sumamos cada cifra por su peso, que es una potencia de 16." },
    ],
    answer: "E255 en hexadecimal; 57 941 en decimal",
  },
  {
    title: "Cuentas en binario",
    level: "basico",
    lesson: 13,
    statement: "Calcula en binario 10010 + 1001 y 110011 − 1011. Comprueba los resultados en decimal.",
    steps: [
      { tex: String.raw`10010_2 + 1001_2 = 11011_2`, say: "Sumamos columna a columna: aquí nunca coinciden dos unos, así que no nos llevamos nada." },
      { tex: String.raw`18 + 9 = 27`, say: "Comprobamos en decimal: 11011 es 27." },
      { tex: String.raw`110011_2 - 1011_2 = 101000_2`, say: "Restamos. En la cuarta columna, a 0 le quitamos 1: pedimos una a la siguiente." },
      { tex: String.raw`51 - 11 = 40`, say: "Comprobamos: 101000 es 40." },
    ],
    answer: "11011 y 101000",
  },
  {
    title: "El aviso del cinturón",
    level: "basico",
    lesson: 5,
    statement: "En un coche, un piloto S se enciende si el contacto está dado (c = 1) y además hay una puerta abierta (b = 1) o el cinturón está suelto (a = 1). Escribe la función. ¿Qué puertas lógicas hacen falta?",
    steps: [
      { tex: String.raw`b + a`, say: "Puerta abierta o cinturón suelto: es una suma lógica." },
      { tex: String.raw`S = c \cdot (b + a)`, say: "Además tiene que estar dado el contacto: multiplicamos." },
      { say: "Necesitamos una puerta OR para la suma y una AND para el producto.", fig: { from: 0 } },
    ],
    answer: "S = c · (b + a); una OR y una AND",
  },
  {
    title: "Simplificar con teoremas",
    level: "medio",
    lesson: 6,
    statement: String.raw`Simplifica $S = \overline{\overline{a} + b} + a \cdot b$ con los teoremas del álgebra de Boole.`,
    steps: [
      { tex: String.raw`\overline{\overline{a} + b} = a \cdot \overline{b}`, say: "Aplicamos Morgan: al negar una suma sale el producto de los negados. El doble negado de a es a." },
      { tex: String.raw`S = a \cdot \overline{b} + a \cdot b`, say: "Lo ponemos en la expresión." },
      { tex: String.raw`S = a \cdot (\overline{b} + b)`, say: "Sacamos factor común." },
      { tex: String.raw`S = a \cdot 1 = a`, say: "Una variable o su negada siempre vale 1." },
    ],
    answer: "S = a",
  },
  {
    title: "Una condición con dos casos",
    level: "medio",
    lesson: 9,
    statement: "Un circuito de tres entradas, c, b y a, debe dar 1 cuando c y b valen 1, o cuando b y a valen 0. ¿En qué filas de la tabla sale 1? Halla la función más sencilla.",
    steps: [
      { tex: String.raw`c = b = 1 \colon\ 110,\ 111 \qquad b = a = 0 \colon\ 000,\ 100`, say: "Buscamos las combinaciones de cada caso, en el orden c, b, a." },
      { tex: String.raw`S = \sum (0, 4, 6, 7)`, say: "Las pasamos a su número de fila." },
      { say: "Las llevamos al mapa de Karnaugh y agrupamos. Los extremos del mapa se tocan: el 0 y el 4 forman pareja.", fig: { from: 0 } },
      { tex: String.raw`S = c \cdot b + \overline{b} \cdot \overline{a}`, say: "De cada grupo queda lo que no cambia." },
    ],
    answer: "S = c · b + b negada · a negada",
    answerTex: String.raw`S = c \cdot b + \overline{b} \cdot \overline{a}`,
  },
  {
    title: "Dos de tres",
    level: "medio",
    lesson: 9,
    statement: "Una caldera tiene tres sensores de temperatura. Para no fiarse de uno solo, se apaga cuando al menos dos dan 1. Halla la función simplificada.",
    steps: [
      { tex: String.raw`011,\ 101,\ 110,\ 111`, say: "Buscamos las combinaciones con dos o tres unos." },
      { tex: String.raw`S = \sum (3, 5, 6, 7)`, say: "Son estas filas." },
      { say: "En el mapa salen tres parejas. Todas usan la casilla 7: se puede repetir.", fig: { from: 0 } },
      { tex: String.raw`S = c \cdot b + c \cdot a + b \cdot a`, say: "Escribimos un producto por cada pareja." },
    ],
    answer: "S = c · b + c · a + b · a",
  },
  {
    title: "Solo con puertas NAND",
    level: "medio",
    lesson: 11,
    statement: "Construye la función S = b · a + c solo con puertas NAND de dos entradas. ¿Cuántas hacen falta?",
    steps: [
      { tex: String.raw`S = \overline{\overline{b \cdot a + c}}`, say: "Negamos dos veces: el valor no cambia." },
      { tex: String.raw`S = \overline{\overline{b \cdot a} \cdot \overline{c}}`, say: "Aplicamos Morgan a la negación de dentro." },
      { tex: String.raw`\overline{c} = \overline{c \cdot c}`, say: "Para negar c usamos una NAND con las dos entradas unidas." },
      { say: "Contamos: una para b y a, otra para negar c y otra que junta las dos.", fig: { from: 0 } },
    ],
    answer: "Tres puertas NAND",
  },
  {
    title: "Solo con puertas NOR",
    level: "medio",
    lesson: 11,
    statement: String.raw`Construye $S = (b + a) \cdot \overline{c}$ solo con puertas NOR de dos entradas.`,
    steps: [
      { tex: String.raw`S = \overline{\overline{(b + a) \cdot \overline{c}}}`, say: "Negamos dos veces." },
      { tex: String.raw`S = \overline{\overline{b + a} + c}`, say: "Aplicamos Morgan: el producto negado pasa a suma de negados." },
      { say: "Bastan dos puertas: una NOR con b y a, y otra NOR con su salida y c." },
    ],
    answer: "Dos puertas NOR",
    answerTex: String.raw`S = \overline{\overline{b + a} + c}`,
  },
  {
    title: "Las plantas de un hotel",
    level: "reto",
    lesson: 10,
    statement: "Un ascensor envía en binario, con las variables d, c, b y a, el número de la planta, de la 0 a la 12. Una luz debe encenderse en las plantas 4, 5, 6, 7 y 12. Halla la función más sencilla.",
    steps: [
      { tex: String.raw`S = \sum (4, 5, 6, 7, 12)`, say: "Escribimos las filas que valen 1." },
      { say: "Las plantas 13, 14 y 15 no existen: esas combinaciones nunca llegan. Las marcamos con una X y valen lo que nos convenga." },
      { say: "Si las tomamos como 1, sale un grupo de ocho casillas.", fig: { from: 0 } },
      { tex: String.raw`S = c`, say: "En todas ellas, lo único que no cambia es c = 1: no hace falta ninguna puerta.", note: String.raw`Sin usar las X saldrían dos términos y harían falta varias puertas.` },
    ],
    answer: "S = c",
  },
  {
    title: "Un sumador completo",
    level: "reto",
    lesson: 13,
    statement: "Un sumador completo suma dos bits, a y b, y lo que se lleva de la columna anterior, c. Halla las funciones de la suma S y del acarreo C. Aplícalas a la columna a = 1, b = 1, c = 1.",
    steps: [
      { tex: String.raw`S = \sum (1, 2, 4, 7)`, say: "La suma vale 1 cuando hay un número impar de unos." },
      { tex: String.raw`S = a \oplus b \oplus c`, say: "Eso es justo lo que hace la puerta XOR." },
      { tex: String.raw`C = \sum (3, 5, 6, 7)`, say: "El acarreo vale 1 cuando hay al menos dos unos." },
      { tex: String.raw`C = b \cdot a + c \cdot (a \oplus b)`, say: "O los dos bits son 1, o lo es uno solo y además nos llevábamos una." },
      { tex: String.raw`1 + 1 + 1 = 11_2 \colon \quad S = 1 \qquad C = 1`, say: "Comprobamos: tres unos dan 3, que en binario es 11." },
    ],
    answer: "S es la XOR de los tres bits; C = b · a + c · (a XOR b); con tres unos, S = 1 y C = 1",
    answerTex: String.raw`S = a \oplus b \oplus c \qquad C = b \cdot a + c \cdot (a \oplus b)`,
  },
];

const Cinturon = () => (
  <Dibujo id="boo-cin" label="Una puerta OR con b y a, seguida de una AND con c" h={210}>
    <Puerta x={160} y={132} g="OR" k={2} />
    <P d="M248,132 H266 V84 H270 M80,48 H270" w={2.8} />
    <Puerta x={350} y={66} g="AND" k={2} />
    <T x={60} y={56} size={24} bold>c</T><T x={60} y={122} size={24} bold>b</T><T x={60} y={158} size={24} bold>a</T><T x={456} y={74} size={24} bold color={TPAL.ok}>S</T>
  </Dibujo>
);

const DosCasos = ({ beat }: { beat: number }) => (
  <Dibujo id="boo-dos" label="Mapa de Karnaugh de tres variables con unos en 0, 4, 6 y 7" h={220}>
    <Karnaugh x={112} y={66} vars={3} unos={beat >= 1 ? [0, 4, 6, 7] : []} cell={64} lazos={beat >= 2 ? [[[[2, 0, 1, 2]], TPAL.accent], [[[0, 0, 1, 1], [3, 0, 1, 1]], TPAL.ok]] : []} />
  </Dibujo>
);

const Mayoria = ({ beat }: { beat: number }) => (
  <Dibujo id="boo-may" label="Mapa de Karnaugh de tres variables con unos en 3, 5, 6 y 7" h={220}>
    <Karnaugh x={112} y={66} vars={3} unos={beat >= 1 ? [3, 5, 6, 7] : []} cell={64} lazos={beat >= 2 ? [[[[2, 0, 1, 2]], TPAL.accent], [[[1, 1, 2, 1]], TPAL.ok], [[[2, 1, 2, 1]], TPAL.blueprint]] : []} />
  </Dibujo>
);

const Nand = () => (
  <Dibujo id="boo-nan" label="Tres puertas NAND que forman la función b por a más c" h={230}>
      <g>
        <Puerta x={150} y={60} g="NAND" k={2} /><Puerta x={150} y={170} g="NAND" k={2} />
        <P d="M46,170 H70 M70,152 V188 M238,60 H262 V97 H270 M238,170 H262 V133 H270" w={2.8} />
        <Puerta x={350} y={115} g="NAND" k={2} />
        <T x={52} y={50} size={24} bold>b</T><T x={52} y={86} size={24} bold>a</T><T x={30} y={178} size={24} bold>c</T><T x={456} y={123} size={24} bold color={TPAL.ok}>S</T>
      </g>
  </Dibujo>
);

const Hotel = ({ beat }: { beat: number }) => (
  <Dibujo id="boo-hot" label="Mapa de Karnaugh de cuatro variables con unos en 4, 5, 6, 7 y 12 y tres casillas libres" h={290}>
    <Karnaugh x={136} y={66} vars={4} unos={[4, 5, 6, 7, 12]} libres={beat >= 1 ? [13, 14, 15] : []} cell={52} lazos={beat >= 2 ? [[[[1, 0, 2, 4]], TPAL.accent]] : []} />
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, Cinturon, null, DosCasos, Mayoria, Nand, null, Hotel, null];

export default function BooleEjercicios() {
  return <ExerciseNotebook id="t2b-boole" title="Circuitos combinacionales. Álgebra de Boole" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as BOOLE_T2B_EJERCICIOS };
