"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** Física y Química 2.º ESO · 01 La actividad científica: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Cambio de unidades",
    level: "basico",
    lesson: 2,
    statement: <p>Un coche va a 72 km/h. Expresa su velocidad en m/s.</p>,
    steps: [
      { tex: String.raw`72\ \frac{\text{km}}{\text{h}} \cdot \frac{1\,000\ \text{m}}{1\ \text{km}} \cdot \frac{1\ \text{h}}{3\,600\ \text{s}}`, say: "Multiplicamos por factores de conversión.", note: "Cada factor vale 1 y deja fuera la unidad que sobra." },
      { tex: String.raw`\frac{72\,000}{3\,600} = 20\ \text{m/s}`, say: "Simplificamos km con km y h con h." },
    ],
    answer: "20 m/s",
    answerTex: String.raw`72\ \text{km/h} = 20\ \text{m/s}`,
  },
  {
    title: "Notación científica",
    level: "basico",
    lesson: 2,
    statement: <p>Un cabello mide 0,00008 m de grosor y la distancia de la Tierra al Sol es de 150 000 000 km. Escríbelos en notación científica.</p>,
    steps: [
      { tex: String.raw`0{,}00008\ \text{m} = 8 \cdot 10^{-5}\ \text{m}`, say: "Movemos la coma 5 lugares a la derecha: exponente negativo." },
      { tex: String.raw`150\,000\,000\ \text{km} = 1{,}5 \cdot 10^{8}\ \text{km}`, say: "Movemos la coma 8 lugares a la izquierda: exponente positivo." },
    ],
    answer: "8 · 10⁻⁵ m y 1,5 · 10⁸ km",
    answerTex: String.raw`8 \cdot 10^{-5}\ \text{m} \qquad 1{,}5 \cdot 10^{8}\ \text{km}`,
  },
  {
    title: "Valor medio de varias medidas",
    level: "medio",
    lesson: 3,
    statement: <p>Al cronometrar una caída se obtienen 12,3 s, 12,5 s, 12,4 s y 12,6 s. ¿Qué valor se da como resultado? ¿Qué error absoluto tiene la primera medida?</p>,
    steps: [
      { tex: String.raw`\bar t = \frac{12{,}3 + 12{,}5 + 12{,}4 + 12{,}6}{4} = 12{,}45\ \text{s}`, say: "Calculamos la media de las medidas.", fig: { from: 0 } },
      { tex: String.raw`\bar t \approx 12{,}5\ \text{s}`, say: "Redondeamos a las décimas, la precisión del cronómetro." },
      { tex: String.raw`E_a = |12{,}3 - 12{,}45| = 0{,}15\ \text{s}`, say: "Calculamos la distancia de la primera medida al valor medio." },
    ],
    answer: "12,5 s; la primera medida tiene un error de 0,15 s",
    answerTex: String.raw`\bar t \approx 12{,}5\ \text{s} \qquad E_a = 0{,}15\ \text{s}`,
  },
  {
    title: "Error relativo",
    level: "medio",
    lesson: 3,
    statement: <p>Una mesa mide realmente 25,4 cm y con una regla mal colocada se mide 25,0 cm. Calcula los errores absoluto y relativo.</p>,
    steps: [
      { tex: String.raw`E_a = |25{,}4 - 25{,}0| = 0{,}4\ \text{cm}`, say: "Calculamos el error absoluto, con las mismas unidades que la medida." },
      { tex: String.raw`E_r = \frac{0{,}4}{25{,}4} \approx 0{,}016 = 1{,}6\,\%`, say: "Calculamos el error relativo, sin unidades y en porcentaje." },
    ],
    answer: "0,4 cm y 1,6 % (aproximado)",
    answerTex: String.raw`E_a = 0{,}4\ \text{cm} \qquad E_r \approx 1{,}6\,\%`,
  },
  {
    title: "Proporcionalidad en el laboratorio",
    level: "reto",
    lesson: 4,
    statement: <p>Al colgar 50 g, 100 g y 150 g de un muelle, se alarga 2 cm, 4 cm y 6 cm. ¿Qué relación hay? ¿Cuánto se alargará con 200 g?</p>,
    steps: [
      { tex: String.raw`\frac{50}{2} = \frac{100}{4} = \frac{150}{6} = 25\ \text{g/cm}`, say: "Dividimos cada pareja: el cociente es constante, así que son directamente proporcionales." },
      { say: "Lo comprobamos en la gráfica: los puntos están alineados y la recta pasa por el origen.", fig: { from: 0 } },
      { tex: String.raw`\frac{200}{25} = 8\ \text{cm}`, say: "Usamos la constante para predecir." },
    ],
    answer: "Proporcionalidad directa; con 200 g se alarga 8 cm",
  },
  {
    title: "Volumen con una probeta",
    level: "reto",
    lesson: 5,
    statement: <p>Una probeta tiene 50 mL de agua. Al echar una piedra, el nivel sube a 62 mL. ¿Qué volumen tiene la piedra?</p>,
    steps: [
      { say: "Medimos el agua desplazada: la piedra desplaza tanta como su propio volumen." },
      { tex: String.raw`V = 62 - 50 = 12\ \text{mL}`, say: "Restamos las dos lecturas, mirando la parte baja del menisco.", fig: { from: 0 } },
      { tex: String.raw`12\ \text{mL} = 12\ \text{cm}^3`, say: "Pasamos a centímetros cúbicos: un mililitro es un centímetro cúbico." },
    ],
    answer: "12 cm³",
  },
];

function Medidas({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Medidas y su valor medio" min={12.2} max={12.7} tick={0.05} every={2} height={180} y={120} fmt={(v) => v.toFixed(1).replace(".", ",")}>
      {(line) => (
        <>
          {[12.3, 12.5, 12.4, 12.6].map((v) => (
            <Mark key={v} line={line} at={v} color={C.curve} />
          ))}
          <g opacity={k}>
            <line x1={line.x(12.45)} x2={line.x(12.45)} y1={line.y - 50} y2={line.y + 10} stroke={C.derivative} strokeWidth={2} strokeDasharray="5 4" />
            <text x={line.x(12.45)} y={line.y - 56} textAnchor="middle" fontSize={14} fill={C.derivative}>
              media 12,45
            </text>
          </g>
        </>
      )}
    </NumberLine>
  );
}

function Muelle({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={250} y0={0} y1={10} sx={25} step={2} label="Alargamiento del muelle según la masa">
      {(a) => (
        <>
          <Curve a={a} f={(m) => m / 25} from={0} to={230} k={k} color={C.secant} />
          {[50, 100, 150].map((m) => (
            <Dot key={m} a={a} x={m} y={m / 25} color={C.curve} />
          ))}
          <Show at={3} beat={beat}>
            <Dot a={a} x={200} y={8} color={C.derivative} label="200 g, 8 cm" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

/** Probeta con el agua que sube de 50 a 62 mL. */
function Probeta({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const x0 = 190,
    w = 80,
    bottom = 260,
    perMl = 3;
  const level = 50 + 12 * k;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Probeta con una piedra">
      <rect x={x0} y={bottom - level * perMl} width={w} height={level * perMl} fill={`${C.curve}33`} />
      <path d={`M${x0},${30} V${bottom} H${x0 + w} V${30}`} fill="none" stroke={C.ink} strokeWidth={2.4} />
      {Array.from({ length: 8 }, (_, i) => {
        const ml = 10 * i;
        return (
          <g key={i}>
            <line x1={x0 + w} x2={x0 + w - 14} y1={bottom - ml * perMl} y2={bottom - ml * perMl} stroke={C.ink} />
            <text x={x0 + w + 8} y={bottom - ml * perMl + 5} fontSize={12} fill={C.muted}>
              {ml}
            </text>
          </g>
        );
      })}
      <path d={`M${x0 + 22},${bottom - 6} q18,-34 36,-4 q-2,10 -18,10 q-16,0 -18,-6 z`} fill={`${C.secant}aa`} stroke={C.secant} opacity={k} />
      <text x={x0 - 12} y={bottom - level * perMl + 5} textAnchor="end" fontSize={15} fill={C.curve}>
        {`${Math.round(level)} mL`}
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, Medidas, null, Muelle, Probeta];

export default function CientificaEjercicios() {
  return (
    <ExerciseNotebook id="f2e-cientifica" title="La actividad científica" level="Física y Química · 2.º ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as CIENTIFICA_F2_EJERCICIOS };
