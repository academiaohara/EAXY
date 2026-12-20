"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Ejes } from "../ejes";

/** 3.º ESO · 09 Problemas métricos en el plano: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "La diagonal del rectángulo",
    level: "basico",
    lesson: 2,
    statement: <p>Calcula la diagonal de un rectángulo de 9 cm por 12 cm.</p>,
    datos: true,
    steps: [
      { say: "Vemos la diagonal como la hipotenusa de un triángulo rectángulo." },
      { tex: String.raw`d^2 = 9^2 + 12^2 = 81 + 144 = 225`, say: "Aplicamos Pitágoras con los dos lados." },
      { tex: String.raw`d = \sqrt{225} = 15`, say: "Hacemos la raíz.", fig: { from: 0 } },
    ],
    answer: "La diagonal mide 15 cm",
  },
  {
    title: "Triángulo equilátero",
    level: "basico",
    lesson: 2,
    statement: <p>Calcula la altura y el área de un triángulo equilátero de 10 cm de lado.</p>,
    datos: true,
    steps: [
      { say: "Trazamos la altura: cae en el punto medio y forma un triángulo rectángulo de hipotenusa 10 y cateto 5." },
      { tex: String.raw`h = \sqrt{10^2 - 5^2} = \sqrt{75} \approx 8{,}66`, say: "Aplicamos Pitágoras y redondeamos.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{10 \cdot 8{,}66}{2} = 43{,}30`, say: "Calculamos el área: base por altura entre dos." },
    ],
    answer: "Altura de unos 8,66 cm y área de unos 43,30 cm²",
    answerTex: String.raw`h \approx 8{,}66\ \text{cm} \qquad A \approx 43{,}30\ \text{cm}^2`,
  },
  {
    title: "Del lado y la diagonal al área",
    level: "basico",
    lesson: 2,
    statement: "La diagonal de un rectángulo mide 29 cm y uno de sus lados, 20 cm. Calcula su perímetro y su área.",
    steps: [
      { tex: String.raw`b = \sqrt{29^2 - 20^2} = \sqrt{841 - 400} = \sqrt{441} = 21`, say: "La diagonal es la hipotenusa: despejamos el otro lado con Pitágoras." },
      { tex: String.raw`P = 2 \cdot 20 + 2 \cdot 21 = 82 \text{ cm}`, say: "Sumamos los cuatro lados." },
      { tex: String.raw`A = 20 \cdot 21 = 420 \text{ cm}^2`, say: "Multiplicamos base por altura." },
    ],
    answer: "Perímetro 82 cm y área 420 cm²",
  },
  {
    title: "¿Rectángulo, acutángulo u obtusángulo?",
    level: "basico",
    lesson: 2,
    statement: "Clasifica según sus ángulos los triángulos de lados: a) 12, 14 y 19 m; b) 9, 40 y 41 m; c) 10, 12 y 15 m.",
    steps: [
      { tex: String.raw`\text{a) } 12^2 + 14^2 = 340 < 19^2 = 361`, say: "Comparamos el cuadrado del lado mayor con la suma de los otros dos: si es mayor, el triángulo es obtusángulo." },
      { tex: String.raw`\text{b) } 9^2 + 40^2 = 1\,681 = 41^2`, say: "Si coinciden, se cumple Pitágoras: es rectángulo." },
      { tex: String.raw`\text{c) } 10^2 + 12^2 = 244 > 15^2 = 225`, say: "Si el lado mayor al cuadrado es menor, es acutángulo." },
    ],
    answer: "a) obtusángulo; b) rectángulo; c) acutángulo",
  },
  {
    title: "¿Está en la mediatriz?",
    level: "medio",
    lesson: 3,
    statement: "Dados $A(0, 0)$ y $B(6, 0)$, ¿está el punto $P(3, 4)$ en la mediatriz del segmento $AB$?",
    steps: [
      { say: "Recordamos que la mediatriz reúne los puntos que están a la misma distancia de A y de B." },
      { tex: String.raw`PA = \sqrt{3^2 + 4^2} = 5`, say: "Calculamos la distancia de P a A." },
      { tex: String.raw`PB = \sqrt{(6 - 3)^2 + 4^2} = 5`, say: "Calculamos la distancia de P a B: son iguales.", fig: { from: 0 } },
    ],
    answer: "Sí: P está a 5 unidades de A y de B",
  },
  {
    title: "Área del trapecio isósceles",
    level: "medio",
    lesson: 5,
    statement: <p>Un trapecio isósceles tiene bases de 12 cm y 6 cm, y los lados iguales miden 5 cm. Calcula su área.</p>,
    datos: true,
    steps: [
      { tex: String.raw`\frac{12 - 6}{2} = 3`, say: "Bajamos las alturas: a cada lado sobra un trozo de base de 3 cm." },
      { tex: String.raw`h = \sqrt{5^2 - 3^2} = 4`, say: "Calculamos la altura, que es el otro cateto.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{(12 + 6) \cdot 4}{2} = 36`, say: "Calculamos el área: media de las bases por la altura." },
    ],
    answer: "El área es 36 cm²",
  },
  {
    title: "Área del hexágono regular",
    level: "medio",
    lesson: 7,
    statement: "Calcula la apotema y el área de un hexágono regular de 8 cm de lado.",
    steps: [
      { tex: String.raw`r = l = 8 \text{ cm}`, say: "En el hexágono regular, el radio mide lo mismo que el lado: está formado por seis triángulos equiláteros." },
      { tex: String.raw`a = \sqrt{8^2 - 4^2} = \sqrt{48} \approx 6{,}93 \text{ cm}`, say: "La apotema, el radio y medio lado forman un triángulo rectángulo." },
      { tex: String.raw`A = \frac{P \cdot a}{2} = \frac{48 \cdot 6{,}93}{2} \approx 166{,}3 \text{ cm}^2`, say: "Multiplicamos perímetro por apotema y dividimos entre 2." },
    ],
    answer: "Apotema de unos 6,93 cm y área de unos 166,3 cm²",
  },
  {
    title: "La suma de distancias es 20",
    level: "medio",
    lesson: 4,
    statement: "¿Cuál es el lugar geométrico de los puntos cuya suma de distancias a dos puntos fijos es 20 cm? Si los dos puntos están a 12 cm uno del otro, ¿cuánto miden sus ejes?",
    steps: [
      { say: "Reconocemos la definición de elipse: la suma de distancias a los focos es constante." },
      { tex: String.raw`2a = 20 \;\Rightarrow\; a = 10 \qquad 2c = 12 \;\Rightarrow\; c = 6`, say: "La suma es el eje mayor; la distancia entre los focos es la distancia focal." },
      { tex: String.raw`b = \sqrt{a^2 - c^2} = \sqrt{100 - 36} = 8`, say: "Desde un extremo del eje menor, cada foco está a a = 10: sale un triángulo rectángulo." },
    ],
    answer: "Una elipse de focos esos dos puntos; eje mayor 20 cm y eje menor 16 cm",
  },
  {
    title: "Corona circular",
    level: "reto",
    lesson: 9,
    statement: <p>Calcula el área de la corona circular comprendida entre dos circunferencias concéntricas de radios 5 cm y 3 cm.</p>,
    steps: [
      { tex: String.raw`A = \pi R^2 - \pi r^2`, say: "Restamos el círculo pequeño al grande." },
      { tex: String.raw`A = \pi\,(25 - 9) = 16\pi`, say: "Sacamos pi factor común.", fig: { from: 0 } },
      { tex: String.raw`16\pi \approx 50{,}27`, say: "Redondeamos a las centésimas." },
    ],
    answer: "El área es 16π cm², unos 50,27 cm²",
    answerTex: String.raw`A = 16\pi \approx 50{,}27\ \text{cm}^2`,
  },
  {
    title: "Sector circular",
    level: "reto",
    lesson: 9,
    statement: <p>Un sector circular tiene 6 cm de radio y 60° de amplitud. Calcula su área y la longitud de su arco.</p>,
    steps: [
      { tex: String.raw`\frac{60}{360} = \frac{1}{6}`, say: "Calculamos qué parte del círculo es el sector: la sexta parte.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{\pi \cdot 6^2}{6} = 6\pi \approx 18{,}85`, say: "Tomamos la sexta parte del área." },
      { tex: String.raw`L = \frac{2\pi \cdot 6}{6} = 2\pi \approx 6{,}28`, say: "Tomamos la sexta parte de la circunferencia." },
    ],
    answer: "Área 6π cm² y arco 2π cm",
    answerTex: String.raw`A = 6\pi \approx 18{,}85\ \text{cm}^2 \qquad L = 2\pi \approx 6{,}28\ \text{cm}`,
  },
  {
    title: "Herón y los catetos",
    level: "reto",
    lesson: 6,
    statement: "Comprueba que el triángulo de lados 15, 20 y 25 cm es rectángulo y calcula su área de dos formas: con los catetos y con la fórmula de Herón.",
    steps: [
      { tex: String.raw`15^2 + 20^2 = 225 + 400 = 625 = 25^2`, say: "Comprobamos Pitágoras: sí es rectángulo." },
      { tex: String.raw`A = \frac{15 \cdot 20}{2} = 150 \text{ cm}^2`, say: "Los catetos hacen de base y altura." },
      { tex: String.raw`s = \frac{15 + 20 + 25}{2} = 30`, say: "Para Herón calculamos el semiperímetro." },
      { tex: String.raw`A = \sqrt{30 \cdot 15 \cdot 10 \cdot 5} = \sqrt{22\,500} = 150 \text{ cm}^2`, say: "Multiplicamos el semiperímetro por lo que le falta a cada lado para llegar a él, y hacemos la raíz." },
    ],
    answer: "Es rectángulo; su área es 150 cm² por los dos caminos",
  },
  {
    title: "El rombo dentro de la elipse",
    level: "reto",
    lesson: 9,
    statement: "Un rombo tiene sus vértices en los extremos de los ejes de una elipse. Sus diagonales miden 20 cm y 12 cm. Halla el área de la parte de la elipse que queda fuera del rombo.",
    datos: true,
    steps: [
      { tex: String.raw`a = 10 \qquad b = 6`, say: "Las diagonales son los ejes de la elipse: los semiejes son sus mitades." },
      { tex: String.raw`A_{\text{elipse}} = \pi \cdot a \cdot b = 60\pi \approx 188{,}50 \text{ cm}^2`, say: "Calculamos el área de la elipse: pi por los dos semiejes.", fig: { from: 1 } },
      { tex: String.raw`A_{\text{rombo}} = \frac{20 \cdot 12}{2} = 120 \text{ cm}^2`, say: "Calculamos el área del rombo: diagonal por diagonal entre 2.", fig: { from: 2 } },
      { tex: String.raw`188{,}50 - 120 = 68{,}50 \text{ cm}^2`, say: "Restamos: lo que queda es la zona entre las dos figuras.", fig: { from: 3 } },
    ],
    answer: "Unos 68,50 cm²",
  },
];

function Diagonal({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 22,
    x0 = 100,
    y0 = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Rectángulo de 9 por 12 con su diagonal">
      <rect x={x0} y={y0} width={12 * u} height={9 * u} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <line x1={x0} y1={y0 + 9 * u} x2={x0 + 12 * u * k} y2={y0 + 9 * u - 9 * u * k} stroke={C.derivative} strokeWidth={3} />
      <text x={x0 + 6 * u} y={y0 + 9 * u + 22} textAnchor="middle" fontSize={16} fill={C.ink}>
        12
      </text>
      <text x={x0 - 10} y={y0 + 4.5 * u + 6} textAnchor="end" fontSize={16} fill={C.ink}>
        9
      </text>
      <Show at={3} beat={beat}>
        <text x={x0 + 6 * u - 14} y={y0 + 4.5 * u - 10} textAnchor="end" fontSize={18} fill={C.derivative}>
          15
        </text>
      </Show>
    </svg>
  );
}

function Equilatero({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 22,
    cx = 240,
    by = 250;
  const h = Math.sqrt(75) * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo equilátero de lado 10">
      <path d={`M${cx - 5 * u},${by} L${cx + 5 * u},${by} L${cx},${by - h} Z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <path d={`M${cx},${by} L${cx + 5 * u},${by} L${cx},${by - h} Z`} fill={`${C.secant}33`} opacity={k} />
      <line x1={cx} x2={cx} y1={by} y2={by - h * k} stroke={C.derivative} strokeWidth={3} strokeDasharray="6 4" />
      <text x={cx + 2.5 * u} y={by + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
        5
      </text>
      <text x={cx + 3 * u + 14} y={by - h / 2} fontSize={15} fill={C.ink}>
        10
      </text>
      <Show at={2} beat={beat}>
        <text x={cx - 8} y={by - h / 2} textAnchor="end" fontSize={16} fill={C.derivative}>
          h
        </text>
      </Show>
    </svg>
  );
}

function Mediatriz({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 40,
    ox = 100,
    oy = 230;
  const X = (v: number) => ox + v * u,
    Y = (v: number) => oy - v * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Mediatriz del segmento AB">
      <line x1={X(-1)} x2={X(7)} y1={Y(0)} y2={Y(0)} stroke={C.muted} />
      <line x1={X(3)} x2={X(3)} y1={Y(-0.8)} y2={Y(5)} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="7 5" />
      <line x1={X(0)} x2={X(6)} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={3} />
      <line x1={X(3)} y1={Y(4)} x2={X(0)} y2={Y(0)} stroke={C.curve} strokeWidth={2.2} opacity={beat >= 2 ? 1 : 0.2} />
      <line x1={X(3)} y1={Y(4)} x2={X(6)} y2={Y(0)} stroke={C.secant} strokeWidth={2.2} opacity={k} />
      {(
        [
          [0, 0, "A"],
          [6, 0, "B"],
          [3, 4, "P"],
        ] as const
      ).map(([x, y, t]) => (
        <g key={t}>
          <circle cx={X(x)} cy={Y(y)} r={6} fill={C.point} stroke="#fffef7" strokeWidth={2} />
          <text x={X(x) + 10} y={Y(y) - 8} fontSize={16} fill={C.point}>
            {t}
          </text>
        </g>
      ))}
      <text x={X(1.2)} y={Y(2.3)} textAnchor="end" fontSize={16} fill={C.curve}>
        5
      </text>
      <text x={X(4.8)} y={Y(2.3)} fontSize={16} fill={C.secant} opacity={k}>
        5
      </text>
    </svg>
  );
}

function Trapecio({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 28,
    x0 = 72,
    by = 230;
  const top = by - 4 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Trapecio isósceles de bases 12 y 6">
      <path d={`M${x0},${by} h${12 * u} l${-3 * u},${-4 * u} h${-6 * u} Z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <g opacity={beat >= 1 ? 1 : 0}>
        <line x1={x0 + 3 * u} x2={x0 + 3 * u} y1={by} y2={top} stroke={C.derivative} strokeDasharray="6 4" strokeWidth={2} />
        <line x1={x0 + 9 * u} x2={x0 + 9 * u} y1={by} y2={top} stroke={C.derivative} strokeDasharray="6 4" strokeWidth={2} />
        <text x={x0 + 1.5 * u} y={by + 20} textAnchor="middle" fontSize={15} fill={C.derivative}>
          3
        </text>
        <text x={x0 + 10.5 * u} y={by + 20} textAnchor="middle" fontSize={15} fill={C.derivative}>
          3
        </text>
      </g>
      <path d={`M${x0},${by} h${3 * u} v${-4 * u} Z`} fill={`${C.secant}44`} opacity={k} />
      <text x={x0 + 6 * u} y={by + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
        12
      </text>
      <text x={x0 + 6 * u} y={top - 10} textAnchor="middle" fontSize={15} fill={C.ink}>
        6
      </text>
      <text x={x0 + 1.5 * u - 12} y={by - 2 * u} textAnchor="end" fontSize={15} fill={C.ink}>
        5
      </text>
      <Show at={2} beat={beat}>
        <text x={x0 + 3 * u + 8} y={by - 2 * u + 5} fontSize={16} fill={C.derivative}>
          4
        </text>
      </Show>
    </svg>
  );
}

function Corona({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 24,
    cx = 240,
    cy = 140;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Corona circular de radios 5 y 3">
      <circle cx={cx} cy={cy} r={5 * u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={3 * u} fill="#fffef7" stroke={C.curve} strokeWidth={2} opacity={0.3 + 0.7 * k} />
      <line x1={cx} x2={cx + 5 * u} y1={cy} y2={cy} stroke={C.ink} strokeWidth={1.6} />
      <line x1={cx} x2={cx - 3 * u * 0.7} y1={cy} y2={cy - 3 * u * 0.7} stroke={C.ink} strokeWidth={1.6} />
      <text x={cx + 4 * u} y={cy - 8} textAnchor="middle" fontSize={16} fill={C.ink}>
        5
      </text>
      <text x={cx - 1.4 * u} y={cy - 0.6 * u} textAnchor="end" fontSize={16} fill={C.ink}>
        3
      </text>
    </svg>
  );
}

function Sector({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const r = 120,
    cx = 240,
    cy = 160;
  const pt = (deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Sector de 60 grados en un círculo">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.muted} strokeWidth={1.4} />
      {Array.from({ length: 6 }, (_, i) => {
        const [x, y] = pt(i * 60);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={C.muted} strokeDasharray="4 4" opacity={k} />;
      })}
      {(() => {
        const [x0, y0] = pt(0),
          [x1, y1] = pt(60);
        return (
          <path d={`M${cx},${cy} L${x0},${y0} A${r},${r} 0 0 0 ${x1},${y1} Z`} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2.4} />
        );
      })()}
      <text x={cx + 30} y={cy - 12} fontSize={15} fill={C.secant}>
        60°
      </text>
      <text x={cx + r / 2} y={cy + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
        6
      </text>
    </svg>
  );
}

function RomboElipse({ beat }: { beat: number }) {
  const e = useTween(beat >= 2 ? 1 : 0, beat, 900);
  const r = useTween(beat >= 3 ? 1 : 0, beat, 900);
  return (
    <Ejes x0={-12} x1={12} y0={-8} y1={8} label="Rombo inscrito en la elipse" sx={2} sy={2} step={2}>
      {(a) => (
        <>
          <ellipse
            cx={a.X(0)}
            cy={a.Y(0)}
            rx={a.X(10) - a.X(0)}
            ry={a.Y(0) - a.Y(6)}
            fill={C.curve}
            fillOpacity={0.12 + 0.18 * e}
            stroke={C.curve}
            strokeWidth={2.6}
          />
          <polygon
            points={[
              [10, 0],
              [0, 6],
              [-10, 0],
              [0, -6],
            ]
              .map(([x, y]) => `${a.X(x)},${a.Y(y)}`)
              .join(" ")}
            fill="#fffef7"
            fillOpacity={0.4 + 0.6 * r}
            stroke={C.secant}
            strokeWidth={2.6}
          />
          <Show at={1} beat={beat}>
            <text x={a.X(5)} y={a.Y(0) - 6} textAnchor="middle" fontSize={14} fill={C.tangent}>
              a = 10
            </text>
            <text x={a.X(0) + 6} y={a.Y(3)} fontSize={14} fill={C.tangent}>
              b = 6
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Diagonal,
  Equilatero,
  null,
  null,
  Mediatriz,
  Trapecio,
  null,
  null,
  Corona,
  Sector,
  null,
  RomboElipse,
];

export default function MetricosEjercicios() {
  return (
    <ExerciseNotebook id="e3e-metricos" title="Problemas métricos en el plano" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as METRICOS3_EJERCICIOS };
