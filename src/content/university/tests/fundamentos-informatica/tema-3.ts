import { py } from "@/components/lesson/notebook/uni-inf/tema3";
import type { TestQuestion } from "../types";

const r = String.raw;
const tt = (l: string) => `\\texttt{${l.replace(/[\\%_#&]/g, (x) => (x === "\\" ? "\\textbackslash{}" : `\\${x}`)).replace(/^ +/, (e) => "~".repeat(e.length))}}`;
/** Código de Python en un enunciado o en una opción. */
const c = (code: string) => `$${tt(code)}$`;
/** Programa de varias líneas en un enunciado. */
const cod = (...lines: string[]) => `$\\begin{array}{l}${lines.map(tt).join("\\\\")}\\end{array}$`;
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

/** Tema 3. Python II: preguntas cortas de funciones, listas, cadenas, matrices y ficheros. */
export const TEMA_3: TestQuestion[] = [
  {
    id: "i3-return",
    lesson: "funciones-y-return",
    q: `¿Qué escribe este programa? ${cod("def f(x):", "    return x + 1", "    print(x)", "print(f(3))")}`,
    options: ["3 y 4, en dos líneas", "4", "3", "4 y 3, en dos líneas"],
    answer: 1,
    steps: [
      { say: "Al llegar a return la función termina: el print de debajo no se ejecuta.", tex: da("return 3 + 1", "4") },
      { say: "El programa escribe lo que ha devuelto:", tex: da("print(f(3))", "4") },
    ],
  },
  {
    id: "i3-none",
    lesson: "funciones-y-return",
    q: `Esta función escribe el doble, pero no lo devuelve. ¿Qué pasa con ${c("y = g(4) + 1")}? ${cod("def g(x):", "    print(2 * x)")}`,
    options: ["Guarda 9 en y", "Guarda 8 en y", "Guarda 1 en y", "Da error"],
    answer: 3,
    steps: [
      { say: "Sin return, la llamada vale None:", tex: da("g(4)", "None") },
      { say: "Y None no se puede sumar con un número:", tex: da("None + 1", "error") },
    ],
  },
  {
    id: "i3-ultimo",
    lesson: "listas-y-posiciones",
    q: `Una lista ${c("lis")} tiene 6 elementos. ¿Cuál de estas expresiones da error?`,
    options: [c("lis[-1]"), c("lis[0]"), c("lis[6]"), c("lis[5]")],
    answer: 2,
    steps: [
      { say: "Las posiciones empiezan en 0, así que la última es una menos que la longitud:", tex: r`6 - 1 = 5` },
      { say: "La posición 6 no existe:", tex: da("lis[6]", "error") },
    ],
  },
  {
    id: "i3-append",
    lesson: "listas-y-posiciones",
    q: `¿Cómo queda la lista? ${cod("lis = [3, 1]", "lis.append(5)", "lis[0] = lis[2]")}`,
    options: [c("[5, 1, 5]"), c("[5, 1]"), c("[3, 1, 3]"), c("[1, 1, 5]")],
    answer: 0,
    steps: [
      { say: "Primero se añade el 5 al final:", tex: py("[3, 1, 5]") },
      { say: "Después, la posición 0 toma el valor de la 2. La 2 no cambia:", tex: py("[5, 1, 5]") },
    ],
  },
  {
    id: "i3-suma-posiciones",
    lesson: "recorrer-una-lista",
    q: `¿Qué escribe? ${cod("lis = [4, 2, 6]", "s = 0", "for x in lis:", "    s = s + x", "print(s)")}`,
    options: ["3", "12", "6", "0"],
    answer: 1,
    steps: [
      { say: "Con for x in lis, x toma los valores de la lista, no las posiciones:", tex: r`x = 4,\ 2,\ 6` },
      { say: "Se acumulan los tres:", tex: r`s = 4 + 2 + 6 = 12` },
    ],
  },
  {
    id: "i3-return-for",
    lesson: "recorrer-una-lista",
    q: `La función tendría que contar los n de la lista. ¿Qué devuelve ${c("contar([7, 2, 7], 7)")}? ${cod("def contar(lis, n):", "    c = 0", "    for x in lis:", "        if x == n:", "            c = c + 1", "        return c")}`,
    options: ["2", "0", "3", "1"],
    answer: 3,
    steps: [
      { say: "En la primera vuelta se cuenta el primer 7:", tex: r`c = 0 + 1 = 1` },
      { say: "El return está dentro del for, así que la función acaba en esa misma vuelta:", tex: py("return 1") },
    ],
  },
  {
    id: "i3-cambia-lista",
    lesson: "funciones-que-cambian-listas",
    q: `¿Qué escribe? ${cod("def f(lis, n):", "    lis[0] = n", "    n = 0", "v = [1, 2]", "k = 9", "f(v, k)", "print(v, k)")}`,
    options: [c("[9, 2] 9"), c("[1, 2] 9"), c("[9, 2] 0"), c("[1, 2] 0")],
    answer: 0,
    steps: [
      { say: "La lista no se copia: el cambio de lis se ve en v.", tex: `v = ${py("[9, 2]")}` },
      { say: "El número sí se copia: cambiar n no toca k.", tex: r`k = 9` },
    ],
  },
  {
    id: "i3-aux",
    lesson: "funciones-que-cambian-listas",
    q: `Con ${c("lis = [5, 8]")} se quiere intercambiar los dos valores. ¿Cómo queda la lista con este código? ${cod("lis[0] = lis[1]", "lis[1] = lis[0]")}`,
    options: [c("[8, 5]"), c("[5, 5]"), c("[8, 8]"), c("[5, 8]")],
    answer: 2,
    steps: [
      { say: "La primera línea pisa el 5, y ya no está en ningún sitio:", tex: py("[8, 8]") },
      { say: "La segunda copia el 8 que acaba de entrar en la posición 0:", tex: da("lis[1] = 8", "[8, 8]") },
    ],
  },
  {
    id: "i3-lower",
    lesson: "recorrer-y-construir-cadenas",
    q: `¿Qué escribe? ${cod('s = "Hola"', "s.upper()", "print(s)")}`,
    options: ["HOLA", "Hola", "hola", "Da error"],
    answer: 1,
    steps: [
      { say: "Un método de cadenas da otra cadena, y aquí no se guarda en ningún sitio:", tex: da("s.upper()", '"HOLA"') },
      { say: "La variable s sigue igual:", tex: da("print(s)", "Hola") },
    ],
  },
  {
    id: "i3-invertir",
    lesson: "recorrer-y-construir-cadenas",
    q: `¿Qué escribe? ${cod('t = ""', 'for x in "sol":', "    t = x + t", "print(t)")}`,
    options: ["sol", "l", "s", "los"],
    answer: 3,
    steps: [
      { say: "Cada letra se pone delante de lo que ya había:", tex: `${py('"s"')} \\to ${py('"os"')}` },
      { say: "La última que llega queda la primera:", tex: py('"los"') },
    ],
  },
  {
    id: "i3-matriz-indices",
    lesson: "matrices",
    q: `Con ${c("m = [[1, 2, 3], [4, 5, 6]]")}, ¿cuánto vale ${c("m[1][0]")}?`,
    options: ["2", "1", "4", "5"],
    answer: 2,
    steps: [
      { say: "El primer índice elige la fila:", tex: da("m[1]", "[4, 5, 6]") },
      { say: "El segundo, la columna dentro de esa fila:", tex: da("[4, 5, 6][0]", "4") },
    ],
  },
  {
    id: "i3-matriz-len",
    lesson: "matrices",
    q: `Una matriz ${c("m")} tiene 2 filas y 5 columnas. ¿Qué da ${c("len(m)")}?`,
    options: ["2", "5", "10", "7"],
    answer: 0,
    steps: [
      { say: "La matriz es una lista de filas, y len cuenta sus elementos:", tex: da("len(m)", "2") },
      { say: "Las columnas se cuentan en una fila:", tex: da("len(m[0])", "5") },
    ],
  },
  {
    id: "i3-fichero-texto",
    lesson: "ficheros-de-texto",
    q: `El fichero datos.txt tiene dos líneas: 4 y 6. ¿Qué escribe este programa? ${cod("s = 0", 'f = open("datos.txt")', "for lin in f:", "    s = s + lin", "f.close()", "print(s)")}`,
    options: ["10", "46", "Nada: da error", "0"],
    answer: 2,
    steps: [
      { say: "Lo que se lee de un fichero es texto:", tex: `${py("lin")} = ${py('"4\\n"')}` },
      { say: "Un número y un texto no se pueden sumar:", tex: da('0 + "4\\n"', "error") },
    ],
  },
  {
    id: "i3-split",
    lesson: "ficheros-de-texto",
    q: `¿Qué da ${c('"3,5 8".split(",")')}?`,
    options: [c('["3", "5", "8"]'), c("[3, 5, 8]"), c('["3,5", "8"]'), c('["3", "5 8"]')],
    answer: 3,
    steps: [
      { say: "Solo se corta por la coma, y hay una: salen dos trozos.", tex: r`1 + 1 = 2` },
      { say: "Los trozos son texto, y el espacio se queda en el segundo:", tex: py('["3", "5 8"]') },
    ],
  },
  {
    id: "i3-modo",
    lesson: "ficheros-de-texto",
    q: `El fichero lista.txt ya tiene 10 líneas. Se quiere añadir una más sin perder nada. ¿Cómo se abre?`,
    options: [c('open("lista.txt", "a")'), c('open("lista.txt", "w")'), c('open("lista.txt")'), c('open("lista.txt", "r")')],
    answer: 0,
    steps: [
      { say: "Con «a» se escribe a continuación de lo que hay:", tex: r`10 + 1 = 11` },
      { say: "Con «w» el fichero se vacía al abrirlo:", tex: r`0 + 1 = 1` },
    ],
  },
  {
    id: "i3-llamar",
    lesson: "el-problema-completo",
    q: `La función ${c("lee(nombre)")} devuelve una lista de listas con las notas de cada alumno, y ${c("media(lis)")}, la media de una lista de números. ¿Qué línea va dentro de este bucle? ${cod('datos = lee("notas.txt")', "for fila in datos:")}`,
    options: [c("print(media(datos))"), c("print(media(fila))"), c('print(media("fila"))'), c("print(fila(media))")],
    answer: 1,
    steps: [
      { say: "En cada vuelta, fila es la lista de notas de un alumno:", tex: `${py("fila")} = ${py("[6.0, 8.0, 7.0]")}` },
      { say: "Es justo lo que necesita media:", tex: da("media(fila)", "7.0") },
    ],
  },
];
