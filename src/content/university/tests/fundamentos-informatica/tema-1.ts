import { py } from "@/components/lesson/notebook/uni-inf/tema1";
import type { TestQuestion } from "../types";

const r = String.raw;
/** Código de Python en un enunciado o en una opción. */
const c = (code: string) => `$\\texttt{${code.replace(/%/g, "\\%")}}$`;

/** Tema 1. Información y lógica: preguntas cortas de lo que se pide en las dos primeras preguntas del examen. */
export const TEMA_1: TestQuestion[] = [
  {
    id: "i1-bin-dec",
    lesson: "binario",
    q: "¿Qué número decimal es $1011010_2$?",
    options: ["$45$", "$90$", "$106$", "$180$"],
    answer: 1,
    steps: [
      { say: "Escribimos el peso de cada bit, de izquierda a derecha:", tex: r`64,\ 32,\ 16,\ 8,\ 4,\ 2,\ 1` },
      { say: "Sumamos los pesos de los bits que están a 1:", tex: r`64 + 16 + 8 + 2 = 90` },
    ],
  },
  {
    id: "i1-dec-bin",
    lesson: "binario",
    q: "¿Cómo se escribe $77$ en binario?",
    options: ["$1001101_2$", "$1011001_2$", "$1001110_2$", "$1010101_2$"],
    answer: 0,
    steps: [
      { say: "Dividimos entre 2 hasta que el cociente sea 0 y apuntamos los restos, en orden:", tex: r`1,\ 0,\ 1,\ 1,\ 0,\ 0,\ 1` },
      { say: "Los leemos del último al primero y comprobamos:", tex: r`1001101_2 = 64 + 8 + 4 + 1 = 77` },
    ],
  },
  {
    id: "i1-rango",
    lesson: "binario",
    q: "¿Cuál es el mayor entero sin signo que cabe en 10 bits?",
    options: ["$511$", "$1024$", "$100$", "$1023$"],
    answer: 3,
    steps: [
      { say: "Contamos las combinaciones de 10 bits:", tex: r`2^{10} = 1024` },
      { say: "Como el primero es el 0, el último es uno menos:", tex: r`1024 - 1 = 1023` },
    ],
  },
  {
    id: "i1-hex-bin",
    lesson: "hexadecimal",
    q: "¿Cómo se escribe en binario el hexadecimal A5?",
    options: ["$1010101_2$", "$01011010_2$", "$10100101_2$", "$10110101_2$"],
    answer: 2,
    steps: [
      { say: "Cada cifra son cuatro bits. La A vale 10:", tex: r`10 = 8 + 2 = 1010_2` },
      { say: "El 5 lleva un 0 delante para completar los cuatro, y va detrás:", tex: r`5 = 0101_2 \Rightarrow 1010\ 0101_2` },
    ],
  },
  {
    id: "i1-hex-dec",
    lesson: "hexadecimal",
    q: "¿Qué número decimal es el hexadecimal 2F?",
    options: ["$47$", "$215$", "$17$", "$30$"],
    answer: 0,
    steps: [
      { say: "Cambiamos la letra por su valor y buscamos los pesos:", tex: r`\text{F} = 15; \quad 16,\ 1` },
      { say: "Multiplicamos cada cifra por su peso y sumamos:", tex: r`2 \cdot 16 + 15 = 47` },
    ],
  },
  {
    id: "i1-grupos",
    lesson: "hexadecimal",
    q: "¿Cómo se escribe $1111010_2$ en hexadecimal?",
    options: ["F2", "7A", "710", "F4"],
    answer: 1,
    steps: [
      { say: "Agrupamos de cuatro en cuatro desde la derecha y completamos con un 0 a la izquierda:", tex: r`111\ 1010 \to 0111\ 1010` },
      { say: "Cambiamos cada grupo por su cifra:", tex: r`0111_2 = 7,\quad 1010_2 = \text{A}` },
    ],
  },
  {
    id: "i1-c2-leer",
    lesson: "complemento-a-2",
    q: "En complemento a 2 con 8 bits, ¿qué número es $11110110$?",
    options: ["$246$", "$-118$", "$-10$", "$-9$"],
    answer: 2,
    steps: [
      { say: "El primer bit es 1, así que el número es negativo y su peso resta:", tex: r`-128 + 64 + 32 + 16 + 4 + 2` },
      { say: "Sumamos los demás pesos:", tex: r`-128 + 118 = -10` },
    ],
  },
  {
    id: "i1-c2-rango",
    lesson: "complemento-a-2",
    q: "¿Qué enteros se pueden guardar con 8 bits en complemento a 2?",
    options: ["Del $-127$ al $127$", "Del $-128$ al $128$", "Del $0$ al $255$", "Del $-128$ al $127$"],
    answer: 3,
    steps: [
      { say: "El menor tiene a 1 solo el bit que resta:", tex: r`10000000 = -128` },
      { say: "El mayor tiene ese bit a 0 y los demás a 1:", tex: r`01111111 = 64 + 32 + 16 + 8 + 4 + 2 + 1 = 127` },
    ],
  },
  {
    id: "i1-c2-escribir",
    lesson: "complemento-a-2",
    q: "¿Cómo se guarda $-12$ en complemento a 2 con 8 bits?",
    options: ["$10001100$", "$11110100$", "$11110011$", "$11111100$"],
    answer: 1,
    steps: [
      { say: "Escribimos 12 con los 8 bits e invertimos todos:", tex: r`00001100 \to 11110011` },
      { say: "Sumamos 1. Con los dos unos del final, me llevo una dos veces:", tex: r`11110011 + 1 = 11110100` },
    ],
  },
  {
    id: "i1-prioridad",
    lesson: "tablas-de-verdad",
    q: `¿A cuál equivale ${c("p or q and not r")}?`,
    options: [c("(p or q) and not r"), c("not (p or q and r)"), c("p or (q and not r)"), c("p or not (q and r)")],
    answer: 2,
    steps: [
      { say: "El orden sin paréntesis es not, and y or. Primero se niega solo la r:", tex: py("p or q and (not r)") },
      { say: "Después actúa el and, que une q con lo anterior, y al final el or:", tex: py("p or (q and (not r))") },
    ],
  },
  {
    id: "i1-tabla",
    lesson: "tablas-de-verdad",
    q: `¿En cuántas de las 8 filas de su tabla de verdad es verdadera ${c("p and (q or r)")}?`,
    options: ["En $3$", "En $4$", "En $6$", "En $7$"],
    answer: 0,
    steps: [
      { say: "El and exige que p sea verdadera: quedan 4 filas, una por cada combinación de q y r.", tex: r`\text{VV, VF, FV, FF}` },
      { say: "En esas filas, q or r solo falla con las dos falsas:", tex: r`4 - 1 = 3` },
    ],
  },
  {
    id: "i1-morgan",
    lesson: "de-morgan",
    q: `¿Cuál es la negación de ${c("x > 2 and x <= 9")}?`,
    options: [c("x < 2 or x >= 9"), c("x <= 2 and x > 9"), c("x <= 2 or x >= 9"), c("x <= 2 or x > 9")],
    answer: 3,
    steps: [
      { say: "Por De Morgan, el and pasa a or y se niega cada parte:", tex: py("not (x > 2) or not (x <= 9)") },
      { say: "Cambiamos cada relación por su complementaria:", tex: py("x <= 2 or x > 9") },
    ],
  },
  {
    id: "i1-contradiccion",
    lesson: "de-morgan",
    q: "¿Cuál de estas condiciones es siempre falsa?",
    options: [c("x > 5 or x <= 5"), c("x > 5 and x <= 5"), c("x >= 5 and x <= 5"), c("x != 5 and x > 5")],
    answer: 1,
    steps: [
      { say: "Las relaciones > y <= son complementarias: siempre se cumple una de las dos, y solo una.", tex: `${py("x <= 5")} \\to ${py("not (x > 5)")}` },
      { say: "Unidas con and piden una condición y su contraria, que es una contradicción:", tex: `${py("p and not p")} \\to \\text{F}` },
    ],
  },
  {
    id: "i1-ni-ni",
    lesson: "traducir-a-python",
    q: "¿Qué expresión significa «ni $x$ ni $y$ son negativos»?",
    options: [c("x >= 0 and y >= 0"), c("x >= 0 or y >= 0"), c("not (x < 0 and y < 0)"), c("x > 0 and y > 0")],
    answer: 0,
    steps: [
      { say: "«Ni… ni…» niega las dos cosas a la vez:", tex: py("not (x < 0) and not (y < 0)") },
      { say: "Quitamos las negaciones con la relación complementaria:", tex: py("x >= 0 and y >= 0") },
    ],
  },
  {
    id: "i1-impar-multiplo",
    lesson: "traducir-a-python",
    q: "¿Qué expresión es verdadera solo si $x$ es impar y múltiplo de 3?",
    options: [c("x % 2 == 0 and x % 3 != 0"), c("x / 2 != 0 and x / 3 == 0"), c("x % 2 != 0 and x % 3 == 0"), c("x % 2 != 0 or x % 3 == 0")],
    answer: 2,
    steps: [
      { say: "Impar: el resto de dividir entre 2 no es 0. Múltiplo de 3: el resto de dividir entre 3 es 0.", tex: `${py("x % 2 != 0")}, \\quad ${py("x % 3 == 0")}` },
      { say: "Tienen que darse las dos, así que las unimos con and:", tex: py("x % 2 != 0 and x % 3 == 0") },
    ],
  },
];
