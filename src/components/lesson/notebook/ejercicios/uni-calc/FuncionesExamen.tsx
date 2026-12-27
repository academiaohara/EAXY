"use client";

import type { ExerciseFigure, ExerciseSpec, ExerciseStep } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Curva, Grafica, Horizontal, Punto, Recta, Vertical } from "../../uni-calc/grafica";

/**
 * University; Cálculo; Tema 1: problemas de exámenes parciales y de la hoja de problemas de la asignatura, con su
 * enunciado. Van detrás de los ejercicios propios de `FuncionesEjercicios.tsx`, con los mismos tipos (`kind`). En
 * `source` solo se dice si es de examen o de la hoja, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

const NUMEROS = "Números, funciones e inversas";
const LIMITES = "Límites";
const CONTINUIDAD = "Continuidad y Bolzano";
const DERIVADAS = "Derivabilidad y teoremas del valor medio";
const TAYLOR = "Taylor";
const APLICACIONES = "Optimización y representación";

const EXAMEN = "Examen parcial";
const hoja = (n: number) => `Hoja de problemas; ${n}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que dibuja la figura del ejercicio, animada desde el principio. */
const conFigura = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  // ── Números, funciones e inversas ──────────────────────────────────────
  {
    title: "Puntos interiores, frontera y de acumulación de {1/n}",
    level: "basico",
    lesson: 1,
    kind: NUMEROS,
    source: hoja(3),
    statement: r`Sea el conjunto $$B = \left\{1,\ \frac{1}{2},\ \frac{1}{3},\ \dots,\ \frac{1}{n},\ \dots\right\}.$$ Halla sus puntos interiores, frontera, de acumulación y adherentes.`,
    steps: [
      s(r`\frac{1}{n} - \frac{1}{n + 1} = \frac{1}{n(n + 1)} > 0`, "Vemos que los puntos de B están separados entre sí y se amontonan cerca de 0."),
      s(r`\operatorname{Int} B\ \text{no tiene puntos}`, "Ningún punto es interior: cualquier entorno de 1/n contiene números que no son de B."),
      s(r`B' = \{0\}`, "Solo 0 es de acumulación: en cualquier entorno suyo hay infinitos 1/n. Cada 1/n está aislado."),
      s(r`\operatorname{Fr} B = \bar{B} = B \cup \{0\}`, "Frontera y adherentes coinciden: los puntos de B más el 0."),
    ],
    answer: "Interior: ninguno; acumulación: 0; frontera y adherentes: B ∪ {0}",
    answerTex: r`B' = \{0\};\ \bar{B} = B \cup \{0\}`,
  },
  {
    title: "Suma de cuadrados por inducción",
    level: "basico",
    lesson: 1,
    kind: NUMEROS,
    source: hoja(2),
    statement: r`Demuestra por inducción que $$1^2 + 2^2 + 3^2 + \cdots + n^2 = \frac{n(n + 1)(2n + 1)}{6}\quad \forall\, n \in \mathbb{N}.$$`,
    steps: [
      s(r`n = 1:\ 1^2 = \frac{1 \cdot 2 \cdot 3}{6} = 1`, "Comprobamos el primer caso."),
      s(r`1^2 + \cdots + n^2 = \frac{n(n + 1)(2n + 1)}{6}`, "Suponemos que la fórmula vale para n: es la hipótesis de inducción."),
      s(r`\frac{n(n + 1)(2n + 1)}{6} + (n + 1)^2 = \frac{(n + 1)\left[n(2n + 1) + 6(n + 1)\right]}{6}`, "Sumamos el término siguiente y sacamos factor común n + 1."),
      s(r`n(2n + 1) + 6(n + 1) = 2n^2 + 7n + 6 = (n + 2)(2n + 3)`, "Factorizamos el corchete: sale la fórmula con n + 1 en lugar de n."),
    ],
    answer: "La fórmula vale para todo n natural",
    answerTex: r`1^2 + \cdots + (n + 1)^2 = \frac{(n + 1)(n + 2)(2n + 3)}{6}`,
  },
  {
    title: "Dominio e imagen de dos funciones",
    level: "medio",
    lesson: 2,
    kind: NUMEROS,
    source: hoja(4),
    statement: r`Halla el dominio y la imagen de $$\text{a)}\ f(x) = \frac{1}{\sqrt{|x| - x}};\qquad \text{b)}\ g(x) = \frac{x}{1 + x^2}.$$`,
    steps: [
      s(r`x \ge 0:\ |x| - x = 0;\quad x < 0:\ |x| - x = -2x`, "Quitamos el valor absoluto: para x positivo o 0 el radicando vale 0.", "a) Función con raíz"),
      s(r`\operatorname{Dom} f = (-\infty;\ 0),\quad f(x) = \frac{1}{\sqrt{-2x}}`, "Hace falta radicando positivo: solo valen los x negativos."),
      s(r`\operatorname{Im} f = (0;\ +\infty)`, "Cuando x va de menos infinito a 0, la raíz baja de infinito a 0 y su inversa sube de 0 a infinito."),
      s(r`g(x) = y \Rightarrow y\,x^2 - x + y = 0,\quad \Delta = 1 - 4y^2 \ge 0`, "g existe en toda la recta. Para la imagen buscamos los y que dan una ecuación con solución.", "b) Función racional"),
      s(r`\operatorname{Dom} g = \mathbb{R},\quad \operatorname{Im} g = \left[-\tfrac{1}{2};\ \tfrac{1}{2}\right]`, "El discriminante pide |y| ≤ 1/2; los extremos se alcanzan en x = −1 y x = 1."),
    ],
    answer: "Dom f = (−∞; 0), Im f = (0; +∞); Dom g = ℝ, Im g = [−1/2; 1/2]",
    answerTex: r`\operatorname{Im} f = (0;\,+\infty);\ \operatorname{Im} g = \left[-\tfrac{1}{2};\,\tfrac{1}{2}\right]`,
  },
  // ── Límites ────────────────────────────────────────────────────────────
  {
    title: "Límites laterales de una raíz entre x",
    level: "basico",
    lesson: 5,
    kind: LIMITES,
    source: hoja(7),
    statement: r`Halla los límites laterales cuando $x \to 0$ de $$f(x) = \frac{\sqrt{1 - \cos 2x}}{x}.$$`,
    steps: [
      s(r`1 - \cos 2x = 2\operatorname{sen}^2 x`, "Usamos la fórmula del ángulo doble."),
      s(r`\sqrt{2\operatorname{sen}^2 x} = \sqrt{2}\,|\operatorname{sen} x|`, "La raíz de un cuadrado es el valor absoluto."),
      s(r`\lim_{x \to 0^+} \frac{\sqrt{2}\operatorname{sen} x}{x} = \sqrt{2},\quad \lim_{x \to 0^-} \frac{-\sqrt{2}\operatorname{sen} x}{x} = -\sqrt{2}`, "A la derecha el seno es positivo y a la izquierda negativo."),
    ],
    answer: "√2 por la derecha y −√2 por la izquierda: no hay límite",
    answerTex: r`\sqrt{2}\ \text{y}\ -\sqrt{2}`,
  },
  {
    title: "Logaritmo del coseno entre una raíz cuarta",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    source: hoja(8),
    statement: r`Calcula $$\lim_{x \to 0} \frac{\ln \cos x}{\sqrt[4]{1 + x^2} - 1}.$$`,
    steps: [
      s(r`\frac{\ln 1}{1 - 1} = \frac{0}{0}`, "Sustituimos x = 0 y sale una indeterminación."),
      s(r`\ln \cos x = \ln\left(1 + (\cos x - 1)\right) \sim \cos x - 1 \sim -\frac{x^2}{2}`, "Escribimos el coseno como 1 más algo que tiende a 0 y encadenamos dos equivalencias."),
      s(r`(1 + u)^k - 1 \sim k\,u \Rightarrow \sqrt[4]{1 + x^2} - 1 \sim \frac{x^2}{4}`, "Abajo usamos la equivalencia de la potencia con k = 1/4 y u = x²."),
      s(r`\lim_{x \to 0} \frac{-x^2/2}{x^2/4} = -2`, "Simplificamos x²."),
    ],
    answer: "−2",
    answerTex: r`-2`,
  },
  {
    title: "Cuatro infinitésimos con raíces",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    source: hoja(8),
    statement: r`Calcula $$\lim_{x \to 0^+} \frac{\operatorname{sen} \sqrt[3]{x}\ \ln(1 + 3x)}{(\operatorname{arctg} \sqrt{x})^2\,\left(e^{5\sqrt[3]{x}} - 1\right)}.$$`,
    steps: [
      s(r`\operatorname{sen}\sqrt[3]{x} \sim \sqrt[3]{x},\quad \ln(1 + 3x) \sim 3x`, "Cambiamos los dos factores de arriba por sus equivalentes."),
      s(r`(\operatorname{arctg}\sqrt{x})^2 \sim (\sqrt{x})^2 = x,\quad e^{5\sqrt[3]{x}} - 1 \sim 5\sqrt[3]{x}`, "Y los de abajo: el arcotangente de u equivale a u."),
      s(r`\lim_{x \to 0^+} \frac{\sqrt[3]{x} \cdot 3x}{x \cdot 5\sqrt[3]{x}} = \frac{3}{5}`, "Simplificamos la raíz cúbica y la x."),
    ],
    answer: "3/5",
    answerTex: r`\frac{3}{5}`,
  },
  {
    title: "Resta de dos raíces en el infinito",
    level: "basico",
    lesson: 5,
    kind: LIMITES,
    source: hoja(8),
    statement: r`Calcula $$\lim_{x \to +\infty} \left(\sqrt{x^2 + x + 1} - \sqrt{x^2 - 2x - 1}\right).$$`,
    steps: [
      s(r`\sqrt{x^2 + x + 1} - \sqrt{x^2 - 2x - 1} \to \infty - \infty`, "Es una resta de dos infinitos."),
      s(r`\frac{(x^2 + x + 1) - (x^2 - 2x - 1)}{\sqrt{x^2 + x + 1} + \sqrt{x^2 - 2x - 1}} = \frac{3x + 2}{\sqrt{x^2 + x + 1} + \sqrt{x^2 - 2x - 1}}`, "Multiplicamos y dividimos por el conjugado."),
      s(r`\frac{3 + \frac{2}{x}}{\sqrt{1 + \frac{1}{x} + \frac{1}{x^2}} + \sqrt{1 - \frac{2}{x} - \frac{1}{x^2}}} \to \frac{3}{1 + 1}`, "Dividimos arriba y abajo entre x y pasamos al límite."),
    ],
    answer: "3/2",
    answerTex: r`\frac{3}{2}`,
  },
  {
    title: "Constantes de la asíntota de una raíz",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    source: hoja(9),
    statement: r`Halla las constantes $a$ y $b$ para que $$\lim_{x \to +\infty} \left(\sqrt{x^2 - x - 1} - ax - b\right) = 0.$$`,
    steps: [
      s(r`\lim_{x \to +\infty} \frac{\sqrt{x^2 - x - 1}}{x} = 1 \Rightarrow a = 1`, "Si la diferencia tiende a 0, la raíz y ax + b crecen igual: dividimos entre x."),
      s(r`b = \lim_{x \to +\infty} \left(\sqrt{x^2 - x - 1} - x\right)`, "Con a = 1, b es el límite de lo que queda."),
      s(r`\frac{-x - 1}{\sqrt{x^2 - x - 1} + x} \to -\frac{1}{2}`, "Multiplicamos por el conjugado y dividimos entre x."),
    ],
    answer: "a = 1, b = −1/2: la recta y = x − 1/2 es asíntota",
    answerTex: r`a = 1,\ b = -\tfrac{1}{2}`,
  },
  {
    title: "Seno acotado en el infinito y senos hiperbólicos",
    level: "medio",
    lesson: 10,
    kind: LIMITES,
    source: EXAMEN,
    statement: r`Calcula $$\text{a)}\ \lim_{x \to +\infty} \frac{x - \operatorname{sen} x}{x + \operatorname{sen} x};\qquad \text{b)}\ \lim_{x \to 0} \frac{\cos x - \cosh x}{\operatorname{sen} x - \operatorname{senh} x}.$$`,
    steps: [
      s(r`\frac{1 - \frac{\operatorname{sen} x}{x}}{1 + \frac{\operatorname{sen} x}{x}} \to \frac{1 - 0}{1 + 0} = 1`, "Dividimos entre x: el seno está acotado y entre x tiende a 0.", "a) En el infinito"),
      s(r`\cos x - \cosh x = \left(1 - \tfrac{x^2}{2}\right) - \left(1 + \tfrac{x^2}{2}\right) + \cdots = -x^2 + \cdots`, "Desarrollamos por Taylor: los 1 se van.", "b) En el origen"),
      s(r`\operatorname{sen} x - \operatorname{senh} x = \left(x - \tfrac{x^3}{6}\right) - \left(x + \tfrac{x^3}{6}\right) + \cdots = -\frac{x^3}{3} + \cdots`, "Abajo se van las x y queda el término de x³."),
      s(r`\frac{-x^2}{-x^3/3} = \frac{3}{x}:\ \lim_{x \to 0^+} = +\infty,\ \lim_{x \to 0^-} = -\infty`, "El cociente se comporta como 3/x: los laterales son distintos."),
    ],
    answer: "a) 1; b) no existe",
    answerTex: r`\text{a)}\ 1;\ \text{b)}\ \text{no existe}`,
  },
  {
    title: "Un seno que oscila y un límite con x³",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    source: EXAMEN,
    statement: r`Calcula $$\text{a)}\ \lim_{x \to 0} \frac{x^2 \operatorname{sen}\frac{1}{x}}{\operatorname{sen} x};\qquad \text{b)}\ \lim_{x \to 0} \frac{\operatorname{sen} x \cos x - \operatorname{sen} x}{x^3 \cos x}.$$`,
    steps: [
      s(r`\operatorname{sen} x \sim x \Rightarrow \frac{x^2 \operatorname{sen}\frac{1}{x}}{x} = x \operatorname{sen}\frac{1}{x}`, "El seno de 1/x no tiende a nada y no lo cambiamos; el de abajo sí.", "a) Seno que oscila"),
      s(r`\left|x \operatorname{sen}\tfrac{1}{x}\right| \le |x| \to 0`, "x tiende a 0 y el seno está acotado: el producto tiende a 0."),
      s(r`\frac{\operatorname{sen} x\,(\cos x - 1)}{x^3 \cos x}`, "Sacamos el seno factor común.", "b) Límite con x³"),
      s(r`\lim_{x \to 0} \frac{x \cdot (-x^2/2)}{x^3 \cdot 1} = -\frac{1}{2}`, "Cambiamos sen x por x y cos x − 1 por −x²/2; el coseno de abajo tiende a 1."),
    ],
    answer: "a) 0; b) −1/2",
    answerTex: r`\text{a)}\ 0;\ \text{b)}\ -\tfrac{1}{2}`,
  },
  {
    title: "Límite con desarrollos hasta x⁴",
    level: "reto",
    lesson: 10,
    kind: LIMITES,
    source: hoja(18),
    statement: r`Calcula con desarrollos de Taylor $$\lim_{x \to 0} \frac{1 - \sqrt{1 + x^2}\cos x}{\operatorname{tg}^4 x}.$$`,
    steps: [
      s(r`\operatorname{tg}^4 x \sim x^4`, "Abajo queda x elevado a 4: desarrollamos arriba hasta x⁴."),
      s(r`\sqrt{1 + x^2} = 1 + \frac{x^2}{2} - \frac{x^4}{8} + \cdots,\quad \cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} + \cdots`, "Escribimos los dos desarrollos."),
      s(r`\sqrt{1 + x^2}\cos x = 1 + \left(-\tfrac{1}{8} - \tfrac{1}{4} + \tfrac{1}{24}\right)x^4 + \cdots = 1 - \frac{x^4}{3} + \cdots`, "Multiplicamos: los términos en x² se anulan."),
      s(r`\lim_{x \to 0} \frac{x^4/3}{x^4} = \frac{1}{3}`, "Restamos de 1 y dividimos entre x⁴."),
    ],
    answer: "1/3",
    answerTex: r`\frac{1}{3}`,
  },
  {
    title: "Parámetro de una asíntota uno elevado a infinito",
    level: "medio",
    lesson: 5,
    kind: LIMITES,
    source: EXAMEN,
    statement: r`Se considera $$f(x) = \left(\frac{x + 4}{x + 2}\right)^{ax},\quad a \in \mathbb{R}.$$ Calcula $a$ sabiendo que la recta $y = e^6$ es una asíntota horizontal por la derecha de $f$.`,
    steps: [
      s(r`\frac{x + 4}{x + 2} \to 1,\quad ax \to \infty`, "Con a distinto de 0 es una indeterminación 1 elevado a infinito."),
      s(r`\lim f^{g} = e^{\lim g\,(f - 1)},\quad \frac{x + 4}{x + 2} - 1 = \frac{2}{x + 2}`, "Usamos la fórmula de estos límites y restamos 1 a la base."),
      s(r`\lim_{x \to +\infty} ax \cdot \frac{2}{x + 2} = 2a \Rightarrow \lim_{x \to +\infty} f(x) = e^{2a}`, "Calculamos el límite del exponente."),
      s(r`e^{2a} = e^6 \Rightarrow a = 3`, "Igualamos a la asíntota."),
    ],
    answer: "a = 3",
    answerTex: r`a = 3`,
  },
  // ── Continuidad y Bolzano ──────────────────────────────────────────────
  {
    title: "Parámetros a y k con tangente y logaritmo",
    level: "medio",
    lesson: 6,
    kind: CONTINUIDAD,
    source: EXAMEN,
    statement: r`Se considera $$f(x) = \begin{cases} \dfrac{x \operatorname{tg} x}{\cos ax - 1} & \text{si } x < 0, \\[4pt] k & \text{si } x = 0, \\[4pt] \dfrac{\ln(1 + x) - x}{x \operatorname{sen} x} & \text{si } x > 0. \end{cases}$$ Determina los posibles valores de $a$ y $k$ para que $f$ sea continua en 0.`,
    steps: [
      s(r`\ln(1 + x) - x = -\frac{x^2}{2} + \cdots,\quad x \operatorname{sen} x \sim x^2`, "Desarrollamos el logaritmo hasta x²: el término en x se va.", "Por la derecha"),
      s(r`\lim_{x \to 0^+} f(x) = \frac{-x^2/2}{x^2} = -\frac{1}{2}`, "Simplificamos x²."),
      s(r`x \operatorname{tg} x \sim x^2,\quad \cos ax - 1 \sim -\frac{a^2x^2}{2}`, "Cambiamos los infinitésimos; hace falta a distinto de 0.", "Por la izquierda"),
      s(r`\lim_{x \to 0^-} f(x) = \frac{x^2}{-a^2x^2/2} = -\frac{2}{a^2}`, "Simplificamos x²."),
      s(r`-\frac{2}{a^2} = -\frac{1}{2} = k \Rightarrow a = \pm 2,\ k = -\frac{1}{2}`, "Igualamos los dos laterales y el valor en 0."),
    ],
    answer: "a = 2 o a = −2, y k = −1/2",
    answerTex: r`a = \pm 2,\ k = -\tfrac{1}{2}`,
  },
  {
    title: "Parámetros a y k con raíz y exponencial",
    level: "reto",
    lesson: 6,
    kind: CONTINUIDAD,
    source: EXAMEN,
    statement: r`Se considera $$f(x) = \begin{cases} \dfrac{\sqrt{1 + x^2} - 1}{1 - \cos x} & \text{si } x < 0, \\[4pt] k & \text{si } x = 0, \\[4pt] \dfrac{x^2}{e^{ax} - \operatorname{sen} ax - 1} & \text{si } x > 0. \end{cases}$$ Determina los posibles valores de $a$ y $k$ para que $f$ sea continua en 0.`,
    steps: [
      s(r`\sqrt{1 + x^2} - 1 \sim \frac{x^2}{2},\quad 1 - \cos x \sim \frac{x^2}{2}`, "Cambiamos arriba y abajo por sus equivalentes.", "Por la izquierda"),
      s(r`\lim_{x \to 0^-} f(x) = \frac{x^2/2}{x^2/2} = 1`, "Simplificamos."),
      s(r`e^{ax} = 1 + ax + \frac{a^2x^2}{2} + \cdots,\quad \operatorname{sen} ax = ax - \cdots`, "Desarrollamos hasta x²: el seno no tiene término en x².", "Por la derecha"),
      s(r`e^{ax} - \operatorname{sen} ax - 1 = \frac{a^2x^2}{2} + \cdots \Rightarrow \lim_{x \to 0^+} f(x) = \frac{2}{a^2}`, "Se van el 1 y los términos en x."),
      s(r`\frac{2}{a^2} = 1 = k \Rightarrow a = \pm\sqrt{2},\ k = 1`, "Igualamos los dos laterales y el valor en 0."),
    ],
    answer: "a = √2 o a = −√2, y k = 1",
    answerTex: r`a = \pm\sqrt{2},\ k = 1`,
  },
  {
    title: "Valor en 0 de una suma de logaritmos",
    level: "basico",
    lesson: 6,
    kind: CONTINUIDAD,
    source: EXAMEN,
    statement: r`Calcula $b$ para que la función $$g(x) = \begin{cases} \dfrac{\ln(1 + x) + \ln(1 - x)}{x^2} & \text{si } x \ne 0, \\[4pt] b & \text{si } x = 0 \end{cases}$$ sea continua en $(-1;\ 1)$.`,
    steps: [
      s(r`x \ne 0:\ g\ \text{es continua en}\ (-1;\,1)`, "Fuera de 0 es un cociente de funciones continuas, con los logaritmos definidos en (−1; 1)."),
      s(r`\ln(1 + x) + \ln(1 - x) = \ln(1 - x^2) \sim -x^2`, "Juntamos los logaritmos en uno y usamos la equivalencia con u = −x²."),
      s(r`\lim_{x \to 0} \frac{-x^2}{x^2} = -1 = b`, "El valor en 0 tiene que ser el límite."),
    ],
    answer: "b = −1",
    answerTex: r`b = -1`,
  },
  {
    title: "Un polinomio que pasa por −2",
    level: "basico",
    lesson: 6,
    kind: CONTINUIDAD,
    source: hoja(11),
    statement: r`El término independiente de un polinomio $P(x)$ es $-5$ y el valor de $P(x)$ en 3 es 7. Razona que hay algún punto de $(0;\ 3)$ en el que $P(x)$ vale $-2$.`,
    steps: [
      s(r`P(0) = -5,\quad P(3) = 7`, "El término independiente es el valor en 0."),
      s(r`-5 < -2 < 7`, "Vemos que −2 está entre los dos valores."),
      s(r`\exists\, c \in (0;\,3):\ P(c) = -2`, "P es continua por ser polinomio: por el teorema de los valores intermedios toma todos los valores entre −5 y 7."),
    ],
    answer: "Existe c en (0; 3) con P(c) = −2",
    answerTex: r`\exists\, c \in (0;\,3):\ P(c) = -2`,
  },
  {
    title: "Una única raíz con n impar",
    level: "medio",
    lesson: 6,
    kind: CONTINUIDAD,
    source: hoja(17),
    statement: r`Demuestra que si $n \in \mathbb{N}$ es impar, la ecuación $$x^n + x + 1 = 0$$ tiene una única raíz real.`,
    steps: [
      s(r`f(x) = x^n + x + 1:\ f(-1) = -1 - 1 + 1 = -1,\ f(0) = 1`, "Con n impar, (−1)ⁿ = −1: hay cambio de signo entre −1 y 0."),
      s(r`\exists\, c \in (-1;\,0):\ f(c) = 0`, "Por Bolzano hay al menos una raíz."),
      s(r`f'(x) = n\,x^{n - 1} + 1 \ge 1 > 0`, "n − 1 es par, así que xⁿ⁻¹ ≥ 0: f es estrictamente creciente y no puede anularse dos veces."),
    ],
    answer: "Tiene una única raíz real, entre −1 y 0",
    answerTex: r`\exists!\, c \in (-1;\,0)`,
  },
  // ── Derivabilidad y teoremas del valor medio ───────────────────────────
  {
    title: "Ángulo entre las tangentes laterales",
    level: "medio",
    lesson: 7,
    kind: DERIVADAS,
    source: hoja(12),
    statement: r`Recordando el significado geométrico de la derivada, halla el ángulo que forman en el punto $x = 0$ las tangentes a la izquierda y a la derecha de la curva $$y = \sqrt{1 - e^{-x^2}}.$$`,
    steps: [
      s(r`f'(0^+) = \lim_{h \to 0^+} \frac{\sqrt{1 - e^{-h^2}} - 0}{h}`, "f(0) = 0: escribimos la derivada lateral con la definición."),
      s(r`1 - e^{-h^2} \sim h^2 \Rightarrow \sqrt{1 - e^{-h^2}} \sim |h|`, "Usamos que 1 − e elevado a −u equivale a u, con u = h²; la raíz de h² es |h|."),
      s(r`f'(0^+) = \lim_{h \to 0^+} \frac{h}{h} = 1,\quad f'(0^-) = \lim_{h \to 0^-} \frac{-h}{h} = -1`, "A cada lado, |h| es h o −h."),
      s(r`\alpha = 45^\circ - (-45^\circ) = 90^\circ`, "Pendientes 1 y −1: las tangentes forman 45° y −45° con el eje, y son perpendiculares."),
    ],
    answer: "90°: las tangentes son perpendiculares",
    answerTex: r`90^\circ`,
  },
  {
    title: "Derivabilidad del arcocoseno del coseno",
    level: "medio",
    lesson: 7,
    kind: DERIVADAS,
    source: hoja(13),
    statement: r`Estudia en $x = 0$ la derivabilidad de la función $$f(x) = \arccos(\cos x).$$`,
    steps: [
      s(r`x \in [0;\,\pi]:\ f(x) = x;\quad x \in [-\pi;\,0]:\ f(x) = -x`, "El arcocoseno devuelve el ángulo de [0; π] con ese coseno: si x está en [−π; 0], ese ángulo es −x."),
      s(r`f(x) = |x|\ \text{en}\ [-\pi;\,\pi]`, "Cerca de 0, f es el valor absoluto."),
      s(r`f'(0^-) = -1 \ne f'(0^+) = 1`, "Las derivadas laterales no coinciden: no es derivable en 0."),
    ],
    answer: "No es derivable en 0: tiene un pico",
    answerTex: r`f'(0^-) = -1,\ f'(0^+) = 1`,
  },
  {
    title: "Dos desigualdades del logaritmo",
    level: "medio",
    lesson: 9,
    kind: DERIVADAS,
    source: hoja(15),
    statement: r`Demuestra que si $x > 0$ se cumplen las desigualdades $$\frac{x}{x + 1} < \ln(1 + x) < x.$$`,
    steps: [
      s(r`\frac{\ln(1 + x) - \ln 1}{x - 0} = \frac{1}{1 + c},\quad c \in (0;\,x)`, "Aplicamos el teorema del valor medio a ln(1 + t) en [0; x]: es continua y derivable."),
      s(r`0 < c < x \Rightarrow \frac{1}{1 + x} < \frac{1}{1 + c} < 1`, "Al crecer el denominador, la fracción baja."),
      s(r`\frac{1}{1 + x} < \frac{\ln(1 + x)}{x} < 1`, "Sustituimos el cociente del primer paso."),
      s(r`\frac{x}{x + 1} < \ln(1 + x) < x`, "Multiplicamos por x, que es positivo."),
    ],
    answer: "Queda demostrado para todo x > 0",
    answerTex: r`\frac{x}{x + 1} < \ln(1 + x) < x`,
  },
  // ── Taylor ─────────────────────────────────────────────────────────────
  {
    title: "Taylor de sen 3x y aproximación de sen 0,3",
    level: "basico",
    lesson: 10,
    kind: TAYLOR,
    source: EXAMEN,
    statement: r`Se considera $f(x) = \operatorname{sen} 3x$. a) Halla el polinomio de Taylor de grado 3 de $f$ en $x_0 = 0$. b) Úsalo para aproximar $\operatorname{sen} 0{,}3$. c) Estima el error cometido.`,
    steps: [
      s(r`\operatorname{sen} u = u - \frac{u^3}{6} + \cdots,\quad u = 3x`, "Partimos del desarrollo del seno y cambiamos u por 3x.", "a) Polinomio"),
      s(r`P_3(x) = 3x - \frac{27x^3}{6} = 3x - \frac{9x^3}{2}`, "Operamos."),
      s(r`\operatorname{sen} 0{,}3 = f(0{,}1) \approx 0{,}3 - \frac{9 \cdot 0{,}001}{2} = 0{,}2955`, "sen 0,3 es f en x = 0,1.", "b) Aproximación"),
      s(r`|R_3| = \frac{|f^{(4)}(c)|}{4!}\,0{,}1^4 = \frac{81\,|\operatorname{sen} 3c|}{24}\,0{,}1^4 \le 3{,}4 \cdot 10^{-4}`, "Resto de Lagrange: la cuarta derivada es 81 sen 3x, que no pasa de 81.", "c) Error"),
    ],
    answer: "P₃ = 3x − 9x³/2; sen 0,3 ≈ 0,2955 con error menor que 3,4·10⁻⁴",
    answerTex: r`\operatorname{sen} 0{,}3 \approx 0{,}2955`,
  },
  {
    title: "Taylor de x por e elevado a −x y el número 1/e",
    level: "medio",
    lesson: 10,
    kind: TAYLOR,
    source: EXAMEN,
    statement: r`Se considera $f(x) = x\,e^{-x}$. a) Halla el polinomio de Taylor de grado 3 de $f$ en un entorno de $x_0 = 0$. b) Úsalo para aproximar $1/e$ y da una cota del error cometido.`,
    steps: [
      s(r`e^{-x} = 1 - x + \frac{x^2}{2} - \cdots`, "Partimos del desarrollo de la exponencial con −x.", "a) Polinomio"),
      s(r`P_3(x) = x\left(1 - x + \frac{x^2}{2}\right) = x - x^2 + \frac{x^3}{2}`, "Multiplicamos por x y nos quedamos hasta x³."),
      s(r`\frac{1}{e} = f(1) \approx 1 - 1 + \frac{1}{2} = \frac{1}{2}`, "1/e es f en x = 1.", "b) Aproximación y error"),
      s(r`f^{(4)}(x) = (x - 4)\,e^{-x} \Rightarrow |R_3| \le \frac{4 \cdot 1}{4!} = \frac{1}{6}`, "Para c entre 0 y 1, |c − 4| ≤ 4 y e elevado a −c no pasa de 1."),
    ],
    answer: "1/e ≈ 1/2, con error menor que 1/6",
    answerTex: r`\frac{1}{e} \approx \frac{1}{2},\ |R_3| \le \frac{1}{6}`,
  },
  {
    title: "Taylor de ln(1 − x) y el valor de ln 0,5",
    level: "medio",
    lesson: 10,
    kind: TAYLOR,
    source: EXAMEN,
    statement: r`Se considera $f(x) = \ln(1 - x)$. a) Halla el polinomio de Taylor de grado 3 de $f$ en un entorno de $x_0 = 0$. b) Úsalo para aproximar $\ln 0{,}5$ y da una cota del error cometido.`,
    steps: [
      s(r`\ln(1 + u) = u - \frac{u^2}{2} + \frac{u^3}{3} - \cdots,\quad u = -x`, "Partimos del desarrollo del logaritmo y cambiamos u por −x.", "a) Polinomio"),
      s(r`P_3(x) = -x - \frac{x^2}{2} - \frac{x^3}{3}`, "Todos los términos quedan negativos."),
      s(r`\ln 0{,}5 = f(0{,}5) \approx -0{,}5 - 0{,}125 - 0{,}0417 \approx -0{,}6667`, "ln 0,5 es f en x = 0,5.", "b) Aproximación y error"),
      s(r`f^{(4)}(x) = -\frac{6}{(1 - x)^4} \Rightarrow |R_3| \le \frac{6}{0{,}5^4} \cdot \frac{0{,}5^4}{4!} = \frac{1}{4}`, "Para c entre 0 y 0,5, 1 − c no baja de 0,5."),
    ],
    answer: "ln 0,5 ≈ −0,6667, con error menor que 1/4",
    answerTex: r`\ln 0{,}5 \approx -0{,}6667`,
  },
  {
    title: "Taylor de cos 2x y aproximación de cos 0,2",
    level: "basico",
    lesson: 10,
    kind: TAYLOR,
    source: EXAMEN,
    statement: r`Se considera $f(x) = \cos 2x$. a) Halla el polinomio de Taylor de grado 4 de $f$ en $x_0 = 0$. b) Úsalo para aproximar $\cos 0{,}2$. c) Estima el error cometido.`,
    steps: [
      s(r`\cos u = 1 - \frac{u^2}{2} + \frac{u^4}{24} - \cdots,\quad u = 2x`, "Partimos del desarrollo del coseno y cambiamos u por 2x.", "a) Polinomio"),
      s(r`P_4(x) = 1 - 2x^2 + \frac{2x^4}{3}`, "Operamos: 16/24 = 2/3."),
      s(r`\cos 0{,}2 = f(0{,}1) \approx 1 - 0{,}02 + 0{,}0000667 \approx 0{,}98007`, "cos 0,2 es f en x = 0,1.", "b) Aproximación"),
      s(r`|R_4| = \frac{|f^{(5)}(c)|}{5!}\,0{,}1^5 = \frac{32\,|\operatorname{sen} 2c|}{120}\,0{,}1^5 \le 2{,}7 \cdot 10^{-6}`, "Resto de Lagrange: la quinta derivada es −32 sen 2x.", "c) Error"),
    ],
    answer: "cos 0,2 ≈ 0,98007, con error menor que 2,7·10⁻⁶",
    answerTex: r`\cos 0{,}2 \approx 0{,}98007`,
  },
  {
    title: "Taylor de e elevado a x por cos x",
    level: "medio",
    lesson: 10,
    kind: TAYLOR,
    source: EXAMEN,
    statement: r`Se considera $f(x) = e^x \cos x$. a) Halla el polinomio de Taylor de $f$ de grado 3 en $x_0 = 0$. b) Úsalo para aproximar $f(1)$ y estima el error cometido.`,
    steps: [
      s(r`e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots,\quad \cos x = 1 - \frac{x^2}{2} + \cdots`, "Escribimos los dos desarrollos hasta x³.", "a) Polinomio"),
      s(r`P_3(x) = 1 + x + \left(\tfrac{1}{2} - \tfrac{1}{2}\right)x^2 + \left(\tfrac{1}{6} - \tfrac{1}{2}\right)x^3 = 1 + x - \frac{x^3}{3}`, "Multiplicamos y nos quedamos con los términos hasta x³."),
      s(r`f(1) \approx 1 + 1 - \frac{1}{3} = \frac{5}{3} \approx 1{,}667`, "Sustituimos x = 1.", "b) Aproximación y error"),
      s(r`f^{(4)}(x) = -4e^x \cos x \Rightarrow |R_3| \le \frac{4e}{4!} < \frac{4 \cdot 3}{24} = 0{,}5`, "Para c entre 0 y 1, e elevado a c es menor que 3 y el coseno no pasa de 1."),
    ],
    answer: "f(1) ≈ 5/3, con error menor que 0,5",
    answerTex: r`f(1) \approx \frac{5}{3}`,
  },
  {
    title: "Mismo polinomio de Taylor que una racional",
    level: "reto",
    lesson: 10,
    kind: TAYLOR,
    source: EXAMEN,
    statement: r`Se considera $f(x) = \dfrac{x^2 - 3}{x - 2}$. a) Calcula $a$, $b$ y $c$ para que $g(x) = a + bx + c\ln(x + 1)$ tenga el mismo polinomio de Taylor de segundo orden que $f$ en un entorno del origen. b) Usa ese polinomio para aproximar $g(1)$.`,
    steps: [
      s(r`\frac{1}{x - 2} = -\frac{1}{2} \cdot \frac{1}{1 - x/2} = -\frac{1}{2}\left(1 + \frac{x}{2} + \frac{x^2}{4} + \cdots\right)`, "Escribimos el denominador como una serie geométrica.", "a) Coeficientes"),
      s(r`f(x) = -\frac{1}{2}(x^2 - 3)\left(1 + \frac{x}{2} + \frac{x^2}{4}\right) + \cdots = \frac{3}{2} + \frac{3x}{4} - \frac{x^2}{8} + \cdots`, "Multiplicamos y nos quedamos hasta x²."),
      s(r`g(x) = a + bx + c\left(x - \frac{x^2}{2}\right) + \cdots = a + (b + c)\,x - \frac{c}{2}\,x^2 + \cdots`, "Desarrollamos el logaritmo de g."),
      s(r`a = \frac{3}{2},\quad -\frac{c}{2} = -\frac{1}{8} \Rightarrow c = \frac{1}{4},\quad b + c = \frac{3}{4} \Rightarrow b = \frac{1}{2}`, "Igualamos coeficiente a coeficiente."),
      s(r`g(1) \approx \frac{3}{2} + \frac{3}{4} - \frac{1}{8} = \frac{17}{8} = 2{,}125`, "Sustituimos x = 1 en el polinomio.", "b) Aproximación"),
    ],
    answer: "a = 3/2, b = 1/2, c = 1/4; g(1) ≈ 17/8",
    answerTex: r`a = \tfrac{3}{2},\ b = \tfrac{1}{2},\ c = \tfrac{1}{4}`,
  },
  // ── Optimización y representación ──────────────────────────────────────
  {
    title: "Almacén con tabique de coste mínimo",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Se diseña un almacén de $1000\ \text{m}^2$ de planta. La planta es rectangular y tiene un tabique interior que divide el espacio a la mitad. Las paredes exteriores cuestan 50 € por metro lineal y el tabique interior, 60 € por metro lineal. a) Halla las dimensiones de la planta que hacen mínimo el coste. b) Si el tabique tiene que medir entre 10 y 20 m, ¿cuáles deben ser ahora las dimensiones?`,
    steps: [
      s(r`xy = 1000,\quad C = 50(2x + 2y) + 60x = 160x + 100y`, "Llamamos x al lado paralelo al tabique e y al otro.", "a) Sin condiciones"),
      s(r`C(x) = 160x + \frac{100\,000}{x}`, "Despejamos y de la superficie."),
      s(r`C'(x) = 160 - \frac{100\,000}{x^2} = 0 \Rightarrow x = 25,\ y = 40`, "Derivamos e igualamos a 0; como C'' > 0, es un mínimo, de 8 000 €."),
      s(r`x \in [10;\,20]:\ C'(x) < 0 \Rightarrow x = 20,\ y = 50`, "En [10; 20] el coste decrece, porque estamos a la izquierda de 25: el mínimo está en 20 y cuesta 8 200 €.", "b) Con el tabique acotado"),
    ],
    answer: "a) 25 m × 40 m; b) 20 m × 50 m",
    answerTex: r`x = 25,\ y = 40;\quad x = 20,\ y = 50`,
  },
  {
    title: "Almacén con frente de cristal y pérdida mínima",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Se diseña un almacén de $900\ \text{m}^2$ de planta. La planta es rectangular, con tres paredes de ladrillo y un frente de cristal. La pérdida de calor es de 71 kcal por metro lineal a través del cristal y de 50 kcal por metro lineal a través del ladrillo. a) Halla las dimensiones que hacen mínima la pérdida de calor. b) Si la pared de cristal tiene que medir entre 30 y 45 m, ¿cuáles deben ser ahora?`,
    steps: [
      s(r`xy = 900,\quad P = 71x + 50(x + 2y) = 121x + 100y`, "x es el frente de cristal, que tiene enfrente otra pared de ladrillo, e y los dos lados.", "a) Sin condiciones"),
      s(r`P(x) = 121x + \frac{90\,000}{x}`, "Despejamos y de la superficie."),
      s(r`P'(x) = 121 - \frac{90\,000}{x^2} = 0 \Rightarrow x = \frac{300}{11} \approx 27{,}27,\ y = 33`, "Derivamos e igualamos a 0: la pérdida mínima es de 6 600 kcal."),
      s(r`x \in [30;\,45]:\ P'(x) > 0 \Rightarrow x = 30,\ y = 30`, "En [30; 45] la pérdida crece, porque estamos a la derecha de 27,27: el mínimo está en 30.", "b) Con el cristal acotado"),
    ],
    answer: "a) 27,27 m de cristal × 33 m; b) 30 m × 30 m",
    answerTex: r`x = \tfrac{300}{11},\ y = 33;\quad x = y = 30`,
  },
  {
    title: "Número de naranjos de cosecha máxima",
    level: "basico",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Un cultivador de naranjas estima que, si planta 60 naranjos, obtendrá una cosecha media de 400 naranjas por árbol, y que este número bajará 4 unidades por cada árbol más que plante en el mismo terreno. Halla el número de árboles que hace máxima la cosecha.`,
    steps: [
      s(r`N(x) = (60 + x)(400 - 4x)`, "Llamamos x a los árboles que se añaden: cosecha = árboles por naranjas de cada uno."),
      s(r`N'(x) = -4(60 + x) + (400 - 4x) = 160 - 8x = 0 \Rightarrow x = 20`, "Derivamos e igualamos a 0."),
      s(r`N''(x) = -8 < 0;\quad N(20) = 80 \cdot 320 = 25\,600`, "La segunda derivada es negativa: es un máximo."),
    ],
    answer: "80 naranjos (25 600 naranjas)",
    answerTex: r`80\ \text{naranjos}`,
  },
  {
    title: "Grupo que da más ingresos al autobús",
    level: "basico",
    lesson: 11,
    kind: APLICACIONES,
    source: hoja(20),
    statement: r`Una compañía alquila un autobús de 50 plazas a grupos de 36 personas o más. Si el grupo es de 36 personas, cada una paga 60 €. Para grupos mayores, el precio por persona baja 1 € por cada persona que pase de 36. Halla el tamaño del grupo que hace máximo el ingreso.`,
    steps: [
      s(r`I(n) = (36 + n)(60 - n),\quad 0 \le n \le 14`, "Llamamos n a las personas que pasan de 36; caben 50, así que n llega a 14."),
      s(r`I'(n) = (60 - n) - (36 + n) = 24 - 2n = 0 \Rightarrow n = 12`, "Derivamos e igualamos a 0."),
      s(r`I''(n) = -2 < 0;\quad I(12) = 48 \cdot 48 = 2304`, "Es un máximo dentro de [0; 14]: 48 personas pagando 48 € cada una."),
    ],
    answer: "48 personas (2 304 €)",
    answerTex: r`48\ \text{personas}`,
  },
  {
    title: "Viga de resistencia máxima sacada de un tronco",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: hoja(21),
    statement: r`La resistencia de una viga de sección rectangular es directamente proporcional a la anchura y al cubo de la altura. Halla el ancho de la viga de máxima resistencia que se puede sacar de un tronco de madera de 16 cm de diámetro.`,
    steps: [
      s(r`R = k\,b\,h^3,\quad b^2 + h^2 = 16^2`, "La diagonal de la sección es el diámetro del tronco."),
      s(r`R(b) = k\,b\,(256 - b^2)^{3/2}`, "Despejamos h y lo sustituimos."),
      s(r`R'(b) = k\,(256 - b^2)^{1/2}\left[(256 - b^2) - 3b^2\right] = 0 \Rightarrow b^2 = 64`, "Derivamos el producto y sacamos factor común la raíz."),
      s(r`b = 8\ \text{cm},\quad h = \sqrt{192} = 8\sqrt{3} \approx 13{,}86\ \text{cm}`, "Calculamos la altura con la diagonal."),
    ],
    answer: "Ancho de 8 cm (y alto de 8√3 ≈ 13,86 cm)",
    answerTex: r`b = 8\ \text{cm}`,
  },
  {
    title: "Punto de la banda con más ángulo de tiro",
    level: "reto",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Un campo de fútbol mide 100 m de largo por 61 m de ancho, y la portería, de 11 m de ancho, está situada a 25 m del córner. ¿Desde qué punto de la banda es más fácil meter gol en la portería?`,
    steps: [
      s(r`\theta(x) = \operatorname{arctg}\frac{36}{x} - \operatorname{arctg}\frac{25}{x}`, "Desde un punto de la banda a x metros de la línea de fondo, los postes están a 25 y a 36 m de la banda: el ángulo de tiro es la diferencia."),
      s(r`\theta'(x) = -\frac{36}{x^2 + 36^2} + \frac{25}{x^2 + 25^2} = 0`, "Derivamos con la derivada del arcotangente, u′ entre 1 + u²."),
      s(r`25(x^2 + 1296) = 36(x^2 + 625) \Rightarrow 11x^2 = 9900 \Rightarrow x = 30`, "Quitamos denominadores y despejamos."),
      s(r`\theta(30) = \operatorname{arctg} 1{,}2 - \operatorname{arctg}\frac{5}{6} \approx 10{,}4^\circ`, "Es el ángulo máximo: la derivada pasa de positiva a negativa."),
    ],
    answer: "A 30 m de la línea de fondo (ángulo de unos 10,4°)",
    answerTex: r`x = 30\ \text{m}`,
  },
  {
    title: "Temperatura máxima y mínima en dos tramos",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Durante un experimento, un material se somete a variaciones de temperatura (en grados centígrados) durante 5 horas. Las 3 primeras horas la temperatura es $$T_1(t) = \frac{100}{(t - 6)^2 + 1},\quad t \in [0;\ 3].$$ En $t = 3$ cambia la fuente de calor, y hasta el final del experimento es $$T_2(t) = t^2 - 8t + 25,\quad t \in [3;\ 5].$$ Calcula las temperaturas máxima y mínima del material y los instantes en que se producen.`,
    steps: [
      s(r`T_1(3) = \frac{100}{10} = 10 = T_2(3)`, "Comprobamos que empalman en t = 3: la temperatura es continua en [0; 5] y Weierstrass asegura máximo y mínimo."),
      s(r`T_1'(t) = -\frac{200\,(t - 6)}{\left[(t - 6)^2 + 1\right]^2} > 0\ \text{en}\ [0;\,3]`, "En el primer tramo t − 6 es negativo: T₁ crece."),
      s(r`T_2'(t) = 2t - 8 = 0 \Rightarrow t = 4,\quad T_2(4) = 9`, "En el segundo tramo hay un punto crítico."),
      s(r`T(0) = \frac{100}{37} \approx 2{,}70;\ T(3) = 10;\ T(4) = 9;\ T(5) = 10`, "Comparamos los extremos de los tramos y el punto crítico."),
    ],
    answer: "Máxima 10 °C en t = 3 y t = 5; mínima 100/37 ≈ 2,70 °C en t = 0",
    answerTex: r`T_{\max} = 10;\ T_{\min} = \tfrac{100}{37}`,
  },
  {
    title: "Oxígeno de un estanque antes y después de limpiarlo",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`La concentración de oxígeno en un estanque contaminado en el instante $t$ (en meses) es $$C_1(t) = 5\,(t^2 - 6t + 14),\quad t \in [0;\ 2].$$ A partir de $t = 2$ se descontamina y la concentración pasa a ser $$C_2(t) = 50\,\frac{t^2 - t + 1}{t^2 + 1},\quad t \ge 2.$$ Calcula las concentraciones máxima y mínima en $[0;\ 3]$ y cuándo se producen. ¿Cuál es la concentración a la larga?`,
    steps: [
      s(r`C_1(2) = 5 \cdot 6 = 30,\quad C_2(2) = 50 \cdot \frac{3}{5} = 30`, "Comprobamos que empalman en t = 2."),
      s(r`C_1'(t) = 5\,(2t - 6) < 0\ \text{en}\ [0;\,2]`, "En el primer tramo la concentración baja."),
      s(r`C_2'(t) = 50\,\frac{t^2 - 1}{(t^2 + 1)^2} > 0\ \text{si}\ t \ge 2`, "En el segundo tramo sube: el numerador de la derivada se simplifica a t² − 1."),
      s(r`C(0) = 70;\quad C(2) = 30;\quad C(3) = 50 \cdot \frac{7}{10} = 35`, "Comparamos los extremos."),
      s(r`\lim_{t \to +\infty} C_2(t) = 50`, "A la larga manda el cociente de los coeficientes de t²."),
    ],
    answer: "Máxima 70 en t = 0; mínima 30 en t = 2; a la larga, 50",
    answerTex: r`C_{\max} = 70;\ C_{\min} = 30;\ C_\infty = 50`,
  },
  {
    title: "Concentración que sube, baja y pasa de 30",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`La concentración de una sustancia en un líquido, en mg/l, a las $t$ horas es $$C(t) = 100\,\frac{t}{t^2 + 1},\quad t \ge 0.$$ a) Halla cuándo aumenta y cuándo disminuye. b) ¿Cuál es su valor a la larga? c) ¿Cuáles son sus valores máximo y mínimo, y en qué instantes se alcanzan? d) Se considera peligroso que supere los 30 mg/l durante más de 2 horas. ¿Se sobrepasa ese límite?`,
    steps: [
      s(r`C'(t) = 100\,\frac{1 - t^2}{(t^2 + 1)^2}`, "Derivamos: crece en [0; 1) y decrece desde t = 1.", "a) Monotonía"),
      s(r`\lim_{t \to +\infty} C(t) = 0`, "Abajo el grado es mayor.", "b) A la larga"),
      s(r`C(1) = 50;\quad C(0) = 0`, "Máximo 50 en t = 1; el mínimo es 0, en t = 0, porque después solo se acerca a 0 sin llegar.", "c) Máximo y mínimo"),
      s(r`100t > 30(t^2 + 1) \iff 3t^2 - 10t + 3 < 0 \iff \tfrac{1}{3} < t < 3`, "Planteamos cuándo pasa de 30.", "d) Peligro"),
      s(r`3 - \tfrac{1}{3} = \tfrac{8}{3} \approx 2{,}67\ \text{h} > 2\ \text{h}`, "Supera los 30 mg/l durante 2 h 40 min: sí es peligroso."),
    ],
    answer: "Crece hasta t = 1 (50 mg/l) y luego baja hacia 0; supera 30 mg/l durante 8/3 h: sí",
    answerTex: r`C_{\max} = 50;\ \tfrac{8}{3}\ \text{h} > 2\ \text{h}`,
  },
  {
    title: "Estudio completo de x² entre x − 2",
    level: "medio",
    lesson: 12,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Se considera la función $$f(x) = \frac{x^2}{x - 2}.$$ a) Halla el dominio de $f$ y estudia su continuidad y derivabilidad. b) Halla las asíntotas. c) Estudia la monotonía y halla, si existen, los extremos relativos y absolutos. d) ¿Para qué valores de $x$ se cumple $f(x) \le -1$?`,
    steps: [
      s(r`\operatorname{Dom} f = \mathbb{R} \setminus \{2\}`, "Es continua y derivable en su dominio; en x = 2 tiene una discontinuidad de salto infinito.", "a) Dominio"),
      s(r`\lim_{x \to 2^-} f(x) = -\infty,\quad \lim_{x \to 2^+} f(x) = +\infty`, "Asíntota vertical x = 2.", "b) Asíntotas"),
      s(r`\frac{x^2}{x - 2} = x + 2 + \frac{4}{x - 2}`, "Al dividir, la parte entera da la asíntota oblicua y = x + 2; no hay horizontal."),
      s(r`f'(x) = \frac{x(x - 4)}{(x - 2)^2} = 0 \Rightarrow x = 0,\ x = 4`, "Derivamos e igualamos a 0.", "c) Monotonía y extremos"),
      s(r`\text{máx. rel.}\ (0;\ 0),\quad \text{mín. rel.}\ (4;\ 8)`, "Crece en (−∞; 0) y (4; +∞) y decrece en (0; 2) y (2; 4). No hay extremos absolutos: f toma valores tan grandes y tan pequeños como queramos."),
      s(r`f(x) + 1 = \frac{x^2 + x - 2}{x - 2} = \frac{(x + 2)(x - 1)}{x - 2} \le 0`, "Pasamos todo a un lado y factorizamos.", "d) Inecuación"),
      conFigura(s(r`x \le -2\ \ \text{o}\ \ 1 \le x < 2`, "Estudiamos el signo en los tramos que marcan −2, 1 y 2.")),
    ],
    answer: "Asíntotas x = 2 e y = x + 2; máximo (0; 0) y mínimo (4; 8) relativos; f ≤ −1 si x ≤ −2 o 1 ≤ x < 2",
    answerTex: r`x \le -2\ \ \text{o}\ \ 1 \le x < 2`,
  },
  {
    title: "Estudio completo de x entre (x − 1)²",
    level: "medio",
    lesson: 12,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Se considera la función $$f(x) = \frac{x}{(x - 1)^2}.$$ a) Halla el dominio de $f$ y estudia su continuidad y derivabilidad. b) Halla las asíntotas. c) Estudia la monotonía y halla, si existen, los extremos relativos y absolutos. d) ¿Se cortan $f$ y la parábola $p(x) = x^2 - 3$? Si es así, da un intervalo que contenga un punto de corte.`,
    steps: [
      s(r`\operatorname{Dom} f = \mathbb{R} \setminus \{1\}`, "Es continua y derivable en su dominio.", "a) Dominio"),
      s(r`\lim_{x \to 1} \frac{x}{(x - 1)^2} = +\infty;\quad \lim_{x \to \pm\infty} f(x) = 0`, "Asíntota vertical x = 1, por los dos lados hacia arriba, y horizontal y = 0.", "b) Asíntotas"),
      s(r`f'(x) = \frac{(x - 1) - 2x}{(x - 1)^3} = \frac{-(x + 1)}{(x - 1)^3}`, "Derivamos y simplificamos un factor x − 1.", "c) Monotonía y extremos"),
      s(r`f(-1) = -\frac{1}{4}`, "Decrece en (−∞; −1) y (1; +∞) y crece en (−1; 1): mínimo en x = −1, que además es absoluto. No hay máximo absoluto."),
      conFigura(s(r`h(2) = 1 > 0,\quad h(3) = -\frac{21}{4} < 0`, "Restamos h = f − p y buscamos un cambio de signo: por Bolzano se cortan en (2; 3).", "d) Corte con la parábola")),
    ],
    answer: "Asíntotas x = 1 e y = 0; mínimo absoluto (−1; −1/4); se cortan en (2; 3)",
    answerTex: r`\min\,(-1;\ -\tfrac{1}{4});\ \text{corte en}\ (2;\,3)`,
  },
];

// ── Figuras (graficador de Cálculo): cada capa aparece con el paso que la explica ──

const parabolaEntreRecta = (x: number) => (x * x) / (x - 2);

/** x²/(x − 2): asíntotas x = 2 e y = x + 2, máximo (0; 0), mínimo (4; 8) y la recta y = −1 del apartado d. */
function EstudioCuadradoFig({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Gráfica de x²/(x − 2) con su asíntota vertical x = 2, la oblicua y = x + 2, el máximo (0; 0), el mínimo (4; 8) y la recta y = −1"
      vista={{ xMin: -5, xMax: 9, yMin: -12, yMax: 16 }}
      xMarcas={[{ v: -2, label: "−2" }, { v: 1, label: "1" }, { v: 2, label: "2" }, { v: 4, label: "4" }]}
      yMarcas={[{ v: -1, label: "−1" }, { v: 8, label: "8" }]}
    >
      {(e) => (
        <>
          {beat >= 2 && <Vertical e={e} x={2} />}
          {beat >= 3 && <Recta e={e} x0={0} y0={2} m={1} color={CAL.bad} dashed width={1.6} />}
          {beat >= 6 && <Horizontal e={e} y={-1} color={CAL.ok} />}
          <Curva e={e} f={parabolaEntreRecta} />
          {beat >= 5 && (
            <>
              <Punto e={e} x={0} y={0} color={CAL.p} />
              <Punto e={e} x={4} y={8} color={CAL.p} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const xEntreCuadrado = (x: number) => x / (x - 1) ** 2;

/** x/(x − 1)²: asíntotas x = 1 e y = 0, mínimo absoluto (−1; −1/4) y la parábola x² − 3 que la corta entre 2 y 3. */
function EstudioRacionalFig({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Gráfica de x/(x − 1)² con su asíntota vertical x = 1, la horizontal y = 0, el mínimo (−1; −1/4) y la parábola x² − 3"
      vista={{ xMin: -5, xMax: 5, yMin: -2, yMax: 7 }}
      xMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }, { v: 2, label: "2" }, { v: 3, label: "3" }]}
      yMarcas={[{ v: 2, label: "2" }, { v: 4, label: "4" }, { v: 6, label: "6" }]}
    >
      {(e) => (
        <>
          {beat >= 2 && (
            <>
              <Vertical e={e} x={1} />
              <Horizontal e={e} y={0} />
            </>
          )}
          {beat >= 5 && <Curva e={e} f={(x) => x * x - 3} color={CAL.g} />}
          <Curva e={e} f={xEntreCuadrado} />
          {beat >= 4 && <Punto e={e} x={-1} y={-0.25} color={CAL.p} />}
        </>
      )}
    </Grafica>
  );
}

/** Figuras de los problemas de examen y de la hoja, por posición dentro de `EXERCISES_EXAMEN`. */
export const FIGURES_EXAMEN: Record<number, ExerciseFigure> = {
  [EXERCISES_EXAMEN.length - 2]: EstudioCuadradoFig,
  [EXERCISES_EXAMEN.length - 1]: EstudioRacionalFig,
};
