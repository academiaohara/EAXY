"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { CAL, q } from "../../uni-calc/dibujo";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./IntegralExamen";
import { AreaEntre, Curva, Grafica, Horizontal, Punto, Rectangulos, Rotulo } from "../../uni-calc/grafica";

/**
 * University; Cálculo; Tema 2 La integral: ejercicios resueltos en pizarra. Del tipo de los de la hoja de problemas y
 * los parciales, con enunciado y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión
 * general y después con los datos. Detrás van los problemas de examen y de la hoja (`IntegralExamen.tsx`).
 */

const TECNICAS = "Cambio de variable, partes y trigonométricas";
const RACIONALES = "Racionales";
const DEFINIDA = "Integral definida y teorema fundamental";
const IMPROPIAS = "Impropias";
const APLICACIONES = "Áreas y volúmenes";

const PROPIOS: ExerciseSpec[] = [
  // ── Cambio de variable, partes y trigonométricas ───────────────────────
  {
    title: "Logaritmo al cubo entre x",
    level: "basico",
    lesson: 2,
    kind: TECNICAS,
    statement: "Calcula $$\\int \\frac{(\\ln x)^3}{x}\\,dx.$$",
    steps: [
      { tex: String.raw`t = \ln x,\quad dt = \frac{dx}{x}`, say: "Vemos el logaritmo y su derivada, 1/x: tomamos t = ln x." },
      { tex: String.raw`\int \frac{(\ln x)^3}{x}\,dx = \int t^3\,dt`, say: "Sustituimos: el 1/x y el dx forman dt." },
      { tex: String.raw`\int t^3\,dt = \frac{t^4}{4} + c`, say: "Integramos la potencia." },
      { tex: String.raw`\frac{(\ln x)^4}{4} + c`, say: "Deshacemos el cambio." },
    ],
    answer: "(ln x)⁴/4 + c",
    answerTex: String.raw`\frac{(\ln x)^4}{4} + c`,
  },
  {
    title: "Una raíz que se quita con un cambio",
    level: "medio",
    lesson: 2,
    kind: TECNICAS,
    statement: "Calcula $$\\int x\\sqrt{x + 3}\\,dx.$$",
    steps: [
      { tex: String.raw`t^2 = x + 3,\quad x = t^2 - 3,\quad dx = 2t\,dt`, say: "Llamamos t a la raíz para quitarla y despejamos x y dx." },
      { tex: String.raw`\int (t^2 - 3)\,t \cdot 2t\,dt = \int (2t^4 - 6t^2)\,dt`, say: "Sustituimos y multiplicamos: queda un polinomio en t." },
      { tex: String.raw`\frac{2t^5}{5} - 2t^3 + c`, say: "Integramos término a término." },
      { tex: String.raw`\frac{2}{5}(x + 3)^{5/2} - 2(x + 3)^{3/2} + c`, say: "Deshacemos el cambio, con t = (x + 3) elevado a 1/2." },
    ],
    answer: "(2/5)(x + 3)^(5/2) − 2(x + 3)^(3/2) + c",
    answerTex: String.raw`\frac{2}{5}(x + 3)^{5/2} - 2(x + 3)^{3/2} + c`,
  },
  {
    title: "Partes dos veces con un polinomio",
    level: "medio",
    lesson: 3,
    kind: TECNICAS,
    statement: "Calcula $$\\int x^2 e^{x}\\,dx.$$",
    steps: [
      { tex: String.raw`u = x^2,\ dv = e^{x}\,dx \Rightarrow du = 2x\,dx,\ v = e^{x}`, say: "Tomamos como u el polinomio, que baja de grado al derivar." },
      { tex: String.raw`\int x^2 e^{x}\,dx = x^2 e^{x} - \int 2x\,e^{x}\,dx`, say: "Aplicamos la fórmula de partes." },
      { tex: String.raw`\int 2x\,e^{x}\,dx = 2x\,e^{x} - \int 2e^{x}\,dx = 2x\,e^{x} - 2e^{x}`, say: "Repetimos partes con u = 2x: el polinomio ya es de grado 0." },
      { tex: String.raw`x^2 e^{x} - 2x\,e^{x} + 2e^{x} + c = e^{x}(x^2 - 2x + 2) + c`, say: "Juntamos y sacamos factor común e elevado a x." },
    ],
    answer: "eˣ(x² − 2x + 2) + c",
    answerTex: String.raw`e^{x}(x^2 - 2x + 2) + c`,
  },
  {
    title: "La primitiva de la arcotangente",
    level: "basico",
    lesson: 3,
    kind: TECNICAS,
    statement: "Calcula $$\\int \\operatorname{arctg} x\\,dx.$$",
    steps: [
      { tex: String.raw`u = \operatorname{arctg} x,\ dv = dx \Rightarrow du = \frac{dx}{1 + x^2},\ v = x`, say: "Tomamos u = arctg x, que al derivar se hace racional, y dv = dx." },
      { tex: String.raw`\int \operatorname{arctg} x\,dx = x\operatorname{arctg} x - \int \frac{x}{1 + x^2}\,dx`, say: "Aplicamos partes." },
      { tex: String.raw`\int \frac{x}{1 + x^2}\,dx = \frac{1}{2}\ln(1 + x^2)`, say: "Arriba está casi la derivada de abajo: falta un 2, que compensamos con 1/2." },
      { tex: String.raw`x\operatorname{arctg} x - \frac{1}{2}\ln(1 + x^2) + c`, say: "Juntamos; el logaritmo no lleva valor absoluto porque 1 + x² es positivo." },
    ],
    answer: "x arctg x − ½ ln(1 + x²) + c",
    answerTex: String.raw`x\operatorname{arctg} x - \frac{1}{2}\ln(1 + x^2) + c`,
  },
  {
    title: "Integral cíclica de exponencial por coseno",
    level: "medio",
    lesson: 3,
    kind: TECNICAS,
    statement: "Calcula $$I = \\int e^{x}\\cos x\\,dx.$$",
    steps: [
      { tex: String.raw`u = \cos x,\ dv = e^{x}\,dx:\quad I = e^{x}\cos x + \int e^{x}\operatorname{sen} x\,dx`, say: "Aplicamos partes con u = cos x; su derivada es −sen x." },
      { tex: String.raw`\int e^{x}\operatorname{sen} x\,dx = e^{x}\operatorname{sen} x - \int e^{x}\cos x\,dx`, say: "Aplicamos partes otra vez, con u = sen x: vuelve a salir I." },
      { tex: String.raw`I = e^{x}\cos x + e^{x}\operatorname{sen} x - I`, say: "Sustituimos: la integral de partida aparece con signo menos." },
      { tex: String.raw`2I = e^{x}(\operatorname{sen} x + \cos x) \Rightarrow I = \frac{e^{x}(\operatorname{sen} x + \cos x)}{2} + c`, say: "Pasamos I al otro lado y despejamos." },
    ],
    answer: "eˣ(sen x + cos x)/2 + c",
    answerTex: String.raw`\frac{e^{x}(\operatorname{sen} x + \cos x)}{2} + c`,
  },
  {
    title: "Seno al cuadrado en medio periodo",
    level: "basico",
    lesson: 3,
    kind: TECNICAS,
    statement: "Calcula $$\\int_0^{\\pi} \\operatorname{sen}^2 x\\,dx.$$",
    steps: [
      { tex: String.raw`\operatorname{sen}^2 x = \frac{1 - \cos 2x}{2}`, say: "Bajamos el grado con la fórmula del ángulo doble." },
      { tex: String.raw`\int \frac{1 - \cos 2x}{2}\,dx = \frac{x}{2} - \frac{\operatorname{sen} 2x}{4}`, say: "Integramos cada término; el 2 de dentro del coseno pide dividir entre 2." },
      { tex: String.raw`\left[\frac{x}{2} - \frac{\operatorname{sen} 2x}{4}\right]_0^{\pi} = \frac{\pi}{2} - 0 = \frac{\pi}{2}`, say: "Aplicamos Barrow: el seno de 2π y el de 0 valen 0." },
    ],
    answer: "π/2",
    answerTex: String.raw`\frac{\pi}{2}`,
  },
  // ── Racionales ─────────────────────────────────────────────────────────
  {
    title: "Fracciones simples con dos raíces",
    level: "medio",
    lesson: 4,
    kind: RACIONALES,
    statement: "Calcula $$\\int \\frac{x + 5}{(x - 1)(x + 2)}\\,dx.$$",
    steps: [
      { tex: String.raw`\frac{x + 5}{(x - 1)(x + 2)} = \frac{A}{x - 1} + \frac{B}{x + 2}`, say: "El grado de arriba es menor: escribimos una fracción simple por cada raíz." },
      { tex: String.raw`x + 5 = A\,(x + 2) + B\,(x - 1)`, say: "Quitamos denominadores." },
      { tex: String.raw`x = 1:\ 6 = 3A \Rightarrow A = 2;\quad x = -2:\ 3 = -3B \Rightarrow B = -1`, say: "Damos a x el valor de cada raíz para despejar A y B." },
      { tex: String.raw`\int \left(\frac{2}{x - 1} - \frac{1}{x + 2}\right)dx = 2\ln|x - 1| - \ln|x + 2| + c`, say: "Integramos cada fracción: son logaritmos." },
    ],
    answer: "2 ln|x − 1| − ln|x + 2| + c",
    answerTex: String.raw`2\ln|x - 1| - \ln|x + 2| + c`,
  },
  {
    title: "Una raíz doble en el denominador",
    level: "reto",
    lesson: 4,
    kind: RACIONALES,
    statement: "Calcula $$\\int \\frac{dx}{x^2(x + 1)}.$$",
    steps: [
      { tex: String.raw`\frac{1}{x^2(x + 1)} = \frac{A}{x} + \frac{B}{x^2} + \frac{C}{x + 1}`, say: "x = 0 es raíz doble: le corresponden dos fracciones, con potencias 1 y 2." },
      { tex: String.raw`1 = A\,x(x + 1) + B\,(x + 1) + C\,x^2`, say: "Quitamos denominadores multiplicando por x²(x + 1)." },
      { tex: String.raw`x = 0:\ B = 1;\quad x = -1:\ C = 1`, say: "Damos a x los valores de las raíces." },
      { tex: String.raw`x^2:\ 0 = A + C \Rightarrow A = -1`, say: "Falta A: igualamos los coeficientes de x² a los dos lados." },
      { tex: String.raw`\int \left(-\frac{1}{x} + \frac{1}{x^2} + \frac{1}{x + 1}\right)dx = -\ln|x| - \frac{1}{x} + \ln|x + 1| + c`, say: "Integramos: la de potencia 2 da −1/x, sin logaritmo." },
    ],
    answer: "−ln|x| − 1/x + ln|x + 1| + c",
    answerTex: String.raw`\ln\left|\frac{x + 1}{x}\right| - \frac{1}{x} + c`,
  },
  {
    title: "Denominador sin raíces reales",
    level: "basico",
    lesson: 4,
    kind: RACIONALES,
    statement: "Calcula $$\\int \\frac{dx}{x^2 + 2x + 5}.$$",
    steps: [
      { tex: String.raw`x^2 + 2x + 5 = (x + 1)^2 + 4`, say: "No tiene raíces reales: completamos el cuadrado." },
      { tex: String.raw`t = \frac{x + 1}{2},\quad dx = 2\,dt`, say: "Cambiamos para que quede 1 + t² abajo." },
      { tex: String.raw`\int \frac{2\,dt}{4t^2 + 4} = \frac{1}{2}\int \frac{dt}{1 + t^2} = \frac{1}{2}\operatorname{arctg} t`, say: "Sustituimos y sacamos el 4 factor común." },
      { tex: String.raw`\frac{1}{2}\operatorname{arctg}\frac{x + 1}{2} + c`, say: "Deshacemos el cambio." },
    ],
    answer: "½ arctg((x + 1)/2) + c",
    answerTex: String.raw`\frac{1}{2}\operatorname{arctg}\frac{x + 1}{2} + c`,
  },
  // ── Integral definida y teorema fundamental ─────────────────────────────
  {
    title: "Integral de x² con la definición",
    level: "medio",
    lesson: 5,
    kind: DEFINIDA,
    statement: "Calcula $\\int_0^1 x^2\\,dx$ con sumas superiores, sin usar la regla de Barrow.",
    steps: [
      { tex: String.raw`x_i = \frac{i}{n},\quad i = 0, 1, \ldots, n`, say: "Partimos [0; 1] en n trozos iguales de anchura 1/n.", fig: { from: 0 } },
      { tex: String.raw`S_n = \sum_{i = 1}^{n} \left(\frac{i}{n}\right)^2 \frac{1}{n} = \frac{1}{n^3}\sum_{i = 1}^{n} i^2`, say: "x² es creciente: la altura máxima de cada trozo está a la derecha." },
      { tex: String.raw`S_n = \frac{1}{n^3} \cdot \frac{n(n + 1)(2n + 1)}{6} = \frac{(n + 1)(2n + 1)}{6n^2}`, say: "Usamos la suma de los n primeros cuadrados." },
      { tex: String.raw`\lim_{n \to \infty} \frac{2n^2 + 3n + 1}{6n^2} = \frac{2}{6} = \frac{1}{3}`, say: "Pasamos al límite: manda el cociente de los términos de grado 2." },
    ],
    answer: "1/3",
    answerTex: String.raw`\frac{1}{3}`,
  },
  {
    title: "Valor promedio de la raíz cuadrada",
    level: "basico",
    lesson: 6,
    kind: DEFINIDA,
    statement: "Halla el valor promedio de $f(x) = \\sqrt{x}$ en $[0;\\ 4]$ y el punto $c$ donde se alcanza.",
    steps: [
      { tex: String.raw`\int_0^4 \sqrt{x}\,dx = \left[\frac{2}{3}x^{3/2}\right]_0^4 = \frac{2}{3} \cdot 8 = \frac{16}{3}`, say: "Calculamos la integral con Barrow; 4 elevado a 3/2 es 8." },
      { tex: String.raw`\bar f = \frac{1}{4 - 0} \cdot \frac{16}{3} = \frac{4}{3}`, say: "Dividimos entre la longitud del intervalo." },
      { tex: String.raw`\sqrt{c} = \frac{4}{3} \Rightarrow c = \frac{16}{9} \approx 1{,}78`, say: "Igualamos f(c) al promedio y elevamos al cuadrado.", fig: { from: 0 } },
    ],
    answer: "Promedio 4/3, en c = 16/9",
    answerTex: String.raw`\bar f = \frac{4}{3};\ c = \frac{16}{9}`,
  },
  {
    title: "Derivar una integral con límite variable",
    level: "basico",
    lesson: 7,
    kind: DEFINIDA,
    statement: "Calcula la derivada de $$F(x) = \\int_1^{x^2} \\ln t\\,dt,\\quad x > 0.$$",
    steps: [
      { tex: String.raw`\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))\,g'(x)`, say: "Usamos el teorema fundamental con la regla de la cadena." },
      { tex: String.raw`f(t) = \ln t,\quad g(x) = x^2,\quad g'(x) = 2x`, say: "Identificamos la función de dentro y el límite de arriba." },
      { tex: String.raw`F'(x) = \ln(x^2) \cdot 2x = 4x\ln x`, say: "Sustituimos y bajamos el exponente del logaritmo." },
    ],
    answer: "F′(x) = 4x ln x",
    answerTex: String.raw`F'(x) = 4x\ln x`,
  },
  {
    title: "Límite con una integral",
    level: "medio",
    lesson: 7,
    kind: DEFINIDA,
    statement: "Calcula $$\\lim_{x \\to 0} \\frac{\\int_0^{x} \\operatorname{sen}(t^2)\\,dt}{x^3}.$$",
    steps: [
      { tex: String.raw`\int_0^{0} \operatorname{sen}(t^2)\,dt = 0 \Rightarrow \frac{0}{0}`, say: "Sustituimos x = 0: arriba la integral de 0 a 0 vale 0 y sale 0/0." },
      { tex: String.raw`\lim_{x \to 0} \frac{\operatorname{sen}(x^2)}{3x^2}`, say: "Aplicamos L'Hôpital: la derivada de arriba es sen(x²) por el teorema fundamental." },
      { tex: String.raw`\operatorname{sen}(x^2) \sim x^2 \Rightarrow \lim_{x \to 0} \frac{x^2}{3x^2} = \frac{1}{3}`, say: "Cambiamos el seno por su infinitésimo equivalente." },
    ],
    answer: "1/3",
    answerTex: String.raw`\frac{1}{3}`,
  },
  // ── Impropias ──────────────────────────────────────────────────────────
  {
    title: "Impropia hasta el infinito por partes",
    level: "medio",
    lesson: 8,
    kind: IMPROPIAS,
    statement: "Estudia y calcula $$\\int_0^{+\\infty} x\\,e^{-x}\\,dx.$$",
    steps: [
      { tex: String.raw`\int_0^{+\infty} x\,e^{-x}\,dx = \lim_{t \to +\infty} \int_0^{t} x\,e^{-x}\,dx`, say: "Es de primera especie: escribimos el límite." },
      { tex: String.raw`\int x\,e^{-x}\,dx = -x\,e^{-x} - e^{-x} = -e^{-x}(x + 1)`, say: "Integramos por partes con u = x y dv = e elevado a −x." },
      { tex: String.raw`\int_0^{t} x\,e^{-x}\,dx = 1 - e^{-t}(t + 1)`, say: "Aplicamos Barrow entre 0 y t." },
      { tex: String.raw`\lim_{t \to +\infty} \left(1 - \frac{t + 1}{e^{t}}\right) = 1`, say: "La exponencial crece más deprisa que el polinomio: el cociente tiende a 0." },
    ],
    answer: "Converge y vale 1",
    answerTex: String.raw`1`,
  },
  {
    title: "Carácter por comparación",
    level: "basico",
    lesson: 8,
    kind: IMPROPIAS,
    statement: "Estudia el carácter de $$\\int_1^{+\\infty} \\frac{x + 2}{x^3 + x}\\,dx.$$",
    steps: [
      { tex: String.raw`f(x) = \frac{x + 2}{x^3 + x} \ge 0\ \text{en}\ [1;\,+\infty)`, say: "Comprobamos que la función es positiva: podemos usar el criterio de comparación." },
      { tex: String.raw`\alpha = 3 - 1 = 2`, say: "Elegimos α: grado de abajo menos grado de arriba." },
      { tex: String.raw`K = \lim_{x \to +\infty} \frac{(x + 2)\,x^2}{x^3 + x} = 1`, say: "Calculamos el límite del cociente con 1/x²." },
      { tex: String.raw`K = 1 \ne +\infty,\ \alpha = 2 > 1 \Rightarrow \text{converge}`, say: "Se comporta como la integral de 1/x², que converge." },
    ],
    answer: "Convergente",
  },
  {
    title: "El logaritmo cerca de 0",
    level: "medio",
    lesson: 9,
    kind: IMPROPIAS,
    statement: "Estudia y calcula $$\\int_0^1 \\ln x\\,dx.$$",
    steps: [
      { tex: String.raw`\lim_{x \to 0^+} \ln x = -\infty`, say: "La función no está acotada cerca de 0: es impropia de segunda especie." },
      { tex: String.raw`\int_0^1 \ln x\,dx = \lim_{t \to 0^+} \int_t^1 \ln x\,dx`, say: "Escribimos el límite desde t." },
      { tex: String.raw`\int \ln x\,dx = x\ln x - x \Rightarrow \int_t^1 \ln x\,dx = -1 - t\ln t + t`, say: "Integramos por partes y aplicamos Barrow entre t y 1." },
      { tex: String.raw`\lim_{t \to 0^+} t\ln t = 0 \Rightarrow \int_0^1 \ln x\,dx = -1`, say: "t ln t tiende a 0, como se ve con L'Hôpital en ln t entre 1/t." },
    ],
    answer: "Converge y vale −1",
    answerTex: String.raw`-1`,
  },
  {
    title: "Una integral con la función Gamma",
    level: "medio",
    lesson: 9,
    kind: IMPROPIAS,
    statement: "Calcula $$\\int_0^{+\\infty} x^4 e^{-2x}\\,dx$$ con la función Gamma.",
    steps: [
      { tex: String.raw`t = 2x,\quad x = \frac{t}{2},\quad dx = \frac{dt}{2}`, say: "Cambiamos para que la exponencial quede como e elevado a −t." },
      { tex: String.raw`\int_0^{+\infty} \frac{t^4}{16}\,e^{-t}\,\frac{dt}{2} = \frac{1}{32}\int_0^{+\infty} t^4 e^{-t}\,dt`, say: "Sustituimos; los límites siguen siendo 0 e infinito." },
      { tex: String.raw`\int_0^{+\infty} t^{p - 1}e^{-t}\,dt = \Gamma(p) \Rightarrow p = 5`, say: "Reconocemos la Gamma: el exponente es p − 1 = 4." },
      { tex: String.raw`\frac{\Gamma(5)}{32} = \frac{4!}{32} = \frac{24}{32} = \frac{3}{4}`, say: "Usamos Γ(n) = (n − 1)!." },
    ],
    answer: "3/4",
    answerTex: String.raw`\frac{3}{4}`,
  },
  // ── Áreas y volúmenes ──────────────────────────────────────────────────
  {
    title: "Área entre una parábola y una recta",
    level: "basico",
    lesson: 10,
    kind: APLICACIONES,
    statement: "Calcula el área de la región limitada por $y = x^2$ e $y = 2x$.",
    steps: [
      { tex: String.raw`x^2 = 2x \Rightarrow x\,(x - 2) = 0 \Rightarrow x = 0,\ x = 2`, say: "Buscamos los puntos de corte: son los límites.", fig: { from: 0 } },
      { tex: String.raw`x = 1:\ 2x = 2 > 1 = x^2`, say: "Miramos en un punto intermedio cuál está arriba: la recta." },
      { tex: String.raw`A = \int_0^2 (2x - x^2)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac{8}{3} = \frac{4}{3}`, say: "Integramos la de arriba menos la de abajo." },
    ],
    answer: "4/3 u²",
    answerTex: String.raw`A = \frac{4}{3}`,
  },
  {
    title: "Volumen al girar la raíz cuadrada",
    level: "basico",
    lesson: 11,
    kind: APLICACIONES,
    statement: "Calcula el volumen del sólido que se obtiene al girar alrededor del eje OX la región bajo $y = \\sqrt{x}$ entre $x = 0$ y $x = 4$.",
    steps: [
      { tex: String.raw`V = \pi\int_a^b f(x)^2\,dx`, say: "El giro es alrededor de OX: usamos discos.", fig: { from: 0 } },
      { tex: String.raw`V = \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx`, say: "Sustituimos: el cuadrado de la raíz es x." },
      { tex: String.raw`V = \pi\left[\frac{x^2}{2}\right]_0^4 = 8\pi \approx 25{,}1`, say: "Aplicamos Barrow." },
    ],
    answer: "8π u³",
    answerTex: String.raw`V = 8\pi`,
  },
  {
    title: "Volumen por tubos alrededor de OY",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    statement: "Calcula el volumen del sólido que se obtiene al girar alrededor del eje OY la región limitada por $y = 4 - x^2$ y los ejes, con $x \\ge 0$.",
    steps: [
      { tex: String.raw`4 - x^2 = 0 \Rightarrow x = 2`, say: "Buscamos dónde corta la parábola al eje: la región va de x = 0 a x = 2." },
      { tex: String.raw`V = 2\pi\int_a^b x\,f(x)\,dx`, say: "El giro es alrededor de OY: usamos tubos de radio x y altura f(x)." },
      { tex: String.raw`V = 2\pi\int_0^2 (4x - x^3)\,dx = 2\pi\left[2x^2 - \frac{x^4}{4}\right]_0^2`, say: "Sustituimos y multiplicamos x por f(x)." },
      { tex: String.raw`V = 2\pi\,(8 - 4) = 8\pi`, say: "Aplicamos Barrow." },
    ],
    answer: "8π u³",
    answerTex: String.raw`V = 8\pi`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

// ── Figuras (graficador de Cálculo) ──────────────────────────────────────

const cuadrado = (x: number) => x * x;

/** Rectángulos de la suma superior de x² en [0; 1] con 8 trozos. */
function RiemannFig() {
  return (
    <Grafica
      label="Suma superior de x² en [0; 1] con ocho trozos iguales"
      vista={{ xMin: -0.1, xMax: 1.15, yMin: -0.08, yMax: 1.2 }}
      xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      yMarcas={[{ v: 1, label: "1" }]}
    >
      {(e) => (
        <>
          <Rectangulos e={e} f={cuadrado} a={0} b={1} n={8} modo="derecha" color={CAL.g} />
          <Curva e={e} f={cuadrado} from={0} to={1.05} />
        </>
      )}
    </Grafica>
  );
}

/** Rectángulo de altura 4/3 sobre [0; 4], con la misma área que bajo √x. */
function PromedioFig() {
  const m = 4 / 3;
  return (
    <Grafica label="Área bajo la raíz de x entre 0 y 4 y el rectángulo de altura 4/3 con la misma área" vista={{ xMin: -0.3, xMax: 4.6, yMin: -0.2, yMax: 2.4 }} yMarcas={[{ v: m, label: "4/3" }, { v: 2, label: "2" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={Math.sqrt} a={0} b={4} />
          <rect x={q(e.X(0))} y={q(e.Y(m))} width={q(e.X(4) - e.X(0))} height={q(e.Y(0) - e.Y(m))} fill="none" stroke={CAL.ok} strokeWidth={2} />
          <Curva e={e} f={(x) => (x >= 0 ? Math.sqrt(x) : NaN)} />
          <Horizontal e={e} y={m} color={CAL.ok} />
          <Punto e={e} x={16 / 9} y={m} color={CAL.p} />
          <Rotulo e={e} x={16 / 9} y={m} dy={-10} color={CAL.p}>c</Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Región entre y = 2x e y = x² de 0 a 2. */
function AreaFig() {
  return (
    <Grafica label="Región entre la recta y = 2x y la parábola y = x², de 0 a 2" vista={{ xMin: -0.4, xMax: 2.6, yMin: -0.4, yMax: 5 }}>
      {(e) => (
        <>
          <AreaEntre e={e} f={(x) => 2 * x} g={cuadrado} a={0} b={2} color={CAL.g} opacity={0.3} />
          <Curva e={e} f={(x) => 2 * x} color={CAL.p} />
          <Curva e={e} f={cuadrado} />
          <Punto e={e} x={0} y={0} color={CAL.bad} r={4} />
          <Punto e={e} x={2} y={4} color={CAL.bad} r={4} />
        </>
      )}
    </Grafica>
  );
}

/** Sólido al girar √x alrededor de OX, con su perfil arriba y abajo. */
function VolumenFig() {
  const f = (x: number) => Math.sqrt(Math.max(0, x));
  return (
    <Grafica label="Sólido al girar la raíz de x entre 0 y 4 alrededor del eje OX" vista={{ xMin: -0.4, xMax: 4.8, yMin: -2.6, yMax: 2.6 }} sinCuadricula>
      {(e) => {
        const xs = Array.from({ length: 61 }, (_, i) => (i / 60) * 4);
        const top = xs.map((x) => `${q(e.X(x))},${q(e.Y(f(x)))}`);
        const bottom = [...xs].reverse().map((x) => `${q(e.X(x))},${q(e.Y(-f(x)))}`);
        const ry = q(e.Y(0) - e.Y(2));
        return (
          <>
            <polygon points={[...top, ...bottom].join(" ")} fill={CAL.f} fillOpacity={0.18} stroke={CAL.f} strokeWidth={2.2} />
            {[1, 2, 3].map((x) => (
              <ellipse key={x} cx={q(e.X(x))} cy={q(e.Y(0))} rx={q(ry * 0.28 * f(x) / 2)} ry={q(ry * f(x) / 2)} fill="none" stroke={CAL.g} strokeWidth={1.2} />
            ))}
            <ellipse cx={q(e.X(4))} cy={q(e.Y(0))} rx={q(ry * 0.28)} ry={ry} fill={CAL.f} fillOpacity={0.12} stroke={CAL.f} strokeWidth={2} />
          </>
        );
      }}
    </Grafica>
  );
}

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) =>
  k === 9 ? RiemannFig : k === 10 ? PromedioFig : k === 17 ? AreaFig : k === 18 ? VolumenFig : (FIGURES_EXAMEN[k - PROPIOS.length] ?? null),
);

export default function IntegralEjercicios() {
  return <ExerciseNotebook id="cal2-ejercicios" title="La integral" level="Cálculo; Tema 2" exercises={EXERCISES} figures={FIGURES} />;
}
