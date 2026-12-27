"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes, type Axes } from "../ejes";

/** 2.º Bachillerato CCSS · 03 Programación lineal: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Un semiplano",
    level: "basico",
    lesson: 1,
    statement: String.raw`Representa la inecuación: $$2x + y \le 6$$`,
    steps: [
      { tex: String.raw`2x + y = 6 \to (0,\ 6),\ (3,\ 0)`, say: "Dibujamos la recta frontera con dos puntos." },
      { tex: String.raw`(0,\ 0): \ 0 + 0 = 0 \text{ menor que } 6`, say: "Probamos con el origen: cumple la inecuación." },
      { say: "Tomamos el semiplano que contiene al origen, con la recta incluida.", fig: { from: 0 } },
    ],
    answer: "El semiplano bajo la recta 2x + y = 6, con el origen",
  },
  {
    title: "Región factible",
    level: "basico",
    lesson: 3,
    statement: String.raw`Dibuja la región y halla sus vértices: $$x + y \le 5 \qquad x \le 3 \qquad x \ge 0 \qquad y \ge 0$$`,
    steps: [
      { say: "Dibujamos el semiplano de cada restricción y nos quedamos con la parte común." },
      { tex: String.raw`x = 3,\ x + y = 5 \to (3,\ 2)`, say: "Calculamos los vértices como cortes entre rectas frontera." },
      { tex: String.raw`(0,\ 0) \quad (3,\ 0) \quad (3,\ 2) \quad (0,\ 5)`, say: "Leemos la región: un cuadrilátero.", fig: { from: 0 } },
    ],
    answer: "Vértices (0, 0), (3, 0), (3, 2) y (0, 5)",
  },
  {
    title: "¿Está dentro de la región?",
    level: "basico",
    lesson: 2,
    statement: String.raw`La región factible es $x + y \le 6$, $x - y \ge -2$, $x \ge 0$, $y \ge 0$. ¿Pertenecen a ella los puntos $(2,\ 3)$ y $(1,\ 4)$?`,
    steps: [
      { tex: String.raw`(2,\ 3): \quad 5 \le 6 \quad -1 \ge -2 \quad \text{sí}`, say: "Sustituimos el primer punto en cada inecuación: las cumple todas." },
      { tex: String.raw`(1,\ 4): \quad 5 \le 6 \quad -3 \ge -2 \ \text{falso}`, say: "El segundo falla la segunda inecuación." },
    ],
    answer: "(2, 3) sí está; (1, 4) no",
  },
  {
    title: "Método de los vértices",
    level: "medio",
    lesson: 5,
    statement: String.raw`Maximiza $F(x, y) = 2x + 3y$ en la región $x + y \le 5$, $x \le 3$, $x \ge 0$, $y \ge 0$, de vértices $(0, 0)$, $(3, 0)$, $(3, 2)$ y $(0, 5)$.`,
    steps: [
      { say: "Recordamos que el máximo de una función lineal en una región acotada está en un vértice." },
      { tex: String.raw`F(0,0) = 0 \quad F(3,0) = 6 \quad F(3,2) = 12 \quad F(0,5) = 15`, say: "Evaluamos la función en los cuatro vértices." },
      { tex: String.raw`\max F = 15 \text{ en } (0,\ 5)`, say: "Nos quedamos con el mayor.", fig: { from: 0 } },
    ],
    answer: "Máximo 15 en (0, 5)",
    answerTex: String.raw`F_{\max} = 15 \text{ en } (0,\ 5)`,
  },
  {
    title: "Rectas de nivel",
    level: "medio",
    lesson: 6,
    statement: "En «Método de los vértices», el máximo de $F = 2x + 3y$ salió en $(0, 5)$. Compruébalo con las rectas de nivel $2x + 3y = k$.",
    steps: [
      { say: "Dibujamos las rectas 2x + 3y = k: son paralelas y suben al aumentar k." },
      { say: "Desplazamos la recta mientras toque la región: el último punto que toca es el máximo.", fig: { from: 0 } },
      { tex: String.raw`2 \cdot 0 + 3 \cdot 5 = 15`, say: "Comprobamos que la última recta pasa por (0, 5)." },
    ],
    answer: "La última recta de nivel toca en (0, 5): máximo 15",
  },
  {
    title: "Dos productos y dos máquinas",
    level: "medio",
    lesson: 8,
    statement: "Un taller fabrica dos piezas. La A necesita 2 h de máquina y 1 h de montaje, y deja 40 € de beneficio; la B, 1 h de máquina y 2 h de montaje, y deja 50 €. Hay 80 h de máquina y 70 h de montaje. ¿Cuántas piezas de cada tipo maximizan el beneficio?",
    steps: [
      { tex: String.raw`\max\ z = 40x + 50y \qquad 2x + y \le 80,\ \ x + 2y \le 70,\ \ x, y \ge 0`, say: "Planteamos función objetivo y restricciones." },
      { tex: String.raw`2x + y = 80,\ x + 2y = 70 \;\Rightarrow\; (30,\ 20)`, say: "Hallamos los vértices: el que falta es el corte de las dos rectas." },
      { tex: String.raw`z(0,0) = 0 \quad z(40,0) = 1\,600 \quad z(0,35) = 1\,750 \quad z(30,20) = 2\,200`, say: "Evaluamos la función objetivo en cada vértice." },
    ],
    answer: "30 piezas A y 20 piezas B, con 2 200 € de beneficio",
  },
  {
    title: "Infinitas soluciones óptimas",
    level: "medio",
    lesson: 7,
    statement: String.raw`Maximiza $z = 2x + 2y$ en la región $x + y \le 5$, $x \le 3$, $x \ge 0$, $y \ge 0$.`,
    steps: [
      { tex: String.raw`(0,\ 0) \quad (3,\ 0) \quad (3,\ 2) \quad (0,\ 5)`, say: "Calculamos los vértices de la región." },
      { tex: String.raw`z = 0, \quad 6, \quad 10, \quad 10`, say: "Evaluamos z en cada uno." },
      { say: "El máximo se alcanza en dos vértices: vale en todo el lado que los une." },
    ],
    answer: "Máximo 10 en todos los puntos del segmento de (3, 2) a (0, 5)",
  },
  {
    title: "Mesas y sillas",
    level: "reto",
    lesson: 8,
    statement: (
      <p>
        Una mesa necesita 2 h de carpintería y 1 h de pintura; una silla, 1 h de cada. Hay 10 h de carpintería y 7 de pintura. Una mesa
        deja 30 € de beneficio y una silla, 20 €. ¿Cuántas de cada conviene fabricar?
      </p>
    ),
    steps: [
      { tex: String.raw`\max\ B = 30x + 20y`, say: "Llamamos x a las mesas e y a las sillas, y escribimos el beneficio." },
      { tex: String.raw`2x + y \leq 10 \qquad x + y \leq 7 \qquad x, y \geq 0`, say: "Escribimos las restricciones de horas." },
      { tex: String.raw`(0,0),\ (5,0),\ (3,4),\ (0,7)`, say: "Calculamos los vértices; (3, 4) es el corte de las dos rectas." },
      { tex: String.raw`B = 0,\ 150,\ 170,\ 140`, say: "Evaluamos el beneficio: el mayor está en (3, 4).", fig: { from: 0 } },
    ],
    answer: "3 mesas y 4 sillas, con 170 € de beneficio",
  },
  {
    title: "Una dieta de coste mínimo",
    level: "reto",
    lesson: 9,
    statement: String.raw`Minimiza $$C = 3x + 2y$$ con las restricciones $$x + y \ge 4 \qquad x + 3y \ge 6 \qquad x \ge 0 \qquad y \ge 0$$`,
    steps: [
      { say: "Observamos que la región no está acotada por arriba, pero tiene vértices por abajo." },
      { tex: String.raw`(0,\ 4) \quad (3,\ 1) \quad (6,\ 0)`, say: "Calculamos los vértices; (3, 1) es el corte de x + y = 4 y x + 3y = 6." },
      { tex: String.raw`C = 8,\ 11,\ 18`, say: "Evaluamos el coste en cada vértice.", note: "Como la función crece al alejarse, el mínimo está en un vértice.", fig: { from: 0 } },
    ],
    answer: "Coste mínimo 8 en (0, 4)",
    answerTex: String.raw`C_{\min} = 8 \text{ en } (0,\ 4)`,
  },
  {
    title: "Repartir desde dos almacenes",
    level: "reto",
    lesson: 10,
    statement: "El almacén A tiene 40 unidades y el B, 50. La tienda 1 necesita 30 y la tienda 2, 60. Llevar una unidad cuesta: de A a 1, 3 €; de A a 2, 5 €; de B a 1, 4 €; de B a 2, 2 €. ¿Cómo se reparte para que el transporte sea lo más barato posible?",
    steps: [
      { tex: String.raw`A \to 1:\ x; \qquad A \to 2:\ 40 - x; \qquad B \to 1:\ 30 - x; \qquad B \to 2:\ 20 + x`, say: "Con x unidades de A a la tienda 1, lo demás queda fijado." },
      { tex: String.raw`C = 3x + 5(40 - x) + 4(30 - x) + 2(20 + x) = 360 - 4x`, say: "Escribimos el coste total." },
      { tex: String.raw`0 \le x \le 30`, say: "Ninguna cantidad puede ser negativa." },
      { tex: String.raw`x = 30 \;\Rightarrow\; C = 240 \text{ €}`, say: "El coste baja al subir x: tomamos el mayor valor." },
    ],
    answer: "A lleva 30 a la tienda 1 y 10 a la 2; B lleva 50 a la 2. Coste: 240 €",
  },
];

const poly = (a: Axes, pts: [number, number][]) => `M${pts.map(([x, y]) => `${a.X(x)},${a.Y(y)}`).join(" L")} Z`;

function Semiplano({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={8} label="Semiplano 2x + y ≤ 6">
      {(a) => (
        <>
          <path d={poly(a, [[-1, -1], [3.5, -1], [-1, 8]])} fill={`${C.tangent}33`} opacity={k} />
          <Curve a={a} f={(x) => 6 - 2 * x} from={-1} to={6} color={C.curve} />
          <Dot a={a} x={0} y={0} color={C.derivative} label="(0, 0)" />
        </>
      )}
    </Ejes>
  );
}

const REGION: [number, number][] = [
  [0, 0],
  [3, 0],
  [3, 2],
  [0, 5],
];

function Region({ beat, at = 3, level = false }: { beat: number; at?: number; level?: boolean }) {
  const k = useTween(beat >= at ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={7} label="Región factible">
      {(a) => (
        <>
          <path d={poly(a, REGION)} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} opacity={level ? 1 : k} />
          {REGION.map(([x, y]) => (
            <Dot key={`${x}${y}`} a={a} x={x} y={y} color={C.point} label={`(${x}, ${y})`} />
          ))}
          {level &&
            [0, 6, 12, 15].map((lv, i) => (
              <g key={lv} opacity={k * 3 >= i ? 1 : 0.15}>
                <Curve a={a} f={(x) => (lv - 2 * x) / 3} from={-1} to={6} color={lv === 15 ? C.derivative : C.muted} dashed={lv !== 15} />
              </g>
            ))}
        </>
      )}
    </Ejes>
  );
}

function Factible({ beat }: { beat: number }) {
  return <Region beat={beat} />;
}

function Vertices({ beat }: { beat: number }) {
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={7} label="Valor de F en cada vértice">
      {(a) => (
        <>
          <path d={poly(a, REGION)} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
          {REGION.map(([x, y]) => (
            <Dot key={`${x}${y}`} a={a} x={x} y={y} color={x === 0 && y === 5 && beat >= 3 ? C.derivative : C.point} label={`F = ${2 * x + 3 * y}`} />
          ))}
        </>
      )}
    </Ejes>
  );
}

function Nivel({ beat }: { beat: number }) {
  return <Region beat={beat} at={2} level />;
}

function Fabrica({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1600);
  const pts: [number, number][] = [
    [0, 0],
    [5, 0],
    [3, 4],
    [0, 7],
  ];
  return (
    <Ejes x0={-1} x1={8} y0={-1} y1={11} step={2} label="Región de mesas y sillas">
      {(a) => (
        <>
          <path d={poly(a, pts)} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
          <Curve a={a} f={(x) => 10 - 2 * x} from={-0.5} to={5.5} color={C.curve} dashed />
          <Curve a={a} f={(x) => 7 - x} from={-1} to={8} color={C.secant} dashed />
          {pts.map(([x, y]) => (
            <Dot key={`${x}${y}`} a={a} x={x} y={y} color={C.point} />
          ))}
          <g opacity={k}>
            <Dot a={a} x={3} y={4} color={C.derivative} label="170 €" />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Dieta({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={9} y0={-1} y1={6} label="Región no acotada de la dieta">
      {(a) => (
        <>
          <path d={poly(a, [[0, 6], [0, 4], [3, 1], [6, 0], [9, 0], [9, 6]])} fill={`${C.tangent}33`} />
          <Curve a={a} f={(x) => 4 - x} from={-1} to={5} color={C.curve} dashed />
          <Curve a={a} f={(x) => (6 - x) / 3} from={-1} to={9} color={C.secant} dashed />
          <Dot a={a} x={0} y={4} color={k > 0.5 ? C.derivative : C.point} label="C = 8" />
          <Dot a={a} x={3} y={1} color={C.point} label="11" />
          <Dot a={a} x={6} y={0} color={C.point} label="18" />
          <Show at={3} beat={beat}>
            <Curve a={a} f={(x) => (8 - 3 * x) / 2} from={-1} to={3} color={C.derivative} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Semiplano,
  Factible,
  null,
  Vertices,
  Nivel,
  null,
  null,
  Fabrica,
  Dieta,
  null,
];

export default function ProgramacionEjercicios() {
  return (
    <ExerciseNotebook id="e2c-programacion" title="Programación lineal" level="2.º de Bachillerato CCSS" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as PROGRAMACION2C_EJERCICIOS };
