"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { FractionBar } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 08 Operaciones con fracciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Mismo denominador",
    level: "basico",
    lesson: 2,
    statement: String.raw`Calcula: $$\frac{3}{8} + \frac{2}{8}$$`,
    steps: [
      { tex: String.raw`\frac{3}{8} + \frac{2}{8} = \frac{3 + 2}{8}`, say: "Sumamos los numeradores, porque los trozos son del mismo tamaño." },
      { tex: String.raw`= \frac{5}{8}`, say: "Dejamos el denominador como está.", fig: { from: 0 } },
    ],
    answer: "3/8 + 2/8 = 5/8",
    answerTex: String.raw`\frac{3}{8} + \frac{2}{8} = \frac{5}{8}`,
  },
  {
    title: "Distinto denominador",
    level: "basico",
    lesson: 2,
    statement: String.raw`Calcula: $$\frac{2}{3} + \frac{1}{4}$$`,
    steps: [
      { tex: String.raw`\text{m.c.m.}(3,\,4) = 12`, say: "Buscamos un denominador común: tercios y cuartos no se pueden contar juntos." },
      { tex: String.raw`\frac{2}{3} = \frac{8}{12} \qquad \frac{1}{4} = \frac{3}{12}`, say: "Pasamos las dos fracciones a doceavos." },
      { tex: String.raw`\frac{8}{12} + \frac{3}{12} = \frac{11}{12}`, say: "Sumamos los numeradores.", fig: { from: 0 } },
    ],
    answer: "2/3 + 1/4 = 11/12",
    answerTex: String.raw`\frac{2}{3} + \frac{1}{4} = \frac{11}{12}`,
  },
  {
    title: "Restar fracciones",
    level: "medio",
    lesson: 2,
    statement: String.raw`Calcula: $$\frac{5}{6} - \frac{1}{4}$$`,
    steps: [
      { tex: String.raw`\text{m.c.m.}(6,\,4) = 12`, say: "Buscamos un denominador común." },
      { tex: String.raw`\frac{5}{6} - \frac{1}{4} = \frac{10}{12} - \frac{3}{12}`, say: "Pasamos las dos fracciones a doceavos." },
      { tex: String.raw`= \frac{7}{12}`, say: "Restamos los numeradores: quitamos 3 trozos de los 10.", fig: { from: 0 } },
    ],
    answer: "5/6 − 1/4 = 7/12",
    answerTex: String.raw`\frac{5}{6} - \frac{1}{4} = \frac{7}{12}`,
  },
  {
    title: "Multiplicar fracciones",
    level: "medio",
    lesson: 3,
    statement: String.raw`Calcula y simplifica: $$\frac{2}{3} \cdot \frac{3}{5}$$`,
    steps: [
      { tex: String.raw`\frac{2}{3} \cdot \frac{3}{5} = \frac{2 \cdot 3}{3 \cdot 5} = \frac{6}{15}`, say: "Multiplicamos numerador por numerador y denominador por denominador.", fig: { from: 0 } },
      { tex: String.raw`\frac{6}{15} = \frac{6 : 3}{15 : 3} = \frac{2}{5}`, say: "Simplificamos entre 3." },
    ],
    answer: "2/3 · 3/5 = 2/5",
    answerTex: String.raw`\frac{2}{3} \cdot \frac{3}{5} = \frac{2}{5}`,
  },
  {
    title: "Dividir fracciones",
    level: "reto",
    lesson: 3,
    statement: String.raw`Calcula: $$\frac{3}{4} : \frac{1}{8}$$ ¿Qué significa el resultado?`,
    steps: [
      { tex: String.raw`\frac{3}{4} : \frac{1}{8} = \frac{3}{4} \cdot \frac{8}{1}`, say: "Multiplicamos por la fracción inversa, que es lo mismo que dividir." },
      { tex: String.raw`= \frac{24}{4} = 6`, say: "Multiplicamos y simplificamos." },
      { say: "Interpretamos el resultado: en 3/4 caben 6 trozos de 1/8.", fig: { from: 0 } },
    ],
    answer: "3/4 : 1/8 = 6",
    answerTex: String.raw`\frac{3}{4} : \frac{1}{8} = 6`,
  },
  {
    title: "La paga de Ana",
    level: "reto",
    lesson: 4,
    statement: String.raw`Ana gasta $\frac{1}{3}$ de su paga en el cine y $\frac{1}{4}$ en la merienda. ¿Qué fracción le queda? Si la paga es de 24 €, ¿cuánto dinero le queda?`,
    steps: [
      { tex: String.raw`\frac{1}{3} + \frac{1}{4} = \frac{4}{12} + \frac{3}{12} = \frac{7}{12}`, say: "Sumamos lo que se gasta." },
      { tex: String.raw`1 - \frac{7}{12} = \frac{12}{12} - \frac{7}{12} = \frac{5}{12}`, say: "Restamos de la paga entera, 12/12.", fig: { from: 0 } },
      { tex: String.raw`\frac{5}{12} \text{ de } 24 = \frac{5 \cdot 24}{12} = 10`, say: "Lo pasamos a euros: fracción de una cantidad." },
    ],
    answer: "Le quedan 5/12 de la paga: 10 €",
  },
];

/** Barra de octavos: 3 y luego 2 más. */
function Octavos({ beat }: { beat: number }) {
  const extra = useTween(beat >= 2 ? 2 : 0, beat, 1000);
  const x = 60,
    w = 360,
    pw = w / 8;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Tres octavos más dos octavos">
      <rect x={x} y={80} width={3 * pw} height={56} fill={`${C.curve}66`} />
      <rect x={x + 3 * pw} y={80} width={extra * pw} height={56} fill={`${C.secant}77`} />
      <FractionBar x={x} y={80} w={w} h={56} d={8} n={0} color={C.ink} />
      <Show at={2} beat={beat}>
        <text x={x + 2.5 * pw} y={172} textAnchor="middle" fontSize={22} fill={C.derivative}>
          5/8
        </text>
      </Show>
    </svg>
  );
}

/** Dos barras en doceavos que se juntan. */
function SumaDoceavos({ beat, a, b, op }: { beat: number; a: number; b: number; op: "+" | "-" }) {
  const t = useTween(beat >= 3 ? 1 : 0, beat, 1300);
  const x = 60,
    w = 360,
    pw = w / 12;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label={`${a} doceavos ${op === "+" ? "más" : "menos"} ${b} doceavos`}>
      <rect x={x} y={50} width={a * pw} height={44} fill={`${C.curve}66`} />
      <FractionBar x={x} y={50} w={w} h={44} d={12} n={0} color={C.curve} />
      <text x={x - 10} y={78} textAnchor="end" fontSize={17} fill={C.curve}>
        {a}/12
      </text>
      <rect x={x} y={130} width={b * pw} height={44} fill={`${C.secant}66`} />
      <FractionBar x={x} y={130} w={w} h={44} d={12} n={0} color={C.secant} />
      <text x={x - 10} y={158} textAnchor="end" fontSize={17} fill={C.secant}>
        {b}/12
      </text>
      {op === "+" ? (
        <rect x={x + a * pw} y={50} width={b * pw * t} height={44} fill={`${C.secant}77`} />
      ) : (
        <rect x={x + (a - b * t) * pw} y={50} width={b * pw * t} height={44} fill="#fffef7" stroke={C.derivative} strokeDasharray="4 3" />
      )}
      <Show at={3} beat={beat}>
        <text x={x + ((op === "+" ? a + b : a - b) * pw) / 2} y={228} textAnchor="middle" fontSize={22} fill={C.derivative}>
          {op === "+" ? a + b : a - b}/12
        </text>
      </Show>
    </svg>
  );
}

const Suma = ({ beat }: { beat: number }) => <SumaDoceavos beat={beat} a={8} b={3} op="+" />;
const Resta = ({ beat }: { beat: number }) => <SumaDoceavos beat={beat} a={10} b={3} op="-" />;

/** Cuadrado unidad: 2/3 por columnas y 3/5 por filas; el cruce son 6/15. */
function Producto({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  const x = 120,
    y = 30,
    s = 240;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Dos tercios por tres quintos en un cuadrado">
      <rect x={x} y={y} width={(2 * s) / 3} height={s} fill={`${C.curve}33`} />
      <rect x={x} y={y + s - ((3 * s) / 5) * t} width={s} height={((3 * s) / 5) * t} fill={`${C.secant}33`} />
      {Array.from({ length: 2 }, (_, i) => (
        <line key={`v${i}`} x1={x + ((i + 1) * s) / 3} x2={x + ((i + 1) * s) / 3} y1={y} y2={y + s} stroke={C.curve} />
      ))}
      {Array.from({ length: 4 }, (_, i) => (
        <line key={`h${i}`} x1={x} x2={x + s} y1={y + ((i + 1) * s) / 5} y2={y + ((i + 1) * s) / 5} stroke={C.secant} strokeOpacity={t} />
      ))}
      <rect x={x} y={y} width={s} height={s} fill="none" stroke={C.ink} strokeWidth={2} />
      <text x={x + s / 3} y={y + s + 24} textAnchor="middle" fontSize={17} fill={C.curve}>
        2/3
      </text>
      <text x={x + s + 12} y={y + s - (3 * s) / 10 + 6} fontSize={17} fill={C.secant} opacity={t}>
        3/5
      </text>
      <Show at={1} beat={beat}>
        <rect x={x} y={y + (2 * s) / 5} width={(2 * s) / 3} height={(3 * s) / 5} fill="none" stroke={C.derivative} strokeWidth={3} />
        <text x={x + s / 3} y={y + s / 5 + 6} textAnchor="middle" fontSize={20} fill={C.derivative}>
          6 de 15
        </text>
      </Show>
    </svg>
  );
}

/** En 3/4 de barra caben 6 octavos. */
function Caben({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 6 : 0, beat, 1600));
  const x = 60,
    w = 360,
    pw = w / 8;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="En tres cuartos caben seis octavos">
      <rect x={x} y={60} width={(3 * w) / 4} height={48} fill={`${C.curve}55`} />
      <FractionBar x={x} y={60} w={w} h={48} d={4} n={0} color={C.curve} />
      <text x={x + (3 * w) / 8} y={48} textAnchor="middle" fontSize={17} fill={C.curve}>
        3/4
      </text>
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={x + i * pw + 2} y={126} width={pw - 4} height={40} rx={4} fill={`${C.secant}66`} stroke={C.secant} />
          <text x={x + (i + 0.5) * pw} y={190} textAnchor="middle" fontSize={16} fill={C.secant}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** La paga en doceavos: cine, merienda y lo que queda. */
function Paga({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1500);
  const x = 60,
    w = 360,
    pw = w / 12;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="La paga en doceavos">
      <rect x={x} y={80} width={4 * pw} height={50} fill={`${C.curve}66`} />
      <rect x={x + 4 * pw} y={80} width={3 * pw} height={50} fill={`${C.secant}66`} />
      <rect x={x + 7 * pw} y={80} width={5 * pw * t} height={50} fill={`${C.tangent}66`} />
      <FractionBar x={x} y={80} w={w} h={50} d={12} n={0} color={C.ink} />
      <text x={x + 2 * pw} y={68} textAnchor="middle" fontSize={16} fill={C.curve}>
        cine
      </text>
      <text x={x + 5.5 * pw} y={68} textAnchor="middle" fontSize={16} fill={C.secant}>
        merienda
      </text>
      <Show at={2} beat={beat}>
        <text x={x + 9.5 * pw} y={162} textAnchor="middle" fontSize={20} fill={C.tangent}>
          le quedan 5/12
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Octavos, Suma, Resta, Producto, Caben, Paga];

export default function OpFraccionesEjercicios() {
  return (
    <ExerciseNotebook id="e1e-opfracciones" title="Operaciones con fracciones" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as OPFRACCIONES_EJERCICIOS };
