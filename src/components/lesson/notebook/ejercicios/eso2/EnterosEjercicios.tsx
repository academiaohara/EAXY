"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Jump, Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 01 Divisibilidad y números enteros: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Árbol de factores",
    level: "basico",
    lesson: 3,
    statement: <p>Descompón 180 en factores primos.</p>,
    steps: [
      { tex: String.raw`180 = 18 \cdot 10`, say: "Partimos el número en dos factores que conocemos bien." },
      { tex: String.raw`18 = 2 \cdot 3 \cdot 3 \qquad 10 = 2 \cdot 5`, say: "Seguimos partiendo cada rama hasta que solo queden primos.", fig: { from: 0 } },
      { tex: String.raw`180 = 2^2 \cdot 3^2 \cdot 5`, say: "Juntamos las hojas del árbol y agrupamos en potencias." },
    ],
    answer: "180 = 2² · 3² · 5",
    answerTex: String.raw`180 = 2^2 \cdot 3^2 \cdot 5`,
  },
  {
    title: "Sumas y restas de enteros",
    level: "basico",
    lesson: 6,
    statement: "Calcula: $$(-7) + (+12) - (-3) - 5$$",
    steps: [
      { tex: String.raw`-7 + 12 + 3 - 5`, say: "Quitamos los paréntesis: restar un negativo es sumar." },
      { tex: String.raw`12 + 3 = 15 \qquad -7 - 5 = -12`, say: "Juntamos por un lado lo que sumamos y por otro lo que restamos." },
      { tex: String.raw`15 - 12 = 3`, say: "Restamos: gana el positivo por 3.", fig: { from: 0 } },
    ],
    answer: "El resultado es 3",
  },
  {
    title: "Cortar dos cuerdas",
    level: "basico",
    lesson: 5,
    statement: (
      <p>
        Tenemos dos cuerdas de 20 m y de 30 m. Queremos cortarlas en trozos iguales, lo más largos posible y sin que sobre
        nada. ¿Cuánto mide cada trozo? ¿Cuántos trozos salen?
      </p>
    ),
    steps: [
      { say: "El trozo tiene que caber justo en 20 y en 30: buscamos un divisor común, el mayor." },
      { tex: String.raw`20 = 2^2 \cdot 5 \qquad 30 = 2 \cdot 3 \cdot 5`, say: "Descomponemos los dos números." },
      { tex: String.raw`\text{m.c.d.}(20,\,30) = 2 \cdot 5 = 10`, say: "Tomamos los primos comunes con el menor exponente." },
      { tex: String.raw`20 : 10 = 2 \qquad 30 : 10 = 3 \qquad 2 + 3 = 5`, say: "Contamos los trozos de cada cuerda." },
    ],
    answer: "Trozos de 10 m; salen 5",
  },
  {
    title: "La regla de los signos",
    level: "medio",
    lesson: 7,
    statement: String.raw`Calcula: $$(-3) \cdot (+4) : (-6)$$`,
    steps: [
      { tex: String.raw`(-3) \cdot (+4) = -12`, say: "Multiplicamos: menos por más, menos." },
      { tex: String.raw`(-12) : (-6) = +2`, say: "Dividimos, de izquierda a derecha: menos entre menos, más.", fig: { from: 0 } },
    ],
    answer: "El resultado es +2",
  },
  {
    title: "Potencias de base negativa",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula: $$(-2)^3 \cdot (-2)^2$$`,
    steps: [
      { tex: String.raw`(-2)^3 \cdot (-2)^2 = (-2)^{3+2} = (-2)^5`, say: "Sumamos los exponentes, porque la base es la misma." },
      { tex: String.raw`(-2)^5 = -32`, say: "Calculamos la potencia: con exponente impar, el signo menos se queda." },
      { tex: String.raw`(-8) \cdot (+4) = -32`, say: "Lo comprobamos haciendo cada potencia por separado." },
    ],
    answer: "(−2)³ · (−2)² = −32",
    answerTex: String.raw`(-2)^3 \cdot (-2)^2 = -32`,
  },
  {
    title: "Los botes de mermelada",
    level: "medio",
    lesson: 1,
    statement: (
      <p>
        Queremos envasar 80 botes de mermelada en cajas iguales, todas llenas y con el mismo número de botes. ¿De cuántas
        formas distintas se puede hacer? Di en cada caso cuántas cajas y cuántos botes por caja.
      </p>
    ),
    steps: [
      { say: "Si en cada caja van b botes, b tiene que ser un divisor de 80: así no sobra ninguno." },
      {
        tex: String.raw`80 = 1 \cdot 80 = 2 \cdot 40 = 4 \cdot 20 = 5 \cdot 16 = 8 \cdot 10`,
        say: "Buscamos todas las parejas de números que multiplicados dan 80.",
      },
      {
        tex: String.raw`1,\ 2,\ 4,\ 5,\ 8,\ 10,\ 16,\ 20,\ 40,\ 80`,
        say: "Cada pareja da dos formas: 2 cajas de 40 o 40 cajas de 2. Escribimos los 10 divisores.",
      },
    ],
    answer: "10 formas: tantas como divisores tiene 80",
  },
  {
    title: "Equipos sin mezclar clases",
    level: "medio",
    lesson: 5,
    statement: (
      <p>
        En 2.º A hay 24 alumnos y en 2.º B, 30. Queremos hacer equipos, todos con el mismo número de miembros, sin mezclar
        alumnos de las dos clases. ¿De cuántos miembros pueden ser los equipos?
      </p>
    ),
    steps: [
      { tex: String.raw`24\!: \ 1,\ 2,\ 3,\ 4,\ 6,\ 8,\ 12,\ 24`, say: "Escribimos los divisores de 24: así repartimos 2.º A sin que sobre nadie." },
      { tex: String.raw`30\!: \ 1,\ 2,\ 3,\ 5,\ 6,\ 10,\ 15,\ 30`, say: "Hacemos lo mismo con 30, para 2.º B." },
      { tex: String.raw`1,\ 2,\ 3,\ 6`, say: "Nos quedamos con los divisores comunes: el tamaño tiene que valer para las dos clases." },
      {
        tex: String.raw`2\!: \ 12 + 15 = 27 \qquad 3\!: \ 8 + 10 = 18 \qquad 6\!: \ 4 + 5 = 9`,
        say: "Contamos cuántos equipos salen con cada tamaño (sin contar los equipos de uno).",
      },
    ],
    answer: "De 2, 3 o 6 miembros (27, 18 o 9 equipos)",
  },
  {
    title: "Embaldosar el suelo",
    level: "reto",
    lesson: 5,
    statement: (
      <p>
        Un suelo rectangular mide 360 cm por 240 cm. Queremos cubrirlo con baldosas cuadradas, todas iguales, lo más grandes
        posible y sin cortar ninguna. ¿Cuánto mide el lado de cada baldosa? ¿Cuántas hacen falta?
      </p>
    ),
    datos: true,
    steps: [
      { say: "Buscamos el m.c.d.: el lado tiene que caber justo en 360 y en 240, y ser el mayor." },
      { tex: String.raw`360 = 2^3 \cdot 3^2 \cdot 5 \qquad 240 = 2^4 \cdot 3 \cdot 5`, say: "Descomponemos los dos números." },
      { tex: String.raw`\text{m.c.d.}(360,\,240) = 2^3 \cdot 3 \cdot 5 = 120`, say: "Tomamos los primos comunes con el menor exponente." },
      {
        tex: String.raw`360 : 120 = 3 \qquad 240 : 120 = 2 \qquad 3 \cdot 2 = 6`,
        say: "Contamos las baldosas: 3 a lo largo y 2 a lo ancho.",
        fig: { from: 0 },
      },
    ],
    answer: "Baldosas de 120 cm de lado; hacen falta 6",
  },
  {
    title: "Raíz cuadrada exacta",
    level: "reto",
    lesson: 9,
    statement: <p>Calcula las raíces cuadradas de 144. ¿Tiene raíz cuadrada −16?</p>,
    steps: [
      { tex: String.raw`144 = 2^4 \cdot 3^2`, say: "Descomponemos: todos los exponentes son pares." },
      { tex: String.raw`\sqrt{144} = 2^2 \cdot 3 = 12`, say: "Dividimos cada exponente entre 2.", fig: { from: 0 } },
      { tex: String.raw`12^2 = 144 \qquad (-12)^2 = 144`, say: "Añadimos la raíz negativa, porque −12 al cuadrado también da 144." },
      { tex: String.raw`(+4)^2 = 16 \qquad (-4)^2 = 16`, say: "Comprobamos que −16 no tiene raíz: ningún entero al cuadrado da negativo." },
    ],
    answer: "Las raíces de 144 son 12 y −12; −16 no tiene raíz cuadrada",
  },
  {
    title: "Dos líneas de autobús",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        De una parada salen dos líneas de autobús, A y B, las dos a las 7:00. La línea A pasa cada 24 minutos y la B, cada
        36. ¿A qué hora vuelven a coincidir en la parada?
      </p>
    ),
    steps: [
      { say: "A pasa a los 24, 48, 72… minutos; B, a los 36, 72… Buscamos el primer múltiplo común: el m.c.m." },
      { tex: String.raw`24 = 2^3 \cdot 3 \qquad 36 = 2^2 \cdot 3^2`, say: "Descomponemos los dos números." },
      { tex: String.raw`\text{m.c.m.}(24,\,36) = 2^3 \cdot 3^2 = 72`, say: "Tomamos todos los primos con el mayor exponente." },
      { tex: String.raw`72 \text{ min} = 60 + 12 = 1 \text{ h } 12 \text{ min}`, say: "Pasamos los minutos a horas y los sumamos a las 7:00." },
    ],
    answer: "Vuelven a coincidir a las 8:12",
  },
  {
    title: "El rollo de cable",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        Un rollo de cable mide más de 150 m y menos de 200 m. Se puede cortar entero en trozos de 15 m y también en trozos
        de 18 m. ¿Cuánto mide exactamente?
      </p>
    ),
    steps: [
      { say: "Si se corta en trozos de 15 y de 18 sin que sobre, su longitud es múltiplo de los dos." },
      { tex: String.raw`15 = 3 \cdot 5 \qquad 18 = 2 \cdot 3^2`, say: "Descomponemos los dos números." },
      { tex: String.raw`\text{m.c.m.}(15,\,18) = 2 \cdot 3^2 \cdot 5 = 90`, say: "Calculamos el m.c.m.: todos los primos con el mayor exponente." },
      { tex: String.raw`90,\ 180,\ 270,\ \ldots`, say: "Los múltiplos comunes son los múltiplos de 90. El único entre 150 y 200 es 180." },
    ],
    answer: "El rollo mide 180 m",
  },
  {
    title: "El batiscafo",
    level: "reto",
    lesson: 6,
    datos: true,
    statement: (
      <p>
        Una plataforma marina está 55 m por encima del agua, en una zona donde el fondo está a 470 m de profundidad. Sobre la
        plataforma hay una grúa de 35 m. La grúa ha soltado 120 m de cable, con un batiscafo en la punta, y sigue bajando a
        un tercio de metro por segundo. ¿A qué distancia está del fondo? ¿Cuánto tarda en llegar?
      </p>
    ),
    steps: [
      { tex: String.raw`+55 + 35 = +90`, say: "Medimos las alturas desde el agua: la punta de la grúa está a 90 m por encima." },
      { tex: String.raw`+90 - 120 = -30`, say: "Bajamos los 120 m de cable: el batiscafo está 30 m por debajo del agua." },
      { tex: String.raw`-30 - (-470) = -30 + 470 = 440`, say: "Restamos la altura del fondo a la del batiscafo para saber la distancia.", fig: { from: 0 } },
      { tex: String.raw`440 \cdot 3 = 1\,320 \text{ s} = 22 \text{ min}`, say: "Cada segundo baja un tercio de metro: un metro le cuesta 3 segundos." },
    ],
    answer: "Está a 440 m del fondo; tarda 22 minutos",
  },
];

/** Árbol de factores de 180. */
function Arbol({ beat }: { beat: number }) {
  const node = (x: number, y: number, label: string, prime = false) => (
    <g>
      {prime && <circle cx={x} cy={y - 8} r={18} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />}
      <text x={x} y={y} textAnchor="middle" fontSize={22} fill={prime ? C.tangent : C.ink}>
        {label}
      </text>
    </g>
  );
  const edge = (x1: number, y1: number, x2: number, y2: number) => (
    <line x1={x1} y1={y1 + 8} x2={x2} y2={y2 - 28} stroke={C.muted} strokeWidth={1.6} />
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de factores de 180">
      {node(240, 40, "180")}
      <Show at={1} beat={beat}>
        {edge(240, 40, 150, 110)}
        {edge(240, 40, 330, 110)}
        {node(150, 110, "18")}
        {node(330, 110, "10")}
      </Show>
      <Show at={2} beat={beat}>
        {edge(150, 110, 100, 180)}
        {edge(150, 110, 200, 180)}
        {node(100, 180, "2", true)}
        {node(200, 180, "9")}
        {edge(200, 180, 165, 250)}
        {edge(200, 180, 235, 250)}
        {node(165, 250, "3", true)}
        {node(235, 250, "3", true)}
        {edge(330, 110, 300, 180)}
        {edge(330, 110, 380, 180)}
        {node(300, 180, "2", true)}
        {node(380, 180, "5", true)}
      </Show>
    </svg>
  );
}

/** Los saltos en la recta: −7, +12, +3, −5. */
function Saltos({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 4 : 0, beat, 2400));
  const path: [number, number][] = [
    [0, -7],
    [-7, 5],
    [5, 8],
    [8, 3],
  ];
  const labels = ["−7", "+12", "+3", "−5"];
  return (
    <NumberLine label="Saltos en la recta de los enteros" min={-10} max={10} tick={1} every={5} height={220} y={130}>
      {(line) => (
        <>
          <Mark line={line} at={0} />
          {path.slice(0, n).map(([a, b], i) => (
            <Jump key={i} line={line} from={a} to={b} label={labels[i]} color={b > a ? C.tangent : C.derivative} below={i % 2 === 1} />
          ))}
          {n >= 4 && <Mark line={line} at={3} label="3" color={C.curve} above={false} />}
        </>
      )}
    </NumberLine>
  );
}

/** Tabla de la regla de los signos. */
function Signos({ beat }: { beat: number }) {
  const cells: [string, string, string, number][] = [
    ["+", "+", "+", 0],
    ["+", "−", "−", 0],
    ["−", "+", "−", 1],
    ["−", "−", "+", 2],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Regla de los signos">
      {cells.map(([a, b, r, at], i) => (
        <g key={i} opacity={beat >= at + 1 || at === 0 ? 1 : 0.35}>
          <text x={140} y={60 + i * 56} textAnchor="middle" fontSize={30} fill={C.ink}>
            {a}
          </text>
          <text x={200} y={60 + i * 56} textAnchor="middle" fontSize={24} fill={C.muted}>
            ·
          </text>
          <text x={260} y={60 + i * 56} textAnchor="middle" fontSize={30} fill={C.ink}>
            {b}
          </text>
          <text x={320} y={60 + i * 56} textAnchor="middle" fontSize={24} fill={C.muted}>
            =
          </text>
          <text x={380} y={60 + i * 56} textAnchor="middle" fontSize={30} fill={r === "+" ? C.tangent : C.derivative}>
            {r}
          </text>
          {at > 0 && beat >= at && <rect x={110} y={28 + i * 56} width={300} height={44} rx={10} fill="none" stroke={C.point} strokeWidth={2} />}
        </g>
      ))}
    </svg>
  );
}

/** Suelo de 360 × 240 que se llena de baldosas de 120. */
function Suelo({ beat }: { beat: number }) {
  const tiles = Math.round(useTween(beat >= 4 ? 6 : 0, beat, 1800));
  const s = 0.9;
  const x0 = 78,
    y0 = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Suelo de 360 por 240 centímetros">
      {Array.from({ length: tiles }, (_, k) => (
        <rect
          key={k}
          x={x0 + (k % 3) * 120 * s}
          y={y0 + Math.floor(k / 3) * 120 * s}
          width={120 * s}
          height={120 * s}
          fill={`${C.secant}33`}
          stroke={C.secant}
          strokeWidth={2}
        />
      ))}
      <rect x={x0} y={y0} width={360 * s} height={240 * s} fill="none" stroke={C.ink} strokeWidth={2.4} />
      <text x={x0 + 180 * s} y={y0 - 12} textAnchor="middle" fontSize={17} fill={C.ink}>
        360 cm
      </text>
      <text x={x0 - 12} y={y0 + 120 * s} textAnchor="end" fontSize={17} fill={C.ink}>
        240 cm
      </text>
      <Show at={4} beat={beat}>
        <text x={x0 + 60 * s} y={y0 + 60 * s + 6} textAnchor="middle" fontSize={16} fill={C.secant}>
          120
        </text>
      </Show>
    </svg>
  );
}

/** Cuadrado de 12 × 12 casillas: 144. */
function Cuadrado({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const u = 18,
    x0 = 132,
    y0 = 30;
  const rows = Math.round(k * 12);
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Cuadrado de 12 por 12">
      {Array.from({ length: rows * 12 }, (_, i) => (
        <rect key={i} x={x0 + (i % 12) * u} y={y0 + Math.floor(i / 12) * u} width={u} height={u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={0.6} />
      ))}
      <rect x={x0} y={y0} width={12 * u} height={12 * u} fill="none" stroke={C.curve} strokeWidth={2} />
      <Show at={2} beat={beat}>
        <text x={x0 + 6 * u} y={y0 + 12 * u + 24} textAnchor="middle" fontSize={18} fill={C.curve}>
          12
        </text>
        <text x={x0 + 12 * u + 12} y={y0 + 6 * u + 6} fontSize={18} fill={C.curve}>
          12
        </text>
      </Show>
    </svg>
  );
}

/** Alturas medidas desde el nivel del agua: grúa, batiscafo y fondo. */
function Batiscafo({ beat }: { beat: number }) {
  const y = (h: number) => 70 - h * 0.48;
  const cable = useTween(beat >= 2 ? 120 : 0, beat, 1200);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plataforma, grúa, batiscafo y fondo del mar">
      <rect x={20} y={y(0)} width={440} height={y(-470) - y(0)} fill={`${C.curve}14`} />
      <line x1={20} y1={y(0)} x2={460} y2={y(0)} stroke={C.curve} strokeWidth={2} />
      <line x1={20} y1={y(-470)} x2={460} y2={y(-470)} stroke={C.secant} strokeWidth={3} />
      <rect x={150} y={y(55)} width={120} height={8} fill={C.ink} />
      <line x1={170} y1={y(55)} x2={170} y2={y(0) + 10} stroke={C.ink} strokeWidth={3} />
      <line x1={250} y1={y(55)} x2={250} y2={y(0) + 10} stroke={C.ink} strokeWidth={3} />
      <line x1={260} y1={y(55)} x2={260} y2={y(90)} stroke={C.ink} strokeWidth={3} />
      <line x1={260} y1={y(90)} x2={320} y2={y(90)} stroke={C.ink} strokeWidth={3} />
      <line x1={320} y1={y(90)} x2={320} y2={y(90 - cable)} stroke={C.muted} strokeWidth={1.5} />
      <circle cx={320} cy={y(90 - cable)} r={7} fill={C.derivative} />
      <text x={30} y={y(0) - 6} fontSize={14} fill={C.curve}>agua: 0</text>
      <text x={30} y={y(-470) - 6} fontSize={14} fill={C.secant}>fondo: −470</text>
      <Show at={1} beat={beat}>
        <text x={330} y={y(90) - 4} fontSize={14} fill={C.ink}>+90</text>
      </Show>
      <Show at={2} beat={beat}>
        <text x={332} y={y(-30) + 5} fontSize={14} fill={C.derivative}>−30</text>
      </Show>
      <Show at={3} beat={beat}>
        <line x1={400} y1={y(-30)} x2={400} y2={y(-470)} stroke={C.tangent} strokeWidth={2} />
        <text x={408} y={(y(-30) + y(-470)) / 2} fontSize={16} fontWeight={600} fill={C.tangent}>440 m</text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Arbol,
  Saltos,
  null,
  Signos,
  null,
  null,
  null,
  Suelo,
  Cuadrado,
  null,
  null,
  Batiscafo,
];

export default function EnterosEjercicios() {
  return (
    <ExerciseNotebook
      id="e2e-enteros"
      title="Divisibilidad y números enteros"
      level="2.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as ENTEROS2_EJERCICIOS };
