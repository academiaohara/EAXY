"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 3.º ESO · 05 Ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Primer grado con paréntesis",
    level: "basico",
    lesson: 2,
    statement: "Resuelve: $$3(x - 2) - 2(x + 1) = 4$$",
    steps: [
      { tex: String.raw`3x - 6 - 2x - 2 = 4`, say: "Quitamos los paréntesis: el −2 multiplica a los dos términos y cambia sus signos." },
      { tex: String.raw`x - 8 = 4`, say: "Reducimos." },
      { tex: String.raw`x = 12`, say: "Pasamos el 8 sumando." },
      { tex: String.raw`3 \cdot 10 - 2 \cdot 13 = 30 - 26 = 4`, say: "Comprobamos: sale 4." },
    ],
    answer: "x = 12",
    answerTex: String.raw`x = 12`,
  },
  {
    title: "Incompleta: sin término en x",
    level: "basico",
    lesson: 5,
    statement: "Resuelve: $$x^2 - 49 = 0$$",
    steps: [
      { tex: String.raw`x^2 = 49`, say: "Despejamos x²." },
      { tex: String.raw`x = \pm\sqrt{49} = \pm 7`, say: "Hacemos la raíz con sus dos signos: 7 y −7.", fig: { from: 0 } },
    ],
    answer: "x = 7 y x = −7",
    answerTex: String.raw`x_1 = 7 \qquad x_2 = -7`,
  },
  {
    title: "Incompleta: sin término independiente",
    level: "medio",
    lesson: 5,
    statement: "Resuelve: $$x^2 - 5x = 0$$",
    steps: [
      { tex: String.raw`x\,(x - 5) = 0`, say: "Sacamos factor común x.", note: { q: "¿Por qué no dividimos entre x?", a: "Porque x puede valer 0, y al dividir perderíamos esa solución." } },
      { say: "Usamos que un producto vale cero si alguno de los factores es cero." },
      { tex: String.raw`x = 0 \qquad x - 5 = 0 \to x = 5`, say: "Igualamos cada factor a cero." },
    ],
    answer: "x = 0 y x = 5",
    answerTex: String.raw`x_1 = 0 \qquad x_2 = 5`,
  },
  {
    title: "La fórmula general",
    level: "medio",
    lesson: 4,
    statement: "Resuelve: $$x^2 - 5x + 6 = 0$$",
    steps: [
      { tex: String.raw`a = 1 \quad b = -5 \quad c = 6`, say: "Identificamos los coeficientes, con su signo." },
      { tex: String.raw`\Delta = b^2 - 4ac = 25 - 24 = 1`, say: "Calculamos el discriminante: es positivo, así que hay dos soluciones." },
      { tex: String.raw`x = \frac{5 \pm 1}{2}`, say: "Aplicamos la fórmula: menos b, más o menos la raíz del discriminante, entre 2a." },
      { tex: String.raw`x_1 = \frac{6}{2} = 3 \qquad x_2 = \frac{4}{2} = 2`, say: "Separamos las dos soluciones.", note: "En la gráfica, la parábola corta al eje en 2 y en 3.", fig: { from: 0 } },
    ],
    answer: "x = 3 y x = 2",
    answerTex: String.raw`x_1 = 3 \qquad x_2 = 2`,
  },
  {
    title: "Cuando no hay solución",
    level: "reto",
    lesson: 4,
    statement: "Resuelve: $$x^2 + 2x + 5 = 0$$",
    steps: [
      { tex: String.raw`\Delta = 2^2 - 4 \cdot 1 \cdot 5 = 4 - 20 = -16`, say: "Calculamos el discriminante." },
      { say: "Vemos que es negativo: ningún número real tiene por cuadrado −16." },
      { say: "Concluimos que no hay solución: la parábola queda entera por encima del eje.", fig: { from: 0 } },
    ],
    answer: "No tiene solución real",
  },
  {
    title: "El rectángulo de 60 m²",
    level: "reto",
    lesson: 6,
    statement: <p>Un rectángulo tiene 60 m² de área y su largo mide 4 m más que el ancho. ¿Cuáles son sus dimensiones?</p>,
    steps: [
      { tex: String.raw`x\,(x + 4) = 60`, say: "Llamamos x al ancho y x + 4 al largo, y planteamos el área." },
      { tex: String.raw`x^2 + 4x - 60 = 0`, say: "Pasamos la ecuación a la forma general." },
      { tex: String.raw`\Delta = 16 + 240 = 256 \qquad x = \frac{-4 \pm 16}{2}`, say: "Aplicamos la fórmula: la raíz de 256 es 16." },
      { tex: String.raw`x_1 = 6 \qquad x_2 = -10`, say: "Descartamos la negativa, porque un ancho no puede ser negativo.", fig: { from: 0 } },
    ],
    answer: "Mide 6 m de ancho y 10 m de largo",
  },
];

/** Cuadrado de 49 casillas: lado 7. */
function Cuadrado({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 28,
    x0 = 142,
    y0 = 24;
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Cuadrado de 49 casillas">
      {Array.from({ length: 49 }, (_, i) => (
        <rect key={i} x={x0 + (i % 7) * u} y={y0 + Math.floor(i / 7) * u} width={u} height={u} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={0.8} />
      ))}
      <g opacity={k}>
        <text x={x0 + 3.5 * u} y={y0 + 7 * u + 22} textAnchor="middle" fontSize={18} fill={C.derivative}>
          7
        </text>
        <text x={x0 + 7 * u + 12} y={y0 + 3.5 * u + 6} fontSize={18} fill={C.derivative}>
          7
        </text>
      </g>
    </svg>
  );
}

function Parabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={6} label="Parábola y = x² − 5x + 6">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x - 5 * x + 6} from={0} to={5} k={k} />
          <Show at={4} beat={beat}>
            <Dot a={a} x={2} y={0} color={C.derivative} label="2" />
            <Dot a={a} x={3} y={0} color={C.derivative} label="3" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function SinCorte({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-5} x1={3} y0={-1} y1={10} label="Parábola y = x² + 2x + 5">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x + 2 * x + 5} from={-3.4} to={1.4} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={-1} y={4} color={C.secant} label="(−1, 4)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

/** Rectángulo de 6 × 10. */
function Rectangulo({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  const u = 30,
    x0 = 90,
    y0 = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Rectángulo de 6 por 10">
      <rect x={x0} y={y0} width={10 * u} height={6 * u} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2.4} />
      <text x={x0 + 5 * u} y={y0 + 3 * u + 8} textAnchor="middle" fontSize={22} fill={C.tangent}>
        60 m²
      </text>
      <text x={x0 + 5 * u} y={y0 + 6 * u + 26} textAnchor="middle" fontSize={18} fill={C.ink}>
        {k > 0.5 ? "10" : "x + 4"}
      </text>
      <text x={x0 - 12} y={y0 + 3 * u + 6} textAnchor="end" fontSize={18} fill={C.ink}>
        {k > 0.5 ? "6" : "x"}
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Cuadrado, null, Parabola, SinCorte, Rectangulo];

export default function EcuacionesEjercicios() {
  return <ExerciseNotebook id="e3e-ecuaciones" title="Ecuaciones" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ECUACIONES3_EJERCICIOS };
