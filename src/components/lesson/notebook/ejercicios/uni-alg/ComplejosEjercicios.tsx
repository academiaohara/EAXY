"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { BINOMICA, CONDICIONES, EXERCISES_EXAMEN, POLAR, POLINOMIOS, RAICES, REALES } from "./ComplejosExamen";

/**
 * University; Álgebra Lineal; Tema 1 Números reales y complejos: ejercicios propios, uno o dos por lección, y detrás
 * los de examen y de la hoja (`ComplejosExamen.tsx`). Dudas del tutor en `src/lib/tutor/dudas/uni-alg1.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const PROPIOS: ExerciseSpec[] = [
  {
    title: "Un valor absoluto menor o igual que 5",
    level: "basico",
    lesson: 1,
    kind: REALES,
    statement: r`Resuelve la inecuación $$|2x - 1| \le 5.$$`,
    steps: [
      s(r`-5 \le 2x - 1 \le 5`, "Quitamos el valor absoluto: lo de dentro queda entre −5 y 5."),
      s(r`-4 \le 2x \le 6`, "Sumamos 1 en las tres partes."),
      s(r`-2 \le x \le 3`, "Dividimos entre 2, que es positivo y no cambia las desigualdades."),
    ],
    answer: "[−2; 3]",
    answerTex: r`[-2;\,3]`,
  },
  {
    title: "A la misma distancia de 2 que de −4",
    level: "basico",
    lesson: 1,
    kind: REALES,
    statement: r`Resuelve la ecuación $$|x - 2| = |x + 4|.$$`,
    steps: [
      s(r`x - 2 = x + 4`, "Si lo de dentro es igual, queda −2 = 4: no hay solución por aquí."),
      s(r`x - 2 = -(x + 4) \Rightarrow 2x = -2`, "Si lo de dentro es opuesto, despejamos x."),
    ],
    answer: "x = −1",
    answerTex: r`x = -1`,
  },
  {
    title: "Producto y cociente en forma binómica",
    level: "basico",
    lesson: 2,
    kind: BINOMICA,
    statement: r`Con $z = 2 + 3i$ y $w = 1 - i$, calcula $z\,w$ y $\dfrac{z}{w}$.`,
    steps: [
      s(r`z\,w = 2 - 2i + 3i - 3i^2 = 5 + i`, "Multiplicamos término a término y usamos i² = −1."),
      s(r`\frac{z}{w} = \frac{(2 + 3i)(1 + i)}{(1 - i)(1 + i)} = \frac{2 + 2i + 3i + 3i^2}{2}`, "Multiplicamos arriba y abajo por el conjugado de w."),
      s(r`= \frac{-1 + 5i}{2}`, "Agrupamos la parte real y la imaginaria."),
    ],
    answer: "zw = 5 + i; z/w = −1/2 + 5/2 i",
    answerTex: r`z\,w = 5 + i;\quad \frac{z}{w} = -\frac{1}{2} + \frac{5}{2}\,i`,
  },
  {
    title: "Una potencia alta de i",
    level: "basico",
    lesson: 2,
    kind: BINOMICA,
    statement: r`Calcula $$i^{2027}.$$`,
    steps: [
      s(r`2027 = 4 \cdot 506 + 3`, "Dividimos el exponente entre 4, porque i⁴ = 1."),
      s(r`i^{2027} = (i^4)^{506}\, i^3 = i^3`, "Los bloques de cuatro valen 1; solo cuenta el resto."),
    ],
    answer: "−i",
    answerTex: r`i^{2027} = -i`,
  },
  {
    title: "Forma exponencial de un complejo del segundo cuadrante",
    level: "basico",
    lesson: 3,
    kind: POLAR,
    statement: r`Escribe en forma exponencial $$z = -1 + \sqrt{3}\,i.$$`,
    steps: [
      s(r`|z| = \sqrt{1 + 3} = 2`, "Calculamos el módulo con Pitágoras."),
      s(r`\operatorname{arctg}\frac{\sqrt{3}}{-1} = -\frac{\pi}{3}`, "La arcotangente da un ángulo del cuarto cuadrante, pero z está en el segundo."),
      s(r`\theta = -\frac{\pi}{3} + \pi = \frac{2\pi}{3}`, "Sumamos π para pasar al cuadrante correcto."),
    ],
    answer: "z = 2e^(2πi/3)",
    answerTex: r`z = 2\,e^{2\pi i/3}`,
  },
  {
    title: "Una potencia con De Moivre",
    level: "medio",
    lesson: 4,
    kind: POLAR,
    statement: r`Calcula $$(1 + i)^{10}.$$`,
    steps: [
      s(r`1 + i = \sqrt{2}\,e^{i\pi/4}`, "Pasamos la base a forma exponencial."),
      s(r`(1 + i)^{10} = (\sqrt{2})^{10}\, e^{10\pi i/4} = 32\,e^{5\pi i/2}`, "Elevamos el módulo y multiplicamos el ángulo por 10."),
      s(r`\frac{5\pi}{2} - 2\pi = \frac{\pi}{2} \Rightarrow 32\,e^{i\pi/2}`, "Quitamos una vuelta entera: el ángulo es π/2."),
    ],
    answer: "32i",
    answerTex: r`(1 + i)^{10} = 32\,i`,
  },
  {
    title: "Raíces cúbicas de −27i",
    level: "medio",
    lesson: 5,
    kind: RAICES,
    statement: r`Resuelve $$z^3 = -27i.$$`,
    steps: [
      s(r`-27i = 27\,e^{-i\pi/2}`, "Pasamos −27i a forma exponencial: apunta hacia abajo."),
      s(r`z_k = 3\,e^{i\frac{-\pi/2 + 2k\pi}{3}},\ k = 0, 1, 2`, "Sacamos la raíz cúbica del módulo y repartimos el ángulo."),
      s(r`-\frac{\pi}{6},\quad \frac{\pi}{2},\quad \frac{7\pi}{6} - 2\pi = -\frac{5\pi}{6}`, "Damos valores a k y dejamos el último ángulo en (−π; π]."),
    ],
    answer: "3e^(−iπ/6), 3i, 3e^(−5πi/6)",
    answerTex: r`3\,e^{-i\pi/6},\quad 3i,\quad 3\,e^{-5\pi i/6}`,
  },
  {
    title: "Un cociente real",
    level: "basico",
    lesson: 6,
    kind: CONDICIONES,
    statement: r`Halla el número real $a$ para el que $$\frac{a + i}{1 + i}$$ es un número real.`,
    steps: [
      s(r`\frac{(a + i)(1 - i)}{2} = \frac{a - a\,i + i - i^2}{2}`, "Multiplicamos arriba y abajo por el conjugado de 1 + i."),
      s(r`= \frac{(a + 1) + (1 - a)\,i}{2}`, "Separamos la parte real y la imaginaria."),
      s(r`1 - a = 0`, "Para que sea real, anulamos la parte imaginaria."),
    ],
    answer: "a = 1",
    answerTex: r`a = 1`,
  },
  {
    title: "Un polinomio con la raíz 1 + 2i",
    level: "medio",
    lesson: 7,
    kind: POLINOMIOS,
    statement: r`Halla el polinomio mónico de grado 3 con coeficientes reales que tiene las raíces $1$ y $1 + 2i$.`,
    steps: [
      s(r`1 + 2i \Rightarrow 1 - 2i`, "Con coeficientes reales, el conjugado también es raíz."),
      s(r`(x - 1)^2 + 4 = x^2 - 2x + 5`, "Multiplicamos la pareja conjugada: sale un factor real."),
      s(r`(x - 1)(x^2 - 2x + 5)`, "Añadimos el factor de la raíz 1 y desarrollamos."),
    ],
    answer: "x³ − 3x² + 7x − 5",
    answerTex: r`x^3 - 3x^2 + 7x - 5`,
  },
  {
    title: "Factorizar sacando factor común",
    level: "basico",
    lesson: 7,
    kind: POLINOMIOS,
    statement: r`Factoriza en los reales y en los complejos $$x^3 + x^2 + 4x + 4.$$`,
    steps: [
      s(r`x^2(x + 1) + 4(x + 1) = (x + 1)(x^2 + 4)`, "Agrupamos de dos en dos y sacamos x + 1 factor común."),
      s(r`x^2 + 4 = (x - 2i)(x + 2i)`, "x² + 4 no tiene raíces reales; en los complejos sus raíces son ±2i."),
    ],
    answer: "(x + 1)(x² + 4) = (x + 1)(x − 2i)(x + 2i)",
    answerTex: r`(x + 1)(x^2 + 4) = (x + 1)(x - 2i)(x + 2i)`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];
/** Número de ejercicios propios: los de examen van detrás. */
export const PROPIOS_COUNT = PROPIOS.length;

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function ComplejosEjercicios() {
  return (
    <ExerciseNotebook id="alg1-ejercicios" title="Números reales y complejos" level="Álgebra Lineal; Tema 1" exercises={EXERCISES} figures={FIGURES} />
  );
}
