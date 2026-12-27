"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO · 04 Problemas aritméticos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Proporcionalidad compuesta",
    level: "basico",
    lesson: 2,
    statement: (
      <p>5 obreros, trabajando 6 horas al día, tardan 8 días en hacer una obra. ¿Cuántos días tardarán 4 obreros trabajando 10 horas al día?</p>
    ),
    steps: [
      { tex: String.raw`5 \cdot 6 \cdot 8 = 240`, say: "Calculamos la obra entera en horas de trabajo de un obrero: 240." },
      { tex: String.raw`4 \cdot 10 = 40`, say: "Calculamos las horas de trabajo que se hacen ahora cada día: 40." },
      { tex: String.raw`240 : 40 = 6`, say: "Repartimos la obra entre lo que se hace cada día." },
    ],
    answer: "Tardarán 6 días",
  },
  {
    title: "Reparto proporcional",
    level: "basico",
    lesson: 3,
    statement: <p>Se reparten 900 € en partes directamente proporcionales a 2, 3 y 4. ¿Cuánto toca a cada parte?</p>,
    steps: [
      { tex: String.raw`2 + 3 + 4 = 9`, say: "Sumamos las partes: 9 partes iguales." },
      { tex: String.raw`900 : 9 = 100`, say: "Calculamos lo que vale cada parte." },
      { tex: String.raw`2 \cdot 100 = 200 \quad 3 \cdot 100 = 300 \quad 4 \cdot 100 = 400`, say: "Multiplicamos por las partes de cada uno.", fig: { from: 0 } },
    ],
    answer: "200 €, 300 € y 400 €",
  },
  {
    title: "El ciclista que persigue",
    level: "basico",
    lesson: 5,
    statement: "Un ciclista sale a 20 km/h. Tres cuartos de hora después sale otro desde el mismo sitio, a 25 km/h, a perseguirlo. ¿Cuánto tarda en alcanzarlo?",
    steps: [
      { tex: String.raw`20 \cdot 0{,}75 = 15 \text{ km}`, say: "Calculamos la ventaja que lleva el primero cuando sale el segundo." },
      { tex: String.raw`25 - 20 = 5 \text{ km/h}`, say: "Cada hora, el segundo recorta 5 km de ventaja." },
      { tex: String.raw`15 : 5 = 3 \text{ h}`, say: "Dividimos la ventaja entre lo que recorta cada hora." },
    ],
    answer: "Lo alcanza en 3 horas",
  },
  {
    title: "El gasto del piso",
    level: "basico",
    lesson: 6,
    statement: "Un piso cuesta 200 000 €. Hay que pagar además un 10 % de IVA y 6 000 € de notaría y gestión. ¿Cuánto se gasta en total?",
    steps: [
      { tex: String.raw`200\,000 \cdot 1{,}10 = 220\,000`, say: "Sumamos el IVA multiplicando por 1,10." },
      { tex: String.raw`220\,000 + 6\,000 = 226\,000`, say: "Añadimos los gastos fijos." },
    ],
    answer: "226 000 €",
  },
  {
    title: "Mezcla",
    level: "medio",
    lesson: 4,
    statement: <p>Se mezclan 30 kg de café de 4 €/kg con 20 kg de café de 6,50 €/kg. ¿A cuánto sale el kilo de la mezcla?</p>,
    steps: [
      { tex: String.raw`30 \cdot 4 = 120 \qquad 20 \cdot 6{,}50 = 130`, say: "Calculamos lo que cuesta cada parte de la mezcla." },
      { tex: String.raw`120 + 130 = 250 \qquad 30 + 20 = 50`, say: "Sumamos el precio total y los kilos totales." },
      { tex: String.raw`250 : 50 = 5`, say: "Dividimos el total entre los kilos para obtener el precio medio.", note: "El precio medio queda más cerca del café del que hay más cantidad.", fig: { from: 0 } },
    ],
    answer: "El kilo de mezcla sale a 5 €",
  },
  {
    title: "Encuentro de dos coches",
    level: "medio",
    lesson: 5,
    statement: (
      <p>Dos ciudades están a 300 km. A la vez sale un coche de cada una, al encuentro del otro, a 70 km/h y a 80 km/h. ¿Cuándo y dónde se cruzan?</p>
    ),
    datos: true,
    steps: [
      { tex: String.raw`70 + 80 = 150`, say: "Sumamos las velocidades, porque van uno hacia el otro: se acercan 150 km cada hora." },
      { tex: String.raw`t = 300 : 150 = 2\ \text{h}`, say: "Calculamos el tiempo hasta cubrir los 300 km entre los dos." },
      { tex: String.raw`70 \cdot 2 = 140\ \text{km}`, say: "Calculamos lo que ha recorrido el primero.", fig: { from: 0 } },
    ],
    answer: "A las 2 horas, a 140 km de la ciudad del primero",
  },
  {
    title: "El reparto entre socios",
    level: "medio",
    lesson: 3,
    statement: "Tres socios invierten 250 000 €: el primero pone el 60 %, el segundo el 25 % y el tercero el resto. A final de año ganan un 8 % de lo invertido y se lo reparten según lo que puso cada uno. ¿Cuánto recibe cada uno?",
    steps: [
      { tex: String.raw`250\,000 \cdot 0{,}08 = 20\,000`, say: "Calculamos el beneficio total." },
      { tex: String.raw`100\,\% - 60\,\% - 25\,\% = 15\,\%`, say: "El tercero pone el 15 %." },
      { tex: String.raw`20\,000 \cdot 0{,}60 = 12\,000 \quad 20\,000 \cdot 0{,}25 = 5\,000 \quad 20\,000 \cdot 0{,}15 = 3\,000`, say: "Repartimos el beneficio con los mismos porcentajes." },
    ],
    answer: "12 000 €, 5 000 € y 3 000 €",
  },
  {
    title: "Llegan a la vez",
    level: "medio",
    lesson: 5,
    statement: "Un camión sale de A hacia B a 90 km/h. Veinte minutos después sale un coche de A a 120 km/h, y llegan a B a la vez. ¿Qué distancia hay de A a B?",
    steps: [
      { tex: String.raw`\frac{d}{90} - \frac{d}{120} = \frac{1}{3}`, say: "El camión tarda un tercio de hora más que el coche." },
      { tex: String.raw`\frac{4d - 3d}{360} = \frac{1}{3}`, say: "Restamos las fracciones con denominador común 360." },
      { tex: String.raw`d = \frac{360}{3} = 120 \text{ km}`, say: "Despejamos d." },
    ],
    answer: "120 km",
  },
  {
    title: "El precio antes de la rebaja",
    level: "medio",
    lesson: 7,
    statement: "He pagado 76,50 € por unas zapatillas rebajadas un 15 %. ¿Cuánto costaban antes?",
    steps: [
      { tex: String.raw`100\,\% - 15\,\% = 85\,\% \;\Rightarrow\; 0{,}85`, say: "Con la rebaja pagamos el 85 % del precio." },
      { tex: String.raw`0{,}85 \cdot x = 76{,}50`, say: "El 85 % del precio inicial es lo pagado." },
      { tex: String.raw`x = \frac{76{,}50}{0{,}85} = 90 \text{ €}`, say: "Despejamos dividiendo." },
    ],
    answer: "Costaban 90 €",
  },
  {
    title: "Índice de variación",
    level: "reto",
    lesson: 7,
    statement: <p>Un precio sube un 20 % y después baja un 25 %. ¿Qué variación ha tenido en total?</p>,
    steps: [
      { tex: String.raw`1{,}20 \qquad 0{,}75`, say: "Escribimos los índices: subir un 20 % es por 1,20 y bajar un 25 %, por 0,75." },
      { tex: String.raw`1{,}20 \cdot 0{,}75 = 0{,}90`, say: "Multiplicamos los índices, porque las variaciones van encadenadas." },
      { say: "Interpretamos el índice 0,90: pagamos el 90 %, así que ha bajado un 10 %." },
    ],
    answer: "Ha bajado un 10 %",
  },
  {
    title: "Interés compuesto",
    level: "reto",
    lesson: 8,
    statement: <p>Se invierten 5 000 € al 3 % anual con interés compuesto. ¿Cuánto dinero habrá al cabo de 2 años?</p>,
    steps: [
      { tex: String.raw`5\,000 \cdot 1{,}03 = 5\,150`, say: "Aplicamos el primer año: el capital crece un 3 %." },
      { tex: String.raw`5\,150 \cdot 1{,}03 = 5\,304{,}50`, say: "Aplicamos el segundo año sobre 5 150.", note: "Es interés compuesto: los intereses del primer año también generan intereses.", fig: { from: 0 } },
      { tex: String.raw`C = 5\,000 \cdot 1{,}03^2 = 5\,304{,}50`, say: "Lo hacemos de una vez: capital por el índice elevado a los años." },
    ],
    answer: "Habrá 5 304,50 €",
  },
  {
    title: "Mezcla de cafés en bolsas",
    level: "reto",
    lesson: 4,
    statement: "Un comerciante compra 20 sacos de 50 kg de café a 9 €/kg y 10 sacos de 40 kg de otro café a 12,5 €/kg. Los mezcla y los envasa en bolsas de 250 g. ¿A cuánto debe vender cada bolsa para ganar 2 € por kilo?",
    steps: [
      { tex: String.raw`1\,000 \cdot 9 = 9\,000 \qquad 400 \cdot 12{,}5 = 5\,000`, say: "Calculamos los kilos y el coste de cada café." },
      { tex: String.raw`\frac{14\,000}{1\,400} = 10 \text{ €/kg}`, say: "Dividimos el coste total entre los kilos totales: precio de la mezcla." },
      { tex: String.raw`10 + 2 = 12 \text{ €/kg}`, say: "Le sumamos la ganancia por kilo." },
      { tex: String.raw`12 : 4 = 3 \text{ €}`, say: "Una bolsa de 250 g es la cuarta parte de un kilo." },
    ],
    answer: "A 3 € cada bolsa",
  },
];

function Reparto({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const x0 = 30,
    p = 46,
    y = 90;
  const groups: [number, string, string][] = [
    [2, C.curve, "200 €"],
    [3, C.secant, "300 €"],
    [4, C.tangent, "400 €"],
  ];
  let i = 0;
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="900 euros en 9 partes">
      {groups.map(([n, color, label]) => {
        const start = i;
        i += n;
        return (
          <g key={label}>
            {Array.from({ length: n }, (_, j) => (
              <rect key={j} x={x0 + (start + j) * p} y={y} width={p} height={50} fill={`${color}${k > 0 ? "55" : "22"}`} stroke={color} strokeWidth={1.6} />
            ))}
            <text x={x0 + (start + n / 2) * p} y={y + 80} textAnchor="middle" fontSize={17} fill={color} opacity={k}>
              {label}
            </text>
          </g>
        );
      })}
      <text x={x0 + 4.5 * p} y={y - 14} textAnchor="middle" fontSize={16} fill={C.ink}>
        900 € en 9 partes de 100 €
      </text>
    </svg>
  );
}

/** Balanza de precios: 30 kg a 4 €, 20 kg a 6,50 €; la media en 5 €. */
function Mezcla({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const X = (v: number) => 60 + (v - 3) * 90;
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Precio medio de la mezcla">
      <line x1={X(3)} x2={X(7.4)} y1={170} y2={170} stroke={C.ink} strokeWidth={2} />
      {[3, 4, 5, 6, 7].map((v) => (
        <g key={v}>
          <line x1={X(v)} x2={X(v)} y1={164} y2={176} stroke={C.ink} />
          <text x={X(v)} y={196} textAnchor="middle" fontSize={14} fill={C.muted}>
            {`${v} €`}
          </text>
        </g>
      ))}
      <rect x={X(4) - 30} y={170 - 30 * 3} width={60} height={30 * 3} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.8} />
      <text x={X(4)} y={170 - 100} textAnchor="middle" fontSize={15} fill={C.curve}>
        30 kg
      </text>
      <rect x={X(6.5) - 30} y={170 - 20 * 3} width={60} height={20 * 3} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={1.8} />
      <text x={X(6.5)} y={170 - 70} textAnchor="middle" fontSize={15} fill={C.secant}>
        20 kg
      </text>
      <g opacity={k}>
        <path d={`M${X(5)},176 l-12,22 h24 z`} fill={C.derivative} />
        <text x={X(5)} y={218} textAnchor="middle" fontSize={16} fill={C.derivative}>
          5 €
        </text>
      </g>
    </svg>
  );
}

/** Carretera de 300 km con los dos coches que se acercan. */
function Coches({ beat }: { beat: number }) {
  const t = useTween(beat >= 3 ? 2 : 0, beat, 2000);
  const X = (km: number) => 40 + km * 1.33;
  const car = (km: number, color: string, label: string) => (
    <g>
      <rect x={X(km) - 16} y={98} width={32} height={18} rx={5} fill={color} />
      <circle cx={X(km) - 9} cy={118} r={4} fill={C.ink} />
      <circle cx={X(km) + 9} cy={118} r={4} fill={C.ink} />
      <text x={X(km)} y={88} textAnchor="middle" fontSize={14} fill={color}>
        {label}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Dos coches que se encuentran">
      <line x1={X(0)} x2={X(300)} y1={124} y2={124} stroke={C.ink} strokeWidth={3} />
      <text x={X(0)} y={150} textAnchor="middle" fontSize={14} fill={C.muted}>
        A
      </text>
      <text x={X(300)} y={150} textAnchor="middle" fontSize={14} fill={C.muted}>
        B
      </text>
      <rect x={X(0)} y={130} width={X(70 * t) - X(0)} height={6} fill={`${C.curve}66`} />
      <rect x={X(300 - 80 * t)} y={130} width={X(300) - X(300 - 80 * t)} height={6} fill={`${C.secant}66`} />
      {car(70 * t, C.curve, "70 km/h")}
      {car(300 - 80 * t, C.secant, "80 km/h")}
      <Show at={3} beat={beat}>
        <text x={X(140)} y={180} textAnchor="middle" fontSize={17} fill={C.derivative}>
          140 km de A
        </text>
      </Show>
    </svg>
  );
}

/** Barras del capital: 5 000, 5 150 y 5 304,50. */
function Capital({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const vals: [string, number][] = [
    ["hoy", 5000],
    ["1 año", 5150],
    ["2 años", 5304.5],
  ];
  const s = (v: number) => (v - 4800) * 0.36;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Capital año a año">
      <line x1={60} x2={440} y1={200} y2={200} stroke={C.ink} />
      {vals.map(([t, v], i) => (
        <g key={t} opacity={i === 0 ? 1 : k}>
          <rect x={90 + i * 120} y={200 - s(v)} width={70} height={s(v)} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.8} />
          <text x={125 + i * 120} y={200 - s(v) - 8} textAnchor="middle" fontSize={15} fill={C.tangent}>
            {v === 5304.5 ? "5 304,50" : v === 5150 ? "5 150" : "5 000"}
          </text>
          <text x={125 + i * 120} y={220} textAnchor="middle" fontSize={14} fill={C.muted}>
            {t}
          </text>
        </g>
      ))}
      <text x={60} y={30} fontSize={13} fill={C.muted}>
        (eje cortado: empieza en 4 800)
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Reparto,
  null,
  null,
  Mezcla,
  Coches,
  null,
  null,
  null,
  null,
  Capital,
  null,
];

export default function AritmeticosEjercicios() {
  return (
    <ExerciseNotebook id="e4e-aritmeticos" title="Problemas aritméticos" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ARITMETICOS4_EJERCICIOS };
