"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 1.º Bachillerato · 07 Límites y continuidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Indeterminación 0/0",
    level: "basico",
    lesson: 9,
    statement: String.raw`Calcula: $$\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$$`,
    steps: [
      { tex: String.raw`\frac{4 - 4}{2 - 2} = \frac{0}{0}`, say: "Sustituimos: sale una indeterminación 0/0." },
      { tex: String.raw`\frac{(x - 2)(x + 2)}{x - 2} = x + 2`, say: "Factorizamos y simplificamos el factor que se anula." },
      { tex: String.raw`\lim_{x \to 2} (x + 2) = 4`, say: "Calculamos el límite.", note: "La gráfica es una recta con un hueco en x = 2.", fig: { from: 0 } },
    ],
    answer: "El límite es 4",
    answerTex: String.raw`\lim_{x \to 2} \frac{x^2 - 4}{x - 2} = 4`,
  },
  {
    title: "Límite en el infinito",
    level: "basico",
    lesson: 10,
    statement: String.raw`Calcula: $$\lim_{x \to +\infty} \frac{2x^2 - x}{x^2 + 3}$$`,
    steps: [
      { say: "Comparamos los grados: son iguales, así que el límite es el cociente de los coeficientes principales." },
      { tex: String.raw`\lim_{x \to +\infty} \frac{2x^2 - x}{x^2 + 3} = \frac{2}{1} = 2`, say: "Calculamos el límite: hay una asíntota horizontal y = 2.", fig: { from: 0 } },
    ],
    answer: "El límite es 2",
    answerTex: String.raw`\lim_{x \to +\infty} \frac{2x^2 - x}{x^2 + 3} = 2`,
  },
  {
    title: "Asíntota vertical",
    level: "medio",
    lesson: 4,
    statement: String.raw`Estudia los límites laterales en $x = 1$ de $$f(x) = \frac{1}{x - 1}$$`,
    steps: [
      { tex: String.raw`\lim_{x \to 1^{-}} \frac{1}{x - 1} = -\infty`, say: "Nos acercamos por la izquierda: el denominador es negativo y muy pequeño." },
      { tex: String.raw`\lim_{x \to 1^{+}} \frac{1}{x - 1} = +\infty`, say: "Nos acercamos por la derecha: positivo y muy pequeño." },
      { say: "Concluimos que x = 1 es una asíntota vertical.", fig: { from: 0 } },
    ],
    answer: "−∞ por la izquierda y +∞ por la derecha: asíntota x = 1",
    answerTex: String.raw`x = 1 \text{ es asíntota vertical}`,
  },
  {
    title: "Continuidad de una función a trozos",
    level: "medio",
    lesson: 12,
    statement: String.raw`¿Para qué valor de $a$ es continua esta función? $$f(x) = \begin{cases} x^2 & \text{si } x \le 1 \\ ax + 1 & \text{si } x > 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`\lim_{x \to 1^{-}} x^2 = 1 = f(1)`, say: "Calculamos el límite por la izquierda y el valor en el punto." },
      { tex: String.raw`\lim_{x \to 1^{+}} (ax + 1) = a + 1`, say: "Calculamos el límite por la derecha." },
      { tex: String.raw`a + 1 = 1 \to a = 0`, say: "Los igualamos para que no haya salto.", fig: { from: 0 } },
    ],
    answer: "a = 0",
    answerTex: String.raw`a = 0`,
  },
  {
    title: "0/0 con una raíz",
    level: "medio",
    lesson: 9,
    statement: String.raw`Calcula $$\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$$`,
    steps: [
      { tex: String.raw`\frac{0}{0}`, say: "Al sustituir sale una indeterminación." },
      { tex: String.raw`\frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)} = \frac{x - 4}{(x - 4)(\sqrt{x} + 2)}`, say: "Multiplicamos arriba y abajo por el conjugado." },
      { tex: String.raw`\lim_{x \to 4} \frac{1}{\sqrt{x} + 2} = \frac{1}{4}`, say: "Simplificamos y ya podemos sustituir." },
    ],
    answer: "1/4",
    answerTex: String.raw`\frac{1}{4}`,
  },
  {
    title: "Asíntota oblicua",
    level: "medio",
    lesson: 5,
    statement: String.raw`Halla las asíntotas de $f(x) = \frac{x^2 + 1}{x - 1}$.`,
    steps: [
      { tex: String.raw`x = 1`, say: "El denominador se anula y el numerador no: asíntota vertical." },
      { tex: String.raw`\frac{x^2 + 1}{x - 1} = x + 1 + \frac{2}{x - 1}`, say: "Dividimos: el grado de arriba supera en uno al de abajo." },
      { tex: String.raw`y = x + 1`, say: "La fracción que queda tiende a 0: la curva se pega a esa recta." },
    ],
    answer: "Vertical x = 1 y oblicua y = x + 1",
  },
  {
    title: "Uno elevado a infinito",
    level: "medio",
    lesson: 11,
    statement: String.raw`Calcula $$\lim_{x \to +\infty} \left(1 + \frac{3}{x}\right)^{2x}$$`,
    steps: [
      { tex: String.raw`1^{\infty}`, say: "La base tiende a 1 y el exponente a infinito." },
      { tex: String.raw`\lim_{x \to +\infty} \left(1 + \frac{3}{x}\right)^{2x} = e^{\,2x \cdot \frac{3}{x}}`, say: "Usamos que el límite es e elevado a exponente por lo que se suma a 1." },
      { tex: String.raw`e^{6}`, say: "Simplificamos: 2x · 3/x = 6." },
    ],
    answer: "e elevado a 6",
    answerTex: String.raw`e^6`,
  },
  {
    title: "Indeterminación infinito menos infinito",
    level: "reto",
    lesson: 8,
    statement: String.raw`Calcula: $$\lim_{x \to +\infty} \left(\sqrt{x^2 + x} - x\right)$$`,
    steps: [
      { tex: String.raw`\frac{(\sqrt{x^2 + x} - x)(\sqrt{x^2 + x} + x)}{\sqrt{x^2 + x} + x}`, say: "Multiplicamos y dividimos por el conjugado." },
      { tex: String.raw`\frac{x^2 + x - x^2}{\sqrt{x^2 + x} + x} = \frac{x}{\sqrt{x^2 + x} + x}`, say: "Operamos: arriba desaparece la parte infinita." },
      { tex: String.raw`\to \frac{1}{1 + 1} = \frac{1}{2}`, say: "Dividimos entre x: la raíz se comporta como x." },
    ],
    answer: "El límite es 1/2",
    answerTex: String.raw`\lim_{x \to +\infty} \left(\sqrt{x^2 + x} - x\right) = \frac{1}{2}`,
  },
  {
    title: "Teorema de Bolzano",
    level: "reto",
    statement: "Demuestra que esta ecuación tiene una solución entre 0 y 1: $$x^3 + x - 1 = 0$$",
    steps: [
      { say: "Comprobamos que f es continua: es un polinomio." },
      { tex: String.raw`f(0) = -1 < 0 \qquad f(1) = 1 > 0`, say: "Comprobamos que cambia de signo en los extremos del intervalo." },
      { say: "Aplicamos Bolzano: tiene que cortar al eje entre 0 y 1.", fig: { from: 0 } },
    ],
    answer: "Hay una raíz en (0, 1) por el teorema de Bolzano",
  },
  {
    title: "Ajustar para que sea continua",
    level: "reto",
    lesson: 12,
    statement: String.raw`Halla $a$ para que sea continua $$f(x) = \begin{cases} x^2 + a & x \le 2 \\ ax - 1 & x > 2 \end{cases}$$`,
    steps: [
      { tex: String.raw`\lim_{x \to 2^-} f = 4 + a \qquad \lim_{x \to 2^+} f = 2a - 1`, say: "Calculamos los límites laterales en el punto de unión." },
      { tex: String.raw`4 + a = 2a - 1 \;\Rightarrow\; a = 5`, say: "Para que sea continua tienen que coincidir." },
    ],
    answer: "a = 5",
    answerTex: String.raw`a = 5`,
  },
];

function Hueco({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={5} y0={-1} y1={6} label="Recta con un hueco en x = 2">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x + 2} from={-2} to={4} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={2} y={4} color={C.curve} hollow label="(2, 4)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Horizontal({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={-10} x1={20} y0={-1} y1={3} sx={2} sy={0.5} step={2} label="Asíntota horizontal y = 2">
      {(a) => (
        <>
          <line x1={a.X(-10)} x2={a.X(20)} y1={a.Y(2)} y2={a.Y(2)} stroke={C.derivative} strokeDasharray="6 4" />
          <Curve a={a} f={(x) => (2 * x * x - x) / (x * x + 3)} from={-10} to={-10 + 30 * k} />
        </>
      )}
    </Ejes>
  );
}

function Vertical({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={5} y0={-5} y1={5} label="Asíntota vertical x = 1" step={2}>
      {(a) => (
        <>
          <line x1={a.X(1)} x2={a.X(1)} y1={a.Y(-5)} y2={a.Y(5)} stroke={C.derivative} strokeDasharray="6 4" opacity={k} />
          <Curve a={a} f={(x) => 1 / (x - 1)} from={-3} to={0.8} />
          <Curve a={a} f={(x) => 1 / (x - 1)} from={1.2} to={5} />
        </>
      )}
    </Ejes>
  );
}

function Trozos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const a0 = 1 - k; // la pendiente del segundo trozo pasa de 1 a 0
  return (
    <Ejes x0={-2} x1={4} y0={-1} y1={5} label="Función a trozos continua para a = 0">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x} from={-2} to={1} color={C.curve} />
          <Curve a={a} f={(x) => a0 * x + 1} from={1} to={4} color={C.secant} />
          <Dot a={a} x={1} y={1} color={C.curve} />
          {k < 0.99 && <Dot a={a} x={1} y={a0 + 1} color={C.secant} hollow />}
        </>
      )}
    </Ejes>
  );
}

function Bolzano({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const f = (x: number) => x ** 3 + x - 1;
  return (
    <Ejes x0={-1} x1={2} y0={-2} y1={3} sx={0.5} sy={0.5} step={2} label="x³ + x − 1 cambia de signo entre 0 y 1">
      {(a) => (
        <>
          <Dot a={a} x={0} y={-1} color={C.derivative} label="f(0)" />
          <Dot a={a} x={1} y={1} color={C.tangent} label="f(1)" />
          <Curve a={a} f={f} from={-0.6} to={1.4} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={0.6823} y={0} color={C.point} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Hueco,
  Horizontal,
  Vertical,
  Trozos,
  null,
  null,
  null,
  null,
  Bolzano,
  null,
];

export default function LimitesEjercicios() {
  return (
    <ExerciseNotebook id="e1b-limites" title="Límites y continuidad" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as LIMITES1B_EJERCICIOS };
