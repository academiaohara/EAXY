"use client";

import type { ExerciseFigure, ExerciseSpec, ExerciseStep } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Grafica, Punto, Recta, Rotulo } from "../../uni-calc/grafica";
import { Niveles, Region } from "../../uni-calc/superficie";

/**
 * University; Cálculo; Tema 4: problemas de la hoja de problemas de la asignatura, con su enunciado. Van detrás de los
 * ejercicios propios de `VariasVariablesEjercicios.tsx`, con los mismos tipos (`kind`). En `source` solo se dice que es
 * de la hoja, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

const LIMITES = "Límites y continuidad";
const DERIVADAS = "Derivadas y plano tangente";
const GRADIENTE = "Gradiente y regla de la cadena";
const LIBRES = "Extremos libres y absolutos";
const LAGRANGE = "Extremos condicionados";

const hoja = (n: number) => `Hoja de problemas; ${n}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });
/** Paso que dibuja la figura del ejercicio, animada desde el principio. */
const conFigura = (step: ExerciseStep): ExerciseStep => ({ ...step, fig: { from: 0 } });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  // ── Límites y continuidad ──────────────────────────────────────────────
  {
    title: "Un cociente sin límite en el origen",
    level: "basico",
    lesson: 2,
    kind: LIMITES,
    source: hoja(1),
    statement: r`Comprueba que $$f(x, y) = \frac{x^2 + 2y^2}{x^2 - 3y^2}$$ no tiene límite en el punto $(0;\ 0)$.`,
    steps: [
      s(r`y = mx:\quad f(x, mx) = \frac{x^2(1 + 2m^2)}{x^2(1 - 3m^2)} = \frac{1 + 2m^2}{1 - 3m^2}`, "Nos acercamos por rectas y = mx: la x se va."),
      s(r`m = 0:\ 1;\qquad m = 1:\ -\frac{3}{2}`, "El valor depende de la recta: el límite no existe."),
    ],
    answer: "No existe: por y = mx el límite vale (1 + 2m²)/(1 − 3m²)",
    answerTex: r`\frac{1 + 2m^2}{1 - 3m^2}\ \text{depende de}\ m`,
  },
  {
    title: "Un límite que sale con polares",
    level: "medio",
    lesson: 2,
    kind: LIMITES,
    source: hoja(2),
    statement: r`Estudia el límite en el origen de $$f(x, y) = \begin{cases} \dfrac{x^2y^3}{x^4 + y^4} & \text{si } (x, y) \ne (0, 0) \\ 0 & \text{si } (x, y) = (0, 0) \end{cases}.$$`,
    steps: [
      s(r`x = r\cos\theta,\ y = r\operatorname{sen}\theta:\quad f = r\,\frac{\cos^2\theta\operatorname{sen}^3\theta}{\cos^4\theta + \operatorname{sen}^4\theta}`, "Pasamos a polares: arriba hay grado 5 y abajo 4, sobra una r."),
      s(r`\cos^4\theta + \operatorname{sen}^4\theta \ge \frac{1}{2} \Rightarrow |f| \le 2r`, "Acotamos la parte del ángulo: el denominador nunca baja de 1/2."),
      s(r`2r \to 0 \Rightarrow \lim_{(x, y) \to (0, 0)} f(x, y) = 0 = f(0, 0)`, "La cota no depende del ángulo y tiende a 0: el límite es 0 y f es continua en el origen."),
    ],
    answer: "El límite es 0 (y coincide con f(0, 0))",
    answerTex: r`\lim f = 0`,
  },
  {
    title: "Un límite con un seno y un logaritmo",
    level: "medio",
    lesson: 2,
    kind: LIMITES,
    source: hoja(3),
    statement: r`Calcula el límite en el origen de $$f(x, y) = \frac{x^2 + y^2 + \ln(1 + x^2y)}{\operatorname{sen}(x^2 + y^2)}.$$`,
    steps: [
      s(r`\operatorname{sen}(x^2 + y^2) \sim x^2 + y^2,\quad \ln(1 + x^2y) \sim x^2y`, "Cambiamos el seno y el logaritmo por sus infinitésimos."),
      s(r`\frac{x^2 + y^2 + x^2y}{x^2 + y^2} = 1 + \frac{x^2y}{x^2 + y^2}`, "Separamos la fracción."),
      s(r`\left|\frac{x^2y}{x^2 + y^2}\right| \le |y| \to 0 \Rightarrow \lim f = 1`, "x² entre x² + y² es como mucho 1: queda |y|, que va a 0."),
    ],
    answer: "1",
    answerTex: r`\lim f = 1`,
  },
  {
    title: "Continuidad fuera de una circunferencia",
    level: "medio",
    lesson: 2,
    kind: LIMITES,
    source: hoja(4),
    statement: r`Estudia la continuidad de $$f(x, y) = \begin{cases} \dfrac{xy}{x^2 + y^2 - 1} & \text{si } x^2 + y^2 \ne 1 \\ 0 & \text{si } x^2 + y^2 = 1 \end{cases}.$$`,
    steps: [
      s(r`x^2 + y^2 \ne 1:\ \text{cociente de polinomios con denominador} \ne 0`, "Fuera de la circunferencia f es continua."),
      s(r`(a, b)\ \text{con}\ ab \ne 0:\quad \frac{xy}{x^2 + y^2 - 1} \to \frac{ab}{0} = \infty`, "En los puntos de la circunferencia con ab distinto de 0 el cociente se va a infinito."),
      s(r`(1, 0):\ \text{por}\ y = 0,\ f = 0;\quad \text{por}\ x^2 + y^2 - 1 = y,\ f = x \to 1`, "En los cuatro puntos de los ejes buscamos dos caminos con límites distintos: tampoco es continua."),
    ],
    answer: "Continua en todo el plano salvo en la circunferencia x² + y² = 1",
    answerTex: r`\mathbb{R}^2 \setminus \{x^2 + y^2 = 1\}`,
  },

  // ── Derivadas y plano tangente ─────────────────────────────────────────
  {
    title: "Diferenciable en el origen con un seno",
    level: "reto",
    lesson: 4,
    kind: DERIVADAS,
    source: hoja(5),
    statement: r`Estudia la diferenciabilidad en el origen de $$f(x, y) = \begin{cases} xy\operatorname{sen}\left(\dfrac{1}{x^2 + y^2}\right) & \text{si } (x, y) \ne (0, 0) \\ 0 & \text{si } (x, y) = (0, 0) \end{cases}.$$`,
    steps: [
      s(r`f_x(0, 0) = \lim_{h \to 0} \frac{f(h, 0) - f(0, 0)}{h} = \frac{0}{h} = 0,\quad f_y(0, 0) = 0`, "Calculamos las parciales con la definición: sobre los ejes f vale 0."),
      s(r`\lim_{(h, k) \to (0, 0)} \frac{f(h, k) - 0 - 0h - 0k}{\sqrt{h^2 + k^2}} = \lim \frac{hk\operatorname{sen}\frac{1}{h^2 + k^2}}{\sqrt{h^2 + k^2}}`, "Diferenciable significa que este límite vale 0."),
      s(r`\left|\frac{hk\operatorname{sen}(\dots)}{r}\right| \le \frac{|hk|}{r} \le \frac{r^2}{r} = r \to 0`, "El seno está acotado por 1 y |hk| no pasa de r²: f es diferenciable."),
    ],
    answer: "Es diferenciable en el origen (con parciales nulas)",
    answerTex: r`df(0, 0) = 0`,
  },

  // ── Gradiente y regla de la cadena ─────────────────────────────────────
  {
    title: "Derivada según la normal interior a una elipse",
    level: "medio",
    lesson: 5,
    kind: GRADIENTE,
    source: hoja(6),
    statement: r`Calcula la derivada direccional de $$f(x, y) = 1 - x^2 - \frac{y^2}{4}$$ en el punto de la curva $4x^2 + y^2 = 4$ de abscisa $x_0 = 1/\sqrt{2}$ y ordenada positiva, en la dirección de la normal interior a la curva en ese punto.`,
    steps: [
      s(r`4\cdot\frac{1}{2} + y^2 = 4 \Rightarrow y_0 = \sqrt{2};\quad P = \left(\tfrac{1}{\sqrt{2}};\ \sqrt{2}\right)`, "Buscamos la ordenada del punto en la curva."),
      s(r`\nabla g = (8x, 2y) = (4\sqrt{2}, 2\sqrt{2}) = 2\sqrt{2}\,(2, 1) \Rightarrow \vec{u} = -\frac{(2, 1)}{\sqrt{5}}`, "El gradiente de 4x² + y² es normal a la curva y apunta hacia fuera: le cambiamos el signo y lo hacemos unitario."),
      s(r`\nabla f(P) = (-2x, -\tfrac{y}{2}) = \left(-\sqrt{2}, -\tfrac{\sqrt{2}}{2}\right),\quad D_{\vec{u}}f = \frac{2\sqrt{2} + \frac{\sqrt{2}}{2}}{\sqrt{5}} = \frac{\sqrt{10}}{2}`, "Multiplicamos el gradiente de f por la dirección."),
    ],
    answer: "√10/2 ≈ 1,58",
    answerTex: r`D_{\vec{u}}f = \tfrac{\sqrt{10}}{2}`,
  },
  {
    title: "Derivada hacia un punto en el espacio",
    level: "basico",
    lesson: 5,
    kind: GRADIENTE,
    source: hoja(7),
    statement: r`Calcula la derivada direccional de $f(x, y, z) = 2xy - z^2$ en $P = (2, -1, 1)$ en la dirección hacia $Q = (3, 1, -1)$. ¿En qué dirección, a partir de $P$, es máxima la derivada direccional? ¿Cuál es ese máximo?`,
    steps: [
      s(r`\vec{v} = Q - P = (1, 2, -2),\quad |\vec{v}| = 3,\quad \vec{u} = \tfrac{1}{3}(1, 2, -2)`, "La dirección va de P a Q; la hacemos unitaria."),
      s(r`\nabla f = (2y, 2x, -2z) = (-2, 4, -2),\quad D_{\vec{u}}f = \frac{-2 + 8 + 4}{3} = \frac{10}{3}`, "Calculamos el gradiente en P y lo multiplicamos por u."),
      s(r`\text{máx. en la dirección}\ \nabla f = (-2, 4, -2):\quad |\nabla f| = \sqrt{24} = 2\sqrt{6}`, "La derivada direccional es máxima en la dirección del gradiente y vale su módulo."),
    ],
    answer: "10/3; máxima en la dirección (−2, 4, −2), con valor 2√6",
    answerTex: r`\tfrac{10}{3};\ 2\sqrt{6}`,
  },

  // ── Extremos libres y absolutos ────────────────────────────────────────
  {
    title: "Extremos de una función de tres variables",
    level: "reto",
    lesson: 8,
    kind: LIBRES,
    source: hoja(8),
    statement: r`Determina los extremos relativos de $$f(x, y, z) = x + \frac{y^2}{4x} + \frac{z^2}{y} + \frac{2}{z},\qquad x > 0,\ y > 0,\ z > 0.$$`,
    steps: [
      s(r`f_x = 1 - \frac{y^2}{4x^2} = 0 \Rightarrow y = 2x`, "Igualamos a cero la parcial en x; como todo es positivo, y = 2x."),
      s(r`f_y = \frac{y}{2x} - \frac{z^2}{y^2} = 0 \Rightarrow z = y;\qquad f_z = \frac{2z}{y} - \frac{2}{z^2} = 0 \Rightarrow z^3 = y`, "Con y = 2x la primera fracción vale 1; sale z = y y luego z³ = y."),
      s(r`z = 1,\ y = 1,\ x = \tfrac{1}{2}:\quad P = \left(\tfrac{1}{2};\ 1;\ 1\right),\ f(P) = 4`, "z³ = z con z positivo da z = 1: solo hay un punto crítico."),
      s(r`H(P) = \begin{pmatrix} 4 & -2 & 0 \\ -2 & 3 & -2 \\ 0 & -2 & 6 \end{pmatrix}:\quad 4 > 0,\ 8 > 0,\ 32 > 0`, "Los tres menores principales son positivos: es un mínimo."),
    ],
    answer: "Mínimo relativo en (1/2; 1; 1), con f = 4",
    answerTex: r`\text{mín. en}\ \left(\tfrac{1}{2};\ 1;\ 1\right),\ f = 4`,
  },
  {
    title: "Una silla y un máximo con una exponencial",
    level: "medio",
    lesson: 8,
    kind: LIBRES,
    source: hoja(9),
    statement: r`Halla los máximos y mínimos de $$f(x, y) = e^{x - y}(x^2 - 2y^2).$$`,
    steps: [
      s(r`f_x = e^{x - y}(x^2 - 2y^2 + 2x) = 0,\quad f_y = e^{x - y}(-x^2 + 2y^2 - 4y) = 0`, "Derivamos con la regla del producto; la exponencial nunca es 0."),
      s(r`x^2 - 2y^2 = -2x = -4y \Rightarrow x = 2y;\quad 2y^2 + 4y = 0`, "Igualamos los dos valores de x² − 2y² y sustituimos x = 2y."),
      s(r`(0, 0)\ \text{y}\ (-4, -2)`, "Salen y = 0 e y = −2: dos puntos críticos."),
      s(r`H(0, 0) = \begin{pmatrix} 2 & 0 \\ 0 & -4 \end{pmatrix}:\ \text{silla};\quad H(-4, -2) = e^{-2}\begin{pmatrix} -6 & 8 \\ 8 & -12 \end{pmatrix}:\ \text{máximo}`, "En el origen el determinante es negativo; en (−4; −2) es positivo, 8 e⁻⁴, con f_xx negativa."),
    ],
    answer: "Silla en (0; 0); máximo relativo en (−4; −2), con f = 8/e²",
    answerTex: r`\text{silla}\ (0; 0);\ \text{máx.}\ (-4; -2),\ f = 8e^{-2}`,
  },
  {
    title: "Extremos absolutos de x²y en el círculo unidad",
    level: "medio",
    lesson: 9,
    kind: LIBRES,
    source: hoja(10),
    statement: r`Determina los extremos absolutos de $f(x, y) = x^2y$ en la región $x^2 + y^2 \le 1$.`,
    steps: [
      s(r`f_x = 2xy = 0,\ f_y = x^2 = 0 \Rightarrow x = 0:\quad f(0, y) = 0`, "Dentro, los puntos críticos son todo el eje OY, donde f vale 0."),
      s(r`x^2 = 1 - y^2:\quad g(y) = (1 - y^2)y,\ g'(y) = 1 - 3y^2 = 0 \Rightarrow y = \pm\frac{1}{\sqrt{3}}`, "En el borde sustituimos x² y queda una función de una variable en [−1; 1]."),
      conFigura(s(r`g\left(\pm\tfrac{1}{\sqrt{3}}\right) = \pm\frac{2\sqrt{3}}{9};\quad g(\pm 1) = 0`, "Comparamos todos los candidatos.")),
    ],
    answer: "Máximo 2√3/9 en (±√(2/3); 1/√3); mínimo −2√3/9 en (±√(2/3); −1/√3)",
    answerTex: r`\max = \tfrac{2\sqrt{3}}{9};\ \min = -\tfrac{2\sqrt{3}}{9}`,
  },
  {
    title: "Senos en un cuadrado",
    level: "reto",
    lesson: 9,
    kind: LIBRES,
    source: hoja(11),
    statement: r`Halla los valores máximo y mínimo de $f(x, y) = \operatorname{sen}x + \operatorname{sen}y + \operatorname{sen}(x + y)$ en el rectángulo $0 \le x \le \frac{\pi}{2}$, $0 \le y \le \frac{\pi}{2}$.`,
    steps: [
      s(r`f_x = \cos x + \cos(x + y) = 0,\ f_y = \cos y + \cos(x + y) = 0 \Rightarrow \cos x = \cos y \Rightarrow x = y`, "Dentro, restamos las dos ecuaciones; en [0; π/2] el coseno no repite valores."),
      s(r`\cos x + \cos 2x = 0 \Rightarrow 2\cos^2 x + \cos x - 1 = 0 \Rightarrow \cos x = \tfrac{1}{2}:\quad f\left(\tfrac{\pi}{3}, \tfrac{\pi}{3}\right) = \frac{3\sqrt{3}}{2}`, "Queda una ecuación de segundo grado en cos x."),
      s(r`x = 0:\ 2\operatorname{sen}y \in [0;\ 2];\quad x = \tfrac{\pi}{2}:\ 1 + \operatorname{sen}y + \cos y \in [2;\ 1 + \sqrt{2}]`, "En los lados hacemos lo mismo con una variable; por simetría bastan dos lados."),
      s(r`\max = \frac{3\sqrt{3}}{2} \approx 2{,}60\ \text{en}\ \left(\tfrac{\pi}{3}, \tfrac{\pi}{3}\right);\quad \min = 0\ \text{en}\ (0, 0)`, "Comparamos: 3√3/2 supera a 1 + √2."),
    ],
    answer: "Máximo 3√3/2 en (π/3; π/3); mínimo 0 en (0; 0)",
    answerTex: r`\max = \tfrac{3\sqrt{3}}{2};\ \min = 0`,
  },

  // ── Extremos condicionados ─────────────────────────────────────────────
  {
    title: "El punto de una recta más cerca del origen",
    level: "basico",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(12),
    statement: r`Determina los extremos de $f(x, y) = x^2 + y^2$ con $x$ e $y$ relacionados por la ecuación $x + y - 1 = 0$.`,
    steps: [
      s(r`L = x^2 + y^2 - \lambda(x + y - 1):\quad 2x = \lambda,\ 2y = \lambda \Rightarrow x = y`, "Planteamos la lagrangiana e igualamos a cero sus parciales."),
      conFigura(s(r`x + y = 1 \Rightarrow \left(\tfrac{1}{2};\ \tfrac{1}{2}\right),\ f = \frac{1}{2}`, "Con la ligadura sale un único punto: la circunferencia más pequeña que toca la recta.")),
      s(r`f(x, 1 - x) = 2x^2 - 2x + 1\ \text{es una parábola hacia arriba}`, "Comprobamos que es mínimo sustituyendo la recta en f."),
    ],
    answer: "Mínimo 1/2 en (1/2; 1/2); no hay máximo",
    answerTex: r`\min = \tfrac{1}{2}\ \text{en}\ \left(\tfrac{1}{2};\ \tfrac{1}{2}\right)`,
  },
  {
    title: "Dos ligaduras en el espacio",
    level: "medio",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(13),
    statement: r`Estudia los extremos de $f(x, y, z) = x^2 + y^2 + z^2$ con las condiciones $x + y = 0$ e $y + z = 6$.`,
    steps: [
      s(r`x = -y,\quad z = 6 - y`, "Las dos ligaduras dejan x y z en función de y: es una recta."),
      s(r`f = y^2 + y^2 + (6 - y)^2 = 3y^2 - 12y + 36,\quad f' = 6y - 12 = 0 \Rightarrow y = 2`, "Sustituimos y queda una parábola en y."),
      s(r`(-2;\ 2;\ 4),\quad f = 24`, "Es un mínimo: la parábola abre hacia arriba. Es el cuadrado de la distancia del origen a la recta."),
    ],
    answer: "Mínimo 24 en (−2; 2; 4)",
    answerTex: r`\min = 24\ \text{en}\ (-2;\ 2;\ 4)`,
  },
  {
    title: "Un plano sobre una circunferencia",
    level: "medio",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(14),
    statement: r`a) Calcula, con multiplicadores de Lagrange, los extremos condicionados de $f(x, y) = 1 - x - y$ con la condición $x^2 + y^2 - 2 = 0$. b) ¿Tiene $f$ extremos relativos libres? Interpreta gráficamente los resultados.`,
    steps: [
      s(r`-1 = 2\lambda x,\ -1 = 2\lambda y \Rightarrow x = y;\quad 2x^2 = 2 \Rightarrow (1, 1),\ (-1, -1)`, "Igualamos las parciales de la lagrangiana y usamos la ligadura.", "a) Lagrange"),
      s(r`f(1, 1) = -1\ \text{mínimo};\quad f(-1, -1) = 3\ \text{máximo}`, "La circunferencia es cerrada y acotada: el mayor valor es el máximo y el menor, el mínimo."),
      s(r`\nabla f = (-1, -1) \ne (0, 0)`, "Sin ligadura, f es un plano inclinado: no tiene puntos críticos ni extremos libres. Sobre la circunferencia, los extremos están donde las rectas x + y = c la tocan.", "b) Libres"),
    ],
    answer: "a) Máximo 3 en (−1; −1) y mínimo −1 en (1; 1); b) no tiene extremos libres",
    answerTex: r`\max = 3;\ \min = -1`,
  },
  {
    title: "Tres sumandos con la suma de cubos mínima",
    level: "basico",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(15),
    statement: r`Descompón un número positivo $a$ en tres sumandos positivos de modo que sea mínima la suma de sus cubos.`,
    steps: [
      s(r`\min\ x^3 + y^3 + z^3\ \text{con}\ x + y + z = a`, "Planteamos la función y la ligadura."),
      s(r`3x^2 = 3y^2 = 3z^2 = \lambda \Rightarrow x = y = z = \frac{a}{3}`, "Las tres parciales de la lagrangiana dan el mismo valor; como son positivos, son iguales."),
      s(r`3\left(\frac{a}{3}\right)^3 = \frac{a^3}{9}`, "Calculamos la suma de cubos en ese punto."),
    ],
    answer: "x = y = z = a/3; suma de cubos a³/9",
    answerTex: r`x = y = z = \tfrac{a}{3};\ \tfrac{a^3}{9}`,
  },
  {
    title: "La pirámide de volumen máximo",
    level: "reto",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(16),
    statement: r`Se consideran todas las pirámides de base cuadrada cuyas ocho aristas suman una longitud constante $k$. Halla la de volumen máximo.`,
    steps: [
      s(r`4a + 4l = k,\quad h^2 = l^2 - \frac{a^2}{2},\quad V = \frac{a^2h}{3}`, "Llamamos a al lado de la base y l a las aristas laterales; la altura sale con Pitágoras desde el centro de la base."),
      s(r`l = \frac{k}{4} - a:\quad V^2 = \frac{a^4}{9}\left(\frac{k^2}{16} - \frac{ka}{2} + \frac{a^2}{2}\right)`, "Despejamos l con la ligadura y maximizamos V², que tiene el mismo máximo."),
      s(r`a^3\left(3a^2 - \frac{5k}{2}a + \frac{k^2}{4}\right) = 0 \Rightarrow a = \frac{5 - \sqrt{13}}{12}k \approx 0{,}116k`, "Derivamos e igualamos a cero; la otra raíz deja la altura sin sentido."),
      s(r`l = \frac{\sqrt{13} - 2}{12}k \approx 0{,}134k,\quad h = \frac{\sqrt{\sqrt{13} - 2}}{12}k \approx 0{,}106k,\quad V \approx 4{,}75\cdot 10^{-4}k^3`, "Calculamos las demás medidas."),
    ],
    answer: "a = (5 − √13)k/12 ≈ 0,116k; l = (√13 − 2)k/12 ≈ 0,134k; V ≈ 4,75·10⁻⁴ k³",
    answerTex: r`a = \tfrac{5 - \sqrt{13}}{12}k;\ l = \tfrac{\sqrt{13} - 2}{12}k`,
  },
  {
    title: "El trigo de tres países",
    level: "medio",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(17),
    statement: r`Tres países han acordado producir trigo en común. Si $x$, $y$, $z$ son las cantidades que debe producir cada uno, la relación entre ellas es $x^2 + 2y^2 + 3z^2 = 1$. Calcula la mayor cantidad de trigo que pueden producir entre los tres.`,
    steps: [
      s(r`1 = 2\lambda x = 4\lambda y = 6\lambda z \Rightarrow x = \frac{1}{2\lambda},\ y = \frac{1}{4\lambda},\ z = \frac{1}{6\lambda}`, "Maximizamos x + y + z con la ligadura: igualamos las parciales de la lagrangiana."),
      s(r`\frac{1}{4\lambda^2}\left(1 + \frac{1}{2} + \frac{1}{3}\right) = 1 \Rightarrow \lambda^2 = \frac{11}{24}`, "Sustituimos en la ligadura y despejamos λ."),
      s(r`x + y + z = \frac{1}{\lambda}\cdot\frac{11}{12} = \frac{\sqrt{66}}{6} \approx 1{,}35`, "Sumamos las tres cantidades con λ positivo, que da el máximo."),
    ],
    answer: "√66/6 ≈ 1,35",
    answerTex: r`\max(x + y + z) = \tfrac{\sqrt{66}}{6}`,
  },
  {
    title: "La lata de un litro con menos metal",
    level: "basico",
    lesson: 10,
    kind: LAGRANGE,
    source: hoja(18),
    statement: r`Halla las dimensiones de una lata cilíndrica cerrada de 1 litro de capacidad que use la mínima cantidad de metal.`,
    steps: [
      s(r`\min\ A = 2\pi r^2 + 2\pi rh\ \text{con}\ \pi r^2h = 1000\ \text{cm}^3`, "Minimizamos el área: las dos tapas y la pared."),
      s(r`4\pi r + 2\pi h = \lambda\,2\pi rh,\quad 2\pi r = \lambda\pi r^2 \Rightarrow \lambda = \frac{2}{r},\ h = 2r`, "De la segunda ecuación sale λ; en la primera da h = 2r."),
      s(r`2\pi r^3 = 1000 \Rightarrow r = \sqrt[3]{\frac{500}{\pi}} \approx 5{,}42\ \text{cm},\quad h \approx 10{,}84\ \text{cm}`, "Sustituimos en el volumen."),
    ],
    answer: "r ≈ 5,42 cm; h = 2r ≈ 10,84 cm",
    answerTex: r`r \approx 5{,}42;\ h = 2r \approx 10{,}84`,
  },
  {
    title: "Dos rectas que cortan un rectángulo",
    level: "reto",
    lesson: 9,
    kind: LAGRANGE,
    source: hoja(19),
    statement: r`Dos rectas perpendiculares cortan un rectángulo de longitud $L$ y anchura $W$ en cuatro rectángulos más pequeños. Calcula los valores máximo y mínimo de la suma de los cuadrados de las áreas de los cuatro rectángulos.`,
    steps: [
      s(r`S = x^2y^2 + (L - x)^2y^2 + x^2(W - y)^2 + (L - x)^2(W - y)^2`, "Llamamos x e y a dónde cortan las rectas; sumamos los cuadrados de las cuatro áreas."),
      s(r`S = \left[x^2 + (L - x)^2\right]\left[y^2 + (W - y)^2\right]`, "Sacamos factor común: S es el producto de dos funciones de una variable."),
      s(r`x^2 + (L - x)^2 \in \left[\tfrac{L^2}{2};\ L^2\right] \Rightarrow S_{\min} = \frac{L^2W^2}{4},\quad S_{\max} = L^2W^2`, "Cada factor es mínimo en el centro y máximo en un borde, donde la recta va sobre el lado."),
    ],
    answer: "Mínimo L²W²/4 (rectas por el centro); máximo L²W² (rectas sobre los lados)",
    answerTex: r`S_{\min} = \tfrac{L^2W^2}{4};\ S_{\max} = L^2W^2`,
  },
];

// ── Figuras (graficador y curvas de nivel) ───────────────────────────────

/** Curvas de nivel de x²y en el círculo unidad, con el máximo y el mínimo en el borde. */
function CirculoFig() {
  const f = (x: number, y: number) => x * x * y;
  const xs = Math.sqrt(2 / 3);
  const ys = 1 / Math.sqrt(3);
  return (
    <Grafica label="Curvas de nivel de x²y en el círculo de radio 1; el máximo y el mínimo están en el borde" vista={{ xMin: -1.7, xMax: 1.7, yMin: -1.2, yMax: 1.2 }} xMarcas={[{ v: 1, label: "1" }]} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Region e={e} dentro={(x, y) => x * x + y * y <= 1} />
          <Niveles e={e} f={(x, y) => x * x + y * y} niveles={[1]} color={CAL.g} width={2.6} />
          <Niveles e={e} f={f} niveles={[-0.3, -0.15, 0.15, 0.3]} width={1.3} resaltar={{ c: 2 / (3 * Math.sqrt(3)), color: CAL.ok }} />
          <Punto e={e} x={xs} y={ys} color={CAL.ok} />
          <Punto e={e} x={-xs} y={ys} color={CAL.ok} />
          <Punto e={e} x={xs} y={-ys} color={CAL.bad} />
          <Punto e={e} x={-xs} y={-ys} color={CAL.bad} />
          <Rotulo e={e} x={xs} y={ys} dx={24} dy={-6} color={CAL.ok} bold>
            máx
          </Rotulo>
          <Rotulo e={e} x={xs} y={-ys} dx={24} dy={14} color={CAL.bad} bold>
            mín
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Circunferencias x² + y² = c y la recta x + y = 1, tangente a la de radio √2/2. */
function RectaFig() {
  return (
    <Grafica label="Circunferencias centradas en el origen y la recta x + y = 1; la tangente toca en (1/2; 1/2)" vista={{ xMin: -1.6, xMax: 1.9, yMin: -0.9, yMax: 1.45 }}>
      {(e) => (
        <>
          <Niveles e={e} f={(x, y) => x * x + y * y} niveles={[0.15, 1, 1.6]} width={1.2} resaltar={{ c: 0.5, color: CAL.ok }} />
          <Recta e={e} x0={0} y0={1} m={-1} color={CAL.g} />
          <Punto e={e} x={0.5} y={0.5} color={CAL.ok} />
          <Rotulo e={e} x={0.5} y={0.5} dx={34} dy={-4} color={CAL.ok} bold>
            mín
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Dibujo de cada ejercicio de la hoja, por su posición en `EXERCISES_EXAMEN`. */
export const FIGURES_EXAMEN: Record<number, ExerciseFigure> = {
  9: CirculoFig,
  11: RectaFig,
};
