"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 08 Teorema de Pitágoras. Semejanza: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Calcular la hipotenusa",
    level: "basico",
    lesson: 1,
    statement: <p>Los catetos de un triángulo rectángulo miden 6 cm y 8 cm. ¿Cuánto mide la hipotenusa?</p>,
    datos: true,
    steps: [
      { tex: String.raw`a^2 = b^2 + c^2`, say: "Escribimos el teorema de Pitágoras." },
      { tex: String.raw`a^2 = 6^2 + 8^2 = 36 + 64 = 100`, say: "Sustituimos los catetos.", note: "En el dibujo: los dos cuadrados pequeños juntos ocupan lo mismo que el grande.", fig: { from: 0 } },
      { tex: String.raw`a = \sqrt{100} = 10`, say: "Hacemos la raíz y nos quedamos con la positiva, porque es una longitud." },
    ],
    answer: "La hipotenusa mide 10 cm",
  },
  {
    title: "Calcular un cateto",
    level: "basico",
    lesson: 1,
    statement: <p>La hipotenusa de un triángulo rectángulo mide 13 cm y un cateto, 5 cm. ¿Cuánto mide el otro cateto?</p>,
    steps: [
      { tex: String.raw`13^2 = 5^2 + c^2`, say: "Planteamos Pitágoras con el cateto que no conocemos." },
      { tex: String.raw`c^2 = 169 - 25 = 144`, say: "Restamos al cuadrado de la hipotenusa el cuadrado del otro cateto." },
      { tex: String.raw`c = \sqrt{144} = 12`, say: "Hacemos la raíz.", fig: { from: 0 } },
    ],
    answer: "El otro cateto mide 12 cm",
  },
  {
    title: "El lado del rombo",
    level: "basico",
    lesson: 2,
    statement: "Las diagonales de un rombo miden 1 dm y 2,4 dm. ¿Cuánto mide su lado?",
    steps: [
      { tex: String.raw`1 : 2 = 0{,}5 \qquad 2{,}4 : 2 = 1{,}2`, say: "Las diagonales se cortan por la mitad y forman cuatro triángulos rectángulos." },
      { tex: String.raw`l^2 = 0{,}5^2 + 1{,}2^2 = 0{,}25 + 1{,}44 = 1{,}69`, say: "El lado es la hipotenusa y las medias diagonales, los catetos." },
      { tex: String.raw`l = \sqrt{1{,}69} = 1{,}3`, say: "Hacemos la raíz cuadrada." },
    ],
    answer: "El lado mide 1,3 dm",
  },
  {
    title: "Distancia en el mapa",
    level: "basico",
    lesson: 3,
    statement: "En un mapa a escala 1 : 9 000 000, la distancia entre dos ciudades es de 26 cm. ¿Cuántos kilómetros hay en realidad?",
    steps: [
      { say: "La escala dice que cada centímetro del mapa son 9 000 000 cm reales." },
      { tex: String.raw`26 \cdot 9\,000\,000 = 234\,000\,000 \text{ cm}`, say: "Multiplicamos la medida del mapa por la escala." },
      { tex: String.raw`234\,000\,000 \text{ cm} = 2\,340 \text{ km}`, say: "Pasamos a kilómetros: un kilómetro son 100 000 cm." },
    ],
    answer: "Hay 2 340 km",
  },
  {
    title: "¿Es rectángulo?",
    level: "medio",
    lesson: 1,
    statement: <p>¿Es rectángulo un triángulo cuyos lados miden 7 cm, 24 cm y 25 cm?</p>,
    steps: [
      { say: "Tomamos el lado mayor, 25, como posible hipotenusa." },
      { tex: String.raw`25^2 = 625`, say: "Calculamos el cuadrado del lado mayor." },
      { tex: String.raw`7^2 + 24^2 = 49 + 576 = 625`, say: "Sumamos los cuadrados de los otros dos." },
      { say: "Comparamos: coinciden, así que el ángulo opuesto a 25 es recto." },
    ],
    answer: "Sí, es rectángulo",
  },
  {
    title: "La escalera",
    level: "medio",
    lesson: 2,
    statement: (
      <p>
        Una escalera de 5 m está apoyada en una pared. Su pie está a 1,4 m de la pared. ¿A qué altura llega la escalera?
      </p>
    ),
    datos: true,
    steps: [
      { say: "Identificamos el triángulo rectángulo: la escalera es la hipotenusa." },
      { tex: String.raw`h^2 = 5^2 - 1{,}4^2 = 25 - 1{,}96 = 23{,}04`, say: "Calculamos la altura, que es un cateto." },
      { tex: String.raw`h = \sqrt{23{,}04} = 4{,}8`, say: "Hacemos la raíz, que es exacta: 4,8 · 4,8 = 23,04.", fig: { from: 0 } },
    ],
    answer: "Llega a 4,8 m de altura",
  },
  {
    title: "Perímetro desde la diagonal",
    level: "medio",
    lesson: 2,
    statement: "La diagonal de un rectángulo mide 5,8 cm y uno de sus lados, 4 cm. ¿Cuál es su perímetro?",
    steps: [
      { tex: String.raw`b^2 + 4^2 = 5{,}8^2`, say: "La diagonal parte el rectángulo en dos triángulos rectángulos: ella es la hipotenusa." },
      { tex: String.raw`b^2 = 33{,}64 - 16 = 17{,}64`, say: "Despejamos el cateto que falta." },
      { tex: String.raw`b = \sqrt{17{,}64} = 4{,}2`, say: "Hacemos la raíz cuadrada." },
      { tex: String.raw`P = 2 \cdot 4 + 2 \cdot 4{,}2 = 16{,}4`, say: "Sumamos los cuatro lados." },
    ],
    answer: "El perímetro es 16,4 cm",
  },
  {
    title: "Altura del trapecio rectángulo",
    level: "medio",
    lesson: 2,
    statement: "Los lados paralelos de un trapecio rectángulo miden 13 dm y 19 dm, y el lado oblicuo mide 10 dm. Calcula la altura.",
    steps: [
      { tex: String.raw`19 - 13 = 6`, say: "Bajamos la altura desde el final de la base pequeña: queda un triángulo rectángulo con base 6." },
      { tex: String.raw`h^2 + 6^2 = 10^2`, say: "El lado oblicuo es la hipotenusa." },
      { tex: String.raw`h^2 = 100 - 36 = 64 \;\Rightarrow\; h = 8`, say: "Despejamos y hacemos la raíz." },
    ],
    answer: "La altura mide 8 dm",
  },
  {
    title: "El poste que se cae",
    level: "medio",
    lesson: 2,
    datos: true,
    statement: "Un poste de 14,5 m se cae sobre un edificio que está a 10 m de su base. ¿A qué altura golpea el edificio?",
    steps: [
      { say: "El poste caído, el suelo y la pared forman un triángulo rectángulo: el poste es la hipotenusa.", fig: { from: 0 } },
      { tex: String.raw`h^2 = 14{,}5^2 - 10^2 = 210{,}25 - 100 = 110{,}25`, say: "Buscamos un cateto: restamos los cuadrados." },
      { tex: String.raw`h = \sqrt{110{,}25} = 10{,}5`, say: "Hacemos la raíz cuadrada.", fig: { from: 1 } },
    ],
    answer: "Golpea a 10,5 m de altura",
  },
  {
    title: "La sombra del árbol",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        A la misma hora, un palo de 1,5 m da una sombra de 2 m, y un árbol, una sombra de 12 m. ¿Cuánto mide el árbol?
      </p>
    ),
    datos: true,
    steps: [
      { say: "Reconocemos dos triángulos semejantes.", note: "Los rayos del sol llegan con la misma inclinación al árbol y al palo, así que los ángulos son iguales." },
      { tex: String.raw`\frac{h}{1{,}5} = \frac{12}{2}`, say: "Igualamos las razones de los lados correspondientes." },
      { tex: String.raw`\frac{12}{2} = 6 \qquad h = 6 \cdot 1{,}5 = 9`, say: "Multiplicamos: la sombra del árbol es 6 veces la del palo, y la altura también.", fig: { from: 0 } },
    ],
    answer: "El árbol mide 9 m",
  },
  {
    title: "Razón de semejanza y áreas",
    level: "reto",
    lesson: 3,
    statement: (
      <p>
        Un rectángulo mide 4 cm por 6 cm. Dibujamos otro semejante con razón de semejanza 2,5. ¿Cuánto miden sus lados? ¿Cuántas
        veces mayor es su área?
      </p>
    ),
    steps: [
      { tex: String.raw`4 \cdot 2{,}5 = 10 \qquad 6 \cdot 2{,}5 = 15`, say: "Multiplicamos cada lado por la razón." },
      { tex: String.raw`4 \cdot 6 = 24 \qquad 10 \cdot 15 = 150`, say: "Calculamos las dos áreas.", fig: { from: 0 } },
      { tex: String.raw`150 : 24 = 6{,}25 = 2{,}5^2`, say: "Comparamos: el área se multiplica por 2,5 al cuadrado, no por 2,5." },
    ],
    answer: "Lados de 10 cm y 15 cm; el área es 6,25 veces mayor",
  },
  {
    title: "Las estatuas de la Libertad",
    level: "reto",
    lesson: 3,
    statement: "En París hay una réplica a escala 1 : 4 de la Estatua de la Libertad que mide 11,5 m. ¿Cuánto mide la de Nueva York? En otro pueblo hay una de 1,2 m: ¿a qué escala está, aproximadamente?",
    steps: [
      { tex: String.raw`11{,}5 \cdot 4 = 46 \text{ m}`, say: "La original es 4 veces mayor que la réplica de París." },
      { tex: String.raw`46 : 1{,}2 \approx 38`, say: "Calculamos cuántas veces cabe la pequeña en la original." },
      { tex: String.raw`1 : 38`, say: "Lo escribimos como escala: 1 de la réplica son unos 38 de la real." },
    ],
    answer: "Mide 46 m; la pequeña está a escala 1 : 38, más o menos",
  },
];

/** Triángulo 6-8-10 con un cuadrado sobre cada lado. */
function Cuadrados({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 14;
  // Ángulo recto en (A), catetos horizontal (8) y vertical (6).
  const A = [170, 210],
    B = [170 + 8 * u, 210],
    Cc = [170, 210 - 6 * u];
  const sq = (p: number[], q: number[], color: string, label: string, opacity: number) => {
    // Cuadrado hacia fuera sobre el lado pq (girado a la derecha de p→q).
    const dx = q[0]! - p[0]!,
      dy = q[1]! - p[1]!;
    const r = [p[0]! + dy, p[1]! - dx],
      s = [q[0]! + dy, q[1]! - dx];
    const cx = (p[0]! + q[0]! + r[0]! + s[0]!) / 4,
      cy = (p[1]! + q[1]! + r[1]! + s[1]!) / 4;
    return (
      <g opacity={opacity}>
        <path d={`M${p[0]},${p[1]} L${q[0]},${q[1]} L${s[0]},${s[1]} L${r[0]},${r[1]} Z`} fill={`${color}33`} stroke={color} strokeWidth={1.8} />
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize={18} fill={color}>
          {label}
        </text>
      </g>
    );
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 340" role="img" aria-label="Triángulo de catetos 6 y 8 con sus cuadrados">
      {sq(B, A, C.curve, "64", k)}
      {sq(A, Cc, C.tangent, "36", k)}
      {sq(Cc, B, C.derivative, "100", k)}
      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${Cc[0]},${Cc[1]} Z`} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
      <path d={`M${A[0]! + 12},${A[1]} v-12 h-12`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <text x={(A[0]! + B[0]!) / 2} y={A[1]! - 8} textAnchor="middle" fontSize={16} fill={C.ink}>
        8
      </text>
      <text x={A[0]! + 10} y={(A[1]! + Cc[1]!) / 2 + 6} fontSize={16} fill={C.ink}>
        6
      </text>
    </svg>
  );
}

/** Triángulo 5-12-13. */
function Cateto({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1200);
  const u = 22,
    x0 = 100,
    y0 = 250;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Triángulo de hipotenusa 13 y cateto 5">
      <path d={`M${x0},${y0} L${x0 + 12 * u},${y0} L${x0},${y0 - 5 * u} Z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2.2} />
      <path d={`M${x0 + 12},${y0} v-12 h-12`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <line x1={x0} x2={x0 + 12 * u} y1={y0} y2={y0} stroke={C.derivative} strokeWidth={4} opacity={k} />
      <text x={x0 - 12} y={y0 - 2.5 * u + 6} textAnchor="end" fontSize={18} fill={C.ink}>
        5
      </text>
      <text x={x0 + 6 * u + 6} y={y0 - 2.5 * u - 14} fontSize={18} fill={C.ink}>
        13
      </text>
      <text x={x0 + 6 * u} y={y0 + 24} textAnchor="middle" fontSize={18} fill={k > 0.5 ? C.derivative : C.muted}>
        {k > 0.5 ? "12" : "c"}
      </text>
    </svg>
  );
}

/** Escalera de 5 m apoyada en la pared, con el pie a 1,4 m. */
function Escalera({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 50,
    wx = 330,
    gy = 280;
  const foot = wx - 1.4 * u,
    top = gy - 4.8 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Escalera apoyada en la pared">
      <rect x={wx} y={20} width={30} height={gy - 20} fill={`${C.muted}33`} stroke={C.muted} />
      <line x1={60} x2={420} y1={gy} y2={gy} stroke={C.ink} strokeWidth={2} />
      <line x1={foot} y1={gy} x2={wx} y2={top} stroke={C.secant} strokeWidth={5} strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        const x = foot + (wx - foot) * t,
          y = gy + (top - gy) * t;
        return <line key={i} x1={x - 8} x2={x + 8} y1={y} y2={y} stroke={C.secant} strokeWidth={2} />;
      })}
      <text x={foot - 70} y={(gy + top) / 2} fontSize={18} fill={C.secant}>
        5 m
      </text>
      <text x={(foot + wx) / 2} y={gy + 20} textAnchor="middle" fontSize={16} fill={C.ink}>
        1,4 m
      </text>
      <line x1={wx - 4} x2={wx - 4} y1={gy} y2={gy - (gy - top) * k} stroke={C.derivative} strokeWidth={3} strokeDasharray="6 4" />
      <Show at={3} beat={beat}>
        <text x={wx + 40} y={(gy + top) / 2} fontSize={20} fill={C.derivative}>
          4,8 m
        </text>
      </Show>
    </svg>
  );
}

/** El palo y el árbol con sus sombras: dos triángulos semejantes. */
function Sombras({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const u = 26,
    gy = 270;
  const palo = 40,
    arbol = 140;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Palo y árbol con sus sombras">
      <line x1={20} x2={470} y1={gy} y2={gy} stroke={C.ink} strokeWidth={2} />
      {/* Palo */}
      <line x1={palo} x2={palo} y1={gy} y2={gy - 1.5 * u} stroke={C.secant} strokeWidth={4} />
      <line x1={palo} x2={palo + 2 * u} y1={gy} y2={gy} stroke={C.muted} strokeWidth={6} opacity={0.6} />
      <line x1={palo} y1={gy - 1.5 * u} x2={palo + 2 * u} y2={gy} stroke={C.point} strokeDasharray="5 4" />
      <text x={palo - 6} y={gy - 0.75 * u + 5} textAnchor="end" fontSize={15} fill={C.secant}>
        1,5
      </text>
      <text x={palo + u} y={gy + 20} textAnchor="middle" fontSize={15} fill={C.muted}>
        2
      </text>
      {/* Árbol */}
      <line x1={arbol} x2={arbol + 12 * u} y1={gy} y2={gy} stroke={C.muted} strokeWidth={6} opacity={0.6} />
      <line x1={arbol} x2={arbol} y1={gy} y2={gy - 9 * u * k} stroke={C.tangent} strokeWidth={5} />
      <circle cx={arbol} cy={gy - 9 * u * k - 4} r={26 * k} fill={`${C.tangent}55`} stroke={C.tangent} />
      <line x1={arbol} y1={gy - 9 * u * k} x2={arbol + 12 * u} y2={gy} stroke={C.point} strokeDasharray="5 4" opacity={k} />
      <text x={arbol + 6 * u} y={gy + 20} textAnchor="middle" fontSize={15} fill={C.muted}>
        12
      </text>
      <Show at={3} beat={beat}>
        <text x={arbol - 8} y={gy - 4.5 * u} textAnchor="end" fontSize={20} fill={C.tangent}>
          9
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulo de 4 × 6 y su ampliación de 10 × 15, con la rejilla de 24 y 150. */
function Ampliar({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const u = 16;
  const r = 1 + 1.5 * k;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Rectángulo de 4 por 6 ampliado a 10 por 15">
      <rect x={30} y={30} width={6 * u} height={4 * u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} />
      <text x={30 + 3 * u} y={30 + 4 * u + 20} textAnchor="middle" fontSize={15} fill={C.curve}>
        6 × 4
      </text>
      <rect x={200} y={30} width={6 * u * r} height={4 * u * r} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
      <g opacity={k}>
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`v${i}`} x1={200 + (i + 1) * 2.5 * u} x2={200 + (i + 1) * 2.5 * u} y1={30} y2={30 + 10 * u} stroke={C.tangent} strokeOpacity={0.45} />
        ))}
        {Array.from({ length: 3 }, (_, i) => (
          <line key={`h${i}`} x1={200} x2={200 + 15 * u} y1={30 + (i + 1) * 2.5 * u} y2={30 + (i + 1) * 2.5 * u} stroke={C.tangent} strokeOpacity={0.45} />
        ))}
        <text x={200 + 7.5 * u} y={30 + 10 * u + 22} textAnchor="middle" fontSize={15} fill={C.tangent}>
          15 × 10
        </text>
      </g>
    </svg>
  );
}

/** El poste caído apoyado en la pared: triángulo rectángulo con hipotenusa 14,5 m. */
function Poste({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1200);
  const k = 16,
    x0 = 90,
    y0 = 280;
  const ang = (Math.PI / 2) * (1 - t) + Math.atan2(10.5, 10) * t;
  const tipX = x0 + 14.5 * k * Math.cos(ang),
    tipY = y0 - 14.5 * k * Math.sin(ang);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Poste caído sobre la pared de un edificio">
      <line x1={40} y1={y0} x2={460} y2={y0} stroke={C.ink} strokeWidth={2} />
      <rect x={x0 + 10 * k} y={40} width={90} height={y0 - 40} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={2} />
      <line x1={x0} y1={y0} x2={tipX} y2={tipY} stroke={C.secant} strokeWidth={5} strokeLinecap="round" />
      <text x={x0 + 5 * k} y={y0 + 22} textAnchor="middle" fontSize={15} fill={C.ink}>10 m</text>
      <text x={x0 + 4 * k} y={y0 - 6 * k} textAnchor="end" fontSize={15} fill={C.secant}>14,5 m</text>
      <Show at={1} beat={beat}>
        <rect x={x0 + 10 * k - 12} y={y0 - 12} width={12} height={12} fill="none" stroke={C.ink} />
      </Show>
      <Show at={3} beat={beat}>
        <line x1={x0 + 10 * k - 4} y1={y0} x2={x0 + 10 * k - 4} y2={y0 - 10.5 * k} stroke={C.tangent} strokeWidth={3} />
        <text x={x0 + 10 * k + 10} y={y0 - 5 * k} fontSize={16} fontWeight={600} fill={C.tangent}>10,5 m</text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Cuadrados,
  Cateto,
  null,
  null,
  null,
  Escalera,
  null,
  null,
  Poste,
  Sombras,
  Ampliar,
  null,
];

export default function PitagorasEjercicios() {
  return (
    <ExerciseNotebook
      id="e2e-pitagoras"
      title="Teorema de Pitágoras. Semejanza"
      level="2.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as PITAGORAS2_EJERCICIOS };
