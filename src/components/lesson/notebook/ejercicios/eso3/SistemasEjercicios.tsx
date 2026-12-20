"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 3.º ESO · 06 Sistemas de ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Sustitución",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve el sistema: $$\begin{cases} y = 2x - 1 \\ 3x + y = 9 \end{cases}$$`,
    steps: [
      { tex: String.raw`3x + (2x - 1) = 9`, say: "Sustituimos la y, que ya está despejada, en la segunda." },
      { tex: String.raw`5x - 1 = 9 \paso{Sumo 1 y divido entre 5} x = 2`, say: "Resolvemos la ecuación de una incógnita." },
      { tex: String.raw`y = 2 \cdot 2 - 1 = 3`, say: "Volvemos a la primera para calcular y.", fig: { from: 0 } },
    ],
    answer: "x = 2, y = 3",
    answerTex: String.raw`x = 2,\ y = 3`,
  },
  {
    title: "Igualación",
    level: "basico",
    statement: String.raw`Resuelve el sistema: $$\begin{cases} y = x + 4 \\ y = -2x + 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`x + 4 = -2x + 1`, say: "Igualamos lo que vale la y en cada ecuación." },
      { tex: String.raw`3x = -3 \paso{Divido entre 3} x = -1`, say: "Despejamos x." },
      { tex: String.raw`y = -1 + 4 = 3`, say: "Calculamos y en cualquiera de las dos.", fig: { from: 0 } },
    ],
    answer: "x = −1, y = 3",
    answerTex: String.raw`x = -1,\ y = 3`,
  },
  {
    title: "Suma 150 y diferencia 38",
    level: "basico",
    lesson: 5,
    statement: "Halla dos números cuya suma es 150 y cuya diferencia es 38.",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 150 \\ x - y = 38 \end{cases}`, say: "Llamamos x al mayor e y al menor y escribimos las dos condiciones." },
      { tex: String.raw`2x = 188 \;\Rightarrow\; x = 94`, say: "Sumamos las dos ecuaciones: la y desaparece." },
      { tex: String.raw`94 + y = 150 \;\Rightarrow\; y = 56`, say: "Sustituimos en la primera para sacar y." },
    ],
    answer: "Los números son 94 y 56",
  },
  {
    title: "Los libros del librero",
    level: "basico",
    lesson: 5,
    statement: "Un librero vende 40 libros, unos a 30 € y otros a 25 €, y saca 1 090 €. ¿Cuántos libros vende de cada precio?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 40 \\ 30x + 25y = 1\,090 \end{cases}`, say: "Llamamos x a los libros de 30 € e y a los de 25 €: una ecuación cuenta libros y otra, euros." },
      { tex: String.raw`y = 40 - x \;\Rightarrow\; 30x + 25\,(40 - x) = 1\,090`, say: "Despejamos y en la primera y la sustituimos en la segunda." },
      { tex: String.raw`30x + 1\,000 - 25x = 1\,090 \;\Rightarrow\; 5x = 90 \;\Rightarrow\; x = 18`, say: "Quitamos el paréntesis y despejamos x." },
      { tex: String.raw`y = 40 - 18 = 22`, say: "Calculamos y." },
    ],
    answer: "18 libros de 30 € y 22 libros de 25 €",
  },
  {
    title: "Reducción",
    level: "medio",
    statement: String.raw`Resuelve el sistema: $$\begin{cases} 2x + 3y = 12 \\ 4x - 3y = 6 \end{cases}$$`,
    steps: [
      { say: "Observamos que las y llevan coeficientes opuestos, 3 y −3: al sumar, desaparecen." },
      { tex: String.raw`6x = 18 \paso{Divido entre 6} x = 3`, say: "Sumamos miembro a miembro." },
      { tex: String.raw`2 \cdot 3 + 3y = 12 \quad 3y = 6 \quad y = 2`, say: "Sustituimos en la primera.", fig: { from: 0 } },
    ],
    answer: "x = 3, y = 2",
    answerTex: String.raw`x = 3,\ y = 2`,
  },
  {
    title: "Rectas paralelas",
    level: "medio",
    lesson: 3,
    statement: String.raw`¿Cuántas soluciones tiene este sistema? $$\begin{cases} x + 2y = 4 \\ 2x + 4y = 3 \end{cases}$$`,
    steps: [
      { tex: String.raw`2x + 4y = 8`, say: "Multiplicamos la primera por 2 para compararla con la segunda." },
      { tex: String.raw`2x + 4y = 8 \qquad 2x + 4y = 3`, say: "Comparamos: la misma expresión no puede valer 8 y 3 a la vez." },
      { say: "Concluimos que no hay solución: las rectas son paralelas.", fig: { from: 0 } },
    ],
    answer: "Ninguna: es un sistema incompatible",
  },
  {
    title: "Botellas de aceite",
    level: "medio",
    lesson: 5,
    statement: "Una cooperativa envasa 1 700 litros de aceite en 1 000 botellas, unas de 1,5 L y otras de 2 L. ¿Cuántas botellas de cada tamaño usa?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 1\,000 \\ 1{,}5x + 2y = 1\,700 \end{cases}`, say: "Llamamos x a las botellas de 1,5 L e y a las de 2 L: contamos botellas y litros." },
      { tex: String.raw`1{,}5x + 2\,(1\,000 - x) = 1\,700`, say: "Sustituimos y = 1 000 − x en la segunda." },
      { tex: String.raw`2\,000 - 0{,}5x = 1\,700 \;\Rightarrow\; 0{,}5x = 300 \;\Rightarrow\; x = 600`, say: "Reducimos y despejamos x." },
      { tex: String.raw`y = 1\,000 - 600 = 400`, say: "Calculamos y." },
    ],
    answer: "600 botellas de 1,5 L y 400 de 2 L",
  },
  {
    title: "Chicas en ESO y Bachillerato",
    level: "medio",
    lesson: 5,
    statement: "Un instituto tiene 400 estudiantes entre ESO y Bachillerato. Son chicas el 45 % de los de ESO y el 55 % de los de Bachillerato, 190 chicas en total. ¿Cuántos estudiantes hay en cada etapa?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 400 \\ 0{,}45x + 0{,}55y = 190 \end{cases}`, say: "Llamamos x a los de ESO e y a los de Bachillerato: contamos estudiantes y chicas." },
      { tex: String.raw`0{,}45x + 0{,}55\,(400 - x) = 190`, say: "Sustituimos y = 400 − x." },
      { tex: String.raw`220 - 0{,}10x = 190 \;\Rightarrow\; 0{,}10x = 30 \;\Rightarrow\; x = 300`, say: "Reducimos y despejamos x." },
      { tex: String.raw`y = 400 - 300 = 100`, say: "Calculamos y." },
    ],
    answer: "300 en ESO y 100 en Bachillerato",
  },
  {
    title: "La misma recta",
    level: "reto",
    lesson: 3,
    statement: String.raw`¿Cuántas soluciones tiene este sistema? $$\begin{cases} x - y = 2 \\ 3x - 3y = 6 \end{cases}$$`,
    steps: [
      { tex: String.raw`3x - 3y = 6 \quad \to \quad x - y = 2`, say: "Dividimos la segunda entre 3: sale la primera." },
      { say: "Concluimos que las dos rectas coinciden.", fig: { from: 0 } },
      { tex: String.raw`(2,\,0) \quad (3,\,1) \quad (4,\,2) \ldots`, say: "Damos puntos de la recta: todos son solución." },
    ],
    answer: "Infinitas: es un sistema compatible indeterminado",
  },
  {
    title: "Mezcla de café",
    level: "reto",
    lesson: 5,
    statement: (
      <p>Se mezclan café de 8 €/kg y café de 12 €/kg para obtener 20 kg a 9,60 €/kg. ¿Cuántos kilos de cada tipo se usan?</p>
    ),
    steps: [
      { tex: String.raw`x + y = 20`, say: "Llamamos x a los kilos del barato e y a los del caro: entre los dos, 20 kg." },
      { tex: String.raw`8x + 12y = 20 \cdot 9{,}60 = 192`, say: "Igualamos el dinero de la mezcla a la suma del de cada parte." },
      { tex: String.raw`8\,(20 - y) + 12y = 192 \quad 4y = 32 \quad y = 8`, say: "Despejamos x = 20 − y y sustituimos." },
      { tex: String.raw`x = 20 - 8 = 12`, say: "Calculamos los kilos de café barato." },
    ],
    answer: "12 kg del de 8 €/kg y 8 kg del de 12 €/kg",
  },
  {
    title: "Madre e hijo hace 10 años",
    level: "reto",
    lesson: 5,
    statement: "Las edades de una madre y su hijo suman 62 años. Hace 10 años, la madre tenía 5 veces la edad del hijo. ¿Qué edad tiene cada uno?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 62 \\ x - 10 = 5\,(y - 10) \end{cases}`, say: "Llamamos x a la madre e y al hijo; hace 10 años los dos tenían 10 menos." },
      { tex: String.raw`x - 10 = 5y - 50 \;\Rightarrow\; x = 5y - 40`, say: "Quitamos el paréntesis y despejamos x." },
      { tex: String.raw`5y - 40 + y = 62 \;\Rightarrow\; 6y = 102 \;\Rightarrow\; y = 17`, say: "Sustituimos en la primera y despejamos y." },
      { tex: String.raw`x = 62 - 17 = 45`, say: "Calculamos la edad de la madre." },
    ],
    answer: "La madre tiene 45 años y el hijo, 17",
  },
  {
    title: "Cociente 3 y resto 2",
    level: "reto",
    lesson: 5,
    statement: "Dos números suman 50. Al dividir el mayor entre el menor, el cociente es 3 y el resto 2. ¿Qué números son?",
    steps: [
      { tex: String.raw`\text{dividendo} = \text{divisor} \cdot \text{cociente} + \text{resto}`, say: "Recordamos la prueba de la división." },
      { tex: String.raw`\begin{cases} x + y = 50 \\ x = 3y + 2 \end{cases}`, say: "Llamamos x al mayor, que es el dividendo, e y al menor, el divisor." },
      { tex: String.raw`3y + 2 + y = 50 \;\Rightarrow\; 4y = 48 \;\Rightarrow\; y = 12`, say: "Sustituimos x en la primera y despejamos." },
      { tex: String.raw`x = 3 \cdot 12 + 2 = 38`, say: "Calculamos el mayor." },
    ],
    answer: "Los números son 38 y 12",
  },
  {
    title: "Cazadora y deportivas rebajadas",
    level: "reto",
    lesson: 5,
    statement: "He pagado 108 € por una cazadora y unas deportivas. En la cazadora me rebajaron el 20 % y en las deportivas, el 10 %, y así me ahorré 22 €. ¿Cuánto costaban sin rebaja?",
    steps: [
      { tex: String.raw`x + y = 108 + 22 = 130`, say: "Lo que costaban juntas sin rebaja es lo pagado más lo ahorrado." },
      { tex: String.raw`0{,}20x + 0{,}10y = 22`, say: "El ahorro es el 20 % de la cazadora más el 10 % de las deportivas." },
      { tex: String.raw`0{,}20x + 0{,}10\,(130 - x) = 22 \;\Rightarrow\; 0{,}10x = 9 \;\Rightarrow\; x = 90`, say: "Sustituimos y = 130 − x y despejamos." },
      { tex: String.raw`y = 130 - 90 = 40`, say: "Calculamos el precio de las deportivas." },
    ],
    answer: "La cazadora costaba 90 € y las deportivas, 40 €",
  },
];

const lineFig =
  (lines: { f: (x: number) => number; color: string }[], box: [number, number, number, number], draw: number, cut?: [number, number], label?: string): ExerciseFigure =>
  function Fig({ beat }) {
    const k = useTween(beat >= draw ? 1 : 0, beat, 1600);
    const [x0, x1, y0, y1] = box;
    return (
      <Ejes x0={x0} x1={x1} y0={y0} y1={y1} label="Rectas del sistema">
        {(a) => (
          <>
            {lines.map((l, i) => (
              <Curve key={i} a={a} f={l.f} from={x0} to={x1} k={k} color={l.color} dashed={i === 1 && lines.length === 2 && !cut && label === "same"} />
            ))}
            {cut && (
              <Show at={draw} beat={beat}>
                <Dot a={a} x={cut[0]} y={cut[1]} color={C.derivative} label={`(${cut[0] < 0 ? `−${-cut[0]}` : cut[0]}, ${cut[1]})`} />
              </Show>
            )}
          </>
        )}
      </Ejes>
    );
  };

const FIGURES: (ExerciseFigure | null)[] = [
  lineFig(
    [
      { f: (x) => 2 * x - 1, color: C.curve },
      { f: (x) => 9 - 3 * x, color: C.tangent },
    ],
    [0, 4, -1, 7],
    3,
    [2, 3],
  ),
  lineFig(
    [
      { f: (x) => x + 4, color: C.curve },
      { f: (x) => -2 * x + 1, color: C.tangent },
    ],
    [-3, 2, -1, 6],
    3,
    [-1, 3],
  ),
  null,
  null,
  lineFig(
    [
      { f: (x) => (12 - 2 * x) / 3, color: C.curve },
      { f: (x) => (4 * x - 6) / 3, color: C.tangent },
    ],
    [0, 6, -1, 6],
    3,
    [3, 2],
  ),
  lineFig(
    [
      { f: (x) => (4 - x) / 2, color: C.curve },
      { f: (x) => (3 - 2 * x) / 4, color: C.tangent },
    ],
    [-2, 5, -1, 4],
    3,
  ),
  null,
  null,
  lineFig(
    [
      { f: (x) => x - 2, color: C.curve },
      { f: (x) => x - 2, color: C.tangent },
    ],
    [-1, 6, -3, 4],
    2,
    undefined,
    "same",
  ),
  null,
  null,
  null,
  null,
];

export default function SistemasEjercicios() {
  return (
    <ExerciseNotebook id="e3e-sistemas" title="Sistemas de ecuaciones" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as SISTEMAS3_EJERCICIOS };
