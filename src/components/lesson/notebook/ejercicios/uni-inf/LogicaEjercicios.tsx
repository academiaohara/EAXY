"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { py } from "../../uni-inf/tema1";

/**
 * University; Fundamentos de Informática; Tema 1 Información y lógica: ejercicios agrupados por tipo de pregunta de
 * examen. Los que llevan `source` son de exámenes reales, sin decir de dónde. Dudas en `src/lib/tutor/dudas/uni-inf1.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
/** Código de Python en el enunciado, en renglones aparte; los espacios del principio de cada uno se conservan. */
const cod = (...lines: string[]) =>
  `$$\\begin{array}{l}${lines.map((l) => `\\texttt{${l.replace(/%/g, "\\%").replace(/^ +/, (e) => "~".repeat(e.length))}}`).join("\\\\")}\\end{array}$$`;
/**
 * Condición larga en varios trozos: la pizarra baja de renglón entre ellos. Un paréntesis que se cierra en otro trozo
 * va como `\\lparen`, porque la pizarra no corta dentro de un paréntesis abierto.
 */
const largo = (...parts: string[]) =>
  parts.map((c) => (c.split("(").length > c.split(")").length ? `\\lparen ${py(c.slice(1))}` : py(c))).join("\\quad ");

const BASES = "Cambios de base";
const COMPLEMENTO = "Negativos y resta binaria";
const TABLAS = "Tablas de verdad";
const NEGAR = "Negar con De Morgan";
const TRADUCIR = "Del enunciado a Python";
const EXAMEN = "Examen final";

export const EXERCISES: ExerciseSpec[] = [
  // ── Cambios de base ─────────────────────────────────────────────────────
  {
    title: "Ida y vuelta entre decimal y binario",
    level: "basico",
    lesson: 1,
    kind: BASES,
    statement: "Escribe 28 en binario y pasa 1101110 de binario a decimal.",
    steps: [
      s(r`28 \to 0,\quad 14 \to 0,\quad 7 \to 1,\quad 3 \to 1,\quad 1 \to 1`, "Dividimos entre 2 y apuntamos el resto de cada división."),
      s(r`28 = 11100_2`, "Leemos los restos del último al primero."),
      s(r`1101110_2 = 64 + 32 + 8 + 4 + 2 = 110`, "Para la vuelta, sumamos los pesos de los bits que están a 1."),
    ],
    answer: "28 = 11100 en binario; 1101110 = 110 en decimal",
    answerTex: r`28 = 11100_2;\quad 1101110_2 = 110`,
  },
  {
    title: "El mensaje escondido en 48842",
    level: "medio",
    lesson: 2,
    kind: BASES,
    source: EXAMEN,
    statement: "Llega del espacio una señal que empieza por «ESTE AÑO TENGO» y termina con el número 48842. Se sospecha que hay que escribirlo en base 16 para leerla. Pásalo a hexadecimal, con todos los pasos.",
    steps: [
      s(r`48842 = 16 \cdot 3052 + 10 \Rightarrow \text{A}`, "Dividimos entre 16: el resto 10 es la cifra A."),
      s(r`3052 = 16 \cdot 190 + 12 \Rightarrow \text{C}`, "Dividimos el cociente: el resto 12 es la C."),
      s(r`190 = 16 \cdot 11 + 14 \Rightarrow \text{E}`, "Repetimos: el resto 14 es la E."),
      s(r`11 = 16 \cdot 0 + 11 \Rightarrow \text{B}`, "El cociente ya es 0: el último resto, 11, es la B. Leemos hacia arriba."),
    ],
    answer: "BECA: «ESTE AÑO TENGO BECA»",
    answerTex: r`48842 = \text{BECA}_{16}`,
  },
  {
    title: "98 en hexadecimal, pasando por binario",
    level: "basico",
    lesson: 2,
    kind: BASES,
    source: EXAMEN,
    statement: "Pasa el número decimal 98 a hexadecimal, indicando los pasos.",
    steps: [
      s(r`98 = 64 + 32 + 2 = 1100010_2`, "Escribimos 98 como suma de pesos y encendemos esos bits."),
      s(r`1100010_2 = 0110\ 0010_2`, "Agrupamos de cuatro en cuatro desde la derecha y completamos con un 0."),
      s(r`0110_2 = 6,\quad 0010_2 = 2`, "Cambiamos cada grupo por su cifra."),
    ],
    answer: "62 en hexadecimal",
    answerTex: r`98 = 62_{16}`,
  },
  {
    title: "Un hexadecimal de cinco cifras",
    level: "medio",
    lesson: 2,
    kind: BASES,
    statement: "Escribe el hexadecimal 3AFE4 en binario y en decimal.",
    steps: [
      s(r`0011\ 1010\ 1111\ 1110\ 0100_2`, "Escribimos los cuatro bits de cada cifra, en el mismo orden: 3, A, F, E y 4."),
      s(r`3 \cdot 65536 + 10 \cdot 4096 + 15 \cdot 256 + 14 \cdot 16 + 4`, "Para el decimal, multiplicamos cada cifra por su potencia de 16."),
      s(r`196608 + 40960 + 3840 + 224 + 4 = 241636`, "Sumamos."),
    ],
    answer: "111010111111100100 en binario; 241636 en decimal",
    answerTex: r`111010111111100100_2;\quad 241636`,
  },
  // ── Negativos y resta binaria ───────────────────────────────────────────
  {
    title: "−50 en complemento a 2",
    level: "basico",
    lesson: 3,
    kind: COMPLEMENTO,
    source: EXAMEN,
    statement: "Escribe −50 en binario en complemento a 2 con 8 bits, indicando los pasos.",
    steps: [
      s(r`50 = 32 + 16 + 2 = 00110010_2`, "Escribimos el positivo con los 8 bits."),
      s(r`11001101`, "Invertimos todos los bits."),
      s(r`11001101 + 1 = 11001110`, "Sumamos 1."),
    ],
    answer: "11001110",
    answerTex: r`-50 = 11001110_{C2}`,
  },
  {
    title: "Cómo resta el ordenador F − C",
    level: "medio",
    lesson: 3,
    kind: COMPLEMENTO,
    source: EXAMEN,
    statement: "Los hexadecimales F y C se restan, F − C. Pásalos a binario y detalla los pasos que sigue un ordenador que dedica 1 byte a cada entero con signo.",
    steps: [
      s(r`\text{F} = 00001111,\quad \text{C} = 00001100`, "Escribimos los dos números con 8 bits."),
      s(r`\text{F} - \text{C} = \text{F} + (-\text{C})`, "Cambiamos la resta por la suma del opuesto."),
      s(r`00001100 \to 11110011 \to 11110100`, "Calculamos −C: invertimos los bits y sumamos 1."),
      s(r`00001111 + 11110100 = 1\,00000011`, "Sumamos. El 1 que sale por la izquierda es el noveno bit y se descarta."),
    ],
    answer: "00000011, es decir, 3",
    answerTex: r`\text{F} - \text{C} = 00000011_2 = 3`,
  },
  {
    title: "El entero que falta en una resta",
    level: "basico",
    lesson: 3,
    kind: COMPLEMENTO,
    source: EXAMEN,
    statement: "Al restar al binario 100000 un cierto entero n, el resultado es 12 en decimal. Halla n en binario.",
    steps: [
      s(r`100000_2 = 32`, "Pasamos a decimal el número conocido: solo está encendido el peso 32."),
      s(r`32 - n = 12 \Rightarrow n = 20`, "Despejamos n."),
      s(r`20 = 16 + 4 = 10100_2`, "Escribimos 20 en binario."),
    ],
    answer: "n = 10100",
    answerTex: r`n = 10100_2`,
  },
  {
    title: "Los mismos bits, dos números distintos",
    level: "reto",
    lesson: 3,
    kind: COMPLEMENTO,
    source: EXAMEN,
    statement: "Hay que sumar el hexadecimal 82, entero sin signo, con el hexadecimal 82, entero con signo codificado en complemento a 2 (8 bits). Da el resultado en hexadecimal, en complemento a 2.",
    steps: [
      s(r`82_{16} = 1000\ 0010_2`, "Escribimos los bits: son los mismos para los dos números."),
      s(r`128 + 2 = 130`, "Leemos el primero, sin signo: todos los pesos suman."),
      s(r`-128 + 2 = -126`, "Leemos el segundo, con signo: el primer peso resta."),
      s(r`130 + (-126) = 4 = 00000100_2`, "Sumamos los dos valores. El resultado, 4, cabe en 8 bits con signo."),
    ],
    answer: "04 en hexadecimal",
    answerTex: r`04_{16}`,
  },
  // ── Tablas de verdad ────────────────────────────────────────────────────
  {
    title: "Evaluar una condición con valores dados",
    level: "basico",
    lesson: 4,
    kind: TABLAS,
    statement: `Con p falsa, q verdadera y r verdadera, ¿cuánto vale esta condición? ${cod("p or q and not r")}`,
    steps: [
      s(`${py("not r")} \\to \\text{F}`, "Empezamos por el not, que es el primero en evaluarse."),
      s(`${py("q and not r")} \\to \\text{V and F} \\to \\text{F}`, "Seguimos con el and."),
      s(`${py("p or q and not r")} \\to \\text{F or F} \\to \\text{F}`, "Acabamos con el or: las dos partes son falsas."),
    ],
    answer: "Falsa (False)",
  },
  {
    title: "¿Son equivalentes estas dos fórmulas?",
    level: "medio",
    lesson: 4,
    kind: TABLAS,
    source: EXAMEN,
    statement: `Comprueba si F1 y F2 son equivalentes. ${cod("F1: (p and not q)", "    or (not p and q)", "F2: (p or q)", "    and (not p or not q)")}`,
    steps: [
      s(`${py("p and not q")} \\to \\text{F V F F}`, "Escribimos las filas en el orden VV, VF, FV, FF. Calculamos el primer paréntesis de F1."),
      s(`${py("not p and q")} \\to \\text{F F V F}`, "Calculamos el segundo paréntesis de F1."),
      s(r`\text{F1} \to \text{F V V F}`, "Unimos los dos con or: V donde alguno sea V."),
      s(`${py("p or q")} \\to \\text{V V V F}`, "Pasamos a F2: calculamos su primer paréntesis."),
      s(`${py("not p or not q")} \\to \\text{F V V V}`, "Calculamos el segundo: solo es falso si las dos son verdaderas."),
      s(r`\text{F2} \to \text{F V V F}`, "Unimos con and: V donde los dos son V. La columna es igual que la de F1."),
    ],
    answer: "Sí: las dos columnas son F V V F",
  },
  // ── Negar con De Morgan ─────────────────────────────────────────────────
  {
    title: "Entre −5 y 10, y su negación",
    level: "basico",
    lesson: 5,
    kind: NEGAR,
    source: EXAMEN,
    statement: "Escribe en Python «el número x está entre −5 y 10». Después, niégala y aplica De Morgan.",
    steps: [
      s(py("x >= -5 and x <= 10"), "Traducimos «entre» con dos comparaciones unidas con and."),
      s(py("not (x >= -5) or not (x <= 10)"), "Negamos: De Morgan cambia el and por or y niega cada parte."),
      s(py("x < -5 or x > 10"), "Cambiamos cada relación por su complementaria."),
    ],
    answer: "x < -5 or x > 10",
    answerTex: py("x < -5 or x > 10"),
  },
  {
    title: "Par y menor que 20, y su negación",
    level: "basico",
    lesson: 5,
    kind: NEGAR,
    source: EXAMEN,
    statement: "Escribe en Python «el número x es par y menor que 20». Niégala sin que queden negaciones. ¿Qué devuelve la negación para x = 12?",
    steps: [
      s(py("x % 2 == 0 and x < 20"), "Traducimos: ser par es dar resto 0 al dividir entre 2."),
      s(py("not (x % 2 == 0) or not (x < 20)"), "Negamos con De Morgan."),
      s(py("x % 2 != 0 or x >= 20"), "Cambiamos == por != y < por >=."),
      s(r`x = 12: \quad \text{F or F} \to \text{F}`, "Probamos con 12: no es impar ni llega a 20."),
    ],
    answer: "x % 2 != 0 or x >= 20; con x = 12, False",
    answerTex: py("x % 2 != 0 or x >= 20"),
  },
  {
    title: "Impar, o bien par y mayor o igual que 10",
    level: "medio",
    lesson: 5,
    kind: NEGAR,
    source: EXAMEN,
    statement: "Escribe en Python «el número x es impar, o bien es par y a la vez mayor o igual que 10». Niégala sin que queden negaciones. ¿Qué devuelve la negación para x = 6?",
    steps: [
      s(py("x % 2 != 0 or (x % 2 == 0 and x >= 10)"), "Traducimos los dos casos y los unimos con or."),
      s(py("x % 2 == 0 and not (x % 2 == 0 and x >= 10)"), "Negamos la conectiva principal: el or pasa a and."),
      s(py("x % 2 == 0 and (x % 2 != 0 or x < 10)"), "Aplicamos De Morgan dentro del paréntesis. Esta ya es una respuesta válida."),
      s(py("x % 2 == 0 and x < 10"), "Simplificamos: si x es par, no puede ser impar, así que solo cuenta x < 10."),
      s(r`x = 6: \quad \text{V and V} \to \text{V}`, "Probamos con 6: es par y menor que 10."),
    ],
    answer: "x % 2 == 0 and x < 10; con x = 6, True",
    answerTex: py("x % 2 == 0 and x < 10"),
  },
  {
    title: "Ni x ni y son negativos, sino lo contrario",
    level: "medio",
    lesson: 5,
    kind: NEGAR,
    source: EXAMEN,
    statement: "Escribe en Python «ni x ni y son menores que cero, sino lo contrario» y simplifícala hasta que no aparezcan negaciones.",
    steps: [
      s(py("not (x < 0) and not (y < 0)"), "Traducimos «ni x ni y son menores que cero»."),
      s(py("not (not (x < 0) and not (y < 0))"), "Leemos «sino lo contrario» como la negación de todo lo anterior."),
      s(py("not not (x < 0) or not not (y < 0)"), "Aplicamos De Morgan: el and pasa a or."),
      s(py("x < 0 or y < 0"), "Quitamos las dobles negaciones."),
    ],
    answer: "x < 0 or y < 0",
    answerTex: py("x < 0 or y < 0"),
  },
  {
    title: "Dentro de un intervalo y z menor que t",
    level: "medio",
    lesson: 5,
    kind: NEGAR,
    source: EXAMEN,
    statement: "Con x, y, z, t, u enteros, escribe en Python «u pertenece al intervalo [x, y] y al mismo tiempo z es menor que t». Niégala con De Morgan, con los pasos intermedios.",
    steps: [
      s(py("u >= x and u <= y and z < t"), "Traducimos: el intervalo es cerrado, así que las dos comparaciones llevan el igual."),
      s(py("not (u >= x and u <= y) or not (z < t)"), "Negamos y separamos el primer bloque del segundo: el and pasa a or."),
      s(py("not (u >= x) or not (u <= y) or not (z < t)"), "Aplicamos De Morgan otra vez, dentro del bloque."),
      s(py("u < x or u > y or z >= t"), "Cambiamos cada relación por su complementaria."),
    ],
    answer: "u < x or u > y or z >= t",
    answerTex: py("u < x or u > y or z >= t"),
  },
  // ── Del enunciado a Python ──────────────────────────────────────────────
  {
    title: "Mismo signo y distinto signo",
    level: "medio",
    lesson: 6,
    kind: TRADUCIR,
    source: EXAMEN,
    statement: "Escribe una expresión de Python que sea verdadera si y solo si x e y son del mismo signo (el 0 cuenta como positivo). Niégala para obtener la de distinto signo, sin negaciones.",
    steps: [
      s(py("(x >= 0 and y >= 0) or (x < 0 and y < 0)"), "Separamos los dos casos, los dos positivos o los dos negativos, y los unimos con or."),
      s(largo("not (x >= 0 and y >= 0) and", "not (x < 0 and y < 0)"), "Negamos la conectiva principal: el or pasa a and."),
      s(py("(x < 0 or y < 0) and (x >= 0 or y >= 0)"), "Aplicamos De Morgan en cada paréntesis y cambiamos las relaciones."),
    ],
    answer: "(x < 0 or y < 0) and (x >= 0 or y >= 0)",
    answerTex: py("(x < 0 or y < 0) and (x >= 0 or y >= 0)"),
  },
  {
    title: "Ninguno negativo y solo uno menor que 10",
    level: "reto",
    lesson: 6,
    kind: TRADUCIR,
    source: EXAMEN,
    statement: "Escribe en Python «ni x ni y son menores que cero y solo una de las dos es menor que diez». Después, niégala sin que queden negaciones.",
    steps: [
      s(py("x >= 0 and y >= 0"), "Traducimos la primera parte: «ni… ni…» son dos condiciones con and."),
      s(py("(x < 10 and y >= 10) or (x >= 10 and y < 10)"), "Traducimos «solo una» por casos: o es x, o es y."),
      s(largo("(x >= 0 and y >= 0) and", "((x < 10 and y >= 10) or", "(x >= 10 and y < 10))"), "Unimos las dos partes con and, cada una en su paréntesis."),
      s(largo("(x < 0 or y < 0) or", "((x >= 10 or y < 10) and", "(x < 10 or y >= 10))"), "Negamos: cambiamos cada conectiva y cada relación, y respetamos los paréntesis."),
    ],
    answer: "(x < 0 or y < 0) or ((x >= 10 or y < 10) and (x < 10 or y >= 10))",
    answerTex: largo("(x < 0 or y < 0) or", "((x >= 10 or y < 10) and", "(x < 10 or y >= 10))"),
  },
  {
    title: "Ni par ni impar, sino todo lo contrario",
    level: "reto",
    lesson: 6,
    kind: TRADUCIR,
    source: EXAMEN,
    statement: "Traduce a Python, para un entero x, «ni par ni impar, sino todo lo contrario» (el 0 es par). Quita las negaciones indicando la ley de cada paso. ¿Qué tipo de fórmula es el resultado? ¿Y la primera?",
    steps: [
      s(py("not (not (x % 2 == 0) and not (x % 2 != 0))"), "Traducimos «ni par ni impar» y negamos todo, por el «sino todo lo contrario»."),
      s(py("not not (x % 2 == 0) or not not (x % 2 != 0)"), "Aplicamos De Morgan: el and pasa a or."),
      s(py("x % 2 == 0 or x % 2 != 0"), "Quitamos las dobles negaciones."),
      s(`${py("p or not p")} \\to \\text{V}`, "Reconocemos una condición o su contraria: siempre se cumple una de las dos."),
    ],
    answer: "Las dos son tautologías: son equivalentes y siempre verdaderas",
  },
];

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function LogicaEjercicios() {
  return (
    <ExerciseNotebook id="inf1-ejercicios" title="Información y lógica" level="Fundamentos de Informática; Tema 1" exercises={EXERCISES} figures={FIGURES} />
  );
}
