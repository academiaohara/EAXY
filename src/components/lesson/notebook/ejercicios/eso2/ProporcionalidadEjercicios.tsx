"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { HundredSquare } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 04 Proporcionalidad y porcentajes: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Proporcionalidad directa",
    level: "basico",
    lesson: 1,
    statement: <p>5 cuadernos cuestan 8,75 €. ¿Cuánto cuestan 8 cuadernos?</p>,
    steps: [
      { say: "Comprobamos que es directa: más cuadernos, más dinero, en la misma proporción." },
      { tex: String.raw`8{,}75 : 5 = 1{,}75`, say: "Reducimos a la unidad: lo que cuesta un cuaderno." },
      { tex: String.raw`8 \cdot 1{,}75 = 14`, say: "Multiplicamos por los 8 cuadernos.", fig: { from: 0 } },
    ],
    answer: "8 cuadernos cuestan 14 €",
  },
  {
    title: "Proporcionalidad inversa",
    level: "basico",
    lesson: 2,
    statement: <p>6 grifos iguales llenan un depósito en 4 horas. ¿Cuánto tardarían 8 grifos?</p>,
    datos: true,
    steps: [
      { say: "Comprobamos que es inversa: más grifos, menos tiempo, y el producto se mantiene." },
      { tex: String.raw`6 \cdot 4 = 24`, say: "Calculamos lo que tardaría un solo grifo: 24 horas." },
      { tex: String.raw`24 : 8 = 3`, say: "Repartimos el trabajo entre los 8 grifos.", fig: { from: 0 } },
    ],
    answer: "8 grifos tardarían 3 horas",
  },
  {
    title: "El tren más rápido",
    level: "basico",
    lesson: 2,
    statement: "Un tren a 90 km/h hace un recorrido en 6 horas. ¿Cuánto tardaría a 100 km/h?",
    steps: [
      { say: "A más velocidad, menos tiempo: es una proporcionalidad inversa." },
      { tex: String.raw`90 \cdot 6 = 540 \text{ km}`, say: "Calculamos lo que se mantiene fijo: la longitud del recorrido." },
      { tex: String.raw`540 : 100 = 5{,}4 \text{ h}`, say: "Dividimos el recorrido entre la nueva velocidad." },
      { tex: String.raw`0{,}4 \cdot 60 = 24 \text{ min}`, say: "Pasamos la parte decimal de la hora a minutos." },
    ],
    answer: "Tardaría 5 h 24 min",
  },
  {
    title: "El jersey rebajado",
    level: "basico",
    lesson: 4,
    statement: "Un jersey que costaba 50 € se vende en rebajas por 42 €. ¿Qué tanto por ciento se ha rebajado?",
    steps: [
      { tex: String.raw`50 - 42 = 8`, say: "Calculamos cuántos euros se ha rebajado." },
      { tex: String.raw`\frac{8}{50} = \frac{16}{100}`, say: "Escribimos la rebaja como fracción del precio de antes y la pasamos a centésimas." },
      { tex: String.raw`\frac{16}{100} = 16\,\%`, say: "16 de cada 100 es el 16 %." },
    ],
    answer: "Se ha rebajado un 16 %",
  },
  {
    title: "Calcular un porcentaje",
    level: "medio",
    lesson: 3,
    statement: <p>En un instituto de 260 alumnos, el 35 % va en bici. ¿Cuántos alumnos son?</p>,
    steps: [
      { tex: String.raw`35\,\% = 0{,}35`, say: "Escribimos el porcentaje como decimal: 35 de cada 100.", fig: { from: 0 } },
      { tex: String.raw`0{,}35 \cdot 260 = 91`, say: "Multiplicamos el total por ese decimal." },
    ],
    answer: "Van en bici 91 alumnos",
  },
  {
    title: "Subida de sueldo",
    level: "medio",
    lesson: 4,
    statement: <p>Un sueldo de 1 250 € sube un 4 %. ¿Cuál es el sueldo nuevo?</p>,
    steps: [
      { tex: String.raw`100\,\% + 4\,\% = 104\,\%`, say: "Sumamos al sueldo entero la subida del 4 %." },
      { tex: String.raw`104\,\% = 1{,}04`, say: "Lo escribimos como decimal: el índice de variación." },
      { tex: String.raw`1\,250 \cdot 1{,}04 = 1\,300`, say: "Hacemos una sola multiplicación.", fig: { from: 0 } },
    ],
    answer: "El sueldo nuevo es 1 300 €",
  },
  {
    title: "La etapa del ciclista",
    level: "medio",
    lesson: 1,
    statement: "Un ciclista recorre 30 km en una hora y cuarto. A esa velocidad, ¿cuánto tardaría en hacer una etapa de 66 km?",
    steps: [
      { tex: String.raw`1 \text{ h } 15 \text{ min} = 1{,}25 \text{ h}`, say: "Escribimos una hora y cuarto en horas: un cuarto de hora es 0,25 h." },
      { tex: String.raw`30 : 1{,}25 = 24 \text{ km/h}`, say: "Reducimos a la unidad: los kilómetros que hace en una hora." },
      { tex: String.raw`66 : 24 = 2{,}75 \text{ h}`, say: "A más kilómetros, más tiempo: es directa. Dividimos la etapa entre lo que hace en una hora." },
      { tex: String.raw`0{,}75 \cdot 60 = 45 \text{ min}`, say: "Pasamos 0,75 h a minutos." },
    ],
    answer: "Tardaría 2 h 45 min",
  },
  {
    title: "Las habitaciones del hotel",
    level: "medio",
    lesson: 3,
    statement: "Un hotel tiene 153 habitaciones ocupadas, que son el 85 % del total. ¿Cuántas habitaciones tiene el hotel?",
    steps: [
      { tex: String.raw`85\,\% \text{ de } x = 153`, say: "Conocemos la parte y el porcentaje; nos falta el total." },
      { tex: String.raw`153 : 85 = 1{,}8`, say: "Calculamos cuántas habitaciones son el 1 %." },
      { tex: String.raw`1{,}8 \cdot 100 = 180`, say: "El total es el 100 %." },
      { tex: String.raw`x = \frac{153}{0{,}85} = 180`, say: "En una sola cuenta: dividimos la parte entre el porcentaje en forma decimal." },
    ],
    answer: "El hotel tiene 180 habitaciones",
  },
  {
    title: "El embalse en verano",
    level: "medio",
    lesson: 4,
    statement: "Un embalse tenía 750 dam³ de agua a principios de verano. Durante el verano sus reservas bajan un 68 %. ¿Cuánta agua tiene al final?",
    steps: [
      { tex: String.raw`100\,\% - 68\,\% = 32\,\%`, say: "Si baja un 68 %, queda el 32 % del agua." },
      { tex: String.raw`750 \cdot 0{,}32 = 240`, say: "Multiplicamos por el índice de variación, 0,32." },
    ],
    answer: "Le quedan 240 dam³",
    answerTex: String.raw`240 \text{ dam}^3`,
  },
  {
    title: "Dos descuentos seguidos",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        Un abrigo de 80 € se rebaja un 20 %, y sobre el precio rebajado se hace otro 10 %. ¿Cuánto cuesta al final? ¿Es lo mismo
        que un 30 %?
      </p>
    ),
    steps: [
      { tex: String.raw`80 \cdot 0{,}80 = 64`, say: "Aplicamos el primer descuento: con el 20 % menos, pagamos el 80 %." },
      { tex: String.raw`64 \cdot 0{,}90 = 57{,}60`, say: "Aplicamos el segundo descuento sobre 64, no sobre 80.", fig: { from: 0 } },
      { tex: String.raw`0{,}80 \cdot 0{,}90 = 0{,}72`, say: "Multiplicamos los dos índices: pagamos el 72 %, un descuento del 28 %." },
      { tex: String.raw`80 \cdot 0{,}70 = 56`, say: "Comparamos con un descuento del 30 %: no es lo mismo." },
    ],
    answer: "Cuesta 57,60 €; es un descuento del 28 %, no del 30 %",
  },
  {
    title: "El precio antes de la rebaja",
    level: "reto",
    lesson: 4,
    statement: <p>Después de una rebaja del 15 %, unas zapatillas cuestan 68 €. ¿Cuánto costaban antes?</p>,
    steps: [
      { tex: String.raw`100\,\% - 15\,\% = 85\,\%`, say: "Vemos que los 68 € son el 85 % del precio de antes." },
      { tex: String.raw`0{,}85 \cdot x = 68`, say: "Llamamos x al precio original.", fig: { from: 0 } },
      { tex: String.raw`x = 68 : 0{,}85 = 80`, say: "Dividimos para deshacer la multiplicación." },
      { tex: String.raw`80 \cdot 0{,}85 = 68`, say: "Comprobamos el resultado." },
    ],
    answer: "Costaban 80 €",
  },
  {
    title: "Los intereses del préstamo",
    level: "reto",
    lesson: 3,
    statement: "Pedimos un préstamo de 8 000 € al 4,5 % anual. ¿Cuántos intereses pagamos si lo devolvemos a los 4 meses?",
    steps: [
      { tex: String.raw`8\,000 \cdot 0{,}045 = 360`, say: "Calculamos los intereses de un año entero: el 4,5 % de 8 000." },
      { tex: String.raw`360 : 12 = 30`, say: "El porcentaje es anual: repartimos entre los 12 meses." },
      { tex: String.raw`30 \cdot 4 = 120`, say: "Multiplicamos por los 4 meses del préstamo." },
    ],
    answer: "Pagamos 120 € de intereses",
  },
];

/** Tabla cuadernos → euros. */
function Tabla({ beat }: { beat: number }) {
  const rows: [string, string, number][] = [
    ["5", "8,75", 0],
    ["1", "1,75", 2],
    ["8", "14", 3],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Tabla de cuadernos y euros">
      <text x={170} y={40} textAnchor="middle" fontSize={18} fill={C.muted}>
        cuadernos
      </text>
      <text x={310} y={40} textAnchor="middle" fontSize={18} fill={C.muted}>
        €
      </text>
      <line x1={110} x2={370} y1={52} y2={52} stroke={C.ink} />
      <line x1={240} x2={240} y1={22} y2={220} stroke={C.ink} />
      {rows.map(([a, b, at], i) => (
        <Show key={a} at={at} beat={beat}>
          <text x={170} y={92 + i * 56} textAnchor="middle" fontSize={26} fill={i === 2 ? C.derivative : C.ink}>
            {a}
          </text>
          <text x={310} y={92 + i * 56} textAnchor="middle" fontSize={26} fill={i === 2 ? C.derivative : C.ink}>
            {b}
          </text>
        </Show>
      ))}
      <Show at={2} beat={beat}>
        <text x={400} y={124} fontSize={16} fill={C.secant}>
          : 5
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={400} y={180} fontSize={16} fill={C.secant}>
          · 8
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulos de área 24: 6 grifos × 4 h y 8 grifos × 3 h. */
function Grifos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 26;
  const rect = (x: number, cols: number, rows: number, color: string, opacity = 1) => (
    <g opacity={opacity}>
      {Array.from({ length: cols * rows }, (_, i) => (
        <rect key={i} x={x + (i % cols) * u} y={40 + Math.floor(i / cols) * u} width={u} height={u} fill={`${color}44`} stroke={color} strokeWidth={0.8} />
      ))}
      <rect x={x} y={40} width={cols * u} height={rows * u} fill="none" stroke={color} strokeWidth={2} />
      <text x={x + (cols * u) / 2} y={40 + rows * u + 24} textAnchor="middle" fontSize={16} fill={color}>
        {cols} grifos
      </text>
      <text x={x - 8} y={40 + (rows * u) / 2 + 5} textAnchor="end" fontSize={16} fill={color}>
        {rows} h
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="6 grifos por 4 horas y 8 grifos por 3 horas">
      {rect(40, 6, 4, C.curve)}
      {rect(250, 8, 3, C.tangent, k)}
    </svg>
  );
}

/** Cuadrado de 100: 35 casillas de cada 100. */
function Cien({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 1 ? 35 : 0, beat, 1400));
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="35 de cada 100">
      <HundredSquare x={150} y={20} size={200} cells={cells} color={C.curve} />
      <text x={370} y={124} fontSize={20} fill={C.curve}>
        35 %
      </text>
    </svg>
  );
}

/** Barra del sueldo: 100 % más un trozo de 4 %. */
function Sueldo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1200);
  const x = 40,
    w = 360,
    y = 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Sueldo más un 4 por ciento">
      <rect x={x} y={y} width={w} height={50} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
      <text x={x + w / 2} y={y + 32} textAnchor="middle" fontSize={18} fill={C.curve}>
        1 250 € · 100 %
      </text>
      <rect x={x + w} y={y} width={w * 0.04 * k} height={50} fill={`${C.tangent}77`} stroke={C.tangent} strokeWidth={2} opacity={k} />
      <Show at={3} beat={beat}>
        <text x={x + w + 8} y={y - 10} textAnchor="middle" fontSize={15} fill={C.tangent}>
          + 4 %
        </text>
        <text x={x + (w * 1.04) / 2} y={y + 86} textAnchor="middle" fontSize={20} fill={C.derivative}>
          1 300 € · 104 %
        </text>
      </Show>
    </svg>
  );
}

/** El abrigo: barra de 80 € que encoge dos veces. */
function Descuentos({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const x = 40,
    full = 400;
  const bar = (y: number, frac: number, color: string, label: string) => (
    <g>
      <rect x={x} y={y} width={full * frac} height={40} fill={`${color}44`} stroke={color} strokeWidth={2} />
      <text x={x + full * frac + 10} y={y + 26} fontSize={17} fill={color}>
        {label}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Precio del abrigo tras dos descuentos">
      <rect x={x} y={30} width={full * 0.8} height={40} fill="none" stroke={C.muted} strokeDasharray="4 4" />
      {bar(30, 0.8 * (1 - 0.2 * k), C.curve, k > 0.5 ? "64 €" : "80 €")}
      <g opacity={k}>
        {bar(100, 0.8 * 0.8 * (1 - 0.1 * k), C.tangent, "57,60 €")}
      </g>
    </svg>
  );
}

/** Barra del precio original con el 85 % pintado. */
function Original({ beat }: { beat: number }) {
  const x = 40,
    w = 400,
    y = 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="68 euros son el 85 por ciento">
      <rect x={x} y={y} width={w * 0.85} height={50} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
      <rect x={x + w * 0.85} y={y} width={w * 0.15} height={50} fill="#fffef7" stroke={C.derivative} strokeWidth={2} strokeDasharray="5 4" />
      <text x={x + (w * 0.85) / 2} y={y + 32} textAnchor="middle" fontSize={18} fill={C.curve}>
        68 € · 85 %
      </text>
      <text x={x + w * 0.925} y={y + 32} textAnchor="middle" fontSize={15} fill={C.derivative}>
        15 %
      </text>
      <Show at={2} beat={beat}>
        <path d={`M${x},${y + 66} q${w / 2},30 ${w},0`} fill="none" stroke={C.ink} strokeWidth={1.8} />
        <text x={x + w / 2} y={y + 110} textAnchor="middle" fontSize={20} fill={C.ink}>
          x · 100 %
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Tabla,
  Grifos,
  null,
  null,
  Cien,
  Sueldo,
  null,
  null,
  null,
  Descuentos,
  Original,
  null,
];

export default function ProporcionalidadEjercicios() {
  return (
    <ExerciseNotebook
      id="e2e-proporcionalidad"
      title="Proporcionalidad y porcentajes"
      level="2.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as PROPORCIONALIDAD2_EJERCICIOS };
