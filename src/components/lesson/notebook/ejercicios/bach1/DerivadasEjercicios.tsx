"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

import { hsub } from "../../svg-sub";
/** 1.º Bachillerato · 08 Derivadas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tasa de variación media",
    level: "basico",
    lesson: 1,
    statement: "Calcula la tasa de variación media de $f(x) = x^2$ en el intervalo $[1, 3]$.",
    steps: [
      { tex: String.raw`TVM = \frac{f(3) - f(1)}{3 - 1}`, say: "Dividimos lo que cambia la función entre lo que cambia x." },
      { tex: String.raw`\frac{9 - 1}{2} = 4`, say: "Operamos.", note: "La tasa de variación media es la pendiente de la recta secante.", fig: { from: 0 } },
    ],
    answer: "TVM = 4",
    answerTex: String.raw`TVM[1,\ 3] = 4`,
  },
  {
    title: "Reglas de derivación",
    level: "basico",
    lesson: 5,
    statement: "Deriva: $$f(x) = 3x^4 - 2x^2 + 5x$$",
    steps: [
      { tex: String.raw`(x^n)' = n\,x^{n-1}`, say: "Recordamos la derivada de una potencia: el exponente baja y se resta uno." },
      { tex: String.raw`f'(x) = 12x^3 - 4x + 5`, say: "Derivamos término a término; la constante que multiplica se queda." },
    ],
    answer: "f′(x) = 12x³ − 4x + 5",
    answerTex: String.raw`f'(x) = 12x^3 - 4x + 5`,
  },
  {
    title: "Derivada con la definición",
    level: "basico",
    lesson: 3,
    statement: String.raw`Usa la definición para calcular la derivada de $f(x) = x^3$ en $x = 2$.`,
    steps: [
      { tex: String.raw`f'(2) = \lim_{h \to 0} \frac{(2 + h)^3 - 8}{h}`, say: "Escribimos el límite del cociente incremental." },
      { tex: String.raw`\frac{12h + 6h^2 + h^3}{h} = 12 + 6h + h^2`, say: "Desarrollamos el cubo, el 8 se va y dividimos entre h." },
      { tex: String.raw`f'(2) = 12`, say: "Hacemos que h tienda a 0." },
    ],
    answer: "La derivada en 2 vale 12",
    answerTex: String.raw`f'(2) = 12`,
  },
  {
    title: "Producto y cociente",
    level: "medio",
    lesson: 6,
    statement: String.raw`Deriva: $$x^2 \cdot e^x \qquad \frac{\ln x}{x}$$`,
    steps: [
      { tex: String.raw`(x^2 e^x)' = 2x\,e^x + x^2 e^x = x\,e^x (x + 2)`, say: "Aplicamos la regla del producto: derivada del primero por el segundo, más el primero por la derivada del segundo." },
      { tex: String.raw`\left(\frac{\ln x}{x}\right)' = \frac{\frac{1}{x} \cdot x - \ln x \cdot 1}{x^2}`, say: "Aplicamos la regla del cociente, con el denominador al cuadrado abajo." },
      { tex: String.raw`= \frac{1 - \ln x}{x^2}`, say: "Simplificamos." },
    ],
    answer: "x eˣ (x + 2) y (1 − ln x)/x²",
    answerTex: String.raw`x\,e^x (x + 2) \qquad \frac{1 - \ln x}{x^2}`,
  },
  {
    title: "Recta tangente",
    level: "medio",
    lesson: 11,
    statement: "Halla la recta tangente a $y = x^2 - 3x$ en $x = 1$.",
    steps: [
      { tex: String.raw`f(1) = 1 - 3 = -2`, say: "Calculamos el punto de tangencia: (1, −2)." },
      { tex: String.raw`f'(x) = 2x - 3 \qquad f'(1) = -1`, say: "Calculamos la pendiente: la derivada en el punto." },
      { tex: String.raw`y + 2 = -1\,(x - 1) \to y = -x - 1`, say: "Escribimos la punto-pendiente.", fig: { from: 0 } },
    ],
    answer: "y = −x − 1",
    answerTex: String.raw`y = -x - 1`,
  },
  {
    title: "La regla de la cadena",
    level: "medio",
    lesson: 7,
    statement: String.raw`Deriva $y = \left(3x^2 - 1\right)^5$.`,
    steps: [
      { tex: String.raw`y = u^5 \quad \text{con} \quad u = 3x^2 - 1`, say: "Vemos una función dentro de otra." },
      { tex: String.raw`y' = 5u^4 \cdot u'`, say: "Derivamos la de fuera y multiplicamos por la derivada de la de dentro." },
      { tex: String.raw`y' = 5\,(3x^2 - 1)^4 \cdot 6x = 30x\,(3x^2 - 1)^4`, say: "Sustituimos la derivada de dentro, 6x." },
    ],
    answer: "y′ = 30x(3x² − 1) elevado a 4",
    answerTex: String.raw`y' = 30x\,(3x^2 - 1)^4`,
  },
  {
    title: "Tangentes paralelas",
    level: "medio",
    lesson: 11,
    statement: String.raw`Halla los puntos de $y = x^3 - 3x + 2$ en los que la tangente es paralela a $y = 9x$.`,
    steps: [
      { tex: String.raw`y' = 3x^2 - 3`, say: "La pendiente de la tangente es la derivada." },
      { tex: String.raw`3x^2 - 3 = 9 \;\Rightarrow\; x = \pm 2`, say: "Paralela a y = 9x significa pendiente 9." },
      { tex: String.raw`(2,\ 4) \qquad (-2,\ 0)`, say: "Calculamos la altura de cada punto en la curva." },
    ],
    answer: "(2, 4) y (−2, 0)",
  },
  {
    title: "Máximo y mínimo de una cúbica",
    level: "medio",
    lesson: 14,
    statement: String.raw`Halla los extremos relativos de $f(x) = x^3 - 6x^2 + 9x$.`,
    steps: [
      { tex: String.raw`f'(x) = 3x^2 - 12x + 9 = 3\,(x - 1)(x - 3)`, say: "Derivamos y factorizamos." },
      { tex: String.raw`f''(x) = 6x - 12: \quad f''(1) = -6 < 0, \quad f''(3) = 6 > 0`, say: "Miramos la segunda derivada en cada punto crítico." },
      { tex: String.raw`\text{máx. } (1,\ 4) \qquad \text{mín. } (3,\ 0)`, say: "Calculamos las alturas." },
    ],
    answer: "Máximo en (1, 4) y mínimo en (3, 0)",
  },
  {
    title: "Crecimiento y extremos",
    level: "reto",
    statement: "Estudia el crecimiento y los extremos de $f(x) = x^3 - 3x^2$.",
    steps: [
      { tex: String.raw`f'(x) = 3x^2 - 6x = 3x\,(x - 2)`, say: "Derivamos y factorizamos." },
      { tex: String.raw`f'(x) = 0 \to x = 0,\ x = 2`, say: "Igualamos a cero: puntos de tangente horizontal." },
      { say: "Estudiamos el signo de la derivada: crece, decrece y vuelve a crecer." },
      { tex: String.raw`\text{máx. } (0,\ 0) \qquad \text{mín. } (2,\ -4)`, say: "Calculamos las alturas del máximo y del mínimo.", fig: { from: 0 } },
    ],
    answer: "Máximo relativo en (0, 0) y mínimo relativo en (2, −4)",
    answerTex: String.raw`\text{máx. } (0,\ 0) \qquad \text{mín. } (2,\ -4)`,
  },
  {
    title: "El rectángulo de área máxima",
    level: "reto",
    lesson: 15,
    statement: <p>De todos los rectángulos de perímetro 20 cm, ¿cuál tiene mayor área?</p>,
    steps: [
      { tex: String.raw`x + y = 10 \to y = 10 - x`, say: "Usamos la mitad del perímetro para despejar y." },
      { tex: String.raw`A(x) = x\,(10 - x) = 10x - x^2`, say: "Escribimos el área, la función que queremos hacer máxima." },
      { tex: String.raw`A'(x) = 10 - 2x = 0 \to x = 5`, say: "Derivamos e igualamos a cero.", note: { q: "¿Cómo sabemos que es un máximo?", a: "La segunda derivada vale −2, negativa: la curva es cóncava hacia abajo." }, fig: { from: 0 } },
    ],
    answer: "El cuadrado de 5 cm de lado, con 25 cm²",
  },
  {
    title: "La caja de volumen máximo",
    level: "reto",
    lesson: 15,
    statement: String.raw`De una lámina cuadrada de 30 cm de lado cortamos un cuadrado de lado $x$ en cada esquina y doblamos para hacer una caja sin tapa. ¿Qué $x$ da el volumen máximo?`,
    steps: [
      { tex: String.raw`V(x) = x\,(30 - 2x)^2, \quad 0 < x < 15`, say: "Base de lado 30 − 2x y altura x." },
      { tex: String.raw`V'(x) = (30 - 2x)^2 - 4x\,(30 - 2x) = (30 - 2x)(30 - 6x)`, say: "Derivamos con la regla del producto y sacamos factor común." },
      { tex: String.raw`x = 5 \quad (x = 15 \text{ no da caja})`, say: "Igualamos a cero." },
      { tex: String.raw`V(5) = 5 \cdot 20^2 = 2\,000 \text{ cm}^3`, say: "Calculamos el volumen." },
    ],
    answer: "x = 5 cm, con un volumen de 2 000 cm³",
  },
];

function Secante({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={4} y0={-1} y1={11} sy={1} step={2} label="Recta secante a y = x² entre 1 y 3">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x} from={-1} to={3.3} />
          <Dot a={a} x={1} y={1} />
          <Dot a={a} x={3} y={9} />
          <Curve a={a} f={(x) => 4 * x - 3} from={0.5} to={0.5 + 3 * k} color={C.derivative} />
        </>
      )}
    </Ejes>
  );
}

function Tangente({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={5} y0={-4} y1={5} label="Tangente a y = x² − 3x en x = 1">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x - 3 * x} from={-1.3} to={4.4} />
          <Curve a={a} f={(x) => -x - 1} from={-2} to={-2 + 6 * k} color={C.derivative} />
          <Dot a={a} x={1} y={-2} color={C.derivative} label="(1, −2)" />
        </>
      )}
    </Ejes>
  );
}

function Extremos({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={4} y0={-6} y1={3} label="f(x) = x³ − 3x²">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 3 * x * x} from={-1.1} to={3.4} />
          <g opacity={k}>
            <line x1={a.X(-0.7)} x2={a.X(0.7)} y1={a.Y(0)} y2={a.Y(0)} stroke={C.tangent} strokeWidth={2.4} />
            <line x1={a.X(1.3)} x2={a.X(2.7)} y1={a.Y(-4)} y2={a.Y(-4)} stroke={C.derivative} strokeWidth={2.4} />
            <Dot a={a} x={0} y={0} color={C.tangent} label="máx." />
            <Dot a={a} x={2} y={-4} color={C.derivative} label="mín." />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Area({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const x = 2 + 3 * k;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Rectángulos de perímetro 20">
      <rect x={40} y={40} width={x * 20} height={(10 - x) * 20} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
      <text x={40 + x * 10} y={34} textAnchor="middle" fontSize={14} fill={C.curve}>
        {x.toFixed(1).replace(".", ",")}
      </text>
      <text x={44 + x * 20} y={40 + (10 - x) * 10} fontSize={14} fill={C.curve}>
        {(10 - x).toFixed(1).replace(".", ",")}
      </text>
      {/* Gráfica del área */}
      <line x1={280} x2={460} y1={220} y2={220} stroke={C.ink} />
      <line x1={280} x2={280} y1={220} y2={40} stroke={C.ink} />
      <polyline
        points={Array.from({ length: 41 }, (_, i) => {
          const t = (10 * i) / 40;
          return `${280 + t * 17},${220 - t * (10 - t) * 6.4}`;
        }).join(" ")}
        fill="none"
        stroke={C.secant}
        strokeWidth={2.4}
      />
      <circle cx={280 + x * 17} cy={220 - x * (10 - x) * 6.4} r={6} fill={C.derivative} />
      <Show at={3} beat={beat}>
        <text x={280 + 5 * 17} y={220 - 25 * 6.4 - 10} textAnchor="middle" fontSize={15} fill={C.derivative}>
          {hsub("25 cm²")}
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Secante,
  null,
  null,
  null,
  Tangente,
  null,
  null,
  null,
  Extremos,
  Area,
  null,
];

export default function DerivadasEjercicios() {
  return <ExerciseNotebook id="e1b-derivadas" title="Derivadas" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as DERIVADAS1B_EJERCICIOS };
