"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes, type Axes } from "../ejes";

/** 4.º ESO · 12 Geometría analítica: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Vector y módulo",
    level: "basico",
    lesson: 2,
    statement: "Halla el vector que va de $A(1, 2)$ a $B(5, 5)$ y su módulo.",
    datos: true,
    steps: [
      { tex: String.raw`\overrightarrow{AB} = (5 - 1,\ 5 - 2) = (4,\ 3)`, say: "Restamos extremo menos origen, coordenada a coordenada." },
      { tex: String.raw`|\overrightarrow{AB}| = \sqrt{4^2 + 3^2} = \sqrt{25} = 5`, say: "Calculamos el módulo, la longitud, con Pitágoras sobre las componentes.", fig: { from: 0 } },
    ],
    answer: "AB = (4, 3), con módulo 5",
    answerTex: String.raw`\overrightarrow{AB} = (4,\ 3) \qquad |\overrightarrow{AB}| = 5`,
  },
  {
    title: "Punto medio",
    level: "basico",
    lesson: 4,
    statement: "Calcula el punto medio del segmento de extremos $A(-2, 3)$ y $B(4, -1)$.",
    datos: true,
    steps: [
      { tex: String.raw`M = \left(\frac{-2 + 4}{2},\ \frac{3 + (-1)}{2}\right)`, say: "Hacemos la media de las coordenadas de los extremos." },
      { tex: String.raw`M = (1,\ 1)`, say: "Operamos.", fig: { from: 0 } },
    ],
    answer: "M(1, 1)",
    answerTex: String.raw`M = (1,\ 1)`,
  },
  {
    title: "Combinar dos vectores",
    level: "basico",
    lesson: 3,
    statement: String.raw`Con $\vec u = (3,\ -1)$ y $\vec v = (-2,\ 5)$, calcula $\vec u + \vec v$ y $3\vec u - 2\vec v$.`,
    steps: [
      { tex: String.raw`\vec u + \vec v = (3 - 2,\ -1 + 5) = (1,\ 4)`, say: "Sumamos coordenada a coordenada." },
      { tex: String.raw`3\vec u = (9,\ -3) \qquad 2\vec v = (-4,\ 10)`, say: "Multiplicamos cada coordenada por el número." },
      { tex: String.raw`3\vec u - 2\vec v = (9 + 4,\ -3 - 10) = (13,\ -13)`, say: "Restamos coordenada a coordenada, con cuidado con los signos." },
    ],
    answer: "u + v = (1, 4); 3u − 2v = (13, −13)",
    answerTex: String.raw`(1,\ 4) \qquad (13,\ -13)`,
  },
  {
    title: "Distancia entre dos puntos",
    level: "medio",
    lesson: 5,
    statement: "Calcula la distancia entre $A(-1, -2)$ y $B(5, 6)$.",
    steps: [
      { tex: String.raw`\Delta x = 5 - (-1) = 6 \qquad \Delta y = 6 - (-2) = 8`, say: "Calculamos lo que se avanza en horizontal y en vertical." },
      { tex: String.raw`d = \sqrt{6^2 + 8^2} = \sqrt{100} = 10`, say: "Aplicamos Pitágoras: son los catetos, y la distancia es la hipotenusa.", fig: { from: 0 } },
    ],
    answer: "La distancia es 10",
  },
  {
    title: "Recta por dos puntos",
    level: "medio",
    lesson: 6,
    statement: "Halla la ecuación de la recta que pasa por $A(1, 1)$ y $B(3, 5)$.",
    steps: [
      { tex: String.raw`\overrightarrow{AB} = (2,\ 4) \qquad m = \frac{4}{2} = 2`, say: "Calculamos el vector director y, con él, la pendiente: lo que sube entre lo que avanza." },
      { tex: String.raw`y - 1 = 2\,(x - 1)`, say: "Escribimos la punto-pendiente con A." },
      { tex: String.raw`y = 2x - 1`, say: "Comprobamos con B: 2 · 3 − 1 = 5.", fig: { from: 0 } },
    ],
    answer: "y = 2x − 1",
    answerTex: String.raw`y = 2x - 1`,
  },
  {
    title: "El cuarto vértice",
    level: "medio",
    lesson: 4,
    statement: "Halla el punto D para que ABCD sea un paralelogramo, con A(2, 1), B(1, 4) y C(6, 6).",
    datos: true,
    steps: [
      { tex: String.raw`\overrightarrow{BC} = (6 - 1,\ 6 - 4) = (5,\ 2)`, say: "En un paralelogramo, AD es igual que BC: calculamos ese vector." },
      { tex: String.raw`D = A + \overrightarrow{BC} = (2 + 5,\ 1 + 2)`, say: "Trasladamos A con el mismo vector." },
      { tex: String.raw`D = (7,\ 3)`, say: "Obtenemos el cuarto vértice.", fig: { from: 2 } },
    ],
    answer: "D(7, 3)",
    answerTex: String.raw`D = (7,\ 3)`,
  },
  {
    title: "La mediana desde B",
    level: "medio",
    lesson: 6,
    statement: "En el triángulo de vértices A(−4, 5), B(5, 2) y C(0, −3), halla el punto medio de AC y la ecuación de la mediana que sale de B.",
    steps: [
      { tex: String.raw`M = \left(\frac{-4 + 0}{2},\ \frac{5 - 3}{2}\right) = (-2,\ 1)`, say: "El punto medio es la media de las coordenadas." },
      { tex: String.raw`\overrightarrow{MB} = (7,\ 1) \;\Rightarrow\; m = \frac{1}{7}`, say: "La mediana une B con el punto medio del lado opuesto: sacamos su pendiente." },
      { tex: String.raw`y - 2 = \frac{1}{7}\,(x - 5)`, say: "Escribimos la recta en forma punto-pendiente con B." },
    ],
    answer: "M(−2, 1); mediana y − 2 = (x − 5)/7",
    answerTex: String.raw`y - 2 = \frac{1}{7}\,(x - 5)`,
  },
  {
    title: "Paralela y perpendicular",
    level: "reto",
    statement: "Por $P(2, 3)$, halla la paralela y la perpendicular a la recta $y = 3x - 1$.",
    steps: [
      { tex: String.raw`y - 3 = 3\,(x - 2) \to y = 3x - 3`, say: "Escribimos la paralela con la misma pendiente, 3." },
      { tex: String.raw`m_\perp = -\frac{1}{3}`, say: "Calculamos la pendiente de la perpendicular: la inversa, cambiada de signo." },
      { tex: String.raw`y - 3 = -\frac{1}{3}(x - 2) \to y = -\frac{1}{3}x + \frac{11}{3}`, say: "Escribimos la punto-pendiente con esa pendiente.", fig: { from: 0 } },
    ],
    answer: "Paralela y = 3x − 3; perpendicular y = −x/3 + 11/3",
    answerTex: String.raw`y = 3x - 3 \qquad y = -\frac{1}{3}x + \frac{11}{3}`,
  },
  {
    title: "Ecuación de la circunferencia",
    level: "reto",
    statement: "Escribe la ecuación de la circunferencia de centro $(2, -1)$ y radio 3. ¿Está en ella el punto $P(2, 2)$?",
    steps: [
      { tex: String.raw`(x - a)^2 + (y - b)^2 = r^2`, say: "Escribimos la ecuación: los puntos a distancia r del centro (a, b)." },
      { tex: String.raw`(x - 2)^2 + (y + 1)^2 = 9`, say: "Sustituimos el centro y el radio; restar −1 es sumar 1.", fig: { from: 0 } },
      { tex: String.raw`(2 - 2)^2 + (2 + 1)^2 = 0 + 9 = 9`, say: "Sustituimos P: cumple la ecuación, así que está en la circunferencia." },
    ],
    answer: "(x − 2)² + (y + 1)² = 9; P sí está en ella",
    answerTex: String.raw`(x - 2)^2 + (y + 1)^2 = 9`,
  },
  {
    title: "La mediatriz de un lado",
    level: "reto",
    lesson: 8,
    statement: "Halla la mediatriz del segmento de extremos B(3, 5) y C(5, 1).",
    steps: [
      { tex: String.raw`M = (4,\ 3)`, say: "La mediatriz pasa por el punto medio del segmento." },
      { tex: String.raw`\overrightarrow{BC} = (2,\ -4) \;\Rightarrow\; m_{BC} = -2`, say: "Calculamos la pendiente del segmento." },
      { tex: String.raw`m = \frac{1}{2}`, say: "La mediatriz es perpendicular: su pendiente es la inversa cambiada de signo." },
      { tex: String.raw`y - 3 = \frac{1}{2}\,(x - 4)`, say: "Escribimos la recta por M con esa pendiente." },
    ],
    answer: "y − 3 = (x − 4)/2",
    answerTex: String.raw`y - 3 = \frac{1}{2}\,(x - 4)`,
  },
];

function Flecha({ a, x0, y0, x1, y1, color, k = 1 }: { a: Axes; x0: number; y0: number; x1: number; y1: number; color: string; k?: number }) {
  const ex = x0 + (x1 - x0) * k,
    ey = y0 + (y1 - y0) * k;
  const ang = Math.atan2(a.Y(ey) - a.Y(y0), a.X(ex) - a.X(x0));
  const hx = a.X(ex),
    hy = a.Y(ey);
  return (
    <g>
      <line x1={a.X(x0)} y1={a.Y(y0)} x2={hx} y2={hy} stroke={color} strokeWidth={2.8} />
      {k > 0.05 && (
        <path
          d={`M${hx},${hy} L${hx - 12 * Math.cos(ang - 0.4)},${hy - 12 * Math.sin(ang - 0.4)} L${hx - 12 * Math.cos(ang + 0.4)},${hy - 12 * Math.sin(ang + 0.4)} Z`}
          fill={color}
        />
      )}
    </g>
  );
}

function Vector({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const m = useTween(beat >= 2 ? 1 : 0, beat, 1200);
  return (
    <Ejes x0={0} x1={7} y0={0} y1={7} label="Vector de A a B">
      {(a) => (
        <>
          <g opacity={m}>
            <line x1={a.X(1)} x2={a.X(5)} y1={a.Y(2)} y2={a.Y(2)} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
            <line x1={a.X(5)} x2={a.X(5)} y1={a.Y(2)} y2={a.Y(5)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
            <text x={a.X(3)} y={a.Y(2) + 18} textAnchor="middle" fontSize={14} fill={C.tangent}>
              4
            </text>
            <text x={a.X(5) + 8} y={a.Y(3.5)} fontSize={14} fill={C.secant}>
              3
            </text>
          </g>
          <Flecha a={a} x0={1} y0={2} x1={5} y1={5} color={C.curve} k={k} />
          <Dot a={a} x={1} y={2} label="A" />
          <Dot a={a} x={5} y={5} label="B" />
        </>
      )}
    </Ejes>
  );
}

function Medio({ beat }: { beat: number }) {
  return (
    <Ejes x0={-3} x1={5} y0={-2} y1={4} label="Punto medio de AB">
      {(a) => (
        <>
          <line x1={a.X(-2)} y1={a.Y(3)} x2={a.X(4)} y2={a.Y(-1)} stroke={C.curve} strokeWidth={2.4} />
          <Dot a={a} x={-2} y={3} label="A" />
          <Dot a={a} x={4} y={-1} label="B" />
          <Show at={2} beat={beat}>
            <Dot a={a} x={1} y={1} color={C.derivative} label="M(1, 1)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Distancia({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={6} y0={-3} y1={7} label="Distancia entre A y B" step={2}>
      {(a) => (
        <>
          <line x1={a.X(-1)} x2={a.X(5)} y1={a.Y(-2)} y2={a.Y(-2)} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
          <line x1={a.X(5)} x2={a.X(5)} y1={a.Y(-2)} y2={a.Y(6)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
          <line x1={a.X(-1)} y1={a.Y(-2)} x2={a.X(-1 + 6 * k)} y2={a.Y(-2 + 8 * k)} stroke={C.derivative} strokeWidth={3} />
          <Dot a={a} x={-1} y={-2} label="A" />
          <Dot a={a} x={5} y={6} label="B" />
          <text x={a.X(2)} y={a.Y(-2) + 18} textAnchor="middle" fontSize={14} fill={C.tangent}>
            6
          </text>
          <text x={a.X(5) + 8} y={a.Y(2)} fontSize={14} fill={C.secant}>
            8
          </text>
          <Show at={2} beat={beat}>
            <text x={a.X(1.6)} y={a.Y(2.6)} textAnchor="end" fontSize={16} fill={C.derivative}>
              10
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Recta({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={5} y0={-2} y1={7} label="Recta por A y B">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 * x - 1} from={-0.5} to={4} k={k} />
          <Flecha a={a} x0={1} y0={1} x1={3} y1={5} color={C.tangent} />
          <Dot a={a} x={1} y={1} label="A" />
          <Dot a={a} x={3} y={5} label="B" />
        </>
      )}
    </Ejes>
  );
}

function Perpendicular({ beat }: { beat: number }) {
  const k1 = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const k2 = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={6} y0={-2} y1={7} label="Paralela y perpendicular por P">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 3 * x - 1} from={-1} to={3} color={C.muted} />
          <Curve a={a} f={(x) => 3 * x - 3} from={0} to={3.5} k={k1} color={C.curve} />
          <Curve a={a} f={(x) => -x / 3 + 11 / 3} from={-2} to={6} k={k2} color={C.derivative} />
          <Dot a={a} x={2} y={3} label="P" />
        </>
      )}
    </Ejes>
  );
}

function Circunferencia({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={-3} x1={7} y0={-4} y1={3} label="Circunferencia de centro (2, −1) y radio 3">
      {(a) => {
        const r = a.X(3) - a.X(0);
        const ry = a.Y(0) - a.Y(3);
        const end = 2 * Math.PI * k;
        const pts = Array.from({ length: 61 }, (_, i) => {
          const t = (end * i) / 60;
          return `${(a.X(2) + r * Math.cos(t)).toFixed(1)},${(a.Y(-1) - ry * Math.sin(t)).toFixed(1)}`;
        });
        return (
          <>
            <polyline points={pts.join(" ")} fill="none" stroke={C.curve} strokeWidth={2.6} />
            <line x1={a.X(2)} y1={a.Y(-1)} x2={a.X(2)} y2={a.Y(2)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
            <Dot a={a} x={2} y={-1} color={C.ink} label="centro" />
            <Dot a={a} x={2} y={2} color={C.derivative} label="P" />
          </>
        );
      }}
    </Ejes>
  );
}

function Paralelogramo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1200);
  const P: [number, number][] = [
    [2, 1],
    [1, 4],
    [6, 6],
    [7, 3],
  ];
  return (
    <Ejes x0={-1} x1={8} y0={-1} y1={7} label="Paralelogramo ABCD">
      {(a) => (
        <>
          <polyline points={P.slice(0, 3).map(([x, y]) => `${a.X(x)},${a.Y(y)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.6} />
          <g opacity={k}>
            <polyline points={[P[2], P[3], P[0]].map(([x, y]) => `${a.X(x)},${a.Y(y)}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.6} strokeDasharray="7 5" />
            <Dot a={a} x={7} y={3} color={C.secant} label="D(7, 3)" />
          </g>
          <Dot a={a} x={2} y={1} label="A" />
          <Dot a={a} x={1} y={4} label="B" />
          <Dot a={a} x={6} y={6} label="C" />
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Vector,
  Medio,
  null,
  Distancia,
  Recta,
  Paralelogramo,
  null,
  Perpendicular,
  Circunferencia,
  null,
];

export default function AnaliticaEjercicios() {
  return <ExerciseNotebook id="e4e-analitica" title="Geometría analítica" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ANALITICA4_EJERCICIOS };
