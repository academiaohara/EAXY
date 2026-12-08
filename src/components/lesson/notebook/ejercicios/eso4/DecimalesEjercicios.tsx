"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO · 02 Números decimales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De fracción a decimal",
    level: "basico",
    lesson: 1,
    statement: String.raw`Expresa $\frac{7}{12}$ como número decimal. ¿De qué tipo es?`,
    steps: [
      { tex: String.raw`70 : 12 = 5 \ \text{resto}\ 10 \qquad 100 : 12 = 8 \ \text{resto}\ 4`, say: "Dividimos bajando ceros." },
      { tex: String.raw`40 : 12 = 3 \ \text{resto}\ 4`, say: "Observamos que el resto 4 se repite: a partir de aquí sale siempre un 3.", fig: { from: 0 } },
      { tex: String.raw`\frac{7}{12} = 0{,}58\overline{3}`, say: "Escribimos el decimal: el 5 y el 8 no se repiten y el 3 sí, así que es periódico mixto." },
    ],
    answer: "7/12 = 0,58333…, periódico mixto",
    answerTex: String.raw`\frac{7}{12} = 0{,}58\overline{3}`,
  },
  {
    title: "Cifras significativas",
    level: "basico",
    lesson: 4,
    statement: <p>Redondea 0,004573 a dos cifras significativas.</p>,
    steps: [
      { say: "Saltamos los ceros de delante, que solo colocan la coma: la primera cifra significativa es el 4." },
      { tex: String.raw`0{,}00\underline{45}73`, say: "Miramos la cifra siguiente a 4 y 5: un 7, así que redondeamos hacia arriba." },
      { tex: String.raw`0{,}004573 \approx 0{,}0046`, say: "Subimos el 5 a 6." },
    ],
    answer: "0,0046",
    answerTex: String.raw`0{,}004573 \approx 0{,}0046`,
  },
  {
    title: "Periódico mixto a fracción",
    level: "medio",
    lesson: 3,
    statement: <p>Expresa 2,1666… como fracción irreducible.</p>,
    steps: [
      { tex: String.raw`N = 2{,}1\overline{6}`, say: "Distinguimos el anteperiodo, 1, y el periodo, 6." },
      { tex: String.raw`100N = 216{,}\overline{6} \qquad 10N = 21{,}\overline{6}`, say: "Buscamos dos múltiplos con la misma cola." },
      { tex: String.raw`90N = 195 \paso N = \frac{195}{90} = \frac{13}{6}`, say: "Restamos, despejamos y simplificamos entre 15." },
    ],
    answer: "2,1666… = 13/6",
    answerTex: String.raw`2{,}1\overline{6} = \frac{13}{6}`,
  },
  {
    title: "Errores de una medida",
    level: "medio",
    lesson: 5,
    statement: <p>Una mesa mide realmente 2,348 m y la medimos como 2,35 m. Calcula los errores absoluto y relativo.</p>,
    steps: [
      { tex: String.raw`E_a = |2{,}348 - 2{,}35| = 0{,}002\ \text{m}`, say: "Calculamos el error absoluto: la distancia entre el valor real y el medido, 2 mm.", fig: { from: 0 } },
      { tex: String.raw`E_r = \frac{0{,}002}{2{,}348} \approx 0{,}00085`, say: "Calculamos el error relativo: error entre valor real." },
      { tex: String.raw`0{,}00085 = 0{,}085\,\%`, say: "Lo pasamos a porcentaje." },
    ],
    answer: "Error absoluto 0,002 m y relativo 0,085 % (redondeado)",
    answerTex: String.raw`E_a = 0{,}002\ \text{m} \qquad E_r \approx 0{,}085\,\%`,
  },
  {
    title: "Dividir en notación científica",
    level: "reto",
    lesson: 7,
    statement: String.raw`Calcula: $$(6 \cdot 10^8) : (1{,}5 \cdot 10^{-3})$$`,
    steps: [
      { tex: String.raw`(6 : 1{,}5) \cdot (10^{8} : 10^{-3})`, say: "Agrupamos números con números y potencias de 10 con potencias de 10." },
      { tex: String.raw`4 \cdot 10^{8 - (-3)} = 4 \cdot 10^{11}`, say: "Restamos los exponentes: restar un exponente negativo es sumar." },
    ],
    answer: "4 · 10¹¹",
    answerTex: String.raw`4 \cdot 10^{11}`,
  },
  {
    title: "El año luz",
    level: "reto",
    lesson: 8,
    statement: String.raw`La luz recorre $3 \cdot 10^5$ km cada segundo, y un año tiene unos $3{,}15 \cdot 10^7$ segundos. ¿Cuántos kilómetros mide un año luz?`,
    steps: [
      { tex: String.raw`(3 \cdot 10^{5}) \cdot (3{,}15 \cdot 10^{7})`, say: "Multiplicamos velocidad por tiempo." },
      { tex: String.raw`9{,}45 \cdot 10^{12}\ \text{km}`, say: "Multiplicamos 3 · 3,15 = 9,45 y sumamos los exponentes: 5 + 7 = 12." },
      { say: "Interpretamos el resultado: unos nueve billones y medio de kilómetros." },
    ],
    answer: "Unos 9,45 · 10¹² km",
    answerTex: String.raw`9{,}45 \cdot 10^{12}\ \text{km}`,
  },
];

/** División de 7 entre 12 con los restos que se repiten. */
function Division({ beat }: { beat: number }) {
  const rows: [string, string, number][] = [
    ["70", "5", 1],
    ["100", "8", 1],
    ["40", "3", 2],
    ["40", "3", 2],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="División de 7 entre 12">
      <text x={150} y={40} fontSize={24} fill={C.ink}>
        7
      </text>
      <line x1={210} x2={210} y1={14} y2={60} stroke={C.ink} strokeWidth={2} />
      <line x1={210} x2={330} y1={52} y2={52} stroke={C.ink} strokeWidth={2} />
      <text x={230} y={40} fontSize={24} fill={C.ink}>
        12
      </text>
      <text x={230} y={82} fontSize={24} fill={C.curve}>
        0,58
        <tspan fill={beat >= 2 ? C.derivative : C.curve}>33</tspan>
      </text>
      {rows.map(([n, q, at], i) => (
        <Show key={i} at={at} beat={beat}>
          <text x={176} y={92 + i * 42} textAnchor="end" fontSize={20} fill={i >= 2 ? C.derivative : C.ink}>
            {n}
          </text>
          <text x={186} y={92 + i * 42} fontSize={14} fill={C.muted}>
            {`cifra ${q}`}
          </text>
        </Show>
      ))}
      <Show at={2} beat={beat}>
        <text x={360} y={190} fontSize={16} fill={C.derivative}>
          resto 4 otra vez
        </text>
      </Show>
    </svg>
  );
}

function Medida({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Valor real y valor medido" min={2.345} max={2.352} tick={0.001} every={1} height={200} y={120} fmt={(v) => v.toFixed(3).replace(".", ",")}>
      {(line) => (
        <>
          <Mark line={line} at={2.348} label="real" color={C.curve} />
          <Mark line={line} at={2.35} label="medida" color={C.secant} />
          <g opacity={k}>
            <line x1={line.x(2.348)} x2={line.x(2.35)} y1={line.y - 46} y2={line.y - 46} stroke={C.derivative} strokeWidth={3} />
            <text x={line.x(2.349)} y={line.y - 54} textAnchor="middle" fontSize={15} fill={C.derivative}>
              2 mm
            </text>
          </g>
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Division, null, null, Medida, null, null];

export default function DecimalesEjercicios() {
  return <ExerciseNotebook id="e4e-decimales" title="Números decimales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as DECIMALES4_EJERCICIOS };
