"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { FractionBar, Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 07 Las fracciones: ejercicios resueltos paso a paso. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "La tableta de chocolate",
    level: "basico",
    lesson: 1,
    datos: true,
    statement: (
      <p>
        Una tableta de chocolate tiene 12 onzas iguales. Ana se come 5. ¿Qué fracción de la tableta se ha comido? ¿Qué
        fracción queda?
      </p>
    ),
    steps: [
      {
        tex: String.raw`\frac{\square}{12}`,
        say: "Escribimos abajo, en el denominador, las 12 onzas en que está partida la tableta.",
      },
      {
        tex: String.raw`\frac{5}{12}`,
        say: "Escribimos arriba las 5 onzas que se come Ana.",
      },
      {
        tex: String.raw`12 - 5 = 7 \;\Rightarrow\; \frac{7}{12}`,
        say: "Calculamos lo que queda: 7 onzas de las 12.",
        fig: { from: 1 },
      },
      {
        tex: String.raw`\frac{5}{12} + \frac{7}{12} = \frac{12}{12} = 1`,
        say: "Comprobamos que las dos partes juntas hacen la tableta entera.",
      },
    ],
    answer: "Se come 5/12 y quedan 7/12",
  },
  {
    title: "Fracción de una cantidad",
    level: "basico",
    lesson: 2,
    datos: true,
    statement: String.raw`Lucía gasta $\frac{3}{4}$ de sus 20 € en una entrada de cine. ¿Cuánto cuesta la entrada?`,
    steps: [
      {
        tex: String.raw`20 : 4 = 5`,
        say: "Repartimos los 20 € en 4 partes, como dice el denominador: 5 € cada parte.",
      },
      {
        tex: String.raw`3 \cdot 5 = 15`,
        say: "Cogemos 3 partes, como dice el numerador.",
        fig: { from: 0 },
      },
      {
        tex: String.raw`\frac{3}{4} \text{ de } 20 = \frac{3 \cdot 20}{4} = \frac{60}{4} = 15`,
        say: "Lo escribimos en una sola cuenta: por el de arriba y entre el de abajo.",
      },
    ],
    answer: "La entrada cuesta 15 €",
  },
  {
    title: "De fracción a decimal",
    level: "medio",
    lesson: 3,
    statement: String.raw`Escribe $\frac{7}{4}$ como número decimal y sitúalo en la recta numérica.`,
    steps: [
      {
        tex: String.raw`\frac{7}{4} = \frac{4}{4} + \frac{3}{4} = 1 + \frac{3}{4}`,
        say: "Separamos una unidad entera, 4 cuartos, y nos sobran 3 cuartos.",
      },
      {
        tex: String.raw`7 : 4 = 1{,}75`,
        say: "Dividimos 7 entre 4, porque una fracción es una división.",
      },
      {
        say: "Lo situamos en la recta: partimos cada unidad en 4 trozos y contamos 7 desde el 0.",
        fig: { from: 0 },
      },
    ],
    answer: "7/4 = 1,75 (entre 1 y 2)",
  },
  {
    title: "¿Son equivalentes?",
    level: "medio",
    lesson: 4,
    statement: String.raw`¿Son equivalentes las fracciones $\frac{6}{8}$ y $\frac{9}{12}$? Escríbelas en su forma más sencilla.`,
    steps: [
      {
        tex: String.raw`6 \cdot 12 = 72 \qquad 8 \cdot 9 = 72`,
        say: "Multiplicamos en cruz: si sale lo mismo, son equivalentes.",
      },
      {
        tex: String.raw`\frac{6}{8} = \frac{6 : 2}{8 : 2} = \frac{3}{4}`,
        say: "Simplificamos la primera entre 2, su m.c.d.",
      },
      {
        tex: String.raw`\frac{9}{12} = \frac{9 : 3}{12 : 3} = \frac{3}{4}`,
        say: "Simplificamos la segunda entre 3, su m.c.d.",
      },
      {
        say: "Lo comprobamos en el dibujo: las dos pintan el mismo trozo, 3/4.",
        fig: { from: 1 },
      },
    ],
    answer: "Sí: las dos valen 3/4",
  },
  {
    title: "Ordenar fracciones",
    level: "reto",
    lesson: 4,
    statement: String.raw`Ordena de menor a mayor: $$\frac{2}{3} \qquad \frac{3}{5} \qquad \frac{7}{10}$$`,
    steps: [
      {
        tex: String.raw`\text{m.c.m.}(3,\,5,\,10) = 30`,
        say: "Buscamos un denominador común para tener trozos del mismo tamaño.",
      },
      {
        tex: String.raw`\frac{2}{3} = \frac{20}{30} \qquad \frac{3}{5} = \frac{18}{30} \qquad \frac{7}{10} = \frac{21}{30}`,
        say: "Multiplicamos arriba y abajo por lo que falta hasta 30: por 10, por 6 y por 3.",
      },
      {
        tex: String.raw`\frac{18}{30} < \frac{20}{30} < \frac{21}{30}`,
        say: "Comparamos los numeradores: con el mismo denominador, es mayor la que tiene más trozos.",
        fig: { from: 1 },
      },
    ],
    answer: "3/5 < 2/3 < 7/10",
  },
  {
    title: "¿Cómo vienen a clase?",
    level: "reto",
    lesson: 5,
    datos: true,
    statement: String.raw`En una clase de 30 alumnos, $\frac{2}{5}$ vienen en autobús, $\frac{1}{3}$ andando y el resto en bici. ¿Cuántos vienen en bici? ¿Qué fracción de la clase son?`,
    steps: [
      {
        tex: String.raw`\frac{2}{5} \text{ de } 30 = \frac{2 \cdot 30}{5} = 12`,
        say: "Calculamos los que vienen en autobús: 30 entre 5 son 6, y dos veces 6, 12.",
      },
      {
        tex: String.raw`\frac{1}{3} \text{ de } 30 = 10`,
        say: "Calculamos los que vienen andando: un tercio de 30.",
      },
      {
        tex: String.raw`30 - 12 - 10 = 8`,
        say: "Restamos para saber los que vienen en bici.",
        fig: { from: 0 },
      },
      {
        tex: String.raw`\frac{8}{30} = \frac{8 : 2}{30 : 2} = \frac{4}{15}`,
        say: "Escribimos la fracción, 8 de 30, y la simplificamos entre 2.",
      },
    ],
    answer: "8 en bici: 4/15 de la clase",
  },
];

const PAPER = "#fffef7";

/** Tableta de 3 × 4 onzas: primero las que come Ana y después las que quedan. */
function Tableta({ beat }: { beat: number }) {
  const eaten = Math.round(useTween(beat >= 2 ? 5 : 0, beat, 900));
  const left = Math.round(useTween(beat >= 3 ? 7 : 0, beat, 900));
  const x0 = 120,
    y0 = 40,
    w = 60,
    h = 52;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tableta de chocolate de 12 onzas">
      <rect x={x0 - 8} y={y0 - 8} width={4 * w + 16} height={3 * h + 16} rx={8} fill="#7a4a2b" />
      {Array.from({ length: 12 }, (_, i) => {
        const fill = i < eaten ? `${C.secant}cc` : i >= 12 - left ? `${C.tangent}99` : "#a8714a";
        return (
          <rect
            key={i}
            x={x0 + (i % 4) * w + 3}
            y={y0 + Math.floor(i / 4) * h + 3}
            width={w - 6}
            height={h - 6}
            rx={4}
            fill={fill}
            stroke="#5c341c"
            strokeWidth={1.2}
          />
        );
      })}
      <Show at={1} beat={beat}>
        <text x={240} y={240} textAnchor="middle" fontSize={16} fill={C.ink}>
          12 onzas iguales
        </text>
      </Show>
      <Show at={2} beat={beat}>
        <text x={110} y={280} fontSize={18} fontWeight={600} fill={C.secant}>
          Ana: 5/12
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={280} y={280} fontSize={18} fontWeight={600} fill={C.tangent}>
          Quedan: 7/12
        </text>
      </Show>
      <Show at={4} beat={beat}>
        <text x={240} y={310} textAnchor="middle" fontSize={15} fill={C.ink}>
          5/12 + 7/12 = 12/12 = 1 tableta
        </text>
      </Show>
    </svg>
  );
}

/** 20 € en una barra: se parte en cuartos y se toman tres. */
function Dinero({ beat }: { beat: number }) {
  const x = 60,
    y = 120,
    w = 360,
    h = 56;
  const taken = useTween(beat >= 2 ? 3 : 0, beat, 900);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cuartos de veinte euros">
      <text x={x + w / 2} y={y - 22} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.ink}>
        20 €
      </text>
      <rect x={x} y={y} width={(w / 4) * taken} height={h} fill={`${C.curve}55`} />
      <FractionBar x={x} y={y} w={w} h={h} d={beat >= 1 ? 4 : 1} n={0} color={C.curve} />
      <Show at={1} beat={beat}>
        {[0, 1, 2, 3].map((k) => (
          <text key={k} x={x + (k + 0.5) * (w / 4)} y={y + h / 2 + 6} textAnchor="middle" fontSize={16} fill={C.ink}>
            5 €
          </text>
        ))}
      </Show>
      <Show at={3} beat={beat}>
        <path
          d={`M${x},${y + h + 12} q0,12 12,12 h${(3 * w) / 8 - 24} q12,0 12,12 q0,-12 12,-12 h${(3 * w) / 8 - 24} q12,0 12,-12`}
          fill="none"
          stroke={C.tangent}
          strokeWidth={2}
        />
        <text x={x + (3 * w) / 8} y={y + h + 60} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.tangent}>
          3/4 de 20 € = 15 €
        </text>
      </Show>
    </svg>
  );
}

/** 7/4 en barras de cuartos alineadas con la recta; el punto viaja hasta 1,75. */
function RectaDecimal({ beat }: { beat: number }) {
  const second = useTween(beat >= 1 ? 3 : 0, beat, 900);
  const point = useTween(beat >= 3 ? 1.75 : 0, beat, 1200);
  return (
    <NumberLine label="7/4 en la recta numérica" min={0} max={2} tick={0.25} every={4} height={300} y={230}>
      {(line) => {
        const u = line.x(1) - line.x(0);
        return (
          <>
            <Show at={1} beat={beat}>
              <FractionBar x={line.x(0)} y={90} w={u} h={40} d={4} n={4} color={C.curve} />
              <rect x={line.x(1)} y={90} width={(u / 4) * second} height={40} fill={`${C.curve}66`} />
              <FractionBar x={line.x(1)} y={90} w={u} h={40} d={4} n={0} color={C.curve} />
              <text x={line.x(0.5)} y={78} textAnchor="middle" fontSize={15} fill={C.curve}>
                4/4 = 1
              </text>
              <text x={line.x(1.375)} y={78} textAnchor="middle" fontSize={15} fill={C.curve}>
                3/4
              </text>
            </Show>
            <Show at={2} beat={beat}>
              <text x={240} y={40} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.secant}>
                7 : 4 = 1,75
              </text>
            </Show>
            <Show at={3} beat={beat}>
              <line x1={line.x(1.75)} x2={line.x(1.75)} y1={134} y2={line.y} stroke={C.tangent} strokeDasharray="5 4" />
              <Mark line={line} at={point} label={point > 1.74 ? "7/4 = 1,75" : undefined} color={C.tangent} above={false} />
            </Show>
          </>
        );
      }}
    </NumberLine>
  );
}

/** 6/8 y 9/12 en barras iguales: colorean lo mismo, 3/4. */
function Equivalentes({ beat }: { beat: number }) {
  const x = 100,
    w = 320,
    h = 44;
  const top = useTween(beat >= 2 ? 6 / 8 : 0, beat, 900);
  const bottom = useTween(beat >= 3 ? 9 / 12 : 0, beat, 900);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis octavos y nueve doceavos">
      <rect x={x} y={70} width={w * top} height={h} fill={`${C.curve}66`} />
      <FractionBar x={x} y={70} w={w} h={h} d={8} n={0} color={C.curve} />
      <text x={x - 16} y={98} textAnchor="end" fontSize={18} fontWeight={600} fill={C.curve}>
        6/8
      </text>
      <rect x={x} y={170} width={w * bottom} height={h} fill={`${C.secant}66`} />
      <FractionBar x={x} y={170} w={w} h={h} d={12} n={0} color={C.secant} />
      <text x={x - 16} y={198} textAnchor="end" fontSize={18} fontWeight={600} fill={C.secant}>
        9/12
      </text>
      <Show at={1} beat={beat}>
        <text x={240} y={36} textAnchor="middle" fontSize={16} fill={C.ink}>
          6 · 12 = 72 = 8 · 9
        </text>
      </Show>
      <Show at={4} beat={beat}>
        <line x1={x + w * 0.75} x2={x + w * 0.75} y1={56} y2={232} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="6 4" />
        <text x={x + w * 0.75} y={262} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.tangent}>
          3/4
        </text>
      </Show>
    </svg>
  );
}

/** Tres barras de la misma unidad; al pasar a treintavos se ve cuál llega más lejos. */
function Ordenar({ beat }: { beat: number }) {
  const x = 110,
    w = 300,
    h = 40;
  const fill = useTween(beat >= 2 ? 1 : 0, beat, 1000);
  const rows = [
    { label: "2/3", d: 3, v: 20 / 30, y: 40, color: C.curve, rank: "2.º" },
    { label: "3/5", d: 5, v: 18 / 30, y: 130, color: C.secant, rank: "1.º" },
    { label: "7/10", d: 10, v: 21 / 30, y: 220, color: C.point, rank: "3.º" },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos tercios, tres quintos y siete décimos">
      {rows.map((r) => (
        <g key={r.label}>
          <rect x={x} y={r.y} width={w * r.v * fill} height={h} fill={`${r.color}66`} />
          <FractionBar x={x} y={r.y} w={w} h={h} d={r.d} n={0} color={r.color} />
          <text x={x - 14} y={r.y + 27} textAnchor="end" fontSize={18} fontWeight={600} fill={r.color}>
            {r.label}
          </text>
          <Show at={1} beat={beat}>
            {Array.from({ length: 29 }, (_, k) => (
              <line
                key={k}
                x1={x + ((k + 1) * w) / 30}
                x2={x + ((k + 1) * w) / 30}
                y1={r.y + h - 8}
                y2={r.y + h}
                stroke={r.color}
                strokeWidth={0.8}
              />
            ))}
          </Show>
          <Show at={2} beat={beat}>
            <text x={x + w * r.v} y={r.y + h + 18} textAnchor="middle" fontSize={14} fill={r.color}>
              {Math.round(r.v * 30)}/30
            </text>
          </Show>
          <Show at={3} beat={beat}>
            <text x={x + w + 14} y={r.y + 27} fontSize={18} fontWeight={600} fill={C.tangent}>
              {r.rank}
            </text>
          </Show>
        </g>
      ))}
    </svg>
  );
}

/** 30 alumnos: se colorean los del autobús, los que andan y, al final, los de bici. */
function Clase({ beat }: { beat: number }) {
  const bus = Math.round(useTween(beat >= 1 ? 12 : 0, beat, 1000));
  const walk = Math.round(useTween(beat >= 2 ? 10 : 0, beat, 1000));
  const bike = Math.round(useTween(beat >= 3 ? 8 : 0, beat, 1000));
  const colorOf = (i: number) =>
    i < bus ? C.curve : i >= 12 && i < 12 + walk ? C.secant : i >= 22 && i < 22 + bike ? C.tangent : null;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Clase de 30 alumnos">
      {Array.from({ length: 30 }, (_, i) => {
        const cx = 60 + (i % 10) * 40,
          cy = 60 + Math.floor(i / 10) * 50;
        const color = colorOf(i);
        return (
          <g key={i}>
            <circle cx={cx} cy={cy - 8} r={7} fill={color ? `${color}aa` : PAPER} stroke={color ?? C.muted} strokeWidth={1.4} />
            <path
              d={`M${cx - 11},${cy + 16} q0,-14 11,-14 q11,0 11,14 z`}
              fill={color ? `${color}aa` : PAPER}
              stroke={color ?? C.muted}
              strokeWidth={1.4}
            />
          </g>
        );
      })}
      <Show at={1} beat={beat}>
        <text x={60} y={226} fontSize={16} fontWeight={600} fill={C.curve}>
          Autobús: 12
        </text>
      </Show>
      <Show at={2} beat={beat}>
        <text x={200} y={226} fontSize={16} fontWeight={600} fill={C.secant}>
          Andando: 10
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={340} y={226} fontSize={16} fontWeight={600} fill={C.tangent}>
          Bici: 8
        </text>
      </Show>
      <Show at={4} beat={beat}>
        <text x={240} y={276} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.tangent}>
          8/30 = 4/15 de la clase
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: ExerciseFigure[] = [Tableta, Dinero, RectaDecimal, Equivalentes, Ordenar, Clase];

export default function FraccionesEjercicios() {
  return (
    <ExerciseNotebook id="e1e-fracciones" title="Las fracciones" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FRACCIONES_EJERCICIOS };
