"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

import { hsub } from "../../svg-sub";
/** 1.º ESO · 02 Potencias y raíces: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De producto a potencia",
    level: "basico",
    lesson: 1,
    statement: String.raw`Escribe $3 \cdot 3 \cdot 3 \cdot 3$ como potencia y calcula su valor.`,
    steps: [
      { tex: String.raw`3 \cdot 3 \cdot 3 \cdot 3 = 3^4`, say: "Escribimos la potencia: cuatro factores iguales a 3." },
      { tex: String.raw`3^4 = (3 \cdot 3) \cdot (3 \cdot 3) = 9 \cdot 9 = 81`, say: "Agrupamos los factores de dos en dos.", fig: { from: 0 } },
    ],
    answer: "3 elevado a 4 = 81",
    answerTex: String.raw`3^4 = 81`,
  },
  {
    title: "Base y exponente no se cambian",
    level: "basico",
    lesson: 1,
    statement: "Calcula $2^5$ y $5^2$. ¿Dan lo mismo?",
    steps: [
      {
        tex: String.raw`2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32`,
        say: "Multiplicamos cinco doses.",
        note: "No es 2 · 5: el exponente dice cuántas veces se multiplica la base.",
        fig: { from: 0 },
      },
      { tex: String.raw`5^2 = 5 \cdot 5 = 25`, say: "Multiplicamos dos cincos." },
      { tex: String.raw`32 \neq 25`, say: "Comparamos: si cambiamos la base por el exponente, cambia el resultado." },
    ],
    answer: "2 elevado a 5 = 32 y 5 al cuadrado = 25: no dan lo mismo",
    answerTex: String.raw`2^5 = 32 \neq 25 = 5^2`,
  },
  {
    title: "Potencias de 10",
    level: "medio",
    lesson: 1,
    statement: <p>Escribe 4 000 000 usando una potencia de 10.</p>,
    steps: [
      { tex: String.raw`4\,000\,000 = 4 \cdot 1\,000\,000`, say: "Separamos la cifra de los ceros." },
      { tex: String.raw`1\,000\,000 = 10^6`, say: "Contamos los ceros: 6, que es el exponente.", fig: { from: 0 } },
      { tex: String.raw`4\,000\,000 = 4 \cdot 10^6`, say: "Juntamos las dos partes." },
    ],
    answer: "4 000 000 = 4 · 10 elevado a 6",
    answerTex: String.raw`4\,000\,000 = 4 \cdot 10^6`,
  },
  {
    title: "Raíz cuadrada exacta",
    level: "medio",
    lesson: 2,
    statement: <p>Calcula la raíz cuadrada de 144.</p>,
    steps: [
      { tex: String.raw`10 \cdot 10 = 100 \qquad 12 \cdot 12 = 144`, say: "Buscamos un número que multiplicado por sí mismo dé 144." },
      { tex: String.raw`\sqrt{144} = 12`, say: "Escribimos la raíz: un cuadrado de 144 cuadraditos tiene 12 de lado.", fig: { from: 0 } },
    ],
    answer: "La raíz de 144 es 12",
    answerTex: String.raw`\sqrt{144} = 12`,
  },
  {
    title: "Raíz entera y resto",
    level: "reto",
    lesson: 2,
    statement: <p>Calcula la raíz cuadrada entera de 50 y su resto.</p>,
    steps: [
      { tex: String.raw`7^2 = 49 \qquad 8^2 = 64`, say: "Buscamos los cuadrados perfectos que rodean a 50." },
      { tex: String.raw`49 \leq 50 < 64`, say: "Tomamos el menor como raíz entera: 7." },
      { tex: String.raw`50 - 49 = 1`, say: "Calculamos el resto: lo que sobra del cuadrado de 7.", fig: { from: 0 } },
    ],
    answer: "Raíz entera 7, resto 1",
  },
  {
    title: "El jardín cuadrado",
    level: "reto",
    lesson: 2,
    statement: <p>Un jardín cuadrado tiene 225 m² de superficie. ¿Cuánto mide su lado? ¿Y su perímetro?</p>,
    steps: [
      { tex: String.raw`\text{lado} \cdot \text{lado} = 225`, say: "Planteamos la superficie del cuadrado: lado por lado." },
      { tex: String.raw`\sqrt{225} = 15`, say: "Hacemos la raíz cuadrada: el lado mide 15 m.", fig: { from: 0 } },
      { tex: String.raw`4 \cdot 15 = 60`, say: "Calculamos el perímetro: cuatro lados.", fig: { from: 2 } },
    ],
    answer: "Lado 15 m y perímetro 60 m",
  },
];

/** Cuadrícula de n × n que se va rellenando. */
function Grid({ n, cells, x, y, size, color }: { n: number; cells: number; x: number; y: number; size: number; color: string }) {
  const u = size / n;
  return (
    <g>
      {Array.from({ length: cells }, (_, k) => (
        <rect key={k} x={x + (k % n) * u} y={y + Math.floor(k / n) * u} width={u} height={u} fill={`${color}55`} />
      ))}
      {Array.from({ length: n + 1 }, (_, i) => (
        <g key={i} stroke={color} strokeOpacity={0.45} strokeWidth={0.8}>
          <line x1={x + i * u} x2={x + i * u} y1={y} y2={y + size} />
          <line x1={x} x2={x + size} y1={y + i * u} y2={y + i * u} />
        </g>
      ))}
      <rect x={x} y={y} width={size} height={size} fill="none" stroke={color} strokeWidth={2} />
    </g>
  );
}

/** 3⁴ = 81: nueve grupos de nueve. */
function Nueves({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 1 ? 81 : 0, beat, 1500));
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrícula de 9 por 9">
      <Grid n={9} cells={cells} x={130} y={30} size={234} color={C.curve} />
      <text x={247} y={300} textAnchor="middle" fontSize={18} fill={C.curve}>
        9 · 9 = {cells}
      </text>
    </svg>
  );
}

/** 2, 4, 8, 16, 32: cada barra dobla la anterior. */
function Doblar({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 5 : 0, beat, 1600);
  const values = [2, 4, 8, 16, 32];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de 2 hasta 32">
      <line x1={50} x2={450} y1={270} y2={270} stroke={C.ink} strokeWidth={1.4} />
      {values.map((v, i) => {
        const k = Math.max(0, Math.min(1, t - i));
        const h = v * 7 * k;
        return (
          <g key={v}>
            <rect x={70 + i * 76} y={270 - h} width={46} height={h} fill={`${C.curve}66`} stroke={C.curve} />
            <text x={93 + i * 76} y={295} textAnchor="middle" fontSize={16} fill={C.muted}>
              2<tspan dy={-7} fontSize={12}>{i + 1}</tspan>
            </text>
            {k > 0.95 && (
              <text x={93 + i * 76} y={262 - h} textAnchor="middle" fontSize={17} fill={C.curve}>
                {v}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Tabla de potencias de 10: un cero más por cada exponente. */
function Diez({ beat }: { beat: number }) {
  const rows = Math.round(useTween(beat >= 2 ? 6 : 0, beat, 1500));
  const values = ["10", "100", "1 000", "10 000", "100 000", "1 000 000"];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencias de 10">
      {values.slice(0, rows).map((v, i) => (
        <g key={v}>
          <text x={150} y={40 + i * 44} textAnchor="end" fontSize={20} fill={i === 5 ? C.derivative : C.curve}>
            10<tspan dy={-9} fontSize={13}>{i + 1}</tspan>
          </text>
          <text x={175} y={40 + i * 44} fontSize={20} fill={i === 5 ? C.derivative : C.ink}>
            = {v}
          </text>
        </g>
      ))}
      <Show at={2} beat={beat}>
        <text x={330} y={260} fontSize={16} fill={C.derivative}>
          6 ceros
        </text>
      </Show>
    </svg>
  );
}

/** Cuadrado de 12 × 12 = 144 cuadraditos. */
function Cuadrado144({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 2 ? 144 : 0, beat, 1600));
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de 12 por 12">
      <Grid n={12} cells={cells} x={130} y={20} size={240} color={C.tangent} />
      <Show at={2} beat={beat}>
        <text x={250} y={290} textAnchor="middle" fontSize={18} fill={C.tangent}>
          lado 12
        </text>
        <text x={112} y={145} textAnchor="end" fontSize={18} fill={C.tangent}>
          12
        </text>
      </Show>
    </svg>
  );
}

/** 50 = cuadrado de 7 × 7 y un cuadradito suelto. */
function Cincuenta({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 3 ? 49 : 0, beat, 1500));
  const u = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="50 cuadraditos: un cuadrado de 7 por 7 y uno suelto">
      <Grid n={7} cells={cells} x={110} y={30} size={7 * u} color={C.curve} />
      <Show at={3} beat={beat}>
        <rect x={110 + 7 * u + 26} y={30 + 6 * u} width={u} height={u} fill={`${C.derivative}77`} stroke={C.derivative} strokeWidth={1.6} />
        <text x={110 + 7 * u + 41} y={30 + 6 * u - 10} textAnchor="middle" fontSize={17} fill={C.derivative}>
          resto 1
        </text>
        <text x={215} y={290} textAnchor="middle" fontSize={18} fill={C.curve}>
          7 · 7 = 49
        </text>
      </Show>
    </svg>
  );
}

/** El jardín: primero el lado y después la vuelta entera. */
function Jardin({ beat }: { beat: number }) {
  const lap = useTween(beat >= 3 ? 1 : 0, beat, 1500);
  const x = 140,
    y = 40,
    s = 200;
  const per = 4 * s;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Jardín cuadrado de 15 metros de lado">
      <rect x={x} y={y} width={s} height={s} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
      <text x={x + s / 2} y={y + s / 2 + 6} textAnchor="middle" fontSize={20} fill={C.tangent}>
        {hsub("225 m²")}
      </text>
      <Show at={2} beat={beat}>
        <text x={x + s / 2} y={y - 10} textAnchor="middle" fontSize={18} fill={C.ink}>
          15 m
        </text>
        <text x={x - 12} y={y + s / 2 + 6} textAnchor="end" fontSize={18} fill={C.ink}>
          15 m
        </text>
      </Show>
      <rect
        x={x}
        y={y}
        width={s}
        height={s}
        fill="none"
        stroke={C.derivative}
        strokeWidth={4}
        strokeDasharray={`${per * lap} ${per}`}
      />
      <Show at={3} beat={beat}>
        <text x={x + s / 2} y={y + s + 36} textAnchor="middle" fontSize={18} fill={C.derivative}>
          perímetro 60 m
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Nueves, Doblar, Diez, Cuadrado144, Cincuenta, Jardin];

export default function PotenciasEjercicios() {
  return (
    <ExerciseNotebook id="e1e-potencias" title="Potencias y raíces" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as POTENCIAS_EJERCICIOS };
