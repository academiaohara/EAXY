"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Ejes } from "../ejes";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Calcular una densidad",
    level: "basico",
    lesson: 1,
    statement: <p>Un bloque de 270 g ocupa 100 cm³. ¿Cuál es su densidad? ¿De qué metal puede ser?</p>,
    steps: [
      { tex: String.raw`d = \frac{m}{V}`, say: "Escribimos la fórmula: la densidad es la masa por cada unidad de volumen." },
      { tex: String.raw`d = \frac{270\ \text{g}}{100\ \text{cm}^3} = 2{,}7\ \text{g/cm}^3`, say: "Sustituimos: cada centímetro cúbico tiene 2,7 g." },
      { say: "Identificamos el material: es la densidad del aluminio." },
    ],
    answer: "2,7 g/cm³: aluminio",
  },
  {
    title: "Masa a partir de la densidad",
    level: "basico",
    lesson: 1,
    statement: <p>El aceite tiene una densidad de 0,92 g/cm³. ¿Qué masa tienen 2 L de aceite?</p>,
    steps: [
      { tex: String.raw`2\ \text{L} = 2\,000\ \text{cm}^3`, say: "Pasamos el volumen a las mismas unidades que la densidad." },
      { tex: String.raw`m = d \cdot V = 0{,}92 \cdot 2\,000 = 1\,840\ \text{g}`, say: "Despejamos la masa." },
      { tex: String.raw`1\,840\ \text{g} = 1{,}84\ \text{kg}`, say: "Pasamos a kilogramos." },
    ],
    answer: "1,84 kg",
  },
  {
    title: "Unidades de densidad",
    level: "medio",
    lesson: 1,
    statement: <p>Expresa 2,7 g/cm³ en kg/m³.</p>,
    steps: [
      { tex: String.raw`2{,}7\ \frac{\text{g}}{\text{cm}^3} \cdot \frac{1\ \text{kg}}{1\,000\ \text{g}} \cdot \frac{10^6\ \text{cm}^3}{1\ \text{m}^3}`, say: "Multiplicamos por factores de conversión.", note: "Un metro cúbico tiene un millón de centímetros cúbicos." },
      { tex: String.raw`= 2\,700\ \text{kg/m}^3`, say: "Simplificamos: basta con multiplicar por 1 000." },
    ],
    answer: "2 700 kg/m³",
  },
  {
    title: "¿Flota o se hunde?",
    level: "medio",
    lesson: 1,
    statement: <p>Se echan al agua (1 g/cm³) un trozo de madera de 0,6 g/cm³ y uno de hierro de 7,9 g/cm³. ¿Qué pasa con cada uno?</p>,
    steps: [
      { say: "Comparamos cada densidad con la del agua: flota si es menos denso que el líquido." },
      { tex: String.raw`0{,}6 < 1 \to \text{flota}`, say: "Comprobamos la madera: flota, con parte sumergida." },
      { tex: String.raw`7{,}9 > 1 \to \text{se hunde}`, say: "Comprobamos el hierro: se hunde.", fig: { from: 0 } },
    ],
    answer: "La madera flota y el hierro se hunde",
  },
  {
    title: "Gráfica de calentamiento",
    level: "reto",
    lesson: 5,
    statement: <p>Se calienta hielo desde −10 °C hasta vapor a más de 100 °C. Explica los tramos de la gráfica temperatura-tiempo.</p>,
    datos: true,
    steps: [
      { say: "Seguimos el primer tramo: la temperatura del hielo sube." },
      { tex: String.raw`0\ ^{\circ}\text{C}`, say: "Leemos el primer tramo horizontal: el hielo se funde.", note: "Mientras cambia de estado, la temperatura no sube." },
      { tex: String.raw`100\ ^{\circ}\text{C}`, say: "Leemos el segundo tramo horizontal: el agua hierve.", fig: { from: 0 } },
    ],
    answer: "Las mesetas son los cambios de estado: fusión a 0 °C y ebullición a 100 °C",
  },
  {
    title: "Gas en un recipiente cerrado",
    level: "reto",
    lesson: 3,
    statement: <p>Según el modelo cinético, ¿qué le pasa a la presión de un gas encerrado si se calienta?</p>,
    steps: [
      { say: "Pensamos en las partículas: al calentar, se mueven más deprisa." },
      { say: "Deducimos que chocan más veces y con más fuerza contra las paredes.", fig: { from: 0 } },
      { say: "Concluimos que la presión, efecto de esos choques, aumenta." },
    ],
    answer: "La presión aumenta",
  },
];

/** Vaso de agua con madera flotando y hierro en el fondo. */
function Flotar({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Madera flotando y hierro en el fondo">
      <rect x={100} y={90} width={280} height={150} fill={`${C.curve}22`} />
      <path d="M100,40 V240 H380 V40" fill="none" stroke={C.ink} strokeWidth={2.4} />
      <line x1={100} x2={380} y1={90} y2={90} stroke={C.curve} strokeWidth={1.6} />
      <rect x={150} y={90 - 30 * (1 - k) - 20 * k} width={70} height={50} fill={`${C.secant}aa`} stroke={C.secant} />
      <rect x={270} y={90 - 30 + 140 * k} width={50} height={30} fill={`${C.muted}cc`} stroke={C.ink} />
      <Show at={3} beat={beat}>
        <text x={185} y={60} textAnchor="middle" fontSize={14} fill={C.secant}>
          madera
        </text>
        <text x={295} y={200} textAnchor="middle" fontSize={14} fill={C.ink}>
          hierro
        </text>
      </Show>
    </svg>
  );
}

function Calentamiento({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  const pts: [number, number][] = [
    [0, -10],
    [2, 0],
    [6, 0],
    [11, 100],
    [17, 100],
    [19, 120],
  ];
  return (
    <Ejes x0={0} x1={20} y0={-20} y1={130} sx={2} sy={10} step={2} label="Gráfica de calentamiento del agua">
      {(a) => (
        <>
          <polyline points={pts.map(([t, T]) => `${a.X(t)},${a.Y(T)}`).join(" ")} fill="none" stroke={C.curve} strokeWidth={2.6} />
          <g opacity={k}>
            <line x1={a.X(2)} x2={a.X(6)} y1={a.Y(0)} y2={a.Y(0)} stroke={C.tangent} strokeWidth={5} />
            <line x1={a.X(11)} x2={a.X(17)} y1={a.Y(100)} y2={a.Y(100)} stroke={C.derivative} strokeWidth={5} />
            <text x={a.X(4)} y={a.Y(0) - 10} textAnchor="middle" fontSize={13} fill={C.tangent}>
              fusión
            </text>
            <text x={a.X(14)} y={a.Y(100) - 10} textAnchor="middle" fontSize={13} fill={C.derivative}>
              ebullición
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

/** Partículas que se mueven más deprisa al calentar. */
function Particulas({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const seeds = Array.from({ length: 14 }, (_, i) => [((i * 53) % 100) / 100, ((i * 37 + 11) % 100) / 100, (i * 47) % 360] as const);
  const box = (x0: number, hot: boolean) => (
    <g>
      <rect x={x0} y={50} width={180} height={170} fill={hot ? `${C.derivative}11` : `${C.curve}11`} stroke={C.ink} strokeWidth={2} />
      {seeds.map(([sx, sy, ang], i) => {
        const cx = x0 + 18 + sx * 144,
          cy = 68 + sy * 134;
        const len = hot ? 12 + 16 * k : 10;
        const r = (ang * Math.PI) / 180;
        return (
          <g key={i}>
            <line x1={cx} y1={cy} x2={cx + Math.cos(r) * len} y2={cy + Math.sin(r) * len} stroke={hot ? C.derivative : C.curve} strokeWidth={1.4} />
            <circle cx={cx} cy={cy} r={6} fill={hot ? C.derivative : C.curve} />
          </g>
        );
      })}
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Partículas de un gas frío y caliente">
      {box(40, false)}
      {box(260, true)}
      <text x={130} y={244} textAnchor="middle" fontSize={14} fill={C.curve}>
        frío
      </text>
      <text x={350} y={244} textAnchor="middle" fontSize={14} fill={C.derivative}>
        caliente
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, Flotar, Calentamiento, Particulas];

export default function MateriaEjercicios() {
  return (
    <ExerciseNotebook id="f2e-materia" title="La materia y sus propiedades" level="Física y Química · 2.º ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as MATERIA_F2_EJERCICIOS };
