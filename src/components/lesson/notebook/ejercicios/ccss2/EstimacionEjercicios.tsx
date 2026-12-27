"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Ejes, type Axes } from "../ejes";

/** 2.º Bachillerato CCSS · 08 Estimación y contraste de hipótesis: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Muestreo estratificado",
    level: "basico",
    lesson: 2,
    statement: <p>Un instituto tiene 400 alumnos de 1.º y 600 de 2.º. Se quiere una muestra de 50 con afijación proporcional. ¿Cuántos de cada curso?</p>,
    steps: [
      { tex: String.raw`\frac{50}{1\,000} = 0{,}05`, say: "Calculamos la fracción de muestreo: el 5 % de cada estrato." },
      { tex: String.raw`400 \cdot 0{,}05 = 20 \qquad 600 \cdot 0{,}05 = 30`, say: "Aplicamos el 5 % a cada curso, en proporción a su tamaño.", fig: { from: 0 } },
    ],
    answer: "20 de 1.º y 30 de 2.º",
  },
  {
    title: "Distribución de la media muestral",
    level: "basico",
    lesson: 5,
    statement: "Una variable sigue una $N(100, 15)$. ¿Cómo se distribuye la media de muestras de tamaño 25?",
    steps: [
      { tex: String.raw`\bar X \sim N\!\left(\mu,\ \frac{\sigma}{\sqrt{n}}\right)`, say: "Escribimos la distribución de la media muestral: misma media y menos dispersión." },
      { tex: String.raw`N\!\left(100,\ \frac{15}{5}\right) = N(100,\ 3)`, say: "Sustituimos: la raíz de 25 es 5, y la campana se estrecha.", fig: { from: 0 } },
    ],
    answer: "N(100, 3)",
    answerTex: String.raw`\bar X \sim N(100,\ 3)`,
  },
  {
    title: "Una muestra por etapas",
    level: "basico",
    lesson: 2,
    statement: "Un instituto tiene 1 200 alumnos: 500 de ESO, 400 de Bachillerato y 300 de FP. Queremos una muestra de 60 con afijación proporcional. ¿Cuántos elegimos de cada etapa?",
    steps: [
      { tex: String.raw`\frac{60}{1\,200} = \frac{1}{20}`, say: "Calculamos la fracción de alumnos que entra en la muestra." },
      { tex: String.raw`500 \cdot \frac{1}{20} = 25 \quad 400 \cdot \frac{1}{20} = 20 \quad 300 \cdot \frac{1}{20} = 15`, say: "Aplicamos la misma fracción a cada estrato." },
    ],
    answer: "25 de ESO, 20 de Bachillerato y 15 de FP",
  },
  {
    title: "Probabilidad de una media",
    level: "medio",
    lesson: 5,
    statement: <p>Una variable sigue una N(100, 15). ¿Qué probabilidad hay de que la media de una muestra de 25 supere 106?</p>,
    steps: [
      { tex: String.raw`Z = \frac{106 - 100}{3} = 2`, say: "Tipificamos con la desviación de la media muestral, 3." },
      { tex: String.raw`P(Z > 2) = 1 - 0{,}9772 = 0{,}0228`, say: "Restamos de 1, porque la tabla da el área a la izquierda.", fig: { from: 0 } },
    ],
    answer: "P = 0,0228",
    answerTex: String.raw`P(\bar X > 106) = 0{,}0228`,
  },
  {
    title: "Intervalo para una proporción",
    level: "medio",
    lesson: 10,
    statement: <p>En una encuesta a 400 personas, 120 prefieren un producto. Calcula el intervalo de confianza al 95 % para la proporción.</p>,
    steps: [
      { tex: String.raw`\hat p = \frac{120}{400} = 0{,}3`, say: "Calculamos la proporción de la muestra." },
      { tex: String.raw`E = 1{,}96\sqrt{\frac{0{,}3 \cdot 0{,}7}{400}} \approx 1{,}96 \cdot 0{,}0229 \approx 0{,}045`, say: "Calculamos el error máximo." },
      { tex: String.raw`(0{,}3 - 0{,}045;\ 0{,}3 + 0{,}045) = (0{,}255;\ 0{,}345)`, say: "Escribimos el intervalo: entre el 25,5 % y el 34,5 %.", fig: { from: 0 } },
    ],
    answer: "(0,255; 0,345)",
    answerTex: String.raw`(0{,}255;\ 0{,}345)`,
  },
  {
    title: "Intervalo para la estatura media",
    level: "medio",
    lesson: 8,
    statement: "En una muestra de 64 personas la estatura media es 172 cm. La desviación típica de la población es 8 cm. Halla el intervalo de confianza del 95 % para la media.",
    steps: [
      { tex: String.raw`z_{\alpha/2} = 1{,}96`, say: "Valor crítico del 95 %." },
      { tex: String.raw`E = 1{,}96 \cdot \frac{8}{\sqrt{64}} = 1{,}96`, say: "Error máximo: valor crítico por la desviación de la media muestral." },
      { tex: String.raw`(172 - 1{,}96;\ 172 + 1{,}96) = (170{,}04;\ 173{,}96)`, say: "Restamos y sumamos el error a la media." },
    ],
    answer: "Entre 170,04 cm y 173,96 cm",
    answerTex: String.raw`(170{,}04;\ 173{,}96)`,
  },
  {
    title: "¿A cuántos hay que medir?",
    level: "medio",
    lesson: 9,
    statement: "Queremos estimar una media con un error máximo de 2 unidades y un 99 % de confianza. La desviación típica es 12. ¿Qué tamaño mínimo debe tener la muestra?",
    steps: [
      { tex: String.raw`2{,}575 \cdot \frac{12}{\sqrt{n}} \le 2`, say: "Pedimos que el error no pase de 2, con el valor crítico del 99 %." },
      { tex: String.raw`\sqrt{n} \ge \frac{2{,}575 \cdot 12}{2} = 15{,}45 \;\Rightarrow\; n \ge 238{,}7`, say: "Despejamos y elevamos al cuadrado." },
      { tex: String.raw`n = 239`, say: "Redondeamos hacia arriba: con 238 el error se pasaría." },
    ],
    answer: "239 personas",
  },
  {
    title: "La proporción en una muestra",
    level: "medio",
    lesson: 6,
    statement: "El 40 % de los votantes apoya una propuesta. En una muestra de 150 personas, ¿qué probabilidad hay de que la apoyen más del 46 %?",
    steps: [
      { tex: String.raw`\sigma = \sqrt{\frac{0{,}4 \cdot 0{,}6}{150}} = \sqrt{0{,}0016} = 0{,}04`, say: "La proporción muestral es aproximadamente normal de media 0,4 y esta desviación." },
      { tex: String.raw`Z = \frac{0{,}46 - 0{,}40}{0{,}04} = 1{,}5`, say: "Tipificamos." },
      { tex: String.raw`P(Z > 1{,}5) = 1 - 0{,}9332 = 0{,}0668`, say: "Miramos la tabla." },
    ],
    answer: "Un 6,68 %",
  },
  {
    title: "Tamaño de la muestra",
    level: "reto",
    lesson: 9,
    statement: String.raw`Con $\sigma = 10$, ¿qué tamaño de muestra hace falta para estimar la media con un error de 2 como mucho, al 95 %?`,
    steps: [
      { tex: String.raw`E = z \cdot \frac{\sigma}{\sqrt{n}} \to \sqrt{n} = \frac{1{,}96 \cdot 10}{2} = 9{,}8`, say: "Despejamos la raíz de n del error máximo." },
      { tex: String.raw`n = 9{,}8^2 = 96{,}04`, say: "Elevamos al cuadrado." },
      { say: "Redondeamos hacia arriba, a 97 personas, para que el error no pase de 2." },
    ],
    answer: "Hace falta una muestra de 97",
    answerTex: String.raw`n = 97`,
  },
  {
    title: "Contraste de hipótesis",
    level: "reto",
    lesson: 11,
    statement: String.raw`Se afirma que la media es 50. Una muestra de 36 da una media de 52,5, con $\sigma = 6$. ¿Se acepta la afirmación al 5 % de significación?`,
    steps: [
      { tex: String.raw`H_0: \mu = 50 \qquad H_1: \mu \neq 50`, say: "Planteamos el contraste bilateral: aceptamos entre −1,96 y 1,96." },
      { tex: String.raw`z = \frac{52{,}5 - 50}{6 / \sqrt{36}} = \frac{2{,}5}{1} = 2{,}5`, say: "Calculamos el estadístico de contraste." },
      { say: "Decidimos: 2,5 cae fuera de la región de aceptación, así que rechazamos la hipótesis nula.", fig: { from: 0 } },
    ],
    answer: "Se rechaza que la media sea 50",
    answerTex: String.raw`z = 2{,}5 > 1{,}96 \Rightarrow \text{se rechaza } H_0`,
  },
  {
    title: "¿Va más gente en bici?",
    level: "reto",
    lesson: 12,
    statement: "Se dice que el 30 % de los estudiantes va en bici. En una muestra de 200, van 70. Con un nivel de significación del 5 %, ¿podemos decir que la proporción ha cambiado?",
    steps: [
      { tex: String.raw`H_0: p = 0{,}30 \qquad H_1: p \neq 0{,}30`, say: "Planteamos las hipótesis: contraste bilateral." },
      { tex: String.raw`Z = \frac{0{,}35 - 0{,}30}{\sqrt{\frac{0{,}3 \cdot 0{,}7}{200}}} = \frac{0{,}05}{0{,}0324} \approx 1{,}54`, say: "Calculamos el estadístico con la proporción de la muestra, 70/200." },
      { tex: String.raw`|1{,}54| < 1{,}96`, say: "Comparamos con el valor crítico del 5 % bilateral." },
      { say: "Está en la zona de aceptación: no hay pruebas suficientes para decir que ha cambiado." },
    ],
    answer: "No: no rechazamos que siga siendo el 30 %",
  },
];

const phi = (x: number, mu = 0, s = 1) => Math.exp(-((x - mu) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

function Area({ a, from, to, mu = 0, s = 1, color }: { a: Axes; from: number; to: number; mu?: number; s?: number; color: string }) {
  const n = 60;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const x = from + ((to - from) * i) / n;
    return `${a.X(x).toFixed(1)},${a.Y(phi(x, mu, s)).toFixed(1)}`;
  });
  return <path d={`M${a.X(from)},${a.Y(0)} L${pts.join(" L")} L${a.X(to)},${a.Y(0)} Z`} fill={`${color}55`} />;
}

function Estratos({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Dos estratos y su parte de la muestra">
      <rect x={40} y={60} width={160} height={70} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
      <rect x={210} y={60} width={240} height={70} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={2} />
      <rect x={40} y={60} width={160 * 0.05 * 6 * k} height={70} fill={`${C.curve}88`} />
      <rect x={210} y={60} width={240 * 0.05 * 6 * k} height={70} fill={`${C.secant}88`} />
      <text x={120} y={50} textAnchor="middle" fontSize={15} fill={C.curve}>
        1.º: 400
      </text>
      <text x={330} y={50} textAnchor="middle" fontSize={15} fill={C.secant}>
        2.º: 600
      </text>
      <Show at={2} beat={beat}>
        <text x={120} y={160} textAnchor="middle" fontSize={17} fill={C.curve}>
          20
        </text>
        <text x={330} y={160} textAnchor="middle" fontSize={17} fill={C.secant}>
          30
        </text>
      </Show>
    </svg>
  );
}

function DosCampanas({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={50} x1={150} y0={0} y1={0.14} sx={10} sy={0.02} step={2} label="N(100, 15) y la media muestral N(100, 3)">
      {(a) => (
        <>
          <Curve a={a} f={(x) => phi(x, 100, 15)} from={50} to={150} color={C.muted} />
          <Curve a={a} f={(x) => phi(x, 100, 3)} from={85} to={115} k={k} color={C.curve} />
        </>
      )}
    </Ejes>
  );
}

function Cola({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={88} x1={112} y0={0} y1={0.14} sx={2} sy={0.02} step={3} label="P de que la media supere 106">
      {(a) => (
        <>
          <g opacity={k}>
            <Area a={a} from={106} to={112} mu={100} s={3} color={C.derivative} />
          </g>
          <Curve a={a} f={(x) => phi(x, 100, 3)} from={88} to={112} color={C.curve} />
          <line x1={a.X(106)} x2={a.X(106)} y1={a.Y(0)} y2={a.Y(0.04)} stroke={C.derivative} strokeDasharray="5 4" />
          <Show at={2} beat={beat}>
            <text x={a.X(108)} y={a.Y(0.03)} textAnchor="middle" fontSize={14} fill={C.derivative}>
              0,0228
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Proporcion({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <NumberLine label="Intervalo de confianza para la proporción" min={0.2} max={0.4} tick={0.01} every={5} height={180} y={120} fmt={(v) => v.toFixed(2).replace(".", ",")}>
      {(line) => (
        <>
          <circle cx={line.x(0.3)} cy={line.y} r={6} fill={C.derivative} />
          <g opacity={k}>
            <line x1={line.x(0.255)} x2={line.x(0.345)} y1={line.y - 22} y2={line.y - 22} stroke={C.curve} strokeWidth={5} />
            <text x={line.x(0.255)} y={line.y - 34} textAnchor="middle" fontSize={14} fill={C.curve}>
              0,255
            </text>
            <text x={line.x(0.345)} y={line.y - 34} textAnchor="middle" fontSize={14} fill={C.curve}>
              0,345
            </text>
          </g>
        </>
      )}
    </NumberLine>
  );
}

function Contraste({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-4} x1={4} y0={0} y1={0.45} sy={0.05} step={2} label="Región de aceptación y valor 2,5">
      {(a) => (
        <>
          <Area a={a} from={-1.96} to={1.96} color={C.tangent} />
          <Area a={a} from={1.96} to={4} color={C.derivative} />
          <Area a={a} from={-4} to={-1.96} color={C.derivative} />
          <Curve a={a} f={(x) => phi(x)} from={-4} to={4} />
          <g opacity={k}>
            <line x1={a.X(2.5)} x2={a.X(2.5)} y1={a.Y(0)} y2={a.Y(0.25)} stroke={C.point} strokeWidth={3} />
            <text x={a.X(2.5)} y={a.Y(0.27)} textAnchor="middle" fontSize={15} fill={C.point}>
              z = 2,5
            </text>
          </g>
          <text x={a.X(0)} y={a.Y(0.15)} textAnchor="middle" fontSize={14} fill={C.tangent}>
            aceptación
          </text>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Estratos,
  DosCampanas,
  null,
  Cola,
  Proporcion,
  null,
  null,
  null,
  null,
  Contraste,
  null,
];

export default function EstimacionEjercicios() {
  return (
    <ExerciseNotebook
      id="e2c-estimacion"
      title="Estimación y contraste de hipótesis"
      level="2.º de Bachillerato CCSS"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as ESTIMACION2C_EJERCICIOS };
