"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import type { TableWalk } from "../table-walk";
import { codigo, py } from "../../uni-inf/tema2";

/**
 * University; Fundamentos de Informática; Tema 2 Python I (expresiones y control de flujo): ejercicios agrupados por
 * tipo de pregunta de examen. Los que llevan `source` son de exámenes reales, sin decir de dónde. Las trazas se
 * rellenan vuelta a vuelta con `TableWalk`. Dudas en `src/lib/tutor/dudas/uni-inf2.ts`.
 */

const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
const tt = (l: string) => `\\texttt{${l.replace(/%/g, "\\%").replace(/^ +/, (e) => "~".repeat(e.length))}}`;
/** Código de Python en el enunciado, en renglones aparte; los espacios del principio de cada uno se conservan. */
const cod = (...lines: string[]) => `$$\\begin{array}{l}${lines.map(tt).join("\\\\")}\\end{array}$$`;
/** Lo mismo en letra pequeña, para programas con mucha sangría. */
const codFino = (...lines: string[]) => cod(...lines).replace("\\begin", "{\\footnotesize\\begin").replace("\\end{array}", "\\end{array}}");
/** Código corto dentro de la frase. */
const c = (code: string) => `$${tt(code)}$`;
/** Expresión, resultado y tipo. */
const vale = (expr: string, valor: string, tipo: string) => `${py(expr)} \\to ${py(valor)}; \\quad \\text{${tipo}}`;
const falla = (expr: string) => `${py(expr)} \\to \\text{error}`;

type Vuelta = { v: readonly (string | number)[]; num: string; why?: string };
/** Tabla de iteraciones: una columna por vuelta, que se escribe entera de una vez. */
export function traza(vars: readonly string[], inicio: readonly (string | number)[], vueltas: readonly Vuelta[]): TableWalk {
  return {
    unit: "Vuelta",
    tables: [
      {
        id: "t",
        title: "Tabla de iteraciones",
        cols: vueltas.map((_, k) => String(k + 1)),
        lead: "inicio",
        rows: vars.map((v) => ({ key: v, label: v })),
        given: Object.fromEntries(vars.map((v, k) => [`${v}|-1`, String(inicio[k])])),
        keyWidth: "4.5rem",
      },
    ],
    cells: vueltas.map((it, col) => ({
      table: "t",
      row: vars[0]!,
      col,
      value: String(it.v[0]),
      label: `Vuelta ${col + 1}`,
      num: it.num,
      ...(it.why ? { why: it.why } : {}),
      also: vars.slice(1).map((v, k) => ({ ref: { table: "t", row: v, col }, value: String(it.v[k + 1]) })),
    })),
  };
}

/** f = 1; i = 1; while i <= 4: f = f * i; i = i + 1. */
const FACTORIAL: Vuelta[] = [];
for (let i = 1, f = 1; i <= 4; i += 1) {
  const antes = f;
  f *= i;
  FACTORIAL.push({ v: [f, i + 1], num: `f = ${antes} \\cdot ${i} = ${f};\\quad i = ${i} + 1 = ${i + 1}` });
}

/** a = 17; b = 3; c = 0; while a >= b: a = a - b; c = c + 1. */
const DIVISION: Vuelta[] = [];
for (let a = 17, n = 0; a >= 3; ) {
  const [a0, n0] = [a, n];
  a -= 3;
  n += 1;
  DIVISION.push({ v: [a, n], num: `a = ${a0} - 3 = ${a};\\quad c = ${n0} + 1 = ${n}` });
}

/** El programa de examen de los números de Fibonacci, con n = 10. */
const FIBONACCI: Vuelta[] = [];
for (let n = 10, a = 0, b = 1; n > 0; ) {
  const [a0, b0] = [a, b];
  b = a0 + b0;
  a = b0;
  n -= 1;
  FIBONACCI.push({ v: [b0, b, a, n], num: `b = ${a0} + ${b0} = ${b};\\quad a = ${b0}`, why: `Antes de cambiar b, escribe ${b0}.` });
}
export const TRAZAS = { FACTORIAL, DIVISION, FIBONACCI };

const EXPRESIONES = "Tabla de expresiones";
const CONDICIONALES = "Condicionales";
const TRAZA = "Trazas de bucles";
const CONVERTIR = "De for a while y al revés";
const ESCRIBIR = "Escribir un programa";
const EXAMEN = "Examen final";
const LABORATORIO = "Examen de laboratorio";

export const EXERCISES: ExerciseSpec[] = [
  // ── Tabla de expresiones ────────────────────────────────────────────────
  {
    title: "Resultado y tipo de cuatro expresiones",
    level: "basico",
    lesson: 1,
    kind: EXPRESIONES,
    statement: `Di cuánto vale cada expresión y de qué tipo es. ${cod("a) 10 / 5", "b) 17 % 5 + 1", "c) 2 ** 3 // 3", "d) 5 > 2.0")}`,
    steps: [
      s(vale("10 / 5", "2.0", "float"), "a) Dividimos con /, que siempre da float."),
      s(vale("2 + 1", "3", "int"), "b) Calculamos antes el resto: de 17 en grupos de 5 sobran 2."),
      s(vale("8 // 3", "2", "int"), "c) Hacemos primero la potencia y después la división entera."),
      s(vale("5 > 2.0", "True", "bool"), "d) Comparamos: el resultado de una comparación es verdadero o falso."),
    ],
    answer: "2.0 (float); 3 (int); 2 (int); True (bool)",
  },
  {
    title: "Cinco expresiones con «xx» e «yy»",
    level: "medio",
    lesson: 2,
    kind: EXPRESIONES,
    source: EXAMEN,
    statement: `Con ${c("a = 2")}, ${c("b = 8")}, ${c("c = 2.0")}, ${c('d = "xx"')} y ${c('e = "yy"')}, di si cada expresión es correcta. Si lo es, da su valor y su tipo; si no, la causa del error. ${cod("1) a / b + c", "2) b + c / a", "3) d * 2 + e", '4) a + "1010"', "5) b ** 2 / a")}`,
    steps: [
      s(vale("0.25 + 2.0", "2.25", "float"), "1) Dividimos 2 entre 8 y sumamos."),
      s(vale("8 + 1.0", "9.0", "float"), "2) Dividimos antes de sumar; entra un float, así que sale float."),
      s(vale('"xxxx" + "yy"', '"xxxxyy"', "str"), "3) Repetimos la cadena dos veces y unimos la otra."),
      s(falla('2 + "1010"'), "4) No podemos sumar un int y un str."),
      s(vale("64 / 2", "32.0", "float"), "5) Elevamos primero. La división exacta también da float."),
    ],
    answer: "2.25; 9.0; \"xxxxyy\"; error (int + str); 32.0",
  },
  {
    title: "Chundachundachunda",
    level: "medio",
    lesson: 2,
    kind: EXPRESIONES,
    source: EXAMEN,
    statement: `Con ${c("a = 5")}, ${c("b = 2")}, ${c("x = 6.0")}, ${c("y = 3.0")}, ${c('p = "chun"')} y ${c('q = "da"')}, da el valor y el tipo de cada expresión, o la causa del error. ${cod("1) a * y / b", "2) p * (x / b)", "3) p < q", "4) (p + q) * int(y)", "5) a % b + 2")}`,
    steps: [
      s(vale("15.0 / 2", "7.5", "float"), "1) Vamos de izquierda a derecha: producto y división."),
      s(falla('"chun" * 3.0'), "2) El paréntesis da 3.0, y no podemos repetir una cadena un número float de veces."),
      s(vale('"chun" < "da"', "True", "bool"), "3) Comparamos por orden alfabético: la c va antes que la d."),
      s(vale('"chunda" * 3', '"chundachundachunda"', "str"), "4) Unimos, convertimos 3.0 en 3 y repetimos."),
      s(vale("1 + 2", "3", "int"), "5) Calculamos el resto de 5 entre 2 y sumamos."),
    ],
    answer: "7.5; error (str * float); True; \"chundachundachunda\"; 3",
  },
  {
    title: "Una potencia de potencias",
    level: "medio",
    lesson: 2,
    kind: EXPRESIONES,
    source: EXAMEN,
    statement: `Con ${c("a = 3")}, ${c("b = 5")}, ${c("c = 3.0")}, ${c('d = "a"')} y ${c('e = "c"')}, da el valor y el tipo de cada expresión, o la causa del error. ${cod("1) (a + b) / b + c", "2) (a + c) * d", "3) d + e < e + d", "4) (d + e) * a + e", "5) (b - a) ** (b - c) ** a")}`,
    steps: [
      s(vale("1.6 + 3.0", "4.6", "float"), "1) Hacemos el paréntesis, 8, lo dividimos entre 5 y sumamos."),
      s(falla('6.0 * "a"'), "2) La suma da un float, y con un float no podemos repetir una cadena."),
      s(vale('"ac" < "ca"', "True", "bool"), "3) Unimos cada lado antes de comparar: la suma va antes que <."),
      s(vale('"acacac" + "c"', '"acacacc"', "str"), "4) Repetimos «ac» tres veces y unimos la c."),
      s(vale("2 ** (2.0 ** 3)", "256.0", "float"), "5) Empezamos por la potencia de la derecha: 2.0 ** 3 es 8.0."),
    ],
    answer: "4.6; error (float * str); True; \"acacacc\"; 256.0",
  },
  {
    title: "El número que era una cadena",
    level: "reto",
    lesson: 2,
    kind: EXPRESIONES,
    source: EXAMEN,
    statement: `Con ${c("a = 2")}, ${c("b = 2.0")}, ${c('c = "2"')} y ${c('d = "dos"')}, da el valor y el tipo de cada expresión, o la causa del error. ${cod("1) float(c) * d", "2) a * c * a", "3) int(c + c) * c", "4) int(c) * a / b", "5) c[1]")}`,
    steps: [
      s(falla('2.0 * "dos"'), "1) Convertimos c en 2.0, pero un float no puede repetir una cadena."),
      s(vale('"22" * 2', '"2222"', "str"), "2) Repetimos dos veces, y el resultado otras dos."),
      s(vale('22 * "2"', '"2222222222222222222222"', "str"), "3) Unimos «2» y «2», convertimos en el número 22 y repetimos 22 veces."),
      s(vale("4 / 2.0", "2.0", "float"), "4) Convertimos, multiplicamos y dividimos."),
      s(falla('"2"[1]'), "5) Buscamos la posición 1, pero la cadena solo tiene la 0."),
    ],
    answer: "error (float * str); \"2222\"; un 2 repetido 22 veces; 2.0; error (posición fuera de la cadena)",
  },
  {
    title: "Conversiones comparadas",
    level: "reto",
    lesson: 2,
    kind: EXPRESIONES,
    source: EXAMEN,
    statement: `Todas estas comparaciones son correctas. ¿Cuáles dan True? Recuerda que bin y hex devuelven cadenas, y que 0b y 0x indican un número escrito en binario o en hexadecimal. ${cod('1) int(987) == int("987")', "2) bin(10) > bin(0b1010)", "3) float(int(3.14))", '   == int(float("3.14"))', "4) float(str(3.14))", "   != float(3.14)", "5) hex(987) != hex(0x987)")}`,
    steps: [
      s(`${py("987 == 987")} \\to \\text{True}`, "1) Convertimos los dos lados en el mismo entero."),
      s(`${py('"0b1010" > "0b1010"')} \\to \\text{False}`, "2) Vemos que 0b1010 es otra forma de escribir 10: las dos cadenas son iguales."),
      s(`${py("3.0 == 3")} \\to \\text{True}`, "3) Cortamos los decimales en los dos lados. Un int y un float son iguales si valen lo mismo."),
      s(`${py("3.14 != 3.14")} \\to \\text{False}`, "4) Pasamos a cadena y volvemos: el número no cambia."),
      s(`${py("987 != 0x987")} \\to \\text{True}`, "5) Comparamos dos números distintos: 0x987 está en base 16 y vale 2439."),
    ],
    answer: "La 1, la 3 y la 5",
  },
  // ── Condicionales ───────────────────────────────────────────────────────
  {
    title: "Un elif frente a dos if",
    level: "basico",
    lesson: 3,
    kind: CONDICIONALES,
    statement: `¿Qué escribe cada programa si x = 5? ¿Y si x = 3? ${cod("# Programa A", "if x > 3:", "    x = x - 2", "elif x > 2:", "    x = x * 10", "print(x)", "", "# Programa B", "if x > 3:", "    x = x - 2", "if x > 2:", "    x = x * 10", "print(x)").replace(/#/g, "\\#")}`,
    steps: [
      s(`${py("5 > 3")} \\to \\text{True}; \\quad x = 5 - 2 = 3`, "A con x = 5: entramos en el if y nos saltamos el elif."),
      s(`x = 3; \\quad ${py("3 > 2")} \\to \\text{True}; \\quad x = 30`, "B con x = 5: tras el primer if, comprobamos también el segundo, con la x nueva."),
      s(`${py("3 > 3")} \\to \\text{False}; \\quad x = 3 \\cdot 10 = 30`, "Con x = 3 la primera condición falla en los dos y pasamos a la segunda."),
    ],
    answer: "Con x = 5, A escribe 3 y B escribe 30; con x = 3, los dos escriben 30",
  },
  {
    title: "Una función a trozos",
    level: "medio",
    lesson: 3,
    kind: CONDICIONALES,
    statement: "Escribe un programa que lea un número x con decimales y escriba: su cuadrado si es negativo, el doble si está entre 0 y 3 (incluidos) y 6 si es mayor que 3.",
    steps: [
      s(codigo("x = float(input())"), "Leemos el dato y lo convertimos en float."),
      s(codigo("if x < 0:", "    print(x ** 2)"), "Empezamos por un extremo: los negativos."),
      s(codigo("elif x <= 3:", "    print(2 * x)"), "Seguimos con el tramo central. Que x no es negativo ya lo sabemos."),
      s(codigo("else:", "    print(6)"), "Recogemos el resto con else, sin condición."),
      s(`x = 3: \\quad ${py("3 < 0")} \\to \\text{False}, \\quad ${py("3 <= 3")} \\to \\text{True}`, "Probamos en la frontera: con 3 escribe 6.0, el doble."),
    ],
    answer: "Un if, un elif y un else, de menor a mayor",
    answerTex: codigo("x = float(input())", "if x < 0:", "    print(x ** 2)", "elif x <= 3:", "    print(2 * x)", "else:", "    print(6)"),
  },
  {
    title: "¿Es bisiesto?",
    level: "medio",
    lesson: 3,
    kind: CONDICIONALES,
    statement: "Un año es bisiesto si es múltiplo de 4 y no de 100, o bien si es múltiplo de 400. Escribe un programa que lea un año y diga si lo es. Pruébalo con 2024 y con 2100.",
    steps: [
      s(codigo("a = int(input())"), "Leemos el año como entero, para poder calcular restos."),
      s(`${py("a % 4 == 0 and a % 100 != 0")}`, "Traducimos la primera parte: múltiplo de 4 y no de 100."),
      s(`${py("if (a % 4 == 0 and a % 100 != 0)")}\\quad ${py("or a % 400 == 0:")}`, "Unimos el otro caso con or y lo ponemos en el if."),
      s(codigo('    print("bisiesto")', "else:", '    print("no bisiesto")'), "Escribimos un mensaje en cada rama."),
      s(`2024 \\to \\text{(True and True) or False} \\to \\text{True}`, "Probamos con 2024: es múltiplo de 4 y no de 100."),
      s(`2100 \\to \\text{(True and False) or False} \\to \\text{False}`, "Probamos con 2100: es múltiplo de 100 y no de 400."),
    ],
    answer: "2024 es bisiesto; 2100 no lo es",
  },
  // ── Trazas de bucles ────────────────────────────────────────────────────
  {
    title: "La tabla de un producto",
    level: "basico",
    lesson: 4,
    kind: TRAZA,
    statement: `Haz la tabla de iteraciones con n = 4. ¿Qué escribe el programa y qué calcula? ${cod("f = 1", "i = 1", "while i <= n:", "    f = f * i", "    i = i + 1", "print(f)")}`,
    steps: [
      { say: "Rellenamos la tabla vuelta a vuelta: primero f, con la i de ese momento, y después i.", walk: traza(["f", "i"], [1, 1], FACTORIAL) },
      s(`${py("5 <= 4")} \\to \\text{False}`, "Comprobamos la condición con i = 5: es falsa y el bucle termina."),
      s(String.raw`f = 1 \cdot 2 \cdot 3 \cdot 4 = 24`, "Leemos f: es el producto de 1 a n, el factorial."),
    ],
    answer: "Escribe 24, el factorial de 4",
    answerTex: String.raw`4! = 24`,
  },
  {
    title: "Dividir sin dividir",
    level: "medio",
    lesson: 4,
    kind: TRAZA,
    statement: `Haz la tabla de iteraciones con a = 17 y b = 3. ¿Qué dos números escribe y qué significan? ${cod("c = 0", "while a >= b:", "    a = a - b", "    c = c + 1", "print(c, a)")}`,
    steps: [
      { say: "Rellenamos la tabla: en cada vuelta quitamos un 3 y contamos una resta más.", walk: traza(["a", "c"], [17, 0], DIVISION) },
      s(`${py("2 >= 3")} \\to \\text{False}`, "Comprobamos la condición con a = 2: el bucle termina."),
      s(String.raw`17 = 3 \cdot 5 + 2`, "Interpretamos: c cuenta los grupos de 3 y en a queda lo que sobra."),
    ],
    answer: "Escribe 5 2: el cociente y el resto de 17 entre 3",
    answerTex: `${py("17 // 3")} \\to 5; \\quad ${py("17 % 3")} \\to 2`,
  },
  {
    title: "¿Qué serie escribe este programa?",
    level: "reto",
    lesson: 4,
    kind: TRAZA,
    source: EXAMEN,
    statement: `¿Qué escribe el programa si n = 0? ¿Y si n = 10? Haz la tabla de iteraciones. ${cod("n = int(input())", "a = 0", "b = 1", "print(a)", "while n > 0:", "    print(b)", "    aux = b", "    b = a + b", "    a = aux", "    n = n - 1")}`,
    steps: [
      { ...s(`${py("print(a)")} \\to 0; \\quad ${py("0 > 0")} \\to \\text{False}`, "Con n = 0 escribimos el primer 0 y no entramos en el bucle."), part: "n = 0" },
      { say: "Con n = 10 damos diez vueltas. En cada una escribimos b, guardamos su valor en aux, sumamos y lo pasamos a la variable a.", part: "n = 10", walk: traza(["escribe", "b", "a", "n"], ["0", 1, 0, 10], FIBONACCI) },
      s(String.raw`0,\ 1,\ 1,\ 2,\ 3,\ 5,\ 8,\ 13,\ 21,\ 34,\ 55`, "Juntamos lo escrito: cada número es la suma de los dos anteriores."),
    ],
    answer: "Con n = 0, solo 0. Con n = 10, 0 1 1 2 3 5 8 13 21 34 55: la serie de Fibonacci",
  },
  {
    title: "El tablero de unos y ceros",
    level: "medio",
    lesson: 7,
    kind: TRAZA,
    source: EXAMEN,
    statement: `¿Qué escribe este programa con n = 4? Escríbelo después con bucles while. ${codFino("for i in range(n):", "    for j in range(n):", "        if i % 2 == j % 2:", '            print(1, end=" ")', "        else:", '            print(0, end=" ")', "    print()")}`,
    steps: [
      { ...s(`i = 0 \\to ${py("1 0 1 0")}`, "Fijamos i = 0, que es par: ponemos un 1 en las columnas pares."), part: "Salida" },
      s(`i = 1 \\to ${py("0 1 0 1")}`, "Con i = 1, impar, los unos caen en las columnas impares. Las filas 2 y 3 repiten estas dos."),
      { ...s(codigo("i = 0", "while i < n:", "    j = 0", "    while j < n:"), "Escribimos el inicio de cada variable justo antes de su while. El de j va dentro del bucle de i."), part: "Con while" },
      s(codigo("        if i % 2 == j % 2:", '            print(1, end=" ")', "        else:", '            print(0, end=" ")', "        j = j + 1"), "Copiamos el cuerpo y aumentamos j al final, fuera del if y del else."),
      s(codigo("    print()", "    i = i + 1"), "Acabada la fila, saltamos de línea y aumentamos i."),
    ],
    answer: "1 0 1 0; 0 1 0 1; 1 0 1 0; 0 1 0 1, una fila en cada línea",
    answerTex: codigo("1 0 1 0", "0 1 0 1", "1 0 1 0", "0 1 0 1"),
  },
  // ── De for a while y al revés ───────────────────────────────────────────
  {
    title: "Suma de impares con while",
    level: "basico",
    lesson: 6,
    kind: CONVERTIR,
    statement: `Escribe el mismo programa con while. ¿Qué escribe si n = 7? ${cod("s = 0", "for i in range(1, n + 1, 2):", "    s = s + i", "print(s)")}`,
    steps: [
      s(codigo("s = 0", "i = 1"), "Dejamos lo que había antes del bucle y añadimos el inicio del range."),
      s(codigo("while i < n + 1:"), "Ponemos el fin en la condición. El paso es positivo, así que va con <."),
      s(codigo("    s = s + i", "    i = i + 2"), "Copiamos el cuerpo y sumamos el paso al final."),
      s(String.raw`1 + 3 + 5 + 7 = 16`, "Con n = 7 recorremos 1, 3, 5 y 7: el siguiente, 9, ya no es menor que 8."),
    ],
    answer: "Con n = 7 escribe 16",
    answerTex: codigo("s = 0", "i = 1", "while i < n + 1:", "    s = s + i", "    i = i + 2", "print(s)"),
  },
  {
    title: "Uno hacia atrás y otro hacia delante",
    level: "medio",
    lesson: 6,
    kind: CONVERTIR,
    statement: `Pasa a while estos dos bucles y di qué escribe cada uno. ${cod("for i in range(14, 0, -2):", "    print(i)", "", "for j in range(3, 20, 4):", "    print(j)")}`,
    steps: [
      { ...s(codigo("i = 14", "while i > 0:", "    print(i)", "    i = i - 2"), "El paso es negativo: seguimos mientras i sea mayor que el fin."), part: "a) Hacia atrás" },
      s(String.raw`14,\ 12,\ 10,\ 8,\ 6,\ 4,\ 2`, "Escribimos los valores: el 0 no sale, porque 0 > 0 es falso."),
      { ...s(codigo("j = 3", "while j < 20:", "    print(j)", "    j = j + 4"), "El paso es positivo: seguimos mientras j sea menor que el fin."), part: "b) Hacia delante" },
      s(String.raw`3,\ 7,\ 11,\ 15,\ 19`, "Sumamos 4 cada vez; el siguiente, 23, se pasa."),
    ],
    answer: "14 12 10 8 6 4 2; 3 7 11 15 19",
  },
  {
    title: "Dos while anidados, con for",
    level: "reto",
    lesson: 7,
    kind: CONVERTIR,
    source: EXAMEN,
    statement: `¿Qué escribe este programa con n = 3? Escríbelo después con bucles for. ${codFino("i = 0", "while i < n:", "    j = 0", "    while j < n:", "        if i != j:", '            print(1, end=" ")', "        else:", '            print(0, end=" ")', "        j = j + 1", "    print()", "    i = i + 1")}`,
    steps: [
      { ...s(`i = 0 \\to ${py("0 1 1")}`, "En la fila 0 solo coincide j = 0: ahí ponemos un 0 y en las demás, un 1."), part: "Salida" },
      s(`i = 1 \\to ${py("1 0 1")}; \\quad i = 2 \\to ${py("1 1 0")}`, "Seguimos con las otras filas: los ceros quedan en la diagonal."),
      { ...s(codigo("for i in range(0, n, 1):", "    for j in range(0, n, 1):"), "Juntamos el inicio, el fin y el paso de cada variable en su range."), part: "Con for" },
      s(codigo("        if i != j:", '            print(1, end=" ")', "        else:", '            print(0, end=" ")', "    print()"), "Copiamos lo demás y quitamos las cuatro líneas que ya hace el for: j = 0, i = 0, j = j + 1 e i = i + 1."),
    ],
    answer: "0 1 1; 1 0 1; 1 1 0, una fila en cada línea",
    answerTex: codigo("0 1 1", "1 0 1", "1 1 0"),
  },
  // ── Escribir un programa ────────────────────────────────────────────────
  {
    title: "La suma de 1 a n",
    level: "basico",
    lesson: 8,
    kind: ESCRIBIR,
    statement: "Escribe un programa que lea un entero n y escriba la suma 1 + 2 + … + n. Pruébalo con n = 5.",
    steps: [
      s(codigo("n = int(input())", "suma = 0"), "Leemos n y preparamos el acumulador."),
      s(codigo("for i in range(1, n + 1):", "    suma = suma + i"), "Recorremos de 1 a n. Ponemos n + 1 porque el fin no entra."),
      s(codigo("print(suma)"), "Escribimos el resultado fuera del bucle."),
      s(String.raw`0 \to 1 \to 3 \to 6 \to 10 \to 15`, "Probamos con n = 5 y seguimos el valor de suma."),
    ],
    answer: "Con n = 5 escribe 15",
    answerTex: codigo("n = int(input())", "suma = 0", "for i in range(1, n + 1):", "    suma = suma + i", "print(suma)"),
  },
  {
    title: "Cuántas cifras tiene y cuánto suman",
    level: "medio",
    lesson: 8,
    kind: ESCRIBIR,
    statement: "Escribe un programa que lea un entero positivo y escriba cuántas cifras tiene y cuánto suman. Pruébalo con 7249.",
    steps: [
      s(codigo("n = int(input())", "cifras = 0", "suma = 0"), "Leemos el número y preparamos un contador y un acumulador."),
      s(codigo("while n > 0:", "    suma = suma + n % 10"), "No sabemos cuántas vueltas harán falta: usamos while. El resto entre 10 es la última cifra."),
      s(codigo("    cifras = cifras + 1", "    n = n // 10"), "Contamos la cifra y se la quitamos al número."),
      s(codigo("print(cifras, suma)"), "Escribimos los dos resultados al terminar."),
      s(String.raw`9 + 4 + 2 + 7 = 22`, "Probamos: las cifras salen de la última a la primera, en cuatro vueltas."),
    ],
    answer: "Con 7249 escribe 4 22",
    answerTex: codigo("n = int(input())", "cifras = 0", "suma = 0", "while n > 0:", "    suma = suma + n % 10", "    cifras = cifras + 1", "    n = n // 10", "print(cifras, suma)"),
  },
  {
    title: "Divisores de un número y si es primo",
    level: "medio",
    lesson: 8,
    kind: ESCRIBIR,
    statement: "Escribe un programa que lea un entero positivo, escriba sus divisores y diga si es primo. Pruébalo con 12.",
    steps: [
      s(codigo("n = int(input())", "cuantos = 0"), "Leemos el número y preparamos un contador de divisores."),
      s(codigo("for d in range(1, n + 1):", "    if n % d == 0:"), "Probamos todos los números de 1 a n: d es divisor si el resto es 0."),
      s(codigo("        print(d)", "        cuantos = cuantos + 1"), "Si lo es, lo escribimos y lo contamos. Estas líneas van dentro del if."),
      s(codigo("if cuantos == 2:", '    print("primo")', "else:", '    print("no es primo")'), "Decidimos al terminar el bucle: un primo tiene justo dos divisores, 1 y él mismo."),
      s(String.raw`1,\ 2,\ 3,\ 4,\ 6,\ 12`, "Probamos con 12: hay seis divisores, así que no es primo."),
    ],
    answer: "Con 12 escribe 1 2 3 4 6 12, cada uno en una línea, y «no es primo»",
    answerTex: codigo("n = int(input())", "cuantos = 0", "for d in range(1, n + 1):", "    if n % d == 0:", "        print(d)", "        cuantos = cuantos + 1", "if cuantos == 2:", '    print("primo")', "else:", '    print("no es primo")'),
  },
  {
    title: "Un triángulo de números",
    level: "medio",
    lesson: 7,
    kind: ESCRIBIR,
    statement: `Escribe un programa que lea n y dibuje un triángulo de n filas. Con n = 4 tiene que salir: ${cod("1", "1 2", "1 2 3", "1 2 3 4")}`,
    steps: [
      s(codigo("n = int(input())", "for i in range(1, n + 1):"), "Leemos n y damos una vuelta por fila, contando desde 1."),
      s(codigo("    for j in range(1, i + 1):"), "Miramos hasta dónde llega cada fila: la fila i acaba en i. Por eso el fin es i + 1."),
      s(codigo('        print(j, end=" ")'), "Escribimos el número sin saltar de línea."),
      s(codigo("    print()"), "Saltamos de línea al acabar la fila: dentro del for de i y fuera del de j."),
    ],
    answer: "Dos for anidados; el de dentro llega hasta el número de fila",
    answerTex: codigo("n = int(input())", "for i in range(1, n + 1):", "    for j in range(1, i + 1):", '        print(j, end=" ")', "    print()"),
  },
  {
    title: "Contar las «a» hasta el punto",
    level: "basico",
    lesson: 8,
    kind: ESCRIBIR,
    statement: "Escribe un programa que lea caracteres, uno a uno, hasta que llegue un punto, y escriba cuántos eran una a.",
    steps: [
      s(codigo("cuantas = 0", "letra = input()"), "Preparamos el contador y leemos el primer carácter. Es texto, así que no convertimos nada."),
      s(codigo('while letra != ".":'), "Seguimos mientras no llegue el centinela, el punto."),
      s(codigo('    if letra == "a":', "        cuantas = cuantas + 1"), "Contamos solo si es una a."),
      s(codigo("    letra = input()"), "Leemos el siguiente en todas las vueltas: dentro del while y fuera del if."),
      s(codigo("print(cuantas)"), "Escribimos el resultado, ya fuera del bucle."),
    ],
    answer: "Con c, a, s, a y un punto escribe 2",
    answerTex: codigo("cuantas = 0", "letra = input()", 'while letra != ".":', '    if letra == "a":', "        cuantas = cuantas + 1", "    letra = input()", "print(cuantas)"),
  },
  {
    title: "El mayor y su posición",
    level: "reto",
    lesson: 8,
    kind: ESCRIBIR,
    statement: "Escribe un programa que lea enteros positivos hasta que llegue un 0 y escriba el mayor y en qué lugar se ha leído. Con 100, 25, 36, 596, 3, 15 y 0 tiene que salir 596 4.",
    steps: [
      s(codigo("x = int(input())", "k = 1"), "Leemos el primero. En k llevamos el lugar del número que tenemos en x."),
      s(codigo("mayor = x", "pos = 1"), "De momento, el mayor es el primero."),
      s(codigo("while x != 0:", "    if x > mayor:", "        mayor = x", "        pos = k"), "Si aparece uno más grande, guardamos el número y su lugar."),
      s(codigo("    x = int(input())", "    k = k + 1"), "Leemos el siguiente y avanzamos el lugar, en todas las vueltas."),
      s(codigo("print(mayor, pos)"), "Escribimos el resultado al salir del bucle."),
    ],
    answer: "Escribe 596 4",
    answerTex: codigo("x = int(input())", "k = 1", "mayor = x", "pos = 1", "while x != 0:", "    if x > mayor:", "        mayor = x", "        pos = k", "    x = int(input())", "    k = k + 1", "print(mayor, pos)"),
  },
  {
    title: "La caja de la farmacia",
    level: "reto",
    lesson: 8,
    kind: ESCRIBIR,
    source: LABORATORIO,
    statement: "a) Escribe un programa que pida el nombre de un cliente, cuántos medicamentos compra y el precio de cada uno. Escribe cada precio con el 4 % de IVA y, al final, el nombre y el total. b) Amplíalo para atender a más clientes mientras se conteste S o s, y escribe el número de clientes, lo recaudado y la media por cliente. Prueba con Alfredo (4 € y 1 €) y Ofelia (6 €).",
    steps: [
      { ...s(codigo('nombre = input("Nombre: ")', 'n = int(input("Medicamentos: "))', "total = 0"), "Leemos los datos del cliente y preparamos el acumulador."), part: "a) Un cliente" },
      s(codigo("for k in range(n):", '    precio = float(input("Precio: "))', "    pvp = precio * 1.04", "    print(round(pvp, 2))", "    total = total + pvp"), "Sabemos cuántos medicamentos son, así que usamos for. Sumamos el precio con IVA."),
      s(codigo("print(nombre, round(total, 2))"), "Escribimos el total fuera del for."),
      { ...s(codigo("clientes = 0", "suma = 0", 'otro = "S"', 'while otro == "S" or otro == "s":'), "Antes del bucle ponemos a cero lo de todo el día. Con otro a S entramos la primera vez."), part: "b) Varios clientes" },
      s(codigo("    # todo el apartado a, sangrado", "    clientes = clientes + 1", "    suma = suma + total", '    otro = input("Otro cliente: ")'), "Dentro repetimos el apartado a, contamos al cliente, acumulamos su total y preguntamos si hay otro."),
      s(codigo("print(clientes, round(suma, 2))", "print(round(suma / clientes, 2))"), "Al salir escribimos los resultados del día."),
      s(String.raw`\tfrac{5{,}20 + 6{,}24}{2} = \tfrac{11{,}44}{2} = 5{,}72`, "Probamos: Alfredo paga 4,16 + 1,04 = 5,20 y Ofelia, 6,24."),
    ],
    answer: "Alfredo 5.2; Ofelia 6.24; 2 clientes, 11.44 en total y 5.72 de media",
  },
];

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function PythonEjercicios() {
  return (
    <ExerciseNotebook id="inf2-ejercicios" title="Python I: expresiones y control de flujo" level="Fundamentos de Informática; Tema 2" exercises={EXERCISES} figures={FIGURES} />
  );
}
