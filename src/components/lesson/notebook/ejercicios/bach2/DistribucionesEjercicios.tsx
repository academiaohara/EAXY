"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Ejes, type Axes } from "../ejes";

/** 2.º Bachillerato · 12 Distribuciones de probabilidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Variable aleatoria discreta",
    level: "basico",
    lesson: 2,
    statement: "$X$ es el número de caras al lanzar dos monedas. Halla su distribución, su media y su varianza.",
    steps: [
      { tex: String.raw`P(0) = \frac{1}{4} \quad P(1) = \frac{1}{2} \quad P(2) = \frac{1}{4}`, say: "Contamos los casos CC, CX, XC y XX: una cara sale en dos de los cuatro.", fig: { from: 0 } },
      { tex: String.raw`\mu = 0 \cdot \tfrac{1}{4} + 1 \cdot \tfrac{1}{2} + 2 \cdot \tfrac{1}{4} = 1`, say: "Calculamos la media: cada valor por su probabilidad." },
      { tex: String.raw`\sigma^2 = 0 \cdot \tfrac{1}{4} + 1 \cdot \tfrac{1}{2} + 4 \cdot \tfrac{1}{4} - 1^2 = 0{,}5`, say: "Calculamos la varianza: media de los cuadrados menos el cuadrado de la media." },
    ],
    answer: "μ = 1 y σ² = 0,5",
    answerTex: String.raw`\mu = 1 \qquad \sigma^2 = 0{,}5`,
  },
  {
    title: "Distribución binomial",
    level: "basico",
    lesson: 3,
    statement: String.raw`$X$ sigue una $B(5;\ 0{,}3)$. Calcula $P(X = 2)$.`,
    steps: [
      { tex: String.raw`P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}`, say: "Escribimos la fórmula de la binomial: elegir dónde caen los éxitos, por sus probabilidades." },
      { tex: String.raw`\binom{5}{2} \cdot 0{,}3^2 \cdot 0{,}7^3 = 10 \cdot 0{,}09 \cdot 0{,}343`, say: "Sustituimos." },
      { tex: String.raw`= 0{,}3087`, say: "Operamos.", note: "Es la barra de X = 2 en el diagrama. La más alta es la de X = 1, con 0,3601: con p = 0,3, lo más probable es un solo éxito.", fig: { from: 0 } },
    ],
    answer: "P(X = 2) = 0,3087",
    answerTex: String.raw`P(X = 2) = 0{,}3087`,
  },
  {
    title: "El juego de las cuatro monedas",
    level: "basico",
    lesson: 2,
    statement: "Lanzamos 4 monedas: por cada cara ganamos 5 € y por cada cruz pagamos 3 €. ¿Cuánto esperamos ganar por partida?",
    steps: [
      { tex: String.raw`G = 5X - 3\,(4 - X) = 8X - 12`, say: "Con X caras, hay 4 − X cruces." },
      { tex: String.raw`E(X) = 4 \cdot \frac{1}{2} = 2`, say: "X es binomial de n = 4 y p = 1/2." },
      { tex: String.raw`E(G) = 8 \cdot 2 - 12 = 4 \text{ €}`, say: "La esperanza de una expresión lineal se calcula sustituyendo." },
    ],
    answer: "4 € por partida",
  },
  {
    title: "Media y desviación de una binomial",
    level: "medio",
    lesson: 4,
    statement: String.raw`$X$ sigue una $B(100;\ 0{,}2)$. Calcula su media y su desviación típica.`,
    steps: [
      { tex: String.raw`\mu = n p = 100 \cdot 0{,}2 = 20`, say: "Calculamos la media: número de pruebas por probabilidad de éxito." },
      { tex: String.raw`\sigma = \sqrt{n p q} = \sqrt{100 \cdot 0{,}2 \cdot 0{,}8} = \sqrt{16} = 4`, say: "Calculamos la desviación, con q = 0,8, la probabilidad de fracaso." },
    ],
    answer: "μ = 20 y σ = 4",
    answerTex: String.raw`\mu = 20 \qquad \sigma = 4`,
  },
  {
    title: "Tipificar una normal",
    level: "medio",
    lesson: 8,
    statement: "La estatura sigue una $N(170, 10)$ en centímetros. ¿Qué proporción mide menos de 185 cm?",
    steps: [
      { tex: String.raw`Z = \frac{X - \mu}{\sigma} = \frac{185 - 170}{10} = 1{,}5`, say: "Tipificamos para usar la tabla de la N(0, 1)." },
      { tex: String.raw`P(X < 185) = P(Z < 1{,}5) = 0{,}9332`, say: "Leemos en la tabla el área a la izquierda de 1,5.", fig: { from: 0 } },
    ],
    answer: "El 93,32 %",
    answerTex: String.raw`P(X < 185) = 0{,}9332`,
  },
  {
    title: "Una función de densidad",
    level: "medio",
    lesson: 6,
    statement: String.raw`Halla $k$ para que $f(x) = kx$ en $[0,\ 2]$ (y 0 fuera) sea una función de densidad, y calcula $P(X < 1)$.`,
    steps: [
      { tex: String.raw`\int_0^2 kx\,dx = k \left[\frac{x^2}{2}\right]_0^2 = 2k = 1`, say: "El área total bajo una densidad es 1." },
      { tex: String.raw`k = \frac{1}{2}`, say: "Despejamos." },
      { tex: String.raw`P(X < 1) = \int_0^1 \frac{x}{2}\,dx = \frac{1}{4}`, say: "La probabilidad es el área hasta 1." },
    ],
    answer: "k = 1/2 y P(X < 1) = 1/4",
    answerTex: String.raw`k = \frac{1}{2} \qquad P(X < 1) = \frac{1}{4}`,
  },
  {
    title: "Las notas de un examen",
    level: "medio",
    lesson: 9,
    statement: "Las notas de un examen siguen una normal de media 6 y desviación típica 1,5. ¿Qué porcentaje de alumnos saca más de un 7,5?",
    steps: [
      { tex: String.raw`Z = \frac{7{,}5 - 6}{1{,}5} = 1`, say: "Tipificamos la nota." },
      { tex: String.raw`P(Z > 1) = 1 - 0{,}8413 = 0{,}1587`, say: "Miramos la tabla y restamos de 1." },
    ],
    answer: "Un 15,87 %",
  },
  {
    title: "Probabilidad entre dos valores",
    level: "reto",
    lesson: 8,
    statement: "Con la misma $N(170, 10)$, ¿qué proporción mide entre 160 y 180 cm?",
    steps: [
      { tex: String.raw`P(160 < X < 180) = P(-1 < Z < 1)`, say: "Tipificamos los dos extremos: una desviación a cada lado." },
      { tex: String.raw`P(Z < 1) - P(Z < -1) = 0{,}8413 - 0{,}1587`, say: "Usamos la simetría: P(Z < −1) = 1 − P(Z < 1)." },
      { tex: String.raw`= 0{,}6826`, say: "Restamos.", note: "Algo más de dos tercios de los datos están a menos de una desviación de la media.", fig: { from: 0 } },
    ],
    answer: "El 68,26 %",
    answerTex: String.raw`P(160 < X < 180) = 0{,}6826`,
  },
  {
    title: "Intervalo de confianza",
    level: "reto",
    statement: String.raw`Una muestra de 100 personas da una media de 50, con $\sigma = 10$. Halla el intervalo de confianza al 95 % para la media.`,
    steps: [
      { tex: String.raw`z_{\alpha/2} = 1{,}96`, say: "Buscamos el valor crítico de la normal para el 95 %." },
      { tex: String.raw`E = 1{,}96 \cdot \frac{10}{\sqrt{100}} = 1{,}96`, say: "Calculamos el error máximo: z por la desviación de la media muestral." },
      { tex: String.raw`(50 - 1{,}96;\ 50 + 1{,}96) = (48{,}04;\ 51{,}96)`, say: "Centramos el intervalo en la media de la muestra.", fig: { from: 0 } },
    ],
    answer: "(48,04; 51,96)",
    answerTex: String.raw`(48{,}04;\ 51{,}96)`,
  },
  {
    title: "De binomial a normal",
    level: "reto",
    lesson: 10,
    statement: "Lanzamos un dado 720 veces. ¿Qué probabilidad hay de sacar entre 110 y 130 seises, ambos incluidos?",
    steps: [
      { tex: String.raw`\mu = 720 \cdot \frac{1}{6} = 120 \qquad \sigma = \sqrt{720 \cdot \frac{1}{6} \cdot \frac{5}{6}} = 10`, say: "Calculamos media y desviación de la binomial." },
      { tex: String.raw`P(109{,}5 \le Y \le 130{,}5)`, say: "Aproximamos por una normal N(120, 10) con corrección de continuidad." },
      { tex: String.raw`P(-1{,}05 \le Z \le 1{,}05) = 2 \cdot 0{,}8531 - 1 = 0{,}7062`, say: "Tipificamos y usamos la simetría." },
    ],
    answer: "Unos 0,706",
  },
];

function Barras({ probs, label, beat, hi, at }: { probs: number[]; label: string; beat: number; hi?: number; at: number }) {
  const k = useTween(beat >= at ? 1 : 0, beat, 1400);
  const max = Math.max(...probs);
  const w = 360 / probs.length;
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label={label}>
      <line x1={50} x2={440} y1={210} y2={210} stroke={C.ink} />
      {probs.map((p, i) => {
        const h = (p / max) * 160 * k;
        return (
          <g key={i}>
            <rect x={60 + i * w + w * 0.2} y={210 - h} width={w * 0.6} height={h} fill={`${i === hi ? C.derivative : C.curve}55`} stroke={i === hi ? C.derivative : C.curve} strokeWidth={1.6} />
            <text x={60 + i * w + w / 2} y={230} textAnchor="middle" fontSize={14} fill={C.muted}>
              {i}
            </text>
            <text x={60 + i * w + w / 2} y={204 - h} textAnchor="middle" fontSize={12} fill={i === hi ? C.derivative : C.curve} opacity={k}>
              {p.toFixed(3).replace(".", ",")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function DosMonedas({ beat }: { beat: number }) {
  return <Barras probs={[0.25, 0.5, 0.25]} label="Distribución del número de caras" beat={beat} at={1} />;
}

function Binomial({ beat }: { beat: number }) {
  const b = (k: number) => {
    const c = [1, 5, 10, 10, 5, 1][k]!;
    return c * 0.3 ** k * 0.7 ** (5 - k);
  };
  return <Barras probs={[0, 1, 2, 3, 4, 5].map(b)} label="Binomial B(5; 0,3)" beat={beat} hi={beat >= 3 ? 2 : undefined} at={1} />;
}

const phi = (x: number, mu: number, s: number) => Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

function Campana({ a, from, to, k, color }: { a: Axes; from: number; to: number; k: number; color: string }) {
  const end = from + (to - from) * k;
  const n = 80;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const x = from + ((end - from) * i) / n;
    return `${a.X(x).toFixed(1)},${a.Y(phi(x, 170, 10)).toFixed(1)}`;
  });
  return <path d={`M${a.X(from)},${a.Y(0)} L${pts.join(" L")} L${a.X(end)},${a.Y(0)} Z`} fill={`${color}44`} />;
}

function Menor({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={130} x1={210} y0={0} y1={0.045} sx={10} sy={0.005} step={2} label="Área bajo la normal a la izquierda de 185">
      {(a) => (
        <>
          <Campana a={a} from={130} to={185} k={k} color={C.tangent} />
          <Curve a={a} f={(x) => phi(x, 170, 10)} from={130} to={210} />
          <line x1={a.X(185)} x2={a.X(185)} y1={a.Y(0)} y2={a.Y(0.03)} stroke={C.derivative} strokeDasharray="5 4" />
          <Show at={2} beat={beat}>
            <text x={a.X(160)} y={a.Y(0.015)} textAnchor="middle" fontSize={16} fill={C.tangent}>
              0,9332
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Entre({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={130} x1={210} y0={0} y1={0.045} sx={10} sy={0.005} step={2} label="Área entre 160 y 180">
      {(a) => (
        <>
          <Campana a={a} from={160} to={180} k={k} color={C.secant} />
          <Curve a={a} f={(x) => phi(x, 170, 10)} from={130} to={210} />
          <Show at={3} beat={beat}>
            <text x={a.X(170)} y={a.Y(0.015)} textAnchor="middle" fontSize={16} fill={C.secant}>
              0,6826
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Intervalo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <NumberLine label="Intervalo de confianza para la media" min={46} max={54} tick={1} every={1} height={180} y={120}>
      {(line) => (
        <>
          <circle cx={line.x(50)} cy={line.y} r={6} fill={C.derivative} />
          <g opacity={k}>
            <line x1={line.x(48.04)} x2={line.x(51.96)} y1={line.y - 22} y2={line.y - 22} stroke={C.curve} strokeWidth={5} />
            <line x1={line.x(48.04)} x2={line.x(48.04)} y1={line.y - 32} y2={line.y - 12} stroke={C.curve} strokeWidth={2.4} />
            <line x1={line.x(51.96)} x2={line.x(51.96)} y1={line.y - 32} y2={line.y - 12} stroke={C.curve} strokeWidth={2.4} />
            <text x={line.x(48.04)} y={line.y - 40} textAnchor="middle" fontSize={14} fill={C.curve}>
              48,04
            </text>
            <text x={line.x(51.96)} y={line.y - 40} textAnchor="middle" fontSize={14} fill={C.curve}>
              51,96
            </text>
          </g>
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  DosMonedas,
  Binomial,
  null,
  null,
  Menor,
  null,
  null,
  Entre,
  Intervalo,
  null,
];

export default function DistribucionesEjercicios() {
  return (
    <ExerciseNotebook
      id="e2b-distribuciones"
      title="Distribuciones de probabilidad"
      level="2.º de Bachillerato"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as DISTRIBUCIONES2B_EJERCICIOS };
