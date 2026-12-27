"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo, Segmento, Vertical } from "../../uni-calc/grafica";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./FuncionesExamen";

/**
 * University; Cálculo; Tema 1 Funciones de una variable: ejercicios resueltos en pizarra. Son del tipo de los de las
 * hojas de problemas y los parciales de la asignatura, con enunciado y datos propios, ordenados por tipo (`kind`).
 * Detrás van los problemas de los parciales y de la hoja tal cual (`FuncionesExamen.tsx`).
 * Cada paso escribe primero la expresión general y después con los datos.
 */

const NUMEROS = "Números, funciones e inversas";
const LIMITES = "Límites";
const CONTINUIDAD = "Continuidad y Bolzano";
const DERIVADAS = "Derivabilidad y teoremas del valor medio";
const TAYLOR = "Taylor";
const APLICACIONES = "Optimización y representación";

const PROPIOS: ExerciseSpec[] = [
  // ── Números, funciones e inversas ──────────────────────────────────────
  {
    title: "Suma de los primeros impares por inducción",
    level: "basico",
    lesson: 1,
    kind: NUMEROS,
    statement: "Demuestra por inducción que, para todo $n \\in \\mathbb{N}$, $$1 + 3 + 5 + \\cdots + (2n - 1) = n^2.$$",
    steps: [
      {
        part: "Caso base",
        tex: String.raw`n = 1:\quad 1 = 1^2`,
        say: "Comprobamos el caso n = 1: la suma tiene un solo sumando, el 1, y 1² = 1.",
      },
      {
        part: "Paso de inducción",
        tex: String.raw`1 + 3 + \cdots + (2n - 1) = n^2`,
        say: "Suponemos que la fórmula se cumple para n: es la hipótesis de inducción.",
      },
      {
        tex: String.raw`1 + 3 + \cdots + (2n - 1) + (2n + 1) = n^2 + 2n + 1`,
        say: "Sumamos el impar siguiente, 2(n + 1) − 1 = 2n + 1, a los dos lados de la hipótesis.",
      },
      {
        tex: String.raw`n^2 + 2n + 1 = (n + 1)^2`,
        say: "Reconocemos el cuadrado de n + 1: es la fórmula para n + 1, así que vale para todo n.",
      },
    ],
    answer: "Se cumple para todo n natural",
    answerTex: String.raw`1 + 3 + \cdots + (2n - 1) = n^2`,
  },
  {
    title: "Dominio de una raíz entre un polinomio",
    level: "basico",
    lesson: 2,
    kind: NUMEROS,
    statement: "Halla el dominio de $$f(x) = \\frac{\\sqrt{x + 2}}{x^2 - 1}.$$",
    steps: [
      {
        tex: String.raw`x + 2 \ge 0 \Rightarrow x \ge -2`,
        say: "Pedimos que el radicando de la raíz cuadrada no sea negativo.",
      },
      {
        tex: String.raw`x^2 - 1 = 0 \Rightarrow x = 1,\ x = -1`,
        say: "Buscamos los valores que anulan el denominador para quitarlos.",
      },
      {
        tex: String.raw`\operatorname{Dom} f = [-2;\,-1) \cup (-1;\,1) \cup (1;\,+\infty)`,
        say: "Juntamos las dos condiciones: desde −2 en adelante, sin −1 ni 1.",
      },
    ],
    answer: "[−2; −1) ∪ (−1; 1) ∪ (1; +∞)",
    answerTex: String.raw`[-2;\,-1) \cup (-1;\,1) \cup (1;\,+\infty)`,
  },
  {
    title: "Inversa de una función racional",
    level: "medio",
    lesson: 2,
    kind: NUMEROS,
    statement: "Halla la inversa de $$f(x) = \\frac{2x + 1}{x - 3}$$ y su dominio.",
    steps: [
      {
        tex: String.raw`y = \frac{2x + 1}{x - 3}`,
        say: "Escribimos la igualdad con y.",
      },
      {
        tex: String.raw`y\,(x - 3) = 2x + 1 \Rightarrow x\,(y - 2) = 3y + 1`,
        say: "Multiplicamos por x − 3 y agrupamos a un lado los términos con x.",
      },
      {
        tex: String.raw`x = \frac{3y + 1}{y - 2}`,
        say: "Despejamos x: para cada y distinto de 2 sale un único x, así que f es inyectiva.",
      },
      {
        tex: String.raw`f^{-1}(x) = \frac{3x + 1}{x - 2},\quad x \ne 2`,
        say: "Volvemos a llamar x a la variable; el dominio de la inversa es la imagen de f, todos los reales salvo 2.",
      },
    ],
    answer: "f⁻¹(x) = (3x + 1)/(x − 2), con x ≠ 2",
    answerTex: String.raw`f^{-1}(x) = \frac{3x + 1}{x - 2},\ x \ne 2`,
  },
  {
    title: "Inversa del logaritmo de x más raíz",
    level: "medio",
    lesson: 3,
    kind: NUMEROS,
    statement: "Halla la inversa de $$f(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right).$$",
    steps: [
      {
        tex: String.raw`e^{y} = x + \sqrt{x^2 + 1}`,
        say: "Escribimos y = f(x) y deshacemos el logaritmo tomando exponenciales.",
      },
      {
        tex: String.raw`e^{y} - x = \sqrt{x^2 + 1}`,
        say: "Dejamos sola la raíz en un miembro.",
      },
      {
        tex: String.raw`e^{2y} - 2x\,e^{y} + x^2 = x^2 + 1`,
        say: "Elevamos al cuadrado los dos miembros.",
      },
      {
        tex: String.raw`x = \frac{e^{2y} - 1}{2e^{y}} = \frac{e^{y} - e^{-y}}{2}`,
        say: "Se van los x², despejamos x y dividimos numerador y denominador entre e elevado a y.",
      },
      {
        tex: String.raw`f^{-1}(x) = \operatorname{senh} x`,
        say: "Reconocemos el seno hiperbólico y volvemos a llamar x a la variable; vale para todo x real.",
      },
    ],
    answer: "f⁻¹(x) = senh x",
    answerTex: String.raw`f^{-1}(x) = \frac{e^{x} - e^{-x}}{2} = \operatorname{senh} x`,
  },
  // ── Límites ────────────────────────────────────────────────────────────
  {
    title: "Límite de una recta con la definición",
    level: "medio",
    lesson: 4,
    kind: LIMITES,
    statement: "Demuestra con la definición de límite que $$\\lim_{x \\to 2} (3x - 1) = 5.$$",
    steps: [
      {
        tex: String.raw`|f(x) - 5| = |3x - 1 - 5| = |3x - 6|`,
        say: "Escribimos la distancia entre f(x) y el límite, que hay que hacer menor que ε.",
      },
      {
        tex: String.raw`|3x - 6| = 3\,|x - 2|`,
        say: "Sacamos factor común 3 para que aparezca la distancia de x a 2.",
      },
      {
        tex: String.raw`3\,|x - 2| < \varepsilon \iff |x - 2| < \frac{\varepsilon}{3}`,
        say: "Despejamos |x − 2| en la desigualdad.",
      },
      {
        tex: String.raw`\delta = \frac{\varepsilon}{3}`,
        say: "Tomamos ese δ, que existe para cada ε positivo.",
      },
      {
        tex: String.raw`0 < |x - 2| < \delta \Rightarrow |f(x) - 5| < 3\,\delta = \varepsilon`,
        say: "Comprobamos la definición de arriba abajo: el límite es 5.",
      },
    ],
    answer: "Vale δ = ε/3 para cada ε > 0",
    answerTex: String.raw`\delta = \frac{\varepsilon}{3}`,
  },
  {
    title: "Límite con dos infinitésimos equivalentes",
    level: "basico",
    lesson: 5,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{x \\to 0} \\frac{1 - \\cos 2x}{x \\operatorname{sen} 3x}.$$",
    steps: [
      {
        tex: String.raw`\frac{1 - \cos 0}{0 \cdot \operatorname{sen} 0} = \frac{0}{0}`,
        say: "Sustituimos x = 0 y sale una indeterminación.",
      },
      {
        tex: String.raw`1 - \cos 2x \sim \frac{(2x)^2}{2} = 2x^2`,
        say: "Cambiamos 1 − cos u por u²/2, con u = 2x, que tiende a 0.",
      },
      {
        tex: String.raw`\operatorname{sen} 3x \sim 3x`,
        say: "Cambiamos sen u por u, con u = 3x.",
      },
      {
        tex: String.raw`\lim_{x \to 0} \frac{2x^2}{x \cdot 3x} = \frac{2}{3}`,
        say: "Simplificamos x² arriba y abajo.",
      },
    ],
    answer: "2/3",
    answerTex: String.raw`\frac{2}{3}`,
  },
  {
    title: "Límite uno elevado a infinito con el coseno",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{x \\to 0} (\\cos x)^{1/x^2}.$$",
    steps: [
      {
        tex: String.raw`\cos x \to 1,\quad \frac{1}{x^2} \to +\infty`,
        say: "Vemos que la base tiende a 1 y el exponente a infinito: es una indeterminación uno elevado a infinito.",
      },
      {
        tex: String.raw`\lim f^{g} = e^{\lim g\,(f - 1)}`,
        say: "Usamos la fórmula de estos límites.",
      },
      {
        tex: String.raw`\lim_{x \to 0} \frac{\cos x - 1}{x^2}`,
        say: "Calculamos aparte el límite del exponente.",
      },
      {
        tex: String.raw`\cos x - 1 \sim -\frac{x^2}{2} \Rightarrow \lim_{x \to 0} \frac{-x^2/2}{x^2} = -\frac{1}{2}`,
        say: "Cambiamos cos x − 1 por su equivalente y simplificamos.",
      },
      {
        tex: String.raw`\lim_{x \to 0} (\cos x)^{1/x^2} = e^{-1/2} = \frac{1}{\sqrt{e}}`,
        say: "Ponemos el límite del exponente en la potencia de e.",
      },
    ],
    answer: "1/√e",
    answerTex: String.raw`e^{-1/2} = \frac{1}{\sqrt{e}}`,
  },
  {
    title: "Raíz menos x en el infinito",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 4x} - x\\right).$$",
    steps: [
      {
        tex: String.raw`\sqrt{x^2 + 4x} - x \to \infty - \infty`,
        say: "Sustituimos y vemos una resta de dos infinitos.",
      },
      {
        tex: String.raw`\frac{\left(\sqrt{x^2 + 4x} - x\right)\left(\sqrt{x^2 + 4x} + x\right)}{\sqrt{x^2 + 4x} + x}`,
        say: "Multiplicamos y dividimos por el conjugado.",
      },
      {
        tex: String.raw`\frac{x^2 + 4x - x^2}{\sqrt{x^2 + 4x} + x} = \frac{4x}{\sqrt{x^2 + 4x} + x}`,
        say: "Arriba queda una diferencia de cuadrados y se van los x².",
      },
      {
        tex: String.raw`\frac{4}{\sqrt{1 + 4/x} + 1} \to \frac{4}{1 + 1} = 2`,
        say: "Dividimos numerador y denominador entre x y pasamos al límite.",
      },
    ],
    answer: "2",
    answerTex: String.raw`2`,
  },
  // ── Continuidad y Bolzano ──────────────────────────────────────────────
  {
    title: "Valor en 0 para que sea continua",
    level: "medio",
    lesson: 6,
    kind: CONTINUIDAD,
    statement:
      "Sea $f(x) = \\dfrac{e^{2x} - 1}{\\operatorname{sen} x}$ si $x \\ne 0$ y $f(0) = k$, definida en $(-\\pi;\\ \\pi)$. Halla $k$ para que $f$ sea continua.",
    steps: [
      {
        tex: String.raw`x \ne 0:\ \operatorname{sen} x \ne 0`,
        say: "Fuera de 0 es un cociente de funciones continuas y el seno no se anula en (−π; π) salvo en 0.",
      },
      {
        tex: String.raw`\lim_{x \to 0} \frac{e^{2x} - 1}{\operatorname{sen} x} = \frac{0}{0}`,
        say: "Estudiamos el límite en 0: sale una indeterminación.",
      },
      {
        tex: String.raw`e^{2x} - 1 \sim 2x,\quad \operatorname{sen} x \sim x`,
        say: "Cambiamos los dos infinitésimos por sus equivalentes.",
      },
      {
        tex: String.raw`\lim_{x \to 0} \frac{2x}{x} = 2`,
        say: "Simplificamos x.",
      },
      {
        tex: String.raw`k = f(0) = 2`,
        say: "Igualamos el valor en 0 al límite para que sea continua.",
      },
    ],
    answer: "k = 2",
    answerTex: String.raw`k = 2`,
  },
  {
    title: "Una sola raíz con Bolzano y la derivada",
    level: "medio",
    lesson: 6,
    kind: CONTINUIDAD,
    statement: "Demuestra que la ecuación $x^3 + x - 1 = 0$ tiene una única raíz real y que está en $(0;\\ 1)$.",
    steps: [
      {
        tex: String.raw`f(x) = x^3 + x - 1`,
        say: "Llamamos f al primer miembro: es un polinomio, continuo en todo ℝ.",
      },
      {
        tex: String.raw`f(0) = -1 < 0,\quad f(1) = 1 > 0`,
        say: "Evaluamos en 0 y en 1: cambia de signo.",
      },
      {
        tex: String.raw`f(0)\,f(1) < 0 \Rightarrow f(c) = 0,\ c \in (0;\,1)`,
        say: "Aplicamos Bolzano: hay al menos una raíz entre 0 y 1.",
        fig: { from: 0 },
      },
      {
        tex: String.raw`f'(x) = 3x^2 + 1 > 0`,
        say: "Derivamos: la derivada es positiva para todo x.",
      },
      {
        tex: String.raw`f\ \text{estrictamente creciente} \Rightarrow \text{una sola raíz}`,
        say: "Concluimos que, al ser estrictamente creciente, f corta el eje como mucho una vez.",
      },
    ],
    answer: "Una única raíz, en (0; 1)",
  },
  // ── Derivabilidad y teoremas ───────────────────────────────────────────
  {
    title: "Derivable en 0 con un seno que oscila",
    level: "reto",
    lesson: 7,
    kind: DERIVADAS,
    statement:
      "Sea $f(x) = x^2 \\operatorname{sen}\\frac{1}{x}$ si $x \\ne 0$ y $f(0) = 0$. Estudia si $f$ es derivable en $0$ y si $f'$ es continua en $0$.",
    steps: [
      {
        tex: String.raw`0 \le \left|x^2 \operatorname{sen}\tfrac{1}{x}\right| \le x^2 \to 0`,
        say: "Comprobamos la continuidad: el seno está acotado por 1 y x² tiende a 0.",
      },
      {
        tex: String.raw`f'(0) = \lim_{h \to 0} \frac{h^2 \operatorname{sen}(1/h) - 0}{h}`,
        say: "Escribimos la derivada en 0 con la definición.",
      },
      {
        tex: String.raw`f'(0) = \lim_{h \to 0} h \operatorname{sen}\tfrac{1}{h} = 0`,
        say: "Simplificamos h: queda algo que tiende a 0 por algo acotado.",
      },
      {
        tex: String.raw`x \ne 0:\ f'(x) = 2x \operatorname{sen}\tfrac{1}{x} - \cos\tfrac{1}{x}`,
        say: "Derivamos fuera de 0 con la regla del producto y la de la cadena.",
      },
      {
        tex: String.raw`2x \operatorname{sen}\tfrac{1}{x} \to 0,\quad \cos\tfrac{1}{x}\ \text{oscila}`,
        say: "Estudiamos el límite de f′ en 0: el coseno oscila entre −1 y 1 y no tiene límite.",
      },
    ],
    answer: "Derivable en 0 con f′(0) = 0, pero f′ no es continua en 0",
    answerTex: String.raw`f'(0) = 0`,
  },
  {
    title: "Parámetros para el teorema del valor medio",
    level: "medio",
    lesson: 9,
    kind: DERIVADAS,
    statement:
      "Sea $f(x) = x^2$ si $x \\le 1$ y $f(x) = ax + b$ si $x > 1$. a) Halla $a$ y $b$ para que $f$ cumpla las hipótesis del teorema del valor medio en $[0;\\ 3]$. b) Halla el punto $c$ que da el teorema.",
    steps: [
      {
        part: "a) Hipótesis",
        tex: String.raw`\lim_{x \to 1^+} (ax + b) = a + b = 1 = f(1)`,
        say: "Pedimos continuidad en 1: la recta tiene que llegar a la altura de la parábola.",
      },
      {
        tex: String.raw`f'(1^-) = 2 \cdot 1 = 2,\quad f'(1^+) = a`,
        say: "Calculamos las derivadas laterales en 1 con cada fórmula.",
      },
      {
        tex: String.raw`a = 2,\quad b = 1 - a = -1`,
        say: "Igualamos las derivadas laterales y sustituimos en a + b = 1.",
      },
      {
        part: "b) El punto c",
        tex: String.raw`\frac{f(3) - f(0)}{3 - 0} = \frac{5 - 0}{3} = \frac{5}{3}`,
        say: "Calculamos la pendiente de la secante; f(3) = 2 · 3 − 1 = 5.",
      },
      {
        tex: String.raw`2c = \frac{5}{3} \Rightarrow c = \frac{5}{6}`,
        say: "Igualamos la derivada a esa pendiente: en (1; 3) vale 2, que no sirve, así que c está en el tramo de la parábola.",
        fig: { from: 0 },
      },
    ],
    answer: "a = 2, b = −1 y c = 5/6",
    answerTex: String.raw`a = 2,\ b = -1,\ c = \frac{5}{6}`,
  },
  {
    title: "L'Hôpital dos veces",
    level: "basico",
    lesson: 9,
    kind: DERIVADAS,
    statement: "Calcula $$\\lim_{x \\to 0} \\frac{e^{x} - 1 - x}{x^2}.$$",
    steps: [
      {
        tex: String.raw`\frac{e^{0} - 1 - 0}{0^2} = \frac{0}{0}`,
        say: "Sustituimos x = 0 y sale una indeterminación.",
      },
      {
        tex: String.raw`\lim_{x \to 0} \frac{e^{x} - 1}{2x}`,
        say: "Derivamos numerador y denominador por separado, como pide L'Hôpital.",
      },
      {
        tex: String.raw`\frac{e^{0} - 1}{0} = \frac{0}{0} \Rightarrow \lim_{x \to 0} \frac{e^{x}}{2} = \frac{1}{2}`,
        say: "Vuelve a salir 0/0: aplicamos L'Hôpital otra vez y ya sustituimos.",
      },
    ],
    answer: "1/2",
    answerTex: String.raw`\frac{1}{2}`,
  },
  // ── Taylor ─────────────────────────────────────────────────────────────
  {
    title: "Límite con desarrollos de Taylor",
    level: "medio",
    lesson: 10,
    kind: TAYLOR,
    statement: "Calcula $$\\lim_{x \\to 0} \\frac{\\operatorname{sen} x - x \\cos x}{x^3}.$$",
    steps: [
      {
        tex: String.raw`\operatorname{sen} x = x - \frac{x^3}{6} + \cdots`,
        say: "Desarrollamos el seno hasta grado 3, porque abajo hay x³.",
      },
      {
        tex: String.raw`x \cos x = x\left(1 - \frac{x^2}{2} + \cdots\right) = x - \frac{x^3}{2} + \cdots`,
        say: "Desarrollamos el coseno y multiplicamos por x.",
      },
      {
        tex: String.raw`\operatorname{sen} x - x\cos x = -\frac{x^3}{6} + \frac{x^3}{2} + \cdots = \frac{x^3}{3} + \cdots`,
        say: "Restamos: los términos en x se cancelan y queda el de grado 3.",
      },
      {
        tex: String.raw`\lim_{x \to 0} \frac{x^3/3}{x^3} = \frac{1}{3}`,
        say: "Dividimos entre x³; los términos de grado mayor tienden a 0.",
      },
    ],
    answer: "1/3",
    answerTex: String.raw`\frac{1}{3}`,
  },
  {
    title: "Aproximar ln 1,2 y acotar el error",
    level: "reto",
    lesson: 10,
    kind: TAYLOR,
    statement:
      "Aproxima $\\ln 1{,}2$ con el polinomio de Taylor de grado 2 de $f(x) = \\ln(1 + x)$ en $x_0 = 0$ y acota el error con el resto de Lagrange.",
    steps: [
      {
        tex: String.raw`f'(x) = \frac{1}{1 + x},\quad f''(x) = -\frac{1}{(1 + x)^2}`,
        say: "Derivamos dos veces.",
      },
      {
        tex: String.raw`P_2(x) = f(0) + f'(0)\,x + \frac{f''(0)}{2}\,x^2 = x - \frac{x^2}{2}`,
        say: "Evaluamos en 0 (f(0) = 0, f′(0) = 1, f″(0) = −1) y montamos el polinomio.",
      },
      {
        tex: String.raw`\ln 1{,}2 \approx P_2(0{,}2) = 0{,}2 - 0{,}02 = 0{,}18`,
        say: "Sustituimos x = 0,2.",
      },
      {
        tex: String.raw`f'''(x) = \frac{2}{(1 + x)^3}`,
        say: "Derivamos una vez más para escribir el resto.",
      },
      {
        tex: String.raw`|R_2(0{,}2)| = \frac{2}{3!\,(1 + c)^3}\,0{,}2^3 \le \frac{2}{6} \cdot 0{,}008 \approx 0{,}0027`,
        say: "Acotamos con c entre 0 y 0,2: como (1 + c)³ > 1, el cociente es menor que 2/6.",
      },
    ],
    answer: "ln 1,2 ≈ 0,18 con error menor que 0,0027",
    answerTex: String.raw`\ln 1{,}2 \approx 0{,}18;\ |R_2| < 0{,}0027`,
  },
  // ── Optimización y representación ──────────────────────────────────────
  {
    title: "Tamaño de grupo que da más ingresos",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    statement:
      "Una agencia cobra 50 € por persona a los grupos de 30 personas. Por cada persona más, el precio de todas baja 1 €. ¿Qué número de personas da el mayor ingreso y cuánto es?",
    steps: [
      {
        tex: String.raw`p(x) = 50 - (x - 30) = 80 - x,\quad x \ge 30`,
        say: "Escribimos el precio por persona cuando van x personas.",
      },
      {
        tex: String.raw`I(x) = x\,(80 - x) = 80x - x^2`,
        say: "Multiplicamos el precio por el número de personas.",
      },
      {
        tex: String.raw`I'(x) = 80 - 2x = 0 \Rightarrow x = 40`,
        say: "Derivamos e igualamos a cero.",
        fig: { from: 0 },
      },
      {
        tex: String.raw`I''(x) = -2 < 0`,
        say: "Comprobamos con la segunda derivada que es un máximo.",
      },
      {
        tex: String.raw`I(40) = 40 \cdot 40 = 1\,600`,
        say: "Calculamos el ingreso: 40 personas a 40 € cada una.",
      },
    ],
    answer: "40 personas; 1 600 €",
    answerTex: String.raw`x = 40;\ I = 1\,600`,
  },
  {
    title: "Asíntotas y extremos de una racional",
    level: "reto",
    lesson: 12,
    kind: APLICACIONES,
    statement: "Estudia el dominio, las asíntotas y los extremos relativos de $$f(x) = \\frac{x^2 + 1}{x - 1}.$$",
    steps: [
      {
        tex: String.raw`\operatorname{Dom} f = \mathbb{R} \setminus \{1\}`,
        say: "Quitamos el valor que anula el denominador.",
      },
      {
        tex: String.raw`\lim_{x \to 1^{-}} f(x) = -\infty,\quad \lim_{x \to 1^{+}} f(x) = +\infty`,
        say: "Calculamos los laterales en 1: el numerador vale 2 y el denominador tiende a 0. Hay asíntota vertical x = 1.",
      },
      {
        tex: String.raw`m = \lim_{x \to \pm\infty} \frac{x^2 + 1}{x^2 - x} = 1,\quad n = \lim_{x \to \pm\infty} \frac{x + 1}{x - 1} = 1`,
        say: "Calculamos m y n; f(x) − x = (x + 1)/(x − 1). Hay asíntota oblicua y = x + 1 a los dos lados.",
      },
      {
        tex: String.raw`f'(x) = \frac{x^2 - 2x - 1}{(x - 1)^2} = 0 \Rightarrow x = 1 \pm \sqrt{2}`,
        say: "Derivamos con la regla del cociente e igualamos a cero.",
      },
      {
        tex: String.raw`f(1 - \sqrt{2}) = 2 - 2\sqrt{2},\quad f(1 + \sqrt{2}) = 2 + 2\sqrt{2}`,
        say: "Miramos el signo de f′ (+, −, −, +): máximo en 1 − √2 y mínimo en 1 + √2.",
        fig: { from: 0 },
      },
    ],
    answer: "AV x = 1; AO y = x + 1; máximo en 1 − √2 y mínimo en 1 + √2",
    answerTex: String.raw`x = 1;\ y = x + 1;\ x = 1 \pm \sqrt{2}`,
  },
];

/** Ejercicios propios y, detrás, los de exámenes y la hoja de problemas. */
export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

// ── Figuras (graficador de Cálculo): cada capa aparece con el paso que la explica ──

const cubica = (x: number) => x ** 3 + x - 1;
const RAIZ_CUBICA = 0.6823;

/** x³ + x − 1: cambio de signo en [0; 1] y la raíz que asegura Bolzano. */
function BolzanoFig({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Gráfica de x³ + x − 1 entre −0,5 y 1,5: vale −1 en 0, 1 en 1 y corta el eje una vez"
      vista={{ xMin: -0.5, xMax: 1.5, yMin: -2, yMax: 2.5 }}
      xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      yMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }, { v: 2, label: "2" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={cubica} />
          <Punto e={e} x={0} y={-1} color={CAL.bad} />
          <Punto e={e} x={1} y={1} color={CAL.ok} />
          {beat >= 2 && (
            <>
              <Punto e={e} x={RAIZ_CUBICA} y={0} color={CAL.p} />
              <Rotulo e={e} x={RAIZ_CUBICA} y={0} dy={-12} dx={-10} color={CAL.p}>c</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const trozos = (x: number) => (x <= 1 ? x * x : 2 * x - 1);

/** Parábola que empalma con la recta en x = 1, secante entre 0 y 3 y tangente paralela en c = 5/6. */
function LagrangeFig({ beat }: { beat: number }) {
  const c = 5 / 6;
  return (
    <Grafica
      label="Parábola x² hasta 1 y recta 2x − 1 después; secante de (0; 0) a (3; 5) y tangente paralela en x = 5/6"
      vista={{ xMin: -0.5, xMax: 3.5, yMin: -1, yMax: 6.5 }}
      xMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }, { v: 3, label: "3" }]}
      yMarcas={[{ v: 1, label: "1" }, { v: 3, label: "3" }, { v: 5, label: "5" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={trozos} from={0} to={3} />
          <Punto e={e} x={1} y={1} color={CAL.f} r={3.5} />
          {beat >= 3 && <Segmento e={e} a={[0, 0]} b={[3, 5]} color={CAL.g} dashed />}
          {beat >= 4 && (
            <>
              <Recta e={e} x0={c} y0={c * c} m={5 / 3} color={CAL.ok} />
              <Punto e={e} x={c} y={c * c} color={CAL.p} />
              <Rotulo e={e} x={c} y={c * c} dx={14} dy={16} color={CAL.p}>c</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Ingreso x(80 − x) desde 30 personas: parábola con el máximo en 40. */
function IngresoFig({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Ingreso según el número de personas, de 30 a 80: parábola con el máximo de 1 600 € en 40 personas"
      vista={{ xMin: 25, xMax: 85, yMin: 0, yMax: 1900 }}
      xLabel="personas"
      yLabel="€"
      xMarcas={[{ v: 30, label: "30" }, { v: 40, label: "40" }, { v: 60, label: "60" }, { v: 80, label: "80" }]}
      yMarcas={[{ v: 500, label: "500" }, { v: 1000, label: "1 000" }, { v: 1600, label: "1 600" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => x * (80 - x)} from={30} to={80} />
          {beat >= 2 && (
            <>
              <Vertical e={e} x={40} color={CAL.p} />
              <Punto e={e} x={40} y={1600} color={CAL.p} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const racional = (x: number) => (x * x + 1) / (x - 1);

/** (x² + 1)/(x − 1): asíntota vertical x = 1, oblicua y = x + 1, máximo y mínimo relativos. */
function RacionalFig({ beat }: { beat: number }) {
  const a = 1 - Math.SQRT2;
  const b = 1 + Math.SQRT2;
  return (
    <Grafica
      label="Gráfica de (x² + 1)/(x − 1) con su asíntota vertical x = 1, la oblicua y = x + 1, un máximo y un mínimo relativos"
      vista={{ xMin: -4, xMax: 6, yMin: -8, yMax: 12 }}
      xMarcas={[{ v: -2, label: "−2" }, { v: 2, label: "2" }, { v: 4, label: "4" }]}
      yMarcas={[{ v: -4, label: "−4" }, { v: 4, label: "4" }, { v: 8, label: "8" }]}
    >
      {(e) => (
        <>
          {beat >= 1 && <Vertical e={e} x={1} />}
          {beat >= 2 && <Recta e={e} x0={0} y0={1} m={1} color={CAL.bad} dashed width={1.6} />}
          <Curva e={e} f={racional} />
          {beat >= 4 && (
            <>
              <Punto e={e} x={a} y={racional(a)} color={CAL.p} />
              <Punto e={e} x={b} y={racional(b)} color={CAL.p} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Figura de cada ejercicio, en el orden de `EXERCISES`. */
const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) =>
  k === 9
    ? BolzanoFig
    : k === 11
      ? LagrangeFig
      : k === 15
        ? IngresoFig
        : k === 16
          ? RacionalFig
          : (FIGURES_EXAMEN[k - PROPIOS.length] ?? null),
);

export default function FuncionesEjercicios() {
  return <ExerciseNotebook id="cal1-ejercicios" title="Funciones de una variable" level="Cálculo; Tema 1" exercises={EXERCISES} figures={FIGURES} />;
}
