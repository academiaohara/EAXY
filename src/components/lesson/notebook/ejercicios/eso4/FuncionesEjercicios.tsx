"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 08 Funciones. Características: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De la tabla a la gráfica",
    level: "basico",
    lesson: 3,
    statement: "Haz una tabla de valores de $y = x^2 - 2x$ para $x = -1, 0, 1, 2, 3$ y dibuja la gráfica.",
    steps: [
      { tex: String.raw`x = -1 \to 3 \quad x = 0 \to 0 \quad x = 1 \to -1`, say: "Sustituimos cada valor." },
      { tex: String.raw`x = 2 \to 0 \quad x = 3 \to 3`, say: "Seguimos con más valores: se repiten a ambos lados de x = 1." },
      { say: "Unimos los puntos con una curva suave: una parábola con vértice en (1, −1).", fig: { from: 0 } },
    ],
    answer: "Parábola que pasa por (−1, 3), (0, 0), (1, −1), (2, 0) y (3, 3)",
  },
  {
    title: "Dominio",
    level: "basico",
    lesson: 1,
    statement: String.raw`Halla el dominio de estas funciones: $$y = \frac{1}{x - 2} \qquad y = \sqrt{x + 3}$$`,
    steps: [
      { tex: String.raw`x - 2 \neq 0 \to x \neq 2`, say: "Quitamos el 2, porque no se puede dividir entre cero.", fig: { from: 0 } },
      { tex: String.raw`\text{Dom} = \mathbb{R} - \{2\}`, say: "Escribimos el dominio: todos los reales menos el 2." },
      { tex: String.raw`x + 3 \geq 0 \to x \geq -3 \qquad [-3,\ +\infty)`, say: "Exigimos que lo de dentro de la raíz no sea negativo." },
    ],
    answer: "ℝ − {2} y [−3, +∞)",
    answerTex: String.raw`\mathbb{R} - \{2\} \qquad [-3,\ +\infty)`,
  },
  {
    title: "Una función a trozos",
    level: "medio",
    lesson: 4,
    statement: String.raw`¿Es continua en $x = 1$ esta función? $$f(x) = \begin{cases} x + 1 & \text{si } x < 1 \\ 3 & \text{si } x \ge 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`x \to 1^{-}: \ x + 1 \to 2`, say: "Nos acercamos a 1 por la izquierda: la gráfica llega a la altura 2." },
      { tex: String.raw`f(1) = 3`, say: "Calculamos el valor en x = 1: vale 3, igual que a su derecha." },
      { say: "Concluimos que hay un salto de 2 a 3: es discontinua de salto en x = 1.", fig: { from: 0 } },
    ],
    answer: "No: tiene una discontinuidad de salto en x = 1",
  },
  {
    title: "Crecimiento y extremos",
    level: "medio",
    lesson: 5,
    statement: "Observa la gráfica de $f(x) = x^3 - 3x$. ¿Dónde crece y dónde decrece? ¿Cuáles son sus máximos y mínimos?",
    datos: true,
    steps: [
      { tex: String.raw`\text{crece en } (-\infty,\ -1) \cup (1,\ +\infty)`, say: "Marcamos dónde sube: hasta x = −1 y desde x = 1." },
      { tex: String.raw`\text{decrece en } (-1,\ 1)`, say: "Marcamos dónde baja: entre medias." },
      { tex: String.raw`\text{máx. relativo } (-1,\ 2) \qquad \text{mín. relativo } (1,\ -2)`, say: "Señalamos los extremos relativos.", note: "Son relativos y no absolutos porque la función sigue subiendo y bajando sin fin.", fig: { from: 0 } },
    ],
    answer: "Máximo relativo en (−1, 2) y mínimo relativo en (1, −2)",
    answerTex: String.raw`\text{máx. } (-1,\ 2) \qquad \text{mín. } (1,\ -2)`,
  },
  {
    title: "Función periódica",
    level: "reto",
    lesson: 6,
    statement: "Una función es periódica de periodo 4 y $f(1) = 3$. Calcula $f(13)$ y $f(-7)$.",
    steps: [
      { tex: String.raw`13 = 1 + 3 \cdot 4`, say: "Contamos los periodos de 1 a 13: tres a la derecha." },
      { tex: String.raw`-7 = 1 - 2 \cdot 4`, say: "Contamos los periodos de 1 a −7: dos a la izquierda.", fig: { from: 0 } },
      { tex: String.raw`f(13) = f(-7) = f(1) = 3`, say: "Usamos que la gráfica se repite en cada periodo." },
    ],
    answer: "f(13) = 3 y f(−7) = 3",
    answerTex: String.raw`f(13) = f(-7) = 3`,
  },
  {
    title: "Interpretar una gráfica",
    level: "reto",
    lesson: 7,
    statement: (
      <p>La gráfica muestra la distancia a casa de una ciclista. ¿Qué hace en cada tramo? ¿A qué velocidad va en cada uno?</p>
    ),
    datos: true,
    steps: [
      { tex: String.raw`20\ \text{km en } 1\ \text{h} \to 20\ \text{km/h}`, say: "Leemos la primera hora: se aleja de casa hasta 20 km." },
      { say: "Leemos de 1 h a 1,5 h: la distancia no cambia, está parada." },
      { tex: String.raw`20\ \text{km en } 1\ \text{h} \to 20\ \text{km/h}`, say: "Leemos de 1,5 h a 2,5 h: vuelve a casa a la misma velocidad.", fig: { from: 0 } },
    ],
    answer: "Ida a 20 km/h, media hora parada y vuelta a 20 km/h",
  },
];

function TablaParabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const f = (x: number) => x * x - 2 * x;
  return (
    <Ejes x0={-2} x1={4} y0={-2} y1={5} label="Parábola y = x² − 2x">
      {(a) => (
        <>
          <Curve a={a} f={f} from={-1.3} to={3.3} k={k} />
          {[-1, 0, 1, 2, 3].map((x) => (
            <Dot key={x} a={a} x={x} y={f(x)} />
          ))}
        </>
      )}
    </Ejes>
  );
}

function Asintota({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={6} y0={-5} y1={5} label="y = 1/(x − 2)">
      {(a) => (
        <>
          <line x1={a.X(2)} x2={a.X(2)} y1={a.Y(-5)} y2={a.Y(5)} stroke={C.derivative} strokeDasharray="6 5" strokeWidth={1.6} />
          <Curve a={a} f={(x) => 1 / (x - 2)} from={-2} to={1.8} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 1 / (x - 2)} from={2.2} to={6} k={k} color={C.curve} />
          <text x={a.X(2) + 6} y={a.Y(4.5)} fontSize={14} fill={C.derivative}>
            x = 2
          </text>
        </>
      )}
    </Ejes>
  );
}

function Trozos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={4} y0={-1} y1={5} label="Función a trozos con un salto">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x + 1} from={-2} to={1} color={C.curve} />
          <Dot a={a} x={1} y={2} color={C.curve} hollow />
          <Curve a={a} f={() => 3} from={1} to={4} color={C.secant} />
          <Dot a={a} x={1} y={3} color={C.secant} />
          <g opacity={k}>
            <line x1={a.X(1)} x2={a.X(1)} y1={a.Y(2) - 8} y2={a.Y(3) + 8} stroke={C.derivative} strokeWidth={2} strokeDasharray="4 3" />
            <text x={a.X(1) + 10} y={a.Y(2.5) + 5} fontSize={14} fill={C.derivative}>
              salto
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

function Cubica({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={3} y0={-4} y1={4} label="f(x) = x³ − 3x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 3 * x} from={-2.3} to={2.3} />
          <g opacity={k}>
            <Dot a={a} x={-1} y={2} color={C.tangent} label="máx." />
            <Dot a={a} x={1} y={-2} color={C.derivative} label="mín." />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Periodica({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  // Onda de periodo 4 que vale 3 en x = 1.
  const f = (x: number) => 3 + 2 * Math.sin((Math.PI * (x - 1)) / 2);
  return (
    <Ejes x0={-8} x1={14} y0={0} y1={6} label="Función periódica de periodo 4" step={4}>
      {(a) => (
        <>
          <Curve a={a} f={f} from={-8} to={14} color={C.curve} />
          <Dot a={a} x={1} y={3} color={C.secant} label="f(1)" />
          <g opacity={k}>
            <Dot a={a} x={13} y={3} color={C.derivative} />
            <Dot a={a} x={-7} y={3} color={C.derivative} />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Ciclista({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const d = (t: number) => (t <= 1 ? 20 * t : t <= 1.5 ? 20 : Math.max(0, 20 - 20 * (t - 1.5)));
  return (
    <Ejes x0={0} x1={3} y0={0} y1={25} label="Distancia a casa de la ciclista" sx={0.5} sy={5} step={2}>
      {(a) => (
        <>
          <Curve a={a} f={d} from={0} to={2.5} color={C.curve} />
          <g opacity={k}>
            <text x={a.X(0.3)} y={a.Y(12)} fontSize={14} fill={C.tangent}>
              ida
            </text>
            <text x={a.X(1.05)} y={a.Y(20) - 10} fontSize={14} fill={C.secant}>
              parada
            </text>
            <text x={a.X(2.1)} y={a.Y(12)} fontSize={14} fill={C.derivative}>
              vuelta
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [TablaParabola, Asintota, Trozos, Cubica, Periodica, Ciclista];

export default function FuncionesEjercicios() {
  return (
    <ExerciseNotebook id="e4e-funciones" title="Funciones. Características" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FUNCIONES4_EJERCICIOS };
