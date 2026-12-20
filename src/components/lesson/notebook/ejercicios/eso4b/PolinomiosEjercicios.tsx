"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO B · 02 Polinomios y fracciones algebraicas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "División de polinomios",
    level: "basico",
    lesson: 4,
    statement: "Divide: $$(2x^3 + 3x^2 - 5) : (x^2 + 1)$$",
    steps: [
      { tex: String.raw`2x^3 : x^2 = 2x \qquad 2x\,(x^2 + 1) = 2x^3 + 2x`, say: "Calculamos el primer término del cociente, lo multiplicamos por el divisor y lo restamos." },
      { tex: String.raw`3x^2 - 2x - 5`, say: "Escribimos lo que queda: todavía tiene grado 2." },
      { tex: String.raw`3x^2 : x^2 = 3 \qquad 3x^2 - 2x - 5 - (3x^2 + 3) = -2x - 8`, say: "Calculamos el segundo término del cociente: el resto ya tiene grado menor que el divisor." },
    ],
    answer: "Cociente 2x + 3 y resto −2x − 8",
    answerTex: String.raw`C(x) = 2x + 3 \qquad R(x) = -2x - 8`,
  },
  {
    title: "Regla de Ruffini",
    level: "basico",
    lesson: 5,
    statement: "Divide por Ruffini: $$(x^3 - 4x^2 + x + 6) : (x - 2)$$",
    steps: [
      { say: "Escribimos los coeficientes, 1, −4, 1 y 6, y el 2 a la izquierda." },
      { say: "Bajamos el primero; multiplicamos por 2 y sumamos a la columna siguiente, una y otra vez.", fig: { from: 0 } },
      { tex: String.raw`C(x) = x^2 - 2x - 3 \qquad R = 0`, say: "Leemos el resultado: el último número es el resto y los otros, el cociente, de un grado menos." },
    ],
    answer: "Cociente x² − 2x − 3 y resto 0",
    answerTex: String.raw`C(x) = x^2 - 2x - 3 \qquad R = 0`,
  },
  {
    title: "Dos identidades en una resta",
    level: "basico",
    lesson: 8,
    statement: String.raw`Simplifica: $$(2x - 3)^2 - (2x + 3)(2x - 3)$$`,
    steps: [
      { tex: String.raw`(2x - 3)^2 = 4x^2 - 12x + 9`, say: "Cuadrado de una diferencia." },
      { tex: String.raw`(2x + 3)(2x - 3) = 4x^2 - 9`, say: "Suma por diferencia: diferencia de cuadrados." },
      { tex: String.raw`4x^2 - 12x + 9 - 4x^2 + 9 = -12x + 18`, say: "Restamos el segundo entero: cambian sus dos signos." },
    ],
    answer: "−12x + 18",
    answerTex: String.raw`-12x + 18`,
  },
  {
    title: "Teorema del resto",
    level: "medio",
    lesson: 6,
    statement: "Halla $k$ para que $P(x) = x^3 + kx - 4$ sea divisible entre $x - 2$.",
    steps: [
      { say: "Usamos el teorema del resto: para que sea divisible entre x − 2, P(2) tiene que ser 0." },
      { tex: String.raw`P(2) = 8 + 2k - 4 = 4 + 2k`, say: "Sustituimos x por 2." },
      { tex: String.raw`4 + 2k = 0 \paso{Resto 4 y divido entre 2} k = -2`, say: "Igualamos a cero y despejamos." },
    ],
    answer: "k = −2",
    answerTex: String.raw`k = -2`,
  },
  {
    title: "Factorizar un polinomio",
    level: "medio",
    lesson: 9,
    statement: "Factoriza: $$x^3 - 4x^2 + x + 6$$",
    steps: [
      { tex: String.raw`P(2) = 8 - 16 + 2 + 6 = 0`, say: "Probamos con divisores de 6: el 2 es raíz." },
      { tex: String.raw`(x - 2)(x^2 - 2x - 3)`, say: "Escribimos el cociente de Ruffini, que ya teníamos." },
      { tex: String.raw`x^2 - 2x - 3 = (x - 3)(x + 1)`, say: "Factorizamos la de segundo grado: raíces 3 y −1.", fig: { from: 0 } },
    ],
    answer: "(x − 2)(x − 3)(x + 1)",
    answerTex: String.raw`x^3 - 4x^2 + x + 6 = (x - 2)(x - 3)(x + 1)`,
  },
  {
    title: "El valor de k",
    level: "medio",
    lesson: 6,
    statement: String.raw`Halla $k$ para que $P(x) = x^3 - 2x^2 + kx + 6$ sea divisible por $x - 3$.`,
    steps: [
      { tex: String.raw`P(3) = 0`, say: "Por el teorema del resto, es divisible si el valor en 3 da cero." },
      { tex: String.raw`27 - 18 + 3k + 6 = 0`, say: "Sustituimos x = 3." },
      { tex: String.raw`15 + 3k = 0 \;\Rightarrow\; k = -5`, say: "Despejamos k." },
    ],
    answer: "k = −5",
    answerTex: String.raw`k = -5`,
  },
  {
    title: "Factorizar un polinomio bicuadrado",
    level: "medio",
    lesson: 9,
    statement: String.raw`Factoriza: $$x^4 - 5x^2 + 4$$`,
    steps: [
      { tex: String.raw`z = x^2: \quad z^2 - 5z + 4 = (z - 1)(z - 4)`, say: "Cambiamos x² por z: sale un trinomio de segundo grado con raíces 1 y 4." },
      { tex: String.raw`(x^2 - 1)(x^2 - 4)`, say: "Deshacemos el cambio." },
      { tex: String.raw`(x - 1)(x + 1)(x - 2)(x + 2)`, say: "Cada factor es una diferencia de cuadrados." },
    ],
    answer: "(x − 1)(x + 1)(x − 2)(x + 2)",
    answerTex: String.raw`(x - 1)(x + 1)(x - 2)(x + 2)`,
  },
  {
    title: "Multiplicar y simplificar",
    level: "medio",
    lesson: 12,
    statement: String.raw`Opera y simplifica: $$\frac{x^2 - 9}{x + 1} \cdot \frac{x^2 + x}{x - 3}$$`,
    steps: [
      { tex: String.raw`x^2 - 9 = (x - 3)(x + 3) \qquad x^2 + x = x\,(x + 1)`, say: "Factorizamos los numeradores." },
      { tex: String.raw`\frac{(x - 3)(x + 3) \cdot x\,(x + 1)}{(x + 1)(x - 3)}`, say: "Multiplicamos numeradores y denominadores." },
      { tex: String.raw`x\,(x + 3)`, say: "Simplificamos los factores repetidos arriba y abajo." },
    ],
    answer: "x(x + 3)",
    answerTex: String.raw`x\,(x + 3)`,
  },
  {
    title: "Simplificar una fracción algebraica",
    level: "reto",
    lesson: 10,
    statement: String.raw`Simplifica: $$\frac{x^2 - 9}{x^2 + 3x}$$`,
    steps: [
      { tex: String.raw`x^2 - 9 = (x + 3)(x - 3)`, say: "Factorizamos el numerador: diferencia de cuadrados." },
      { tex: String.raw`x^2 + 3x = x\,(x + 3)`, say: "Factorizamos el denominador: factor común." },
      { tex: String.raw`\frac{(x + 3)(x - 3)}{x\,(x + 3)} = \frac{x - 3}{x}`, say: "Simplificamos el factor común.", note: "Solo se simplifican factores, nunca sumandos." },
    ],
    answer: "(x − 3)/x",
    answerTex: String.raw`\frac{x^2 - 9}{x^2 + 3x} = \frac{x - 3}{x}`,
  },
  {
    title: "Sumar fracciones algebraicas",
    level: "reto",
    lesson: 11,
    statement: String.raw`Calcula: $$\frac{2}{x - 1} + \frac{3}{x + 1}$$`,
    steps: [
      { tex: String.raw`\text{m.c.m.} = (x - 1)(x + 1) = x^2 - 1`, say: "Tomamos como denominador común el producto, porque no tienen factores comunes." },
      { tex: String.raw`\frac{2\,(x + 1) + 3\,(x - 1)}{x^2 - 1}`, say: "Multiplicamos cada numerador por lo que le falta a su denominador." },
      { tex: String.raw`\frac{5x - 1}{x^2 - 1}`, say: "Operamos el numerador: 2x + 2 + 3x − 3." },
    ],
    answer: "(5x − 1)/(x² − 1)",
    answerTex: String.raw`\frac{5x - 1}{x^2 - 1}`,
  },
  {
    title: "La caja de cartón",
    level: "reto",
    lesson: 13,
    statement: String.raw`De una lámina cuadrada de cartón de 20 cm de lado cortamos un cuadrado de lado $x$ en cada esquina y doblamos para hacer una caja sin tapa. Escribe su volumen como un polinomio.`,
    steps: [
      { tex: String.raw`\text{base: } (20 - 2x) \times (20 - 2x) \qquad \text{altura: } x`, say: "Al cortar dos esquinas de cada lado, la base pierde 2x; la altura es lo que doblamos." },
      { tex: String.raw`V = x\,(20 - 2x)^2`, say: "El volumen es base por altura." },
      { tex: String.raw`V = x\,(400 - 80x + 4x^2) = 4x^3 - 80x^2 + 400x`, say: "Desarrollamos el cuadrado y multiplicamos por x." },
    ],
    answer: "V = 4x³ − 80x² + 400x",
    answerTex: String.raw`V = 4x^3 - 80x^2 + 400x`,
  },
];

/** Tabla de Ruffini que se rellena columna a columna. */
function Ruffini({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 4 : 0, beat, 2400));
  const coef = [1, -4, 1, 6];
  const mid = [null, 2, -4, -6];
  const bot = [1, -2, -3, 0];
  const w = 70,
    x0 = 140,
    y0 = 60;
  const s = (v: number) => (v < 0 ? `−${-v}` : String(v));
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Tabla de Ruffini">
      <text x={x0 - 30} y={y0 + 62} textAnchor="middle" fontSize={22} fill={C.secant}>
        2
      </text>
      <line x1={x0 - 10} x2={x0 - 10} y1={y0 - 26} y2={y0 + 76} stroke={C.ink} strokeWidth={2} />
      <line x1={x0 - 10} x2={x0 + 4 * w} y1={y0 + 76} y2={y0 + 76} stroke={C.ink} strokeWidth={2} />
      {coef.map((c, i) => (
        <text key={i} x={x0 + i * w + w / 2} y={y0} textAnchor="middle" fontSize={22} fill={C.ink}>
          {s(c)}
        </text>
      ))}
      {coef.map((_, i) => (
        <g key={i} opacity={i < n ? 1 : 0}>
          {mid[i] !== null && (
            <text x={x0 + i * w + w / 2} y={y0 + 58} textAnchor="middle" fontSize={20} fill={C.secant}>
              {s(mid[i]!)}
            </text>
          )}
          <text x={x0 + i * w + w / 2} y={y0 + 108} textAnchor="middle" fontSize={22} fill={i === 3 ? C.derivative : C.curve}>
            {s(bot[i]!)}
          </text>
        </g>
      ))}
      <Show at={2} beat={beat}>
        <text x={x0 + 3 * w + w / 2} y={y0 + 140} textAnchor="middle" fontSize={14} fill={C.derivative}>
          resto
        </text>
      </Show>
    </svg>
  );
}

function Raices({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={4} y0={-5} y1={8} label="Gráfica de x³ − 4x² + x + 6" step={2}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 4 * x * x + x + 6} from={-1.6} to={3.8} k={k} />
          {[-1, 2, 3].map((r) => (
            <Dot key={r} a={a} x={r} y={0} color={C.derivative} label={r < 0 ? "−1" : String(r)} />
          ))}
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Ruffini,
  null,
  null,
  Raices,
  null,
  null,
  null,
  null,
  null,
  null,
];

export default function PolinomiosEjercicios() {
  return (
    <ExerciseNotebook
      id="e4b-polinomios"
      title="Polinomios y fracciones algebraicas"
      level="4.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as POLINOMIOS4B_EJERCICIOS };
