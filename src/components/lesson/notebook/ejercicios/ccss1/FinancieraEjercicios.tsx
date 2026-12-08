"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º Bachillerato CCSS · 02 Matemática financiera: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Índice de variación",
    level: "basico",
    lesson: 1,
    statement: <p>Un producto pasa de costar 80 € a costar 92 €. ¿Qué porcentaje ha subido?</p>,
    steps: [
      { tex: String.raw`IV = \frac{92}{80} = 1{,}15`, say: "Dividimos el valor final entre el inicial: el índice de variación." },
      { tex: String.raw`1{,}15 = 1 + 0{,}15`, say: "Leemos la subida: lo que pasa de 1, un 15 %." },
    ],
    answer: "Ha subido un 15 %",
  },
  {
    title: "Interés simple",
    level: "basico",
    lesson: 2,
    statement: <p>Se depositan 3 000 € al 4 % anual de interés simple durante 3 años. ¿Cuánto se obtiene?</p>,
    steps: [
      { tex: String.raw`I = C \cdot r \cdot t = 3\,000 \cdot 0{,}04 \cdot 3 = 360`, say: "Calculamos los intereses: en el simple, cada año se cobran los mismos, 120 €." },
      { tex: String.raw`C_f = 3\,000 + 360 = 3\,360`, say: "Sumamos capital e intereses.", fig: { from: 0 } },
    ],
    answer: "3 360 €",
  },
  {
    title: "Interés compuesto",
    level: "medio",
    lesson: 3,
    statement: <p>Los mismos 3 000 € al 4 % durante 3 años, pero con interés compuesto. ¿Cuánto se obtiene?</p>,
    steps: [
      { tex: String.raw`C_f = C \cdot (1 + r)^t`, say: "Escribimos la fórmula del interés compuesto.", note: "Los intereses de cada año se suman al capital y también producen intereses." },
      { tex: String.raw`3\,000 \cdot 1{,}04^3 = 3\,000 \cdot 1{,}124864 \approx 3\,374{,}59`, say: "Sustituimos y redondeamos a céntimos.", fig: { from: 0 } },
      { say: "Comparamos con el interés simple: son 14,59 € más." },
    ],
    answer: "3 374,59 €",
  },
  {
    title: "Tasa anual equivalente",
    level: "medio",
    lesson: 5,
    statement: <p>Un banco ofrece un 6 % nominal anual con capitalización mensual. ¿Cuál es la TAE?</p>,
    steps: [
      { tex: String.raw`\frac{0{,}06}{12} = 0{,}005`, say: "Dividimos el interés anual entre 12 para cada mes." },
      { tex: String.raw`(1 + 0{,}005)^{12} - 1 \approx 0{,}0617`, say: "Calculamos lo que crece el capital en un año y restamos 1." },
      { tex: String.raw`TAE \approx 6{,}17\,\%`, say: "Lo escribimos como porcentaje.", note: "Es algo mayor que el 6 % porque los intereses mensuales generan intereses." },
    ],
    answer: "TAE ≈ 6,17 %",
    answerTex: String.raw`TAE \approx 6{,}17\,\%`,
  },
  {
    title: "Plan de ahorro",
    level: "reto",
    lesson: 4,
    statement: <p>Se ingresan 1 000 € al principio de cada año durante 5 años, al 3 % compuesto. ¿Cuánto habrá al final?</p>,
    steps: [
      { say: "Contamos los años que crece cada ingreso: el primero 5 y el último 1." },
      { tex: String.raw`1\,000 \cdot (1{,}03^5 + 1{,}03^4 + \ldots + 1{,}03)`, say: "Sumamos lo que vale cada ingreso al final.", fig: { from: 0 } },
      { tex: String.raw`1\,000 \cdot 1{,}03 \cdot \frac{1{,}03^5 - 1}{0{,}03} \approx 5\,468{,}41`, say: "Aplicamos la suma de una progresión geométrica de razón 1,03." },
    ],
    answer: "Unos 5 468,41 €",
    answerTex: String.raw`C_f \approx 5\,468{,}41\ \text{€}`,
  },
  {
    title: "Cuota de un préstamo",
    level: "reto",
    lesson: 6,
    statement: <p>Se piden 10 000 € a devolver en 5 cuotas anuales iguales al 6 %. ¿Cuál es la cuota?</p>,
    steps: [
      { tex: String.raw`a = \frac{C \cdot i}{1 - (1 + i)^{-n}}`, say: "Escribimos la fórmula de la anualidad de amortización." },
      { tex: String.raw`a = \frac{10\,000 \cdot 0{,}06}{1 - 1{,}06^{-5}} = \frac{600}{0{,}2527}`, say: "Sustituimos: 1,06 elevado a −5 es unos 0,7473." },
      { tex: String.raw`a \approx 2\,373{,}96`, say: "Calculamos la cuota.", note: "En total se pagan unos 11 870 €, cinco cuotas." },
    ],
    answer: "Cuota de unos 2 373,96 € al año",
    answerTex: String.raw`a \approx 2\,373{,}96\ \text{€}`,
  },
];

function BarrasCapital({ beat, vals, labels, at, color }: { beat: number; vals: number[]; labels: string[]; at: number; color: string }) {
  const k = useTween(beat >= at ? 1 : 0, beat, 1600);
  const base = 2800,
    s = 0.28;
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Capital año a año">
      <line x1={50} x2={440} y1={210} y2={210} stroke={C.ink} />
      {vals.map((v, i) => {
        const h = (v - base) * s;
        return (
          <g key={i} opacity={i === 0 ? 1 : Math.min(1, Math.max(0, k * vals.length - i + 1))}>
            <rect x={70 + i * 95} y={210 - h} width={60} height={h} fill={`${color}44`} stroke={color} strokeWidth={1.6} />
            <text x={100 + i * 95} y={204 - h} textAnchor="middle" fontSize={13} fill={color}>
              {labels[i]}
            </text>
            <text x={100 + i * 95} y={228} textAnchor="middle" fontSize={13} fill={C.muted}>
              {`año ${i}`}
            </text>
          </g>
        );
      })}
      <text x={50} y={24} fontSize={12} fill={C.muted}>
        (eje cortado: empieza en 2 800)
      </text>
    </svg>
  );
}

function Simple({ beat }: { beat: number }) {
  return <BarrasCapital beat={beat} at={2} vals={[3000, 3120, 3240, 3360]} labels={["3 000", "3 120", "3 240", "3 360"]} color={C.curve} />;
}

function Compuesto({ beat }: { beat: number }) {
  return (
    <BarrasCapital beat={beat} at={2} vals={[3000, 3120, 3244.8, 3374.59]} labels={["3 000", "3 120", "3 244,80", "3 374,59"]} color={C.tangent} />
  );
}

/** Cada ingreso de 1 000 € crece hasta el final: barras de 1,03^5 a 1,03. */
function Ahorro({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Lo que vale cada ingreso al final">
      <line x1={50} x2={440} y1={210} y2={210} stroke={C.ink} />
      {[5, 4, 3, 2, 1].map((years, i) => {
        const v = 1000 * 1.03 ** years;
        const h = 60 + (v - 1000) * 0.8 * k;
        return (
          <g key={years}>
            <rect x={70 + i * 75} y={210 - h} width={50} height={h} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.6} />
            <text x={95 + i * 75} y={204 - h} textAnchor="middle" fontSize={12} fill={C.secant} opacity={k}>
              {v.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/, " ")}
            </text>
            <text x={95 + i * 75} y={228} textAnchor="middle" fontSize={12} fill={C.muted}>
              {`${years} años`}
            </text>
          </g>
        );
      })}
      <Show at={2} beat={beat}>
        <text x={440} y={30} textAnchor="end" fontSize={15} fill={C.derivative}>
          total 5 468,41 €
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Simple, Compuesto, null, Ahorro, null];

export default function FinancieraEjercicios() {
  return (
    <ExerciseNotebook id="e1c-financiera" title="Matemática financiera" level="1.º de Bachillerato CCSS" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FINANCIERA1C_EJERCICIOS };
