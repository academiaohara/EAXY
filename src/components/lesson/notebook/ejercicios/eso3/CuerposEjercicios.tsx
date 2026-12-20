"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 3.º ESO · 10 Cuerpos geométricos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El octaedro",
    level: "basico",
    lesson: 1,
    statement: <p>Cuenta las caras, los vértices y las aristas de un octaedro regular y comprueba la fórmula de Euler.</p>,
    datos: true,
    steps: [
      { tex: String.raw`C = 8`, say: "Contamos las caras: cuatro triángulos arriba y cuatro abajo." },
      { tex: String.raw`V = 6 \qquad A = 12`, say: "Contamos los vértices, uno arriba, uno abajo y cuatro en el ecuador, y las aristas, cuatro arriba, cuatro abajo y cuatro en el ecuador.", fig: { from: 0 } },
      { tex: String.raw`C + V = A + 2 \qquad 8 + 6 = 12 + 2`, say: "Comprobamos la fórmula de Euler: las dos partes valen 14." },
    ],
    answer: "8 caras, 6 vértices y 12 aristas; 8 + 6 = 12 + 2",
  },
  {
    title: "Superficie de un prisma hexagonal",
    level: "basico",
    lesson: 3,
    statement: (
      <p>Un prisma hexagonal regular tiene 4 cm de arista de la base, 3,46 cm de apotema de la base y 10 cm de altura. Calcula su área total.</p>
    ),
    steps: [
      { tex: String.raw`A_L = 6 \cdot 4 \cdot 10 = 240`, say: "Calculamos el área lateral: seis rectángulos de 4 por 10." },
      { tex: String.raw`A_B = \frac{24 \cdot 3{,}46}{2} = 41{,}52`, say: "Calculamos cada base, un hexágono: perímetro por apotema entre dos." },
      { tex: String.raw`A_T = 240 + 2 \cdot 41{,}52 = 323{,}04`, say: "Sumamos el área lateral y las dos bases." },
    ],
    answer: "El área total es 323,04 cm²",
  },
  {
    title: "Cilindro con su circunferencia",
    level: "basico",
    lesson: 4,
    statement: "Un cilindro mide 20 cm de altura y la circunferencia de su base, 50 cm. Calcula su área total.",
    steps: [
      { tex: String.raw`A_{\text{lat}} = 50 \cdot 20 = 1\,000 \text{ cm}^2`, say: "Desenrollamos la cara lateral: es un rectángulo de largo la circunferencia y alto la altura." },
      { tex: String.raw`r = \frac{50}{2\pi} \approx 7{,}96 \text{ cm}`, say: "Despejamos el radio de la longitud de la circunferencia." },
      { tex: String.raw`2 \cdot \pi r^2 \approx 2 \cdot \pi \cdot 63{,}33 \approx 397{,}9 \text{ cm}^2`, say: "Calculamos las dos bases." },
      { tex: String.raw`A_T \approx 1\,000 + 397{,}9 = 1\,397{,}9 \text{ cm}^2`, say: "Sumamos lateral y bases." },
    ],
    answer: "Unos 1 397,9 cm²",
  },
  {
    title: "Volumen del cono con la generatriz",
    level: "basico",
    lesson: 7,
    statement: "Calcula el volumen de un cono de 5 cm de radio y 13 cm de generatriz.",
    steps: [
      { tex: String.raw`h = \sqrt{13^2 - 5^2} = \sqrt{144} = 12 \text{ cm}`, say: "Altura, radio y generatriz forman un triángulo rectángulo: la generatriz es la hipotenusa." },
      { tex: String.raw`V = \frac{\pi r^2 h}{3} = \frac{\pi \cdot 25 \cdot 12}{3} = 100\pi`, say: "Aplicamos la fórmula del cono: un tercio del cilindro." },
      { tex: String.raw`100\pi \approx 314{,}16 \text{ cm}^3`, say: "Multiplicamos por pi." },
    ],
    answer: "100π ≈ 314,16 cm³",
    answerTex: String.raw`V = 100\pi \approx 314{,}16 \text{ cm}^3`,
  },
  {
    title: "Tronco de cono",
    level: "medio",
    lesson: 4,
    statement: <p>Un tronco de cono tiene radios de 5 cm y 2 cm y 4 cm de altura. Calcula su área total.</p>,
    datos: true,
    steps: [
      { tex: String.raw`g = \sqrt{4^2 + (5 - 2)^2} = \sqrt{25} = 5`, say: "Calculamos la generatriz con Pitágoras: los catetos son la altura y la diferencia de radios.", fig: { from: 0 } },
      { tex: String.raw`A_L = \pi\,(R + r)\,g = \pi \cdot 7 \cdot 5 = 35\pi`, say: "Calculamos el área lateral del tronco." },
      { tex: String.raw`A_B = \pi \cdot 5^2 + \pi \cdot 2^2 = 29\pi`, say: "Calculamos las dos bases, que son círculos distintos." },
      { tex: String.raw`A_T = 64\pi \approx 201{,}06`, say: "Sumamos y redondeamos." },
    ],
    answer: "El área total es 64π cm², unos 201,06 cm²",
    answerTex: String.raw`A_T = 64\pi \approx 201{,}06\ \text{cm}^2`,
  },
  {
    title: "Volumen de un cono",
    level: "medio",
    lesson: 7,
    statement: <p>Calcula el volumen de un cucurucho con forma de cono de 3 cm de radio y 8 cm de altura.</p>,
    steps: [
      { tex: String.raw`V = \frac{\pi r^2 h}{3}`, say: "Escribimos la fórmula: un tercio del cilindro de la misma base y altura." },
      { tex: String.raw`V = \frac{\pi \cdot 9 \cdot 8}{3} = 24\pi`, say: "Sustituimos y simplificamos." },
      { tex: String.raw`24\pi \approx 75{,}40`, say: "Redondeamos a las centésimas." },
    ],
    answer: "El volumen es 24π cm³, unos 75,40 cm³",
    answerTex: String.raw`V = 24\pi \approx 75{,}40\ \text{cm}^3`,
  },
  {
    title: "Dos conos de un mismo triángulo",
    level: "medio",
    lesson: 4,
    statement: "Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. Al girarlo alrededor de cada cateto se obtienen dos conos. Calcula el área total de cada uno.",
    steps: [
      { tex: String.raw`g = \sqrt{6^2 + 8^2} = 10 \text{ cm}`, say: "La hipotenusa es la generatriz de los dos conos." },
      { tex: String.raw`\text{eje el de 8: } r = 6 \quad A = \pi \cdot 6 \cdot 10 + \pi \cdot 6^2 = 96\pi \approx 301{,}6 \text{ cm}^2`, say: "Si gira alrededor del cateto de 8, ese es la altura y el otro, el radio." },
      { tex: String.raw`\text{eje el de 6: } r = 8 \quad A = \pi \cdot 8 \cdot 10 + \pi \cdot 8^2 = 144\pi \approx 452{,}4 \text{ cm}^2`, say: "Si gira alrededor del de 6, el radio pasa a ser 8." },
    ],
    answer: "96π ≈ 301,6 cm² y 144π ≈ 452,4 cm²",
    answerTex: String.raw`96\pi \approx 301{,}6 \qquad 144\pi \approx 452{,}4 \text{ cm}^2`,
  },
  {
    title: "Pirámide hexagonal regular",
    level: "medio",
    lesson: 7,
    statement: "Una pirámide hexagonal regular tiene arista de la base de 5 cm y arista lateral de 13 cm. Calcula su volumen.",
    steps: [
      { tex: String.raw`h = \sqrt{13^2 - 5^2} = 12 \text{ cm}`, say: "La arista lateral, el radio de la base y la altura forman un triángulo rectángulo; en el hexágono, el radio es igual al lado." },
      { tex: String.raw`a = \sqrt{5^2 - 2{,}5^2} = \sqrt{18{,}75} \approx 4{,}33 \text{ cm}`, say: "Calculamos la apotema de la base." },
      { tex: String.raw`A_B = \frac{30 \cdot 4{,}33}{2} \approx 64{,}95 \text{ cm}^2`, say: "Área de la base: perímetro por apotema entre 2." },
      { tex: String.raw`V = \frac{64{,}95 \cdot 12}{3} \approx 259{,}8 \text{ cm}^3`, say: "El volumen es un tercio de base por altura." },
    ],
    answer: "Unos 259,8 cm³",
  },
  {
    title: "Cilindro dentro de un prisma",
    level: "medio",
    lesson: 6,
    statement: "Metemos el mayor cilindro posible en un prisma de base cuadrada de 10 cm de lado y 12 cm de altura. ¿Qué volumen tiene el cilindro? ¿Cuánto espacio queda libre?",
    steps: [
      { tex: String.raw`r = 5 \text{ cm} \qquad h = 12 \text{ cm}`, say: "El círculo de la base toca los cuatro lados del cuadrado: su diámetro es el lado." },
      { tex: String.raw`V_{\text{cil}} = \pi \cdot 5^2 \cdot 12 = 300\pi \approx 942{,}48 \text{ cm}^3`, say: "Calculamos el volumen del cilindro: base por altura." },
      { tex: String.raw`V_{\text{prisma}} = 10^2 \cdot 12 = 1\,200 \text{ cm}^3`, say: "Calculamos el volumen del prisma." },
      { tex: String.raw`1\,200 - 942{,}48 = 257{,}52 \text{ cm}^3`, say: "Restamos para saber lo que queda libre." },
    ],
    answer: "El cilindro tiene unos 942,48 cm³ y quedan libres unos 257,52 cm³",
  },
  {
    title: "La esfera",
    level: "reto",
    statement: <p>Calcula la superficie y el volumen de una esfera de 6 cm de radio.</p>,
    steps: [
      { tex: String.raw`S = 4\pi r^2 = 4\pi \cdot 36 = 144\pi \approx 452{,}39`, say: "Calculamos la superficie: cuatro círculos máximos." },
      { tex: String.raw`V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi \cdot 216 = 288\pi`, say: "Calculamos el volumen: el radio al cubo es 216, y 4 · 216 : 3 = 288." },
      { tex: String.raw`288\pi \approx 904{,}78`, say: "Redondeamos." },
    ],
    answer: "Superficie 144π cm² y volumen 288π cm³",
    answerTex: String.raw`S = 144\pi \approx 452{,}39\ \text{cm}^2 \qquad V = 288\pi \approx 904{,}78\ \text{cm}^3`,
  },
  {
    title: "Husos horarios",
    level: "reto",
    lesson: 9,
    statement: (
      <p>
        En Madrid (huso +1) son las 12:00. ¿Qué hora es en una ciudad situada a 75° de longitud oeste, si usa la hora de su
        huso?
      </p>
    ),
    steps: [
      { tex: String.raw`360^{\circ} : 24 = 15^{\circ}`, say: "Repartimos los 360 grados entre 24 husos: 15 grados cada uno." },
      { tex: String.raw`75^{\circ} : 15^{\circ} = 5`, say: "Dividimos la longitud entre 15: la ciudad está en el huso −5, al oeste de Greenwich.", fig: { from: 0 } },
      { tex: String.raw`(+1) - (-5) = 6`, say: "Contamos los husos entre Madrid y la ciudad: 6.", note: "Hacia el oeste es más temprano, porque el sol sale antes por el este." },
      { tex: String.raw`12 - 6 = 6`, say: "Restamos 6 horas." },
    ],
    answer: "Son las 6:00",
  },
  {
    title: "La zona esférica",
    level: "reto",
    lesson: 5,
    statement: "En una esfera de 10 cm de radio damos dos cortes paralelos, uno a cada lado del centro, a 3 cm y 5 cm de él. Calcula la superficie de la zona esférica que queda entre los dos cortes.",
    steps: [
      { tex: String.raw`h = 3 + 5 = 8 \text{ cm}`, say: "Los cortes están a lados opuestos del centro: la altura de la zona es la suma." },
      { tex: String.raw`A = 2\pi R h`, say: "El área de una zona esférica es como la del cilindro que la envuelve, con la misma altura." },
      { tex: String.raw`A = 2\pi \cdot 10 \cdot 8 = 160\pi \approx 502{,}65 \text{ cm}^2`, say: "Sustituimos y multiplicamos." },
    ],
    answer: "160π ≈ 502,65 cm²",
    answerTex: String.raw`160\pi \approx 502{,}65 \text{ cm}^2`,
  },
  {
    title: "Dos ciudades en el mismo meridiano",
    level: "reto",
    lesson: 9,
    statement: "Dos ciudades tienen la misma longitud. Sus latitudes son 28° 15′ N y 16° 45′ S. ¿Qué distancia las separa? (Toma 40 000 km para la longitud de un meridiano completo.)",
    steps: [
      { tex: String.raw`28^\circ 15' + 16^\circ 45' = 45^\circ`, say: "Una está al norte y otra al sur del ecuador: sumamos las latitudes." },
      { tex: String.raw`\frac{45}{360} = \frac{1}{8}`, say: "Calculamos qué parte de la vuelta completa es ese ángulo." },
      { tex: String.raw`\frac{40\,000}{8} = 5\,000 \text{ km}`, say: "Tomamos esa parte de la circunferencia de la Tierra." },
    ],
    answer: "5 000 km",
  },
];

/** Octaedro: pirámide doble sobre un cuadrado en perspectiva. */
function Octaedro({ beat }: { beat: number }) {
  const T = [240, 30],
    B = [240, 270];
  const eq = [
    [150, 160],
    [215, 185],
    [330, 160],
    [265, 135],
  ];
  const hidden = (i: number) => i === 3;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Octaedro regular">
      <path d={`M${T.join(",")} L${eq[0]!.join(",")} L${eq[1]!.join(",")} Z`} fill={`${C.curve}33`} />
      <path d={`M${T.join(",")} L${eq[1]!.join(",")} L${eq[2]!.join(",")} Z`} fill={`${C.curve}44`} />
      <path d={`M${B.join(",")} L${eq[0]!.join(",")} L${eq[1]!.join(",")} Z`} fill={`${C.curve}22`} />
      <path d={`M${B.join(",")} L${eq[1]!.join(",")} L${eq[2]!.join(",")} Z`} fill={`${C.curve}2a`} />
      {eq.map((p, i) => {
        const q = eq[(i + 1) % 4]!;
        const back = hidden(i) || hidden((i + 1) % 4);
        return <line key={`e${i}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.ink} strokeWidth={beat >= 2 ? 2.6 : 1.8} strokeDasharray={back ? "5 4" : undefined} />;
      })}
      {eq.map((p, i) => (
        <g key={`v${i}`}>
          <line x1={T[0]} y1={T[1]} x2={p[0]} y2={p[1]} stroke={C.ink} strokeWidth={beat >= 2 ? 2.6 : 1.8} strokeDasharray={hidden(i) ? "5 4" : undefined} />
          <line x1={B[0]} y1={B[1]} x2={p[0]} y2={p[1]} stroke={C.ink} strokeWidth={beat >= 2 ? 2.6 : 1.8} strokeDasharray={hidden(i) ? "5 4" : undefined} />
        </g>
      ))}
      <Show at={2} beat={beat}>
        {[T, B, ...eq].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={6} fill={C.derivative} stroke="#fffef7" strokeWidth={2} />
        ))}
      </Show>
    </svg>
  );
}

/** Tronco de cono con el triángulo de la generatriz. */
function Tronco({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const u = 34,
    cx = 220,
    by = 240,
    top = by - 4 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Tronco de cono de radios 5 y 2">
      <ellipse cx={cx} cy={by} rx={5 * u} ry={20} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      <ellipse cx={cx} cy={top} rx={2 * u} ry={9} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx - 5 * u} y1={by} x2={cx - 2 * u} y2={top} stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx + 5 * u} y1={by} x2={cx + 2 * u} y2={top} stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx} x2={cx + 5 * u} y1={by} y2={by} stroke={C.muted} strokeDasharray="4 4" />
      <line x1={cx} x2={cx + 2 * u} y1={top} y2={top} stroke={C.muted} strokeDasharray="4 4" />
      <text x={cx + 2.5 * u} y={by + 18} textAnchor="middle" fontSize={15} fill={C.muted}>
        5
      </text>
      <text x={cx + u} y={top - 14} textAnchor="middle" fontSize={15} fill={C.muted}>
        2
      </text>
      <g opacity={k}>
        <path d={`M${cx + 2 * u},${top} V${by} H${cx + 5 * u} Z`} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2.2} />
        <text x={cx + 2 * u - 8} y={(by + top) / 2} textAnchor="end" fontSize={15} fill={C.derivative}>
          4
        </text>
        <text x={cx + 3.5 * u} y={by - 8} textAnchor="middle" fontSize={15} fill={C.derivative}>
          3
        </text>
        <text x={cx + 3.5 * u + 18} y={(by + top) / 2 - 6} fontSize={17} fill={C.derivative}>
          g = 5
        </text>
      </g>
    </svg>
  );
}

/** Franja de husos de 15° desde Greenwich hacia el oeste. */
function Husos({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 5 : 0, beat, 1600));
  const w = 56,
    x0 = 400,
    y0 = 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Husos horarios al oeste de Greenwich">
      {Array.from({ length: 7 }, (_, i) => {
        const x = x0 - i * w;
        const on = i >= 1 && i <= n;
        return (
          <g key={i}>
            <rect x={x - w / 2} y={y0} width={w} height={70} fill={i === 0 ? `${C.tangent}33` : on ? `${C.curve}33` : "#fffef7"} stroke={C.ink} strokeWidth={1.2} />
            <text x={x} y={y0 + 42} textAnchor="middle" fontSize={16} fill={i === 0 ? C.tangent : C.curve}>
              {i === 0 ? "0" : `−${i}`}
            </text>
          </g>
        );
      })}
      <text x={x0} y={y0 - 12} textAnchor="middle" fontSize={14} fill={C.tangent}>
        Greenwich
      </text>
      <text x={x0 - 5 * w} y={y0 + 96} textAnchor="middle" fontSize={15} fill={C.derivative} opacity={n >= 5 ? 1 : 0}>
        75° O
      </text>
      <text x={x0 - 3 * w} y={y0 - 12} textAnchor="middle" fontSize={14} fill={C.muted}>
        oeste: más temprano
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Octaedro,
  null,
  null,
  null,
  Tronco,
  null,
  null,
  null,
  null,
  null,
  Husos,
  null,
  null,
];

export default function CuerposEjercicios() {
  return (
    <ExerciseNotebook id="e3e-cuerpos" title="Cuerpos geométricos" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as CUERPOS3_EJERCICIOS };
