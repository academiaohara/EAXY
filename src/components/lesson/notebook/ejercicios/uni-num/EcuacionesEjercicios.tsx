"use client";

import { CAL, q } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo, Vertical } from "../../uni-calc/grafica";
import { IterarIntervalo, IterarNewton, IterarPuntoFijo, IterarSecante, TrazoNewton, walkTabla } from "../../uni-num/iterar";
import type { Fn } from "../../uni-num/metodos";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
const EF = "Examen final";
const EP = "Examen parcial";

export const EXERCISES: ExerciseSpec[] = [
  {
    title: "Cortes de una exponencial con una recta", level: "basico", lesson: 1, kind: "Número de raíces", source: EF,
    statement: "¿Cuántos puntos en común tienen las curvas $y = e^x$ e $y = 3x$? Justifica la respuesta y encierra cada abscisa en un intervalo de longitud 1.",
    steps: [
      s(r`f(x) = e^x - 3x = 0`, "Los cortes son las raíces de la diferencia, que es continua y derivable en todos los reales."),
      s(r`f'(x) = e^x - 3 = 0 \Rightarrow x = \ln 3 \approx 1{,}0986`, "La derivada se anula una sola vez: f tiene como mucho dos raíces, una a cada lado."),
      s(r`f(0) = 1 > 0; \quad f(1) = e - 3 \approx -0{,}2817 < 0; \quad f(2) = e^2 - 6 \approx 1{,}3891 > 0`, "Miramos el signo en los enteros cercanos: cambia dos veces."),
      { ...s(r`c_1 \in (0, 1); \quad c_2 \in (1, 2)`, "Por Bolzano hay al menos una en cada intervalo. Como no puede haber más de dos, son exactamente dos."), fig: { from: 3 } },
    ],
    answer: "Dos puntos: uno con abscisa entre 0 y 1 y otro entre 1 y 2",
  },
  {
    title: "Ceros de una función con asíntota", level: "medio", lesson: 1, kind: "Número de raíces", source: EP,
    statement: "Sea $f(x) = \\dfrac{x}{x - 1} - e^{2x}$. Acota su número de ceros, di cuántos tiene y sepáralos en intervalos de longitud 1 con extremos enteros.",
    steps: [
      s(r`x \ne 1 \Rightarrow (-\infty, 1); \quad (1, +\infty)`, "f no existe en x = 1. Estudiamos por separado los dos tramos, donde es continua y derivable."),
      s(r`f'(x) = -\dfrac{1}{(x - 1)^2} - 2e^{2x} < 0`, "En cada tramo f siempre baja: hay como mucho un cero en cada uno, dos en total."),
      s(r`f(-1) = \dfrac{1}{2} - e^{-2} \approx 0{,}3647 > 0; \quad f(0) = -1 < 0`, "En el tramo de la izquierda hay cambio de signo entre −1 y 0."),
      s(r`\lim_{x \to 1^+} f(x) = +\infty; \quad f(2) = 2 - e^4 \approx -52{,}5982 < 0`, "A la derecha de 1, f empieza siendo positiva y en 2 ya es negativa."),
      { ...s(r`c_1 \in (-1, 0); \quad c_2 \in (1, 2)`, "Hay un cero en cada tramo: exactamente dos."), fig: { from: 4 } },
    ],
    answer: "Dos ceros: uno entre −1 y 0 y otro entre 1 y 2",
    answerTex: r`c_1 \in (-1, 0); \quad c_2 \in (1, 2)`,
  },
  {
    title: "Predecir las iteraciones de bisección", level: "basico", lesson: 2, kind: "Bisección", source: EP,
    statement: "Demuestra que $x^3 - x = 1$ tiene una única solución en [1, 2] y di cuántas iteraciones de bisección garantizan un error absoluto menor que 0,00001. Dato: $\\log_2 100\\,000 \\approx 16{,}6096$.",
    steps: [
      s(r`f(x) = x^3 - x - 1 = 0`, "Pasamos todo a un lado. f es un polinomio: continua y derivable.", "a) Solución única"),
      s(r`f(1) = -1 < 0; \quad f(2) = 5 > 0`, "Hay cambio de signo: por Bolzano, al menos una solución en (1, 2)."),
      s(r`f'(x) = 3x^2 - 1 \ge 3 \cdot 1^2 - 1 = 2 > 0`, "En [1, 2] f siempre sube: como mucho una solución. Por tanto, es única."),
      s(r`\dfrac{b - a}{2^n} = \dfrac{2 - 1}{2^n} < 10^{-5} \Leftrightarrow 2^n > 100\,000`, "La cota del error de bisección tiene que ser menor que la tolerancia.", "b) Iteraciones"),
      s(r`n > \log_2 100\,000 \approx 16{,}6096 \Rightarrow n = 17`, "n es un número entero: tomamos el siguiente."),
    ],
    answer: "La solución es única y bastan 17 iteraciones",
  },
  {
    title: "Cuando bisección acaba en un cero doble", level: "medio", lesson: 2, kind: "Bisección", source: EP,
    statement: "f es continua en [a, b], con $f(a) \\cdot f(b) < 0$, y tiene un cero simple c y uno doble d. Define los dos tipos de cero. ¿Puede la bisección no aproximarse a c? Da un ejemplo.",
    steps: [
      s(r`f(c) = 0; \quad f'(c) \ne 0`, "Cero simple: la curva cruza el eje con pendiente distinta de cero.", "a) Definiciones"),
      s(r`f(d) = f'(d) = 0; \quad f''(d) \ne 0`, "Cero doble: la curva toca el eje con tangente horizontal y no lo cruza."),
      s(r`f(x) = x(x - 1)^2; \quad f(-1) \cdot f(3) = -4 \cdot 12 = -48 < 0`, "Buscamos un ejemplo en [−1, 3], con cambio de signo: c = 0 y d = 1.", "b) Ejemplo"),
      s(r`f'(0) = 1 \ne 0; \quad f'(1) = 0; \quad f''(1) = 2 \ne 0`, "Con f′(x) = (x − 1)(3x − 1) y f″(x) = 6x − 4, 0 es simple y 1 es doble."),
      { ...s(r`x_1 = \dfrac{-1 + 3}{2} = 1 \Rightarrow f(x_1) = 0`, "El primer punto medio cae en el cero doble: el método se para ahí y no se acerca a c."), fig: { from: 4 } },
    ],
    answer: "Sí es posible: en [−1, 3], el primer punto medio es el cero doble",
    answerTex: r`f(x) = x(x - 1)^2 \text{ en } [-1, 3]: \; x_1 = d = 1`,
  },
  {
    title: "Solución única, bisección y dos pasos de Newton", level: "reto", lesson: 2, kind: "Bisección", source: EF,
    statement: "Considera la ecuación $\\dfrac{x}{2} \\, e^{-x/2} + \\dfrac{1}{2} = 0$. a) Demuestra que tiene una única solución c en [−1, 1]. b) ¿Se puede aproximar por bisección en ese intervalo? ¿Cuántas iteraciones garantizan un error menor que $10^{-6}$? c) Haz dos iteraciones de Newton desde $x_0 = 0$.",
    steps: [
      s(r`f(-1) = \dfrac{1 - \sqrt{e}}{2} \approx -0{,}3244 < 0; \quad f(1) \approx 0{,}8033 > 0`, "f es continua y cambia de signo: por Bolzano hay al menos una solución.", "a) Solución única"),
      s(r`f'(x) = \dfrac{1}{2} e^{-x/2} \left( 1 - \dfrac{x}{2} \right) > 0`, "En [−1, 1] los dos factores son positivos: f siempre sube y la solución es única."),
      s(r`\dfrac{b - a}{2^n} = \dfrac{1 - (-1)}{2^n} = \dfrac{2}{2^n} < 10^{-6}`, "Sí se puede: f es continua y tiene signos opuestos en los extremos. Imponemos la cota.", "b) Bisección"),
      s(r`n > \log_2 (2 \cdot 10^6) \approx 20{,}93 \Rightarrow n = 21`, "Con la calculadora, dividimos ln 2 000 000 entre ln 2 y tomamos el entero siguiente."),
      s(r`x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)} = 0 - \dfrac{0{,}5}{0{,}5} = -1`, "Primera iteración desde 0.", "c) Newton"),
      { ...s(r`x_2 = x_1 - \dfrac{f(x_1)}{f'(x_1)} \approx -1 - \dfrac{-0{,}324361}{1{,}236541} \approx -0{,}7377`, "Segunda iteración, desde −1."), fig: { from: 5 } },
    ],
    answer: "21 iteraciones de bisección; con Newton, x_1 = −1 y x_2 ≈ −0,7377",
    answerTex: r`n = 21; \quad x_1 = -1; \quad x_2 \approx -0{,}7377`,
  },
  {
    title: "Punto fijo de principio a fin", level: "medio", lesson: 3, kind: "Punto fijo", source: EF,
    statement: "Sea $f(x) = x - 0{,}2 \\operatorname{sen} x - 0{,}5$. a) Demuestra que tiene una única raíz c en [0, 1]. b) Construye una g cuya iteración converja a c desde cualquier semilla de [0, 1]. c) Con $x_0 = 0{,}5$, itera hasta que $|x_n - x_{n-1}| < 0{,}01$.",
    steps: [
      s(r`f(0) = -0{,}5 < 0; \quad f(1) = 0{,}5 - 0{,}2 \operatorname{sen} 1 \approx 0{,}3317 > 0`, "f es continua y cambia de signo: hay al menos una raíz. El seno, en radianes.", "a) Raíz única"),
      s(r`f'(x) = 1 - 0{,}2 \cos x \ge 1 - 0{,}2 = 0{,}8 > 0`, "f siempre sube: la raíz es única."),
      s(r`f(x) = 0 \Leftrightarrow x = 0{,}2 \operatorname{sen} x + 0{,}5 = g(x)`, "Despejamos la x que está sola.", "b) Función g"),
      s(r`g'(x) = 0{,}2 \cos x > 0; \quad g(0) = 0{,}5; \quad g(1) \approx 0{,}6683`, "En [0, 1] g siempre sube: sus valores van de 0,5 a 0,6683 y no salen de [0, 1]."),
      s(r`|g'(x)| = 0{,}2 \cos x \le 0{,}2 = L < 1`, "Se cumplen las dos condiciones: converge desde cualquier semilla de [0, 1]."),
      {
        say: "Aplicamos g y anotamos el salto en cada fila.", part: "c) Iterar",
        walk: walkTabla({
          id: "pf", title: "Punto fijo", cols: ["xₙ", "salto"],
          filas: [
            { label: "0", celdas: ["0,5", null] },
            { label: "1", celdas: [
              { v: "0,595885", sym: r`x_1 = g(x_0)`, num: r`x_1 = 0{,}2 \operatorname{sen} 0{,}5 + 0{,}5 \approx 0{,}595885`, de: [[0, 0]] },
              { v: "0,0959", sym: r`|x_1 - x_0|`, num: r`|0{,}595885 - 0{,}5| \approx 0{,}0959`, why: "Es mayor que 0,01: seguimos.", de: [[1, 0], [0, 0]] }] },
            { label: "2", celdas: [
              { v: "0,612248", sym: r`x_2 = g(x_1)`, num: r`x_2 = 0{,}2 \operatorname{sen} 0{,}595885 + 0{,}5 \approx 0{,}612248`, de: [[1, 0]] },
              { v: "0,0164", sym: r`|x_2 - x_1|`, num: r`|0{,}612248 - 0{,}595885| \approx 0{,}0164`, why: "Todavía es mayor que 0,01.", de: [[2, 0], [1, 0]] }] },
            { label: "3", celdas: [
              { v: "0,614942", sym: r`x_3 = g(x_2)`, num: r`x_3 = 0{,}2 \operatorname{sen} 0{,}612248 + 0{,}5 \approx 0{,}614942`, de: [[2, 0]] },
              { v: "0,0027", sym: r`|x_3 - x_2|`, num: r`|0{,}614942 - 0{,}612248| \approx 0{,}0027`, why: "Ya es menor que 0,01: paramos.", de: [[3, 0], [2, 0]] }] },
          ],
        }),
      },
      { ...s(r`|x_3 - x_2| \approx 0{,}0027 < 0{,}01 \Rightarrow c \approx x_3 \approx 0{,}6149`, "Damos la última iterada calculada."), fig: { from: 6 } },
    ],
    answer: "g(x) = 0,2 sen x + 0,5; tras 3 iteraciones, c ≈ 0,6149",
    answerTex: r`g(x) = 0{,}2 \operatorname{sen} x + 0{,}5; \quad c \approx 0{,}6149`,
  },
  {
    title: "Una g para la parábola", level: "basico", lesson: 4, kind: "Punto fijo", source: EP,
    statement: "Sea $f(x) = x^2 - 5x + 5$. a) ¿Cuántos ceros tiene en [1, 2]? b) Despeja la x del término $-5x$ para construir g y comprueba si cumple las condiciones de convergencia global en [1, 2].",
    steps: [
      s(r`f(1) = 1 > 0; \quad f(2) = -1 < 0`, "f es continua y cambia de signo: al menos un cero.", "a) Número de ceros"),
      s(r`f'(x) = 2x - 5 \le 2 \cdot 2 - 5 = -1 < 0`, "En [1, 2] f siempre baja: como mucho un cero. Hay exactamente uno."),
      s(r`5x = x^2 + 5 \Rightarrow x = \dfrac{x^2 + 5}{5} = g(x)`, "Dejamos sola la x del término central.", "b) Función g"),
      s(r`g'(x) = \dfrac{2x}{5} > 0; \quad g(1) = 1{,}2; \quad g(2) = 1{,}8`, "g siempre sube: sus valores van de 1,2 a 1,8, dentro de [1, 2]."),
      { ...s(r`|g'(x)| = \dfrac{2x}{5} \le \dfrac{4}{5} = L < 1`, "También se cumple la segunda condición: la iteración converge desde cualquier semilla de [1, 2]."), fig: { from: 4 } },
    ],
    answer: "Un cero; g cumple las dos condiciones, con L = 0,8",
  },
  {
    title: "Convergencia y número de iteraciones con una exponencial", level: "medio", lesson: 5, kind: "Punto fijo", source: EF,
    statement: "La ecuación $\\dfrac{1}{2} e^{2x} - 9x = 0$ tiene una raíz c en [0, 1/2]. a) Demuestra que el punto fijo con $g(x) = \\dfrac{e^{2x}}{18}$ converge a c desde cualquier semilla de ese intervalo. b) Con $x_0 = 0$, ¿cuántas iteraciones garantizan un error absoluto menor que $10^{-4}$?",
    steps: [
      s(r`\dfrac{1}{2} e^{2x} = 9x \Leftrightarrow x = \dfrac{e^{2x}}{18} = g(x)`, "Los puntos fijos de g son las raíces de la ecuación.", "a) Convergencia"),
      s(r`g'(x) = \dfrac{e^{2x}}{9} > 0; \quad g(0) = \dfrac{1}{18} \approx 0{,}0556; \quad g\left( \dfrac{1}{2} \right) = \dfrac{e}{18} \approx 0{,}1510`, "g siempre sube y sus valores extremos están dentro de [0, 1/2]."),
      { ...s(r`|g'(x)| \le g'\left( \dfrac{1}{2} \right) = \dfrac{e}{9} \approx 0{,}3020 = L < 1`, "g′ también sube: su máximo está en 1/2. Se cumplen las dos condiciones."), fig: { from: 2 } },
      s(r`x_1 = g(0) = \dfrac{1}{18} \Rightarrow |x_1 - x_0| = \dfrac{1}{18}`, "Hacemos la primera iteración para conocer el salto.", "b) Iteraciones"),
      s(r`|x_n - c| \le \dfrac{L^n}{1 - L} \cdot |x_1 - x_0| = \dfrac{(e/9)^n}{1 - e/9} \cdot \dfrac{1}{18} < 10^{-4}`, "Exigimos que la cota del error sea menor que la tolerancia."),
      s(r`n > \dfrac{\ln \left( 18 \cdot 10^{-4} \cdot (1 - e/9) \right)}{\ln (e/9)} \approx 5{,}58 \Rightarrow n = 6`, "Al dividir entre ln L, que es negativo, cambia el sentido de la desigualdad."),
    ],
    answer: "Converge desde cualquier semilla y bastan 6 iteraciones",
  },
  {
    title: "Encontrar g y predecir las iteraciones", level: "medio", lesson: 5, kind: "Punto fijo", source: EP,
    statement: "Para $x^2 - 3x - 1 = 0$, encuentra una g que cumpla el teorema de convergencia global en [−1, 1]. Después, con $x_0 = 0$, di cuántas iteraciones garantizan un error menor que 0,0001.",
    steps: [
      s(r`3x = x^2 - 1 \Rightarrow x = \dfrac{x^2 - 1}{3} = g(x)`, "Despejamos la x que tiene el coeficiente mayor.", "a) Función g"),
      s(r`g'(x) = \dfrac{2x}{3} = 0 \Rightarrow x = 0; \quad g(-1) = g(1) = 0; \quad g(0) = -\dfrac{1}{3}`, "g baja y luego sube: miramos los extremos y el punto x = 0. Todo queda entre −1/3 y 0, dentro de [−1, 1]."),
      { ...s(r`|g'(x)| = \dfrac{2|x|}{3} \le \dfrac{2}{3} = L < 1`, "Se cumplen las dos condiciones en [−1, 1]."), fig: { from: 2 } },
      s(r`x_1 = g(0) = -\dfrac{1}{3}; \quad \dfrac{L^n}{1 - L} \cdot |x_1 - x_0| = \dfrac{(2/3)^n}{1/3} \cdot \dfrac{1}{3} = \left( \dfrac{2}{3} \right)^n`, "Hacemos la primera iteración y escribimos la cota.", "b) Iteraciones"),
      s(r`\left( \dfrac{2}{3} \right)^n < 10^{-4} \Rightarrow n > \dfrac{\ln 10^{-4}}{\ln (2/3)} \approx 22{,}72 \Rightarrow n = 23`, "Despejamos n con logaritmos y tomamos el entero siguiente."),
    ],
    answer: "g(x) = (x² − 1)/3; bastan 23 iteraciones",
    answerTex: r`g(x) = \dfrac{x^2 - 1}{3}; \quad n = 23`,
  },
  {
    title: "Deducir la fórmula de Newton y usarla", level: "basico", lesson: 6, kind: "Newton", source: EP,
    statement: "Obtén, a partir de la recta tangente, la fórmula de la primera iteración de Newton. Aplícala a $f(x) = \\dfrac{x}{x - 1} - e^{2x}$ con $x_0 = 0$.",
    steps: [
      s(r`y = f(x_0) + f'(x_0) \cdot (x - x_0)`, "Escribimos la tangente a la curva en el punto de abscisa x_0.", "a) Fórmula"),
      s(r`0 = f(x_0) + f'(x_0) \cdot (x_1 - x_0) \Rightarrow x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}`, "x_1 es el corte de la tangente con el eje: hacemos y = 0 y despejamos."),
      s(r`f'(x) = -\dfrac{1}{(x - 1)^2} - 2e^{2x}; \quad f(0) = -1; \quad f'(0) = -1 - 2 = -3`, "Derivamos y sustituimos x = 0.", "b) Aplicación"),
      { ...s(r`x_1 = 0 - \dfrac{-1}{-3} = -\dfrac{1}{3} \approx -0{,}3333`, "Dos signos negativos en la fracción: el cociente es positivo y se resta."), fig: { from: 3 } },
    ],
    answer: "La primera iterada es −1/3",
    answerTex: r`x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)} = -\dfrac{1}{3}`,
  },
  {
    title: "El mayor corte, con Newton", level: "medio", lesson: 6, kind: "Newton", source: EF,
    statement: "Las curvas $y = e^x$ e $y = 3x$ se cortan en dos puntos. Halla la abscisa del mayor con Newton y $x_0 = 1{,}5$, parando cuando $\\left| \\dfrac{x_n - x_{n-1}}{x_{n-1}} \\right| < 10^{-3}$. Explica qué significa cada iteración en el dibujo.",
    steps: [
      s(r`f(x) = e^x - 3x; \quad f'(x) = e^x - 3; \quad x_n = x_{n-1} - \dfrac{f(x_{n-1})}{f'(x_{n-1})}`, "Preparamos la función, su derivada y la fórmula.", "a) Iteraciones"),
      {
        say: "Rellenamos la tabla, fila a fila, con seis decimales.",
        walk: walkTabla({
          id: "nw", title: "Newton", cols: ["xₙ", "error rel.", "f(xₙ)", "f′(xₙ)"],
          filas: [
            { label: "0", celdas: ["1,5", null,
              { v: "−0,018311", sym: r`f(x_0) = e^{x_0} - 3x_0`, num: r`e^{1{,}5} - 3 \cdot 1{,}5 \approx -0{,}018311`, de: [[0, 0]] },
              { v: "1,481689", sym: r`f'(x_0) = e^{x_0} - 3`, num: r`e^{1{,}5} - 3 \approx 1{,}481689`, de: [[0, 0]] }] },
            { label: "1", celdas: [
              { v: "1,512358", sym: r`x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)}`, num: r`x_1 = 1{,}5 - \dfrac{-0{,}018311}{1{,}481689} \approx 1{,}512358`, de: [[0, 0], [0, 2], [0, 3]] },
              { v: "0,0082", sym: r`\left| \dfrac{x_1 - x_0}{x_0} \right|`, num: r`\dfrac{0{,}012358}{1{,}5} \approx 0{,}0082`, why: "Es mayor que 0,001: seguimos.", de: [[1, 0], [0, 0]] },
              { v: "0,000344", sym: r`f(x_1) = e^{x_1} - 3x_1`, num: r`e^{1{,}512358} - 3 \cdot 1{,}512358 \approx 0{,}000344`, de: [[1, 0]] },
              { v: "1,537418", sym: r`f'(x_1) = e^{x_1} - 3`, num: r`e^{1{,}512358} - 3 \approx 1{,}537418`, de: [[1, 0]] }] },
            { label: "2", celdas: [
              { v: "1,512135", sym: r`x_2 = x_1 - \dfrac{f(x_1)}{f'(x_1)}`, num: r`x_2 = 1{,}512358 - \dfrac{0{,}000344}{1{,}537418} \approx 1{,}512135`, why: "Usa f(x₁) con todos los decimales de la calculadora.", de: [[1, 0], [1, 2], [1, 3]] },
              { v: "0,00015", sym: r`\left| \dfrac{x_2 - x_1}{x_1} \right|`, num: r`\dfrac{0{,}000224}{1{,}512358} \approx 0{,}00015`, why: "Ya es menor que 0,001: paramos.", de: [[2, 0], [1, 0]] }, null, null] },
          ],
        }),
      },
      s(r`0{,}00015 < 10^{-3} \Rightarrow c \approx x_2 \approx 1{,}5121`, "En la segunda iteración se cumple el criterio de parada."),
      { ...s(r`y = f(x_{n-1}) + f'(x_{n-1}) \cdot (x - x_{n-1}); \quad y = 0 \Rightarrow x = x_n`, "Cada iterada es el punto en que la tangente trazada desde la anterior corta al eje horizontal.", "b) Significado"), fig: { from: 3 } },
    ],
    answer: "La abscisa es, aproximadamente, 1,5121",
  },
  {
    title: "Raíz cúbica de 2 con Newton", level: "basico", lesson: 7, kind: "Newton", source: EF,
    statement: "Para calcular la raíz cúbica de 2 se usa $f(x) = x^3 - 2$. a) Haz dos iteraciones de Newton desde $x_0 = 1$. b) Justifica que el método converge localmente y di su orden.",
    steps: [
      s(r`f'(x) = 3x^2; \quad x_{n+1} = x_n - \dfrac{x_n^3 - 2}{3x_n^2}`, "Escribimos la fórmula con esta función.", "a) Dos iteraciones"),
      s(r`x_1 = 1 - \dfrac{1 - 2}{3} = \dfrac{4}{3} \approx 1{,}3333`, "Primera iteración desde 1."),
      { ...s(r`x_2 = \dfrac{4}{3} - \dfrac{64/27 - 2}{3 \cdot 16/9} = \dfrac{4}{3} - \dfrac{5}{72} = \dfrac{91}{72} \approx 1{,}2639`, "Segunda iteración. En fracciones no se arrastra redondeo; la raíz es 1,2599."), fig: { from: 2 } },
      s(r`c = \sqrt[3]{2}; \quad f'(c) = 3c^2 \ne 0 \Rightarrow g'(c) = \dfrac{f(c) \cdot f''(c)}{\left( f'(c) \right)^2} = 0`, "La raíz es simple. Newton es un punto fijo con g′(c) = 0, menor que 1: converge localmente.", "b) Convergencia y orden"),
      s(r`g''(c) = \dfrac{f''(c)}{f'(c)} = \dfrac{6c}{3c^2} = \dfrac{2}{c} \ne 0 \Rightarrow p = 2`, "La primera derivada de g que no se anula en c es la segunda: orden 2."),
    ],
    answer: "Las iteradas son 4/3 y 91/72 (unos 1,2639); converge localmente con orden 2",
  },
  {
    title: "Asegurar la precisión sin iterar otra vez", level: "reto", lesson: 7, kind: "Newton", source: EP,
    statement: "Las curvas $y = \\dfrac{1}{1 + x^2}$ e $y = 2x$ se cortan en un punto de abscisa r. a) Con Newton y $x_0 = \\dfrac{1}{2}$, calcula $x_1$. b) Sin calcular $x_2$, ¿se puede asegurar que $|x_2 - r| < 0{,}001$?",
    datos: true,
    steps: [
      s(r`\dfrac{1}{1 + x^2} = 2x \Leftrightarrow f(x) = 2x^3 + 2x - 1 = 0; \quad f'(x) = 6x^2 + 2`, "Quitamos el denominador, que nunca es cero, y pasamos todo a un lado.", "a) Primera iteración"),
      s(r`x_1 = x_0 - \dfrac{f(x_0)}{f'(x_0)} = \dfrac{1}{2} - \dfrac{1/4}{7/2} = \dfrac{3}{7} \approx 0{,}4286`, "Sustituimos la semilla."),
      s(r`f(0{,}42) \approx -0{,}0118 < 0; \quad f\left( \dfrac{3}{7} \right) = \dfrac{5}{343} > 0 \Rightarrow |x_1 - r| < \dfrac{3}{7} - 0{,}42 < 0{,}0086`, "Encerramos r en un intervalo estrecho junto a x_1: su longitud acota el error de x_1.", "b) Cota del error"),
      s(r`M_2 = \max |12x| = \dfrac{36}{7} \approx 5{,}1429; \quad m_1 = \min |6x^2 + 2| = 3{,}0584`, "En [0,42; 3/7], f″(x) = 12x y f′ suben: el máximo está a la derecha y el mínimo, a la izquierda."),
      s(r`|x_2 - r| \le \dfrac{M_2}{2 m_1} \cdot |x_1 - r|^2 < \dfrac{5{,}1429}{2 \cdot 3{,}0584} \cdot 0{,}0086^2 \approx 0{,}000062 < 0{,}001`, "La cota del error de Newton queda muy por debajo de lo que piden: sí se puede asegurar."),
    ],
    answer: "La primera iterada es 3/7 (unos 0,4286). Sí: el error de la segunda es menor que 0,0001",
  },
  {
    title: "Una función a trozos y su punto fijo", level: "reto", lesson: 7, kind: "Convergencia local", source: EP,
    statement: "Sea $g(x) = \\dfrac{x^3 + x^2 - x}{5}$ si $x \\ge 0$ y $g(x) = \\dfrac{-x - \\ln(x^2 + 1)}{5}$ si $x < 0$, que es continua. a) ¿Es derivable en 0? Halla su máximo y su mínimo absolutos en [−2, 1]. ¿Lleva [−2, 1] dentro de sí mismo? b) Encuentra un punto fijo c en [−2, 1] y estudia la convergencia local y el orden de $x_{n+1} = g(x_n)$. Datos: $\\ln 2 \\approx 0{,}7$; $\\ln 5 \\approx 1{,}6$.",
    steps: [
      s(r`g'(x) = \dfrac{3x^2 + 2x - 1}{5} \text{ si } x > 0; \quad g'(x) = -\dfrac{(x + 1)^2}{5(x^2 + 1)} \text{ si } x < 0`, "Derivamos cada trozo. En el segundo, sacamos denominador común y sale un cuadrado.", "a) Derivada y extremos"),
      s(r`g'(0^+) = -\dfrac{1}{5}; \quad g'(0^-) = -\dfrac{1}{5} \Rightarrow g'(0) = -\dfrac{1}{5}`, "Las dos derivadas laterales coinciden: sí es derivable en 0."),
      s(r`g'(x) = 0 \Rightarrow x = -1; \quad x = \dfrac{1}{3}`, "Son los puntos donde se anula la derivada. Con los extremos −2 y 1 tenemos todos los candidatos."),
      s(r`g(-2) \approx \dfrac{0{,}4}{5} = 0{,}08; \quad g(-1) \approx \dfrac{0{,}3}{5} = 0{,}06; \quad g\left( \dfrac{1}{3} \right) = -\dfrac{1}{27}; \quad g(1) = \dfrac{1}{5}`, "Calculamos g en los cuatro candidatos y comparamos."),
      { ...s(r`-2 < -\dfrac{1}{27} \le g(x) \le \dfrac{1}{5} < 1`, "El máximo es 1/5 y el mínimo, −1/27. Los dos están en [−2, 1]: g no se sale del intervalo."), fig: { from: 4 } },
      s(r`g(0) = 0 \Rightarrow c = 0; \quad |g'(0)| = \dfrac{1}{5} < 1`, "c = 0 es un punto fijo y la pendiente es menor que 1: hay convergencia local.", "b) Punto fijo"),
      s(r`g'(0) \ne 0 \Rightarrow p = 1`, "La primera derivada ya es distinta de cero: el orden es 1."),
    ],
    answer: "Derivable en 0; máximo 1/5 y mínimo −1/27; sí. El punto fijo es 0, con convergencia local de orden 1",
    answerTex: r`M = \dfrac{1}{5}; \quad m = -\dfrac{1}{27}; \quad c = 0; \quad p = 1`,
  },
  {
    title: "Una iteración de regula falsi", level: "basico", lesson: 8, kind: "Secante y regula falsi", source: EP,
    statement: "Sea $f(x) = \\dfrac{2x^2}{3} - 4$ en [0, 3]. a) Haz una iteración de regula falsi y di en qué intervalo se sigue. b) ¿Cuántas iteraciones de bisección asegurarían en [0, 3] un error menor que $10^{-3}$?",
    steps: [
      s(r`f(0) = -4 < 0; \quad f(3) = 2 > 0`, "f es continua y cambia de signo: los dos métodos se pueden usar.", "a) Regula falsi"),
      { ...s(r`x_1 = a - \dfrac{f(a) \cdot (b - a)}{f(b) - f(a)} = 0 - \dfrac{-4 \cdot (3 - 0)}{2 - (-4)} = 2`, "Es el corte con el eje de la cuerda que une los dos extremos."), fig: { from: 1 } },
      s(r`f(2) = \dfrac{8}{3} - 4 = -\dfrac{4}{3} < 0 \Rightarrow [2, 3]`, "En 2 f es negativa, como en 0: la raíz queda entre 2 y 3."),
      s(r`\dfrac{b - a}{2^n} = \dfrac{3}{2^n} < 10^{-3} \Rightarrow n > \log_2 3000 \approx 11{,}55 \Rightarrow n = 12`, "En bisección usamos la cota del error y tomamos el entero siguiente.", "b) Bisección"),
    ],
    answer: "La primera iterada es 2 y se sigue en [2, 3]; con bisección, 12 iteraciones",
  },
  {
    title: "Secante con semilla de bisección", level: "medio", lesson: 8, kind: "Secante y regula falsi", source: EF,
    statement: "La ecuación $\\dfrac{1}{2} e^{2x} - 9x = 0$ tiene una raíz en [3/2, 2]. Aproxímala con una iteración de la secante. Usa como semillas $x_0 = \\dfrac{3}{2}$ y, como $x_1$, la segunda iterada de la bisección en [3/2, 2].",
    steps: [
      s(r`f(1{,}5) \approx -3{,}4572 < 0; \quad f(2) \approx 9{,}2991 > 0`, "Empezamos con el signo de f en los extremos.", "a) Bisección"),
      s(r`r_1 = \dfrac{1{,}5 + 2}{2} = 1{,}75; \quad f(1{,}75) \approx 0{,}8077 > 0 \Rightarrow [1{,}5; \; 1{,}75]`, "Primer punto medio: f es positiva, así que la raíz está a su izquierda."),
      s(r`r_2 = \dfrac{1{,}5 + 1{,}75}{2} = 1{,}625 = x_1; \quad f(1{,}625) \approx -1{,}7298`, "El segundo punto medio es la otra semilla."),
      { ...s(r`x_2 = x_1 - f(x_1) \cdot \dfrac{x_1 - x_0}{f(x_1) - f(x_0)} \approx 1{,}625 - (-1{,}7298) \cdot \dfrac{0{,}125}{-1{,}7298 + 3{,}4572} \approx 1{,}7502`, "Aplicamos la fórmula de la secante con los dos puntos.", "b) Secante"), fig: { from: 3 } },
    ],
    answer: "Con una iteración de la secante, la raíz se aproxima por 1,7502",
  },
  {
    title: "Un paso de Newton en dos variables", level: "medio", lesson: 9, kind: "Sistemas no lineales",
    statement: "Sea el sistema $x^2 + y = 3$, $x + y^2 = 5$. Da un paso de Newton desde $(1, 1)$.",
    steps: [
      { tex: String.raw`F = (x^2 + y - 3,\ x + y^2 - 5); \quad F(1,1) = (-1,\ -3)`, say: "Escribimos F y la evaluamos." },
      { tex: String.raw`J = \begin{pmatrix} 2x & 1 \\ 1 & 2y \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}`, say: "Derivamos y sustituimos la semilla." },
      { tex: String.raw`\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} \Delta = \begin{pmatrix} 1 \\ 3 \end{pmatrix} \Rightarrow \Delta = \left( -\dfrac{1}{3},\ \dfrac{5}{3} \right)`, say: "Resolvemos el sistema lineal." },
      { tex: String.raw`u_1 = (1, 1) + \Delta = \left( \dfrac{2}{3},\ \dfrac{8}{3} \right)`, say: "Sumamos el incremento." },
    ],
    answer: "u₁ = (2/3; 8/3)", answerTex: String.raw`u_1 = \left( \dfrac{2}{3},\ \dfrac{8}{3} \right)`,
  },
  {
    title: "Punto fijo con dos incógnitas", level: "reto", lesson: 9, kind: "Sistemas no lineales",
    statement: "Sean $x = \\dfrac{x^2 + y^2 + 8}{10}$, $y = \\dfrac{x y^2 + x + 8}{10}$ en $D = [0; 1{,}5]^2$. a) Comprueba que la iteración converge desde cualquier punto de $D$. b) Da dos pasos desde $(0, 0)$.",
    steps: [
      { tex: String.raw`0{,}8 \le G_1 \le 1{,}25 \qquad 0{,}8 \le G_2 \le 1{,}29`, say: "G crece con x e y: miramos los extremos. G no sale de D.", part: "a) Convergencia" },
      { tex: String.raw`J_G = \dfrac{1}{10} \begin{pmatrix} 2x & 2y \\ y^2 + 1 & 2xy \end{pmatrix}`, say: "Derivamos G." },
      { tex: String.raw`\| J_G \|_\infty \le \max (0{,}6;\ 0{,}775) = 0{,}775 < 1`, say: "Sumamos cada fila en valor absoluto en el peor punto. Es contractiva." },
      { tex: String.raw`u_1 = G(0, 0) = (0{,}8;\ 0{,}8)`, say: "Primer paso.", part: "b) Iterar" },
      { tex: String.raw`u_2 = G(u_1) = (0{,}928;\ 0{,}9312)`, say: "Segundo paso: nos acercamos a (1; 1)." },
    ],
    answer: "Converge; u₂ = (0,928; 0,9312)", answerTex: String.raw`u_2 = (0{,}928;\ 0{,}9312)`,
  },
];

/* ───────── Figuras ───────── */

const valle: Fn = (x) => Math.exp(x) - 3 * x;
const asintota: Fn = (x) => x / (x - 1) - Math.exp(2 * x);
const C1 = 0.6190612867;
const C2 = 1.5121345517;

function CortesFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La exponencial y la recta y = 3x se cortan dos veces" vista={{ xMin: -0.6, xMax: 2.3, yMin: -0.8, yMax: 8 }}>
      {(e) => (
        <>
          <Recta e={e} x0={0} y0={0} m={3} />
          <Curva e={e} f={Math.exp} width={3} />
          <Rotulo e={e} x={2} y={7.3} dx={-8} size={19} bold color={CAL.f} anchor="end">exponencial</Rotulo>
          <Rotulo e={e} x={1.3} y={2.7} size={19} bold color={CAL.ok} anchor="start">y = 3x</Rotulo>
          {beat >= 4 && [C1, C2].map((c, k) => (
            <g key={c}>
              <Vertical e={e} x={c} color={CAL.p} />
              <Punto e={e} x={c} y={3 * c} r={6} />
              <Rotulo e={e} x={c} y={6.4} dx={-8} size={19} bold color={CAL.p} anchor="end">{`c_${k + 1}`}</Rotulo>
            </g>
          ))}
        </>
      )}
    </Grafica>
  );
}

function AsintotaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La función tiene dos ramas separadas por la asíntota x = 1" vista={{ xMin: -2.4, xMax: 2.4, yMin: -9, yMax: 9 }}>
      {(e) => (
        <>
          <Vertical e={e} x={1} />
          <Curva e={e} f={asintota} width={3} to={0.999} />
          <Curva e={e} f={asintota} width={3} from={1.001} />
          <Rotulo e={e} x={1} y={7.6} dx={-8} size={18} bold color={CAL.bad} anchor="end">x = 1</Rotulo>
          {beat >= 5 && (
            <>
              <Punto e={e} x={-0.6397} y={0} r={6} />
              <Rotulo e={e} x={-0.64} y={0} dy={-14} size={18} bold color={CAL.p}>c_1</Rotulo>
              <Punto e={e} x={1.1109} y={0} r={6} />
              <Rotulo e={e} x={1.11} y={0} dx={12} dy={-14} size={18} bold color={CAL.p} anchor="start">c_2</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function DobleFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Curva x(x − 1)² en el intervalo de −1 a 3" vista={{ xMin: -1.4, xMax: 3.4, yMin: -5, yMax: 13 }} xMarcas={[-1, 3].map((v) => ({ v, label: v < 0 ? "−1" : "3" }))} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => x * (x - 1) ** 2} width={3} />
          <Punto e={e} x={0} y={0} color={CAL.ok} r={6} />
          <Rotulo e={e} x={0} y={0} dx={-38} dy={-14} size={18} bold color={CAL.ok}>c, simple</Rotulo>
          <Punto e={e} x={1} y={0} color={beat >= 5 ? CAL.p : CAL.bad} r={6.5} />
          <Rotulo e={e} x={1} y={0} dy={28} dx={10} size={18} bold color={beat >= 5 ? CAL.p : CAL.bad}>{beat >= 5 ? "d = x_1" : "d, doble"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

const mixta: Fn = (x) => (x / 2) * Math.exp(-x / 2) + 0.5;
function MixtaFigure({ beat }: { beat: number }) {
  return <IterarNewton label="Dos iteraciones de Newton desde 0" vista={{ xMin: -1.25, xMax: 0.35, yMin: -0.5, yMax: 0.72 }} f={mixta} df={(x) => 0.5 * Math.exp(-x / 2) * (1 - x / 2)} x0={0} pasos={2} hasta={Math.max(0, Math.min(2, beat - 4))} />;
}

function SenoFigure({ beat }: { beat: number }) {
  return <IterarPuntoFijo label="Telaraña desde 0,5" vista={{ xMin: 0.48, xMax: 0.64, yMin: 0.56, yMax: 0.64 }} g={(x) => 0.2 * Math.sin(x) + 0.5} x0={0.5} pasos={3} hasta={beat >= 7 ? 3 : 0} xMarcas={[{ v: 0.55, label: "0,55" }, { v: 0.6, label: "0,6" }]} />;
}

/** Cuadrado [a, b] × [a, b] con la curva de g dentro. */
const cuadrado = (g: Fn, a: number, b: number, marcas: { v: number; label: string }[], rotulo: number, listo: number, dy = -16): ExerciseFigure =>
  function CuadradoFigure({ beat }: { beat: number }) {
    const m = (b - a) * 0.16;
    return (
      <Grafica label="La curva de g queda dentro del cuadrado del intervalo" vista={{ xMin: a - m, xMax: b + m, yMin: a - m, yMax: b + m }} area={{ left: 100, right: 386, top: 16, bottom: 292 }} xMarcas={marcas} yMarcas={marcas}>
        {(e) => (
          <>
            <rect x={q(e.X(a))} y={q(e.Y(b))} width={q(e.X(b) - e.X(a))} height={q(e.Y(a) - e.Y(b))} fill={CAL.okTint} fillOpacity={0.55} stroke={CAL.ok} strokeWidth={1.8} />
            <Curva e={e} f={g} from={a} to={b} width={3.4} />
            <Rotulo e={e} x={rotulo} y={g(rotulo)} dy={dy} size={19} bold color={CAL.f}>y = g(x)</Rotulo>
            {beat >= listo && (
              <>
                <Recta e={e} x0={0} y0={0} m={1} dashed />
                <Punto e={e} x={fijo(g, (a + b) / 2)} y={fijo(g, (a + b) / 2)} r={6.5} />
                <Rotulo e={e} x={fijo(g, (a + b) / 2)} y={fijo(g, (a + b) / 2)} dy={26} dx={10} size={19} bold color={CAL.p}>c</Rotulo>
              </>
            )}
          </>
        )}
      </Grafica>
    );
  };
function fijo(g: Fn, x0: number) {
  let x = x0;
  for (let k = 0; k < 80; k += 1) x = g(x);
  return x;
}

function DeducirFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Tangente en x = 0 y su corte con el eje" vista={{ xMin: -1.1, xMax: 0.5, yMin: -3, yMax: 1.2 }} xMarcas={[]} yMarcas={[{ v: -1, label: "−1" }]}>
      {(e) => <TrazoNewton e={e} f={asintota} xs={[0, -1 / 3]} hasta={beat >= 4 ? 1 : 0} />}
    </Grafica>
  );
}

function MayorFigure({ beat }: { beat: number }) {
  return <IterarNewton label="Tangente a la curva en 1,5, ampliada" vista={{ xMin: 1.485, xMax: 1.525, yMin: -0.03, yMax: 0.025 }} f={valle} df={(x) => Math.exp(x) - 3} x0={1.5} pasos={2} hasta={beat >= 4 ? 2 : 0} />;
}

function CubicaFigure({ beat }: { beat: number }) {
  return <IterarNewton label="Newton para x³ − 2 desde 1" vista={{ xMin: 0.9, xMax: 1.45, yMin: -1.5, yMax: 1.1 }} f={(x) => x ** 3 - 2} df={(x) => 3 * x * x} x0={1} pasos={2} hasta={Math.max(0, Math.min(2, beat - 1))} />;
}

function PrecisionFigure() {
  return (
    <Grafica label="Las dos curvas se cortan en un punto de abscisa r" vista={{ xMin: -0.4, xMax: 1.6, yMin: -0.4, yMax: 1.7 }}>
      {(e) => (
        <>
          <Recta e={e} x0={0} y0={0} m={2} />
          <Curva e={e} f={(x) => 1 / (1 + x * x)} width={3} />
          <Vertical e={e} x={0.4238} color={CAL.p} />
          <Punto e={e} x={0.4238} y={0.8477} r={6} />
          <Rotulo e={e} x={0.4238} y={-0.25} dx={-10} size={20} bold color={CAL.p} anchor="end">r</Rotulo>
          <Rotulo e={e} x={0.72} y={1.4} size={19} bold color={CAL.ok} anchor="start">y = 2x</Rotulo>
          <Rotulo e={e} x={1} y={0.62} size={19} bold color={CAL.f} anchor="start">y = 1/(1 + x²)</Rotulo>
        </>
      )}
    </Grafica>
  );
}

const trozos: Fn = (x) => (x >= 0 ? (x ** 3 + x * x - x) / 5 : (-x - Math.log(x * x + 1)) / 5);
function TrozosFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Gráfica de g entre −2 y 1, con sus cuatro candidatos a extremo" vista={{ xMin: -2.3, xMax: 1.4, yMin: -0.08, yMax: 0.24 }} yMarcas={[{ v: 0.1, label: "0,1" }]}>
      {(e) => (
        <>
          <Curva e={e} f={trozos} from={-2} to={1} width={3} />
          {[-2, -1, 1 / 3, 1].map((x) => <Punto key={x} e={e} x={x} y={trozos(x)} color={CAL.g} r={6} />)}
          {beat >= 5 && (
            <>
              <Rotulo e={e} x={1} y={0.2} dx={-14} dy={2} size={18} bold color={CAL.ok} anchor="end">máximo 1/5</Rotulo>
              <Rotulo e={e} x={1 / 3} y={-1 / 27} dx={48} dy={24} size={18} bold color={CAL.bad}>mínimo −1/27</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RegulaFigure({ beat }: { beat: number }) {
  return <IterarIntervalo metodo="regula" label="La cuerda de 0 a 3 corta al eje en 2" vista={{ xMin: -0.35, xMax: 3.4, yMin: -5, yMax: 3.4 }} f={(x) => (2 * x * x) / 3 - 4} a={0} b={3} pasos={1} hasta={beat >= 2 ? 1 : 0} xMarcas={[1, 2].map((v) => ({ v, label: String(v) }))} />;
}

function SecanteFigure({ beat }: { beat: number }) {
  return <IterarSecante label="Secante por los puntos de abscisas 1,5 y 1,625" vista={{ xMin: 1.44, xMax: 1.82, yMin: -4.4, yMax: 2.6 }} f={(x) => 0.5 * Math.exp(2 * x) - 9 * x} x0={1.5} x1={1.625} pasos={1} hasta={beat >= 4 ? 1 : 0} />;
}

const DIBUJOS: Record<string, ExerciseFigure> = {
  "Cortes de una exponencial con una recta": CortesFigure,
  "Ceros de una función con asíntota": AsintotaFigure,
  "Cuando bisección acaba en un cero doble": DobleFigure,
  "Solución única, bisección y dos pasos de Newton": MixtaFigure,
  "Punto fijo de principio a fin": SenoFigure,
  "Una g para la parábola": cuadrado((x) => (x * x + 5) / 5, 1, 2, [{ v: 1, label: "1" }, { v: 2, label: "2" }], 1.76, 5, 52),
  "Convergencia y número de iteraciones con una exponencial": cuadrado((x) => Math.exp(2 * x) / 18, 0, 0.5, [{ v: 0.5, label: "0,5" }], 0.32, 3),
  "Encontrar g y predecir las iteraciones": cuadrado((x) => (x * x - 1) / 3, -1, 1, [{ v: -1, label: "−1" }, { v: 1, label: "1" }], 0.55, 3),
  "Deducir la fórmula de Newton y usarla": DeducirFigure,
  "El mayor corte, con Newton": MayorFigure,
  "Raíz cúbica de 2 con Newton": CubicaFigure,
  "Asegurar la precisión sin iterar otra vez": PrecisionFigure,
  "Una función a trozos y su punto fijo": TrozosFigure,
  "Una iteración de regula falsi": RegulaFigure,
  "Secante con semilla de bisección": SecanteFigure,
};
export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => DIBUJOS[e.title] ?? null);

export default function EcuacionesEjercicios() {
  return <ExerciseNotebook id="num2-ejercicios" title="Ecuaciones no lineales" level="Métodos Numéricos; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
