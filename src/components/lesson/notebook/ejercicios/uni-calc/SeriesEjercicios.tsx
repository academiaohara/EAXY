"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { EXERCISES_EXAMEN, FIGURES_EXAMEN } from "./SeriesExamen";
import { BandaX, Grafica, Horizontal, Punto, Rotulo, Terminos } from "../../uni-calc/grafica";

/**
 * University; Cálculo; Tema 3 Sucesiones y series: ejercicios resueltos en pizarra. Del tipo de los de la hoja de
 * problemas, con enunciado y datos propios, ordenados por tipo (`kind`). Cada paso escribe primero la expresión general
 * y después con los datos. Detrás van los problemas de la hoja (`SeriesExamen.tsx`).
 */

const LIMITES = "Límites de sucesiones";
const SUMAS = "Suma de series";
const CARACTER = "Carácter de series";
const POTENCIAS = "Series de potencias y desarrollos";

const PROPIOS: ExerciseSpec[] = [
  // ── Límites de sucesiones ──────────────────────────────────────────────
  {
    title: "Cociente de polinomios en n",
    level: "basico",
    lesson: 3,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{n \\to \\infty} \\frac{3n^2 + 1}{2n^2 - n}.$$",
    steps: [
      { tex: String.raw`\frac{\infty}{\infty}`, say: "Arriba y abajo crecen sin límite: es una indeterminación." },
      { tex: String.raw`\frac{3n^2 + 1}{2n^2 - n} = \frac{3 + 1/n^2}{2 - 1/n}`, say: "Dividimos arriba y abajo entre la mayor potencia, n²." },
      { tex: String.raw`\lim_{n \to \infty} \frac{3 + 1/n^2}{2 - 1/n} = \frac{3}{2}`, say: "Los cocientes con n abajo tienden a 0." },
    ],
    answer: "3/2",
    answerTex: String.raw`\frac{3}{2}`,
  },
  {
    title: "Diferencia con una raíz",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{n \\to \\infty} \\left(\\sqrt{n^2 + 3n} - n\\right).$$",
    steps: [
      { tex: String.raw`\infty - \infty`, say: "Los dos términos crecen sin límite: es una indeterminación." },
      { tex: String.raw`\frac{(\sqrt{n^2 + 3n} - n)(\sqrt{n^2 + 3n} + n)}{\sqrt{n^2 + 3n} + n} = \frac{3n}{\sqrt{n^2 + 3n} + n}`, say: "Multiplicamos y dividimos por el conjugado: arriba queda una diferencia de cuadrados." },
      { tex: String.raw`\frac{3}{\sqrt{1 + 3/n} + 1} \to \frac{3}{1 + 1} = \frac{3}{2}`, say: "Dividimos entre n; dentro de la raíz, entre n²." },
    ],
    answer: "3/2",
    answerTex: String.raw`\frac{3}{2}`,
  },
  {
    title: "Una indeterminación 1 elevado a infinito",
    level: "medio",
    lesson: 3,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{n \\to \\infty} \\left(\\frac{n + 1}{n - 2}\\right)^{n}.$$",
    steps: [
      { tex: String.raw`\frac{n + 1}{n - 2} \to 1,\quad n \to \infty`, say: "La base tiende a 1 y el exponente a infinito." },
      { tex: String.raw`\lim a_n^{\,b_n} = e^{\lim b_n(a_n - 1)}`, say: "Usamos la fórmula del número e." },
      { tex: String.raw`a_n - 1 = \frac{n + 1 - (n - 2)}{n - 2} = \frac{3}{n - 2}`, say: "Restamos 1 a la base." },
      { tex: String.raw`\lim \frac{3n}{n - 2} = 3 \Rightarrow e^{3}`, say: "Multiplicamos por el exponente y pasamos al límite." },
    ],
    answer: "e³",
    answerTex: String.raw`e^{3}`,
  },
  {
    title: "Un seno equivalente",
    level: "basico",
    lesson: 3,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{n \\to \\infty} n\\,\\operatorname{sen}\\frac{2}{n}.$$",
    steps: [
      { tex: String.raw`\infty \cdot 0`, say: "n crece y el seno tiende a 0: es una indeterminación." },
      { tex: String.raw`\frac{2}{n} \to 0 \Rightarrow \operatorname{sen}\frac{2}{n} \sim \frac{2}{n}`, say: "El argumento es un infinitésimo: el seno se cambia por él." },
      { tex: String.raw`\lim n \cdot \frac{2}{n} = 2`, say: "Simplificamos la n." },
    ],
    answer: "2",
    answerTex: String.raw`2`,
  },
  {
    title: "Suma de cuadrados con Stolz",
    level: "reto",
    lesson: 3,
    kind: LIMITES,
    statement: "Calcula $$\\lim_{n \\to \\infty} \\frac{1^2 + 2^2 + \\cdots + n^2}{n^3}.$$",
    steps: [
      { tex: String.raw`a_n = 1^2 + \cdots + n^2,\quad b_n = n^3`, say: "Arriba hay una suma de n términos y abajo una sucesión creciente y divergente: Stolz." },
      { tex: String.raw`a_n - a_{n - 1} = n^2`, say: "La diferencia de dos sumas seguidas es el último término." },
      { tex: String.raw`b_n - b_{n - 1} = n^3 - (n - 1)^3 = 3n^2 - 3n + 1`, say: "Desarrollamos el cubo y restamos." },
      { tex: String.raw`\lim \frac{n^2}{3n^2 - 3n + 1} = \frac{1}{3}`, say: "Comparamos los términos de grado 2." },
    ],
    answer: "1/3",
    answerTex: String.raw`\frac{1}{3}`,
  },
  {
    title: "Una sucesión recurrente",
    level: "medio",
    lesson: 2,
    kind: LIMITES,
    statement: "Sea $a_1 = 1$ y $a_{n + 1} = \\frac{a_n + 6}{2}$. Demuestra que converge y calcula su límite.",
    steps: [
      { tex: String.raw`a_n < 6 \Rightarrow a_{n + 1} < \frac{6 + 6}{2} = 6`, say: "Acotada: a₁ = 1 es menor que 6, y por inducción todos lo son." },
      { tex: String.raw`a_{n + 1} - a_n = \frac{6 - a_n}{2} > 0`, say: "Creciente: la diferencia es positiva porque aₙ < 6." },
      { tex: String.raw`l = \frac{l + 6}{2} \Rightarrow l = 6`, say: "Es monótona y acotada, así que converge; pasamos al límite en la recurrencia.", fig: { from: 0 } },
    ],
    answer: "Converge a 6",
    answerTex: String.raw`\lim a_n = 6`,
  },
  // ── Suma de series ─────────────────────────────────────────────────────
  {
    title: "Una geométrica que empieza en 1/4",
    level: "basico",
    lesson: 4,
    kind: SUMAS,
    statement: "Calcula $$\\sum_{n = 1}^{\\infty} \\frac{3}{4^{n}}.$$",
    steps: [
      { tex: String.raw`r = \frac{a_{n + 1}}{a_n} = \frac{1}{4}`, say: "Es geométrica de razón 1/4, menor que 1: converge." },
      { tex: String.raw`a_1 = \frac{3}{4}`, say: "El primer término es el de n = 1." },
      { tex: String.raw`s = \frac{a_1}{1 - r} = \frac{3/4}{3/4} = 1`, say: "Aplicamos la fórmula de la suma." },
    ],
    answer: "1",
    answerTex: String.raw`1`,
  },
  {
    title: "Suma de dos geométricas",
    level: "medio",
    lesson: 4,
    kind: SUMAS,
    statement: "Calcula $$\\sum_{n = 0}^{\\infty} \\frac{2^{n} + 3^{n}}{6^{n}}.$$",
    steps: [
      { tex: String.raw`\frac{2^n + 3^n}{6^n} = \left(\frac{1}{3}\right)^n + \left(\frac{1}{2}\right)^n`, say: "Separamos en dos fracciones y simplificamos cada base." },
      { tex: String.raw`\sum_{n = 0}^{\infty} \left(\frac{1}{3}\right)^n = \frac{1}{1 - 1/3} = \frac{3}{2}`, say: "La primera es geométrica de razón 1/3 que empieza en 1." },
      { tex: String.raw`\sum_{n = 0}^{\infty} \left(\frac{1}{2}\right)^n = \frac{1}{1 - 1/2} = 2`, say: "La segunda, de razón 1/2." },
      { tex: String.raw`\frac{3}{2} + 2 = \frac{7}{2}`, say: "Las dos convergen, así que la suma es la suma de las sumas." },
    ],
    answer: "7/2",
    answerTex: String.raw`\frac{7}{2}`,
  },
  {
    title: "Una serie telescópica",
    level: "reto",
    lesson: 4,
    kind: SUMAS,
    statement: "Calcula $$\\sum_{n = 1}^{\\infty} \\frac{1}{n(n + 2)}.$$",
    steps: [
      { tex: String.raw`\frac{1}{n(n + 2)} = \frac{1}{2}\left(\frac{1}{n} - \frac{1}{n + 2}\right)`, say: "Descomponemos en fracciones simples." },
      { tex: String.raw`s_n = \frac{1}{2}\left(1 + \frac{1}{2} - \frac{1}{n + 1} - \frac{1}{n + 2}\right)`, say: "Al sumar, cada término se cancela con el de dos lugares más allá: quedan dos al principio y dos al final." },
      { tex: String.raw`\lim s_n = \frac{1}{2} \cdot \frac{3}{2} = \frac{3}{4}`, say: "Los dos del final tienden a 0.", fig: { from: 0 } },
    ],
    answer: "3/4",
    answerTex: String.raw`\frac{3}{4}`,
  },
  // ── Carácter de series ─────────────────────────────────────────────────
  {
    title: "Comparación con 1/n²",
    level: "basico",
    lesson: 5,
    kind: CARACTER,
    statement: "Estudia el carácter de $$\\sum_{n = 1}^{\\infty} \\frac{n + 1}{n^3 + 2}.$$",
    steps: [
      { tex: String.raw`\frac{n + 1}{n^3 + 2} \approx \frac{n}{n^3} = \frac{1}{n^2}`, say: "Términos positivos; las potencias dominantes dan 1/n²." },
      { tex: String.raw`\lim \frac{(n + 1)\,n^2}{n^3 + 2} = 1`, say: "Calculamos el límite del cociente con 1/n²." },
      { tex: String.raw`L = 1,\ p = 2 > 1 \Rightarrow \text{converge}`, say: "Tiene el mismo carácter que la armónica generalizada con p = 2." },
    ],
    answer: "Convergente",
  },
  {
    title: "Comparación con la armónica",
    level: "basico",
    lesson: 5,
    kind: CARACTER,
    statement: "Estudia el carácter de $$\\sum_{n = 1}^{\\infty} \\frac{1}{\\sqrt{n(n + 1)}}.$$",
    steps: [
      { tex: String.raw`\frac{1}{\sqrt{n(n + 1)}} \approx \frac{1}{\sqrt{n^2}} = \frac{1}{n}`, say: "Dentro de la raíz manda n²: se parece a 1/n." },
      { tex: String.raw`\lim \frac{n}{\sqrt{n^2 + n}} = 1`, say: "Calculamos el límite del cociente con 1/n." },
      { tex: String.raw`L = 1,\ p = 1 \Rightarrow \text{diverge}`, say: "Tiene el carácter de la armónica, que diverge." },
    ],
    answer: "Divergente",
  },
  {
    title: "Factorial y potencia con el cociente",
    level: "basico",
    lesson: 6,
    kind: CARACTER,
    statement: "Estudia el carácter de $$\\sum_{n = 1}^{\\infty} \\frac{3^{n}}{n!}.$$",
    steps: [
      { tex: String.raw`\frac{a_{n + 1}}{a_n} = \frac{3^{n + 1}}{(n + 1)!} \cdot \frac{n!}{3^n}`, say: "Hay factorial y potencia: usamos el cociente." },
      { tex: String.raw`\frac{3}{n + 1} \to 0`, say: "Simplificamos: queda un 3 arriba y n + 1 abajo." },
      { tex: String.raw`l = 0 < 1 \Rightarrow \text{converge}`, say: "El límite es menor que 1." },
    ],
    answer: "Convergente",
  },
  {
    title: "Factorial entre n elevado a n",
    level: "reto",
    lesson: 6,
    kind: CARACTER,
    statement: "Estudia el carácter de $$\\sum_{n = 1}^{\\infty} \\frac{n!}{n^{n}}.$$",
    steps: [
      { tex: String.raw`\frac{a_{n + 1}}{a_n} = \frac{(n + 1)!}{(n + 1)^{n + 1}} \cdot \frac{n^n}{n!} = \frac{(n + 1)\,n^n}{(n + 1)^{n + 1}}`, say: "Usamos el cociente y simplificamos el factorial." },
      { tex: String.raw`\frac{n^n}{(n + 1)^n} = \left(\frac{n}{n + 1}\right)^n`, say: "Simplificamos un factor n + 1." },
      { tex: String.raw`\left(1 - \frac{1}{n + 1}\right)^n \to e^{-1}`, say: "Es una indeterminación 1 elevado a infinito: el exponente de e tiende a −1." },
      { tex: String.raw`l = \frac{1}{e} < 1 \Rightarrow \text{converge}`, say: "e es mayor que 1, así que 1/e es menor que 1." },
    ],
    answer: "Convergente",
  },
  {
    title: "Todo elevado a n con la raíz",
    level: "basico",
    lesson: 6,
    kind: CARACTER,
    statement: "Estudia el carácter de $$\\sum_{n = 1}^{\\infty} \\left(\\frac{n}{3n + 1}\\right)^{n}.$$",
    steps: [
      { tex: String.raw`\sqrt[n]{a_n} = \frac{n}{3n + 1}`, say: "Todo el término está elevado a n: la raíz n-ésima lo quita." },
      { tex: String.raw`\lim \frac{n}{3n + 1} = \frac{1}{3}`, say: "Comparamos los términos de grado 1." },
      { tex: String.raw`l = \frac{1}{3} < 1 \Rightarrow \text{converge}`, say: "El límite es menor que 1." },
    ],
    answer: "Convergente",
  },
  {
    title: "Alternada con raíz",
    level: "medio",
    lesson: 7,
    kind: CARACTER,
    statement: "Estudia la convergencia de $$\\sum_{n = 1}^{\\infty} \\frac{(-1)^{n}}{\\sqrt{n}}.$$",
    steps: [
      { tex: String.raw`\sum \left|\frac{(-1)^n}{\sqrt{n}}\right| = \sum \frac{1}{n^{1/2}}`, say: "Sin signos es la armónica generalizada con p = 1/2 ≤ 1: no converge absolutamente." },
      { tex: String.raw`a_n = \frac{1}{\sqrt{n}}\ \text{decrece y}\ a_n \to 0`, say: "Es alternada: comprobamos las condiciones de Leibniz." },
      { tex: String.raw`\text{Leibniz} \Rightarrow \text{converge}`, say: "Converge, pero solo condicionalmente." },
    ],
    answer: "Condicionalmente convergente",
  },
  // ── Series de potencias y desarrollos ──────────────────────────────────
  {
    title: "Intervalo con un extremo dentro",
    level: "medio",
    lesson: 8,
    kind: POTENCIAS,
    statement: "Halla el intervalo de convergencia de $$\\sum_{n = 1}^{\\infty} \\frac{x^{n}}{n\\,2^{n}}.$$",
    steps: [
      { tex: String.raw`\sqrt[n]{\frac{1}{n\,2^n}} = \frac{1}{2\sqrt[n]{n}} \to \frac{1}{2}`, say: "Calculamos L con la raíz; la raíz n-ésima de n tiende a 1." },
      { tex: String.raw`R = \frac{1}{L} = 2`, say: "El radio es 2 y el centro, 0." },
      { tex: String.raw`x = 2:\ \sum \frac{1}{n}\ \text{diverge}`, say: "En el extremo derecho queda la armónica." },
      { tex: String.raw`x = -2:\ \sum \frac{(-1)^n}{n}\ \text{converge}`, say: "En el izquierdo, una alternada que cumple Leibniz.", fig: { from: 0 } },
    ],
    answer: "[−2; 2)",
    answerTex: String.raw`[-2;\ 2)`,
  },
  {
    title: "Intervalo abierto por los dos lados",
    level: "basico",
    lesson: 8,
    kind: POTENCIAS,
    statement: "Halla el intervalo de convergencia de $$\\sum_{n = 1}^{\\infty} \\frac{n\\,x^{n}}{3^{n}}.$$",
    steps: [
      { tex: String.raw`\sqrt[n]{\frac{n}{3^n}} = \frac{\sqrt[n]{n}}{3} \to \frac{1}{3}`, say: "Calculamos L con la raíz." },
      { tex: String.raw`R = 3`, say: "El radio es 3." },
      { tex: String.raw`x = \pm 3:\ \sum n\ \text{y}\ \sum (-1)^n n`, say: "En los extremos el término general no tiende a 0: no convergen." },
    ],
    answer: "(−3; 3)",
    answerTex: String.raw`(-3;\ 3)`,
  },
  {
    title: "Desarrollo a partir de la geométrica",
    level: "medio",
    lesson: 9,
    kind: POTENCIAS,
    statement: "Halla el desarrollo en serie de potencias de $f(x) = \\frac{1}{2 + x}$ en un entorno de 0 y su intervalo de convergencia.",
    steps: [
      { tex: String.raw`\frac{1}{2 + x} = \frac{1}{2} \cdot \frac{1}{1 + x/2}`, say: "Sacamos el 2 factor común para tener la forma 1/(1 + u)." },
      { tex: String.raw`\frac{1}{1 + u} = \sum_{n = 0}^{\infty} (-1)^n u^n,\ |u| < 1`, say: "Usamos el desarrollo conocido." },
      { tex: String.raw`\frac{1}{2 + x} = \sum_{n = 0}^{\infty} \frac{(-1)^n x^n}{2^{n + 1}}`, say: "Sustituimos u = x/2 y multiplicamos por 1/2." },
      { tex: String.raw`\left|\frac{x}{2}\right| < 1 \Rightarrow (-2;\ 2)`, say: "La condición sobre u da el intervalo." },
    ],
    answer: "Σ (−1)ⁿ xⁿ/2ⁿ⁺¹ en (−2; 2)",
    answerTex: String.raw`\sum_{n = 0}^{\infty} \frac{(-1)^n x^n}{2^{n + 1}};\ (-2;\ 2)`,
  },
  {
    title: "Desarrollo derivando",
    level: "medio",
    lesson: 9,
    kind: POTENCIAS,
    statement: "Halla el desarrollo en serie de potencias de $f(x) = \\frac{1}{(1 - x)^{2}}$ en un entorno de 0.",
    steps: [
      { tex: String.raw`\frac{d}{dx}\,\frac{1}{1 - x} = \frac{1}{(1 - x)^2}`, say: "Reconocemos f como la derivada de la geométrica." },
      { tex: String.raw`\frac{1}{1 - x} = \sum_{n = 0}^{\infty} x^n,\ |x| < 1`, say: "Escribimos el desarrollo de la geométrica." },
      { tex: String.raw`\frac{1}{(1 - x)^2} = \sum_{n = 1}^{\infty} n\,x^{n - 1}`, say: "Derivamos término a término; el radio no cambia." },
    ],
    answer: "Σ n xⁿ⁻¹ en (−1; 1)",
    answerTex: String.raw`\sum_{n = 1}^{\infty} n\,x^{n - 1};\ (-1;\ 1)`,
  },
  {
    title: "Sumar una serie con la arcotangente",
    level: "reto",
    lesson: 9,
    kind: POTENCIAS,
    statement: "Calcula $$\\sum_{n = 0}^{\\infty} \\frac{(-1)^{n}}{2n + 1} = 1 - \\frac{1}{3} + \\frac{1}{5} - \\cdots$$",
    steps: [
      { tex: String.raw`\operatorname{arctg} x = \sum_{n = 0}^{\infty} \frac{(-1)^n x^{2n + 1}}{2n + 1}`, say: "Reconocemos la serie de la arcotangente." },
      { tex: String.raw`x = 1:\ \sum \frac{(-1)^n}{2n + 1}`, say: "Nuestra serie es la de x = 1, el extremo del intervalo." },
      { tex: String.raw`\frac{1}{2n + 1} \to 0\ \text{decreciente} \Rightarrow \text{converge}`, say: "Allí converge por Leibniz, y la igualdad sigue valiendo." },
      { tex: String.raw`\operatorname{arctg} 1 = \frac{\pi}{4}`, say: "Evaluamos la función." },
    ],
    answer: "π/4",
    answerTex: String.raw`\frac{\pi}{4}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];

// ── Figuras (graficador de Cálculo) ──────────────────────────────────────

/** Términos de la recurrencia aₙ₊₁ = (aₙ + 6)/2 subiendo hacia 6. */
function RecurrenteFig() {
  const a = (k: number) => 6 - 5 / Math.pow(2, k - 1);
  return (
    <Grafica label="Términos de la sucesión recurrente: crecen y se acercan a 6 sin pasarlo" vista={{ xMin: -0.4, xMax: 10.5, yMin: -0.4, yMax: 7 }} xLabel="n" xMarcas={[{ v: 5, label: "5" }, { v: 10, label: "10" }]} yMarcas={[{ v: 1, label: "1" }, { v: 6, label: "6" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={6} color={CAL.ok} />
          <Terminos e={e} a={a} to={10} palos />
        </>
      )}
    </Grafica>
  );
}

/** Sumas parciales de la telescópica, que suben hacia 3/4. */
function TelescopicaFig() {
  const s = (k: number) => 0.5 * (1.5 - 1 / (k + 1) - 1 / (k + 2));
  return (
    <Grafica label="Sumas parciales de la serie telescópica: suben hacia 3/4" vista={{ xMin: -0.4, xMax: 21, yMin: 0, yMax: 0.9 }} xLabel="n" xMarcas={[{ v: 10, label: "10" }, { v: 20, label: "20" }]} yMarcas={[{ v: 0.75, label: "3/4" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={0.75} color={CAL.ok} />
          <Terminos e={e} a={s} to={20} r={3} />
        </>
      )}
    </Grafica>
  );
}

/** Intervalo [−2; 2): el extremo izquierdo entra y el derecho no. */
function IntervaloFig() {
  return (
    <Grafica label="Intervalo de convergencia de −2 a 2: el extremo izquierdo entra y el derecho no" vista={{ xMin: -3.5, xMax: 3.5, yMin: -1, yMax: 1 }} sinCuadricula xMarcas={[{ v: -2, label: "−2" }, { v: 0, label: "0" }, { v: 2, label: "2" }]} yMarcas={[]}>
      {(e) => (
        <>
          <BandaX e={e} x0={-2} x1={2} color={CAL.ok} opacity={0.14} />
          <Punto e={e} x={-2} y={0} color={CAL.ok} />
          <Punto e={e} x={2} y={0} hueco color={CAL.bad} />
          <Rotulo e={e} x={-2} y={0.5} color={CAL.ok}>
            converge
          </Rotulo>
          <Rotulo e={e} x={2} y={0.5} color={CAL.bad}>
            diverge
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((_, k) =>
  k === 5 ? RecurrenteFig : k === 8 ? TelescopicaFig : k === 15 ? IntervaloFig : (FIGURES_EXAMEN[k - PROPIOS.length] ?? null),
);

export default function SeriesEjercicios() {
  return <ExerciseNotebook id="cal3-ejercicios" title="Sucesiones y series" level="Cálculo; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
