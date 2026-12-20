"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 2.º Bachillerato · 03 Sistemas de ecuaciones lineales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Forma matricial e inversa",
    level: "basico",
    statement: String.raw`Escribe en forma matricial y resuelve con la inversa: $$\begin{cases} x + 2y = 5 \\ 3x - y = 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`\begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 5 \\ 1 \end{pmatrix}`, say: "Escribimos AX = B: coeficientes, incógnitas y términos independientes." },
      { tex: String.raw`|A| = -7 \qquad A^{-1} = \frac{1}{-7}\begin{pmatrix} -1 & -2 \\ -3 & 1 \end{pmatrix}`, say: "Calculamos el determinante: no es nulo, así que hay inversa." },
      { tex: String.raw`X = A^{-1}B = \frac{1}{-7}\begin{pmatrix} -7 \\ -14 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \end{pmatrix}`, say: "Multiplicamos por la inversa.", note: "En el plano, las dos rectas se cortan en (1, 2).", fig: { from: 0 } },
    ],
    answer: "x = 1, y = 2",
    answerTex: String.raw`x = 1,\ y = 2`,
  },
  {
    title: "Regla de Cramer",
    level: "basico",
    statement: String.raw`Resuelve por Cramer: $$\begin{cases} 2x + y = 7 \\ x - y = -1 \end{cases}$$`,
    steps: [
      { tex: String.raw`|A| = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`, say: "Calculamos el determinante del sistema." },
      { tex: String.raw`x = \frac{\begin{vmatrix} 7 & 1 \\ -1 & -1 \end{vmatrix}}{-3} = \frac{-6}{-3} = 2`, say: "Cambiamos la columna de x por los términos independientes." },
      { tex: String.raw`y = \frac{\begin{vmatrix} 2 & 7 \\ 1 & -1 \end{vmatrix}}{-3} = \frac{-9}{-3} = 3`, say: "Hacemos lo mismo con la columna de y." },
    ],
    answer: "x = 2, y = 3",
    answerTex: String.raw`x = 2,\ y = 3`,
  },
  {
    title: "Gauss con la matriz ampliada",
    level: "medio",
    statement: String.raw`Resuelve: $$\begin{cases} x + y + z = 3 \\ x - y + 2z = 2 \\ 2x + y - z = 2 \end{cases}$$`,
    steps: [
      { tex: String.raw`\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 1 & -1 & 2 & 2 \\ 2 & 1 & -1 & 2 \end{array}\right)`, say: "Escribimos la matriz ampliada." },
      { tex: String.raw`\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & -2 & 1 & -1 \\ 0 & -1 & -3 & -4 \end{array}\right)`, say: "Hacemos ceros bajo el primer pivote: F2 − F1 y F3 − 2F1." },
      { tex: String.raw`\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 0 & -2 & 1 & -1 \\ 0 & 0 & -7 & -7 \end{array}\right)`, say: "Hacemos 2F3 − F2: queda escalonada." },
      { tex: String.raw`z = 1 \quad y = 1 \quad x = 1`, say: "Resolvemos de abajo arriba." },
    ],
    answer: "x = y = z = 1",
    answerTex: String.raw`(x,\ y,\ z) = (1,\ 1,\ 1)`,
  },
  {
    title: "Teorema de Rouché–Frobenius",
    level: "medio",
    statement: String.raw`Clasifica el sistema: $$\begin{cases} x + y + z = 1 \\ 2x + 2y + 2z = 3 \end{cases}$$`,
    steps: [
      { tex: String.raw`\operatorname{rg} A = 1`, say: "Calculamos el rango de A: las filas de coeficientes son proporcionales." },
      { tex: String.raw`\operatorname{rg} A^* = 2`, say: "Calculamos el rango de la ampliada: 1 y 3 no guardan la proporción 2." },
      { say: "Comparamos: los rangos son distintos, así que es incompatible.", note: "Geométricamente, son dos planos paralelos." },
    ],
    answer: "Sistema incompatible",
  },
  {
    title: "Los billetes del cajero",
    level: "medio",
    lesson: 11,
    statement: "Un cajero entrega 260 € en 12 billetes de 10, 20 y 50 €. Hay el doble de billetes de 10 que de 50. ¿Cuántos billetes hay de cada clase?",
    steps: [
      { tex: String.raw`\begin{cases} x + y + z = 12 \\ 10x + 20y + 50z = 260 \end{cases} \qquad x = 2z`, say: "Llamamos x, y, z a los billetes de 10, 20 y 50." },
      { tex: String.raw`y + 3z = 12 \qquad 2y + 7z = 26`, say: "Sustituimos x = 2z y dividimos la segunda entre 10." },
      { tex: String.raw`z = 2,\ y = 6,\ x = 4`, say: "Restamos el doble de la primera a la segunda." },
    ],
    answer: "4 de 10 €, 6 de 20 € y 2 de 50 €",
  },
  {
    title: "El test de 60 preguntas",
    level: "medio",
    lesson: 12,
    statement: "Un test tiene 60 preguntas: cada acierto suma 3 puntos, cada fallo resta 1 y las preguntas en blanco no cuentan. Ana saca 136 puntos y dejó en blanco la mitad de preguntas de las que falló. ¿Cuántas acertó?",
    steps: [
      { tex: String.raw`\begin{cases} a + f + b = 60 \\ 3a - f = 136 \end{cases} \qquad f = 2b`, say: "Planteamos aciertos, fallos y blancos." },
      { tex: String.raw`a + 3b = 60 \qquad 3a - 2b = 136`, say: "Sustituimos f = 2b." },
      { tex: String.raw`a = 60 - 3b \;\Rightarrow\; 180 - 11b = 136 \;\Rightarrow\; b = 4`, say: "Resolvemos por sustitución." },
      { tex: String.raw`a = 48,\ f = 8,\ b = 4`, say: "Calculamos el resto." },
    ],
    answer: "Acertó 48 preguntas",
  },
  {
    title: "Discusión con un parámetro",
    level: "reto",
    statement: String.raw`Discute según $a$: $$\begin{cases} x + y = 1 \\ x + ay = 2 \end{cases}$$`,
    steps: [
      { tex: String.raw`|A| = \begin{vmatrix} 1 & 1 \\ 1 & a \end{vmatrix} = a - 1`, say: "Buscamos cuándo se anula el determinante." },
      { tex: String.raw`a \neq 1`, say: "Estudiamos a distinto de 1: rango 2 en A y en la ampliada, compatible determinado.", fig: { from: 0 } },
      { tex: String.raw`a = 1`, say: "Estudiamos a = 1: rango 1 en A y 2 en la ampliada, incompatible.", note: "Las dos rectas son paralelas." },
    ],
    answer: "a ≠ 1: compatible determinado; a = 1: incompatible",
    answerTex: String.raw`a \neq 1:\ \text{SCD} \qquad a = 1:\ \text{SI}`,
  },
  {
    title: "Sistema homogéneo",
    level: "reto",
    statement: String.raw`Resuelve: $$\begin{cases} x + y - z = 0 \\ 2x - y + z = 0 \\ x + 2y - 2z = 0 \end{cases}$$`,
    steps: [
      { tex: String.raw`|A| = 1 \cdot 0 - 1 \cdot (-5) + (-1) \cdot 5 = 0`, say: "Calculamos el determinante: es 0, así que hay más soluciones que la nula.", note: "Un sistema homogéneo siempre tiene la solución nula." },
      { tex: String.raw`E_1 + E_2: \ 3x = 0 \to x = 0`, say: "Sumamos las dos primeras ecuaciones." },
      { tex: String.raw`y = z = \lambda \qquad (0,\ \lambda,\ \lambda)`, say: "Dejamos una incógnita libre: queda y − z = 0." },
    ],
    answer: "Infinitas soluciones (0, λ, λ)",
    answerTex: String.raw`(x,\ y,\ z) = (0,\ \lambda,\ \lambda)`,
  },
  {
    title: "Un sistema que depende de a",
    level: "reto",
    lesson: 9,
    statement: String.raw`Discute según los valores de $a$: $$x + y + z = 1 \qquad x + ay + z = 1 \qquad x + y + az = a$$`,
    steps: [
      { tex: String.raw`|A| = \begin{vmatrix} 1 & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{vmatrix} = (a - 1)^2`, say: "Calculamos el determinante de los coeficientes restando la primera fila a las otras." },
      { tex: String.raw`a \neq 1: \ \operatorname{rg} A = \operatorname{rg} A^* = 3`, say: "Si el determinante no es cero, el sistema es compatible determinado." },
      { tex: String.raw`a = 1: \ x + y + z = 1 \ \text{(tres veces)}`, say: "Con a = 1 las tres ecuaciones son la misma." },
      { tex: String.raw`\operatorname{rg} A = \operatorname{rg} A^* = 1 < 3`, say: "Compatible indeterminado con dos parámetros." },
    ],
    answer: "Si a es distinto de 1, compatible determinado; si a = 1, compatible indeterminado con dos parámetros",
  },
];

function Corte({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={4} y0={-1} y1={4} label="Rectas x + 2y = 5 y 3x − y = 1">
      {(a) => (
        <>
          <Curve a={a} f={(x) => (5 - x) / 2} from={-2} to={4} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 3 * x - 1} from={-2} to={4} k={k} color={C.secant} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={1} y={2} color={C.derivative} label="(1, 2)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Parametro({ beat }: { beat: number }) {
  // La segunda recta gira al cambiar a: de a = 3 hasta a = 1 (paralela).
  const k = useTween(beat >= 2 ? 1 : 0, beat, 2000);
  const aa = 3 - 2 * k;
  return (
    <Ejes x0={-3} x1={4} y0={-2} y1={3} label="Rectas x + y = 1 y x + a·y = 2">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 1 - x} from={-3} to={4} color={C.curve} />
          <Curve a={a} f={(x) => (2 - x) / aa} from={-3} to={4} color={C.secant} />
          <text x={a.X(3.6)} y={a.Y(2.6)} textAnchor="end" fontSize={15} fill={C.secant}>
            {`a = ${aa.toFixed(1).replace(".", ",")}`}
          </text>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Corte,
  null,
  null,
  null,
  null,
  null,
  Parametro,
  null,
  null,
];

export default function SistemasEjercicios() {
  return (
    <ExerciseNotebook id="e2b-sistemas" title="Sistemas de ecuaciones lineales" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as SISTEMAS2B_EJERCICIOS };
