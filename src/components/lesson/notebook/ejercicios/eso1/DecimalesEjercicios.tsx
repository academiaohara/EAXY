"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine, UnitTable, dec } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 05 Los números decimales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Órdenes de unidades",
    level: "basico",
    lesson: 1,
    statement: <p>¿Cuántas unidades, décimas, centésimas y milésimas tiene 3,407?</p>,
    steps: [
      { say: "Leemos la parte entera, antes de la coma: 3 unidades.", fig: { from: 0 } },
      { say: "Leemos las cifras después de la coma: 4 décimas, 0 centésimas y 7 milésimas.", fig: { from: 1 } },
      { tex: String.raw`3{,}407 = 3 + 0{,}4 + 0{,}007`, say: "Escribimos el número descompuesto por órdenes." },
    ],
    answer: "3 unidades, 4 décimas, 0 centésimas y 7 milésimas",
  },
  {
    title: "Ordenar decimales",
    level: "basico",
    lesson: 1,
    statement: <p>Ordena de menor a mayor: 2,5; 2,48 y 2,503.</p>,
    steps: [
      { tex: String.raw`2{,}500 \qquad 2{,}480 \qquad 2{,}503`, say: "Ponemos tres decimales a todos, añadiendo ceros." },
      { tex: String.raw`480 < 500 < 503`, say: "Comparamos las milésimas como si fueran números enteros.", fig: { from: 0 } },
      { tex: String.raw`2{,}48 < 2{,}5 < 2{,}503`, say: "Quitamos los ceros que habíamos añadido." },
    ],
    answer: "2,48 < 2,5 < 2,503",
  },
  {
    title: "Restar decimales",
    level: "medio",
    lesson: 2,
    statement: "Calcula: $$12{,}5 - 3{,}78$$",
    steps: [
      { tex: String.raw`12{,}50 - 3{,}78`, say: "Colocamos coma debajo de coma y completamos con un 0." },
      { tex: String.raw`12{,}50 - 3{,}78 = 8{,}72`, say: "Restamos como siempre, llevándonos, y bajamos la coma.", fig: { from: 0 } },
      { tex: String.raw`8{,}72 + 3{,}78 = 12{,}50`, say: "Comprobamos sumando." },
    ],
    answer: "12,5 − 3,78 = 8,72",
  },
  {
    title: "Multiplicar decimales",
    level: "medio",
    lesson: 2,
    statement: String.raw`Calcula: $$2{,}4 \cdot 1{,}5$$`,
    steps: [
      { tex: String.raw`24 \cdot 15 = 360`, say: "Multiplicamos sin fijarnos en las comas." },
      {
        tex: String.raw`2{,}4 \cdot 1{,}5 = 3{,}60 = 3{,}6`,
        say: "Separamos dos cifras por la derecha, porque entre los dos factores hay 2 decimales.",
        fig: { from: 0 },
      },
    ],
    answer: "2,4 · 1,5 = 3,6",
  },
  {
    title: "Dividir entre un decimal",
    level: "reto",
    lesson: 3,
    statement: "Calcula: $$7{,}2 : 0{,}03$$",
    steps: [
      {
        tex: String.raw`7{,}2 : 0{,}03 = 720 : 3`,
        say: "Multiplicamos los dos números por 100 para quitar la coma del divisor.",
        note: "Si multiplicamos dividendo y divisor por el mismo número, el cociente no cambia.",
        fig: { from: 0 },
      },
      { tex: String.raw`720 : 3 = 240`, say: "Hacemos la división normal." },
      { tex: String.raw`0{,}03 \cdot 240 = 7{,}2`, say: "Comprobamos: divisor por cociente." },
    ],
    answer: "7,2 : 0,03 = 240",
  },
  {
    title: "Pagar a medias",
    level: "reto",
    lesson: 3,
    statement: (
      <p>Tres amigos pagan a partes iguales una pizza de 13,50 € y dos refrescos de 1,95 € cada uno. ¿Cuánto paga cada uno?</p>
    ),
    steps: [
      { tex: String.raw`2 \cdot 1{,}95 = 3{,}90`, say: "Calculamos lo que cuestan los dos refrescos." },
      { tex: String.raw`13{,}50 + 3{,}90 = 17{,}40`, say: "Sumamos todo." },
      { tex: String.raw`17{,}40 : 3 = 5{,}80`, say: "Dividimos entre tres.", fig: { from: 0 } },
    ],
    answer: "Cada uno paga 5,80 €",
  },
];

/** Tabla de órdenes con las cifras de 3,407. */
function Ordenes({ beat }: { beat: number }) {
  const digits: (string | null)[] = beat >= 2 ? ["3", "4", "0", "7"] : beat >= 1 ? ["3", null, null, null] : [null, null, null, null];
  const lit = beat === 1 ? [0] : beat >= 2 ? [1, 2, 3] : [];
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Tabla de órdenes de 3,407">
      <UnitTable units={["U", "d", "c", "m"]} digits={digits} comma={0} y={40} lit={lit} />
    </svg>
  );
}

/** 2,48; 2,5 y 2,503 en la recta, muy de cerca. */
function Cerca({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 3 : 0, beat, 1500);
  const values: [number, string, string][] = [
    [2.48, "2,48", C.curve],
    [2.5, "2,5", C.secant],
    [2.503, "2,503", C.point],
  ];
  return (
    <NumberLine label="2,48; 2,5 y 2,503 en la recta" min={2.47} max={2.51} tick={0.001} every={10} height={220} y={130} fmt={(v) => dec(v, 2)}>
      {(line) =>
        values.map(([v, label, color], i) =>
          t > i + 0.5 ? <Mark key={label} line={line} at={v} label={label} color={color} above={i !== 2} /> : null,
        )
      }
    </NumberLine>
  );
}

/** Resta en columna con las comas alineadas. */
function Columna({ beat }: { beat: number }) {
  const cols = ["1", "2", ",", "5", "0"];
  const sub = ["", "3", ",", "7", "8"];
  const res = ["", "8", ",", "7", "2"];
  const shown = Math.round(useTween(beat >= 2 ? 5 : 0, beat, 1500));
  const x = (i: number) => 170 + i * 34;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Resta en columna 12,50 menos 3,78">
      {cols.map((c, i) => (
        <text key={i} x={x(i)} y={80} textAnchor="middle" fontSize={34} fill={i === 4 ? C.derivative : C.ink}>
          {c}
        </text>
      ))}
      <text x={x(0) - 30} y={130} textAnchor="middle" fontSize={34} fill={C.ink}>
        −
      </text>
      {sub.map((c, i) => (
        <text key={i} x={x(i)} y={130} textAnchor="middle" fontSize={34} fill={C.ink}>
          {c}
        </text>
      ))}
      <line x1={x(0) - 44} x2={x(4) + 22} y1={148} y2={148} stroke={C.ink} strokeWidth={2.4} />
      {res.map((c, i) =>
        4 - i < shown ? (
          <text key={i} x={x(i)} y={196} textAnchor="middle" fontSize={34} fill={C.tangent}>
            {c}
          </text>
        ) : null,
      )}
      <Show at={1} beat={beat}>
        <text x={x(4)} y={36} textAnchor="middle" fontSize={15} fill={C.derivative}>
          +0
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulo de 2,4 × 1,5 sobre cuadrados unidad: 3,6 unidades de área. */
function AreaDecimal({ beat }: { beat: number }) {
  const u = 100;
  const fill = useTween(beat >= 2 ? 1 : 0, beat, 1300);
  const x0 = 60,
    y0 = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 2,4 por 1,5">
      {[0, 1, 2].map((i) =>
        [0, 1].map((j) => (
          <rect key={`${i}${j}`} x={x0 + i * u} y={y0 + j * u} width={u} height={u} fill="none" stroke="#c9cde2" strokeWidth={1.4} />
        )),
      )}
      <rect x={x0} y={y0} width={2.4 * u * fill} height={1.5 * u} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={2} />
      <text x={x0 + 1.2 * u} y={y0 + 1.5 * u + 30} textAnchor="middle" fontSize={18} fill={C.curve}>
        2,4
      </text>
      <text x={x0 - 12} y={y0 + 0.75 * u + 6} textAnchor="end" fontSize={18} fill={C.curve}>
        1,5
      </text>
      <Show at={2} beat={beat}>
        <text x={x0 + 1.2 * u} y={y0 + 0.8 * u} textAnchor="middle" fontSize={24} fill={C.derivative}>
          3,6
        </text>
      </Show>
    </svg>
  );
}

/** ×100 a los dos números: el cociente no cambia. */
function Por100({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1200);
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Multiplicar dividendo y divisor por 100">
      <text x={240} y={60} textAnchor="middle" fontSize={34} fill={C.ink}>
        7,2 : 0,03
      </text>
      <g opacity={t}>
        <path d="M170,78 q-22,48 0,92" fill="none" stroke={C.secant} strokeWidth={2} />
        <path d="M320,78 q22,48 0,92" fill="none" stroke={C.secant} strokeWidth={2} />
        <text x={140} y={130} textAnchor="end" fontSize={18} fill={C.secant}>
          · 100
        </text>
        <text x={350} y={130} fontSize={18} fill={C.secant}>
          · 100
        </text>
        <text x={240} y={206} textAnchor="middle" fontSize={34} fill={C.tangent}>
          720 : 3
        </text>
      </g>
    </svg>
  );
}

/** La cuenta total partida en tres partes iguales. */
function Partes({ beat }: { beat: number }) {
  const t = useTween(beat >= 3 ? 1 : 0, beat, 1300);
  const x = 40,
    w = 400;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="17,40 euros entre tres">
      <text x={240} y={60} textAnchor="middle" fontSize={20} fill={C.ink}>
        17,40 €
      </text>
      <rect x={x} y={80} width={w} height={60} rx={6} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
      {[1, 2].map((k) => (
        <line key={k} x1={x + (k * w) / 3} x2={x + (k * w) / 3} y1={74} y2={146} stroke={C.derivative} strokeWidth={2.4} opacity={t} />
      ))}
      {[0, 1, 2].map((k) => (
        <text key={k} x={x + ((k + 0.5) * w) / 3} y={118} textAnchor="middle" fontSize={20} fill={C.derivative} opacity={t}>
          5,80 €
        </text>
      ))}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Ordenes, Cerca, Columna, AreaDecimal, Por100, Partes];

export default function DecimalesEjercicios() {
  return (
    <ExerciseNotebook id="e1e-decimales" title="Los números decimales" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as DECIMALES_EJERCICIOS };
