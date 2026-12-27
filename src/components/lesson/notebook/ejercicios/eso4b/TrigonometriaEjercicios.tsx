"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { HandSvgGlyph } from "../hand-math";

/** 4.º ESO B · 07 Trigonometría: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Razones de un ángulo agudo",
    level: "basico",
    lesson: 1,
    statement: String.raw`En un triángulo rectángulo de catetos 3 y 4 y de hipotenusa 5, $\alpha$ es el ángulo opuesto al cateto 3. Halla sus razones.`,
    datos: true,
    steps: [
      { tex: String.raw`\operatorname{sen}\alpha = \frac{3}{5}`, say: "Calculamos el seno: cateto opuesto entre hipotenusa." },
      { tex: String.raw`\cos\alpha = \frac{4}{5}`, say: "Calculamos el coseno: cateto contiguo entre hipotenusa." },
      { tex: String.raw`\operatorname{tg}\alpha = \frac{3}{4}`, say: "Calculamos la tangente: opuesto entre contiguo.", fig: { from: 0 } },
    ],
    answer: "sen α = 3/5, cos α = 4/5 y tg α = 3/4",
    answerTex: String.raw`\operatorname{sen}\alpha = \frac{3}{5} \quad \cos\alpha = \frac{4}{5} \quad \operatorname{tg}\alpha = \frac{3}{4}`,
  },
  {
    title: "Relación fundamental",
    level: "basico",
    lesson: 4,
    statement: String.raw`Si $\alpha$ es agudo y $\operatorname{sen}\alpha = 0{,}6$, calcula $\cos\alpha$ y $\operatorname{tg}\alpha$.`,
    steps: [
      { tex: String.raw`\operatorname{sen}^2\alpha + \cos^2\alpha = 1`, say: "Escribimos la relación fundamental.", note: "Es el teorema de Pitágoras en un triángulo de hipotenusa 1." },
      { tex: String.raw`\cos\alpha = \sqrt{1 - 0{,}36} = 0{,}8`, say: "Despejamos el coseno y tomamos la raíz positiva, porque el ángulo es agudo.", fig: { from: 0 } },
      { tex: String.raw`\operatorname{tg}\alpha = \frac{0{,}6}{0{,}8} = 0{,}75`, say: "Dividimos el seno entre el coseno para obtener la tangente." },
    ],
    answer: "cos α = 0,8 y tg α = 0,75",
    answerTex: String.raw`\cos\alpha = 0{,}8 \qquad \operatorname{tg}\alpha = 0{,}75`,
  },
  {
    title: "Del coseno a las demás razones",
    level: "basico",
    lesson: 4,
    statement: String.raw`El ángulo agudo $\alpha$ cumple $\cos\alpha = 0{,}6$. Calcula $\sin\alpha$ y $\tan\alpha$.`,
    steps: [
      { tex: String.raw`\sin^2\alpha + \cos^2\alpha = 1`, say: "Usamos la relación fundamental." },
      { tex: String.raw`\sin\alpha = \sqrt{1 - 0{,}36} = \sqrt{0{,}64} = 0{,}8`, say: "Despejamos el seno; es positivo porque el ángulo es agudo." },
      { tex: String.raw`\tan\alpha = \frac{0{,}8}{0{,}6} = \frac{4}{3}`, say: "La tangente es seno entre coseno." },
    ],
    answer: "sen α = 0,8 y tg α = 4/3",
    answerTex: String.raw`\sin\alpha = 0{,}8 \qquad \tan\alpha = \frac{4}{3}`,
  },
  {
    title: "La sombra del árbol",
    level: "basico",
    lesson: 8,
    statement: "Cuando los rayos del sol forman 35° con el suelo, la sombra de un árbol mide 20 m. ¿Cuánto mide el árbol?",
    steps: [
      { tex: String.raw`\tan 35^\circ = \frac{h}{20}`, say: "La altura y la sombra son los catetos: usamos la tangente." },
      { tex: String.raw`h = 20 \cdot \tan 35^\circ \approx 20 \cdot 0{,}700 = 14{,}0 \text{ m}`, say: "Despejamos la altura y usamos la calculadora." },
    ],
    answer: "Unos 14 m",
  },
  {
    title: "Ángulos de 30° y 60°",
    level: "medio",
    lesson: 5,
    statement: String.raw`A partir de un triángulo equilátero de lado 2, calcula $\operatorname{sen} 30^\circ$, $\cos 30^\circ$ y $\operatorname{tg} 60^\circ$.`,
    steps: [
      { say: "Partimos el triángulo con la altura en dos triángulos rectángulos de 30° y 60°." },
      { tex: String.raw`h = \sqrt{2^2 - 1^2} = \sqrt{3}`, say: "Calculamos la altura con Pitágoras.", fig: { from: 0 } },
      { tex: String.raw`\operatorname{sen} 30^{\circ} = \frac{1}{2} \quad \cos 30^{\circ} = \frac{\sqrt{3}}{2} \quad \operatorname{tg} 60^{\circ} = \frac{\sqrt{3}}{1} = \sqrt{3}`, say: "Leemos las razones en el triángulo." },
    ],
    answer: "sen 30° = 1/2, cos 30° = √3/2 y tg 60° = √3",
    answerTex: String.raw`\operatorname{sen} 30^{\circ} = \tfrac{1}{2} \quad \cos 30^{\circ} = \tfrac{\sqrt{3}}{2} \quad \operatorname{tg} 60^{\circ} = \sqrt{3}`,
  },
  {
    title: "Resolver un triángulo rectángulo",
    level: "medio",
    lesson: 8,
    statement: <p>Un triángulo rectángulo tiene hipotenusa 10 cm y un ángulo de 30°. Halla los catetos y el otro ángulo agudo.</p>,
    steps: [
      { tex: String.raw`90^{\circ} - 30^{\circ} = 60^{\circ}`, say: "Calculamos el otro ángulo agudo: los dos suman 90°." },
      { tex: String.raw`a = 10 \cdot \operatorname{sen} 30^{\circ} = 5`, say: "Calculamos el cateto opuesto: hipotenusa por el seno." },
      { tex: String.raw`b = 10 \cdot \cos 30^{\circ} = 5\sqrt{3} \approx 8{,}66`, say: "Calculamos el cateto contiguo: hipotenusa por el coseno.", fig: { from: 0 } },
    ],
    answer: "Catetos 5 cm y 8,66 cm; el otro ángulo, 60°",
    answerTex: String.raw`5\ \text{cm} \qquad 5\sqrt{3} \approx 8{,}66\ \text{cm} \qquad 60^{\circ}`,
  },
  {
    title: "La abertura del compás",
    level: "medio",
    lesson: 9,
    statement: "Los brazos de un compás miden 10 cm y forman un ángulo de 60°. ¿Qué radio tiene la circunferencia que trazamos?",
    steps: [
      { say: "Trazamos la altura desde la bisagra: parte el triángulo isósceles en dos rectángulos con ángulo de 30°." },
      { tex: String.raw`\frac{r}{2} = 10 \cdot \sin 30^\circ = 5`, say: "Medio radio es el cateto opuesto a 30° con hipotenusa 10." },
      { tex: String.raw`r = 10 \text{ cm}`, say: "El radio es el doble." },
    ],
    answer: "El radio es de 10 cm",
  },
  {
    title: "La escalera apoyada",
    level: "medio",
    lesson: 7,
    statement: "Una escalera de 4 m está apoyada en una pared y su pie está a 1 m de ella. ¿Qué ángulo forma con el suelo?",
    steps: [
      { tex: String.raw`\cos\alpha = \frac{1}{4} = 0{,}25`, say: "La distancia a la pared es el cateto contiguo al ángulo del suelo; la escalera, la hipotenusa." },
      { tex: String.raw`\alpha = \arccos 0{,}25 \approx 75{,}5^\circ`, say: "Buscamos el ángulo con la tecla inversa del coseno." },
    ],
    answer: "Unos 75,5°",
  },
  {
    title: "La altura del edificio",
    level: "reto",
    lesson: 8,
    statement: String.raw`Desde 20 m del pie de un edificio, se ve su azotea con un ángulo de 40°. ¿Cuánto mide? $(\operatorname{tg} 40^\circ \approx 0{,}839)$`,
    datos: true,
    steps: [
      { say: "Elegimos la tangente: la distancia es el cateto contiguo y la altura, el opuesto." },
      { tex: String.raw`\operatorname{tg} 40^{\circ} = \frac{h}{20}`, say: "Planteamos la razón." },
      { tex: String.raw`h = 20 \cdot 0{,}839 \approx 16{,}78`, say: "Despejamos la altura.", fig: { from: 0 } },
    ],
    answer: "Unos 16,78 m",
    answerTex: String.raw`h \approx 16{,}78\ \text{m}`,
  },
  {
    title: "La inclinación de la rampa",
    level: "reto",
    lesson: 7,
    statement: <p>Una rampa de 6 m de largo salva un desnivel de 0,9 m. ¿Qué ángulo forma con el suelo?</p>,
    steps: [
      { tex: String.raw`\operatorname{sen}\alpha = \frac{0{,}9}{6} = 0{,}15`, say: "Calculamos el seno: el desnivel es el cateto opuesto y la rampa, la hipotenusa." },
      { tex: String.raw`\alpha = \operatorname{arc\,sen}\ 0{,}15 \approx 8{,}63^{\circ}`, say: "Calculamos el ángulo con la función inversa del seno en la calculadora.", fig: { from: 0 } },
    ],
    answer: "Unos 8,63°",
    answerTex: String.raw`\alpha \approx 8{,}63^{\circ}`,
  },
  {
    title: "Los ángulos del isósceles",
    level: "reto",
    lesson: 9,
    statement: "Un triángulo isósceles tiene el lado desigual de 16 m y la altura sobre él de 6 m. Calcula sus ángulos.",
    steps: [
      { tex: String.raw`\tan\alpha = \frac{6}{8} = 0{,}75`, say: "La altura parte la base en dos trozos de 8 m: usamos la tangente del ángulo de la base." },
      { tex: String.raw`\alpha \approx 36{,}87^\circ`, say: "Sacamos el ángulo con la calculadora." },
      { tex: String.raw`180^\circ - 2 \cdot 36{,}87^\circ = 106{,}26^\circ`, say: "Los tres ángulos suman 180°." },
    ],
    answer: "Dos ángulos de unos 36,87° y uno de 106,26°",
  },
];

/** Triángulo 3-4-5 con el ángulo α y los lados coloreados. */
function Triangulo({ beat }: { beat: number }) {
  const u = 50,
    x0 = 120,
    by = 240;
  const A = [x0, by],
    B = [x0 + 4 * u, by],
    T = [x0 + 4 * u, by - 3 * u];
  const show = (n: number) => (beat >= n ? 1 : 0.25);
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Triángulo de catetos 3 y 4">
      <path d={`M${A.join(",")} L${B.join(",")} L${T.join(",")} Z`} fill={`${C.curve}14`} stroke={C.ink} strokeWidth={1.4} />
      <line x1={B[0]} y1={B[1]} x2={T[0]} y2={T[1]} stroke={C.secant} strokeWidth={4} opacity={show(1)} />
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.tangent} strokeWidth={4} opacity={show(2)} />
      <line x1={A[0]} y1={A[1]} x2={T[0]} y2={T[1]} stroke={C.derivative} strokeWidth={4} opacity={Math.max(show(1), show(2))} />
      <path d={`M${B[0]! - 12},${by} v-12 h12`} fill="none" stroke={C.ink} />
      <path d={`M${x0 + 40},${by} A40,40 0 0 0 ${x0 + 40 * 0.8},${by - 40 * 0.6}`} fill="none" stroke={C.point} strokeWidth={2} />
      <HandSvgGlyph glyph="alpha" x={x0 + 50} y={by - 10} size={16} color={C.point} anchor="start" />
      <text x={B[0]! + 10} y={by - 1.5 * u + 6} fontSize={16} fill={C.secant}>
        3
      </text>
      <text x={x0 + 2 * u} y={by + 22} textAnchor="middle" fontSize={16} fill={C.tangent}>
        4
      </text>
      <text x={x0 + 2 * u - 16} y={by - 1.5 * u - 12} textAnchor="end" fontSize={16} fill={C.derivative}>
        5
      </text>
    </svg>
  );
}

/** Triángulo de hipotenusa 1 en la circunferencia goniométrica. */
function Unidad({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const r = 160,
    ox = 120,
    oy = 240;
  const P = [ox + 0.8 * r, oy - 0.6 * r];
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Triángulo de hipotenusa 1">
      <path d={`M${ox + r},${oy} A${r},${r} 0 0 0 ${ox},${oy - r}`} fill="none" stroke={C.muted} strokeDasharray="5 5" />
      <line x1={ox - 10} x2={ox + r + 30} y1={oy} y2={oy} stroke={C.ink} />
      <line x1={ox} x2={ox} y1={oy + 10} y2={oy - r - 20} stroke={C.ink} />
      <line x1={ox} y1={oy} x2={P[0]} y2={P[1]} stroke={C.ink} strokeWidth={2.4} />
      <line x1={P[0]} y1={P[1]} x2={P[0]} y2={oy} stroke={C.secant} strokeWidth={4} />
      <line x1={ox} y1={oy} x2={ox + 0.8 * r * k} y2={oy} stroke={C.tangent} strokeWidth={5} />
      <text x={P[0]! + 10} y={oy - 0.3 * r} fontSize={15} fill={C.secant}>
        sen = 0,6
      </text>
      <text x={ox + 0.4 * r} y={oy + 22} textAnchor="middle" fontSize={15} fill={C.tangent} opacity={k}>
        cos = 0,8
      </text>
      <text x={ox + 0.38 * r} y={oy - 0.36 * r} textAnchor="end" fontSize={15} fill={C.ink}>
        1
      </text>
    </svg>
  );
}

/** Triángulo equilátero de lado 2 partido por la altura. */
function Equilatero({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 100,
    cx = 240,
    by = 250;
  const h = Math.sqrt(3) * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo equilátero partido por la altura">
      <path d={`M${cx - u},${by} L${cx + u},${by} L${cx},${by - h} Z`} fill={`${C.curve}14`} stroke={C.ink} strokeWidth={2} />
      <path d={`M${cx},${by} L${cx + u},${by} L${cx},${by - h} Z`} fill={`${C.secant}33`} opacity={k} />
      <line x1={cx} x2={cx} y1={by} y2={by - h} stroke={C.derivative} strokeWidth={2.4} strokeDasharray="6 4" />
      <text x={cx + 8} y={by - h + 44} fontSize={15} fill={C.point}>
        30°
      </text>
      <text x={cx + u - 42} y={by - 10} fontSize={15} fill={C.point}>
        60°
      </text>
      <text x={cx + u / 2} y={by + 20} textAnchor="middle" fontSize={15} fill={C.ink}>
        1
      </text>
      <text x={cx + u / 2 + 18} y={by - h / 2} fontSize={15} fill={C.ink}>
        2
      </text>
      <Show at={2} beat={beat}>
        <text x={cx - 10} y={by - h / 2} textAnchor="end" fontSize={16} fill={C.derivative}>
          raíz de 3
        </text>
      </Show>
    </svg>
  );
}

/** Triángulo de hipotenusa 10 y ángulo de 30°. */
function Resolver({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 30,
    x0 = 90,
    by = 230;
  const b = 5 * Math.sqrt(3) * u,
    a = 5 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Triángulo de hipotenusa 10 y ángulo de 30 grados">
      <path d={`M${x0},${by} L${x0 + b},${by} L${x0 + b},${by - a} Z`} fill={`${C.curve}14`} stroke={C.ink} strokeWidth={2} />
      <text x={x0 + b / 2 - 10} y={by - a / 2 - 12} textAnchor="end" fontSize={16} fill={C.ink}>
        10
      </text>
      <text x={x0 + 52} y={by - 8} fontSize={15} fill={C.point}>
        30°
      </text>
      <g opacity={beat >= 2 ? 1 : 0}>
        <line x1={x0 + b} y1={by} x2={x0 + b} y2={by - a} stroke={C.secant} strokeWidth={4} />
        <text x={x0 + b + 10} y={by - a / 2 + 6} fontSize={16} fill={C.secant}>
          5
        </text>
      </g>
      <g opacity={k}>
        <line x1={x0} y1={by} x2={x0 + b} y2={by} stroke={C.tangent} strokeWidth={4} />
        <text x={x0 + b / 2} y={by + 22} textAnchor="middle" fontSize={16} fill={C.tangent}>
          8,66
        </text>
        <text x={x0 + b - 34} y={by - a + 36} fontSize={15} fill={C.point}>
          60°
        </text>
      </g>
    </svg>
  );
}

function Edificio({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const u = 12,
    x0 = 60,
    by = 250;
  const h = 16.78 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Altura de un edificio con un ángulo de 40 grados">
      <line x1={20} x2={460} y1={by} y2={by} stroke={C.ink} strokeWidth={2} />
      <rect x={x0 + 20 * u} y={by - h * k} width={70} height={h * k} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
      <line x1={x0} y1={by} x2={x0 + 20 * u} y2={by - h} stroke={C.derivative} strokeWidth={2} strokeDasharray="7 5" />
      <circle cx={x0} cy={by - 4} r={5} fill={C.ink} />
      <text x={x0 + 52} y={by - 12} fontSize={15} fill={C.point}>
        40°
      </text>
      <text x={x0 + 10 * u} y={by + 22} textAnchor="middle" fontSize={15} fill={C.ink}>
        20 m
      </text>
      <Show at={3} beat={beat}>
        <text x={x0 + 20 * u + 80} y={by - h / 2} fontSize={17} fill={C.curve}>
          16,78 m
        </text>
      </Show>
    </svg>
  );
}

function Rampa({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const L = 360,
    x0 = 60,
    by = 200;
  const ang = Math.asin(0.15);
  const dx = L * Math.cos(ang),
    dy = L * Math.sin(ang);
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Rampa de 6 metros que sube 0,9">
      <line x1={20} x2={460} y1={by} y2={by} stroke={C.ink} strokeWidth={2} />
      <line x1={x0} y1={by} x2={x0 + dx} y2={by - dy} stroke={C.secant} strokeWidth={6} strokeLinecap="round" />
      <line x1={x0 + dx} y1={by} x2={x0 + dx} y2={by - dy} stroke={C.curve} strokeWidth={2} strokeDasharray="5 4" />
      <text x={x0 + dx / 2} y={by - dy / 2 - 14} textAnchor="middle" fontSize={15} fill={C.secant}>
        6 m
      </text>
      <text x={x0 + dx + 8} y={by - dy / 2 + 5} fontSize={15} fill={C.curve}>
        0,9 m
      </text>
      <g opacity={k}>
        <path d={`M${x0 + 90},${by} A90,90 0 0 0 ${x0 + 90 * Math.cos(ang)},${by - 90 * Math.sin(ang)}`} fill="none" stroke={C.point} strokeWidth={2} />
        <text x={x0 + 100} y={by - 4} fontSize={15} fill={C.point}>
          8,63°
        </text>
      </g>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Triangulo,
  Unidad,
  null,
  null,
  Equilatero,
  Resolver,
  null,
  null,
  Edificio,
  Rampa,
  null,
];

export default function TrigonometriaEjercicios() {
  return <ExerciseNotebook id="e4b-trigonometria" title="Trigonometría" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as TRIGONOMETRIA4B_EJERCICIOS };
