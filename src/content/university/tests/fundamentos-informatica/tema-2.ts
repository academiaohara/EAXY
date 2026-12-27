import { py } from "@/components/lesson/notebook/uni-inf/tema2";
import type { TestQuestion } from "../types";

const r = String.raw;
const tt = (l: string) => `\\texttt{${l.replace(/%/g, "\\%").replace(/^ +/, (e) => "~".repeat(e.length))}}`;
/** Código de Python en un enunciado o en una opción. */
const c = (code: string) => `$${tt(code)}$`;
/** Programa de varias líneas en un enunciado. */
const cod = (...lines: string[]) => `$\\begin{array}{l}${lines.map(tt).join("\\\\")}\\end{array}$`;
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

/** Tema 2. Python I: preguntas cortas de expresiones, condicionales y bucles. */
export const TEMA_2: TestQuestion[] = [
  {
    id: "i2-division",
    lesson: "tipos-y-operadores",
    q: `¿Qué valor da ${c("8 / 4 + 1")}?`,
    options: [c("3"), c("3.0"), c("1.6"), "Da error"],
    answer: 1,
    steps: [
      { say: "Primero la división. La barra / da siempre float:", tex: da("8 / 4", "2.0") },
      { say: "Al sumar un int, el resultado sigue siendo float:", tex: da("2.0 + 1", "3.0") },
    ],
  },
  {
    id: "i2-prioridad",
    lesson: "tipos-y-operadores",
    q: `¿Cuánto vale ${c("20 - 14 % 4 * 3")}?`,
    options: [c("18"), c("54"), c("14"), c("6")],
    answer: 2,
    steps: [
      { say: "El resto y el producto van antes que la resta, de izquierda a derecha:", tex: da("14 % 4 * 3", "6") },
      { say: "Al final, la resta:", tex: da("20 - 6", "14") },
    ],
  },
  {
    id: "i2-repetir",
    lesson: "cadenas-y-errores",
    q: `Con ${c('s = "5"')}, ¿qué da ${c("s * 3")}?`,
    options: [c('"555"'), c("15"), c('"15"'), "Da error"],
    answer: 0,
    steps: [
      { say: "El valor de s lleva comillas, así que es una cadena y no un número:", tex: py('s = "5"') },
      { say: "Una cadena por un entero se repite ese número de veces:", tex: da('"5" * 3', '"555"') },
    ],
  },
  {
    id: "i2-convertir",
    lesson: "cadenas-y-errores",
    q: "¿Cuál de estas expresiones da error?",
    options: [c("int(7.9)"), c('float("7")'), c("str(7.9)"), c('int("7.9")')],
    answer: 3,
    steps: [
      { say: "Para leer un texto como entero, el texto solo puede tener cifras y signo. El punto lo impide:", tex: da('int("7.9")', "error") },
      { say: "Desde un float sí se puede: se cortan los decimales.", tex: da("int(7.9)", "7") },
    ],
  },
  {
    id: "i2-mezcla",
    lesson: "cadenas-y-errores",
    q: `Con ${c("a = 3")} y ${c('t = "ab"')}, ¿cuál es correcta?`,
    options: [c("t + a"), c("t * 3.0"), c("t + str(a)"), c("t / a")],
    answer: 2,
    steps: [
      { say: "Para unir un número a un texto, antes se convierte en cadena:", tex: da("str(3)", '"3"') },
      { say: "Ya son dos cadenas y se unen:", tex: da('"ab" + "3"', '"ab3"') },
    ],
  },
  {
    id: "i2-elif",
    lesson: "if-elif-else",
    q: `Con x = 8, ¿qué escribe? ${cod("if x > 5:", '    print("A")', "elif x > 7:", '    print("B")', "else:", '    print("C")')}`,
    options: ["A y B, en dos líneas", "Solo B", "Solo C", "Solo A"],
    answer: 3,
    steps: [
      { say: "Se comprueba la primera condición, y se cumple:", tex: da("8 > 5", "True") },
      { say: "Se ejecuta esa rama y se salta el resto del grupo, aunque 8 también sea mayor que 7." },
    ],
  },
  {
    id: "i2-dos-if",
    lesson: "if-elif-else",
    q: `Con x = 4, ¿cuánto vale x al final? ${cod("if x > 3:", "    x = x - 2", "if x < 3:", "    x = x + 10")}`,
    options: ["$2$", "$12$", "$14$", "$4$"],
    answer: 1,
    steps: [
      { say: "Se cumple la primera condición y x cambia:", tex: r`x = 4 - 2 = 2` },
      { say: "El segundo if es independiente y se mira con el valor nuevo, que cumple:", tex: r`x = 2 + 10 = 12` },
    ],
  },
  {
    id: "i2-while-vueltas",
    lesson: "while-y-traza",
    q: `¿Cuántas vueltas da este bucle? ${cod("x = 20", "while x > 5:", "    x = x - 4")}`,
    options: ["$3$", "$5$", "$4$", "No termina"],
    answer: 2,
    steps: [
      { say: "Escribimos el valor de x al acabar cada vuelta:", tex: r`16,\ 12,\ 8,\ 4` },
      { say: "Con 8 todavía entra; con 4 ya no:", tex: `${da("8 > 5", "True")}; \\quad ${da("4 > 5", "False")}` },
    ],
  },
  {
    id: "i2-while-infinito",
    lesson: "while-y-traza",
    q: `¿Qué escribe este programa? ${cod("i = 1", "while i < 4:", "    print(i)", "i = i + 1")}`,
    options: ["Un 1 sin parar: no termina", "1, 2 y 3", "1, 2, 3 y 4", "Solo un 1"],
    answer: 0,
    steps: [
      { say: "La última línea no está sangrada, así que queda fuera del bucle. Dentro, i no cambia:", tex: r`i = 1` },
      { say: "La condición se cumple siempre:", tex: da("1 < 4", "True") },
    ],
  },
  {
    id: "i2-range",
    lesson: "for-y-range",
    q: `¿Qué valores recorre ${c("range(3, 12, 3)")}?`,
    options: ["3, 6, 9 y 12", "3, 6 y 9", "0, 3, 6 y 9", "3, 4, 5, …, 11"],
    answer: 1,
    steps: [
      { say: "Empieza en 3 y suma 3 cada vez:", tex: r`3,\ 6,\ 9` },
      { say: "El siguiente es el fin, y el fin no entra:", tex: da("12 < 12", "False") },
    ],
  },
  {
    id: "i2-range-atras",
    lesson: "for-y-range",
    q: "¿Con cuál se cuenta 5, 4, 3, 2, 1?",
    options: [c("range(5, 1, -1)"), c("range(5, 0)"), c("range(1, 6, -1)"), c("range(5, 0, -1)")],
    answer: 3,
    steps: [
      { say: "Se empieza en 5 y se baja de uno en uno, así que el paso es −1:", tex: r`5,\ 4,\ 3,\ 2,\ 1` },
      { say: "El fin no entra. Para que salga el 1, el fin tiene que ser 0:", tex: py("range(5, 0, -1)") },
    ],
  },
  {
    id: "i2-for-while",
    lesson: "de-for-a-while",
    q: `¿Qué condición lleva el while que equivale a ${c("for i in range(20, 5, -3)")}?`,
    options: [c("while i < 5:"), c("while i >= 5:"), c("while i > 5:"), c("while i != 5:")],
    answer: 2,
    steps: [
      { say: "El paso es negativo: se cuenta hacia atrás mientras i siga por encima del fin." },
      { say: "Con 5 ya no se entra, porque el fin no se incluye:", tex: da("5 > 5", "False") },
    ],
  },
  {
    id: "i2-anidados",
    lesson: "bucles-anidados",
    q: `¿Cuántas veces se ejecuta el print? ${cod("for i in range(3):", "    for j in range(1, 5):", "        print(i, j)")}`,
    options: ["$12$", "$7$", "$15$", "$8$"],
    answer: 0,
    steps: [
      { say: "Contamos las vueltas de cada bucle:", tex: r`i: 0,\ 1,\ 2; \quad j: 1,\ 2,\ 3,\ 4` },
      { say: "El de dentro da todas las suyas por cada una del de fuera:", tex: r`3 \cdot 4 = 12` },
    ],
  },
  {
    id: "i2-patron",
    lesson: "bucles-anidados",
    q: `Dos bucles recorren filas (i) y columnas (j) de 0 a 2 y escriben 1 si ${c("i >= j")} y 0 si no. ¿Qué fila sale con i = 1?`,
    options: [c("0 1 1"), c("1 1 0"), c("0 1 0"), c("1 0 0")],
    answer: 1,
    steps: [
      { say: "Fijamos i en 1 y probamos las tres columnas:", tex: `${da("1 >= 0", "True")}, \\quad ${da("1 >= 1", "True")}, \\quad ${da("1 >= 2", "False")}` },
      { say: "Cambiamos cada resultado por su cifra:", tex: py("1 1 0") },
    ],
  },
  {
    id: "i2-input",
    lesson: "escribir-un-programa",
    q: `Con ${c("n = input()")} el usuario escribe 4. ¿Qué da ${c("n + n")}?`,
    options: [c("8"), c("8.0"), "Da error", c('"44"')],
    answer: 3,
    steps: [
      { say: "Lo que devuelve input es siempre texto:", tex: py('n = "4"') },
      { say: "Entre cadenas, el signo + las une:", tex: da('"4" + "4"', '"44"') },
    ],
  },
  {
    id: "i2-centinela",
    lesson: "escribir-un-programa",
    q: `Se leen 5, 2, 7 y 0. ¿Qué escribe? ${cod("c = 0", "x = int(input())", "while x != 0:", "    if x > 4:", "        c = c + 1", "    x = int(input())", "print(c)")}`,
    options: ["$2$", "$3$", "$12$", "$14$"],
    answer: 0,
    steps: [
      { say: "La variable c sube de uno en uno, y solo si x es mayor que 4. Cuentan el 5 y el 7:", tex: r`0 \to 1 \to 1 \to 2` },
      { say: "Al leer el 0 el bucle termina y se escribe c." },
    ],
  },
];
