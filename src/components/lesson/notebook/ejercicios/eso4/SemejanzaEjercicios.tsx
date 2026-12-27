"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO · 11 La semejanza. Aplicaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Razón de semejanza",
    level: "basico",
    lesson: 1,
    statement: <p>Un triángulo tiene lados 3, 4 y 5 cm, y otro, 7,5, 10 y 12,5 cm. ¿Son semejantes? ¿Con qué razón?</p>,
    steps: [
      { tex: String.raw`\frac{7{,}5}{3} = 2{,}5 \qquad \frac{10}{4} = 2{,}5 \qquad \frac{12{,}5}{5} = 2{,}5`, say: "Dividimos cada lado del grande entre su correspondiente." },
      { say: "Comparamos: las tres razones coinciden, así que son semejantes.", fig: { from: 0 } },
    ],
    answer: "Sí, con razón de semejanza 2,5",
  },
  {
    title: "Plano a escala",
    level: "basico",
    lesson: 2,
    statement: <p>En un plano a escala 1:200, una habitación mide 2,5 cm por 2 cm. ¿Cuánto mide en la realidad?</p>,
    steps: [
      { say: "Leemos la escala: cada centímetro del plano son 200 cm reales." },
      { tex: String.raw`2{,}5 \cdot 200 = 500\ \text{cm} \qquad 2 \cdot 200 = 400\ \text{cm}`, say: "Multiplicamos cada medida por 200.", fig: { from: 0 } },
      { tex: String.raw`500\ \text{cm} = 5\ \text{m} \qquad 400\ \text{cm} = 4\ \text{m}`, say: "Pasamos a metros." },
    ],
    answer: "Mide 5 m por 4 m",
  },
  {
    title: "La foto de los amigos",
    level: "basico",
    lesson: 2,
    statement: "En una foto, Alberto mide 9 cm y su amigo Iván, 8,5 cm. Alberto mide en realidad 1,80 m. ¿Cuánto mide Iván?",
    steps: [
      { tex: String.raw`k = \frac{180}{9} = 20`, say: "Calculamos la escala con Alberto: cada centímetro de la foto son 20 de verdad." },
      { tex: String.raw`8{,}5 \cdot 20 = 170 \text{ cm}`, say: "Aplicamos la misma escala a Iván." },
    ],
    answer: "Iván mide 1,70 m",
  },
  {
    title: "Teorema de Tales",
    level: "medio",
    lesson: 4,
    statement: "Dos rectas cortadas por paralelas: en una, $AB = 4$ cm y $BC = 6$ cm; en la otra, $A'B' = 5$ cm. ¿Cuánto mide $B'C'$?",
    datos: true,
    steps: [
      { tex: String.raw`\frac{A'B'}{AB} = \frac{B'C'}{BC}`, say: "Escribimos la proporción: las paralelas cortan segmentos proporcionales." },
      { tex: String.raw`\frac{5}{4} = \frac{x}{6} \paso{Multiplico los dos miembros por 6} x = \frac{5 \cdot 6}{4} = 7{,}5`, say: "Despejamos.", fig: { from: 0 } },
    ],
    answer: "B′C′ = 7,5 cm",
    answerTex: String.raw`B'C' = 7{,}5\ \text{cm}`,
  },
  {
    title: "Áreas y volúmenes semejantes",
    level: "medio",
    lesson: 3,
    statement: <p>Un cubo de 2 cm de arista se amplía hasta 6 cm. ¿Cuántas veces mayor es su área? ¿Y su volumen?</p>,
    steps: [
      { tex: String.raw`k = \frac{6}{2} = 3`, say: "Calculamos la razón de semejanza." },
      { tex: String.raw`k^2 = 9`, say: "Elevamos al cuadrado para las áreas." },
      { tex: String.raw`k^3 = 27`, say: "Elevamos al cubo para los volúmenes: caben 27 cubos pequeños.", fig: { from: 0 } },
    ],
    answer: "El área es 9 veces mayor y el volumen, 27 veces",
  },
  {
    title: "La profundidad del pozo",
    level: "medio",
    lesson: 5,
    statement: "Un pozo mide 1,5 m de ancho. Si me alejo 0,6 m del borde, con los ojos a 1,6 m de altura, veo alineados el borde del pozo y la esquina del fondo del otro lado. ¿Qué profundidad tiene?",
    steps: [
      { say: "Vemos dos triángulos rectángulos semejantes: uno fuera, con mis ojos, y otro dentro del pozo." },
      { tex: String.raw`\frac{p}{1{,}5} = \frac{1{,}6}{0{,}6}`, say: "Los catetos son proporcionales: profundidad con anchura y altura de los ojos con distancia al borde." },
      { tex: String.raw`p = \frac{1{,}5 \cdot 1{,}6}{0{,}6} = 4 \text{ m}`, say: "Despejamos." },
    ],
    answer: "El pozo tiene 4 m de profundidad",
  },
  {
    title: "El árbol en el charco",
    level: "medio",
    lesson: 5,
    statement: "Álvaro se pone a 2,5 m de un charco y ve reflejada en él la copa de un árbol que está a 12 m del charco. Sus ojos están a 1,60 m del suelo. ¿Cuánto mide el árbol?",
    steps: [
      { say: "Por la reflexión, los ángulos con el suelo son iguales: los dos triángulos son semejantes." },
      { tex: String.raw`\frac{h}{12} = \frac{1{,}60}{2{,}5}`, say: "Escribimos la proporción entre alturas y distancias al charco." },
      { tex: String.raw`h = \frac{12 \cdot 1{,}60}{2{,}5} = 7{,}68 \text{ m}`, say: "Despejamos." },
    ],
    answer: "El árbol mide 7,68 m",
  },
  {
    title: "La sombra del cuadrado",
    level: "medio",
    lesson: 5,
    statement: "Una lámpara está a 30 cm de una lámina cuadrada de 15 cm de lado. Detrás, a 1,8 m de la lámpara, hay una pantalla paralela. ¿Cuánto mide el lado de la sombra?",
    steps: [
      { tex: String.raw`k = \frac{180}{30} = 6`, say: "La sombra y la lámina forman figuras semejantes con centro en la lámpara: la razón es el cociente de distancias." },
      { tex: String.raw`15 \cdot 6 = 90 \text{ cm}`, say: "Multiplicamos el lado por la razón." },
    ],
    answer: "La sombra mide 90 cm de lado",
  },
  {
    title: "Teorema de la altura",
    level: "reto",
    lesson: 6,
    statement: (
      <p>En un triángulo rectángulo, la altura sobre la hipotenusa la divide en segmentos de 4 cm y 9 cm. ¿Cuánto mide la altura?</p>
    ),
    datos: true,
    steps: [
      { say: "Partimos el triángulo con la altura en dos triángulos semejantes." },
      { tex: String.raw`\frac{h}{4} = \frac{9}{h} \paso{Multiplico en cruz} h^2 = 4 \cdot 9 = 36`, say: "Igualamos las razones de los lados correspondientes: teorema de la altura." },
      { tex: String.raw`h = 6`, say: "Hacemos la raíz.", fig: { from: 0 } },
    ],
    answer: "La altura mide 6 cm",
  },
  {
    title: "Distancias y superficies en un mapa",
    level: "reto",
    statement: (
      <p>En un mapa a escala 1:50 000, dos pueblos están a 7 cm, y un terreno ocupa 2 cm². ¿Cuál es la distancia real? ¿Y la superficie real?</p>
    ),
    steps: [
      { tex: String.raw`7 \cdot 50\,000 = 350\,000\ \text{cm} = 3{,}5\ \text{km}`, say: "Multiplicamos la longitud por la escala." },
      { tex: String.raw`2 \cdot 50\,000^2 = 5 \cdot 10^{9}\ \text{cm}^2`, say: "Multiplicamos la superficie por la escala al cuadrado." },
      { tex: String.raw`5 \cdot 10^{9}\ \text{cm}^2 = 500\,000\ \text{m}^2 = 50\ \text{ha}`, say: "Pasamos a metros cuadrados y hectáreas.", note: "Un metro cuadrado son 10 000 cm², y una hectárea, 10 000 m²." },
    ],
    answer: "Distancia 3,5 km; superficie 50 ha",
  },
  {
    title: "La base de la escultura",
    level: "reto",
    lesson: 7,
    statement: "La base de una escultura es un tronco de pirámide cuadrangular regular de bases de 60 cm y 120 cm de lado y 90 cm de altura. ¿Qué volumen tiene?",
    steps: [
      { tex: String.raw`\frac{H}{H - 90} = \frac{120}{60}`, say: "Completamos la pirámide: la grande y la pequeña que quitamos son semejantes." },
      { tex: String.raw`H = 2\,(H - 90) \;\Rightarrow\; H = 180 \text{ cm}`, say: "Despejamos la altura de la pirámide entera." },
      { tex: String.raw`V = \frac{120^2 \cdot 180}{3} - \frac{60^2 \cdot 90}{3} = 864\,000 - 108\,000`, say: "Restamos la pirámide pequeña a la grande." },
      { tex: String.raw`V = 756\,000 \text{ cm}^3 = 0{,}756 \text{ m}^3`, say: "Pasamos a metros cúbicos." },
    ],
    answer: "756 000 cm³, es decir, 0,756 m³",
  },
];

function Triangulos({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const tri = (x: number, y: number, s: number, color: string, op = 1) => (
    <path d={`M${x},${y} h${4 * s} L${x},${y - 3 * s} Z`} fill={`${color}33`} stroke={color} strokeWidth={2} opacity={op} />
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Dos triángulos semejantes">
      {tri(30, 230, 24, C.curve)}
      <text x={30 + 48} y={250} textAnchor="middle" fontSize={14} fill={C.curve}>
        4
      </text>
      <text x={22} y={230 - 36} textAnchor="end" fontSize={14} fill={C.curve}>
        3
      </text>
      {tri(180, 230, 24 * (1 + 1.5 * k), C.secant)}
      <text x={180 + 48 * (1 + 1.5 * k)} y={250} textAnchor="middle" fontSize={14} fill={C.secant}>
        10
      </text>
      <text x={172} y={230 - 36 * (1 + 1.5 * k)} textAnchor="end" fontSize={14} fill={C.secant}>
        7,5
      </text>
      <Show at={2} beat={beat}>
        <text x={430} y={60} textAnchor="end" fontSize={18} fill={C.derivative}>
          k = 2,5
        </text>
      </Show>
    </svg>
  );
}

function Plano({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Habitación en el plano y en la realidad">
      <rect x={30} y={90} width={50} height={40} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
      <text x={55} y={150} textAnchor="middle" fontSize={13} fill={C.curve}>
        2,5 × 2 cm
      </text>
      <rect x={150} y={30} width={250 * (0.2 + 0.8 * k)} height={200 * (0.2 + 0.8 * k)} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
      <g opacity={k}>
        <text x={275} y={24} textAnchor="middle" fontSize={16} fill={C.tangent}>
          5 m
        </text>
        <text x={410} y={136} fontSize={16} fill={C.tangent}>
          4 m
        </text>
      </g>
    </svg>
  );
}

function Tales({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const O = [40, 250];
  const r1 = (t: number) => [O[0]! + t * 38, O[1]! - t * 8];
  const r2 = (t: number) => [O[0]! + t * 30, O[1]! - t * 22];
  const marks: [number, string, string][] = [
    [3, "A", "A′"],
    [7, "B", "B′"],
    [10, "C", "C′"],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Teorema de Tales">
      <line x1={O[0]} y1={O[1]} x2={r1(11.5)[0]} y2={r1(11.5)[1]} stroke={C.ink} strokeWidth={1.8} />
      <line x1={O[0]} y1={O[1]} x2={r2(11)[0]} y2={r2(11)[1]} stroke={C.ink} strokeWidth={1.8} />
      {marks.map(([t, a, b], i) => {
        const p = r1(t),
          q = r2(t);
        return (
          <g key={a} opacity={i === 2 ? 0.4 + 0.6 * k : 1}>
            <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.curve} strokeWidth={1.6} strokeDasharray="6 4" />
            <text x={p[0]! + 4} y={p[1]! + 18} fontSize={14} fill={C.ink}>
              {a}
            </text>
            <text x={q[0]! - 14} y={q[1]! - 6} fontSize={14} fill={C.ink}>
              {b.replace("′", "'")}
            </text>
          </g>
        );
      })}
      <text x={(r1(3)[0]! + r1(7)[0]!) / 2} y={(r1(3)[1]! + r1(7)[1]!) / 2 + 22} fontSize={14} fill={C.secant}>
        4
      </text>
      <text x={(r1(7)[0]! + r1(10)[0]!) / 2} y={(r1(7)[1]! + r1(10)[1]!) / 2 + 22} fontSize={14} fill={C.secant}>
        6
      </text>
      <text x={(r2(3)[0]! + r2(7)[0]!) / 2 - 18} y={(r2(3)[1]! + r2(7)[1]!) / 2} fontSize={14} fill={C.tangent}>
        5
      </text>
      <text x={(r2(7)[0]! + r2(10)[0]!) / 2 - 28} y={(r2(7)[1]! + r2(10)[1]!) / 2} fontSize={15} fill={C.derivative} opacity={k}>
        7,5
      </text>
    </svg>
  );
}

function Cubos({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 27 : 0, beat, 2000));
  const u = 34,
    d = 0.5;
  const cube = (x: number, y: number, s: number, color: string, key?: number) => (
    <g key={key}>
      <path d={`M${x},${y} h${s} v${s} h${-s} Z`} fill={`${color}55`} stroke={color} />
      <path d={`M${x},${y} l${s * d},${-s * d} h${s} l${-s * d},${s * d} Z`} fill={`${color}33`} stroke={color} />
      <path d={`M${x + s},${y} l${s * d},${-s * d} v${s} l${-s * d},${s * d} Z`} fill={`${color}77`} stroke={color} />
    </g>
  );
  // Cubitos de atrás hacia delante y de abajo arriba.
  const order = Array.from({ length: 27 }, (_, i) => ({ x: i % 3, y: Math.floor(i / 3) % 3, z: 2 - Math.floor(i / 9) }));
  order.sort((p, q) => q.z - p.z || q.y - p.y || p.x - q.x);
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Un cubo ampliado al triple">
      {cube(40, 180, u, C.curve)}
      <text x={40 + u / 2} y={236} textAnchor="middle" fontSize={14} fill={C.curve}>
        2 cm
      </text>
      {order.slice(0, n).map((c, i) =>
        cube(200 + c.x * u + c.z * u * d, 196 - c.y * u - c.z * u * d, u, C.tangent, i),
      )}
      <text x={200 + 1.5 * u} y={250} textAnchor="middle" fontSize={14} fill={C.tangent}>
        6 cm
      </text>
    </svg>
  );
}

function Altura({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 26,
    x0 = 70,
    by = 230;
  const H = [x0 + 4 * u, by - 6 * u];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Altura sobre la hipotenusa">
      <path d={`M${x0},${by} L${x0 + 13 * u},${by} L${H[0]},${H[1]} Z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <line x1={H[0]} y1={H[1]} x2={H[0]} y2={by} stroke={C.derivative} strokeWidth={2.4} strokeDasharray="6 4" />
      <path d={`M${H[0]! + 10},${by} v-10 h-10`} fill="none" stroke={C.ink} />
      <text x={x0 + 2 * u} y={by + 20} textAnchor="middle" fontSize={15} fill={C.secant}>
        4
      </text>
      <text x={x0 + 8.5 * u} y={by + 20} textAnchor="middle" fontSize={15} fill={C.tangent}>
        9
      </text>
      <text x={H[0]! + 8} y={by - 3 * u} fontSize={16} fill={C.derivative}>
        {k > 0.5 ? "h = 6" : "h"}
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Triangulos,
  Plano,
  null,
  Tales,
  Cubos,
  null,
  null,
  null,
  Altura,
  null,
  null,
];

export default function SemejanzaEjercicios() {
  return (
    <ExerciseNotebook id="e4e-semejanza" title="La semejanza. Aplicaciones" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as SEMEJANZA4_EJERCICIOS };
