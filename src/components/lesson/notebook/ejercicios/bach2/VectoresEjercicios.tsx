"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Arrow3, Ejes3D, P } from "../espacio";

/** 2.º Bachillerato · 04 Vectores en el espacio: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Módulo y vector unitario",
    level: "basico",
    lesson: 6,
    statement: String.raw`Calcula el módulo de $\vec u = (2, -1, 2)$ y un vector unitario en su dirección.`,
    steps: [
      { tex: String.raw`|\vec u| = \sqrt{4 + 1 + 4} = 3`, say: "Calculamos el módulo con Pitágoras en tres dimensiones." },
      { tex: String.raw`\frac{\vec u}{|\vec u|} = \left(\frac{2}{3},\ -\frac{1}{3},\ \frac{2}{3}\right)`, say: "Dividimos entre el módulo para que mida 1.", fig: { from: 0 } },
    ],
    answer: "|u| = 3; unitario (2/3, −1/3, 2/3)",
    answerTex: String.raw`|\vec u| = 3 \qquad \left(\tfrac{2}{3},\ -\tfrac{1}{3},\ \tfrac{2}{3}\right)`,
  },
  {
    title: "Producto escalar y ángulo",
    level: "basico",
    lesson: 5,
    statement: String.raw`Calcula $\vec u \cdot \vec v$ con $\vec u = (1, 2, 3)$ y $\vec v = (2, 0, -1)$. ¿El ángulo es agudo u obtuso?`,
    steps: [
      { tex: String.raw`\vec u \cdot \vec v = 2 + 0 - 3 = -1`, say: "Multiplicamos componente a componente y sumamos." },
      { say: "Interpretamos el signo: el producto escalar es negativo, así que el ángulo es obtuso." },
    ],
    answer: "u · v = −1; el ángulo es obtuso",
    answerTex: String.raw`\vec u \cdot \vec v = -1 < 0`,
  },
  {
    title: "El valor que hace perpendicular",
    level: "basico",
    lesson: 6,
    statement: String.raw`Comprueba que $\vec u = (1,\ 2,\ -2)$ y $\vec v = (4,\ -1,\ 1)$ son perpendiculares y halla $m$ para que $\vec w = (m,\ 1,\ 3)$ también lo sea a $\vec u$.`,
    steps: [
      { tex: String.raw`\vec u \cdot \vec v = 4 - 2 - 2 = 0`, say: "Dos vectores son perpendiculares si su producto escalar es cero." },
      { tex: String.raw`\vec u \cdot \vec w = m + 2 - 6 = 0`, say: "Planteamos lo mismo con w." },
      { tex: String.raw`m = 4`, say: "Despejamos." },
    ],
    answer: "Sí lo son; m = 4",
    answerTex: String.raw`m = 4`,
  },
  {
    title: "Dependencia lineal",
    level: "medio",
    lesson: 3,
    statement: String.raw`¿Son linealmente independientes estos vectores? $$(1, 2, 3) \qquad (0, 1, 1) \qquad (2, 5, 7)$$`,
    steps: [
      { tex: String.raw`\begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 1 \\ 2 & 5 & 7 \end{vmatrix}`, say: "Planteamos el determinante: son independientes si no es cero." },
      { tex: String.raw`1\,(7 - 5) - 2\,(0 - 2) + 3\,(0 - 2) = 2 + 4 - 6 = 0`, say: "Desarrollamos por la primera fila." },
      { tex: String.raw`(2,\ 5,\ 7) = 2\,(1,\ 2,\ 3) + (0,\ 1,\ 1)`, say: "Concluimos que son dependientes: el tercero es combinación de los otros dos." },
    ],
    answer: "No: son linealmente dependientes",
  },
  {
    title: "Producto vectorial y área",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula $\vec u \times \vec v$ con $\vec u = (1, 2, 0)$ y $\vec v = (0, 1, 3)$, y el área del paralelogramo que forman.`,
    steps: [
      { tex: String.raw`\vec u \times \vec v = \begin{vmatrix} \vec i & \vec j & \vec k \\ 1 & 2 & 0 \\ 0 & 1 & 3 \end{vmatrix}`, say: "Calculamos el producto vectorial como un determinante simbólico." },
      { tex: String.raw`= (6,\ -3,\ 1)`, say: "Obtenemos un vector perpendicular a u y a v.", fig: { from: 0 } },
      { tex: String.raw`A = |\vec u \times \vec v| = \sqrt{36 + 9 + 1} = \sqrt{46} \approx 6{,}78`, say: "Calculamos su módulo, que es el área del paralelogramo." },
    ],
    answer: "u × v = (6, −3, 1); área √46, unos 6,78",
    answerTex: String.raw`\vec u \times \vec v = (6,\ -3,\ 1) \qquad A = \sqrt{46} \approx 6{,}78`,
  },
  {
    title: "Área de un triángulo en el espacio",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula el área del triángulo de vértices $A(1,\ 0,\ 0)$, $B(0,\ 2,\ 0)$ y $C(0,\ 0,\ 3)$.`,
    steps: [
      { tex: String.raw`\overrightarrow{AB} = (-1,\ 2,\ 0) \qquad \overrightarrow{AC} = (-1,\ 0,\ 3)`, say: "Tomamos dos lados desde A." },
      { tex: String.raw`\overrightarrow{AB} \times \overrightarrow{AC} = (6,\ 3,\ 2)`, say: "Calculamos el producto vectorial." },
      { tex: String.raw`|(6,\ 3,\ 2)| = \sqrt{36 + 9 + 4} = 7`, say: "Su módulo es el área del paralelogramo." },
      { tex: String.raw`S = \frac{7}{2} = 3{,}5`, say: "El triángulo es la mitad." },
    ],
    answer: "3,5 unidades cuadradas",
  },
  {
    title: "Producto mixto y volumen",
    level: "reto",
    lesson: 10,
    statement: String.raw`Calcula el volumen del paralelepípedo y del tetraedro definidos por $$\vec u = (1, 0, 0) \qquad \vec v = (0, 2, 0) \qquad \vec w = (1, 1, 3)$$`,
    steps: [
      { tex: String.raw`[\vec u, \vec v, \vec w] = \begin{vmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 1 & 1 & 3 \end{vmatrix} = 6`, say: "Calculamos el producto mixto como un determinante." },
      { tex: String.raw`V_{\text{paralelepípedo}} = |6| = 6`, say: "Tomamos su valor absoluto: el volumen del paralelepípedo.", fig: { from: 0 } },
      { tex: String.raw`V_{\text{tetraedro}} = \frac{6}{6} = 1`, say: "Dividimos entre 6 para el tetraedro." },
    ],
    answer: "Paralelepípedo 6 u³; tetraedro 1 u³",
  },
  {
    title: "Vectores perpendiculares",
    level: "reto",
    lesson: 6,
    statement: "Halla $k$ para que $(1, k, 2)$ sea perpendicular a $(3, -1, 1)$.",
    steps: [
      { say: "Igualamos el producto escalar a cero, la condición de perpendicularidad." },
      { tex: String.raw`3 - k + 2 = 0`, say: "Calculamos el producto escalar." },
      { tex: String.raw`k = 5`, say: "Despejamos k." },
    ],
    answer: "k = 5",
    answerTex: String.raw`k = 5`,
  },
  {
    title: "El volumen del tetraedro",
    level: "reto",
    lesson: 10,
    statement: String.raw`Calcula el volumen del tetraedro de vértices $A(1,\ 0,\ 0)$, $B(0,\ 2,\ 0)$, $C(0,\ 0,\ 3)$ y $D(1,\ 1,\ 1)$.`,
    steps: [
      { tex: String.raw`\overrightarrow{AB} = (-1,\ 2,\ 0) \quad \overrightarrow{AC} = (-1,\ 0,\ 3) \quad \overrightarrow{AD} = (0,\ 1,\ 1)`, say: "Tomamos las tres aristas que salen de A." },
      { tex: String.raw`[\overrightarrow{AB},\ \overrightarrow{AC},\ \overrightarrow{AD}] = (6,\ 3,\ 2) \cdot (0,\ 1,\ 1) = 5`, say: "El producto mixto es el producto vectorial de los dos primeros por el tercero." },
      { tex: String.raw`V = \frac{|5|}{6} = \frac{5}{6}`, say: "El tetraedro es la sexta parte del paralelepípedo." },
    ],
    answer: "5/6 unidades cúbicas",
    answerTex: String.raw`V = \frac{5}{6}`,
  },
];

function Unitario({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Vector u y su unitario">
      <Ejes3D />
      <Arrow3 v={[2, -1, 2]} color={C.curve} label="u" />
      <Arrow3 v={[(2 / 3) * 1, -1 / 3, 2 / 3]} color={C.derivative} k={k} />
      <Show at={2} beat={beat}>
        <text x={P(0.67, -0.33, 0.67)[0] - 46} y={P(0.67, -0.33, 0.67)[1]} fontSize={14} fill={C.derivative}>
          mide 1
        </text>
      </Show>
    </svg>
  );
}

function Vectorial({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const s = 0.45;
  const w: [number, number, number] = [6 * s, -3 * s, 1 * s];
  const pts = [P(0, 0, 0), P(1, 2, 0), P(1, 3, 3), P(0, 1, 3)];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Producto vectorial perpendicular al paralelogramo">
      <Ejes3D />
      <path d={`M${pts.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.4} />
      <Arrow3 v={[1, 2, 0]} color={C.curve} label="u" />
      <Arrow3 v={[0, 1, 3]} color={C.tangent} label="v" />
      <Arrow3 v={w} color={C.derivative} k={k} label="u × v" />
    </svg>
  );
}

function Caja({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const u = [1, 0, 0],
    v = [0, 2, 0],
    w = [1, 1, 3];
  const add = (...vs: number[][]) => [0, 1, 2].map((i) => vs.reduce((t, q) => t + q[i]!, 0)) as [number, number, number];
  const V = {
    o: [0, 0, 0] as [number, number, number],
    u: add(u),
    v: add(v),
    w: add(w),
    uv: add(u, v),
    uw: add(u, w),
    vw: add(v, w),
    uvw: add(u, v, w),
  };
  const edges: [keyof typeof V, keyof typeof V][] = [
    ["o", "u"],
    ["o", "v"],
    ["o", "w"],
    ["u", "uv"],
    ["u", "uw"],
    ["v", "uv"],
    ["v", "vw"],
    ["w", "uw"],
    ["w", "vw"],
    ["uv", "uvw"],
    ["uw", "uvw"],
    ["vw", "uvw"],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Paralelepípedo de los vectores u, v y w">
      <Ejes3D />
      <g opacity={k}>
        {edges.map(([p, q], i) => {
          const a = P(...V[p]),
            b = P(...V[q]);
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={C.secant} strokeWidth={1.6} />;
        })}
      </g>
      <Arrow3 v={[1, 0, 0]} color={C.curve} label="u" />
      <Arrow3 v={[0, 2, 0]} color={C.tangent} label="v" />
      <Arrow3 v={[1, 1, 3]} color={C.point} label="w" />
      <Show at={2} beat={beat}>
        <text x={400} y={60} textAnchor="end" fontSize={17} fill={C.secant}>
          V = 6
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Unitario,
  null,
  null,
  null,
  Vectorial,
  null,
  Caja,
  null,
  null,
];

export default function VectoresEjercicios() {
  return (
    <ExerciseNotebook id="e2b-vectores" title="Vectores en el espacio" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as VECTORES2B_EJERCICIOS };
