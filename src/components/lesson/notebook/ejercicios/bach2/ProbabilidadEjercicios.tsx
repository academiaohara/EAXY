"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º Bachillerato · 11 Probabilidad y combinatoria: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Propiedades de la probabilidad",
    level: "basico",
    lesson: 4,
    statement: String.raw`Sabemos que $P(A) = 0{,}6$, $P(B) = 0{,}5$ y $P(A \cup B) = 0{,}8$. Calcula $P(A \cap B)$ y la probabilidad de que no ocurra ninguno.`,
    steps: [
      { tex: String.raw`P(A \cap B) = P(A) + P(B) - P(A \cup B)`, say: "Despejamos la intersección de la fórmula de la unión." },
      { tex: String.raw`0{,}6 + 0{,}5 - 0{,}8 = 0{,}3`, say: "Sustituimos.", fig: { from: 0 } },
      { tex: String.raw`P(\overline{A} \cap \overline{B}) = 1 - P(A \cup B) = 0{,}2`, say: "Aplicamos De Morgan: que no ocurra ninguno es el contrario de que ocurra alguno." },
    ],
    answer: "P(A ∩ B) = 0,3; ninguno: 0,2",
    answerTex: String.raw`P(A \cap B) = 0{,}3 \qquad P(\overline{A} \cap \overline{B}) = 0{,}2`,
  },
  {
    title: "Números combinatorios",
    level: "basico",
    statement: <p>¿De cuántas formas se pueden elegir 3 libros de una estantería de 10?</p>,
    steps: [
      { say: "Identificamos el tipo: no importa el orden y no se repiten, así que son combinaciones." },
      { tex: String.raw`\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1}`, say: "Escribimos el número combinatorio." },
      { tex: String.raw`= \frac{720}{6} = 120`, say: "Operamos." },
    ],
    answer: "120 formas",
  },
  {
    title: "Binomio de Newton",
    level: "medio",
    statement: "Desarrolla: $$(x + 2)^4$$",
    steps: [
      { tex: String.raw`1 \quad 4 \quad 6 \quad 4 \quad 1`, say: "Tomamos los coeficientes de la fila 4 del triángulo de Tartaglia.", fig: { from: 0 } },
      { tex: String.raw`x^4 + 4 \cdot x^3 \cdot 2 + 6 \cdot x^2 \cdot 2^2 + 4 \cdot x \cdot 2^3 + 2^4`, say: "Escribimos los términos: las potencias de x bajan y las de 2 suben." },
      { tex: String.raw`x^4 + 8x^3 + 24x^2 + 32x + 16`, say: "Operamos los coeficientes." },
    ],
    answer: "x⁴ + 8x³ + 24x² + 32x + 16",
    answerTex: String.raw`(x + 2)^4 = x^4 + 8x^3 + 24x^2 + 32x + 16`,
  },
  {
    title: "Tabla de contingencia",
    level: "medio",
    lesson: 6,
    statement: (
      <p>De 200 personas, 120 están vacunadas. Enferman 12 vacunadas y 24 no vacunadas. Compara la probabilidad de enfermar en cada grupo.</p>
    ),
    steps: [
      { say: "Organizamos los datos en una tabla de doble entrada.", fig: { from: 0 } },
      { tex: String.raw`P(E \mid V) = \frac{12}{120} = 0{,}1`, say: "Calculamos la probabilidad entre los vacunados." },
      { tex: String.raw`P(E \mid \overline{V}) = \frac{24}{80} = 0{,}3`, say: "Calculamos la probabilidad entre los no vacunados: el triple." },
    ],
    answer: "0,1 en vacunados y 0,3 en no vacunados",
    answerTex: String.raw`P(E \mid V) = 0{,}1 \qquad P(E \mid \overline{V}) = 0{,}3`,
  },
  {
    title: "Teorema de Bayes",
    level: "reto",
    lesson: 8,
    statement: (
      <p>
        La máquina A fabrica el 60 % de las piezas, con un 2 % defectuosas; la B, el 40 %, con un 5 % defectuosas. Se elige una pieza
        defectuosa: ¿qué probabilidad hay de que sea de A?
      </p>
    ),
    steps: [
      { tex: String.raw`P(D) = 0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05 = 0{,}012 + 0{,}02 = 0{,}032`, say: "Calculamos la probabilidad total de defectuosa.", fig: { from: 0 } },
      { tex: String.raw`P(A \mid D) = \frac{0{,}012}{0{,}032} = 0{,}375`, say: "Aplicamos Bayes: la rama de A entre todas las defectuosas." },
    ],
    answer: "P(A | D) = 0,375",
    answerTex: String.raw`P(A \mid D) = 0{,}375`,
  },
  {
    title: "Combinatoria y probabilidad",
    level: "reto",
    statement: <p>De 5 hombres y 4 mujeres se elige al azar un comité de 3. ¿Probabilidad de que lo formen 2 mujeres y 1 hombre?</p>,
    steps: [
      { tex: String.raw`\binom{9}{3} = 84`, say: "Contamos los casos posibles: comités de 3 entre 9." },
      { tex: String.raw`\binom{4}{2} \cdot \binom{5}{1} = 6 \cdot 5 = 30`, say: "Contamos los favorables: 2 de las 4 mujeres y 1 de los 5 hombres." },
      { tex: String.raw`P = \frac{30}{84} = \frac{5}{14}`, say: "Aplicamos Laplace." },
    ],
    answer: "P = 5/14",
    answerTex: String.raw`P = \frac{5}{14}`,
  },
];

function Venn({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Diagrama de Venn">
      <rect x={30} y={20} width={420} height={200} rx={10} fill="#fffef7" stroke={C.ink} />
      <circle cx={190} cy={120} r={80} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
      <circle cx={290} cy={120} r={80} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={2} />
      <text x={150} y={124} textAnchor="middle" fontSize={16} fill={C.curve}>
        0,3
      </text>
      <text x={240} y={124} textAnchor="middle" fontSize={17} fill={C.derivative} opacity={k}>
        0,3
      </text>
      <text x={330} y={124} textAnchor="middle" fontSize={16} fill={C.secant} opacity={k}>
        0,2
      </text>
      <text x={60} y={44} fontSize={16} fill={C.curve}>
        A
      </text>
      <text x={410} y={44} fontSize={16} fill={C.secant}>
        B
      </text>
    </svg>
  );
}

function Tartaglia({ beat }: { beat: number }) {
  const rows = Math.round(useTween(beat >= 1 ? 5 : 1, beat, 1600));
  const binom = (n: number, r: number): number => (r === 0 || r === n ? 1 : binom(n - 1, r - 1) + binom(n - 1, r));
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Triángulo de Tartaglia">
      {Array.from({ length: rows }, (_, n) =>
        Array.from({ length: n + 1 }, (_, r) => (
          <text key={`${n}${r}`} x={240 + (r - n / 2) * 52} y={36 + n * 44} textAnchor="middle" fontSize={20} fill={n === 4 ? C.derivative : C.ink}>
            {binom(n, r)}
          </text>
        )),
      )}
    </svg>
  );
}

function Contingencia({ beat }: { beat: number }) {
  const on = beat >= 1;
  const rows: [string, string, string, string][] = [
    ["", "enferma", "sana", "total"],
    ["vacunada", "12", "108", "120"],
    ["no vacunada", "24", "56", "80"],
    ["total", "36", "164", "200"],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Tabla de contingencia">
      {rows.map((row, i) =>
        row.map((t, j) => (
          <g key={`${i}${j}`} opacity={i === 0 || j === 0 || on ? 1 : 0.2}>
            <rect x={20 + j * 110} y={20 + i * 44} width={110} height={44} fill={i === 0 || j === 0 ? `${C.curve}14` : "#fffef7"} stroke={C.ink} strokeWidth={1} />
            <text x={75 + j * 110} y={48 + i * 44} textAnchor="middle" fontSize={16} fill={j === 1 && (i === 1 || i === 2) ? C.derivative : C.ink}>
              {t}
            </text>
          </g>
        )),
      )}
    </svg>
  );
}

function Maquinas({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const branch = (x1: number, y1: number, x2: number, y2: number, t: string, on: boolean) => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? C.derivative : C.muted} strokeWidth={on ? 1.6 + 1.2 * k : 1.4} />
      <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} textAnchor="middle" fontSize={13} fill={C.muted}>
        {t}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Árbol de las dos máquinas">
      <circle cx={40} cy={130} r={5} fill={C.ink} />
      {branch(40, 130, 180, 70, "0,6", true)}
      {branch(40, 130, 180, 190, "0,4", true)}
      <text x={190} y={75} fontSize={15} fill={C.ink}>
        A
      </text>
      <text x={190} y={195} fontSize={15} fill={C.ink}>
        B
      </text>
      {branch(215, 70, 360, 40, "0,02", true)}
      {branch(215, 70, 360, 100, "0,98", false)}
      {branch(215, 190, 360, 160, "0,05", true)}
      {branch(215, 190, 360, 220, "0,95", false)}
      {(
        [
          [40, "defectuosa", C.derivative],
          [100, "buena", C.curve],
          [160, "defectuosa", C.derivative],
          [220, "buena", C.curve],
        ] as const
      ).map(([y, t, c], i) => (
        <text key={i} x={370} y={y + 5} fontSize={14} fill={c}>
          {t}
        </text>
      ))}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Venn, null, Tartaglia, Contingencia, Maquinas, null];

export default function ProbabilidadEjercicios() {
  return (
    <ExerciseNotebook id="e2b-probabilidad" title="Probabilidad y combinatoria" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as PROBABILIDAD2B_EJERCICIOS };
