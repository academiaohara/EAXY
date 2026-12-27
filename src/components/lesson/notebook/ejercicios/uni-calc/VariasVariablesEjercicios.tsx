"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Grafica, Punto, Recta, Rotulo } from "../../uni-calc/grafica";
import { Niveles } from "../../uni-calc/superficie";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./VariasVariablesExamen";

/**
 * University; Cálculo; Tema 4 Funciones de varias variables: ejercicios resueltos en pizarra. Del tipo de los de la hoja
 * de problemas, con enunciado y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión
 * general y después con los datos. Detrás van los problemas de la hoja (`VariasVariablesExamen.tsx`).
 */

const LIMITES = "Límites y continuidad";
const DERIVADAS = "Derivadas y plano tangente";
const GRADIENTE = "Gradiente y regla de la cadena";
const LIBRES = "Extremos libres y absolutos";
const LAGRANGE = "Extremos condicionados";

const PROPIOS: ExerciseSpec[] = [
  // ── Límites y continuidad ──────────────────────────────────────────────
  {
    title: "Dos rectas, dos límites",
    level: "basico",
    lesson: 2,
    kind: LIMITES,
    statement: "Comprueba que no existe $$\\lim_{(x, y) \\to (0, 0)} \\frac{x^2 + 2y^2}{3x^2 + y^2}.$$",
    steps: [
      { tex: String.raw`y = mx`, say: "Nos acercamos al origen por las rectas que pasan por él." },
      { tex: String.raw`\frac{x^2 + 2m^2x^2}{3x^2 + m^2x^2} = \frac{1 + 2m^2}{3 + m^2}`, say: "Sacamos x² arriba y abajo y lo simplificamos." },
      { tex: String.raw`m = 0 \to \frac{1}{3};\quad m = 1 \to \frac{3}{4}`, say: "El resultado depende de la recta.", fig: { from: 0 } },
    ],
    answer: "No existe",
    answerTex: String.raw`\text{No existe}`,
  },
  {
    title: "Un límite con polares",
    level: "medio",
    lesson: 2,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{(x, y) \\to (0, 0)} \\frac{x^2 y^2}{x^2 + y^2}.$$",
    steps: [
      { tex: String.raw`y = mx \to \lim \frac{m^2x^4}{(1 + m^2)x^2} = 0`, say: "Por las rectas sale siempre 0: es el único candidato." },
      { tex: String.raw`x = r\cos\theta,\ y = r\operatorname{sen}\theta`, say: "Pasamos a polares para demostrarlo." },
      { tex: String.raw`\frac{r^4\cos^2\theta\operatorname{sen}^2\theta}{r^2} = r^2\cos^2\theta\operatorname{sen}^2\theta`, say: "El denominador es r²." },
      { tex: String.raw`|f - 0| \le r^2 \to 0`, say: "Los cuadrados de seno y coseno no pasan de 1: acotamos sin θ." },
    ],
    answer: "0",
    answerTex: String.raw`0`,
  },
  {
    title: "Un límite con un infinitésimo",
    level: "basico",
    lesson: 2,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{(x, y) \\to (0, 0)} \\frac{\\operatorname{sen}(x^2 + y^2)}{x^2 + y^2}.$$",
    steps: [
      { tex: String.raw`u = x^2 + y^2 \to 0`, say: "Toda la expresión depende de x² + y², que tiende a 0." },
      { tex: String.raw`\operatorname{sen} u \sim u`, say: "Cambiamos el seno por su infinitésimo equivalente." },
      { tex: String.raw`\lim_{u \to 0} \frac{u}{u} = 1`, say: "Simplificamos." },
    ],
    answer: "1",
    answerTex: String.raw`1`,
  },
  {
    title: "Continuidad en el origen",
    level: "medio",
    lesson: 2,
    kind: LIMITES,
    statement: "Estudia la continuidad en el origen de $f(x, y) = \\frac{xy}{x^2 + y^2}$ si $(x, y) \\ne (0, 0)$, con $f(0, 0) = 0$.",
    steps: [
      { tex: String.raw`\lim f = f(0, 0)\ ?`, say: "Comprobamos si el límite existe y vale 0." },
      { tex: String.raw`y = 0:\ \frac{0}{x^2} = 0`, say: "Por el eje x, f vale 0." },
      { tex: String.raw`y = x:\ \frac{x^2}{2x^2} = \frac{1}{2}`, say: "Por la bisectriz vale 1/2: el límite no existe." },
    ],
    answer: "No es continua",
    answerTex: String.raw`\text{No es continua}`,
  },
  // ── Derivadas y plano tangente ─────────────────────────────────────────
  {
    title: "Parciales en un punto",
    level: "basico",
    lesson: 3,
    kind: DERIVADAS,
    statement: "Calcula las derivadas parciales de $f(x, y) = x^3y^2 - 2xy + e^{xy}$ en el punto $(1, 0)$.",
    steps: [
      { tex: String.raw`f_x = 3x^2y^2 - 2y + y\,e^{xy}`, say: "Derivamos respecto de x con y fija; la exponencial lleva la derivada de xy, que es y." },
      { tex: String.raw`f_y = 2x^3y - 2x + x\,e^{xy}`, say: "Igual respecto de y, con x fija." },
      { tex: String.raw`f_x(1, 0) = 0;\quad f_y(1, 0) = -2 + 1 = -1`, say: "Sustituimos x = 1 e y = 0." },
    ],
    answer: "fx = 0; fy = −1",
    answerTex: String.raw`f_x = 0;\ f_y = -1`,
  },
  {
    title: "Parciales con la definición",
    level: "reto",
    lesson: 3,
    kind: DERIVADAS,
    statement: "Para $f(x, y) = \\frac{xy}{x^2 + y^2}$ con $f(0, 0) = 0$, calcula $f_x(0, 0)$ y $f_y(0, 0)$.",
    steps: [
      { tex: String.raw`f_x(0, 0) = \lim_{t \to 0} \frac{f(t, 0) - f(0, 0)}{t}`, say: "En el origen f está definida aparte: usamos la definición." },
      { tex: String.raw`f(t, 0) = \frac{0}{t^2} = 0 \Rightarrow f_x(0, 0) = 0`, say: "Sobre el eje x la función vale 0." },
      { tex: String.raw`f_y(0, 0) = \lim_{t \to 0} \frac{f(0, t) - 0}{t} = 0`, say: "Lo mismo sobre el eje y." },
    ],
    answer: "fx = fy = 0",
    answerTex: String.raw`f_x(0, 0) = f_y(0, 0) = 0`,
  },
  {
    title: "Plano tangente",
    level: "basico",
    lesson: 4,
    kind: DERIVADAS,
    statement: "Halla el plano tangente a $z = x^2 + 3xy - y^2$ en el punto de abscisas $(1, 2)$.",
    steps: [
      { tex: String.raw`z_0 = 1 + 6 - 4 = 3`, say: "Calculamos la altura del punto." },
      { tex: String.raw`f_x = 2x + 3y = 8;\quad f_y = 3x - 2y = -1`, say: "Calculamos las parciales y las evaluamos en (1, 2)." },
      { tex: String.raw`z = z_0 + f_x(x - x_0) + f_y(y - y_0)`, say: "Escribimos la ecuación del plano tangente." },
      { tex: String.raw`z = 3 + 8(x - 1) - (y - 2)`, say: "Sustituimos." },
    ],
    answer: "z = 8x − y − 3",
    answerTex: String.raw`z = 8x - y - 3`,
  },
  {
    title: "Aproximar con la diferencial",
    level: "medio",
    lesson: 4,
    kind: DERIVADAS,
    statement: "Usa la diferencial de $f(x, y) = \\sqrt{x^2 + y^2}$ en $(3, 4)$ para aproximar $f(3{,}02;\\ 3{,}97)$.",
    steps: [
      { tex: String.raw`f(3, 4) = 5`, say: "Calculamos el valor en el punto conocido." },
      { tex: String.raw`f_x = \frac{x}{\sqrt{x^2 + y^2}} = \frac{3}{5};\quad f_y = \frac{4}{5}`, say: "Derivamos y evaluamos en (3, 4)." },
      { tex: String.raw`df = \frac{3}{5}(0{,}02) + \frac{4}{5}(-0{,}03) = -0{,}012`, say: "Los incrementos son h = 0,02 y k = −0,03." },
      { tex: String.raw`f \approx 5 - 0{,}012 = 4{,}988`, say: "Sumamos la diferencial al valor conocido." },
    ],
    answer: "≈ 4,988",
    answerTex: String.raw`\approx 4{,}988`,
  },
  {
    title: "Matriz hessiana",
    level: "basico",
    lesson: 6,
    kind: DERIVADAS,
    statement: "Calcula la matriz hessiana de $f(x, y) = x^3y^2$ en $(1, 1)$ y su determinante.",
    steps: [
      { tex: String.raw`f_x = 3x^2y^2;\quad f_y = 2x^3y`, say: "Calculamos las parciales primeras." },
      { tex: String.raw`f_{xx} = 6xy^2;\quad f_{xy} = 6x^2y;\quad f_{yy} = 2x^3`, say: "Derivamos otra vez; por Schwarz basta una cruzada." },
      { tex: String.raw`H(1, 1) = \begin{pmatrix} 6 & 6 \\ 6 & 2 \end{pmatrix}`, say: "Sustituimos el punto." },
      { tex: String.raw`\det H = 6 \cdot 2 - 6^2 = -24`, say: "Calculamos el determinante." },
    ],
    answer: "det H = −24",
    answerTex: String.raw`\det H = -24`,
  },
  // ── Gradiente y regla de la cadena ─────────────────────────────────────
  {
    title: "Derivada hacia un punto",
    level: "medio",
    lesson: 5,
    kind: GRADIENTE,
    statement: "Sea $f(x, y, z) = xy + z^2$. Calcula su derivada en $P(1, 2, -1)$ en la dirección hacia $Q(3, 3, 1)$, y la derivada direccional máxima en $P$.",
    steps: [
      { tex: String.raw`\nabla f = (y,\ x,\ 2z) = (2,\ 1,\ -2)`, say: "Calculamos el gradiente en P." },
      { tex: String.raw`v = Q - P = (2,\ 1,\ 2),\quad |v| = 3`, say: "Hallamos el vector de P a Q y su módulo." },
      { tex: String.raw`D_u f = \nabla f \cdot \frac{v}{|v|} = \frac{4 + 1 - 4}{3} = \frac{1}{3}`, say: "Hacemos el producto escalar con el vector unitario." },
      { tex: String.raw`D_{\max} = |\nabla f| = \sqrt{4 + 1 + 4} = 3`, say: "La máxima va en la dirección del gradiente y vale su módulo." },
    ],
    answer: "1/3; máxima 3",
    answerTex: String.raw`\frac{1}{3};\ D_{\max} = 3`,
  },
  {
    title: "Dirección de máximo crecimiento",
    level: "basico",
    lesson: 5,
    kind: GRADIENTE,
    statement: "¿En qué dirección crece más deprisa $f(x, y) = x^2y$ desde el punto $(2, 1)$? ¿Cuánto vale esa derivada?",
    steps: [
      { tex: String.raw`\nabla f = (2xy,\ x^2) = (4,\ 4)`, say: "Calculamos el gradiente en (2, 1)." },
      { tex: String.raw`u = \frac{(4, 4)}{4\sqrt{2}} = \left(\frac{1}{\sqrt{2}},\ \frac{1}{\sqrt{2}}\right)`, say: "La dirección es la del gradiente, hecho unitario." },
      { tex: String.raw`D_{\max} = |\nabla f| = 4\sqrt{2}`, say: "El valor es el módulo del gradiente." },
    ],
    answer: "(1, 1)/√2; 4√2",
    answerTex: String.raw`u = \frac{(1, 1)}{\sqrt{2}};\ 4\sqrt{2}`,
  },
  {
    title: "Regla de la cadena por un camino",
    level: "medio",
    lesson: 7,
    kind: GRADIENTE,
    statement: "Sea $z = x^2y$ con $x = \\cos t$, $y = \\operatorname{sen} t$. Calcula $\\frac{dz}{dt}$ en $t = \\frac{\\pi}{4}$.",
    steps: [
      { tex: String.raw`\frac{dz}{dt} = f_x\,x' + f_y\,y'`, say: "Escribimos la regla de la cadena." },
      { tex: String.raw`f_x = 2xy = 1;\quad f_y = x^2 = \frac{1}{2}`, say: "En t = π/4, x = y = √2/2; evaluamos las parciales." },
      { tex: String.raw`x' = -\operatorname{sen} t = -\frac{\sqrt{2}}{2};\quad y' = \cos t = \frac{\sqrt{2}}{2}`, say: "Derivamos x(t) e y(t)." },
      { tex: String.raw`1 \cdot \left(-\frac{\sqrt{2}}{2}\right) + \frac{1}{2} \cdot \frac{\sqrt{2}}{2} = -\frac{\sqrt{2}}{4}`, say: "Sumamos los productos." },
    ],
    answer: "−√2/4",
    answerTex: String.raw`-\frac{\sqrt{2}}{4}`,
  },
  {
    title: "Derivada implícita",
    level: "medio",
    lesson: 7,
    kind: GRADIENTE,
    statement: "La ecuación $x^3 + y^3 - 3xy = 0$ define $y$ como función de $x$ cerca de $\\left(\\frac{3}{2}, \\frac{3}{2}\\right)$. Calcula $y'$ en ese punto.",
    steps: [
      { tex: String.raw`y' = -\frac{F_x}{F_y}`, say: "Usamos la fórmula de la derivada implícita." },
      { tex: String.raw`F_x = 3x^2 - 3y = \frac{27}{4} - \frac{9}{2} = \frac{9}{4}`, say: "Calculamos Fx en el punto." },
      { tex: String.raw`F_y = 3y^2 - 3x = \frac{9}{4}`, say: "Calculamos Fy; no es 0, así que la fórmula vale." },
      { tex: String.raw`y' = -\frac{9/4}{9/4} = -1`, say: "Dividimos." },
    ],
    answer: "−1",
    answerTex: String.raw`y' = -1`,
  },
  // ── Extremos libres y absolutos ────────────────────────────────────────
  {
    title: "Un mínimo y una silla",
    level: "medio",
    lesson: 8,
    kind: LIBRES,
    statement: "Halla y clasifica los puntos críticos de $f(x, y) = x^3 + y^3 - 3xy$.",
    steps: [
      { tex: String.raw`f_x = 3x^2 - 3y = 0;\quad f_y = 3y^2 - 3x = 0`, say: "Igualamos las parciales a 0." },
      { tex: String.raw`y = x^2 \Rightarrow x^4 = x \Rightarrow x = 0,\ x = 1`, say: "Sustituimos y = x² en la segunda: salen (0, 0) y (1, 1)." },
      { tex: String.raw`H = \begin{pmatrix} 6x & -3 \\ -3 & 6y \end{pmatrix}`, say: "Calculamos la hessiana." },
      { tex: String.raw`(0, 0):\ \det H = -9 < 0`, say: "En el origen el hessiano es negativo: punto de silla.", fig: { from: 0 } },
      { tex: String.raw`(1, 1):\ \det H = 27 > 0,\ f_{xx} = 6 > 0`, say: "En (1, 1) es un mínimo relativo, con f = −1." },
    ],
    answer: "Silla en (0, 0); mínimo en (1, 1)",
    answerTex: String.raw`(0, 0)\ \text{silla};\ (1, 1)\ \text{mínimo}`,
  },
  {
    title: "Un mínimo de un polinomio de grado dos",
    level: "basico",
    lesson: 8,
    kind: LIBRES,
    statement: "Halla los extremos relativos de $f(x, y) = x^2 + xy + y^2 - 3x$.",
    steps: [
      { tex: String.raw`f_x = 2x + y - 3 = 0;\quad f_y = x + 2y = 0`, say: "Igualamos las parciales a 0." },
      { tex: String.raw`x = -2y \Rightarrow -3y = 3 \Rightarrow (2,\ -1)`, say: "Despejamos x de la segunda y sustituimos." },
      { tex: String.raw`H = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix},\ \det H = 3 > 0`, say: "La hessiana es constante; el hessiano es positivo y fxx = 2 > 0." },
      { tex: String.raw`f(2, -1) = 4 - 2 + 1 - 6 = -3`, say: "Es un mínimo; calculamos su valor." },
    ],
    answer: "Mínimo en (2, −1); f = −3",
    answerTex: String.raw`\text{mínimo en } (2, -1);\ f = -3`,
  },
  {
    title: "Extremos absolutos en un rectángulo",
    level: "reto",
    lesson: 9,
    kind: LIBRES,
    statement: "Halla el máximo y el mínimo absolutos de $f(x, y) = x^2 + y^2 - 2x$ en el rectángulo $[0, 2] \\times [-1, 1]$.",
    steps: [
      { tex: String.raw`f_x = 2x - 2 = 0,\ f_y = 2y = 0 \Rightarrow (1, 0)`, say: "Buscamos los críticos del interior: (1, 0), con f = −1." },
      { tex: String.raw`x = 0:\ y^2;\quad x = 2:\ y^2`, say: "En los lados verticales f vale y²: candidatos (0, 0) y (2, 0), con f = 0." },
      { tex: String.raw`y = \pm 1:\ (x - 1)^2`, say: "En los horizontales vale (x − 1)²: candidatos (1, ±1), con f = 0." },
      { tex: String.raw`f(0, \pm 1) = f(2, \pm 1) = 1`, say: "Añadimos las cuatro esquinas." },
      { tex: String.raw`\max = 1;\quad \min = -1`, say: "Comparamos todos los valores." },
    ],
    answer: "Máximo 1 en las esquinas; mínimo −1 en (1, 0)",
    answerTex: String.raw`\max = 1;\ \min = f(1, 0) = -1`,
  },
  // ── Extremos condicionados ─────────────────────────────────────────────
  {
    title: "Producto máximo con suma fija",
    level: "basico",
    lesson: 10,
    kind: LAGRANGE,
    statement: "Halla el máximo de $f(x, y) = xy$ con la condición $x + y = 6$.",
    steps: [
      { tex: String.raw`\nabla f = \lambda \nabla g:\ y = \lambda,\ x = \lambda`, say: "Planteamos Lagrange con g = x + y − 6." },
      { tex: String.raw`x = y,\ 2x = 6 \Rightarrow (3,\ 3)`, say: "Igualamos y sustituimos en la condición." },
      { tex: String.raw`f(3, 3) = 9`, say: "Evaluamos; alejándose del punto el producto baja, así que es máximo." },
    ],
    answer: "Máximo 9 en (3, 3)",
    answerTex: String.raw`f(3, 3) = 9`,
  },
  {
    title: "Una recta de nivel sobre una circunferencia",
    level: "medio",
    lesson: 10,
    kind: LAGRANGE,
    statement: "Halla los extremos de $f(x, y) = x + y$ sobre la circunferencia $x^2 + y^2 = 8$.",
    steps: [
      { tex: String.raw`1 = 2\lambda x;\quad 1 = 2\lambda y`, say: "Planteamos Lagrange con g = x² + y² − 8." },
      { tex: String.raw`x = y \Rightarrow 2x^2 = 8 \Rightarrow x = \pm 2`, say: "Igualamos las dos ecuaciones y sustituimos en la condición." },
      { tex: String.raw`f(2, 2) = 4;\quad f(-2, -2) = -4`, say: "La circunferencia es compacta: evaluamos y comparamos.", fig: { from: 0 } },
    ],
    answer: "Máximo 4; mínimo −4",
    answerTex: String.raw`\max = 4;\ \min = -4`,
  },
  {
    title: "Tres sumandos con producto máximo",
    level: "medio",
    lesson: 10,
    kind: LAGRANGE,
    statement: "Descompón 12 en tres sumandos positivos cuyo producto sea máximo.",
    steps: [
      { tex: String.raw`f = xyz,\quad g = x + y + z - 12`, say: "Escribimos la función y la condición." },
      { tex: String.raw`yz = \lambda,\ xz = \lambda,\ xy = \lambda`, say: "Planteamos ∇f = λ∇g." },
      { tex: String.raw`yz = xz \Rightarrow x = y;\quad xz = xy \Rightarrow y = z`, say: "Igualamos dos a dos; z y x no son 0." },
      { tex: String.raw`3x = 12 \Rightarrow x = y = z = 4`, say: "Sustituimos en la condición; el producto vale 64." },
    ],
    answer: "4 + 4 + 4; producto 64",
    answerTex: String.raw`4 + 4 + 4;\ 64`,
  },
  {
    title: "Distancia del origen a un plano",
    level: "reto",
    lesson: 10,
    kind: LAGRANGE,
    statement: "Halla el punto del plano $x + 2y + 2z = 9$ más cercano al origen y la distancia.",
    steps: [
      { tex: String.raw`f = x^2 + y^2 + z^2`, say: "Minimizamos el cuadrado de la distancia: tiene el mismo mínimo y es más cómodo." },
      { tex: String.raw`2x = \lambda,\ 2y = 2\lambda,\ 2z = 2\lambda`, say: "Planteamos Lagrange con g = x + 2y + 2z − 9." },
      { tex: String.raw`y = z = 2x \Rightarrow 9x = 9 \Rightarrow (1,\ 2,\ 2)`, say: "Expresamos todo en función de x y sustituimos en el plano." },
      { tex: String.raw`d = \sqrt{1 + 4 + 4} = 3`, say: "Calculamos la distancia." },
    ],
    answer: "(1, 2, 2); d = 3",
    answerTex: String.raw`(1, 2, 2);\ d = 3`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

// ── Figuras (graficador y curvas de nivel) ───────────────────────────────

/** Curvas de nivel de (x² + 2y²)/(3x² + y²): rectas por el origen; cada recta tiene su valor. */
function RectasFig() {
  const f = (x: number, y: number) => (x * x + 2 * y * y) / (3 * x * x + y * y);
  return (
    <Grafica label="Curvas de nivel del cociente: rectas por el origen; por el eje x vale 1/3 y por la bisectriz 3/4" vista={{ xMin: -3.1, xMax: 3.1, yMin: -2, yMax: 2 }}>
      {(e) => (
        <>
          <Niveles e={e} f={f} niveles={[0.4, 0.5, 0.6, 0.9, 1.2, 1.6]} />
          <Recta e={e} x0={0} y0={0} m={0} color={CAL.ok} />
          <Recta e={e} x0={0} y0={0} m={1} color={CAL.p} />
          <Rotulo e={e} x={2.4} y={0} dy={-8} color={CAL.ok} bold>
            1/3
          </Rotulo>
          <Rotulo e={e} x={1.6} y={1.6} dx={-22} color={CAL.p} bold>
            3/4
          </Rotulo>
          <Punto e={e} x={0} y={0} hueco color={CAL.bad} />
        </>
      )}
    </Grafica>
  );
}

/** Curvas de nivel de x³ + y³ − 3xy: la silla en el origen y el mínimo en (1; 1). */
function CriticosFig() {
  const f = (x: number, y: number) => x ** 3 + y ** 3 - 3 * x * y;
  return (
    <Grafica label="Curvas de nivel de x³ + y³ − 3xy: en el origen se cruzan (silla) y alrededor de (1; 1) se cierran (mínimo)" vista={{ xMin: -1.6, xMax: 2.4, yMin: -1.3, yMax: 1.3 * 1.55 }}>
      {(e) => (
        <>
          <Niveles e={e} f={f} niveles={[-0.9, -0.6, -0.3, 0, 0.5, 1.5]} />
          <Punto e={e} x={0} y={0} color={CAL.bad} />
          <Punto e={e} x={1} y={1} color={CAL.ok} />
          <Rotulo e={e} x={0} y={0} dx={-30} dy={-8} color={CAL.bad} bold>
            silla
          </Rotulo>
          <Rotulo e={e} x={1} y={1} dy={-12} color={CAL.ok} bold>
            mín
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** Rectas de nivel de x + y tangentes a la circunferencia x² + y² = 8. */
function TangentesFig() {
  return (
    <Grafica label="Circunferencia de radio 2,83 y las rectas de nivel x + y = 4 y x + y = −4, tangentes en (2; 2) y (−2; −2)" vista={{ xMin: -4.8, xMax: 4.8, yMin: -3.1, yMax: 3.1 }}>
      {(e) => (
        <>
          <Niveles e={e} f={(x, y) => x * x + y * y} niveles={[8]} color={CAL.g} width={2.6} />
          <Niveles e={e} f={(x, y) => x + y} niveles={[-2, 0, 2]} color={CAL.f} width={1.2} />
          <Recta e={e} x0={0} y0={4} m={-1} color={CAL.ok} />
          <Recta e={e} x0={0} y0={-4} m={-1} color={CAL.bad} />
          <Punto e={e} x={2} y={2} color={CAL.ok} />
          <Punto e={e} x={-2} y={-2} color={CAL.bad} />
        </>
      )}
    </Grafica>
  );
}

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) => (k === 0 ? RectasFig : k === 13 ? CriticosFig : k === 17 ? TangentesFig : (FIGURES_EXAMEN[k - PROPIOS.length] ?? null)));

export default function VariasVariablesEjercicios() {
  return <ExerciseNotebook id="cal4-ejercicios" title="Funciones de varias variables" level="Cálculo; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
