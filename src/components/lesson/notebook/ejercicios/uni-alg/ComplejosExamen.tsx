"use client";

import type { ExerciseSpec, ExerciseStep } from "../ExerciseSheet";

/**
 * University; Álgebra Lineal; Tema 1: problemas de exámenes parciales y de la hoja de problemas, con su enunciado. Van
 * detrás de los ejercicios propios de `ComplejosEjercicios.tsx`, con los mismos tipos (`kind`). En `source` solo se
 * dice si es de examen o de la hoja, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

export const REALES = "Valor absoluto e inecuaciones";
export const BINOMICA = "Operaciones en forma binómica";
export const POLAR = "Forma exponencial y potencias";
export const RAICES = "Raíces n-ésimas";
export const CONDICIONES = "Real, imaginario puro y regiones";
export const POLINOMIOS = "Polinomios con coeficientes reales";

const EXAMEN = "Examen parcial";
const hoja = (n: number) => `Hoja de problemas; ${n}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  {
    title: "Suma de dos valores absolutos mayor que 7",
    level: "medio",
    lesson: 1,
    kind: REALES,
    source: hoja(1),
    statement: r`Resuelve la inecuación $$|x + 1| + |x - 4| > 7.$$`,
    steps: [
      s(r`x < -1:\ -(x + 1) - (x - 4) = 3 - 2x > 7 \Rightarrow x < -2`, "En el primer tramo quitamos las barras cambiando los dos signos."),
      s(r`-1 \le x \le 4:\ (x + 1) - (x - 4) = 5 > 7`, "En el tramo central la suma vale siempre 5, que no supera 7: no hay solución."),
      s(r`x > 4:\ (x + 1) + (x - 4) = 2x - 3 > 7 \Rightarrow x > 5`, "En el último tramo las dos barras se quitan sin cambiar signos."),
    ],
    answer: "(−∞; −2) ∪ (5; +∞)",
    answerTex: r`(-\infty;\,-2) \cup (5;\,+\infty)`,
  },
  {
    title: "Una ecuación con x² y un valor absoluto",
    level: "medio",
    lesson: 1,
    kind: REALES,
    source: hoja(1),
    statement: r`Resuelve la ecuación $$x^2 - |x - 1| = 1.$$`,
    steps: [
      s(r`x \ge 1:\ x^2 - x + 1 = 1 \Rightarrow x(x - 1) = 0`, "Si x ≥ 1, |x − 1| = x − 1; salen 0 y 1, y solo 1 está en el tramo."),
      s(r`x < 1:\ x^2 + x - 1 = 1 \Rightarrow x^2 + x - 2 = 0`, "Si x < 1, |x − 1| = 1 − x y queda una ecuación de segundo grado."),
      s(r`x = \frac{-1 \pm 3}{2} = 1,\ -2`, "De sus raíces, solo −2 cumple x < 1."),
    ],
    answer: "x = −2 y x = 1",
    answerTex: r`x = -2,\quad x = 1`,
  },
  {
    title: "Igualar dos complejos",
    level: "basico",
    lesson: 2,
    kind: BINOMICA,
    source: hoja(2),
    statement: r`Halla los números reales $x$ e $y$ que cumplen $$43 + y\,i = (4 + 3i)(x - 5i).$$`,
    steps: [
      s(r`(4 + 3i)(x - 5i) = 4x - 20i + 3x\,i - 15i^2`, "Multiplicamos término a término."),
      s(r`= (4x + 15) + (3x - 20)\,i`, "Como i² = −1, separamos la parte real y la imaginaria."),
      s(r`4x + 15 = 43,\ 3x - 20 = y`, "Dos complejos son iguales si coinciden sus partes reales y sus partes imaginarias."),
    ],
    answer: "x = 7, y = 1",
    answerTex: r`x = 7,\quad y = 1`,
  },
  {
    title: "Un factor desconocido",
    level: "basico",
    lesson: 2,
    kind: BINOMICA,
    source: hoja(4),
    statement: r`Sea $z_1 = 2 - i$. Halla $w$ tal que $$w\,z_1 = 32 - i.$$`,
    steps: [
      s(r`w = \frac{32 - i}{2 - i} = \frac{(32 - i)(2 + i)}{(2 - i)(2 + i)}`, "Despejamos w y multiplicamos arriba y abajo por el conjugado del denominador."),
      s(r`= \frac{64 + 32i - 2i - i^2}{5} = \frac{65 + 30i}{5}`, "Operamos: abajo queda 2² + 1² = 5."),
    ],
    answer: "w = 13 + 6i",
    answerTex: r`w = 13 + 6i`,
  },
  {
    title: "Un cociente con exponenciales",
    level: "basico",
    lesson: 3,
    kind: POLAR,
    source: hoja(6),
    statement: r`Calcula en forma binómica $$\frac{1 - e^{\pi i/2}}{1 + e^{\pi i/2}}.$$`,
    steps: [
      s(r`e^{\pi i/2} = \cos\frac{\pi}{2} + i\,\operatorname{sen}\frac{\pi}{2} = i`, "Pasamos la exponencial a binómica: es el punto de ángulo π/2 en la circunferencia unidad."),
      s(r`\frac{1 - i}{1 + i} = \frac{(1 - i)^2}{(1 + i)(1 - i)} = \frac{1 - 2i + i^2}{2}`, "Multiplicamos por el conjugado del denominador."),
    ],
    answer: "−i",
    answerTex: r`-i`,
  },
  {
    title: "Producto de potencias",
    level: "medio",
    lesson: 4,
    kind: POLAR,
    source: hoja(7),
    statement: r`Sean $z = 1 + i$ y $w = 1 - \sqrt{3}\,i$. Calcula $z^4 w^2$ en forma exponencial y en forma binómica.`,
    steps: [
      s(r`z = \sqrt{2}\,e^{i\pi/4},\quad w = 2\,e^{-i\pi/3}`, "Pasamos los dos a forma exponencial: z está en el primer cuadrante y w en el cuarto."),
      s(r`z^4 = 4\,e^{i\pi},\quad w^2 = 4\,e^{-2\pi i/3}`, "Aplicamos De Moivre: elevamos el módulo y multiplicamos el ángulo."),
      s(r`z^4 w^2 = 16\,e^{i(\pi - 2\pi/3)} = 16\,e^{i\pi/3}`, "Multiplicamos: se multiplican los módulos y se suman los ángulos."),
      s(r`16\left(\frac{1}{2} + \frac{\sqrt{3}}{2}\,i\right) = 8 + 8\sqrt{3}\,i`, "Volvemos a binómica con el coseno y el seno de π/3."),
    ],
    answer: "16e^(iπ/3) = 8 + 8√3 i",
    answerTex: r`16\,e^{i\pi/3} = 8 + 8\sqrt{3}\,i`,
  },
  {
    title: "Girar un complejo π/4",
    level: "basico",
    lesson: 4,
    kind: POLAR,
    source: hoja(9),
    statement: r`Gira el complejo $3 + i$ un ángulo de $\frac{\pi}{4}$ alrededor del origen.`,
    steps: [
      s(r`e^{i\pi/4} = \frac{\sqrt{2}}{2}(1 + i)`, "Girar π/4 es multiplicar por el complejo de módulo 1 y ángulo π/4."),
      s(r`(3 + i)\,\frac{\sqrt{2}}{2}(1 + i) = \frac{\sqrt{2}}{2}(3 + 3i + i - 1)`, "Multiplicamos (3 + i)(1 + i)."),
      s(r`= \frac{\sqrt{2}}{2}(2 + 4i)`, "Agrupamos la parte real y la imaginaria."),
    ],
    answer: "√2 + 2√2 i",
    answerTex: r`\sqrt{2} + 2\sqrt{2}\,i`,
  },
  {
    title: "Exponenciales con parte real",
    level: "medio",
    lesson: 4,
    kind: POLAR,
    source: EXAMEN,
    statement: r`Calcula en forma binómica $$e^{i\pi} + \frac{e^{2 + i\pi}}{e^{-i\pi/2}}.$$`,
    steps: [
      s(r`e^{i\pi} = -1`, "El primer sumando es el punto de ángulo π en la circunferencia unidad."),
      s(r`\frac{e^{2 + i\pi}}{e^{-i\pi/2}} = e^{2}\,e^{i(\pi + \pi/2)} = e^{2}\,e^{3\pi i/2}`, "Separamos e² como módulo y restamos los ángulos."),
      s(r`e^{3\pi i/2} = -i`, "El ángulo 3π/2 apunta hacia abajo: es −i."),
    ],
    answer: "−1 − e² i",
    answerTex: r`-1 - e^{2}\,i`,
  },
  {
    title: "Un cociente con un conjugado",
    level: "reto",
    lesson: 4,
    kind: POLAR,
    source: EXAMEN,
    statement: r`Sean $z_1 = \sqrt{3} + i$ y $z_2 = 2\,e^{-i\pi/6}$. Calcula $$w = \frac{\overline{z_1} + z_2}{z_1^2\,z_2}.$$`,
    steps: [
      s(r`z_1 = 2\,e^{i\pi/6},\quad \overline{z_1} = 2\,e^{-i\pi/6} = z_2`, "Pasamos z₁ a exponencial: su conjugado coincide con z₂."),
      s(r`\overline{z_1} + z_2 = 4\,e^{-i\pi/6}`, "El numerador es el doble de z₂."),
      s(r`z_1^2\,z_2 = 4\,e^{i\pi/3} \cdot 2\,e^{-i\pi/6} = 8\,e^{i\pi/6}`, "Calculamos el denominador sumando ángulos."),
      s(r`w = \frac{4}{8}\,e^{i(-\pi/6 - \pi/6)} = \frac{1}{2}\,e^{-i\pi/3}`, "Dividimos módulos y restamos ángulos."),
    ],
    answer: "w = ½e^(−iπ/3) = 1/4 − √3/4 i",
    answerTex: r`w = \frac{1}{2}\,e^{-i\pi/3} = \frac{1}{4} - \frac{\sqrt{3}}{4}\,i`,
  },
  {
    title: "Raíces cuartas de 16",
    level: "basico",
    lesson: 5,
    kind: RAICES,
    source: hoja(10),
    statement: r`Resuelve la ecuación $$z^4 - 16 = 0.$$`,
    steps: [
      s(r`z^4 = 16 = 16\,e^{i \cdot 0}`, "Despejamos z⁴ y escribimos 16 en forma exponencial."),
      s(r`z_k = 2\,e^{i\,2k\pi/4} = 2\,e^{ik\pi/2},\ k = 0, 1, 2, 3`, "Las cuatro raíces tienen módulo 2 y ángulos separados π/2."),
    ],
    answer: "z = 2, 2i, −2, −2i",
    answerTex: r`z = 2,\ 2i,\ -2,\ -2i`,
  },
  {
    title: "Un complejo cuyo conjugado es su cuadrado",
    level: "reto",
    lesson: 5,
    kind: RAICES,
    source: hoja(11),
    statement: r`Halla todos los complejos que cumplen $$\overline{z} = z^2.$$`,
    steps: [
      s(r`|\overline{z}| = |z|^2 \Rightarrow |z| = |z|^2`, "Tomamos módulos en los dos lados: el conjugado tiene el mismo módulo."),
      s(r`|z| = 0 \ \text{o}\ |z| = 1`, "Resolvemos: o z es 0, o está en la circunferencia unidad."),
      s(r`|z| = 1 \Rightarrow \overline{z} = \frac{1}{z} \Rightarrow z^3 = 1`, "Si |z| = 1, el conjugado es el inverso, y la ecuación pasa a ser z³ = 1."),
      s(r`z = e^{2k\pi i/3}:\ 1,\ -\frac{1}{2} \pm \frac{\sqrt{3}}{2}\,i`, "Calculamos las tres raíces cúbicas de 1."),
    ],
    answer: "z = 0, 1, −1/2 ± √3/2 i",
    answerTex: r`z = 0,\ 1,\ -\frac{1}{2} \pm \frac{\sqrt{3}}{2}\,i`,
  },
  {
    title: "¿Cuándo es imaginario puro (1 + z)/(1 − z)?",
    level: "reto",
    lesson: 6,
    kind: CONDICIONES,
    source: hoja(8),
    statement: r`Demuestra que, para $z \ne 1$, $$\frac{1 + z}{1 - z}$$ es imaginario puro si y solo si $|z| = 1$.`,
    steps: [
      s(r`\frac{(1 + z)(1 - \overline{z})}{|1 - z|^2}`, "Multiplicamos arriba y abajo por el conjugado del denominador."),
      s(r`(1 + z)(1 - \overline{z}) = 1 - |z|^2 + (z - \overline{z})`, "Desarrollamos el numerador, con z·z̄ = |z|²."),
      s(r`z - \overline{z} = 2i\,\text{Im}\,z`, "La resta de un complejo y su conjugado es imaginaria pura."),
      s(r`\text{Re} = \frac{1 - |z|^2}{|1 - z|^2} = 0 \iff |z| = 1`, "La parte real se anula justo cuando |z| = 1."),
    ],
    answer: "Imaginario puro ⇔ |z| = 1",
    answerTex: r`\text{imaginario puro} \iff |z| = 1`,
  },
  {
    title: "¿Cuándo es real z̄/(2z + i)?",
    level: "reto",
    lesson: 6,
    kind: CONDICIONES,
    source: EXAMEN,
    statement: r`Con $z = x + yi$, halla los complejos para los que $$w = \frac{\overline{z}}{2z + i}$$ es un número real y dibuja el conjunto.`,
    steps: [
      s(r`w = \frac{(x - yi)\,\bigl(2x - (2y + 1)\,i\bigr)}{4x^2 + (2y + 1)^2}`, "Multiplicamos por el conjugado de 2z + i = 2x + (2y + 1)i."),
      s(r`\text{Im}: -x(2y + 1) - 2xy = -x(4y + 1)`, "Nos quedamos con la parte imaginaria del numerador."),
      s(r`x(4y + 1) = 0 \Rightarrow x = 0\ \text{o}\ y = -\frac{1}{4}`, "La igualamos a 0."),
      s(r`z \ne -\frac{i}{2}`, "Quitamos el punto que anula el denominador, que está en el eje imaginario."),
    ],
    answer: "Eje imaginario y recta Im z = −1/4, sin −i/2",
    answerTex: r`x = 0\ \text{o}\ y = -\tfrac{1}{4};\quad z \ne -\tfrac{i}{2}`,
  },
  {
    title: "Polinomio con raíces −3 y 2 + i",
    level: "medio",
    lesson: 7,
    kind: POLINOMIOS,
    source: hoja(13),
    statement: r`Halla un polinomio de grado 3 con coeficientes reales que tenga las raíces $-3$ y $2 + i$.`,
    steps: [
      s(r`2 + i \Rightarrow 2 - i`, "Como los coeficientes son reales, el conjugado también es raíz."),
      s(r`(x - 2 - i)(x - 2 + i) = (x - 2)^2 + 1 = x^2 - 4x + 5`, "La pareja conjugada da un factor real de grado 2."),
      s(r`(x + 3)(x^2 - 4x + 5)`, "Añadimos el factor de la raíz −3 y desarrollamos."),
    ],
    answer: "x³ − x² − 7x + 15",
    answerTex: r`x^3 - x^2 - 7x + 15`,
  },
  {
    title: "Factorizar x⁴ + 2x² + 1",
    level: "basico",
    lesson: 7,
    kind: POLINOMIOS,
    source: hoja(15),
    statement: r`Factoriza en los reales y en los complejos $$x^4 + 2x^2 + 1.$$`,
    steps: [
      s(r`x^4 + 2x^2 + 1 = (x^2 + 1)^2`, "Reconocemos el cuadrado de una suma."),
      s(r`x^2 + 1 = (x - i)(x + i)`, "En los reales x² + 1 no se parte; en los complejos tiene las raíces ±i."),
      s(r`(x - i)^2 (x + i)^2`, "Elevamos al cuadrado: i y −i son raíces dobles."),
    ],
    answer: "(x² + 1)² en ℝ; (x − i)²(x + i)² en los complejos",
    answerTex: r`(x^2 + 1)^2 = (x - i)^2 (x + i)^2`,
  },
];
