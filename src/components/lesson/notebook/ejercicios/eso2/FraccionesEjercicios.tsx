"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { FractionBar } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 03 Las fracciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "¿Son equivalentes?",
    level: "basico",
    lesson: 1,
    statement: String.raw`¿Son equivalentes las fracciones $\frac{6}{15}$ y $\frac{14}{35}$?`,
    steps: [
      { tex: String.raw`6 \cdot 35 = 210 \qquad 15 \cdot 14 = 210`, say: "Multiplicamos en cruz: si sale lo mismo, son equivalentes." },
      {
        tex: String.raw`\frac{6}{15} = \frac{2}{5} \qquad \frac{14}{35} = \frac{2}{5}`,
        say: "Lo comprobamos simplificando: las dos llegan a la misma irreducible.",
        fig: { from: 0 },
      },
    ],
    answer: "Sí, las dos valen lo mismo que 2/5",
    answerTex: String.raw`\frac{6}{15} = \frac{14}{35} = \frac{2}{5}`,
  },
  {
    title: "Suma y resta con distinto denominador",
    level: "basico",
    lesson: 2,
    statement: String.raw`Calcula: $$\frac{3}{4} + \frac{5}{6} - \frac{1}{3}$$`,
    steps: [
      { tex: String.raw`\text{m.c.m.}(4,\,6,\,3) = 12`, say: "Buscamos un denominador común: el m.c.m." },
      {
        tex: String.raw`\frac{9}{12} + \frac{10}{12} - \frac{4}{12}`,
        say: "Pasamos cada fracción a doceavos.",
        fig: { from: 0 },
      },
      { tex: String.raw`\frac{9 + 10 - 4}{12} = \frac{15}{12} = \frac{5}{4}`, say: "Operamos los numeradores y simplificamos entre 3." },
    ],
    answer: "3/4 + 5/6 − 1/3 = 5/4",
    answerTex: String.raw`\frac{3}{4} + \frac{5}{6} - \frac{1}{3} = \frac{5}{4}`,
  },
  {
    title: "El kilo de cerezas",
    level: "basico",
    lesson: 4,
    statement: String.raw`Por $\frac{3}{4}$ de kilo de cerezas hemos pagado $2{,}40$ €. ¿A cómo está el kilo?`,
    steps: [
      { tex: String.raw`2{,}40 : 3 = 0{,}80`, say: "Calculamos lo que cuesta un cuarto de kilo: los 2,40 € son 3 cuartos." },
      { tex: String.raw`0{,}80 \cdot 4 = 3{,}20`, say: "Un kilo son 4 cuartos." },
      { tex: String.raw`2{,}40 : \frac{3}{4} = \frac{2{,}40 \cdot 4}{3} = 3{,}20`, say: "En una sola cuenta: dividimos el precio entre la fracción de kilo." },
    ],
    answer: "El kilo está a 3,20 €",
  },
  {
    title: "Los tarros de mermelada",
    level: "basico",
    lesson: 4,
    statement: "Con dos kilos y cuarto de mermelada llenamos seis tarros iguales. ¿Qué fracción de kilo lleva cada tarro?",
    steps: [
      { tex: String.raw`2 + \frac{1}{4} = \frac{8}{4} + \frac{1}{4} = \frac{9}{4}`, say: "Escribimos dos kilos y cuarto como una sola fracción." },
      { tex: String.raw`\frac{9}{4} : 6 = \frac{9}{4 \cdot 6} = \frac{9}{24}`, say: "Repartimos entre los 6 tarros: dividir entre 6 es multiplicar el denominador por 6." },
      { tex: String.raw`\frac{9}{24} = \frac{9 : 3}{24 : 3} = \frac{3}{8}`, say: "Simplificamos entre 3." },
    ],
    answer: "Cada tarro lleva 3/8 de kilo",
    answerTex: String.raw`\frac{3}{8} \text{ kg}`,
  },
  {
    title: "Multiplicar y dividir",
    level: "medio",
    statement: String.raw`Calcula: $$\left(\frac{2}{3} \cdot \frac{9}{4}\right) : \frac{3}{5}$$`,
    steps: [
      { tex: String.raw`\frac{2}{3} \cdot \frac{9}{4} = \frac{18}{12} = \frac{3}{2}`, say: "Hacemos primero el paréntesis: numerador por numerador y denominador por denominador." },
      { tex: String.raw`\frac{3}{2} : \frac{3}{5} = \frac{3 \cdot 5}{2 \cdot 3} = \frac{15}{6}`, say: "Dividimos multiplicando en cruz." },
      { tex: String.raw`\frac{15}{6} = \frac{5}{2}`, say: "Simplificamos entre 3." },
    ],
    answer: "El resultado es 5/2",
    answerTex: String.raw`\left(\frac{2}{3} \cdot \frac{9}{4}\right) : \frac{3}{5} = \frac{5}{2}`,
  },
  {
    title: "Operaciones combinadas",
    level: "medio",
    lesson: 5,
    statement: String.raw`Calcula: $$\frac{1}{2} + \frac{2}{3} \cdot \left(1 - \frac{1}{4}\right)$$`,
    steps: [
      { tex: String.raw`1 - \frac{1}{4} = \frac{4}{4} - \frac{1}{4} = \frac{3}{4}`, say: "Hacemos primero el paréntesis." },
      { tex: String.raw`\frac{2}{3} \cdot \frac{3}{4} = \frac{6}{12} = \frac{1}{2}`, say: "Hacemos la multiplicación; la suma espera." },
      { tex: String.raw`\frac{1}{2} + \frac{1}{2} = 1`, say: "Hacemos la suma." },
    ],
    answer: "El resultado es 1",
  },
  {
    title: "La vela del apagón",
    level: "medio",
    lesson: 6,
    statement: String.raw`Durante un apagón se gastan $\frac{3}{10}$ de una vela. El trozo que queda mide 28 cm. ¿Cuánto medía la vela entera?`,
    steps: [
      { tex: String.raw`1 - \frac{3}{10} = \frac{7}{10}`, say: "Calculamos la fracción de vela que queda." },
      { tex: String.raw`28 : 7 = 4`, say: "Los 28 cm son 7 décimos: un décimo mide 4 cm." },
      { tex: String.raw`4 \cdot 10 = 40`, say: "La vela entera son 10 décimos." },
    ],
    answer: "La vela medía 40 cm",
  },
  {
    title: "El pienso del granjero",
    level: "medio",
    lesson: 6,
    statement: String.raw`Un granjero tiene 3 500 kg de pienso. En junio gasta $\frac{3}{7}$ y en julio, $\frac{3}{4}$ de lo que le quedaba. ¿Cuántos kilos tiene a primeros de agosto?`,
    steps: [
      { tex: String.raw`\frac{3}{7} \text{ de } 3\,500 = \frac{3 \cdot 3\,500}{7} = 1\,500`, say: "Calculamos lo que gasta en junio." },
      { tex: String.raw`3\,500 - 1\,500 = 2\,000`, say: "Restamos para saber lo que le queda al acabar junio." },
      { tex: String.raw`\frac{3}{4} \text{ de } 2\,000 = 1\,500`, say: "En julio la fracción es de lo que quedaba, no del total." },
      { tex: String.raw`2\,000 - 1\,500 = 500`, say: "Restamos lo de julio." },
    ],
    answer: "Le quedan 500 kg",
  },
  {
    title: "El depósito de agua",
    level: "reto",
    lesson: 6,
    statement: String.raw`De un depósito se gastan el lunes $\frac{2}{5}$ del agua, y el martes, $\frac{1}{3}$ de lo que quedaba. Si todavía quedan 120 L, ¿cuál es la capacidad del depósito?`,
    steps: [
      { tex: String.raw`1 - \frac{2}{5} = \frac{3}{5}`, say: "Calculamos lo que queda tras el lunes." },
      { tex: String.raw`\frac{1}{3} \cdot \frac{3}{5} = \frac{1}{5}`, say: "Calculamos lo que se gasta el martes: un tercio de tres quintos, un quinto del total." },
      { tex: String.raw`\frac{3}{5} - \frac{1}{5} = \frac{2}{5}`, say: "Restamos: quedan dos quintos del depósito.", fig: { from: 0 } },
      { tex: String.raw`\frac{2}{5} \to 120 \qquad \frac{1}{5} \to 60 \qquad \frac{5}{5} \to 300`, say: "Pasamos a litros: si dos quintos son 120 L, un quinto son 60 L." },
    ],
    answer: "El depósito tiene 300 L de capacidad",
  },
  {
    title: "Fracciones con potencias",
    level: "reto",
    lesson: 7,
    statement: String.raw`Calcula: $$\left(\frac{2}{3}\right)^2 \cdot \left(\frac{3}{2}\right)^3$$`,
    steps: [
      {
        tex: String.raw`\left(\frac{2}{3}\right)^2 \cdot \left(\frac{3}{2}\right)^3 = \frac{2^2}{3^2} \cdot \frac{3^3}{2^3}`,
        say: "Aplicamos cada potencia al numerador y al denominador.",
      },
      { tex: String.raw`\frac{2^2 \cdot 3^3}{3^2 \cdot 2^3}`, say: "Lo juntamos en una sola fracción sin hacer las cuentas." },
      { tex: String.raw`\frac{3^{3-2}}{2^{3-2}} = \frac{3}{2}`, say: "Simplificamos restando exponentes de la misma base." },
    ],
    answer: "El resultado es 3/2",
    answerTex: String.raw`\left(\frac{2}{3}\right)^2 \cdot \left(\frac{3}{2}\right)^3 = \frac{3}{2}`,
  },
  {
    title: "La cesta de manzanas",
    level: "reto",
    lesson: 6,
    statement: (
      <p>
        María vuelve de la huerta con una cesta de manzanas. A su amiga Sara le da la mitad más media manzana. A su tía Rosa,
        la mitad de las que le quedan más media. A Francisco, otra vez la mitad más media, y se queda sin ninguna. Nunca ha
        partido una manzana. ¿Cuántas cogió?
      </p>
    ),
    steps: [
      { say: "Recorremos el problema al revés: sabemos cómo acaba, con 0 manzanas." },
      { tex: String.raw`\frac{x}{2} - \frac{1}{2} = 0 \;\Rightarrow\; x = 1`, say: "Antes de Francisco tenía x: le da la mitad más media y le queda la otra mitad menos media, que es 0." },
      { tex: String.raw`\frac{y}{2} - \frac{1}{2} = 1 \;\Rightarrow\; y = 3`, say: "Antes de Rosa: lo que le queda después es 1." },
      { tex: String.raw`\frac{z}{2} - \frac{1}{2} = 3 \;\Rightarrow\; z = 7`, say: "Antes de Sara: lo que le queda es 3." },
    ],
    answer: "Cogió 7 manzanas",
  },
  {
    title: "Parejas en el baile",
    level: "reto",
    lesson: 6,
    statement: String.raw`En un baile, $\frac{3}{4}$ de los hombres bailan con $\frac{3}{5}$ de las mujeres, en parejas de un hombre y una mujer. ¿Qué fracción de los asistentes no está bailando?`,
    steps: [
      { tex: String.raw`\frac{3}{4} H = \frac{3}{5} M`, say: "Cada pareja es un hombre y una mujer: los que bailan de cada grupo son el mismo número." },
      { tex: String.raw`H = 4 \qquad M = 5 \;\Rightarrow\; \frac{3}{4} \cdot 4 = 3 = \frac{3}{5} \cdot 5`, say: "Probamos con 4 hombres y 5 mujeres: bailan 3 de cada." },
      { tex: String.raw`\frac{3 + 3}{4 + 5} = \frac{6}{9} = \frac{2}{3}`, say: "Bailan 6 de cada 9 asistentes." },
      { tex: String.raw`1 - \frac{2}{3} = \frac{1}{3}`, say: "Restamos de la unidad para saber los que no bailan." },
    ],
    answer: "No baila 1/3 de los asistentes",
    answerTex: String.raw`\frac{1}{3}`,
  },
];

/** Tres barras iguales: 6/15, 14/35 y 2/5 ocupan lo mismo. */
function Equivalentes({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const w = 330,
    x = 110;
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Barras de 6/15, 14/35 y 2/5">
      <FractionBar x={x} y={30} w={w} d={15} n={6} color={C.curve} />
      <FractionBar x={x} y={100} w={w} d={35} n={14} color={C.secant} />
      <g opacity={k}>
        <FractionBar x={x} y={170} w={w} d={5} n={2} color={C.tangent} />
        <line x1={x + w * 0.4} x2={x + w * 0.4} y1={20} y2={214} stroke={C.derivative} strokeWidth={2} strokeDasharray="5 4" />
      </g>
      {(
        [
          ["6/15", 52, C.curve],
          ["14/35", 122, C.secant],
          ["2/5", 192, C.tangent],
        ] as const
      ).map(([t, y, c]) => (
        <text key={t} x={x - 14} y={y} textAnchor="end" fontSize={18} fill={c}>
          {t}
        </text>
      ))}
    </svg>
  );
}

/** Las tres fracciones pasadas a doceavos sobre barras de 12. */
function Doceavos({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const w = 336,
    x = 110;
  const row = (y: number, label: string, d: number, n: number, color: string) => (
    <g>
      <text x={x - 14} y={y + 22} textAnchor="end" fontSize={18} fill={color}>
        {label}
      </text>
      <FractionBar x={x} y={y} w={w} d={d} n={n} color={color} />
      <g opacity={k}>
        {Array.from({ length: 11 }, (_, i) => (
          <line key={i} x1={x + ((i + 1) * w) / 12} x2={x + ((i + 1) * w) / 12} y1={y} y2={y + 34} stroke={color} strokeOpacity={0.55} />
        ))}
      </g>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="3/4, 5/6 y 1/3 en doceavos">
      {row(20, "3/4", 4, 3, C.curve)}
      {row(90, "5/6", 6, 5, C.tangent)}
      {row(160, "1/3", 3, 1, C.derivative)}
      <Show at={2} beat={beat}>
        <text x={x + w + 8} y={42} fontSize={16} fill={C.curve}>
          9
        </text>
        <text x={x + w + 8} y={112} fontSize={16} fill={C.tangent}>
          10
        </text>
        <text x={x + w + 8} y={182} fontSize={16} fill={C.derivative}>
          4
        </text>
      </Show>
    </svg>
  );
}

/** El depósito en quintos: lunes, martes y lo que queda. */
function Deposito({ beat }: { beat: number }) {
  const x = 80,
    w = 320,
    y = 90,
    h = 70,
    p = w / 5;
  const part = (i: number, color: string, at: number, label?: string) => (
    <Show at={at} beat={beat}>
      <rect x={x + i * p} y={y} width={p} height={h} fill={`${color}55`} stroke={color} strokeWidth={1.4} />
      {label && (
        <text x={x + i * p + p / 2} y={y - 12} textAnchor="middle" fontSize={15} fill={color}>
          {label}
        </text>
      )}
    </Show>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Depósito partido en quintos">
      <rect x={x} y={y} width={w} height={h} fill="#fffef7" stroke={C.curve} strokeWidth={2} />
      {Array.from({ length: 4 }, (_, i) => (
        <line key={i} x1={x + (i + 1) * p} x2={x + (i + 1) * p} y1={y} y2={y + h} stroke={C.curve} strokeOpacity={0.6} />
      ))}
      {part(0, C.secant, 1, "lunes")}
      {part(1, C.secant, 1)}
      {part(2, C.derivative, 2, "martes")}
      <Show at={3} beat={beat}>
        <rect x={x + 3 * p} y={y} width={2 * p} height={h} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.4} />
        <path d={`M${x + 3 * p},${y + h + 14} q${p},22 ${2 * p},0`} fill="none" stroke={C.curve} strokeWidth={1.8} />
        <text x={x + 4 * p} y={y + h + 54} textAnchor="middle" fontSize={20} fill={C.curve}>
          120 L
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Equivalentes,
  Doceavos,
  null,
  null,
  null,
  null,
  null,
  null,
  Deposito,
  null,
  null,
  null,
];

export default function FraccionesEjercicios() {
  return (
    <ExerciseNotebook id="e2e-fracciones" title="Las fracciones" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FRACCIONES2_EJERCICIOS };
