"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º Bachillerato · 04 Trigonometría: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Grados y radianes",
    level: "basico",
    lesson: 1,
    statement: String.raw`Pasa 150° a radianes y $\frac{3\pi}{4}$ rad a grados.`,
    steps: [
      { tex: String.raw`180^{\circ} = \pi\ \text{rad}`, say: "Recordamos la equivalencia: media vuelta son pi radianes." },
      { tex: String.raw`150^{\circ} \cdot \frac{\pi}{180^{\circ}} = \frac{5\pi}{6}\ \text{rad}`, say: "Multiplicamos por pi y dividimos entre 180.", fig: { from: 0 } },
      { tex: String.raw`\frac{3\pi}{4} \cdot \frac{180^{\circ}}{\pi} = 135^{\circ}`, say: "Hacemos lo contrario para pasar a grados." },
    ],
    answer: "150° = 5π/6 rad y 3π/4 rad = 135°",
    answerTex: String.raw`150^{\circ} = \frac{5\pi}{6}\ \text{rad} \qquad \frac{3\pi}{4}\ \text{rad} = 135^{\circ}`,
  },
  {
    title: "Reducir al primer cuadrante",
    level: "basico",
    lesson: 4,
    statement: String.raw`Calcula $\operatorname{sen} 150^\circ$ y $\cos 210^\circ$ sin calculadora.`,
    steps: [
      { tex: String.raw`\operatorname{sen} 150^{\circ} = \operatorname{sen}(180^{\circ} - 30^{\circ}) = \operatorname{sen} 30^{\circ} = \frac{1}{2}`, say: "Reducimos 150°, suplementario de 30°: tiene el mismo seno." },
      { tex: String.raw`\cos 210^{\circ} = \cos(180^{\circ} + 30^{\circ}) = -\cos 30^{\circ}`, say: "Reducimos 210°, del tercer cuadrante: el coseno es negativo.", fig: { from: 0 } },
      { tex: String.raw`-\cos 30^{\circ} = -\frac{\sqrt{3}}{2}`, say: "Usamos el valor conocido de 30°." },
    ],
    answer: "sen 150° = 1/2 y cos 210° = −√3/2",
    answerTex: String.raw`\operatorname{sen} 150^{\circ} = \frac{1}{2} \qquad \cos 210^{\circ} = -\frac{\sqrt{3}}{2}`,
  },
  {
    title: "Un seno del tercer cuadrante",
    level: "basico",
    lesson: 3,
    statement: String.raw`Sabiendo que $\sin\alpha = -\frac{3}{5}$ y que $\alpha$ está en el tercer cuadrante, halla $\cos\alpha$ y $\tan\alpha$.`,
    steps: [
      { tex: String.raw`\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}`, say: "Usamos la relación fundamental." },
      { tex: String.raw`\cos\alpha = -\frac{4}{5}`, say: "En el tercer cuadrante el coseno es negativo." },
      { tex: String.raw`\tan\alpha = \frac{-3/5}{-4/5} = \frac{3}{4}`, say: "Seno entre coseno: dos negativos dan positivo." },
    ],
    answer: "cos α = −4/5 y tg α = 3/4",
    answerTex: String.raw`\cos\alpha = -\frac{4}{5} \qquad \tan\alpha = \frac{3}{4}`,
  },
  {
    title: "La pendiente de la carretera",
    level: "basico",
    lesson: 13,
    statement: "Una señal indica que una carretera tiene una pendiente del 8 % (sube 8 m por cada 100 m en horizontal). ¿Qué ángulo forma con la horizontal?",
    steps: [
      { tex: String.raw`\tan\alpha = \frac{8}{100} = 0{,}08`, say: "Subida entre avance horizontal: es la tangente." },
      { tex: String.raw`\alpha = \arctan 0{,}08 \approx 4{,}57^\circ`, say: "Sacamos el ángulo con la calculadora." },
    ],
    answer: "Unos 4,57°",
  },
  {
    title: "Seno de una suma",
    level: "medio",
    lesson: 5,
    statement: String.raw`Calcula $\operatorname{sen} 75^\circ$ de forma exacta.`,
    steps: [
      { tex: String.raw`75^{\circ} = 45^{\circ} + 30^{\circ}`, say: "Escribimos 75° como suma de ángulos conocidos." },
      { tex: String.raw`\operatorname{sen}(a + b) = \operatorname{sen} a \cos b + \cos a \operatorname{sen} b`, say: "Escribimos la fórmula del seno de la suma." },
      { tex: String.raw`\frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2} = \frac{\sqrt{6} + \sqrt{2}}{4}`, say: "Sustituimos y juntamos en una fracción." },
    ],
    answer: "sen 75° = (√6 + √2)/4",
    answerTex: String.raw`\operatorname{sen} 75^{\circ} = \frac{\sqrt{6} + \sqrt{2}}{4}`,
  },
  {
    title: "Ecuación trigonométrica",
    level: "medio",
    lesson: 8,
    statement: String.raw`Resuelve $2 \operatorname{sen} x = 1$ con $x \in [0, 2\pi)$.`,
    steps: [
      { tex: String.raw`\operatorname{sen} x = \frac{1}{2}`, say: "Despejamos el seno." },
      { tex: String.raw`x = \frac{\pi}{6}`, say: "Buscamos un ángulo del primer cuadrante con seno 1/2." },
      { tex: String.raw`x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}`, say: "Añadimos su suplementario, que tiene el mismo seno.", fig: { from: 0 } },
    ],
    answer: "x = π/6 y x = 5π/6",
    answerTex: String.raw`x_1 = \frac{\pi}{6} \qquad x_2 = \frac{5\pi}{6}`,
  },
  {
    title: "Ecuación con el ángulo doble",
    level: "medio",
    lesson: 9,
    statement: String.raw`Resuelve $\sin 2x = \cos x$ para $0^\circ \le x < 360^\circ$.`,
    steps: [
      { tex: String.raw`2\sin x \cos x - \cos x = 0`, say: "Desarrollamos el seno del ángulo doble y pasamos todo a un lado." },
      { tex: String.raw`\cos x \,(2\sin x - 1) = 0`, say: "Sacamos factor común: no dividimos entre cos x para no perder soluciones." },
      { tex: String.raw`\cos x = 0 \Rightarrow x = 90^\circ,\ 270^\circ`, say: "Primer factor." },
      { tex: String.raw`\sin x = \frac{1}{2} \Rightarrow x = 30^\circ,\ 150^\circ`, say: "Segundo factor." },
    ],
    answer: "30°, 90°, 150° y 270°",
    answerTex: String.raw`x = 30^\circ,\ 90^\circ,\ 150^\circ,\ 270^\circ`,
  },
  {
    title: "Teorema del coseno",
    level: "reto",
    lesson: 10,
    statement: "En un triángulo, $b = 5$, $c = 8$ y el ángulo $A$ que forman mide 60°. Calcula el lado $a$.",
    datos: true,
    steps: [
      { tex: String.raw`a^2 = b^2 + c^2 - 2bc\cos A`, say: "Elegimos el teorema del coseno: conocemos dos lados y el ángulo que forman." },
      { tex: String.raw`a^2 = 25 + 64 - 80 \cdot \frac{1}{2} = 49`, say: "Sustituimos: el coseno de 60° es 1/2." },
      { tex: String.raw`a = 7`, say: "Hacemos la raíz.", fig: { from: 0 } },
    ],
    answer: "a = 7",
    answerTex: String.raw`a = 7`,
  },
  {
    title: "Teorema del seno",
    level: "reto",
    lesson: 11,
    statement: String.raw`En un triángulo, $a = 10$, $A = 30^\circ$ y $B = 45^\circ$. Calcula el lado $b$.`,
    steps: [
      { tex: String.raw`\frac{a}{\operatorname{sen} A} = \frac{b}{\operatorname{sen} B}`, say: "Elegimos el teorema del seno: conocemos un lado con su ángulo opuesto." },
      { tex: String.raw`b = \frac{10 \cdot \operatorname{sen} 45^{\circ}}{\operatorname{sen} 30^{\circ}} = \frac{10 \cdot \frac{\sqrt{2}}{2}}{\frac{1}{2}}`, say: "Despejamos b." },
      { tex: String.raw`b = 10\sqrt{2} \approx 14{,}14`, say: "Simplificamos.", fig: { from: 0 } },
    ],
    answer: "b = 10√2, unos 14,14",
    answerTex: String.raw`b = 10\sqrt{2} \approx 14{,}14`,
  },
  {
    title: "Dos barcos que se separan",
    level: "reto",
    lesson: 10,
    statement: "Dos barcos salen del mismo puerto con rumbos que forman 120°. Uno va a 20 km/h y el otro a 30 km/h. ¿A qué distancia están al cabo de 2 horas?",
    steps: [
      { tex: String.raw`40 \text{ km} \qquad 60 \text{ km}`, say: "Calculamos lo que ha recorrido cada uno." },
      { tex: String.raw`d^2 = 40^2 + 60^2 - 2 \cdot 40 \cdot 60 \cdot \cos 120^\circ`, say: "Conocemos dos lados y el ángulo entre ellos: teorema del coseno." },
      { tex: String.raw`d^2 = 1\,600 + 3\,600 + 2\,400 = 7\,600`, say: "Como cos 120° = −1/2, el último término se suma." },
      { tex: String.raw`d = \sqrt{7\,600} \approx 87{,}2 \text{ km}`, say: "Hacemos la raíz." },
    ],
    answer: "Unos 87,2 km",
  },
  {
    title: "Dos ángulos y un lado",
    level: "reto",
    lesson: 11,
    statement: String.raw`Resuelve el triángulo con $A = 50^\circ$, $B = 75^\circ$ y $a = 10$ cm.`,
    steps: [
      { tex: String.raw`C = 180^\circ - 50^\circ - 75^\circ = 55^\circ`, say: "Los ángulos suman 180°." },
      { tex: String.raw`b = \frac{10 \cdot \sin 75^\circ}{\sin 50^\circ} \approx 12{,}61 \text{ cm}`, say: "Teorema del seno con la pareja a y A." },
      { tex: String.raw`c = \frac{10 \cdot \sin 55^\circ}{\sin 50^\circ} \approx 10{,}69 \text{ cm}`, say: "Lo mismo para c." },
    ],
    answer: "C = 55°; b ≈ 12,61 cm; c ≈ 10,69 cm",
    answerTex: String.raw`C = 55^\circ \quad b \approx 12{,}61 \text{ cm} \quad c \approx 10{,}69 \text{ cm}`,
  },
];

/** Circunferencia goniométrica con un ángulo y sus proyecciones. */
function Circulo({
  beat,
  deg,
  draw,
  label,
  mirror,
  hline,
}: {
  beat: number;
  deg: number[];
  draw: number;
  label: string[];
  mirror?: number;
  /** Altura (seno) de una recta horizontal de referencia. */
  hline?: number;
}) {
  const k = useTween(beat >= draw ? 1 : 0, beat, 1600);
  const r = 110,
    cx = 240,
    cy = 140;
  const P = (d: number, rr = r) => [cx + rr * Math.cos((d * Math.PI) / 180), cy - rr * Math.sin((d * Math.PI) / 180)] as const;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Circunferencia goniométrica">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.muted} strokeWidth={1.4} />
      <line x1={cx - r - 20} x2={cx + r + 20} y1={cy} y2={cy} stroke={C.ink} />
      <line x1={cx} x2={cx} y1={cy + r + 14} y2={cy - r - 14} stroke={C.ink} />
      {hline !== undefined && (
        <line x1={cx - r - 20} x2={cx + r + 20} y1={cy - r * hline} y2={cy - r * hline} stroke={C.tangent} strokeWidth={2} strokeDasharray="6 4" opacity={k} />
      )}
      {mirror !== undefined && (
        <g>
          <line x1={cx} y1={cy} x2={P(mirror)[0]} y2={P(mirror)[1]} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
          <circle cx={P(mirror)[0]} cy={P(mirror)[1]} r={5} fill={C.muted} />
        </g>
      )}
      {deg.map((d, i) => {
        const dd = d * k;
        const [x, y] = P(dd);
        const color = [C.curve, C.derivative][i % 2]!;
        return (
          <g key={d}>
            <path
              d={`M${cx + 30},${cy} A30,30 0 ${dd > 180 ? 1 : 0} 0 ${P(dd, 30)[0]},${P(dd, 30)[1]}`}
              fill="none"
              stroke={color}
              strokeWidth={1.8}
            />
            <line x1={cx} y1={cy} x2={x} y2={y} stroke={color} strokeWidth={2.6} />
            <line x1={x} y1={y} x2={x} y2={cy} stroke={color} strokeDasharray="4 3" />
            <circle cx={x} cy={y} r={6} fill={color} />
            <text x={P(d, r + 26)[0]} y={P(d, r + 26)[1] + 5} textAnchor="middle" fontSize={15} fill={color} opacity={k}>
              {label[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Radianes({ beat }: { beat: number }) {
  return <Circulo beat={beat} deg={[150]} draw={2} label={["5π/6"]} />;
}

function Reduccion({ beat }: { beat: number }) {
  return <Circulo beat={beat} deg={[210]} draw={2} label={["210°"]} mirror={30} />;
}

function Ecuacion({ beat }: { beat: number }) {
  return <Circulo beat={beat} deg={[30, 150]} draw={3} label={["π/6", "5π/6"]} hline={0.5} />;
}

function Coseno({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const u = 30,
    A = [80, 230];
  const B = [A[0]! + 8 * u, A[1]!];
  const Cc = [A[0]! + 5 * u * Math.cos(Math.PI / 3), A[1]! - 5 * u * Math.sin(Math.PI / 3)];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Triángulo con lados 5 y 8 y ángulo de 60 grados">
      <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C.ink} strokeWidth={2} />
      <line x1={A[0]} y1={A[1]} x2={Cc[0]} y2={Cc[1]} stroke={C.ink} strokeWidth={2} />
      <line x1={B[0]} y1={B[1]} x2={B[0]! + (Cc[0]! - B[0]!) * k} y2={B[1]! + (Cc[1]! - B[1]!) * k} stroke={C.derivative} strokeWidth={3} />
      <path d={`M${A[0]! + 36},${A[1]} A36,36 0 0 0 ${A[0]! + 36 * Math.cos(Math.PI / 3)},${A[1]! - 36 * Math.sin(Math.PI / 3)}`} fill="none" stroke={C.point} strokeWidth={2} />
      <text x={A[0]! + 44} y={A[1]! - 10} fontSize={14} fill={C.point}>
        60°
      </text>
      <text x={A[0]! + 4 * u} y={A[1]! + 22} textAnchor="middle" fontSize={15} fill={C.ink}>
        c = 8
      </text>
      <text x={(A[0]! + Cc[0]!) / 2 - 12} y={(A[1]! + Cc[1]!) / 2} textAnchor="end" fontSize={15} fill={C.ink}>
        b = 5
      </text>
      <Show at={3} beat={beat}>
        <text x={(B[0]! + Cc[0]!) / 2 + 14} y={(B[1]! + Cc[1]!) / 2} fontSize={16} fill={C.derivative}>
          a = 7
        </text>
      </Show>
    </svg>
  );
}

function SenoTri({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  // Ángulos A = 30°, B = 45°, C = 105°; a = 10, b = 10√2, c = 10·sen105°/sen30°.
  const s = 17;
  const c = (10 * Math.sin((105 * Math.PI) / 180)) / 0.5;
  const b = 10 * Math.SQRT2;
  const A = [60, 230];
  const B = [A[0]! + c * s, A[1]!];
  const Cc = [A[0]! + b * s * Math.cos(Math.PI / 6), A[1]! - b * s * Math.sin(Math.PI / 6)];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Triángulo con ángulos de 30 y 45 grados">
      <path d={`M${A.join(",")} L${B.join(",")} L${Cc.join(",")} Z`} fill={`${C.curve}14`} stroke={C.ink} strokeWidth={2} />
      <line x1={A[0]} y1={A[1]} x2={A[0]! + (Cc[0]! - A[0]!) * k} y2={A[1]! + (Cc[1]! - A[1]!) * k} stroke={C.derivative} strokeWidth={3} />
      <text x={A[0]! + 50} y={A[1]! - 8} fontSize={14} fill={C.point}>
        30°
      </text>
      <text x={B[0]! - 52} y={B[1]! - 8} fontSize={14} fill={C.point}>
        45°
      </text>
      <text x={(B[0]! + Cc[0]!) / 2 + 12} y={(B[1]! + Cc[1]!) / 2} fontSize={15} fill={C.ink}>
        a = 10
      </text>
      <Show at={3} beat={beat}>
        <text x={(A[0]! + Cc[0]!) / 2 - 10} y={(A[1]! + Cc[1]!) / 2 - 10} textAnchor="end" fontSize={15} fill={C.derivative}>
          b
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Radianes,
  Reduccion,
  null,
  null,
  null,
  Ecuacion,
  null,
  Coseno,
  SenoTri,
  null,
  null,
];

export default function TrigonometriaEjercicios() {
  return (
    <ExerciseNotebook id="e1b-trigonometria" title="Trigonometría" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as TRIGONOMETRIA1B_EJERCICIOS };
