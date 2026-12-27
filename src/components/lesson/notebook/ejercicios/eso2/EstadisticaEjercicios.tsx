"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 12 Estadística: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tipos de variables",
    level: "basico",
    lesson: 1,
    statement: (
      <p>
        En una encuesta a los alumnos de un instituto se pregunta el color favorito, el número de hermanos y la altura. Clasifica
        cada variable.
      </p>
    ),
    steps: [
      { say: "Clasificamos el color: no se mide con números, así que es cualitativa." },
      { say: "Clasificamos los hermanos: se cuentan, así que es cuantitativa discreta." },
      { say: "Clasificamos la altura: se mide y toma cualquier valor, así que es cuantitativa continua." },
    ],
    answer: "Color: cualitativa; hermanos: cuantitativa discreta; altura: cuantitativa continua",
  },
  {
    title: "Media, mediana y moda",
    level: "basico",
    lesson: 3,
    statement: <p>Las notas de Lucía en siete exámenes son 5, 7, 6, 9, 7, 4 y 8. Calcula la media, la mediana y la moda.</p>,
    steps: [
      { tex: String.raw`4 \quad 5 \quad 6 \quad 7 \quad 7 \quad 8 \quad 9`, say: "Ordenamos las notas.", fig: { from: 0 } },
      { tex: String.raw`\text{Me} = 7 \qquad \text{Mo} = 7`, say: "Buscamos la mediana, la del centro, y la moda, la que más se repite." },
      { tex: String.raw`\bar{x} = \frac{46}{7} \approx 6{,}57`, say: "Calculamos la media: sumamos las siete notas y dividimos entre 7." },
    ],
    answer: "Media 6,57 (redondeada); mediana 7; moda 7",
    answerTex: String.raw`\bar{x} \approx 6{,}57 \qquad \text{Me} = 7 \qquad \text{Mo} = 7`,
  },
  {
    title: "Tabla de doble entrada",
    level: "basico",
    lesson: 1,
    statement: "En una clase de 30 alumnos hay 17 chicas. En total, 14 llevan gafas, y de ellas 6 son chicas. ¿Cuántos chicos no llevan gafas?",
    steps: [
      { tex: String.raw`\text{chicos: } 30 - 17 = 13`, say: "Hacemos una tabla con chicas y chicos en las filas, y gafas y sin gafas en las columnas. Empezamos por el total de chicos." },
      { tex: String.raw`\text{chicos con gafas: } 14 - 6 = 8`, say: "De los 14 con gafas, 6 son chicas: el resto son chicos." },
      { tex: String.raw`\text{chicos sin gafas: } 13 - 8 = 5`, say: "Restamos a los chicos los que llevan gafas." },
    ],
    answer: "5 chicos no llevan gafas",
  },
  {
    title: "Los ángulos de los sectores",
    level: "basico",
    lesson: 2,
    statement: "En clase de Música, 7 alumnos eligen flauta, 8 clarinete, 9 piano y 12 guitarra. ¿Qué ángulo corresponde a cada instrumento en un diagrama de sectores? ¿Hay alguno que elija exactamente el 25 %?",
    steps: [
      { tex: String.raw`7 + 8 + 9 + 12 = 36`, say: "Contamos el total de alumnos." },
      { tex: String.raw`360^\circ : 36 = 10^\circ`, say: "El círculo entero son 360°: a cada alumno le tocan 10°." },
      { tex: String.raw`70^\circ \quad 80^\circ \quad 90^\circ \quad 120^\circ`, say: "Multiplicamos por los alumnos de cada instrumento." },
      { tex: String.raw`25\,\% \text{ de } 36 = 9`, say: "El 25 % es un cuarto de la clase: el piano, con 90°, un ángulo recto." },
    ],
    answer: "Flauta 70°, clarinete 80°, piano 90° y guitarra 120°; el piano es el 25 %",
  },
  {
    title: "Media con una tabla de frecuencias",
    level: "medio",
    lesson: 3,
    statement: (
      <p>
        Se pregunta a 20 alumnos cuántos hermanos tienen. 3 tienen 0; 8 tienen 1; 6 tienen 2, y 3 tienen 3. Calcula la media.
      </p>
    ),
    datos: true,
    steps: [
      { tex: String.raw`0 \cdot 3 + 1 \cdot 8 + 2 \cdot 6 + 3 \cdot 3`, say: "Sumamos cada valor tantas veces como se repite." },
      { tex: String.raw`0 + 8 + 12 + 9 = 29`, say: "Obtenemos el total de hermanos." },
      { tex: String.raw`\bar{x} = \frac{29}{20} = 1{,}45`, say: "Lo repartimos entre los 20 alumnos.", fig: { from: 0 } },
    ],
    answer: "La media es 1,45 hermanos",
  },
  {
    title: "Rango y desviación media",
    level: "medio",
    lesson: 4,
    statement: <p>Calcula el rango y la desviación media de los datos 2, 4, 6, 8 y 10.</p>,
    steps: [
      { tex: String.raw`\text{rango} = 10 - 2 = 8`, say: "Calculamos el rango: el mayor menos el menor." },
      { tex: String.raw`\bar{x} = \frac{30}{5} = 6`, say: "Calculamos la media." },
      { tex: String.raw`4 \quad 2 \quad 0 \quad 2 \quad 4`, say: "Calculamos la distancia de cada dato a la media, sin signo.", fig: { from: 0 } },
      { tex: String.raw`\text{DM} = \frac{4 + 2 + 0 + 2 + 4}{5} = \frac{12}{5} = 2{,}4`, say: "Hacemos la media de esas distancias." },
    ],
    answer: "Rango 8; desviación media 2,4",
  },
  {
    title: "Media, mediana, moda y desviación",
    level: "medio",
    lesson: 4,
    statement: "Halla la media, la mediana, la moda y la desviación media de: $$10,\ 12,\ 19,\ 15,\ 8,\ 10,\ 10$$",
    steps: [
      { tex: String.raw`\bar{x} = \frac{10 + 12 + 19 + 15 + 8 + 10 + 10}{7} = \frac{84}{7} = 12`, say: "Sumamos los 7 datos y dividimos entre 7." },
      { tex: String.raw`8,\ 10,\ 10,\ \mathbf{10},\ 12,\ 15,\ 19`, say: "Los ordenamos: el del centro, el cuarto, es la mediana. El que más se repite es la moda." },
      { tex: String.raw`4 + 2 + 2 + 2 + 0 + 3 + 7 = 20`, say: "Sumamos las distancias de cada dato a la media, sin signo." },
      { tex: String.raw`DM = \frac{20}{7} \approx 2{,}86`, say: "Dividimos entre el número de datos." },
    ],
    answer: "Media 12, mediana 10, moda 10 y desviación media 2,86 (aproximada)",
  },
  {
    title: "Diagrama de sectores",
    level: "reto",
    lesson: 2,
    statement: (
      <p>
        De 40 alumnos, 14 prefieren fútbol, 10 baloncesto, 6 natación y 10 otros deportes. ¿Qué ángulo le corresponde a cada
        sector?
      </p>
    ),
    steps: [
      { tex: String.raw`\frac{360^{\circ}}{40} = 9^{\circ}`, say: "Repartimos el círculo entre los 40 alumnos: 9 grados a cada uno." },
      { tex: String.raw`14 \cdot 9 = 126^{\circ} \qquad 10 \cdot 9 = 90^{\circ}`, say: "Calculamos el ángulo de fútbol y el de baloncesto y otros." },
      { tex: String.raw`6 \cdot 9 = 54^{\circ}`, say: "Calculamos el de natación.", fig: { from: 0 } },
      { tex: String.raw`126 + 90 + 54 + 90 = 360`, say: "Comprobamos que cierran el círculo." },
    ],
    answer: "Fútbol 126°, baloncesto 90°, natación 54° y otros 90°",
  },
  {
    title: "Cuartiles y diagrama de caja",
    level: "reto",
    lesson: 5,
    statement: <p>Calcula los cuartiles de los datos 1, 3, 4, 6, 7, 8, 10, 12, 15 y dibuja el diagrama de caja.</p>,
    steps: [
      { tex: String.raw`\text{Me} = Q_2 = 7`, say: "Buscamos la mediana: hay 9 datos ordenados, así que es el quinto." },
      { tex: String.raw`Q_1 = \frac{3 + 4}{2} = 3{,}5`, say: "Calculamos Q1, la mediana de la mitad de abajo: 1, 3, 4, 6." },
      { tex: String.raw`Q_3 = \frac{10 + 12}{2} = 11`, say: "Calculamos Q3, la mediana de la mitad de arriba: 8, 10, 12, 15." },
      { say: "Dibujamos la caja de Q1 a Q3 con una raya en la mediana, y los bigotes hasta el mínimo y el máximo.", fig: { from: 0 } },
    ],
    answer: "Q1 = 3,5; Q2 = 7; Q3 = 11",
    answerTex: String.raw`Q_1 = 3{,}5 \qquad Q_2 = 7 \qquad Q_3 = 11`,
  },
  {
    title: "Media, mediana y asimetría",
    level: "reto",
    lesson: 3,
    statement: "Compara la media y la mediana de estos datos y explica qué te dice sobre la forma de la distribución: $$1,\ 2,\ 3,\ 4,\ 6,\ 8,\ 8,\ 8,\ 8,\ 9,\ 9,\ 9$$",
    steps: [
      { tex: String.raw`\bar{x} = \frac{75}{12} = 6{,}25`, say: "Sumamos los 12 datos y dividimos entre 12." },
      { tex: String.raw`Me = \frac{8 + 8}{2} = 8`, say: "Hay 12 datos, un número par: la mediana es la media de los dos centrales, el sexto y el séptimo." },
      { tex: String.raw`\bar{x} = 6{,}25 < 8 = Me`, say: "La media queda por debajo de la mediana." },
      { say: "La mayoría de datos está arriba, entre 8 y 9, y unos pocos datos bajos (1, 2, 3, 4) arrastran la media hacia abajo: la cola está a la izquierda." },
    ],
    answer: "Media 6,25 y mediana 8: asimétrica, con la cola a la izquierda",
  },
];

/** Las siete notas como fichas que se ordenan. */
function Notas({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const raw = [5, 7, 6, 9, 7, 4, 8];
  const order = raw.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i);
  const pos = new Map(order.map((o, j) => [o.i, j]));
  return (
    <svg className="nb-graph" viewBox="0 0 480 160" role="img" aria-label="Notas ordenadas">
      {raw.map((v, i) => {
        const x = 50 + (i + (pos.get(i)! - i) * k) * 60;
        const center = pos.get(i) === 3 && k > 0.99;
        return (
          <g key={i}>
            <rect x={x - 22} y={50} width={44} height={50} rx={6} fill={center ? `${C.derivative}33` : `${C.curve}22`} stroke={center ? C.derivative : C.curve} strokeWidth={2} />
            <text x={x} y={83} textAnchor="middle" fontSize={22} fill={C.ink}>
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Diagrama de barras de los hermanos, con la media marcada. */
function Barras({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const f = [3, 8, 6, 3];
  const x0 = 80,
    by = 240,
    u = 22,
    gap = 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Diagrama de barras del número de hermanos">
      <line x1={x0 - 20} x2={x0 + 4 * gap} y1={by} y2={by} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x0 - 20} x2={x0 - 20} y1={by} y2={by - 9 * u} stroke={C.ink} strokeWidth={1.6} />
      {f.map((n, v) => (
        <g key={v}>
          <rect x={x0 + v * gap - 18} y={by - n * u} width={36} height={n * u} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.6} />
          <text x={x0 + v * gap} y={by + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
            {v}
          </text>
          <text x={x0 + v * gap} y={by - n * u - 8} textAnchor="middle" fontSize={14} fill={C.curve}>
            {n}
          </text>
        </g>
      ))}
      <g opacity={k}>
        <line x1={x0 + 1.45 * gap} x2={x0 + 1.45 * gap} y1={by + 4} y2={by - 9 * u} stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
        <text x={x0 + 1.45 * gap + 6} y={by - 9 * u + 6} fontSize={15} fill={C.derivative}>
          media 1,45
        </text>
      </g>
    </svg>
  );
}

/** Los datos sobre la recta con su distancia a la media. */
function Distancias({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const data = [2, 4, 6, 8, 10];
  return (
    <NumberLine label="Distancias a la media" min={0} max={12} tick={1} every={2} height={200} y={130}>
      {(line) => (
        <>
          {data.map((v) => (
            <Mark key={v} line={line} at={v} color={C.curve} />
          ))}
          <Show at={2} beat={beat}>
            <line x1={line.x(6)} x2={line.x(6)} y1={line.y - 80} y2={line.y + 10} stroke={C.derivative} strokeDasharray="5 4" />
            <text x={line.x(6)} y={line.y - 86} textAnchor="middle" fontSize={14} fill={C.derivative}>
              media
            </text>
          </Show>
          <g opacity={k}>
            {data
              .filter((v) => v !== 6)
              .map((v, i) => {
                const y = line.y - 22 - (Math.abs(v - 6) === 4 ? 30 : 0) - (i % 2) * 4;
                return (
                  <g key={v}>
                    <line x1={line.x(v)} x2={line.x(6)} y1={y} y2={y} stroke={C.secant} strokeWidth={2.4} />
                    <text x={(line.x(v) + line.x(6)) / 2} y={y - 6} textAnchor="middle" fontSize={14} fill={C.secant}>
                      {Math.abs(v - 6)}
                    </text>
                  </g>
                );
              })}
          </g>
        </>
      )}
    </NumberLine>
  );
}

/** Diagrama de sectores que se va rellenando. */
function Sectores({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  const parts: [string, number, string][] = [
    ["fútbol", 126, C.curve],
    ["baloncesto", 90, C.secant],
    ["natación", 54, C.tangent],
    ["otros", 90, C.point],
  ];
  const cx = 220,
    cy = 150,
    r = 110;
  const pt = (deg: number, rr = r) => [cx + rr * Math.cos(((deg - 90) * Math.PI) / 180), cy + rr * Math.sin(((deg - 90) * Math.PI) / 180)];
  let start = 0;
  const limit = 360 * k;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Diagrama de sectores de deportes">
      <circle cx={cx} cy={cy} r={r} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {parts.map(([name, deg, color]) => {
        const a0 = start;
        start += deg;
        const a1 = Math.min(start, limit);
        if (a1 <= a0) return null;
        const [x0, y0] = pt(a0),
          [x1, y1] = pt(a1);
        const [lx, ly] = pt((a0 + a0 + deg) / 2, r + 26);
        return (
          <g key={name}>
            <path d={`M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1},${y1} Z`} fill={`${color}55`} stroke={color} strokeWidth={1.8} />
            {a1 >= a0 + deg - 0.01 && (
              <text x={lx} y={ly! + 5} textAnchor={lx! < cx ? "end" : "start"} fontSize={15} fill={color}>
                {`${name} ${deg}°`}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Diagrama de caja sobre la recta. */
function Caja({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  const data = [1, 3, 4, 6, 7, 8, 10, 12, 15];
  return (
    <NumberLine label="Diagrama de caja" min={0} max={16} tick={1} every={2} height={220} y={170}>
      {(line) => (
        <>
          {data.map((v) => (
            <Mark key={v} line={line} at={v} color={C.muted} />
          ))}
          <g opacity={k}>
            <line x1={line.x(1)} x2={line.x(3.5)} y1={90} y2={90} stroke={C.ink} strokeWidth={2} />
            <line x1={line.x(11)} x2={line.x(15)} y1={90} y2={90} stroke={C.ink} strokeWidth={2} />
            <line x1={line.x(1)} x2={line.x(1)} y1={78} y2={102} stroke={C.ink} strokeWidth={2} />
            <line x1={line.x(15)} x2={line.x(15)} y1={78} y2={102} stroke={C.ink} strokeWidth={2} />
            <rect x={line.x(3.5)} y={66} width={line.x(11) - line.x(3.5)} height={48} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.2} />
            <line x1={line.x(7)} x2={line.x(7)} y1={66} y2={114} stroke={C.derivative} strokeWidth={3} />
            {(
              [
                [3.5, "Q1"],
                [7, "Me"],
                [11, "Q3"],
              ] as const
            ).map(([v, t]) => (
              <text key={t} x={line.x(v)} y={56} textAnchor="middle" fontSize={14} fill={t === "Me" ? C.derivative : C.curve}>
                {t}
              </text>
            ))}
          </g>
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Notas,
  null,
  null,
  Barras,
  Distancias,
  null,
  Sectores,
  Caja,
  null,
];

export default function EstadisticaEjercicios() {
  return <ExerciseNotebook id="e2e-estadistica" title="Estadística" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ESTADISTICA2_EJERCICIOS };
