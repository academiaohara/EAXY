"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Clasificar la materia",
    level: "basico",
    lesson: 1,
    statement: <p>Clasifica: agua de mar, granito, oro de 24 quilates y aire.</p>,
    steps: [
      { say: "Clasificamos el oro de 24 quilates: sustancia pura, de composición fija." },
      { say: "Clasificamos el granito: se distinguen sus granos, mezcla heterogénea." },
      { say: "Clasificamos el agua de mar y el aire: mismo aspecto en todas partes, mezclas homogéneas o disoluciones." },
    ],
    answer: "Oro: sustancia pura; granito: heterogénea; agua de mar y aire: homogéneas",
  },
  {
    title: "Concentración en gramos por litro",
    level: "basico",
    lesson: 2,
    statement: <p>Se disuelven 20 g de sal en agua hasta tener 500 mL de disolución. ¿Cuál es su concentración en g/L?</p>,
    steps: [
      { tex: String.raw`500\ \text{mL} = 0{,}5\ \text{L}`, say: "Pasamos el volumen a litros." },
      { tex: String.raw`c = \frac{20\ \text{g}}{0{,}5\ \text{L}} = 40\ \text{g/L}`, say: "Dividimos la masa de soluto entre el volumen de disolución.", fig: { from: 0 } },
    ],
    answer: "40 g/L",
  },
  {
    title: "Porcentaje en masa",
    level: "medio",
    lesson: 2,
    statement: <p>Se disuelven 15 g de azúcar en 135 g de agua. ¿Cuál es el porcentaje en masa de azúcar?</p>,
    steps: [
      { tex: String.raw`m_{\text{disolución}} = 15 + 135 = 150\ \text{g}`, say: "Sumamos soluto y disolvente para la masa de la disolución." },
      { tex: String.raw`\%\ \text{masa} = \frac{15}{150} \cdot 100 = 10\,\%`, say: "Dividimos la masa de soluto entre la de disolución y multiplicamos por cien." },
    ],
    answer: "10 % de azúcar",
  },
  {
    title: "Diluir una disolución",
    level: "medio",
    lesson: 2,
    statement: <p>Se toman 200 mL de una disolución de 40 g/L y se añade agua hasta 500 mL. ¿Cuál es la nueva concentración?</p>,
    steps: [
      { tex: String.raw`m = 40\ \text{g/L} \cdot 0{,}2\ \text{L} = 8\ \text{g}`, say: "Calculamos el soluto, que no cambia al añadir agua." },
      { tex: String.raw`c = \frac{8\ \text{g}}{0{,}5\ \text{L}} = 16\ \text{g/L}`, say: "Lo repartimos en el volumen nuevo.", fig: { from: 0 } },
    ],
    answer: "16 g/L",
  },
  {
    title: "Curva de solubilidad",
    level: "reto",
    lesson: 3,
    statement: (
      <p>A 60 °C se disuelven como máximo 110 g de nitrato de potasio en 100 g de agua. Si echamos 70 g en 50 g de agua a esa temperatura, ¿se disuelve todo?</p>
    ),
    steps: [
      { tex: String.raw`\frac{110}{100} \cdot 50 = 55\ \text{g}`, say: "Calculamos lo que cabe: en la mitad de agua, la mitad de soluto.", fig: { from: 0 } },
      { tex: String.raw`70 - 55 = 15\ \text{g}`, say: "Restamos lo que sobra: queda en el fondo y la disolución está saturada." },
    ],
    answer: "No: se disuelven 55 g y quedan 15 g en el fondo",
  },
  {
    title: "Separar una mezcla",
    level: "reto",
    lesson: 4,
    statement: <p>Tenemos una mezcla de arena, sal y agua. ¿Cómo separamos los tres componentes?</p>,
    steps: [
      { say: "Filtramos: la arena no se disuelve y queda en el papel de filtro." },
      { say: "Recogemos lo que pasa por el filtro: agua con sal disuelta." },
      { say: "Evaporamos el agua para que la sal cristalice.", note: "Si queremos recuperar también el agua, destilamos en lugar de evaporar." },
    ],
    answer: "Filtración y después evaporación o destilación",
  },
];

/** Vasos de disolución: puntos de soluto repartidos en el volumen. */
function Vasos({ beat, from: [m1, v1], to }: { beat: number; from: [number, number]; to?: [number, number] }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const vaso = (x0: number, ml: number, grams: number, label: string, op = 1) => {
    const h = ml * 0.32;
    const dots = Math.round(grams * 1.2);
    return (
      <g opacity={op}>
        <rect x={x0} y={230 - h} width={140} height={h} fill={`${C.curve}22`} />
        <path d={`M${x0},60 V230 H${x0 + 140} V60`} fill="none" stroke={C.ink} strokeWidth={2.2} />
        {Array.from({ length: dots }, (_, i) => (
          <circle key={i} cx={x0 + 10 + ((i * 37) % 120)} cy={226 - ((i * 53) % Math.max(10, h - 8))} r={2.6} fill={C.secant} />
        ))}
        <text x={x0 + 70} y={252} textAnchor="middle" fontSize={14} fill={C.ink}>
          {label}
        </text>
      </g>
    );
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Vasos con disolución">
      {vaso(to ? 50 : 170, v1, m1, `${m1} g en ${v1} mL`)}
      {to && (
        <>
          {vaso(290, to[1], to[0], `${to[0]} g en ${to[1]} mL`, k)}
          <Show at={2} beat={beat}>
            <path d="M212,140 h50 l-10,-7 m10,7 l-10,7" fill="none" stroke={C.muted} strokeWidth={2.4} />
          </Show>
        </>
      )}
    </svg>
  );
}

function Concentracion({ beat }: { beat: number }) {
  return <Vasos beat={beat} from={[20, 500]} />;
}

function Dilucion({ beat }: { beat: number }) {
  return <Vasos beat={beat} from={[8, 200]} to={[8, 500]} />;
}

function Solubilidad({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const s = (T: number) => 13 + 0.6 * T + 0.017 * T * T; // forma aproximada de la curva del KNO3
  return (
    <Ejes x0={0} x1={80} y0={0} y1={180} sx={10} sy={20} step={2} label="Curva de solubilidad del nitrato de potasio">
      {(a) => (
        <>
          <Curve a={a} f={s} from={0} to={80} color={C.secant} />
          <g opacity={k}>
            <line x1={a.X(60)} x2={a.X(60)} y1={a.Y(0)} y2={a.Y(s(60))} stroke={C.derivative} strokeDasharray="5 4" />
            <line x1={a.X(0)} x2={a.X(60)} y1={a.Y(s(60))} y2={a.Y(s(60))} stroke={C.derivative} strokeDasharray="5 4" />
            <Dot a={a} x={60} y={s(60)} color={C.derivative} label="110 g a 60 °C" />
          </g>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Concentracion, null, Dilucion, Solubilidad, null];

export default function MezclasEjercicios() {
  return (
    <ExerciseNotebook id="f2e-mezclas" title="Sustancias puras y mezclas" level="Física y Química · 2.º ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as MEZCLAS_F2_EJERCICIOS };
