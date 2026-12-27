"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º Bachillerato CCSS · 09 Combinatoria: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Permutaciones",
    level: "basico",
    lesson: 2,
    statement: <p>¿Cuántas palabras distintas, con sentido o sin él, se forman con las letras de LIBRO?</p>,
    steps: [
      { say: "Identificamos el tipo: se usan las 5 letras, todas distintas, y solo cambia el orden, así que son permutaciones." },
      { tex: String.raw`P_5 = 5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120`, say: "Contamos las opciones: 5 para la primera, 4 para la segunda…" },
    ],
    answer: "120 palabras",
  },
  {
    title: "Variaciones con repetición",
    level: "basico",
    lesson: 3,
    statement: <p>¿Cuántas quinielas distintas de 14 partidos se pueden rellenar con 1, X o 2?</p>,
    steps: [
      { say: "Identificamos el tipo: importa el orden y los signos se repiten, así que son variaciones con repetición." },
      { tex: String.raw`VR_{3,14} = 3^{14} = 4\,782\,969`, say: "Multiplicamos las 3 opciones de cada uno de los 14 partidos." },
    ],
    answer: "4 782 969 quinielas",
  },
  {
    title: "Juntos en la foto",
    level: "basico",
    lesson: 2,
    statement: "Seis amigos se ponen en fila para una foto. ¿De cuántas formas pueden colocarse? ¿En cuántas están juntos Ana y Luis?",
    steps: [
      { tex: String.raw`P_6 = 6! = 720`, say: "Ordenamos a los seis: permutaciones." },
      { tex: String.raw`P_5 \cdot 2 = 120 \cdot 2 = 240`, say: "Pegamos a Ana y Luis como un bloque: ordenamos 5 elementos y luego los dos del bloque." },
    ],
    answer: "720 formas; en 240 están juntos",
  },
  {
    title: "Variaciones ordinarias",
    level: "medio",
    lesson: 4,
    statement: <p>En un club de 10 personas se eligen presidente, secretario y tesorero. ¿De cuántas formas?</p>,
    steps: [
      { say: "Identificamos el tipo: importa el orden, porque los cargos son distintos, y nadie repite cargo." },
      { tex: String.raw`V_{10,3} = 10 \cdot 9 \cdot 8 = 720`, say: "Contamos: 10 candidatos a presidente, quedan 9 y luego 8.", fig: { from: 0 } },
    ],
    answer: "720 formas",
  },
  {
    title: "Combinaciones",
    level: "medio",
    lesson: 6,
    statement: <p>En la lotería primitiva se eligen 6 números de 49. ¿Cuántas combinaciones hay?</p>,
    steps: [
      { say: "Identificamos el tipo: no importa el orden en que salgan, así que son combinaciones." },
      { tex: String.raw`\binom{49}{6} = \frac{49 \cdot 48 \cdot 47 \cdot 46 \cdot 45 \cdot 44}{6!}`, say: "Dividimos las variaciones entre los órdenes de 6 números." },
      { tex: String.raw`= 13\,983\,816`, say: "Operamos: casi catorce millones." },
    ],
    answer: "13 983 816 combinaciones",
  },
  {
    title: "Presidente y dos vocales",
    level: "medio",
    lesson: 6,
    statement: "De un grupo de 8 personas queremos elegir un presidente y dos vocales. ¿De cuántas formas?",
    steps: [
      { tex: String.raw`8`, say: "Elegimos primero al presidente." },
      { tex: String.raw`C_{7,2} = \frac{7 \cdot 6}{2} = 21`, say: "Entre los 7 restantes elegimos 2 vocales: el orden entre ellos no importa." },
      { tex: String.raw`8 \cdot 21 = 168`, say: "Multiplicamos: cada presidente con cada pareja de vocales." },
    ],
    answer: "168 formas",
  },
  {
    title: "Contraseñas de letras y cifras",
    level: "medio",
    lesson: 10,
    statement: "Una contraseña tiene 4 letras distintas (de 26) seguidas de 2 cifras, que sí pueden repetirse. ¿Cuántas contraseñas hay?",
    steps: [
      { tex: String.raw`V_{26,4} = 26 \cdot 25 \cdot 24 \cdot 23 = 358\,800`, say: "Letras: importa el orden y no se repiten." },
      { tex: String.raw`VR_{10,2} = 10^2 = 100`, say: "Cifras: importa el orden y se pueden repetir." },
      { tex: String.raw`358\,800 \cdot 100 = 35\,880\,000`, say: "Multiplicamos las dos partes." },
    ],
    answer: "35 880 000 contraseñas",
  },
  {
    title: "Triángulo de Pascal y binomio",
    level: "reto",
    lesson: 8,
    statement: "Desarrolla: $$(a - b)^5$$",
    steps: [
      { tex: String.raw`1 \quad 5 \quad 10 \quad 10 \quad 5 \quad 1`, say: "Tomamos la fila 5 del triángulo de Pascal.", fig: { from: 0 } },
      { say: "Alternamos los signos, porque el segundo término es −b." },
      { tex: String.raw`a^5 - 5a^4 b + 10a^3 b^2 - 10a^2 b^3 + 5ab^4 - b^5`, say: "Escribimos los términos: las potencias de a bajan y las de b suben." },
    ],
    answer: "a⁵ − 5a⁴b + 10a³b² − 10a²b³ + 5ab⁴ − b⁵",
    answerTex: String.raw`(a - b)^5 = a^5 - 5a^4 b + 10a^3 b^2 - 10a^2 b^3 + 5ab^4 - b^5`,
  },
  {
    title: "Probabilidad de acertar la primitiva",
    level: "reto",
    lesson: 9,
    statement: <p>¿Qué probabilidad hay de acertar los 6 números con una sola apuesta?</p>,
    steps: [
      { say: "Contamos un único caso favorable entre todas las combinaciones posibles." },
      { tex: String.raw`P = \frac{1}{13\,983\,816} \approx 7{,}15 \cdot 10^{-8}`, say: "Aplicamos Laplace." },
      { say: "Interpretamos el resultado: unas 7 posibilidades entre cien millones." },
    ],
    answer: "Unas 7,15 · 10⁻⁸",
    answerTex: String.raw`P \approx 7{,}15 \cdot 10^{-8}`,
  },
  {
    title: "Cuatro ases en la mano",
    level: "reto",
    lesson: 9,
    statement: "Repartimos 5 cartas de una baraja española de 40. ¿Qué probabilidad hay de tener los cuatro ases?",
    steps: [
      { tex: String.raw`C_{40,5} = \frac{40 \cdot 39 \cdot 38 \cdot 37 \cdot 36}{5!} = 658\,008`, say: "Contamos las manos posibles: el orden de las cartas no importa." },
      { tex: String.raw`C_{4,4} \cdot C_{36,1} = 1 \cdot 36 = 36`, say: "Manos favorables: los cuatro ases y una carta cualquiera de las otras 36." },
      { tex: String.raw`P = \frac{36}{658\,008} = \frac{1}{18\,278}`, say: "Casos favorables entre posibles." },
    ],
    answer: "1/18 278, casi imposible",
    answerTex: String.raw`\frac{1}{18\,278}`,
  },
];

function Cargos({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 3 : 0, beat, 1600));
  const slots: [string, string][] = [
    ["presidente", "10"],
    ["secretario", "9"],
    ["tesorero", "8"],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="Tres cargos con 10, 9 y 8 opciones">
      {slots.map(([t, v], i) => (
        <g key={t}>
          <rect x={40 + i * 145} y={60} width={110} height={70} rx={10} fill={i < n ? `${C.curve}22` : "#fffef7"} stroke={i < n ? C.curve : C.muted} strokeWidth={1.8} strokeDasharray={i < n ? undefined : "5 4"} />
          <text x={95 + i * 145} y={104} textAnchor="middle" fontSize={26} fill={C.curve} opacity={i < n ? 1 : 0}>
            {v}
          </text>
          <text x={95 + i * 145} y={154} textAnchor="middle" fontSize={14} fill={C.muted}>
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

function Pascal({ beat }: { beat: number }) {
  const rows = Math.round(useTween(beat >= 1 ? 6 : 1, beat, 1800));
  const binom = (n: number, r: number): number => (r === 0 || r === n ? 1 : binom(n - 1, r - 1) + binom(n - 1, r));
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Triángulo de Pascal">
      {Array.from({ length: rows }, (_, n) =>
        Array.from({ length: n + 1 }, (_, r) => (
          <text key={`${n}${r}`} x={240 + (r - n / 2) * 52} y={34 + n * 42} textAnchor="middle" fontSize={19} fill={n === 5 ? C.derivative : C.ink}>
            {binom(n, r)}
          </text>
        )),
      )}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  Cargos,
  null,
  null,
  null,
  Pascal,
  null,
  null,
];

export default function CombinatoriaEjercicios() {
  return <ExerciseNotebook id="e1c-combinatoria" title="Combinatoria" level="1.º de Bachillerato CCSS" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as COMBINATORIA1C_EJERCICIOS };
