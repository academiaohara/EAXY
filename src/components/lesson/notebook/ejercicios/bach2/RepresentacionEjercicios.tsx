"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 2.º Bachillerato · 09 Representación de funciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Dominio, cortes y signo",
    level: "basico",
    lesson: 1,
    statement: String.raw`Para $$f(x) = \frac{x^2 - 4}{x - 1}$$ halla el dominio, los cortes con los ejes y el signo.`,
    steps: [
      { tex: String.raw`\text{Dom} f = \mathbb{R} - \{1\}`, say: "Quitamos del dominio el 1, donde se anula el denominador." },
      { tex: String.raw`f(x) = 0 \to x = \pm 2 \qquad f(0) = 4`, say: "Buscamos los cortes: con OX donde se anula el numerador y con OY en x = 0." },
      { tex: String.raw`(-\infty,-2):\, - \quad (-2,1):\, + \quad (1,2):\, - \quad (2,+\infty):\, +`, say: "Estudiamos el signo en cada tramo entre raíces y asíntota.", fig: { from: 0 } },
    ],
    answer: "Dominio ℝ − {1}; cortes (±2, 0) y (0, 4)",
    answerTex: String.raw`\mathbb{R} - \{1\} \qquad (\pm 2,\ 0) \qquad (0,\ 4)`,
  },
  {
    title: "Simetrías",
    level: "basico",
    lesson: 2,
    statement: String.raw`Estudia la simetría de estas funciones: $$f(x) = x^3 - x \qquad g(x) = \frac{x^2}{x^2 + 1}$$`,
    steps: [
      { tex: String.raw`f(-x) = -x^3 + x = -f(x)`, say: "Calculamos f(−x): f es impar, simétrica respecto del origen." },
      { tex: String.raw`g(-x) = \frac{x^2}{x^2 + 1} = g(x)`, say: "Calculamos g(−x): g es par, simétrica respecto del eje vertical." },
    ],
    answer: "f es impar y g es par",
  },
  {
    title: "Asíntotas de una racional",
    level: "medio",
    lesson: 3,
    statement: String.raw`Halla las asíntotas de $$f(x) = \frac{x^2 + 1}{x - 1}$$`,
    steps: [
      { tex: String.raw`x = 1`, say: "Buscamos la vertical: el denominador se anula y el numerador no." },
      { tex: String.raw`x^2 + 1 = (x - 1)(x + 1) + 2`, say: "Dividimos, porque el numerador tiene un grado más: hay asíntota oblicua." },
      { tex: String.raw`y = x + 1`, say: "Tomamos el cociente como oblicua.", note: "El resto, 2 entre x − 1, tiende a cero, así que la curva se pega a la recta.", fig: { from: 0 } },
    ],
    answer: "Vertical x = 1 y oblicua y = x + 1",
    answerTex: String.raw`x = 1 \qquad y = x + 1`,
  },
  {
    title: "Representar una polinómica",
    level: "medio",
    lesson: 7,
    statement: "Representa: $$f(x) = x^3 - 3x + 2$$",
    steps: [
      { tex: String.raw`x^3 - 3x + 2 = (x - 1)^2 (x + 2)`, say: "Factorizamos para los cortes: x = −2 y x = 1, raíz doble.", note: "En una raíz doble la gráfica toca el eje sin atravesarlo." },
      { tex: String.raw`f'(x) = 3x^2 - 3 = 0 \to x = \pm 1`, say: "Derivamos: máximo en (−1, 4) y mínimo en (1, 0)." },
      { tex: String.raw`f''(x) = 6x = 0 \to x = 0`, say: "Derivamos otra vez: punto de inflexión en (0, 2).", fig: { from: 0 } },
    ],
    answer: "Máximo (−1, 4), mínimo (1, 0), inflexión (0, 2)",
    answerTex: String.raw`\text{máx. } (-1,\ 4) \quad \text{mín. } (1,\ 0) \quad \text{P. I. } (0,\ 2)`,
  },
  {
    title: "El mínimo de x · ln x",
    level: "medio",
    lesson: 4,
    statement: String.raw`Estudia el crecimiento de $f(x) = x \ln x$ y halla su extremo.`,
    steps: [
      { tex: String.raw`\text{Dom} f = (0,\ +\infty)`, say: "El logaritmo solo existe para x positiva." },
      { tex: String.raw`f'(x) = \ln x + 1 = 0 \;\Rightarrow\; x = \frac{1}{e}`, say: "Derivamos con la regla del producto e igualamos a cero." },
      { tex: String.raw`f' < 0 \text{ en } \left(0,\ \frac{1}{e}\right) \qquad f' > 0 \text{ en } \left(\frac{1}{e},\ +\infty\right)`, say: "Estudiamos el signo a cada lado." },
      { tex: String.raw`\text{mín. } \left(\frac{1}{e},\ -\frac{1}{e}\right)`, say: "Pasa de decrecer a crecer: es un mínimo." },
    ],
    answer: "Decrece en (0, 1/e), crece después; mínimo en (1/e, −1/e)",
    answerTex: String.raw`\text{mín. } \left(\frac{1}{e},\ -\frac{1}{e}\right)`,
  },
  {
    title: "Puntos de inflexión",
    level: "medio",
    lesson: 5,
    statement: String.raw`Halla los puntos de inflexión de $f(x) = x^4 - 6x^2$ y su curvatura.`,
    steps: [
      { tex: String.raw`f''(x) = 12x^2 - 12 = 0 \;\Rightarrow\; x = \pm 1`, say: "Derivamos dos veces e igualamos a cero." },
      { tex: String.raw`f'' > 0 \text{ si } |x| > 1 \qquad f'' < 0 \text{ si } |x| < 1`, say: "Miramos el signo de la segunda derivada." },
      { tex: String.raw`(-1,\ -5) \qquad (1,\ -5)`, say: "Cambia la curvatura: son puntos de inflexión." },
    ],
    answer: "Inflexión en (−1, −5) y (1, −5); cóncava hacia abajo entre ellos",
  },
  {
    title: "Representar una racional",
    level: "reto",
    lesson: 8,
    statement: String.raw`Representa: $$f(x) = \frac{x}{x^2 + 1}$$`,
    steps: [
      { say: "Estudiamos dominio y simetría: existe para todos los reales, es impar y pasa por el origen." },
      { tex: String.raw`\lim_{x \to \pm\infty} \frac{x}{x^2 + 1} = 0`, say: "Calculamos la asíntota horizontal: y = 0." },
      { tex: String.raw`f'(x) = \frac{1 - x^2}{(x^2 + 1)^2} = 0 \to x = \pm 1`, say: "Derivamos: máximo en (1, 1/2) y mínimo en (−1, −1/2).", fig: { from: 0 } },
    ],
    answer: "Asíntota y = 0; máx. (1, 1/2) y mín. (−1, −1/2)",
    answerTex: String.raw`y = 0 \quad \text{máx. } (1,\ \tfrac{1}{2}) \quad \text{mín. } (-1,\ -\tfrac{1}{2})`,
  },
  {
    title: "Representar x · e elevado a −x",
    level: "reto",
    lesson: 10,
    statement: String.raw`Representa: $$f(x) = x \cdot e^{-x}$$`,
    steps: [
      { tex: String.raw`\lim_{x \to +\infty} \frac{x}{e^x} = 0`, say: "Calculamos el límite en el infinito: la exponencial crece más deprisa, asíntota y = 0 por la derecha." },
      { tex: String.raw`f'(x) = e^{-x}(1 - x) = 0 \to x = 1`, say: "Derivamos: máximo en (1, 1/e)." },
      { tex: String.raw`f''(x) = e^{-x}(x - 2) = 0 \to x = 2`, say: "Derivamos otra vez: inflexión en (2, 2/e²).", fig: { from: 0 } },
    ],
    answer: "Máximo (1, 1/e), inflexión en x = 2, asíntota y = 0 a la derecha",
    answerTex: String.raw`\text{máx. } (1,\ e^{-1}) \qquad \text{P. I. } (2,\ 2e^{-2})`,
  },
  {
    title: "Asíntotas con una exponencial",
    level: "reto",
    lesson: 3,
    statement: String.raw`Halla las asíntotas de $f(x) = \frac{e^x}{x - 1}$.`,
    steps: [
      { tex: String.raw`x = 1`, say: "El denominador se anula y el numerador no: asíntota vertical." },
      { tex: String.raw`\lim_{x \to -\infty} \frac{e^x}{x - 1} = 0 \;\Rightarrow\; y = 0`, say: "Por la izquierda, la exponencial se hace pequeña: asíntota horizontal." },
      { tex: String.raw`\lim_{x \to +\infty} \frac{e^x}{x - 1} = +\infty \qquad \lim_{x \to +\infty} \frac{f(x)}{x} = +\infty`, say: "Por la derecha crece más que cualquier recta: no hay horizontal ni oblicua." },
    ],
    answer: "Vertical x = 1 y horizontal y = 0 solo hacia −∞",
    answerTex: String.raw`x = 1 \qquad y = 0 \ (x \to -\infty)`,
  },
];

function Signo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const f = (x: number) => (x * x - 4) / (x - 1);
  return (
    <Ejes x0={-5} x1={6} y0={-8} y1={8} step={2} label="f(x) = (x² − 4)/(x − 1)">
      {(a) => (
        <>
          <line x1={a.X(1)} x2={a.X(1)} y1={a.Y(-8)} y2={a.Y(8)} stroke={C.derivative} strokeDasharray="6 4" />
          <Curve a={a} f={f} from={-5} to={0.95} k={k} />
          <Curve a={a} f={f} from={1.05} to={6} k={k} />
          <Dot a={a} x={-2} y={0} color={C.tangent} />
          <Dot a={a} x={2} y={0} color={C.tangent} />
          <Dot a={a} x={0} y={4} color={C.secant} />
        </>
      )}
    </Ejes>
  );
}

function Oblicua({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const f = (x: number) => (x * x + 1) / (x - 1);
  return (
    <Ejes x0={-5} x1={7} y0={-8} y1={10} step={2} label="Asíntotas de (x² + 1)/(x − 1)">
      {(a) => (
        <>
          <line x1={a.X(1)} x2={a.X(1)} y1={a.Y(-8)} y2={a.Y(10)} stroke={C.derivative} strokeDasharray="6 4" />
          <Curve a={a} f={(x) => x + 1} from={-5} to={7} k={k} color={C.secant} dashed />
          <Curve a={a} f={f} from={-5} to={0.9} />
          <Curve a={a} f={f} from={1.1} to={7} />
        </>
      )}
    </Ejes>
  );
}

function Polinomica({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={3} y0={-2} y1={6} label="f(x) = x³ − 3x + 2">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 3 * x + 2} from={-2.5} to={2.2} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={-1} y={4} color={C.tangent} label="máx." />
            <Dot a={a} x={1} y={0} color={C.derivative} label="mín." />
            <Dot a={a} x={0} y={2} color={C.point} label="P. I." />
            <Dot a={a} x={-2} y={0} color={C.secant} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Racional({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-6} x1={6} y0={-1} y1={1} sy={0.25} step={2} label="f(x) = x/(x² + 1)">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x / (x * x + 1)} from={-6} to={6} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={1} y={0.5} color={C.tangent} label="máx." />
            <Dot a={a} x={-1} y={-0.5} color={C.derivative} label="mín." />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Exponencial({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={7} y0={-1} y1={0.6} sy={0.2} step={5} label="f(x) = x por e elevado a −x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * Math.exp(-x)} from={-0.4} to={7} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={1} y={1 / Math.E} color={C.tangent} label="máx." />
            <Dot a={a} x={2} y={2 / Math.E ** 2} color={C.point} label="P. I." />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Signo,
  null,
  Oblicua,
  Polinomica,
  null,
  null,
  Racional,
  Exponencial,
  null,
];

export default function RepresentacionEjercicios() {
  return (
    <ExerciseNotebook id="e2b-representacion" title="Representación de funciones" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as REPRESENTACION2B_EJERCICIOS };
