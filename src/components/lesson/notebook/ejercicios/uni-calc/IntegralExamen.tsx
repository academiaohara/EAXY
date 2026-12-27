"use client";

import type { ExerciseFigure, ExerciseSpec, ExerciseStep } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Vertical } from "../../uni-calc/grafica";

/**
 * University; Cálculo; Tema 2: problemas de exámenes parciales y de la hoja de problemas de la asignatura, con su
 * enunciado. Van detrás de los ejercicios propios de `IntegralEjercicios.tsx`, con los mismos tipos (`kind`). En
 * `source` solo se dice si es de examen o de la hoja, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

const TECNICAS = "Cambio de variable, partes y trigonométricas";
const RACIONALES = "Racionales";
const DEFINIDA = "Integral definida y teorema fundamental";
const IMPROPIAS = "Impropias";
const APLICACIONES = "Áreas y volúmenes";

const EXAMEN = "Examen parcial";
const hoja = (n: number) => `Hoja de problemas; ${n}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que dibuja la figura del ejercicio, animada desde el principio. */
const conFigura = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  // ── Cambio de variable, partes y trigonométricas ───────────────────────
  {
    title: "Coseno hiperbólico y una arcotangente",
    level: "basico",
    lesson: 1,
    kind: TECNICAS,
    source: hoja(1),
    statement: r`Calcula a) $\displaystyle\int \cosh(3x + 1)\,dx$; b) $\displaystyle\int \frac{dx}{1 + 2x^2}$.`,
    steps: [
      s(r`\int \cosh(3x + 1)\,dx = \frac{1}{3}\operatorname{senh}(3x + 1) + c`, "La derivada de senh es cosh; dividimos entre 3, la derivada de 3x + 1.", "a) Coseno hiperbólico"),
      s(r`1 + 2x^2 = 1 + (\sqrt{2}\,x)^2`, "Escribimos el denominador como 1 más un cuadrado.", "b) Arcotangente"),
      s(r`\int \frac{dx}{1 + (\sqrt{2}\,x)^2} = \frac{1}{\sqrt{2}}\operatorname{arctg}(\sqrt{2}\,x) + c`, "Es una arcotangente; dividimos entre √2, la derivada de √2 x."),
    ],
    answer: "a) senh(3x + 1)/3 + c; b) arctg(√2 x)/√2 + c",
    answerTex: r`\tfrac{1}{3}\operatorname{senh}(3x + 1);\ \tfrac{1}{\sqrt{2}}\operatorname{arctg}(\sqrt{2}\,x)`,
  },
  {
    title: "Dos cambios de variable: logaritmo y x⁴",
    level: "basico",
    lesson: 2,
    kind: TECNICAS,
    source: hoja(2),
    statement: r`Calcula por cambio de variable a) $\displaystyle\int \frac{dx}{x\ln x}$; b) $\displaystyle\int \frac{x^3}{2 + x^8}\,dx$.`,
    steps: [
      s(r`t = \ln x,\ dt = \frac{dx}{x}:\quad \int \frac{dt}{t} = \ln|\ln x| + c`, "Vemos ln x y su derivada 1/x: tomamos t = ln x.", "a) Cambio t = ln x"),
      s(r`t = x^4,\ dt = 4x^3\,dx:\quad \int \frac{x^3\,dx}{2 + x^8} = \frac{1}{4}\int \frac{dt}{2 + t^2}`, "El x⁸ es (x⁴)² y arriba está la derivada de x⁴, salvo un 4.", "b) Cambio t = x⁴"),
      s(r`\frac{1}{4}\cdot\frac{1}{\sqrt{2}}\operatorname{arctg}\frac{t}{\sqrt{2}} = \frac{1}{4\sqrt{2}}\operatorname{arctg}\frac{x^4}{\sqrt{2}} + c`, "Es una arcotangente con 2 = (√2)²; deshacemos el cambio."),
    ],
    answer: "a) ln|ln x| + c; b) arctg(x⁴/√2)/(4√2) + c",
    answerTex: r`\ln|\ln x|;\ \tfrac{1}{4\sqrt{2}}\operatorname{arctg}\tfrac{x^4}{\sqrt{2}}`,
  },
  {
    title: "Uno más x entre uno más raíz de x",
    level: "medio",
    lesson: 2,
    kind: TECNICAS,
    source: hoja(3),
    statement: r`Calcula haciendo un cambio de variable $$\int \frac{1 + x}{1 + \sqrt{x}}\,dx.$$`,
    steps: [
      s(r`t = \sqrt{x},\quad x = t^2,\quad dx = 2t\,dt`, "Quitamos la raíz llamándola t."),
      s(r`\int \frac{2t(1 + t^2)}{1 + t}\,dt = \int \left(2t^2 - 2t + 4 - \frac{4}{1 + t}\right)dt`, "Queda una racional con el numerador de más grado: dividimos."),
      s(r`\frac{2t^3}{3} - t^2 + 4t - 4\ln(1 + t)`, "Integramos término a término."),
      s(r`\frac{2}{3}x\sqrt{x} - x + 4\sqrt{x} - 4\ln(1 + \sqrt{x}) + c`, "Deshacemos el cambio con t = √x."),
    ],
    answer: "(2/3)x√x − x + 4√x − 4 ln(1 + √x) + c",
    answerTex: r`\tfrac{2}{3}x\sqrt{x} - x + 4\sqrt{x} - 4\ln(1 + \sqrt{x})`,
  },
  {
    title: "x por la raíz de x − 5",
    level: "basico",
    lesson: 2,
    kind: TECNICAS,
    source: hoja(3),
    statement: r`Calcula haciendo un cambio de variable $$\int x\sqrt{x - 5}\,dx.$$`,
    steps: [
      s(r`t = x - 5,\quad x = t + 5,\quad dx = dt`, "Llamamos t a lo de dentro de la raíz."),
      s(r`\int (t + 5)\sqrt{t}\,dt = \int \left(t^{3/2} + 5t^{1/2}\right)dt`, "Repartimos la raíz y quedan dos potencias."),
      s(r`\frac{2}{5}(x - 5)^{5/2} + \frac{10}{3}(x - 5)^{3/2} + c`, "Integramos las potencias y deshacemos el cambio."),
    ],
    answer: "(2/5)(x − 5)^(5/2) + (10/3)(x − 5)^(3/2) + c",
    answerTex: r`\tfrac{2}{5}(x - 5)^{5/2} + \tfrac{10}{3}(x - 5)^{3/2}`,
  },
  {
    title: "Partes con un logaritmo: x⁵ ln x y ln x entre √x",
    level: "basico",
    lesson: 3,
    kind: TECNICAS,
    source: hoja(4),
    statement: r`Calcula por partes a) $\displaystyle\int x^5\ln x\,dx$; b) $\displaystyle\int \frac{\ln x}{\sqrt{x}}\,dx$.`,
    steps: [
      s(r`u = \ln x,\ dv = x^5\,dx:\quad \frac{x^6}{6}\ln x - \int \frac{x^6}{6}\cdot\frac{1}{x}\,dx`, "Derivamos el logaritmo, que se simplifica, e integramos la potencia.", "a) x⁵ ln x"),
      s(r`\frac{x^6}{6}\ln x - \frac{x^6}{36} + c`, "La integral que queda es otra potencia."),
      s(r`u = \ln x,\ dv = x^{-1/2}\,dx:\quad 2\sqrt{x}\ln x - \int \frac{2\sqrt{x}}{x}\,dx = 2\sqrt{x}\ln x - 4\sqrt{x} + c`, "Igual: derivamos el logaritmo e integramos x elevado a −1/2.", "b) ln x entre √x"),
    ],
    answer: "a) x⁶ ln x/6 − x⁶/36 + c; b) 2√x ln x − 4√x + c",
    answerTex: r`\tfrac{x^6}{6}\ln x - \tfrac{x^6}{36};\ 2\sqrt{x}\ln x - 4\sqrt{x}`,
  },
  {
    title: "Coseno a la quinta entre seno a la novena",
    level: "medio",
    lesson: 3,
    kind: TECNICAS,
    source: hoja(6),
    statement: r`Calcula $$\int \frac{\cos^5 x}{\operatorname{sen}^9 x}\,dx.$$`,
    steps: [
      s(r`\cos^5 x = (1 - \operatorname{sen}^2 x)^2\cos x`, "El coseno va con exponente impar: apartamos un cos x y el resto lo pasamos a senos."),
      s(r`t = \operatorname{sen} x,\ dt = \cos x\,dx:\quad \int \frac{(1 - t^2)^2}{t^9}\,dt = \int \left(t^{-9} - 2t^{-7} + t^{-5}\right)dt`, "Con t = sen x, el cos x dx es dt; desarrollamos el cuadrado."),
      s(r`-\frac{1}{8\operatorname{sen}^8 x} + \frac{1}{3\operatorname{sen}^6 x} - \frac{1}{4\operatorname{sen}^4 x} + c`, "Integramos las tres potencias y deshacemos el cambio."),
    ],
    answer: "−1/(8 sen⁸x) + 1/(3 sen⁶x) − 1/(4 sen⁴x) + c",
    answerTex: r`-\tfrac{1}{8\operatorname{sen}^8 x} + \tfrac{1}{3\operatorname{sen}^6 x} - \tfrac{1}{4\operatorname{sen}^4 x}`,
  },
  {
    title: "Uno entre 1 + 2 sen x: el cambio de la tangente del ángulo mitad",
    level: "reto",
    lesson: 3,
    kind: TECNICAS,
    source: hoja(8),
    statement: r`Calcula $$\int \frac{dx}{1 + 2\operatorname{sen} x}.$$`,
    steps: [
      s(r`t = \operatorname{tg}\frac{x}{2}:\quad \operatorname{sen} x = \frac{2t}{1 + t^2},\quad dx = \frac{2\,dt}{1 + t^2}`, "Con la tangente del ángulo mitad, el seno pasa a ser una racional en t."),
      s(r`\int \frac{2\,dt}{1 + t^2 + 4t} = \int \frac{2\,dt}{(t + 2)^2 - 3}`, "Simplificamos y completamos el cuadrado: el denominador tiene dos raíces reales."),
      s(r`\frac{1}{\sqrt{3}}\ln\left|\frac{t + 2 - \sqrt{3}}{t + 2 + \sqrt{3}}\right| + c,\quad t = \operatorname{tg}\frac{x}{2}`, "Separamos en fracciones simples con las raíces −2 ± √3 e integramos los dos logaritmos."),
    ],
    answer: "(1/√3) ln|(t + 2 − √3)/(t + 2 + √3)| + c, con t = tg(x/2)",
    answerTex: r`\tfrac{1}{\sqrt{3}}\ln\left|\tfrac{t + 2 - \sqrt{3}}{t + 2 + \sqrt{3}}\right|`,
  },
  {
    title: "Producto de senos y cosenos y seno a la cuarta",
    level: "medio",
    lesson: 3,
    kind: TECNICAS,
    source: hoja(8),
    statement: r`Calcula a) $\displaystyle\int \operatorname{sen}(5x)\cos(6x)\,dx$; b) $\displaystyle\int \operatorname{sen}^4 x\,dx$.`,
    steps: [
      s(r`\operatorname{sen}5x\cos 6x = \frac{1}{2}\left(\operatorname{sen}11x - \operatorname{sen}x\right)`, "Pasamos el producto a suma con la fórmula de sen A cos B.", "a) Producto a suma"),
      s(r`\int \operatorname{sen}5x\cos 6x\,dx = -\frac{\cos 11x}{22} + \frac{\cos x}{2} + c`, "Integramos los dos senos."),
      s(r`\operatorname{sen}^4 x = \left(\frac{1 - \cos 2x}{2}\right)^2 = \frac{3}{8} - \frac{\cos 2x}{2} + \frac{\cos 4x}{8}`, "Exponente par: bajamos el grado con el ángulo doble, dos veces.", "b) Seno a la cuarta"),
      s(r`\int \operatorname{sen}^4 x\,dx = \frac{3x}{8} - \frac{\operatorname{sen}2x}{4} + \frac{\operatorname{sen}4x}{32} + c`, "Integramos término a término."),
    ],
    answer: "a) −cos 11x/22 + cos x/2 + c; b) 3x/8 − sen 2x/4 + sen 4x/32 + c",
    answerTex: r`-\tfrac{\cos 11x}{22} + \tfrac{\cos x}{2};\ \tfrac{3x}{8} - \tfrac{\operatorname{sen}2x}{4} + \tfrac{\operatorname{sen}4x}{32}`,
  },

  // ── Racionales ─────────────────────────────────────────────────────────
  {
    title: "Cúbica entre un trinomio sin raíces",
    level: "medio",
    lesson: 4,
    kind: RACIONALES,
    source: hoja(7),
    statement: r`Calcula $$\int \frac{x^3 - x}{x^2 + 4x + 13}\,dx.$$`,
    steps: [
      s(r`\frac{x^3 - x}{x^2 + 4x + 13} = x - 4 + \frac{2x + 52}{x^2 + 4x + 13}`, "Arriba hay más grado: dividimos los polinomios."),
      s(r`\frac{2x + 52}{x^2 + 4x + 13} = \frac{2x + 4}{x^2 + 4x + 13} + \frac{48}{(x + 2)^2 + 9}`, "Separamos la derivada del denominador y completamos el cuadrado en el resto."),
      s(r`\frac{x^2}{2} - 4x + \ln(x^2 + 4x + 13) + 16\operatorname{arctg}\frac{x + 2}{3} + c`, "Sale un logaritmo y una arcotangente: 48 entre 3 da 16."),
    ],
    answer: "x²/2 − 4x + ln(x² + 4x + 13) + 16 arctg((x + 2)/3) + c",
    answerTex: r`\tfrac{x^2}{2} - 4x + \ln(x^2 + 4x + 13) + 16\operatorname{arctg}\tfrac{x + 2}{3}`,
  },
  {
    title: "Raíz doble en x = 0",
    level: "medio",
    lesson: 4,
    kind: RACIONALES,
    source: hoja(7),
    statement: r`Calcula $$\int \frac{x^2 + 1}{x^4 - x^2}\,dx.$$`,
    steps: [
      s(r`x^4 - x^2 = x^2(x - 1)(x + 1)`, "Factorizamos: 0 es raíz doble y ±1, simples."),
      s(r`\frac{x^2 + 1}{x^2(x - 1)(x + 1)} = -\frac{1}{x^2} + \frac{1}{x - 1} - \frac{1}{x + 1}`, "Buscamos las fracciones simples dando a x los valores 0, 1 y −1; la de 1/x sale 0."),
      s(r`\frac{1}{x} + \ln\left|\frac{x - 1}{x + 1}\right| + c`, "Integramos y juntamos los dos logaritmos."),
    ],
    answer: "1/x + ln|(x − 1)/(x + 1)| + c",
    answerTex: r`\tfrac{1}{x} + \ln\left|\tfrac{x - 1}{x + 1}\right|`,
  },
  {
    title: "Dos factores cuadráticos sin raíces",
    level: "medio",
    lesson: 4,
    kind: RACIONALES,
    source: hoja(7),
    statement: r`Calcula $$\int \frac{x + 1}{(x^2 + 1)(x^2 + 4)}\,dx.$$`,
    steps: [
      s(r`\frac{1}{(x^2 + 1)(x^2 + 4)} = \frac{1}{3}\left(\frac{1}{x^2 + 1} - \frac{1}{x^2 + 4}\right)`, "Restamos las dos fracciones: la diferencia de denominadores es 3."),
      s(r`\frac{1}{3}\left(\frac{x + 1}{x^2 + 1} - \frac{x + 1}{x^2 + 4}\right)`, "Multiplicamos por x + 1 y cada fracción da un logaritmo y una arcotangente."),
      s(r`\frac{1}{6}\ln\frac{x^2 + 1}{x^2 + 4} + \frac{1}{3}\operatorname{arctg}x - \frac{1}{6}\operatorname{arctg}\frac{x}{2} + c`, "Integramos y juntamos los logaritmos."),
    ],
    answer: "(1/6) ln((x² + 1)/(x² + 4)) + arctg x/3 − arctg(x/2)/6 + c",
    answerTex: r`\tfrac{1}{6}\ln\tfrac{x^2 + 1}{x^2 + 4} + \tfrac{1}{3}\operatorname{arctg}x - \tfrac{1}{6}\operatorname{arctg}\tfrac{x}{2}`,
  },
  {
    title: "Fórmula de reducción para 1/(x² + a²)ⁿ",
    level: "reto",
    lesson: 4,
    kind: RACIONALES,
    source: hoja(5),
    statement: r`Sea $\displaystyle I_n = \int \frac{dx}{(x^2 + a^2)^n}$. a) Obtén la fórmula de reducción $$I_n = \frac{1}{a^2}\left[\frac{x}{2(n - 1)(x^2 + a^2)^{n - 1}} + \frac{2n - 3}{2n - 2}I_{n - 1}\right],\quad n \ge 2.$$ b) Calcula $\displaystyle\int \frac{dx}{(x^2 + 2x + 5)^3}$.`,
    steps: [
      s(r`I_{n - 1} = \frac{x}{(x^2 + a^2)^{n - 1}} + 2(n - 1)\int \frac{x^2\,dx}{(x^2 + a^2)^n}`, "Hacemos partes en I con n − 1: derivamos la potencia y dx se integra a x.", "a) Fórmula de reducción"),
      s(r`\frac{x^2}{(x^2 + a^2)^n} = \frac{1}{(x^2 + a^2)^{n - 1}} - \frac{a^2}{(x^2 + a^2)^n} \Rightarrow I_{n - 1} = \frac{x}{(x^2 + a^2)^{n - 1}} + 2(n - 1)\left(I_{n - 1} - a^2 I_n\right)`, "Escribimos x² como (x² + a²) − a² y despejamos I con n."),
      s(r`x^2 + 2x + 5 = (x + 1)^2 + 4:\quad u = x + 1,\ a = 2`, "Completamos el cuadrado: queda la forma de la fórmula.", "b) Con n = 3"),
      s(r`I_1 = \tfrac{1}{2}\operatorname{arctg}\tfrac{u}{2},\quad I_2 = \frac{u}{8(u^2 + 4)} + \frac{1}{16}\operatorname{arctg}\frac{u}{2}`, "Empezamos por I con n = 1, que es una arcotangente, y aplicamos la fórmula con n = 2."),
      s(r`I_3 = \frac{u}{16(u^2 + 4)^2} + \frac{3u}{128(u^2 + 4)} + \frac{3}{256}\operatorname{arctg}\frac{u}{2} + c,\quad u = x + 1`, "La aplicamos otra vez con n = 3."),
    ],
    answer: "u/(16(u² + 4)²) + 3u/(128(u² + 4)) + (3/256) arctg(u/2) + c, con u = x + 1",
    answerTex: r`\tfrac{u}{16(u^2 + 4)^2} + \tfrac{3u}{128(u^2 + 4)} + \tfrac{3}{256}\operatorname{arctg}\tfrac{u}{2}`,
  },

  // ── Integral definida y teorema fundamental ────────────────────────────
  {
    title: "Una función que no es integrable",
    level: "medio",
    lesson: 5,
    kind: DEFINIDA,
    source: hoja(9),
    statement: r`Dada la función $$f(x) = \begin{cases} 1 & \text{si } x \in \mathbb{Q} \\ 2 & \text{si } x \notin \mathbb{Q} \end{cases},$$ estudia la existencia de la integral de Riemann $\displaystyle\int_0^3 f(x)\,dx$.`,
    steps: [
      s(r`m_i = 1,\quad M_i = 2\ \text{en cada}\ [x_{i - 1};\ x_i]`, "En cualquier trozo, por pequeño que sea, hay racionales e irracionales."),
      s(r`s(f, P) = \sum 1\cdot\Delta x_i = 3,\quad S(f, P) = \sum 2\cdot\Delta x_i = 6`, "Sumamos: las longitudes de los trozos dan 3."),
      s(r`\sup s = 3 \ne 6 = \inf S`, "Las sumas no se acercan al afinar la partición: no es integrable Riemann."),
    ],
    answer: "No es integrable: s(f, P) = 3 y S(f, P) = 6 para toda partición",
    answerTex: r`s = 3 \ne 6 = S`,
  },
  {
    title: "La integral de la exponencial con la definición",
    level: "medio",
    lesson: 5,
    kind: DEFINIDA,
    source: hoja(10),
    statement: r`Calcula usando la definición (con sumas de Riemann) $\displaystyle\int_0^1 e^x\,dx$.`,
    steps: [
      s(r`x_i = \frac{i}{n},\quad S_n = \frac{1}{n}\sum_{i = 1}^{n} e^{i/n}`, "Partimos [0; 1] en n trozos iguales y tomamos el extremo derecho de cada uno."),
      s(r`\sum_{i = 1}^{n} e^{i/n} = e^{1/n}\,\frac{e - 1}{e^{1/n} - 1}`, "Es una suma geométrica de razón e elevado a 1/n."),
      s(r`S_n = (e - 1)\,e^{1/n}\,\frac{1/n}{e^{1/n} - 1} \to (e - 1)\cdot 1\cdot 1 = e - 1`, "Hacemos crecer n: e^(1/n) − 1 se comporta como 1/n."),
    ],
    answer: "e − 1",
    answerTex: r`e - 1`,
  },
  {
    title: "ln(1 + x²): exacta, con la tangente y con una suma superior",
    level: "reto",
    lesson: 7,
    kind: DEFINIDA,
    source: EXAMEN,
    statement: r`Sea $\displaystyle I = \int_0^1 \ln(1 + x^2)\,dx$. a) Calcula $I$ de forma exacta. b) Aproxímala usando la recta tangente a $f(x) = \ln(1 + x)$ en $(0;\ 0)$. c) Usa el resto de Lagrange para estimar el error. d) Define una partición de $[0;\ 1]$ de 4 puntos equiespaciados y aproxima $I$ con la suma superior.`,
    steps: [
      s(r`I = \Big[x\ln(1 + x^2)\Big]_0^1 - \int_0^1 \frac{2x^2}{1 + x^2}\,dx = \ln 2 - 2\int_0^1 \left(1 - \frac{1}{1 + x^2}\right)dx`, "Hacemos partes: derivamos el logaritmo y dx se integra a x.", "a) Valor exacto"),
      s(r`I = \ln 2 - 2 + \frac{\pi}{2} \approx 0{,}2639`, "La última integral es 1 menos la arcotangente entre 0 y 1."),
      s(r`\ln(1 + u) \approx u \Rightarrow \ln(1 + x^2) \approx x^2,\quad I \approx \int_0^1 x^2\,dx = \frac{1}{3}`, "La tangente a ln(1 + u) en 0 es la recta y = u; ponemos u = x².", "b) Con la recta tangente"),
      s(r`|R| = \frac{u^2}{2(1 + c)^2} \le \frac{x^4}{2} \Rightarrow |E| \le \int_0^1 \frac{x^4}{2}\,dx = \frac{1}{10}`, "El resto de orden 1 lleva la derivada segunda, −1/(1 + c)², en un c entre 0 y u.", "c) Error"),
      s(r`P = \left\{0;\ \tfrac{1}{3};\ \tfrac{2}{3};\ 1\right\}:\quad S = \frac{1}{3}\left(\ln\frac{10}{9} + \ln\frac{13}{9} + \ln 2\right) \approx 0{,}3887`, "f es creciente: en cada trozo el máximo está en el extremo derecho.", "d) Suma superior"),
    ],
    answer: "a) ln 2 − 2 + π/2 ≈ 0,2639; b) 1/3; c) error ≤ 1/10; d) S ≈ 0,3887",
    answerTex: r`I = \ln 2 - 2 + \tfrac{\pi}{2};\ \tfrac{1}{3};\ |E| \le \tfrac{1}{10};\ S \approx 0{,}3887`,
  },
  {
    title: "Derivar integrales con límites variables",
    level: "medio",
    lesson: 7,
    kind: DEFINIDA,
    source: hoja(11),
    statement: r`Calcula las derivadas de a) $\displaystyle F(x) = \int_{4x}^{x^2} \operatorname{arctg}t\,dt$; b) $\displaystyle F(x) = \int_1^{x^2} \cos(t^3)\,dt$; c) $\displaystyle F(x) = \int_{\cos(x^2)}^{x^3} \sqrt{t}\,dt$.`,
    steps: [
      s(r`F'(x) = \operatorname{arctg}(x^2)\cdot 2x - \operatorname{arctg}(4x)\cdot 4`, "Teorema fundamental y regla de la cadena: f en el límite de arriba por su derivada, menos lo mismo con el de abajo.", "a)"),
      s(r`F'(x) = \cos\big((x^2)^3\big)\cdot 2x = 2x\cos(x^6)`, "El límite de abajo es constante: solo cuenta el de arriba.", "b)"),
      s(r`F'(x) = \sqrt{x^3}\cdot 3x^2 - \sqrt{\cos(x^2)}\cdot\big(-2x\operatorname{sen}(x^2)\big)`, "Igual que en a), con la derivada de cos(x²), que es −2x sen(x²).", "c)"),
    ],
    answer: "a) 2x arctg(x²) − 4 arctg(4x); b) 2x cos(x⁶); c) 3x²√(x³) + 2x sen(x²)√(cos(x²))",
    answerTex: r`2x\operatorname{arctg}x^2 - 4\operatorname{arctg}4x;\ 2x\cos x^6;\ 3x^2\sqrt{x^3} + 2x\operatorname{sen}(x^2)\sqrt{\cos x^2}`,
  },
  {
    title: "Dos límites con una integral",
    level: "medio",
    lesson: 7,
    kind: DEFINIDA,
    source: hoja(12),
    statement: r`Calcula a) $\displaystyle\lim_{x \to +\infty} \frac{\int_0^x (\operatorname{arctg}z)^2\,dz}{\sqrt{x^2 + 1}}$; b) $\displaystyle\lim_{x \to 0} \frac{\int_0^{x^2} \operatorname{sen}\sqrt{z}\,dz}{x^3}$.`,
    steps: [
      s(r`\frac{\infty}{\infty}:\quad \lim_{x \to +\infty} \frac{(\operatorname{arctg}x)^2}{x/\sqrt{x^2 + 1}} = \frac{(\pi/2)^2}{1} = \frac{\pi^2}{4}`, "Es infinito entre infinito: derivamos arriba, con el teorema fundamental, y abajo.", "a) En el infinito"),
      s(r`\frac{0}{0}:\quad \lim_{x \to 0} \frac{\operatorname{sen}\sqrt{x^2}\cdot 2x}{3x^2} = \lim_{x \to 0} \frac{2\operatorname{sen}|x|}{3x}`, "Es 0 entre 0: derivamos arriba y abajo. Ojo: la raíz de x² es |x|.", "b) En 0"),
      s(r`x \to 0^+:\ \frac{2}{3};\qquad x \to 0^-:\ -\frac{2}{3}`, "Los laterales son distintos: el límite no existe."),
    ],
    answer: "a) π²/4; b) no existe (2/3 por la derecha y −2/3 por la izquierda)",
    answerTex: r`\tfrac{\pi^2}{4};\ \text{b) no existe}`,
  },
  {
    title: "Una integral entre −x y x que no cambia",
    level: "medio",
    lesson: 7,
    kind: DEFINIDA,
    source: EXAMEN,
    statement: r`Sea $\displaystyle F(x) = \int_{-x}^{x} \frac{s}{1 + s^4}\,ds$. a) Calcula $\displaystyle\int \frac{s}{1 + s^4}\,ds$. b) Calcula $F(1)$. c) Comprueba que $F$ es constante sin calcular la integral. d) Comprueba que $\displaystyle\frac{1}{2!}\int_0^x (x - t)^2 e^t\,dt = e^x - \left[1 + \frac{x}{1!} + \frac{x^2}{2!}\right]$ y úsalo para justificar que ese es el resto de Taylor de orden 2 de $e^x$ en el origen.`,
    steps: [
      s(r`u = s^2,\ du = 2s\,ds:\quad \int \frac{s\,ds}{1 + s^4} = \frac{1}{2}\int \frac{du}{1 + u^2} = \frac{1}{2}\operatorname{arctg}(s^2) + c`, "El s⁴ es (s²)² y arriba está la derivada de s², salvo un 2.", "a) Primitiva"),
      s(r`F(1) = \frac{1}{2}\left(\operatorname{arctg}1 - \operatorname{arctg}1\right) = 0`, "Aplicamos Barrow: (−1)² y 1² dan lo mismo.", "b) F(1)"),
      s(r`F'(x) = \frac{x}{1 + x^4} - \frac{-x}{1 + x^4}\cdot(-1) = 0 \Rightarrow F(x) = F(0) = 0`, "Derivamos con el teorema fundamental: los dos términos se anulan.", "c) F es constante"),
      s(r`\int_0^x (x - t)^2 e^t\,dt = -x^2 + 2\int_0^x (x - t)e^t\,dt = 2e^x - 2 - 2x - x^2`, "Hacemos partes dos veces, derivando la potencia de x − t.", "d) Resto de Taylor"),
      s(r`\frac{1}{2!}\int_0^x (x - t)^2 e^t\,dt = e^x - P_2(x) = R_2(x)`, "Dividimos entre 2: es e^x menos su polinomio de orden 2, que es justo el resto."),
    ],
    answer: "a) arctg(s²)/2 + c; b) F(1) = 0; c) F′ = 0, F = 0; d) R₂(x) = e^x − P₂(x)",
    answerTex: r`\tfrac{1}{2}\operatorname{arctg}s^2;\ F(1) = 0;\ F' = 0`,
  },
  {
    title: "La arcotangente: exacta y con Maclaurin",
    level: "medio",
    lesson: 7,
    kind: DEFINIDA,
    source: hoja(13),
    statement: r`Sea $\displaystyle I = \int_0^1 \operatorname{arctg}x\,dx$. a) Calcula $I$ de forma exacta. b) Aproxímala con el polinomio de Maclaurin de orden 3 de $\operatorname{arctg}x$. c) Estima el error que se comete.`,
    steps: [
      s(r`I = \Big[x\operatorname{arctg}x\Big]_0^1 - \int_0^1 \frac{x\,dx}{1 + x^2} = \frac{\pi}{4} - \frac{\ln 2}{2} \approx 0{,}4388`, "Hacemos partes con u = arctg x y dv = dx.", "a) Valor exacto"),
      s(r`\operatorname{arctg}x \approx x - \frac{x^3}{3} \Rightarrow I \approx \int_0^1 \left(x - \frac{x^3}{3}\right)dx = \frac{5}{12} \approx 0{,}4167`, "Integramos el polinomio en vez de la función.", "b) Con Maclaurin"),
      s(r`\frac{1}{1 + t^2} = 1 - t^2 + \frac{t^4}{1 + t^2} \Rightarrow \operatorname{arctg}x - x + \frac{x^3}{3} = \int_0^x \frac{t^4}{1 + t^2}\,dt \le \frac{x^5}{5}`, "Escribimos el resto como integral: arctg es la integral de 1/(1 + t²).", "c) Error"),
      s(r`|E| \le \int_0^1 \frac{x^5}{5}\,dx = \frac{1}{30} \approx 0{,}033`, "Integramos la cota entre 0 y 1; el error real, 0,022, cabe."),
    ],
    answer: "a) π/4 − ln 2/2 ≈ 0,4388; b) 5/12 ≈ 0,4167; c) error ≤ 1/30",
    answerTex: r`\tfrac{\pi}{4} - \tfrac{\ln 2}{2};\ \tfrac{5}{12};\ |E| \le \tfrac{1}{30}`,
  },
  {
    title: "Concentración promedio en cuatro horas",
    level: "basico",
    lesson: 6,
    kind: DEFINIDA,
    source: EXAMEN,
    statement: r`La concentración de una sustancia en un líquido sigue $$C(t) = 100\,\frac{t}{t^2 + 1},\quad t \ge 0,$$ en mg/l, con $t$ en horas. ¿Cuál es la concentración promedio en el intervalo $[0;\ 4]$?`,
    steps: [
      s(r`\bar{C} = \frac{1}{4 - 0}\int_0^4 \frac{100t}{t^2 + 1}\,dt`, "El promedio es la integral dividida entre la longitud del intervalo."),
      s(r`\int_0^4 \frac{100t}{t^2 + 1}\,dt = 50\Big[\ln(t^2 + 1)\Big]_0^4 = 50\ln 17`, "Arriba está la derivada de t² + 1, salvo un 2: es un logaritmo."),
      s(r`\bar{C} = \frac{50\ln 17}{4} = 12{,}5\ln 17 \approx 35{,}4\ \text{mg/l}`, "Dividimos entre 4."),
    ],
    answer: "12,5 ln 17 ≈ 35,4 mg/l",
    answerTex: r`\bar{C} = 12{,}5\ln 17 \approx 35{,}4`,
  },

  // ── Impropias ──────────────────────────────────────────────────────────
  {
    title: "Carácter de tres impropias hasta el infinito",
    level: "medio",
    lesson: 8,
    kind: IMPROPIAS,
    source: hoja(14),
    statement: r`Estudia el carácter de a) $\displaystyle\int_1^{+\infty} \frac{dx}{x^2(1 + e^x)}$; b) $\displaystyle\int_1^{+\infty} \frac{x + 1}{\sqrt{x^3}}\,dx$; c) $\displaystyle\int_1^{+\infty} \frac{dx}{x + \operatorname{sen}^2 x}$.`,
    steps: [
      s(r`0 < \frac{1}{x^2(1 + e^x)} \le \frac{1}{x^2},\quad \int_1^{+\infty} \frac{dx}{x^2}\ \text{converge}`, "Comparamos: queda por debajo de 1/x², con exponente 2 > 1.", "a) Comparación"),
      s(r`\frac{x + 1}{x^{3/2}} \sim \frac{1}{x^{1/2}},\quad \frac{1}{2} \le 1 \Rightarrow \text{diverge}`, "En el infinito manda x arriba: se comporta como 1/√x.", "b) Paso al límite"),
      s(r`\lim_{x \to +\infty} \frac{1/(x + \operatorname{sen}^2 x)}{1/x} = 1 \Rightarrow \text{diverge como}\ \int_1^{+\infty} \frac{dx}{x}`, "El seno al cuadrado está acotado: frente a x no cuenta.", "c) Paso al límite"),
    ],
    answer: "a) converge; b) diverge; c) diverge",
    answerTex: r`\text{a) conv.;\ b) div.;\ c) div.}`,
  },
  {
    title: "Impropias de segunda especie: x ln x y una raíz",
    level: "medio",
    lesson: 9,
    kind: IMPROPIAS,
    source: hoja(15),
    statement: r`Estudia el carácter de a) $\displaystyle\int_0^{1/2} \frac{dx}{x\ln x}$; b) $\displaystyle\int_0^2 \frac{dx}{\sqrt{|1 - x^2|}}$.`,
    steps: [
      s(r`\int_\varepsilon^{1/2} \frac{dx}{x\ln x} = \Big[\ln|\ln x|\Big]_\varepsilon^{1/2} = \ln(\ln 2) - \ln|\ln\varepsilon| \to -\infty`, "El problema está en 0: tenemos la primitiva y hacemos el límite.", "a) Con la primitiva"),
      s(r`\frac{1}{\sqrt{|1 - x^2|}} = \frac{1}{\sqrt{|1 - x|}\sqrt{1 + x}} \sim \frac{1}{\sqrt{2}\,|1 - x|^{1/2}}`, "El único problema está en x = 1: factorizamos y vemos cómo se comporta cerca.", "b) Por comparación"),
      s(r`\frac{1}{2} < 1 \Rightarrow \text{converge a cada lado de}\ x = 1`, "Exponente menor que 1 en una de segunda especie: converge."),
    ],
    answer: "a) diverge; b) converge",
    answerTex: r`\text{a) div.;\ b) conv.}`,
  },

  // ── Áreas y volúmenes ──────────────────────────────────────────────────
  {
    title: "Área de un periodo del seno",
    level: "basico",
    lesson: 10,
    kind: APLICACIONES,
    source: hoja(16),
    statement: r`Calcula el área limitada por la sinusoide $y = \operatorname{sen}x$ y el eje $x$ para $x \in [0;\ 2\pi]$.`,
    steps: [
      s(r`A = \int_0^{\pi} \operatorname{sen}x\,dx + \int_{\pi}^{2\pi} (-\operatorname{sen}x)\,dx`, "Entre π y 2π el seno es negativo: el área es la integral con el signo cambiado."),
      conFigura(s(r`A = \Big[-\cos x\Big]_0^{\pi} + \Big[\cos x\Big]_{\pi}^{2\pi} = 2 + 2 = 4`, "Cada arco aporta 2.")),
    ],
    answer: "4 u²",
    answerTex: r`A = 4`,
  },
  {
    title: "Área común a dos círculos",
    level: "medio",
    lesson: 10,
    kind: APLICACIONES,
    source: hoja(17),
    statement: r`Calcula el área común a los círculos $x^2 + y^2 = 9$ y $(x - 3)^2 + y^2 = 9$.`,
    steps: [
      s(r`x^2 = (x - 3)^2 \Rightarrow x = \frac{3}{2}`, "Igualamos y² en las dos ecuaciones: se cortan en x = 3/2."),
      conFigura(s(r`A = 4\int_{3/2}^{3} \sqrt{9 - x^2}\,dx`, "Por simetría basta un cuarto: el trozo del primer círculo a la derecha de 3/2, por encima del eje.")),
      s(r`x = 3\operatorname{sen}\theta:\quad 4\int_{\pi/6}^{\pi/2} 9\cos^2\theta\,d\theta = 6\pi - \frac{9\sqrt{3}}{2} \approx 11{,}06`, "Con x = 3 sen θ la raíz es 3 cos θ; bajamos el grado del coseno al cuadrado."),
    ],
    answer: "6π − 9√3/2 ≈ 11,06 u²",
    answerTex: r`A = 6\pi - \tfrac{9\sqrt{3}}{2}`,
  },
  {
    title: "Área entre dos curvas que se van al infinito",
    level: "medio",
    lesson: 10,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Calcula el área de la región delimitada por las gráficas de $$f(x) = \frac{1}{\sqrt{1 - x^2}},\qquad g(x) = \frac{x}{\sqrt{1 - x^2}},$$ definidas en el intervalo $(-1;\ 1)$.`,
    steps: [
      s(r`f(x) - g(x) = \frac{1 - x}{\sqrt{1 - x^2}} > 0\ \text{en}\ (-1;\ 1)`, "Vemos cuál va por encima: f, porque 1 − x es positivo."),
      conFigura(s(r`A = \int_{-1}^{1} \frac{dx}{\sqrt{1 - x^2}} - \int_{-1}^{1} \frac{x\,dx}{\sqrt{1 - x^2}}`, "Es impropia en los dos extremos: separamos en dos integrales.")),
      s(r`\Big[\operatorname{arcsen}x\Big]_{-1}^{1} + \Big[\sqrt{1 - x^2}\Big]_{-1}^{1} = \pi + 0 = \pi`, "La primera es un arcoseno y la segunda, la raíz; las dos convergen."),
    ],
    answer: "π u²",
    answerTex: r`A = \pi`,
  },
  {
    title: "Seno y coseno hasta π/4: área y volumen alrededor de OY",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: EXAMEN,
    statement: r`Se considera la región $R$ limitada por las gráficas de $f_1(x) = \operatorname{sen}x$ y $f_2(x) = \cos x$, con $x \in [0;\ \pi/4]$. a) Haz un esbozo de $R$. b) Calcula su área. c) Calcula el volumen del sólido generado al girar $R$ alrededor del eje $OY$.`,
    steps: [
      conFigura(s(r`\cos x \ge \operatorname{sen}x\ \text{en}\ [0;\ \pi/4],\ \text{iguales en}\ x = \frac{\pi}{4}`, "El coseno va por encima y se cortan al final del intervalo.", "a) Esbozo")),
      s(r`A = \int_0^{\pi/4} (\cos x - \operatorname{sen}x)\,dx = \Big[\operatorname{sen}x + \cos x\Big]_0^{\pi/4} = \sqrt{2} - 1`, "Integramos la de arriba menos la de abajo.", "b) Área"),
      s(r`V = 2\pi\int_0^{\pi/4} x(\cos x - \operatorname{sen}x)\,dx`, "Giramos alrededor de OY: usamos tubos de radio x y altura cos x − sen x.", "c) Volumen"),
      s(r`V = 2\pi\Big[x(\operatorname{sen}x + \cos x) + \cos x - \operatorname{sen}x\Big]_0^{\pi/4} = \frac{\sqrt{2}}{2}\pi^2 - 2\pi \approx 0{,}696`, "Hacemos partes con u = x y evaluamos."),
    ],
    answer: "b) √2 − 1 u²; c) (√2/2)π² − 2π ≈ 0,696 u³",
    answerTex: r`A = \sqrt{2} - 1;\ V = \tfrac{\sqrt{2}}{2}\pi^2 - 2\pi`,
  },
  {
    title: "Volumen al girar una catenaria",
    level: "medio",
    lesson: 11,
    kind: APLICACIONES,
    source: hoja(18),
    statement: r`Calcula el volumen del cuerpo engendrado por la rotación de la catenaria $y = a\cosh(x/a)$ alrededor del eje $OX$, desde $x = 0$ hasta $x = b$.`,
    steps: [
      s(r`V = \pi\int_0^b a^2\cosh^2\frac{x}{a}\,dx`, "Por discos: el radio de cada disco es la altura de la curva."),
      s(r`\cosh^2 u = \frac{1 + \cosh 2u}{2}`, "Bajamos el grado, como con el coseno."),
      s(r`V = \frac{\pi a^2}{2}\left[x + \frac{a}{2}\operatorname{senh}\frac{2x}{a}\right]_0^b = \frac{\pi a^2}{2}\left(b + \frac{a}{2}\operatorname{senh}\frac{2b}{a}\right)`, "Integramos y evaluamos entre 0 y b."),
    ],
    answer: "V = (πa²/2)(b + (a/2) senh(2b/a))",
    answerTex: r`V = \tfrac{\pi a^2}{2}\left(b + \tfrac{a}{2}\operatorname{senh}\tfrac{2b}{a}\right)`,
  },
  {
    title: "Volumen de un toro",
    level: "reto",
    lesson: 11,
    kind: APLICACIONES,
    source: hoja(19),
    statement: r`Calcula el volumen del cuerpo engendrado al girar un círculo de radio $a$ alrededor de un eje situado en su plano que dista $b$ de su centro ($b > a$).`,
    steps: [
      s(r`(x - b)^2 + y^2 = a^2,\quad \text{eje}\ OY:\quad V = 2\pi\int_{b - a}^{b + a} x\cdot 2\sqrt{a^2 - (x - b)^2}\,dx`, "Ponemos el centro en (b; 0) y giramos alrededor de OY con tubos: radio x y altura la cuerda del círculo."),
      s(r`u = x - b:\quad V = 4\pi\int_{-a}^{a} (u + b)\sqrt{a^2 - u^2}\,du`, "Centramos con u = x − b."),
      s(r`\int_{-a}^{a} u\sqrt{a^2 - u^2}\,du = 0,\quad \int_{-a}^{a} \sqrt{a^2 - u^2}\,du = \frac{\pi a^2}{2} \Rightarrow V = 2\pi^2 a^2 b`, "La parte con u es impar y se anula; la otra es el área de medio círculo."),
    ],
    answer: "V = 2π²a²b",
    answerTex: r`V = 2\pi^2 a^2 b`,
  },
];

// ── Figuras (graficador de Cálculo) ──────────────────────────────────────

/** Los dos arcos del seno entre 0 y 2π, los dos con área positiva. */
function SenoFig() {
  return (
    <Grafica
      label="Área entre el seno y el eje x de 0 a 2π: un arco por encima y otro por debajo"
      vista={{ xMin: -0.4, xMax: 6.9, yMin: -1.4, yMax: 1.4 }}
      xMarcas={[{ v: Math.PI, label: "π" }, { v: 2 * Math.PI, label: "2π" }]}
      yMarcas={[{ v: 1, label: "1" }, { v: -1, label: "−1" }]}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={Math.sin} a={0} b={Math.PI} color={CAL.ok} />
          <AreaEntre e={e} f={Math.sin} a={Math.PI} b={2 * Math.PI} color={CAL.p} />
          <Curva e={e} f={Math.sin} from={0} to={2 * Math.PI} />
        </>
      )}
    </Grafica>
  );
}

const arriba1 = (x: number) => Math.sqrt(Math.max(0, 9 - x * x));
const arriba2 = (x: number) => Math.sqrt(Math.max(0, 9 - (x - 3) ** 2));

/** Los dos círculos de radio 3 y la lente común. */
function CirculosFig() {
  const lente = (x: number) => Math.min(arriba1(x), arriba2(x));
  return (
    <Grafica
      label="Círculos de radio 3 centrados en 0 y en 3, con la zona común sombreada"
      vista={{ xMin: -3.9, xMax: 6.9, yMin: -3.6, yMax: 3.6 }}
      xMarcas={[{ v: 1.5, label: "3/2" }, { v: 3, label: "3" }]}
      yMarcas={[{ v: 3, label: "3" }]}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={lente} g={(x) => -lente(x)} a={0} b={3} color={CAL.ok} opacity={0.24} samples={240} />
          <Curva e={e} f={arriba1} from={-3} to={3} />
          <Curva e={e} f={(x) => -arriba1(x)} from={-3} to={3} />
          <Curva e={e} f={arriba2} from={0} to={6} color={CAL.g} />
          <Curva e={e} f={(x) => -arriba2(x)} from={0} to={6} color={CAL.g} />
          <Vertical e={e} x={1.5} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

/** 1/√(1 − x²) por encima de x/√(1 − x²) en (−1; 1). */
function DosAsintotasFig() {
  const f = (x: number) => 1 / Math.sqrt(1 - x * x);
  const g = (x: number) => x / Math.sqrt(1 - x * x);
  return (
    <Grafica
      label="Las curvas 1 entre raíz de 1 − x² y x entre raíz de 1 − x², con la región entre ellas"
      vista={{ xMin: -1.4, xMax: 1.4, yMin: -4, yMax: 5 }}
      xMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]}
      yMarcas={[{ v: 1, label: "1" }]}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={f} g={g} a={-0.999} b={0.999} color={CAL.ok} samples={320} />
          <Curva e={e} f={f} from={-0.995} to={0.995} />
          <Curva e={e} f={g} from={-0.995} to={0.995} color={CAL.g} />
          <Vertical e={e} x={-1} />
          <Vertical e={e} x={1} />
        </>
      )}
    </Grafica>
  );
}

/** Región entre el coseno y el seno en [0; π/4]. */
function SenoCosenoFig() {
  return (
    <Grafica
      label="Región entre coseno, arriba, y seno, abajo, de 0 a π/4"
      vista={{ xMin: -0.15, xMax: 1.3, yMin: -0.12, yMax: 1.2 }}
      xMarcas={[{ v: Math.PI / 4, label: "π/4" }]}
      yMarcas={[{ v: 1, label: "1" }, { v: Math.SQRT1_2, label: "√2/2" }]}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={Math.cos} g={Math.sin} a={0} b={Math.PI / 4} color={CAL.ok} opacity={0.24} />
          <Curva e={e} f={Math.cos} from={0} to={1.25} />
          <Curva e={e} f={Math.sin} from={0} to={1.25} color={CAL.g} />
          <Vertical e={e} x={Math.PI / 4} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

/** Dibujo de cada ejercicio de examen, por su posición en `EXERCISES_EXAMEN`. */
export const FIGURES_EXAMEN: Record<number, ExerciseFigure> = {
  22: SenoFig,
  23: CirculosFig,
  24: DosAsintotasFig,
  25: SenoCosenoFig,
};
