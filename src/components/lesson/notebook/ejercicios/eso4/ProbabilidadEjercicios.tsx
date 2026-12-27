"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import {
  ExerciseNotebook,
  type ExerciseFigure,
  type ExerciseSpec,
} from "../ExerciseSheet";

/** 4.º ESO · 14 Cálculo de probabilidades: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Regla de Laplace",
    level: "basico",
    lesson: 2,
    statement: (
      <p>
        Se lanza un dado. ¿Cuál es la probabilidad de sacar un múltiplo de 3?
      </p>
    ),
    steps: [
      {
        tex: String.raw`E = \{1, 2, 3, 4, 5, 6\}`,
        say: "Escribimos los seis resultados, todos igual de probables.",
      },
      {
        tex: String.raw`A = \{3, 6\}`,
        say: "Escribimos los casos favorables: los múltiplos de 3.",
        fig: { from: 0 },
      },
      {
        tex: String.raw`P(A) = \frac{2}{6} = \frac{1}{3}`,
        say: "Dividimos favorables entre posibles.",
      },
    ],
    answer: "P = 1/3",
    answerTex: String.raw`P(A) = \frac{1}{3}`,
  },
  {
    title: "Suceso contrario",
    level: "basico",
    lesson: 2,
    statement: (
      <p>
        Una urna tiene 5 bolas rojas, 3 azules y 2 verdes. ¿Qué probabilidad hay
        de no sacar roja?
      </p>
    ),
    datos: true,
    steps: [
      {
        tex: String.raw`P(\text{roja}) = \frac{5}{10} = \frac{1}{2}`,
        say: "Calculamos la probabilidad de roja: 5 de 10 bolas.",
      },
      {
        tex: String.raw`P(\text{no roja}) = 1 - \frac{1}{2} = \frac{1}{2}`,
        say: "Restamos de 1 para obtener la del contrario.",
        fig: { from: 0 },
      },
    ],
    answer: "P(no roja) = 1/2",
    answerTex: String.raw`P(\text{no roja}) = \frac{1}{2}`,
  },
  {
    title: "Tres preguntas con dos dados",
    level: "basico",
    lesson: 3,
    statement: "Tiramos dos dados. ¿Qué probabilidad hay de sacar la misma puntuación en los dos? ¿Y de que salga algún 6? ¿Y de que uno saque más que el otro?",
    steps: [
      { tex: String.raw`6 \cdot 6 = 36 \text{ casos}`, say: "Contamos los resultados posibles: cada cara de un dado con cada cara del otro." },
      { tex: String.raw`P(\text{iguales}) = \frac{6}{36} = \frac{1}{6}`, say: "Los dobles son 1-1, 2-2… hasta 6-6." },
      { tex: String.raw`P(\text{algún } 6) = \frac{11}{36}`, say: "Un 6 en el primero da 6 casos y en el segundo otros 6, pero el 6-6 lo contamos una vez." },
      { tex: String.raw`P(\text{distintos}) = 1 - \frac{1}{6} = \frac{5}{6}`, say: "Si no son iguales, uno saca más: es el contrario de sacar dobles." },
    ],
    answer: "1/6; 11/36; 5/6",
    answerTex: String.raw`\frac{1}{6} \qquad \frac{11}{36} \qquad \frac{5}{6}`,
  },
  {
    title: "Unión de sucesos",
    level: "medio",
    lesson: 2,
    statement: (
      <p>
        Se saca una carta de una baraja española de 40. ¿Qué probabilidad hay de
        que sea de oros o una figura (sota, caballo o rey)?
      </p>
    ),
    steps: [
      {
        tex: String.raw`P(\text{oros}) = \frac{10}{40} \qquad P(\text{figura}) = \frac{12}{40}`,
        say: "Calculamos las dos probabilidades: hay 10 oros y 12 figuras, 3 por palo.",
      },
      {
        tex: String.raw`P(\text{oros y figura}) = \frac{3}{40}`,
        say: "Calculamos las figuras de oros, que están contadas dos veces.",
        fig: { from: 0 },
      },
      {
        tex: String.raw`\frac{10}{40} + \frac{12}{40} - \frac{3}{40} = \frac{19}{40}`,
        say: "Sumamos y restamos una vez la parte común.",
      },
    ],
    answer: "P = 19/40",
    answerTex: String.raw`P(\text{oros} \cup \text{figura}) = \frac{19}{40}`,
  },
  {
    title: "Experiencias independientes",
    level: "medio",
    lesson: 5,
    statement: (
      <p>
        Se lanzan una moneda y un dado. ¿Cuál es la probabilidad de sacar cara y
        un 6?
      </p>
    ),
    steps: [
      {
        say: "Comprobamos que son independientes: la moneda no influye en el dado.",
      },
      {
        tex: String.raw`P = \frac{1}{2} \cdot \frac{1}{6} = \frac{1}{12}`,
        say: "Multiplicamos las probabilidades a lo largo de la rama del árbol.",
        fig: { from: 0 },
      },
    ],
    answer: "P = 1/12",
    answerTex: String.raw`P(\text{cara y } 6) = \frac{1}{12}`,
  },
  {
    title: "Matías contra Elena",
    level: "medio",
    lesson: 5,
    statement: "Matías y Elena lanzan una moneda tres veces. Si salen tres caras o tres cruces, gana Elena; en otro caso, gana Matías. ¿Qué probabilidad tiene cada uno?",
    steps: [
      { tex: String.raw`2^3 = 8 \text{ casos}`, say: "Cada lanzamiento tiene dos resultados: 2 · 2 · 2." },
      { tex: String.raw`P(\text{Elena}) = \frac{2}{8} = \frac{1}{4}`, say: "Solo CCC y XXX dan la victoria a Elena." },
      { tex: String.raw`P(\text{Matías}) = 1 - \frac{1}{4} = \frac{3}{4}`, say: "El resto de casos son para Matías." },
    ],
    answer: "Elena 1/4 y Matías 3/4",
  },
  {
    title: "Dos alumnos al azar",
    level: "medio",
    lesson: 6,
    statement: "En una clase hay 12 chicos y 18 chicas. Elegimos dos alumnos al azar. ¿Qué probabilidad hay de que sean dos chicos? ¿Y dos chicas? ¿Y un chico y una chica?",
    steps: [
      { tex: String.raw`P(HH) = \frac{12}{30} \cdot \frac{11}{29} = \frac{22}{145}`, say: "Para el segundo queda un chico menos y un alumno menos." },
      { tex: String.raw`P(MM) = \frac{18}{30} \cdot \frac{17}{29} = \frac{51}{145}`, say: "Lo mismo con las chicas." },
      { tex: String.raw`P(\text{mixto}) = 1 - \frac{22}{145} - \frac{51}{145} = \frac{72}{145}`, say: "Lo que falta para 1." },
    ],
    answer: "22/145; 51/145; 72/145",
    answerTex: String.raw`\frac{22}{145} \qquad \frac{51}{145} \qquad \frac{72}{145}`,
  },
  {
    title: "Sin devolver la bola",
    level: "reto",
    lesson: 6,
    statement: (
      <p>
        Una urna tiene 4 bolas blancas y 6 negras. Se sacan dos sin devolver la
        primera. ¿Qué probabilidad hay de que las dos sean blancas?
      </p>
    ),
    steps: [
      { tex: String.raw`P(B_1) = \frac{4}{10}`, say: "Calculamos la primera extracción." },
      {
        tex: String.raw`P(B_2 \mid B_1) = \frac{3}{9}`,
        say: "Calculamos la segunda: si la primera fue blanca, quedan 3 blancas de 9 bolas.",
      },
      {
        tex: String.raw`\frac{4}{10} \cdot \frac{3}{9} = \frac{12}{90} = \frac{2}{15}`,
        say: "Multiplicamos a lo largo de la rama.",
        fig: { from: 0 },
      },
    ],
    answer: "P = 2/15",
    answerTex: String.raw`P(B_1 \cap B_2) = \frac{2}{15}`,
  },
  {
    title: "Al menos una cara",
    level: "reto",
    lesson: 5,
    statement: (
      <p>
        Se lanzan tres monedas. ¿Cuál es la probabilidad de obtener al menos una
        cara?
      </p>
    ),
    steps: [
      {
        say: "Pasamos al suceso contrario: ninguna cara.",
        note: { q: "¿Por qué el contrario?", a: "«Al menos una cara» incluye muchos casos, y su contrario solo uno: tres cruces." },
      },
      {
        tex: String.raw`P(\text{tres cruces}) = \left(\frac{1}{2}\right)^3 = \frac{1}{8}`,
        say: "Calculamos tres cruces: las monedas son independientes.",
      },
      {
        tex: String.raw`1 - \frac{1}{8} = \frac{7}{8}`,
        say: "Restamos de 1 la probabilidad del contrario.",
      },
    ],
    answer: "P = 7/8",
    answerTex: String.raw`P(\text{al menos una cara}) = \frac{7}{8}`,
  },
  {
    title: "Formar el número 121",
    level: "reto",
    lesson: 6,
    statement: "En una bolsa hay 4 bolas: dos con un 1 y dos con un 2. Sacamos tres bolas seguidas y escribimos los números en orden. ¿Qué probabilidad hay de formar el 121 si devolvemos cada bola? ¿Y si no la devolvemos?",
    steps: [
      { tex: String.raw`\frac{2}{4} \cdot \frac{2}{4} \cdot \frac{2}{4} = \frac{1}{8}`, say: "Con devolución, la bolsa es siempre igual: cada extracción es independiente." },
      { tex: String.raw`\frac{2}{4} \cdot \frac{2}{3} \cdot \frac{1}{2} = \frac{1}{6}`, say: "Sin devolución, cada vez hay una bola menos: tras un 1 y un 2 quedan un 1 y un 2." },
    ],
    answer: "1/8 con devolución y 1/6 sin devolución",
    answerTex: String.raw`\frac{1}{8} \qquad \frac{1}{6}`,
  },
  {
    title: "El dado elige la bolsa",
    level: "reto",
    lesson: 7,
    statement: "La bolsa A tiene 6 bolas blancas y 4 negras; la B, 2 blancas, 3 negras y 5 rojas. Tiramos un dado: con 1 o 2 sacamos de A; si no, de B. ¿Qué probabilidad hay de sacar bola roja?",
    steps: [
      { tex: String.raw`P(A) = \frac{2}{6} = \frac{1}{3} \qquad P(B) = \frac{4}{6} = \frac{2}{3}`, say: "Calculamos la probabilidad de cada bolsa con el dado." },
      { tex: String.raw`P(\text{roja}) = P(B) \cdot P(\text{roja} \mid B)`, say: "Solo hay rojas en B: seguimos esa rama del árbol." },
      { tex: String.raw`\frac{2}{3} \cdot \frac{5}{10} = \frac{1}{3}`, say: "Multiplicamos a lo largo de la rama." },
    ],
    answer: "1/3",
    answerTex: String.raw`\frac{1}{3}`,
  },
];

function Dado({ beat }: { beat: number }) {
  const pips: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [
      [-1, -1],
      [1, 1],
    ],
    3: [
      [-1, -1],
      [0, 0],
      [1, 1],
    ],
    4: [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ],
    5: [
      [-1, -1],
      [1, -1],
      [0, 0],
      [-1, 1],
      [1, 1],
    ],
    6: [
      [-1, -1],
      [1, -1],
      [-1, 0],
      [1, 0],
      [-1, 1],
      [1, 1],
    ],
  };
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 160"
      role="img"
      aria-label="Las seis caras del dado"
    >
      {[1, 2, 3, 4, 5, 6].map((n, i) => {
        const cx = 50 + i * 76,
          cy = 80;
        const fav = n % 3 === 0 && beat >= 2;
        return (
          <g key={n}>
            <rect
              x={cx - 28}
              y={cy - 28}
              width={56}
              height={56}
              rx={9}
              fill={fav ? `${C.derivative}33` : "#fffef7"}
              stroke={fav ? C.derivative : C.ink}
              strokeWidth={fav ? 2.6 : 1.6}
            />
            {pips[n]!.map(([dx, dy], j) => (
              <circle
                key={j}
                cx={cx + dx * 14}
                cy={cy + dy * 14}
                r={4.5}
                fill={C.ink}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function Urna({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1200);
  const balls: string[] = [
    ...Array(5).fill(C.derivative),
    ...Array(3).fill(C.curve),
    ...Array(2).fill(C.tangent),
  ];
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 200"
      role="img"
      aria-label="Urna con bolas de colores"
    >
      <path
        d="M110,40 v120 q0,20 20,20 h220 q20,0 20,-20 v-120"
        fill="none"
        stroke={C.ink}
        strokeWidth={2.4}
      />
      {balls.map((c, i) => (
        <circle
          key={i}
          cx={150 + (i % 5) * 46}
          cy={i < 5 ? 150 : 104}
          r={18}
          fill={`${c}aa`}
          stroke={c}
          strokeWidth={1.6}
          opacity={i < 5 ? 1 - 0.75 * k : 1}
        />
      ))}
    </svg>
  );
}

function Baraja({ beat }: { beat: number }) {
  const palos = ["oros", "copas", "espadas", "bastos"];
  const w = 34,
    h = 40,
    x0 = 100,
    y0 = 30;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 220"
      role="img"
      aria-label="Baraja de 40 cartas"
    >
      {palos.map((p, r) => (
        <g key={p}>
          <text
            x={x0 - 10}
            y={y0 + r * (h + 6) + 26}
            textAnchor="end"
            fontSize={14}
            fill={C.ink}
          >
            {p}
          </text>
          {Array.from({ length: 10 }, (_, c) => {
            const oro = r === 0;
            const fig = c >= 7;
            const color =
              oro && fig && beat >= 2
                ? C.derivative
                : oro
                  ? C.secant
                  : fig
                    ? C.curve
                    : C.muted;
            const on = oro || fig;
            return (
              <rect
                key={c}
                x={x0 + c * (w + 4)}
                y={y0 + r * (h + 6)}
                width={w}
                height={h}
                rx={4}
                fill={on ? `${color}44` : "#fffef7"}
                stroke={on ? color : `${C.muted}88`}
                strokeWidth={oro && fig && beat >= 2 ? 2.6 : 1.2}
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

/** Árbol de dos niveles con la rama marcada. */
function Arbol({
  beat,
  first,
  second,
  pick,
  at,
}: {
  beat: number;
  first: [string, string][];
  second: [string, string][];
  pick: [number, number];
  at: number;
}) {
  const k = useTween(beat >= at ? 1 : 0, beat, 1400);
  const x0 = 40,
    y0 = 140;
  const ys1 = first.map(
    (_, i) => 60 + i * (160 / Math.max(1, first.length - 1)),
  );
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 280"
      role="img"
      aria-label="Diagrama de árbol"
    >
      <circle cx={x0} cy={y0} r={5} fill={C.ink} />
      {first.map(([t, p], i) => {
        const sel = i === pick[0];
        const y1 = ys1[i]!;
        return (
          <g key={t}>
            <line
              x1={x0}
              y1={y0}
              x2={200}
              y2={y1}
              stroke={sel ? C.derivative : C.muted}
              strokeWidth={sel ? 2.6 * (0.5 + k / 2) : 1.4}
            />
            <text
              x={120}
              y={(y0 + y1) / 2 - 8}
              textAnchor="middle"
              fontSize={13}
              fill={C.muted}
            >
              {p}
            </text>
            <text x={212} y={y1 + 5} fontSize={15} fill={C.ink}>
              {t}
            </text>
            {sel &&
              second.map(([t2, p2], j) => {
                const y2 = y1 - 50 + j * (100 / Math.max(1, second.length - 1));
                const sel2 = j === pick[1];
                return (
                  <g key={t2}>
                    <line
                      x1={268}
                      y1={y1}
                      x2={380}
                      y2={y2}
                      stroke={sel2 ? C.derivative : C.muted}
                      strokeWidth={sel2 ? 2.6 * (0.5 + k / 2) : 1.2}
                    />
                    <text
                      x={324}
                      y={(y1 + y2) / 2 - 6}
                      textAnchor="middle"
                      fontSize={12}
                      fill={C.muted}
                    >
                      {p2}
                    </text>
                    <text
                      x={390}
                      y={y2 + 5}
                      fontSize={14}
                      fill={sel2 ? C.derivative : C.ink}
                    >
                      {t2}
                    </text>
                  </g>
                );
              })}
          </g>
        );
      })}
    </svg>
  );
}

function MonedaDado({ beat }: { beat: number }) {
  return (
    <Arbol
      beat={beat}
      at={2}
      first={[
        ["cara", "1/2"],
        ["cruz", "1/2"],
      ]}
      second={[
        ["1", "1/6"],
        ["2 a 5", "4/6"],
        ["6", "1/6"],
      ]}
      pick={[0, 2]}
    />
  );
}

function Bolas({ beat }: { beat: number }) {
  return (
    <Arbol
      beat={beat}
      at={3}
      first={[
        ["blanca", "4/10"],
        ["negra", "6/10"],
      ]}
      second={[
        ["blanca", "3/9"],
        ["negra", "6/9"],
      ]}
      pick={[0, 0]}
    />
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Dado,
  Urna,
  null,
  Baraja,
  MonedaDado,
  null,
  null,
  Bolas,
  null,
  null,
  null,
];

export default function ProbabilidadEjercicios() {
  return (
    <ExerciseNotebook
      id="e4e-probabilidad"
      title="Cálculo de probabilidades"
      level="4.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as PROBABILIDAD4_EJERCICIOS };
