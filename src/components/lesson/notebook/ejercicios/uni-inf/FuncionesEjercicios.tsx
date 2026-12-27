"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { codigo, py } from "../../uni-inf/tema3";
import { traza } from "./PythonEjercicios";

/**
 * University; Fundamentos de Informática; Tema 3 Python II (funciones, listas, cadenas y ficheros): ejercicios agrupados
 * por tipo de pregunta de examen. Los que llevan `source` son de exámenes reales, sin decir de dónde. Dudas en
 * `src/lib/tutor/dudas/uni-inf3.ts`.
 */

const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
/** Empieza un apartado en este paso. */
const en = (part: string, step: ExerciseStep): ExerciseStep => ({ ...step, part });
const tt = (l: string) => `\\texttt{${l.replace(/[\\%_#&]/g, (x) => (x === "\\" ? "\\textbackslash{}" : `\\${x}`)).replace(/^ +/, (e) => "~".repeat(e.length))}}`;
/** Código de Python en el enunciado, en renglones aparte. */
const cod = (...lines: string[]) => `$$\\begin{array}{l}${lines.map(tt).join("\\\\")}\\end{array}$$`;
/** Lo mismo en letra pequeña, para programas con mucha sangría. */
const codFino = (...lines: string[]) => cod(...lines).replace("\\begin", "{\\footnotesize\\begin").replace("\\end{array}", "\\end{array}}");
/** Código corto dentro de la frase. */
const c = (code: string) => `$${tt(code)}$`;
const vale = (expr: string, valor: string, tipo: string) => `${py(expr)} \\to ${py(valor)}; \\quad \\text{${tipo}}`;
const da = (expr: string, valor: string) => `${py(expr)} \\to ${py(valor)}`;

const LEER = "Leer y corregir código";
const LISTAS = "Escribir funciones";
const CADENAS = "Cadenas de caracteres";
const MATRICES = "Matrices";
const FICHEROS = "Ficheros de texto";
const COMPLETO = "El problema completo";
const EXAMEN = "Examen final";
const LABORATORIO = "Examen de laboratorio";

export const EXERCISES: ExerciseSpec[] = [
  // ── Leer y corregir código ───────────────────────────────────────────
  {
    title: "Una lista con de todo",
    level: "basico",
    lesson: 2,
    kind: LEER,
    source: EXAMEN,
    statement: `Con ${c("a = 2")} y ${c('b = ["a", 1.7, a, "tres"]')}, da el valor y el tipo de cada expresión, o la causa del error. ${cod("1) b[3] * a", "2) b[1] * b[a]", "3) str(b[2]) * b[1]", "4) b[0] + b[3] * b[2]", "5) a ** b[a]")}`,
    steps: [
      s(vale('"tres" * 2', '"trestres"', "str"), "1) Leemos la posición 3, que es un texto, y lo repetimos."),
      s(vale("1.7 * 2", "3.4", "float"), "2) Resolvemos antes el corchete: b[a] es b[2], que guarda el valor de a."),
      s(`${py('"2" * 1.7')} \\to \\text{error}`, "3) Convertimos el 2 en texto, y no podemos repetirlo un número float de veces."),
      s(vale('"a" + "trestres"', '"atrestres"', "str"), "4) Repetimos primero y unimos después."),
      s(vale("2 ** 2", "4", "int"), "5) Elevamos un entero a otro entero."),
    ],
    answer: "\"trestres\"; 3.4; error (str * float); \"atrestres\"; 4",
  },
  {
    title: "¿Es de verdad el mayor?",
    level: "basico",
    lesson: 3,
    kind: LEER,
    source: EXAMEN,
    statement: `¿Qué escribe este programa? ${codFino("a = [7, 9.5, 5, 1.2, 9.3, 9.4, 12]", "m = a[0]", "for i in range(1, len(a), 2):", "    if a[i] > m:", "        m = a[i]", "print(m)")}`,
    steps: [
      s(`${py("range(1, 7, 2)")} \\to 1,\\ 3,\\ 5`, "La lista tiene 7 elementos. Escribimos los valores que toma i."),
      {
        say: "Rellenamos la tabla: solo cambiamos m si la casilla es mayor.",
        walk: traza(["i", "a[i]", "m"], ["", "", 7], [
          { v: [1, 9.5, 9.5], num: `${da("9.5 > 7", "True")}; \\quad m = 9.5` },
          { v: [3, 1.2, 9.5], num: da("1.2 > 9.5", "False") },
          { v: [5, 9.4, 9.5], num: da("9.4 > 9.5", "False") },
        ]),
      },
      s("m = 9.5", "Leemos m al acabar. El 12 está en la posición 6, y por ahí no pasamos."),
    ],
    answer: "Escribe 9.5",
  },
  {
    title: "Una función que cambia la lista",
    level: "medio",
    lesson: 4,
    kind: LEER,
    source: EXAMEN,
    statement: `¿Qué escribe este programa si se teclea 4? ¿Y si se teclea 7? ${codFino("def mi_funcion(lis, i):", "    if i < len(lis):", "        lis[i] = lis[i] * i", "        return i + 1", "    else:", "        return len(lis)", "", "x = int(input())", "lista = [1, 2, 3, 4, 5, 6, 7]", "print(mi_funcion(lista, x))", "print(lista)")}`,
    steps: [
      en("Con 4", s(da("4 < 7", "True"), "Comparamos i con la longitud de la lista: entramos en el if.")),
      s(`${py("lis[4] = 5 * 4 = 20")}; \\quad ${py("return 5")}`, "Cambiamos la casilla 4, que guarda un 5, y devolvemos i + 1."),
      s(codigo("5", "[1, 2, 3, 4, 20, 6, 7]"), "Escribimos lo devuelto y después la lista, que ha cambiado también fuera de la función."),
      en("Con 7", s(`${da("7 < 7", "False")}; \\quad ${py("return 7")}`, "Ahora vamos al else: no tocamos la lista y devolvemos su longitud.")),
      s(codigo("7", "[1, 2, 3, 4, 5, 6, 7]"), "Escribimos el 7 y la lista, que sigue igual."),
    ],
    answer: "Con 4: 5 y [1, 2, 3, 4, 20, 6, 7]. Con 7: 7 y la lista sin cambios",
  },
  {
    title: "Contar números de un fichero",
    level: "medio",
    lesson: 7,
    kind: LEER,
    source: EXAMEN,
    statement: `El fichero num.txt tiene, uno en cada línea, los números 7, 3, 5, 1, 3, 5 y 2. ¿Qué devuelven ${c("contar(1, 5)")}, ${c("contar(4, 3)")} y ${c("contar(7, 10)")}? ${codFino("def contar(a, b):", '    f = open("num.txt")', "    c = 0", "    for n in f:", "        x = int(n)", "        if x > a and x < b:", "            c = c + 1", "    f.close()", "    return c")}`,
    steps: [
      s("a < x < b", "Interpretamos la condición: contamos los números entre a y b, sin incluir ninguno de los dos."),
      s(String.raw`1 < x < 5:\quad 3,\ 3,\ 2 \to 3`, "Con 1 y 5 nos quedamos con el 3, que sale dos veces, y el 2."),
      s(String.raw`4 < x < 3:\quad \text{ninguno} \to 0`, "Con 4 y 3 no podemos cumplir las dos cosas a la vez."),
      s(String.raw`7 < x < 10:\quad \text{ninguno} \to 0`, "Con 7 y 10 el 7 no vale, porque la comparación es estricta, y no hay ninguno mayor."),
    ],
    answer: "3, 0 y 0",
  },
  {
    title: "La función con errores",
    level: "basico",
    lesson: 1,
    kind: LEER,
    source: EXAMEN,
    statement: `Esta función debería calcular la media de tres números. Reescríbela sin errores. ${cod("define media(n1 n2 n3);", "    M = n1+n2+n3 / flota(2)", "    retrun m")}`,
    steps: [
      s(codigo("def media(n1, n2, n3):"), "Corregimos la cabecera: def, comas entre los parámetros y dos puntos al final."),
      s(codigo("    m = (n1 + n2 + n3) / 3"), "En la cuenta ponemos el paréntesis y dividimos entre 3, que son los números. Con / ya no hace falta float."),
      s(codigo("    return m"), "Escribimos bien return y usamos el mismo nombre: M y m son variables distintas."),
      s(da("media(4, 9, 2)", "5.0"), "Probamos con tres números: 15 entre 3."),
    ],
    answer: "Hay errores en las tres líneas",
    answerTex: codigo("def media(n1, n2, n3):", "    m = (n1 + n2 + n3) / 3", "    return m"),
  },
  // ── Escribir funciones ────────────────────────────────────────────────
  {
    title: "Contar sin usar count",
    level: "basico",
    lesson: 3,
    kind: LISTAS,
    source: EXAMEN,
    statement: `El método ${c("lis.count(n)")} dice cuántas veces aparece n en la lista. Escribe una función contar, con su docstring, que haga lo mismo sin usar ese método.`,
    steps: [
      s(codigo("def contar(lis, n):"), "Recibimos dos datos: la lista y lo que se busca."),
      s(codigo('    """Veces que está n en lis."""'), "Ponemos el docstring: una frase entre tres comillas, justo debajo de la cabecera."),
      s(codigo("    c = 0", "    for x in lis:", "        if x == n:", "            c = c + 1"), "Recorremos la lista y sumamos 1 en cada coincidencia."),
      s(codigo("    return c"), "Devolvemos la cuenta, a la altura del for."),
      s(da("contar([5, 9, 7, 7], 7)", "2"), "Probamos con una lista corta."),
    ],
    answer: "Un contador dentro de un for",
    answerTex: codigo("def contar(lis, n):", '    """Veces que está n en lis."""', "    c = 0", "    for x in lis:", "        if x == n:", "            c = c + 1", "    return c"),
  },
  {
    title: "Las tiradas de un dado",
    level: "basico",
    lesson: 3,
    kind: LISTAS,
    source: EXAMEN,
    statement: `Las tiradas de un dado están en una lista L. Usando la función ${c("contar(lista, numero)")} del ejercicio anterior, escribe un programa que diga cuántas veces ha salido cada número del dado.`,
    steps: [
      s(codigo("for i in range(1, 7):"), "Repetimos para cada cara del dado, del 1 al 6."),
      s(codigo("    veces = contar(L, i)"), "Llamamos a la función con la lista y la cara, y guardamos lo que devuelve."),
      s(codigo('    print(i, "ha salido", veces, "veces")'), "Escribimos el resultado de esa cara, dentro del bucle."),
      s(`L = ${py("[2, 6, 2]")}: \\quad ${da("contar(L, 2)", "2")}`, "Probamos: en la vuelta del 2 escribe «2 ha salido 2 veces»."),
    ],
    answer: "Un for de 1 a 6 que llama a contar",
    answerTex: codigo("for i in range(1, 7):", "    veces = contar(L, i)", '    print(i, "ha salido", veces, "veces")'),
  },
  {
    title: "Todos los sietes a cero",
    level: "medio",
    lesson: 4,
    kind: LISTAS,
    source: EXAMEN,
    statement: `El método ${c("lis.index(n)")} da la posición del primer n de la lista, o un error si no está. Con ${c("lis = [5, 9, 7, 7, 3, 2, 7, 6]")}, escribe un programa que cambie todos los 7 por 0 usando index y la función ${c("contar(lis, n)")}, y que muestre la lista. Tiene que valer para cualquier lista.`,
    steps: [
      s(da("contar(lis, 7)", "3"), "Contamos los sietes: así sabemos cuántas veces podemos llamar a index sin que dé error."),
      s(codigo("for k in range(contar(lis, 7)):"), "Repetimos ese número de veces. La k no la usamos, solo cuenta vueltas."),
      s(codigo("    i = lis.index(7)", "    lis[i] = 0"), "Buscamos el primer 7 y lo cambiamos. En la vuelta siguiente, index encuentra otro."),
      s(codigo("print(lis)"), "Mostramos la lista al salir del bucle."),
      s(`${py("i = 2, 3, 6")} \\to ${py("[5, 9, 0, 0, 3, 2, 0, 6]")}`, "Comprobamos con la lista del enunciado."),
    ],
    answer: "[5, 9, 0, 0, 3, 2, 0, 6]",
    answerTex: codigo("lis = [5, 9, 7, 7, 3, 2, 7, 6]", "for k in range(contar(lis, 7)):", "    i = lis.index(7)", "    lis[i] = 0", "print(lis)"),
  },
  {
    title: "Intercambiar y decir cuál es el menor",
    level: "medio",
    lesson: 4,
    kind: LISTAS,
    source: EXAMEN,
    statement: "Escribe una función que reciba una lista y dos índices, i y j, intercambie los elementos de esas posiciones y devuelva el índice del menor de los dos, ya intercambiados.",
    steps: [
      s(codigo("def intercambia(lis, i, j):"), "Recibimos tres datos."),
      s(codigo("    aux = lis[i]", "    lis[i] = lis[j]", "    lis[j] = aux"), "Guardamos uno antes de pisarlo y hacemos el cambio."),
      s(codigo("    if lis[i] < lis[j]:", "        return i", "    else:", "        return j"), "Comparamos los valores nuevos y devolvemos la posición, no el valor."),
      s(`${py("v = [11, 7, 12]")}; \\quad ${da("intercambia(v, 0, 1)", "0")}`, "Probamos: v queda como [7, 11, 12], y el menor de los dos está en la posición 0."),
    ],
    answer: "Cambia la lista y devuelve i o j",
    answerTex: codigo("def intercambia(lis, i, j):", "    aux = lis[i]", "    lis[i] = lis[j]", "    lis[j] = aux", "    if lis[i] < lis[j]:", "        return i", "    else:", "        return j"),
  },
  {
    title: "La mínima delante y la máxima detrás",
    level: "reto",
    lesson: 4,
    kind: LISTAS,
    source: EXAMEN,
    statement: `Con ${c("lis = [11, 7, 12, 10, 13, 9, 8]")}, escribe un programa que ponga la temperatura mínima al principio y la máxima al final, sin ordenar la lista. Usa la función ${c("intercambia(lis, i, j)")} del ejercicio anterior; puedes usar ${c("min")}, ${c("max")} e ${c("index")}.`,
    steps: [
      s(codigo("p = lis.index(min(lis))", "intercambia(lis, 0, p)"), "Buscamos dónde está la mínima y la intercambiamos con la primera."),
      s(`p = 1 \\to ${py("[7, 11, 12, 10, 13, 9, 8]")}`, "Seguimos la lista: el 7 y el 11 cambian de sitio."),
      s(codigo("q = lis.index(max(lis))", "intercambia(lis, len(lis) - 1, q)"), "Buscamos ahora la máxima, en la lista ya cambiada, y la llevamos a la última posición."),
      s(`q = 4 \\to ${py("[7, 11, 12, 10, 8, 9, 13]")}`, "El 13 pasa al final y el 8 ocupa su sitio. Mostramos la lista con print."),
    ],
    answer: "[7, 11, 12, 10, 8, 9, 13]",
    answerTex: codigo("lis = [11, 7, 12, 10, 13, 9, 8]", "p = lis.index(min(lis))", "intercambia(lis, 0, p)", "q = lis.index(max(lis))", "intercambia(lis, len(lis) - 1, q)", "print(lis)"),
  },
  {
    title: "Truncar una lista",
    level: "medio",
    lesson: 4,
    kind: LISTAS,
    source: EXAMEN,
    statement: "Define una función truncar_n que reciba una lista de enteros y un número n. Los elementos mayores que n se cambian por n, y la función devuelve cuántos cambios ha hecho. Con [3, 4, 5, 2] y 3 devuelve 2, y la lista queda [3, 3, 3, 2].",
    steps: [
      s(codigo("def truncar_n(lis, n):", "    cambios = 0"), "Recibimos la lista y el límite, y preparamos el contador."),
      s(codigo("    for i in range(len(lis)):"), "Recorremos por posiciones, porque vamos a cambiar la lista."),
      s(codigo("        if lis[i] > n:", "            lis[i] = n", "            cambios = cambios + 1"), "Si el valor se pasa, lo cambiamos y contamos un cambio más."),
      s(codigo("    return cambios"), "Devolvemos el contador. La lista no hace falta devolverla: ya está cambiada."),
      s(`${py("[3, 4, 5, 2]")} \\to ${py("[3, 3, 3, 2]")}; \\quad ${py("return 2")}`, "Comprobamos con el ejemplo: cambian el 4 y el 5."),
    ],
    answer: "Cambia la lista y devuelve el número de cambios",
    answerTex: codigo("def truncar_n(lis, n):", "    cambios = 0", "    for i in range(len(lis)):", "        if lis[i] > n:", "            lis[i] = n", "            cambios = cambios + 1", "    return cambios"),
  },
  {
    title: "El número combinatorio",
    level: "medio",
    lesson: 1,
    kind: LISTAS,
    source: EXAMEN,
    statement: String.raw`El número combinatorio de n sobre m es $\dfrac{n!}{(n-m)!\,m!}$. a) Escribe una función fact(n) que devuelva el factorial de n. b) Escribe un programa que lea n y m, los vuelva a pedir mientras no se cumpla $n \ge m \ge 0$ y escriba el combinatorio.`,
    steps: [
      en("a) La función", s(codigo("def fact(n):", "    f = 1", "    for i in range(2, n + 1):", "        f = f * i", "    return f"), "Multiplicamos de 2 a n. Empezamos en 1, así que con 0 y con 1 también sale bien.")),
      en("b) El programa", s(codigo('n = int(input("n: "))', 'm = int(input("m: "))'), "Leemos los dos números por primera vez.")),
      s(codigo("while n < m or m < 0:", '    n = int(input("n: "))', '    m = int(input("m: "))'), "Negamos la condición correcta con De Morgan, y mientras se cumpla la negada volvemos a pedir."),
      s(codigo("c = fact(n) // (fact(n - m) * fact(m))", "print(c)"), "Llamamos tres veces a la función. Con // el resultado queda entero."),
      s(String.raw`n = 5,\ m = 2:\quad \tfrac{120}{6 \cdot 2} = 10`, "Probamos con 5 sobre 2."),
    ],
    answer: "Con n = 5 y m = 2 escribe 10",
  },
  // ── Cadenas ─────────────────────────────────────────────────────────────
  {
    title: "¿Cuántas veces aparece la letra?",
    level: "basico",
    lesson: 5,
    kind: CADENAS,
    source: EXAMEN,
    statement: "Escribe un programa que lea una cadena y un carácter. Si alguno está vacío, avisa de que los datos no son correctos. Si no, escribe cuántas veces aparece el carácter en la cadena. Con Manolo y o tiene que salir 2.",
    steps: [
      s(codigo('cadena = input("Cadena: ")', 'car = input("Carácter: ")'), "Leemos los dos textos, sin convertir nada."),
      s(codigo('if cadena == "" or car == "":', '    print("Datos incorrectos")'), "Comprobamos si falta alguno: con or basta uno vacío."),
      s(codigo("else:", "    n = 0", "    for x in cadena:", "        if x == car:", "            n = n + 1"), "Si están los dos, recorremos la cadena y contamos."),
      s(codigo('    print(car, "sale", n, "veces")'), "Escribimos el resultado fuera del for, pero dentro del else."),
    ],
    answer: "Con Manolo y o escribe: o sale 2 veces",
    answerTex: codigo('cadena = input("Cadena: ")', 'car = input("Carácter: ")', 'if cadena == "" or car == "":', '    print("Datos incorrectos")', "else:", "    n = 0", "    for x in cadena:", "        if x == car:", "            n = n + 1", '    print(car, "sale", n, "veces")'),
  },
  {
    title: "Frases sin vocales",
    level: "medio",
    lesson: 5,
    kind: CADENAS,
    source: EXAMEN,
    statement: `a) Escribe una función quitar_vocales que reciba una cadena en minúsculas y sin tildes y devuelva otra igual, pero con las vocales cambiadas por guiones bajos. b) Escribe un programa que lea frases hasta que se teclee la cadena vacía, las guarde ya cambiadas en una lista y al final escriba la lista. «esto es un examen» se convierte en ${c("_st_ _s _n _x_m_n")}.`,
    steps: [
      en("a) La función", s(codigo("def quitar_vocales(cadena):", '    nueva = ""'), "Recibimos la cadena y preparamos otra vacía: la original no se puede cambiar.")),
      s(codigo("    for x in cadena:", '        if x in "aeiou":', '            nueva = nueva + "_"', "        else:", "            nueva = nueva + x"), "Letra a letra, unimos un guion bajo si es vocal, y la propia letra si no lo es."),
      s(codigo("    return nueva"), "Devolvemos la cadena construida."),
      en("b) El programa", s(codigo("frases = []", 'frase = input("Frase: ")', 'while frase != "":'), "Empezamos con la lista vacía y leemos la primera. El centinela es la cadena vacía.")),
      s(codigo("    frases.append(quitar_vocales(frase))", '    frase = input("Frase: ")'), "Añadimos lo que devuelve la función y leemos la siguiente frase."),
      s(codigo('print("Lista de frases:")', "print(frases)"), "Escribimos la lista al salir del bucle."),
    ],
    answer: "Una función que construye la cadena y un bucle con centinela",
  },
  {
    title: "¿Es un número hexadecimal?",
    level: "medio",
    lesson: 5,
    kind: CADENAS,
    source: EXAMEN,
    statement: "Escribe un programa que lea una cadena que representa un número hexadecimal: solo puede tener cifras del 0 al 9 y letras de la A a la F. Si no lo cumple, escribe «Formato incorrecto»; si lo cumple, escribe cuántas F tiene. Con 12FA2F salen 2; con G123, el aviso.",
    steps: [
      s(codigo('num = input("Hexadecimal: ")', 'validos = "0123456789ABCDEF"'), "Leemos la cadena y ponemos en otra todos los caracteres permitidos."),
      s(codigo("correcto = True", "for x in num:", "    if x not in validos:", "        correcto = False"), "Suponemos que está bien, y basta un carácter malo para cambiar de idea."),
      s(codigo("if correcto:", "    n = 0", "    for x in num:", '        if x == "F":', "            n = n + 1", "    print(n)"), "Si sigue siendo correcta, contamos las F."),
      s(codigo("else:", '    print("Formato incorrecto")'), "Si no lo es, avisamos."),
      s(`${py('"G" not in validos')} \\to ${py("True")}`, "Probamos con G123: ya en la primera letra pasa a False, y no vuelve a True."),
    ],
    answer: "Con 12FA2F escribe 2; con G123, Formato incorrecto",
    answerTex: codigo('num = input("Hexadecimal: ")', 'validos = "0123456789ABCDEF"', "correcto = True", "for x in num:", "    if x not in validos:", "        correcto = False", "if correcto:", "    n = 0", "    for x in num:", '        if x == "F":', "            n = n + 1", "    print(n)", "else:", '    print("Formato incorrecto")'),
  },
  // ── Matrices ────────────────────────────────────────────────────────────
  {
    title: "La media de cada fila",
    level: "basico",
    lesson: 6,
    kind: MATRICES,
    source: LABORATORIO,
    statement: "Escribe una función medias_matriz que reciba una matriz, como lista de listas de enteros, y devuelva una lista con la media de cada fila, redondeada a dos decimales. Pruébala con [[4, 5], [2, 9]].",
    steps: [
      s(codigo("def medias_matriz(m):", "    medias = []"), "Recibimos la matriz y preparamos la lista de resultados."),
      s(codigo("    for fila in m:", "        suma = 0"), "Vamos fila a fila. El acumulador se pone a 0 en cada una, así que va dentro."),
      s(codigo("        for x in fila:", "            suma = suma + x"), "Sumamos los números de esa fila."),
      s(codigo("        med = suma / len(fila)", "        medias.append(round(med, 2))"), "Acabada la fila, dividimos entre cuántos tiene, redondeamos y añadimos."),
      s(codigo("    return medias"), "Devolvemos la lista cuando ya hemos visto todas las filas."),
      s(`\\tfrac{4 + 5}{2} = 4.5; \\quad \\tfrac{2 + 9}{2} = 5.5`, "Probamos: devuelve [4.5, 5.5]."),
    ],
    answer: "[4.5, 5.5]",
    answerTex: codigo("def medias_matriz(m):", "    medias = []", "    for fila in m:", "        suma = 0", "        for x in fila:", "            suma = suma + x", "        med = suma / len(fila)", "        medias.append(round(med, 2))", "    return medias"),
  },
  {
    title: "La matriz del revés",
    level: "medio",
    lesson: 6,
    kind: MATRICES,
    source: LABORATORIO,
    statement: "Escribe una función invierte_matriz que reciba una matriz como lista de listas y cambie el orden de sus filas: la primera pasa a ser la última, la segunda la penúltima, y así todas. No devuelve nada.",
    steps: [
      s(codigo("def invierte_matriz(m):", "    n = len(m)"), "Recibimos la matriz y guardamos cuántas filas tiene."),
      s(`i \\to n - 1 - i`, "Buscamos la pareja de cada fila: la 0 con la última, n - 1; la 1 con n - 2."),
      s(codigo("    for i in range(n // 2):"), "Vamos solo hasta la mitad. Si siguiéramos, desharíamos los cambios."),
      s(codigo("        aux = m[i]", "        m[i] = m[n - 1 - i]", "        m[n - 1 - i] = aux"), "Intercambiamos las dos filas enteras, con una variable auxiliar."),
      s(`${py("[[1], [2], [3]]")} \\to ${py("[[3], [2], [1]]")}`, "Probamos con tres filas: la del centro no se mueve."),
    ],
    answer: "Intercambia cada fila de la primera mitad con su pareja",
    answerTex: codigo("def invierte_matriz(m):", "    n = len(m)", "    for i in range(n // 2):", "        aux = m[i]", "        m[i] = m[n - 1 - i]", "        m[n - 1 - i] = aux"),
  },
  {
    title: "Truncar una matriz",
    level: "reto",
    lesson: 6,
    kind: MATRICES,
    source: EXAMEN,
    statement: `Escribe un programa que pida un valor y trunque con él la matriz ${c("[[1,2,3,2], [2,3,4,3], [3,4,5,2]]")}, usando la función ${c("truncar_n(lis, n)")}, que trunca una lista y devuelve el número de cambios. Al final escribe cuántos datos han cambiado, qué tanto por ciento son y cómo queda la matriz, por filas. Prueba con el valor 3.`,
    steps: [
      s(codigo("mat = [[1,2,3,2], [2,3,4,3], [3,4,5,2]]", 'n = int(input("Nivel: "))'), "Ponemos la matriz del enunciado y leemos el nivel."),
      s(codigo("cambios = 0", "for fila in mat:", "    cambios = cambios + truncar_n(fila, n)"), "Aplicamos la función a cada fila y acumulamos lo que devuelve."),
      s(codigo("total = len(mat) * len(mat[0])", "print(cambios, 100 * cambios / total)"), "Calculamos cuántos datos hay, filas por columnas, y el porcentaje."),
      s(codigo("for fila in mat:", "    for x in fila:", '        print(x, end=" ")', "    print()"), "Escribimos la matriz por filas."),
      s(String.raw`0 + 1 + 2 = 3; \quad 100 \cdot \tfrac{3}{12} = 25`, "Probamos con 3: en la segunda fila cambia el 4, y en la tercera, el 4 y el 5."),
    ],
    answer: "3 cambios, el 25.0 %; la matriz queda 1 2 3 2; 2 3 3 3; 3 3 3 2",
    answerTex: codigo("1 2 3 2", "2 3 3 3", "3 3 3 2"),
  },
  // ── Ficheros ────────────────────────────────────────────────────────────
  {
    title: "Las medias aprobadas",
    level: "basico",
    lesson: 7,
    kind: FICHEROS,
    source: EXAMEN,
    statement: `El fichero notas.txt tiene en cada línea las 3 notas de un alumno, separadas por comas. Usando la función ${c("media(n1, n2, n3)")}, escribe un programa que muestre la media de los alumnos que han aprobado.`,
    steps: [
      s(codigo('f = open("notas.txt")', "for lin in f:"), "Abrimos el fichero y lo recorremos línea a línea."),
      s(codigo('    p = lin.split(",")'), "Cortamos la línea por las comas: tenemos una lista de tres textos."),
      s(codigo("    n1 = float(p[0])", "    n2 = float(p[1])", "    n3 = float(p[2])"), "Convertimos cada trozo en número. Con float, porque las notas pueden llevar decimales."),
      s(codigo("    m = media(n1, n2, n3)", "    if m >= 5:", '        print("La media es", m)'), "Llamamos a la función y escribimos solo si aprueba."),
      s(codigo("f.close()"), "Cerramos el fichero fuera del bucle."),
    ],
    answer: "Una vuelta por alumno: cortar, convertir, llamar y decidir",
    answerTex: codigo('f = open("notas.txt")', "for lin in f:", '    p = lin.split(",")', "    n1 = float(p[0])", "    n2 = float(p[1])", "    n3 = float(p[2])", "    m = media(n1, n2, n3)", "    if m >= 5:", '        print("La media es", m)', "f.close()"),
  },
  {
    title: "Buscar una palabra en un fichero",
    level: "medio",
    lesson: 7,
    kind: FICHEROS,
    source: LABORATORIO,
    statement: "Escribe una función que reciba el nombre de un fichero de texto y una palabra, y devuelva cuántas veces aparece esa palabra. Las palabras están separadas por espacios. Escribe también el programa que pide los dos datos y muestra el resultado.",
    steps: [
      en("La función", s(codigo("def cuenta(nombre, palabra):", "    n = 0", "    f = open(nombre)"), "Recibimos los dos datos, preparamos el contador y abrimos el fichero.")),
      s(codigo("    for lin in f:", "        for p in lin.split():"), "Cortamos cada línea por los espacios y recorremos sus palabras."),
      s(codigo("            if p == palabra:", "                n = n + 1"), "Contamos si la palabra coincide entera."),
      s(codigo("    f.close()", "    return n"), "Cerramos y devolvemos, en ese orden."),
      en("El programa", s(codigo('nombre = input("Fichero: ")', 'palabra = input("Palabra: ")', "print(cuenta(nombre, palabra))"), "Pedimos los datos, llamamos a la función y escribimos lo que devuelve.")),
    ],
    answer: "Dos bucles: uno para las líneas y otro para las palabras",
  },
  {
    title: "Guardar los precios",
    level: "medio",
    lesson: 7,
    kind: FICHEROS,
    source: LABORATORIO,
    statement: `Un programa tiene los nombres de unos medicamentos en la lista nombres y sus precios sin IVA en la lista precios, en el mismo orden. a) Escribe una función precio_con_iva que reciba un precio y lo devuelva aumentado en un 4 %. b) Escribe en listado.txt una línea por medicamento: el nombre, un tabulador (${c('"\\t"')}) y el precio con IVA, con dos decimales.`,
    steps: [
      en("a) La función", s(codigo("def precio_con_iva(precio):", "    return precio * 1.04"), "Aumentar un 4 % es multiplicar por 1.04. Podemos devolver la cuenta directamente.")),
      en("b) El fichero", s(codigo('f = open("listado.txt", "w")'), "Abrimos para escribir: si no existe, se crea.")),
      s(codigo("for i in range(len(nombres)):", "    pvp = precio_con_iva(precios[i])", "    pvp = round(pvp, 2)"), "Recorremos por posiciones: la misma i nos sirve para las dos listas."),
      s(codigo('    f.write(nombres[i] + "\\t")', '    f.write(str(pvp) + "\\n")'), "Escribimos el nombre con el tabulador y, detrás, el precio pasado a cadena. El salto de línea va al final."),
      s(codigo("f.close()"), "Cerramos al terminar: así nos aseguramos de que todo queda guardado."),
      s(String.raw`4 \cdot 1{,}04 = 4{,}16`, "Probamos: un medicamento de 4 € queda en 4.16."),
    ],
    answer: "Una línea por medicamento, con write",
    answerTex: codigo('f = open("listado.txt", "w")', "for i in range(len(nombres)):", "    pvp = precio_con_iva(precios[i])", "    pvp = round(pvp, 2)", '    f.write(nombres[i] + "\\t")', '    f.write(str(pvp) + "\\n")', "f.close()"),
  },
  // ── El problema completo ────────────────────────────────────────────────
  {
    title: "Datos dentro de un rango",
    level: "reto",
    lesson: 8,
    kind: COMPLETO,
    source: LABORATORIO,
    statement: "Cada línea de un fichero tiene enteros positivos separados por espacios, no siempre los mismos. Escribe: a) una función que reciba el nombre del fichero y devuelva una lista de listas con los números de cada línea; b) una función que reciba esa lista y dos límites, y devuelva cuántos datos están entre ellos, incluidos; c) un programa que pida el fichero y los límites y escriba cuántos datos hay en el rango y qué porcentaje del total son.",
    steps: [
      en("a) Leer", s(codigo("def lee(nombre):", "    datos = []", "    f = open(nombre)"), "Preparamos la lista de filas y abrimos el fichero.")),
      s(codigo("    for lin in f:", "        fila = lin.split()", "        for i in range(len(fila)):", "            fila[i] = int(fila[i])", "        datos.append(fila)"), "Cortamos cada línea, convertimos cada trozo y añadimos la fila entera."),
      s(codigo("    f.close()", "    return datos"), "Cerramos y devolvemos la lista de listas."),
      en("b) Contar", s(codigo("def en_rango(datos, inf, sup):", "    n = 0", "    for fila in datos:", "        for x in fila:", "            if x >= inf and x <= sup:", "                n = n + 1", "    return n"), "Recorremos la lista de listas con dos bucles y contamos los que están entre los límites.")),
      en("c) Programa", s(codigo('datos = lee(input("Fichero: "))', 'inf = int(input("Desde: "))', 'sup = int(input("Hasta: "))', "n = en_rango(datos, inf, sup)"), "Pedimos los datos y llamamos a las dos funciones, guardando lo que devuelven.")),
      s(codigo("total = 0", "for fila in datos:", "    total = total + len(fila)"), "Contamos cuántos datos hay. Como las filas no son iguales, sumamos la longitud de cada una."),
      s(codigo("print(n, 100 * n / total)"), "Escribimos la cantidad y el porcentaje."),
      s(String.raw`\text{[[3, 8], [5, 1, 9]], de 3 a 8}: \quad n = 3,\quad 100 \cdot \tfrac{3}{5} = 60`, "Probamos con cinco datos: valen el 3, el 8 y el 5."),
    ],
    answer: "Con [[3, 8], [5, 1, 9]] y el rango de 3 a 8: 3 datos, el 60.0 %",
  },
  {
    title: "¿Cuántas frases son palíndromos?",
    level: "reto",
    lesson: 8,
    kind: COMPLETO,
    source: LABORATORIO,
    statement: "Un palíndromo se lee igual al derecho y al revés, sin contar espacios ni signos. Un fichero tiene una frase corta en cada línea. Escribe: a) una función que reciba el nombre del fichero y devuelva la lista de frases; b) una función que devuelva la frase limpia: en minúsculas y solo con letras; c) una función que devuelva una cadena invertida; d) un programa que pida el fichero, diga de cada frase si es un palíndromo y, al final, cuántas lo son. No hay tildes.",
    steps: [
      en("a) Leer", s(codigo("def lee(nombre):", "    frases = []", "    f = open(nombre)", "    for lin in f:", "        frases.append(lin.strip())", "    f.close()", "    return frases"), "Añadimos cada línea a la lista. Con strip le quitamos el salto de línea.")),
      en("b) Limpiar", s(codigo("def limpia(s):", '    letras = "abcdefghijklmnñopqrstuvwxyz"', '    nueva = ""', "    for c in s.lower():", "        if c in letras:", "            nueva = nueva + c", "    return nueva"), "Pasamos a minúsculas y construimos otra cadena solo con las letras.")),
      en("c) Invertir", s(codigo("def invierte(s):", '    nueva = ""', "    for c in s:", "        nueva = c + nueva", "    return nueva"), "Ponemos cada letra delante de lo que llevamos.")),
      en("d) Programa", s(codigo('frases = lee(input("Fichero: "))', "n = 0", "for frase in frases:", "    s = limpia(frase)"), "Leemos las frases, preparamos el contador y limpiamos cada una.")),
      s(codigo("    if s == invierte(s):", '        print(frase, "es palíndromo")', "        n = n + 1", "    else:", '        print(frase, "NO es palíndromo")'), "Comparamos la frase limpia con su inversa. Escribimos la original, que es la que se entiende."),
      s(codigo('print(n, "de", len(frases))'), "Escribimos el recuento al salir del bucle."),
      s(`${py('"Amigo no gima."')} \\to ${py('"amigonogima"')}`, "Probamos: limpia e invertida sale igual, así que es un palíndromo."),
    ],
    answer: "«Amigo no gima.» es palíndromo; «De tal palo, tal astilla.» no lo es",
  },
];

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function FuncionesEjercicios() {
  return (
    <ExerciseNotebook id="inf3-ejercicios" title="Python II: funciones, listas, cadenas y ficheros" level="Fundamentos de Informática; Tema 3" exercises={EXERCISES} figures={FIGURES} />
  );
}
