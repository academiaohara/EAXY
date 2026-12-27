"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 13 Áreas y perímetros: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El rectángulo",
    level: "basico",
    lesson: 1,
    statement: <p>Un rectángulo mide 8 cm de base y 5 cm de altura. Calcula su área y su perímetro.</p>,
    steps: [
      { tex: String.raw`A = 8 \cdot 5 = 40`, say: "Contamos los cuadraditos de 1 cm² que caben: 5 filas de 8.", fig: { from: 0 } },
      { tex: String.raw`P = 8 + 5 + 8 + 5 = 26`, say: "Calculamos el perímetro sumando los cuatro lados.", fig: { from: 1 } },
    ],
    answer: "Área 40 cm² y perímetro 26 cm",
  },
  {
    title: "El triángulo",
    level: "basico",
    lesson: 2,
    statement: <p>Calcula el área de un triángulo de 10 cm de base y 6 cm de altura.</p>,
    steps: [
      { say: "Vemos el triángulo como la mitad de un rectángulo con su misma base y su misma altura.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{b \cdot h}{2} = \frac{10 \cdot 6}{2} = 30`, say: "Multiplicamos base por altura y dividimos entre 2." },
    ],
    answer: "El área es 30 cm²",
  },
  {
    title: "Del área al lado",
    level: "basico",
    lesson: 1,
    statement: <p>Un cuadrado tiene 196 cm² de área. ¿Cuánto mide su lado y cuál es su perímetro?</p>,
    steps: [
      { tex: String.raw`l \cdot l = 196`, say: "Recordamos que el área de un cuadrado es el lado multiplicado por sí mismo.", fig: { from: 0 } },
      { tex: String.raw`l = \sqrt{196} = 14`, say: "Buscamos el número que multiplicado por sí mismo da 196.", fig: { from: 1 } },
      { tex: String.raw`P = 4 \cdot 14 = 56`, say: "Calculamos el perímetro sumando los cuatro lados iguales.", fig: { from: 2 } },
    ],
    answer: "Lado 14 cm y perímetro 56 cm",
  },
  {
    title: "La altura de un solar",
    level: "basico",
    lesson: 1,
    statement: <p>Un solar rectangular tiene 54 m² de superficie y su base mide 4,5 m. ¿Cuánto mide su altura?</p>,
    steps: [
      { tex: String.raw`A = b \cdot h`, say: "Escribimos la fórmula del área del rectángulo.", fig: { from: 0 } },
      { tex: String.raw`54 = 4{{,}}5 \cdot h`, say: "Sustituimos el área y la base, y nos queda la altura como incógnita." },
      { tex: String.raw`h = \frac{54}{4{{,}}5} = 12`, say: "Despejamos la altura dividiendo el área entre la base.", fig: { from: 1 } },
    ],
    answer: "La altura mide 12 m",
  },
  {
    title: "El romboide",
    level: "medio",
    lesson: 1,
    statement: <p>Un romboide tiene 9 cm de base y 4 cm de altura. ¿Cuál es su área?</p>,
    steps: [
      { say: "Cortamos el triángulo de un lado y lo pasamos al otro: sale un rectángulo.", fig: { from: 0 } },
      { tex: String.raw`A = b \cdot h = 9 \cdot 4 = 36`, say: "Multiplicamos base por altura, que son las mismas que las del romboide." },
    ],
    answer: "El área es 36 cm²",
  },
  {
    title: "El trapecio",
    level: "medio",
    lesson: 1,
    statement: <p>Un trapecio tiene bases de 12 cm y 6 cm, y 5 cm de altura. Calcula su área.</p>,
    steps: [
      { say: "Colocamos otro trapecio igual dado la vuelta: juntos forman un romboide.", fig: { from: 0 } },
      { tex: String.raw`(12 + 6) \cdot 5 = 90`, say: "Calculamos el área del romboide: su base es la suma de las dos bases." },
      { tex: String.raw`A = \frac{(B + b) \cdot h}{2} = \frac{90}{2} = 45`, say: "Tomamos la mitad, que es el trapecio." },
    ],
    answer: "El área es 45 cm²",
  },
  {
    title: "El rombo",
    level: "medio",
    lesson: 1,
    statement: <p>Un rombo tiene diagonales de 16 cm y 12 cm, y su lado mide 10 cm. Calcula su área y su perímetro.</p>,
    steps: [
      { tex: String.raw`A = \frac{D \cdot d}{2} = \frac{16 \cdot 12}{2} = 96`, say: "Calculamos el área: el rombo es la mitad del rectángulo que forman sus diagonales.", fig: { from: 0 } },
      { tex: String.raw`P = 4 \cdot 10 = 40`, say: "Calculamos el perímetro sumando los cuatro lados, que son iguales.", fig: { from: 1 } },
    ],
    answer: "Área 96 cm² y perímetro 40 cm",
  },
  {
    title: "Un trapecio isósceles",
    level: "medio",
    lesson: 1,
    statement: <p>Un trapecio isósceles tiene bases de 26 cm y 14 cm, altura de 8 cm y lados no paralelos de 10 cm. Calcula su perímetro y su área.</p>,
    steps: [
      { tex: String.raw`P = 26 + 14 + 10 + 10 = 60`, say: "Calculamos el perímetro sumando los cuatro lados.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{(26 + 14) \cdot 8}{2} = \frac{320}{2} = 160`, say: "Calculamos el área con las dos bases y la altura.", fig: { from: 1 } },
    ],
    answer: "Perímetro 60 cm y área 160 cm²",
  },
  {
    title: "Triángulo rectángulo",
    level: "medio",
    lesson: 2,
    statement: <p>Los lados de un triángulo rectángulo miden 9 dm, 12 dm y 15 dm. Calcula su área y la altura sobre la hipotenusa.</p>,
    steps: [
      { tex: String.raw`A = \frac{9 \cdot 12}{2} = 54`, say: "Calculamos el área tomando los dos catetos como base y altura.", fig: { from: 0 } },
      { tex: String.raw`\frac{15 \cdot a}{2} = 54`, say: "Calculamos el área otra vez, ahora con la hipotenusa como base y la altura a que buscamos.", fig: { from: 1 } },
      { tex: String.raw`15 \cdot a = 108`, say: "Pasamos el 2 multiplicando al otro lado." },
      { tex: String.raw`a = \frac{108}{15} = 7{{,}}2`, say: "Despejamos la altura dividiendo entre 15." },
    ],
    answer: "Área 54 dm² y altura 7,2 dm",
  },
  {
    title: "Un hexágono regular",
    level: "medio",
    lesson: 3,
    statement: <p>Calcula el perímetro y el área de un hexágono regular de 8 cm de lado y 6,9 cm de apotema.</p>,
    steps: [
      { tex: String.raw`P = 6 \cdot 8 = 48`, say: "Calculamos el perímetro: el hexágono tiene seis lados iguales.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{P \cdot a}{2} = \frac{48 \cdot 6{{,}}9}{2} = 165{{,}}6`, say: "Calculamos el área: seis triángulos iguales de base el lado y altura la apotema.", fig: { from: 1 } },
    ],
    answer: "Perímetro 48 cm y área 165,6 cm²",
  },
  {
    title: "El círculo",
    level: "reto",
    lesson: 4,
    statement: String.raw`Calcula el área y la longitud de un círculo de 3 cm de radio (usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`A = \pi \cdot r^2 = 3{,}14 \cdot 9 = 28{,}26`, say: "Calculamos el área: pi por el radio al cuadrado.", fig: { from: 0 } },
      { tex: String.raw`L = 2 \cdot \pi \cdot r = 2 \cdot 3{,}14 \cdot 3 = 18{,}84`, say: "Calculamos la longitud, que es el borde de la figura.", note: "No hay que confundirla con el área: la longitud se mide en cm y el área en cm²." },
    ],
    answer: "Área 28,26 cm² y longitud 18,84 cm",
  },
  {
    title: "Una figura compuesta",
    level: "reto",
    statement: <p>Una habitación tiene forma de L: es un rectángulo de 10 m × 8 m al que le falta una esquina de 4 m × 3 m. ¿Cuál es su superficie?</p>,
    datos: true,
    steps: [
      { tex: String.raw`10 \cdot 8 = 80`, say: "Calculamos el área del rectángulo completo." },
      { tex: String.raw`4 \cdot 3 = 12`, say: "Calculamos la esquina que falta.", fig: { from: 0 } },
      { tex: String.raw`80 - 12 = 68`, say: "Restamos la esquina al rectángulo." },
    ],
    answer: "La habitación tiene 68 m²",
  },
  {
    title: "Una corona circular",
    level: "reto",
    lesson: 4,
    statement: String.raw`Una pista tiene forma de corona circular entre dos circunferencias del mismo centro, de 7 m y 4 m de radio. Calcula su área y la longitud de sus dos bordes (usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`A = \pi \cdot 7^2 - \pi \cdot 4^2 = 33\pi`, say: "Restamos al área del círculo grande la del círculo pequeño.", fig: { from: 0 } },
      { tex: String.raw`33 \cdot 3{{,}}14 = 103{{,}}62`, say: "Sustituimos pi por 3,14 y calculamos el área." },
      { tex: String.raw`P = 2\pi \cdot 7 + 2\pi \cdot 4 = 22\pi`, say: "Sumamos las longitudes de las dos circunferencias.", fig: { from: 2 } },
      { tex: String.raw`22 \cdot 3{{,}}14 = 69{{,}}08`, say: "Sustituimos pi por 3,14 y calculamos el perímetro." },
    ],
    answer: "Área 103,62 m² y perímetro 69,08 m",
  },
  {
    title: "Una ventana con arco",
    level: "reto",
    statement: String.raw`Una ventana es un rectángulo de 6 dm de ancho y 4 dm de alto, rematado arriba por un semicírculo cuyo diámetro es el ancho. Calcula la superficie del cristal y la longitud del marco (usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`6 \cdot 4 = 24`, say: "Calculamos el área de la parte rectangular.", fig: { from: 0 } },
      { tex: String.raw`\frac{3{{,}}14 \cdot 3^2}{2} = 14{{,}}13`, say: "Calculamos el área del semicírculo, que tiene 3 dm de radio: la mitad de un círculo.", fig: { from: 1 } },
      { tex: String.raw`24 + 14{{,}}13 = 38{{,}}13`, say: "Sumamos las dos partes para obtener el cristal completo." },
      { tex: String.raw`6 + 4 + 4 = 14`, say: "Calculamos el marco: primero los tres lados rectos (el de arriba ya no existe).", fig: { from: 3 } },
      { tex: String.raw`3{{,}}14 \cdot 3 = 9{{,}}42`, say: "Calculamos el arco, que es media circunferencia: pi por el radio.", fig: { from: 4 } },
      { tex: String.raw`14 + 9{{,}}42 = 23{{,}}42`, say: "Sumamos los lados rectos y el arco." },
    ],
    answer: "Cristal 38,13 dm² y marco 23,42 dm",
  },
];

/** Rectángulo de 8 × 5: se rellena de cuadraditos y después se recorre el borde. */
function Rectangulo({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 1 ? 40 : 0, beat, 1600));
  const lap = useTween(beat >= 2 ? 1 : 0, beat, 1500);
  const u = 36,
    x = 96,
    y = 40;
  const per = 2 * (8 + 5) * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Rectángulo de 8 por 5">
      {Array.from({ length: cells }, (_, k) => (
        <rect key={k} x={x + (k % 8) * u + 1} y={y + Math.floor(k / 8) * u + 1} width={u - 2} height={u - 2} fill={`${C.curve}44`} />
      ))}
      <rect x={x} y={y} width={8 * u} height={5 * u} fill="none" stroke={C.ink} strokeWidth={2} />
      <rect x={x} y={y} width={8 * u} height={5 * u} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${per * lap} ${per}`} />
      <text x={x + 4 * u} y={y + 5 * u + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        8 cm
      </text>
      <text x={x - 10} y={y + 2.5 * u + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        5 cm
      </text>
    </svg>
  );
}

/** El triángulo y el rectángulo que lo contiene. */
function Triangulo({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const x = 90,
    y = 50,
    w = 300,
    h = 180;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo, mitad de un rectángulo">
      <rect x={x} y={y} width={w} height={h} fill={`${C.muted}11`} stroke={C.muted} strokeDasharray="6 4" opacity={t} />
      <path d={`M${x},${y + h} L${x + w},${y + h} L${x + w * 0.35},${y} z`} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <line x1={x + w * 0.35} x2={x + w * 0.35} y1={y} y2={y + h} stroke={C.secant} strokeDasharray="4 4" />
      <text x={x + w / 2} y={y + h + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        b = 10
      </text>
      <text x={x + w * 0.35 + 8} y={y + h / 2} fontSize={17} fill={C.secant}>
        h = 6
      </text>
      <Show at={1} beat={beat}>
        <text x={x + w * 0.85} y={y + h * 0.35} textAnchor="middle" fontSize={16} fill={C.muted}>
          la otra mitad
        </text>
      </Show>
    </svg>
  );
}

/** Romboide: el triángulo de la izquierda se desliza a la derecha. */
function Romboide({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const x = 70,
    y = 70,
    u = 32,
    off = 2.5 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Romboide convertido en rectángulo">
      <path d={`M${x + off},${y + 4 * u} L${x + 9 * u},${y + 4 * u} L${x + 9 * u + off},${y} L${x + off},${y} z`} fill={`${C.curve}44`} />
      <path
        d={`M${x},${y + 4 * u} L${x + off},${y + 4 * u} L${x + off},${y} z`}
        transform={`translate(${9 * u * t},0)`}
        fill={`${C.secant}66`}
        stroke={C.secant}
        strokeWidth={1.6}
      />
      <path d={`M${x},${y + 4 * u} L${x + 9 * u},${y + 4 * u} L${x + 9 * u + off},${y} L${x + off},${y} z`} fill="none" stroke={C.ink} strokeWidth={2} opacity={1 - t * 0.6} />
      <text x={x + off + 4.5 * u} y={y + 4 * u + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        b = 9
      </text>
      <text x={x + off - 8} y={y + 2 * u} textAnchor="end" fontSize={17} fill={C.ink}>
        h = 4
      </text>
    </svg>
  );
}

/** Dos trapecios iguales forman un romboide. */
function Trapecio({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const u = 18,
    x = 30,
    y = 60,
    h = 5 * u;
  const B = 12 * u,
    b = 6 * u,
    s = (B - b) / 2;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Dos trapecios forman un romboide">
      <path d={`M${x},${y + h} h${B} l${-(B - b - s)},${-h} h${-b} z`} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <path
        d={`M${x + B},${y + h} h${b} l${B - b - s},${-h} h${-B} z`}
        fill={`${C.secant}44`}
        stroke={C.secant}
        strokeWidth={2}
        opacity={t}
        transform={`translate(${40 * (1 - t)},${-30 * (1 - t)})`}
      />
      <text x={x + B / 2} y={y + h + 24} textAnchor="middle" fontSize={16} fill={C.curve}>
        12
      </text>
      <text x={x + s + b / 2} y={y - 8} textAnchor="middle" fontSize={16} fill={C.curve}>
        6
      </text>
      <Show at={1} beat={beat}>
        <text x={x + B + b / 2} y={y + h + 24} textAnchor="middle" fontSize={16} fill={C.secant}>
          6
        </text>
        <text x={x + (B + b) / 2 + 20} y={y + h + 56} textAnchor="middle" fontSize={18} fill={C.derivative}>
          base del romboide: 12 + 6 = 18
        </text>
      </Show>
    </svg>
  );
}

/** Círculo de radio 3: se colorea el área y se marca el borde. */
function Circulo({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const r = 100;
  const L = 2 * Math.PI * r;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Círculo de radio 3">
      <circle cx={180} cy={140} r={r * t} fill={`${C.curve}44`} />
      <circle cx={180} cy={140} r={r} fill="none" stroke={C.derivative} strokeWidth={3} strokeDasharray={`${L * t} ${L}`} />
      <line x1={180} y1={140} x2={180 + r} y2={140} stroke={C.ink} strokeWidth={2} />
      <text x={180 + r / 2} y={132} textAnchor="middle" fontSize={17} fill={C.ink}>
        r = 3
      </text>
      <Show at={1} beat={beat}>
        <text x={310} y={110} fontSize={18} fill={C.curve}>
          área: lo de dentro
        </text>
        <text x={310} y={180} fontSize={18} fill={C.derivative}>
          longitud: el borde
        </text>
      </Show>
    </svg>
  );
}

/** Planta en L: rectángulo completo y la esquina que se quita. */
function PlantaL({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1300);
  const u = 22,
    x = 90,
    y = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Habitación en forma de L">
      <rect x={x} y={y} width={10 * u} height={8 * u} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2} />
      <rect x={x + 6 * u} y={y} width={4 * u} height={3 * u} fill="#fffef7" stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4"  />
      <rect x={x + 6 * u} y={y} width={4 * u} height={3 * u} fill={`${C.derivative}55`} opacity={t} />
      <text x={x + 5 * u} y={y + 8 * u + 24} textAnchor="middle" fontSize={17} fill={C.ink}>
        10 m
      </text>
      <text x={x - 10} y={y + 4 * u + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        8 m
      </text>
      <text x={x + 8 * u} y={y - 8} textAnchor="middle" fontSize={15} fill={C.derivative}>
        4 m
      </text>
      <text x={x + 10 * u + 8} y={y + 1.5 * u + 5} fontSize={15} fill={C.derivative}>
        3 m
      </text>
      <Show at={2} beat={beat}>
        <text x={x + 8 * u} y={y + 1.5 * u + 6} textAnchor="middle" fontSize={16} fill={C.derivative}>
          −12
        </text>
      </Show>
    </svg>
  );
}

/** Cuadrado de 196 cm²: se nombra el lado y se recorre el borde. */
function Cuadrado({ beat }: { beat: number }) {
  const t = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const s = 180,
    x = 150,
    y = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Cuadrado de 196 centímetros cuadrados">
      <rect x={x} y={y} width={s} height={s} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <rect x={x} y={y} width={s} height={s} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${4 * s * t} ${4 * s}`} />
      <text x={x + s / 2} y={y + s / 2 + 6} textAnchor="middle" fontSize={20} fill={C.ink}>
        196 cm²
      </text>
      <Show at={1} beat={beat}>
        <text x={x + s / 2} y={y + s + 28} textAnchor="middle" fontSize={18} fill={C.secant}>
          {beat >= 2 ? "l = 14 cm" : "l"}
        </text>
        <text x={x + s + 10} y={y + s / 2 + 6} fontSize={18} fill={C.secant}>
          {beat >= 2 ? "14" : "l"}
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulo de 54 m² y base 4,5 m: se busca la altura. */
function AlturaSolar({ beat }: { beat: number }) {
  const x = 150,
    y = 30,
    w = 120,
    h = 200;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Rectángulo con la altura por averiguar">
      <rect x={x} y={y} width={w} height={h} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize={19} fill={C.ink}>
        54 m²
      </text>
      <text x={x + w / 2} y={y + h + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        4,5 m
      </text>
      <text x={x - 10} y={y + h / 2 + 6} textAnchor="end" fontSize={17} fill={C.secant}>
        {beat >= 3 ? "h = 12 m" : "h = ?"}
      </text>
      <Show at={1} beat={beat}>
        <text x={x + w + 20} y={y + h / 2 + 6} fontSize={18} fill={C.curve}>
          área = base · altura
        </text>
      </Show>
    </svg>
  );
}

/** Rombo con sus diagonales: encaja en un rectángulo del doble de área. */
function Rombo({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const lap = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 16,
    cx = 240,
    cy = 130,
    a = 8 * u,
    b = 6 * u;
  const per = 4 * Math.hypot(a, b);
  const d = `M${cx - a},${cy} L${cx},${cy - b} L${cx + a},${cy} L${cx},${cy + b} z`;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Rombo con sus diagonales">
      <rect x={cx - a} y={cy - b} width={2 * a} height={2 * b} fill={`${C.muted}11`} stroke={C.muted} strokeDasharray="6 4" opacity={t} />
      <path d={d} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <path d={d} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${per * lap} ${per}`} />
      <line x1={cx - a} x2={cx + a} y1={cy} y2={cy} stroke={C.secant} strokeDasharray="4 4" />
      <line x1={cx} x2={cx} y1={cy - b} y2={cy + b} stroke={C.secant} strokeDasharray="4 4" />
      <text x={cx} y={cy + b + 26} textAnchor="middle" fontSize={17} fill={C.secant}>
        16 cm
      </text>
      <text x={cx + a + 10} y={cy + 6} fontSize={17} fill={C.secant}>
        12 cm
      </text>
      <text x={cx + a / 2 + 8} y={cy - b / 2 - 8} fontSize={17} fill={C.ink}>
        10 cm
      </text>
    </svg>
  );
}

/** Trapecio isósceles: se recorre el borde y después se rellena. */
function TrapecioIsosceles({ beat }: { beat: number }) {
  const lap = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  const fill = useTween(beat >= 2 ? 1 : 0, beat, 1200);
  const u = 11,
    x = 97,
    y = 60,
    B = 26 * u,
    b = 14 * u,
    h = 8 * u,
    s = (B - b) / 2;
  const per = B + b + 2 * Math.hypot(s, h);
  const d = `M${x},${y + h} h${B} l${-s},${-h} h${-b} z`;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Trapecio isósceles">
      <path d={d} fill={`${C.curve}44`} fillOpacity={fill} stroke={C.ink} strokeWidth={2} />
      <path d={d} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${per * lap} ${per}`} />
      <line x1={x + s} x2={x + s} y1={y} y2={y + h} stroke={C.secant} strokeDasharray="4 4" />
      <text x={x + B / 2} y={y + h + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        26 cm
      </text>
      <text x={x + B / 2} y={y - 10} textAnchor="middle" fontSize={17} fill={C.ink}>
        14 cm
      </text>
      <text x={x + s + 8} y={y + h / 2 + 6} fontSize={17} fill={C.secant}>
        8 cm
      </text>
      <text x={x + B - s / 2 + 12} y={y + h / 2 + 6} fontSize={17} fill={C.ink}>
        10 cm
      </text>
    </svg>
  );
}

/** Triángulo rectángulo de catetos 9 y 12: la altura sobre la hipotenusa. */
function TrianguloRectangulo({ beat }: { beat: number }) {
  const fill = useTween(beat >= 1 ? 1 : 0, beat, 1200);
  const u = 22,
    ax = 60,
    ay = 240,
    bx = ax + 12 * u,
    cy = ay - 9 * u;
  const dx = bx - ax,
    dy = ay - cy;
  const k = (dy * dy) / (dx * dx + dy * dy);
  const fx = ax + k * dx,
    fy = cy + k * dy;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo rectángulo y su altura sobre la hipotenusa">
      <path d={`M${ax},${ay} L${bx},${ay} L${ax},${cy} z`} fill={`${C.curve}44`} fillOpacity={fill} stroke={C.ink} strokeWidth={2} />
      <path d={`M${ax},${ay - 14} h14 v14`} fill="none" stroke={C.ink} strokeWidth={1.5} />
      <text x={(ax + bx) / 2} y={ay + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        12 dm
      </text>
      <text x={ax - 10} y={(ay + cy) / 2 + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        9 dm
      </text>
      <text x={(bx + ax) / 2 + 24} y={(ay + cy) / 2 - 12} fontSize={17} fill={C.ink}>
        15 dm
      </text>
      <Show at={2} beat={beat}>
        <line x1={ax} y1={ay} x2={fx} y2={fy} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
        <text x={(ax + fx) / 2 + 8} y={(ay + fy) / 2 + 18} fontSize={18} fill={C.secant}>
          a
        </text>
      </Show>
    </svg>
  );
}

/** Hexágono regular: perímetro y seis triángulos con la apotema como altura. */
function Hexagono({ beat }: { beat: number }) {
  const lap = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  const tri = useTween(beat >= 2 ? 1 : 0, beat, 1300);
  const cx = 170,
    cy = 130,
    R = 112,
    ap = (R * Math.sqrt(3)) / 2;
  const pts = Array.from({ length: 6 }, (_, k) => [cx + R * Math.cos((k * Math.PI) / 3), cy + R * Math.sin((k * Math.PI) / 3)] as const);
  const d = `M${pts.map((p) => p.join(",")).join(" L")} z`;
  const per = 6 * R;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Hexágono regular con su apotema">
      <path d={d} fill={`${C.curve}44`} fillOpacity={tri} stroke={C.ink} strokeWidth={2} />
      <path d={d} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${per * lap} ${per}`} />
      {pts.map((p, k) => (
        <line key={k} x1={cx} y1={cy} x2={p[0]} y2={p[1]} stroke={C.muted} strokeDasharray="4 4" opacity={tri} />
      ))}
      <line x1={cx} y1={cy} x2={cx} y2={cy + ap} stroke={C.secant} strokeWidth={2} />
      <text x={cx + 8} y={cy + ap / 2 + 6} fontSize={17} fill={C.secant}>
        a = 6,9 cm
      </text>
      <text x={cx} y={cy + ap + 24} textAnchor="middle" fontSize={17} fill={C.ink}>
        l = 8 cm
      </text>
      <Show at={2} beat={beat}>
        <text x={320} y={cy} fontSize={18} fill={C.curve}>
          6 triángulos iguales
        </text>
      </Show>
    </svg>
  );
}

/** Corona circular de radios 7 y 4. */
function Corona({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const edge = useTween(beat >= 3 ? 1 : 0, beat, 1300);
  const cx = 180,
    cy = 140,
    R = 112,
    r = 64;
  const ring = `M${cx - R},${cy} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0 z M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 z`;
  const LR = 2 * Math.PI * R,
    Lr = 2 * Math.PI * r;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Corona circular">
      <path d={ring} fillRule="evenodd" fill={`${C.curve}44`} fillOpacity={t} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.ink} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.ink} strokeWidth={2} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${LR * edge} ${LR}`} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${Lr * edge} ${Lr}`} />
      <line x1={cx} y1={cy} x2={cx + R * 0.7} y2={cy - R * 0.7} stroke={C.secant} strokeWidth={2} />
      <line x1={cx} y1={cy} x2={cx - r} y2={cy} stroke={C.secant} strokeWidth={2} />
      <text x={cx + R * 0.35 + 6} y={cy - R * 0.35 - 6} fontSize={17} fill={C.secant}>
        7 m
      </text>
      <text x={cx - r / 2} y={cy - 8} textAnchor="middle" fontSize={17} fill={C.secant}>
        4 m
      </text>
      <Show at={3} beat={beat}>
        <text x={320} y={cy} fontSize={18} fill={C.derivative}>
          dos bordes
        </text>
      </Show>
    </svg>
  );
}

/** Ventana: rectángulo con semicírculo encima. */
function Ventana({ beat }: { beat: number }) {
  const rect = useTween(beat >= 1 ? 1 : 0, beat, 1100);
  const semi = useTween(beat >= 2 ? 1 : 0, beat, 1100);
  const side = useTween(beat >= 4 ? 1 : 0, beat, 1100);
  const arc = useTween(beat >= 5 ? 1 : 0, beat, 1100);
  const x = 150,
    yb = 250,
    w = 180,
    h = 120,
    r = w / 2,
    yt = yb - h;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Ventana con arco semicircular">
      <rect x={x} y={yt} width={w} height={h} fill={`${C.curve}44`} fillOpacity={rect} />
      <path d={`M${x + w},${yt} A${r},${r} 0 0 0 ${x},${yt} z`} fill={`${C.secant}44`} fillOpacity={semi} />
      <path d={`M${x},${yt} V${yb} H${x + w} V${yt} A${r},${r} 0 0 0 ${x},${yt}`} fill="none" stroke={C.ink} strokeWidth={2} />
      <path d={`M${x},${yt} V${yb} H${x + w} V${yt}`} fill="none" stroke={C.derivative} strokeWidth={4.5} opacity={side} />
      <path d={`M${x + w},${yt} A${r},${r} 0 0 0 ${x},${yt}`} fill="none" stroke={C.curve} strokeWidth={4.5} opacity={arc} />
      <text x={x + w / 2} y={yb + 24} textAnchor="middle" fontSize={17} fill={C.ink}>
        6 dm
      </text>
      <text x={x - 10} y={yt + h / 2 + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        4 dm
      </text>
      <line x1={x + w / 2} y1={yt} x2={x + w} y2={yt} stroke={C.secant} strokeWidth={1.5} strokeDasharray="4 4" />
      <text x={x + w * 0.75} y={yt - 6} textAnchor="middle" fontSize={15} fill={C.secant}>
        r = 3 dm
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Rectangulo,
  Triangulo,
  Cuadrado,
  AlturaSolar,
  Romboide,
  Trapecio,
  Rombo,
  TrapecioIsosceles,
  TrianguloRectangulo,
  Hexagono,
  Circulo,
  PlantaL,
  Corona,
  Ventana,
];

export default function AreasEjercicios() {
  return <ExerciseNotebook id="e1e-areas" title="Áreas y perímetros" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as AREAS_EJERCICIOS };
