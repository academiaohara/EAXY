"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 2.º Bachillerato · 08 Derivadas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Regla de la cadena",
    level: "basico",
    lesson: 4,
    statement: String.raw`Deriva: $$f(x) = \operatorname{sen}(x^2) \qquad g(x) = e^{3x + 1}$$`,
    steps: [
      { tex: String.raw`f'(x) = \cos(x^2) \cdot 2x`, say: "Aplicamos la regla de la cadena: derivada de la de fuera, en la de dentro, por la derivada de la de dentro." },
      { tex: String.raw`g'(x) = e^{3x + 1} \cdot 3`, say: "Dejamos igual la exponencial y multiplicamos por la derivada del exponente." },
    ],
    answer: "2x cos(x²) y 3e^(3x + 1)",
    answerTex: String.raw`f'(x) = 2x\cos(x^2) \qquad g'(x) = 3e^{3x + 1}`,
  },
  {
    title: "Derivabilidad de |x|",
    level: "basico",
    lesson: 2,
    statement: "¿Es derivable $f(x) = |x|$ en $x = 0$?",
    steps: [
      { tex: String.raw`f'(0^-) = -1 \qquad f'(0^+) = 1`, say: "Calculamos las derivadas laterales: a la izquierda la recta baja y a la derecha sube." },
      { say: "Comparamos: no coinciden, así que no es derivable en 0.", note: "En la gráfica hay un pico, y en un pico no hay una única tangente.", fig: { from: 0 } },
    ],
    answer: "No es derivable en x = 0 (aunque sí es continua)",
  },
  {
    title: "Tangente a una exponencial",
    level: "basico",
    lesson: 7,
    statement: String.raw`Halla la recta tangente a $f(x) = e^{2x}$ en $x = 0$.`,
    steps: [
      { tex: String.raw`f(0) = 1 \qquad f'(x) = 2e^{2x} \;\Rightarrow\; f'(0) = 2`, say: "Calculamos el punto y la pendiente." },
      { tex: String.raw`y - 1 = 2\,(x - 0) \;\Rightarrow\; y = 2x + 1`, say: "Ecuación punto-pendiente." },
    ],
    answer: "y = 2x + 1",
    answerTex: String.raw`y = 2x + 1`,
  },
  {
    title: "Recta tangente y recta normal",
    level: "medio",
    statement: String.raw`Halla las rectas tangente y normal a $y = \ln x$ en $x = 1$.`,
    steps: [
      { tex: String.raw`f(1) = 0 \qquad f'(x) = \frac{1}{x} \to f'(1) = 1`, say: "Calculamos el punto, (1, 0), y la pendiente de la tangente, 1." },
      { tex: String.raw`y = x - 1`, say: "Escribimos la tangente con la punto-pendiente." },
      { tex: String.raw`m_n = -1 \qquad y = -x + 1`, say: "Escribimos la normal, perpendicular: pendiente −1.", fig: { from: 0 } },
    ],
    answer: "Tangente y = x − 1; normal y = −x + 1",
    answerTex: String.raw`t:\ y = x - 1 \qquad n:\ y = -x + 1`,
  },
  {
    title: "Regla de L'Hôpital",
    level: "medio",
    statement: String.raw`Calcula: $$\lim_{x \to 0} \frac{e^x - 1 - x}{x^2}$$`,
    steps: [
      { tex: String.raw`\frac{0}{0} \to \lim_{x \to 0} \frac{e^x - 1}{2x}`, say: "Derivamos numerador y denominador por separado, porque es 0/0." },
      { tex: String.raw`\frac{0}{0} \to \lim_{x \to 0} \frac{e^x}{2} = \frac{1}{2}`, say: "Aplicamos la regla otra vez, porque sigue siendo 0/0." },
    ],
    answer: "El límite es 1/2",
    answerTex: String.raw`\lim_{x \to 0} \frac{e^x - 1 - x}{x^2} = \frac{1}{2}`,
  },
  {
    title: "Derivación logarítmica",
    level: "medio",
    lesson: 6,
    statement: String.raw`Deriva $y = x^x$ para $x > 0$.`,
    steps: [
      { tex: String.raw`\ln y = x \ln x`, say: "Tomamos logaritmos para bajar el exponente." },
      { tex: String.raw`\frac{y'}{y} = \ln x + 1`, say: "Derivamos los dos lados: a la izquierda, con la cadena; a la derecha, el producto." },
      { tex: String.raw`y' = x^x\,(\ln x + 1)`, say: "Despejamos la derivada multiplicando por y." },
    ],
    answer: "y′ = xˣ(ln x + 1)",
    answerTex: String.raw`y' = x^x\,(\ln x + 1)`,
  },
  {
    title: "El teorema del valor medio",
    level: "medio",
    lesson: 8,
    statement: String.raw`Comprueba que $f(x) = x^2$ cumple el teorema del valor medio en $[1,\ 3]$ y halla el punto $c$.`,
    steps: [
      { say: "Es un polinomio: continua en [1, 3] y derivable en (1, 3)." },
      { tex: String.raw`\frac{f(3) - f(1)}{3 - 1} = \frac{9 - 1}{2} = 4`, say: "Calculamos la pendiente de la cuerda." },
      { tex: String.raw`f'(c) = 2c = 4 \;\Rightarrow\; c = 2`, say: "Buscamos dónde la tangente tiene esa pendiente." },
    ],
    answer: "c = 2",
    answerTex: String.raw`c = 2`,
  },
  {
    title: "Curvatura y punto de inflexión",
    level: "reto",
    statement: "Estudia la curvatura de $f(x) = x^3 - 3x$.",
    steps: [
      { tex: String.raw`f''(x) = 6x`, say: "Derivamos dos veces." },
      { tex: String.raw`x < 0:\ f'' < 0 \qquad x > 0:\ f'' > 0`, say: "Estudiamos el signo de la segunda derivada: negativa, cóncava; positiva, convexa.", note: "Cóncava es como un arco, y convexa, como un valle." },
      { tex: String.raw`\text{inflexión en } (0,\ 0)`, say: "Marcamos el punto de inflexión, donde cambia la curvatura: x = 0.", fig: { from: 0 } },
    ],
    answer: "Cóncava en (−∞, 0), convexa en (0, +∞); inflexión en (0, 0)",
    answerTex: String.raw`\text{P. I. } (0,\ 0)`,
  },
  {
    title: "La lata de un litro",
    level: "reto",
    lesson: 12,
    statement: <p>Una lata cilíndrica debe contener 1 000 cm³. ¿Qué radio minimiza la chapa usada?</p>,
    steps: [
      { tex: String.raw`\pi r^2 h = 1\,000 \to h = \frac{1\,000}{\pi r^2}`, say: "Despejamos la altura de la condición de volumen." },
      { tex: String.raw`S(r) = 2\pi r^2 + 2\pi r h = 2\pi r^2 + \frac{2\,000}{r}`, say: "Escribimos la superficie: dos tapas más el lateral." },
      { tex: String.raw`S'(r) = 4\pi r - \frac{2\,000}{r^2} = 0 \to r^3 = \frac{500}{\pi}`, say: "Derivamos e igualamos a cero." },
      { tex: String.raw`r \approx 5{,}42\ \text{cm} \qquad h = 2r \approx 10{,}84\ \text{cm}`, say: "Calculamos el radio y la altura: la altura óptima resulta igual al diámetro.", fig: { from: 0 } },
    ],
    answer: "r ≈ 5,42 cm (y altura igual al diámetro)",
    answerTex: String.raw`r = \sqrt[3]{\tfrac{500}{\pi}} \approx 5{,}42\ \text{cm}`,
  },
  {
    title: "El punto más cercano",
    level: "reto",
    lesson: 12,
    statement: String.raw`Halla el punto de la curva $y = \sqrt{x}$ más cercano a $A(2,\ 0)$.`,
    steps: [
      { tex: String.raw`d^2 = (x - 2)^2 + (\sqrt{x})^2 = x^2 - 3x + 4`, say: "Minimizamos el cuadrado de la distancia: es más cómodo y tiene el mismo mínimo." },
      { tex: String.raw`(d^2)' = 2x - 3 = 0 \;\Rightarrow\; x = \frac{3}{2}`, say: "Derivamos e igualamos a cero." },
      { tex: String.raw`\left(\frac{3}{2},\ \sqrt{\frac{3}{2}}\right) \qquad d = \sqrt{\frac{7}{4}} = \frac{\sqrt{7}}{2}`, say: "Calculamos el punto y la distancia." },
    ],
    answer: "(3/2, √(3/2)), a distancia √7/2",
    answerTex: String.raw`\left(\frac{3}{2},\ \sqrt{\frac{3}{2}}\right)`,
  },
];

function Pico({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={3} y0={-1} y1={3} label="Gráfica de |x| con un pico en 0">
      {(a) => (
        <>
          <Curve a={a} f={(x) => Math.abs(x)} from={-3} to={3} />
          <g opacity={k}>
            <Curve a={a} f={(x) => -x} from={-1.5} to={0.8} color={C.secant} dashed />
            <Curve a={a} f={(x) => x} from={-0.8} to={1.5} color={C.tangent} dashed />
          </g>
          <Dot a={a} x={0} y={0} color={C.derivative} />
        </>
      )}
    </Ejes>
  );
}

function TangenteNormal({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={4} y0={-2} y1={2} label="Tangente y normal a ln x en x = 1">
      {(a) => (
        <>
          <Curve a={a} f={(x) => Math.log(x)} from={0.14} to={4} />
          <Curve a={a} f={(x) => x - 1} from={-1} to={3} color={C.derivative} />
          <Curve a={a} f={(x) => -x + 1} from={-1} to={3} k={k} color={C.secant} />
          <Dot a={a} x={1} y={0} label="(1, 0)" />
        </>
      )}
    </Ejes>
  );
}

function Inflexion({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={3} y0={-4} y1={4} label="x³ − 3x: cóncava a la izquierda y convexa a la derecha">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 3 * x} from={-2.4} to={0} color={C.secant} />
          <Curve a={a} f={(x) => x ** 3 - 3 * x} from={0} to={2.4} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={0} y={0} color={C.derivative} label="P. I." />
          </Show>
          <text x={a.X(-1.8)} y={a.Y(3.2)} fontSize={14} fill={C.secant} opacity={k}>
            cóncava
          </text>
          <text x={a.X(1)} y={a.Y(-3.2)} fontSize={14} fill={C.tangent} opacity={k}>
            convexa
          </text>
        </>
      )}
    </Ejes>
  );
}

function Lata({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1600);
  const S = (r: number) => 2 * Math.PI * r * r + 2000 / r;
  return (
    <Ejes x0={0} x1={12} y0={0} y1={1400} sy={200} step={2} label="Superficie de la lata según el radio">
      {(a) => (
        <>
          <Curve a={a} f={S} from={1.5} to={12} color={C.curve} />
          <g opacity={k}>
            <line x1={a.X(5.42)} x2={a.X(5.42)} y1={a.Y(0)} y2={a.Y(S(5.42))} stroke={C.derivative} strokeDasharray="5 4" />
            <Dot a={a} x={5.42} y={S(5.42)} color={C.derivative} label="mínimo" />
          </g>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Pico,
  null,
  TangenteNormal,
  null,
  null,
  null,
  Inflexion,
  Lata,
  null,
];

export default function DerivadasEjercicios() {
  return <ExerciseNotebook id="e2b-derivadas" title="Derivadas" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as DERIVADAS2B_EJERCICIOS };
