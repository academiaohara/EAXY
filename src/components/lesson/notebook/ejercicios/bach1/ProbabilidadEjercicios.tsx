"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º Bachillerato · 09 Probabilidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Probabilidad de la unión",
    level: "basico",
    lesson: 5,
    statement: String.raw`Sabemos que $P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \cap B) = 0{,}2$. Calcula $P(A \cup B)$ y la probabilidad de que no ocurra ninguno.`,
    steps: [
      { tex: String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B)`, say: "Escribimos la fórmula: al sumar, la intersección se cuenta dos veces y la restamos una." },
      { tex: String.raw`0{,}5 + 0{,}4 - 0{,}2 = 0{,}7`, say: "Sustituimos.", fig: { from: 0 } },
      { tex: String.raw`1 - 0{,}7 = 0{,}3`, say: "Restamos de 1: que no ocurra ninguno es el contrario de la unión." },
    ],
    answer: "P(A ∪ B) = 0,7; ninguno: 0,3",
    answerTex: String.raw`P(A \cup B) = 0{,}7 \qquad P(\overline{A} \cap \overline{B}) = 0{,}3`,
  },
  {
    title: "Probabilidad condicionada",
    level: "basico",
    lesson: 6,
    statement: <p>En una clase de 60 alumnos hay 30 chicas, y 18 de ellas hacen deporte. Elegida una chica al azar, ¿qué probabilidad hay de que haga deporte?</p>,
    steps: [
      { say: "Reducimos el total a las 30 chicas, porque ya sabemos que es chica." },
      { tex: String.raw`P(D \mid M) = \frac{18}{30} = 0{,}6`, say: "Dividimos los favorables dentro de esa condición.", fig: { from: 0 } },
    ],
    answer: "P = 0,6",
    answerTex: String.raw`P(D \mid M) = 0{,}6`,
  },
  {
    title: "¿Son independientes?",
    level: "medio",
    lesson: 6,
    statement: String.raw`Sabemos que $P(A) = 0{,}3$, $P(B) = 0{,}5$ y $P(A \cap B) = 0{,}15$. ¿Son $A$ y $B$ independientes?`,
    steps: [
      { tex: String.raw`P(A) \cdot P(B) = 0{,}3 \cdot 0{,}5 = 0{,}15`, say: "Multiplicamos las probabilidades para compararlas con la intersección." },
      { tex: String.raw`P(A \cap B) = P(A) \cdot P(B)`, say: "Comparamos: coinciden, así que saber que ocurre uno no cambia la probabilidad del otro." },
    ],
    answer: "Sí, son independientes",
  },
  {
    title: "Probabilidad total",
    level: "medio",
    lesson: 10,
    statement: (
      <p>La urna 1 tiene 3 bolas rojas y 2 azules; la urna 2, 1 roja y 4 azules. Se lanza una moneda para elegir urna y se saca una bola. ¿Probabilidad de roja?</p>
    ),
    steps: [
      { say: "Identificamos dos caminos para sacar roja: por la urna 1 o por la urna 2." },
      { tex: String.raw`P(R) = \frac{1}{2} \cdot \frac{3}{5} + \frac{1}{2} \cdot \frac{1}{5}`, say: "Multiplicamos a lo largo de cada rama y sumamos las ramas.", fig: { from: 0 } },
      { tex: String.raw`= \frac{3}{10} + \frac{1}{10} = \frac{2}{5}`, say: "Operamos." },
    ],
    answer: "P(roja) = 2/5",
    answerTex: String.raw`P(R) = \frac{2}{5}`,
  },
  {
    title: "Teorema de Bayes",
    level: "reto",
    lesson: 11,
    statement: <p>En la experiencia anterior ha salido roja. ¿Qué probabilidad hay de que venga de la urna 1?</p>,
    steps: [
      { tex: String.raw`P(U_1 \mid R) = \frac{P(U_1) \cdot P(R \mid U_1)}{P(R)}`, say: "Escribimos Bayes: la rama que nos interesa entre todas las que dan roja." },
      { tex: String.raw`\frac{\frac{3}{10}}{\frac{2}{5}} = \frac{3}{10} \cdot \frac{5}{2} = \frac{3}{4}`, say: "Operamos: tres de cada cuatro rojas salen de la urna 1.", fig: { from: 0 } },
    ],
    answer: "P(U1 | roja) = 3/4",
    answerTex: String.raw`P(U_1 \mid R) = \frac{3}{4}`,
  },
  {
    title: "Un test médico",
    level: "reto",
    lesson: 11,
    statement: (
      <p>Una enfermedad la tiene el 1 % de la población. Un test da positivo en el 90 % de los enfermos y en el 5 % de los sanos. Si alguien da positivo, ¿qué probabilidad hay de que esté enfermo?</p>
    ),
    steps: [
      { tex: String.raw`P(+) = 0{,}01 \cdot 0{,}9 + 0{,}99 \cdot 0{,}05 = 0{,}009 + 0{,}0495 = 0{,}0585`, say: "Calculamos la probabilidad total de dar positivo." },
      { tex: String.raw`P(E \mid +) = \frac{0{,}009}{0{,}0585} \approx 0{,}154`, say: "Aplicamos Bayes." },
      { say: "Interpretamos el resultado: solo un 15 %.", note: { q: "¿Por qué tan poco?", a: "La enfermedad es rara: hay tantos sanos que sus falsos positivos superan a los enfermos detectados." } },
    ],
    answer: "Alrededor del 15 %",
    answerTex: String.raw`P(E \mid +) \approx 0{,}154`,
  },
];

function Venn({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Diagrama de Venn de A y B">
      <rect x={30} y={20} width={420} height={200} rx={10} fill="#fffef7" stroke={C.ink} />
      <circle cx={190} cy={120} r={80} fill={`${C.curve}${k > 0 ? "44" : "18"}`} stroke={C.curve} strokeWidth={2} />
      <circle cx={290} cy={120} r={80} fill={`${C.secant}${k > 0 ? "44" : "18"}`} stroke={C.secant} strokeWidth={2} />
      <text x={150} y={124} textAnchor="middle" fontSize={16} fill={C.curve}>
        0,3
      </text>
      <text x={240} y={124} textAnchor="middle" fontSize={16} fill={C.ink}>
        0,2
      </text>
      <text x={330} y={124} textAnchor="middle" fontSize={16} fill={C.secant}>
        0,2
      </text>
      <text x={60} y={44} fontSize={16} fill={C.curve}>
        A
      </text>
      <text x={410} y={44} fontSize={16} fill={C.secant}>
        B
      </text>
      <text x={420} y={206} textAnchor="end" fontSize={15} fill={C.muted} opacity={k}>
        fuera: 0,3
      </text>
    </svg>
  );
}

function Tabla({ beat }: { beat: number }) {
  const k = beat >= 2;
  const cell = (x: number, y: number, t: string, hi = false) => (
    <g>
      <rect x={x} y={y} width={96} height={40} fill={hi && k ? `${C.derivative}33` : "#fffef7"} stroke={C.ink} />
      <text x={x + 48} y={y + 26} textAnchor="middle" fontSize={16} fill={hi && k ? C.derivative : C.ink}>
        {t}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="Tabla de chicas, chicos y deporte">
      {cell(144, 20, "deporte")}
      {cell(240, 20, "no")}
      {cell(336, 20, "total")}
      {cell(48, 60, "chicas", true)}
      {cell(144, 60, "18", true)}
      {cell(240, 60, "12", true)}
      {cell(336, 60, "30", true)}
      {cell(48, 100, "chicos")}
      {cell(144, 100, "?")}
      {cell(240, 100, "?")}
      {cell(336, 100, "30")}
      {cell(48, 140, "total")}
      {cell(336, 140, "60")}
    </svg>
  );
}

/** Árbol de las dos urnas; `focus` marca la rama de la urna 1. */
function Urnas({ beat, at, focus }: { beat: number; at: number; focus: boolean }) {
  const k = useTween(beat >= at ? 1 : 0, beat, 1400);
  const branch = (x1: number, y1: number, x2: number, y2: number, label: string, on: boolean, dim = false) => (
    <g opacity={dim ? 0.35 : 1}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? C.derivative : C.muted} strokeWidth={on ? 1.6 + 1.4 * k : 1.4} />
      <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} textAnchor="middle" fontSize={13} fill={C.muted}>
        {label}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Árbol de las dos urnas">
      <circle cx={40} cy={130} r={5} fill={C.ink} />
      {branch(40, 130, 180, 70, "1/2", true)}
      {branch(40, 130, 180, 190, "1/2", !focus, focus && k > 0.5)}
      <text x={192} y={75} fontSize={15} fill={C.ink}>
        urna 1
      </text>
      <text x={192} y={195} fontSize={15} fill={C.ink}>
        urna 2
      </text>
      {branch(250, 70, 380, 40, "3/5", true)}
      {branch(250, 70, 380, 100, "2/5", false, k > 0.5)}
      {branch(250, 190, 380, 160, "1/5", !focus, focus && k > 0.5)}
      {branch(250, 190, 380, 220, "4/5", false, k > 0.5)}
      {(
        [
          [40, "roja", C.derivative],
          [100, "azul", C.curve],
          [160, "roja", C.derivative],
          [220, "azul", C.curve],
        ] as const
      ).map(([y, t, c], i) => (
        <text key={i} x={390} y={y + 5} fontSize={14} fill={c}>
          {t}
        </text>
      ))}
    </svg>
  );
}

function Total({ beat }: { beat: number }) {
  return <Urnas beat={beat} at={2} focus={false} />;
}

function Bayes({ beat }: { beat: number }) {
  return <Urnas beat={beat} at={2} focus />;
}

const FIGURES: (ExerciseFigure | null)[] = [Venn, Tabla, null, Total, Bayes, null];

export default function ProbabilidadEjercicios() {
  return <ExerciseNotebook id="e1b-probabilidad" title="Probabilidad" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as PROBABILIDAD1B_EJERCICIOS };
