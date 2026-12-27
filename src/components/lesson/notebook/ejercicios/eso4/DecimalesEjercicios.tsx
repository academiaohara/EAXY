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
    title: "Virus y ballena",
    level: "basico",
    lesson: 7,
    statement: String.raw`Un virus pesa unos $10^{-18}$ g y una ballena azul, unas 150 t. ¿Cuántos virus pesarían lo mismo que la ballena?`,
    steps: [
      { tex: String.raw`150 \text{ t} = 150 \cdot 10^6 \text{ g} = 1{,}5 \cdot 10^8 \text{ g}`, say: "Pasamos la ballena a gramos, como el virus: una tonelada es un millón de gramos." },
      { tex: String.raw`\frac{1{,}5 \cdot 10^8}{10^{-18}} = 1{,}5 \cdot 10^{26}`, say: "Dividimos el peso de la ballena entre el de un virus: restamos exponentes, 8 − (−18) = 26." },
    ],
    answer: "Unos 1,5 · 10²⁶ virus",
    answerTex: String.raw`1{,}5 \cdot 10^{26}`,
  },
  {
    title: "Granos de arena",
    level: "basico",
    lesson: 7,
    statement: String.raw`En 40 kg de arena hay unos $2 \cdot 10^6$ granos. ¿Cuántos granos habrá en una tonelada?`,
    steps: [
      { tex: String.raw`1\,000 : 40 = 25`, say: "Calculamos cuántas veces cabe 40 kg en una tonelada." },
      { tex: String.raw`25 \cdot 2 \cdot 10^6 = 50 \cdot 10^6 = 5 \cdot 10^7`, say: "Multiplicamos los granos por 25 y ajustamos a notación científica." },
    ],
    answer: "Unos 5 · 10⁷ granos",
    answerTex: String.raw`5 \cdot 10^7`,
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
    title: "Bacterias en una dosis",
    level: "medio",
    lesson: 8,
    statement: String.raw`Una dosis de vacuna tiene 0,04 cm³ y en cada cm³ hay $2{,}5 \cdot 10^8$ bacterias. ¿Cuántas bacterias hay en una dosis?`,
    steps: [
      { tex: String.raw`0{,}04 = 4 \cdot 10^{-2}`, say: "Escribimos la dosis en notación científica." },
      { tex: String.raw`4 \cdot 10^{-2} \cdot 2{,}5 \cdot 10^8 = 10 \cdot 10^{6}`, say: "Multiplicamos los números y sumamos los exponentes." },
      { tex: String.raw`10 \cdot 10^6 = 10^7`, say: "Ajustamos: 10 es 10¹." },
    ],
    answer: "10⁷ bacterias, diez millones",
    answerTex: String.raw`10^7`,
  },
  {
    title: "Lo que crece el pelo",
    level: "medio",
    lesson: 8,
    statement: String.raw`El cabello crece a unos $1{,}5 \cdot 10^{-8}$ km/h. ¿Cuántos centímetros crece en un año?`,
    steps: [
      { tex: String.raw`365 \cdot 24 = 8\,760 \text{ h}`, say: "Contamos las horas de un año." },
      { tex: String.raw`8\,760 \cdot 1{,}5 \cdot 10^{-8} = 13\,140 \cdot 10^{-8} = 1{,}314 \cdot 10^{-4} \text{ km}`, say: "Multiplicamos velocidad por tiempo y ajustamos la coma." },
      { tex: String.raw`1{,}314 \cdot 10^{-4} \text{ km} = 1{,}314 \cdot 10^{1} \text{ cm} \approx 13 \text{ cm}`, say: "Pasamos a centímetros: un kilómetro tiene cien mil centímetros." },
    ],
    answer: "Unos 13 cm al año",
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
  {
    title: "Una molécula de agua",
    level: "reto",
    lesson: 8,
    statement: String.raw`En 18 g de agua hay $6{,}02 \cdot 10^{23}$ moléculas. ¿Cuánto pesa una molécula?`,
    steps: [
      { tex: String.raw`\frac{18}{6{,}02 \cdot 10^{23}}`, say: "Repartimos los 18 g entre todas las moléculas." },
      { tex: String.raw`\frac{18}{6{,}02} \approx 2{,}99`, say: "Dividimos los números." },
      { tex: String.raw`2{,}99 \cdot 10^{-23} \text{ g}`, say: "La potencia pasa al numerador con el exponente cambiado de signo." },
    ],
    answer: "Unos 2,99 · 10⁻²³ g",
    answerTex: String.raw`\approx 2{,}99 \cdot 10^{-23} \text{ g}`,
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

const FIGURES: (ExerciseFigure | null)[] = [
  Division,
  null,
  null,
  null,
  null,
  Medida,
  null,
  null,
  null,
  null,
  null,
];

export default function DecimalesEjercicios() {
  return <ExerciseNotebook id="e4e-decimales" title="Números decimales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as DECIMALES4_EJERCICIOS };
