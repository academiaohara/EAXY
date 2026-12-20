"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO B · 03 Ecuaciones, inecuaciones y sistemas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Ecuación factorizada",
    level: "basico",
    lesson: 5,
    statement: String.raw`Resuelve: $$x \cdot (x - 2) \cdot (x + 3) = 0$$`,
    steps: [
      { say: "Usamos que un producto es cero si lo es alguno de sus factores, sin multiplicar." },
      { tex: String.raw`x = 0 \qquad x - 2 = 0 \to x = 2 \qquad x + 3 = 0 \to x = -3`, say: "Igualamos cada factor a cero." },
    ],
    answer: "x = 0, x = 2 y x = −3",
    answerTex: String.raw`x_1 = 0 \quad x_2 = 2 \quad x_3 = -3`,
  },
  {
    title: "Con la incógnita en el denominador",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve: $$x + \frac{6}{x} = 5$$`,
    steps: [
      { tex: String.raw`x^2 + 6 = 5x`, say: "Multiplicamos todo por x, que no puede valer 0." },
      { tex: String.raw`x^2 - 5x + 6 = 0 \paso{Fórmula de la ecuación de segundo grado} x = \frac{5 \pm 1}{2}`, say: "Resolvemos la ecuación de segundo grado que queda." },
      { tex: String.raw`x_1 = 3 \qquad x_2 = 2`, say: "Comprobamos que ninguna es 0: las dos valen." },
    ],
    answer: "x = 3 y x = 2",
    answerTex: String.raw`x_1 = 3 \qquad x_2 = 2`,
  },
  {
    title: "Una bicuadrada",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve: $$x^4 - 13x^2 + 36 = 0$$`,
    steps: [
      { tex: String.raw`z = x^2: \quad z^2 - 13z + 36 = 0`, say: "Cambiamos x² por z." },
      { tex: String.raw`z = \frac{13 \pm \sqrt{169 - 144}}{2} = \frac{13 \pm 5}{2} \;\Rightarrow\; z = 9,\ z = 4`, say: "Resolvemos la de segundo grado." },
      { tex: String.raw`x = \pm 3, \quad x = \pm 2`, say: "Deshacemos el cambio: cada z positiva da dos x." },
    ],
    answer: "x = 3, −3, 2 y −2",
    answerTex: String.raw`x = \pm 3,\ \pm 2`,
  },
  {
    title: "Ecuación irracional",
    level: "medio",
    lesson: 4,
    statement: String.raw`Resuelve: $$\sqrt{x + 7} = x + 1$$`,
    steps: [
      { tex: String.raw`x + 7 = x^2 + 2x + 1`, say: "Elevamos los dos miembros al cuadrado." },
      { tex: String.raw`x^2 + x - 6 = 0 \paso{Factorizo: (x − 2)(x + 3) = 0} x = 2,\ x = -3`, say: "Resolvemos la ecuación de segundo grado." },
      { tex: String.raw`x = -3: \ \sqrt{4} = 2 \neq -2`, say: "Comprobamos las soluciones y descartamos la −3.", note: { q: "¿Por qué hay que comprobar?", a: "Al elevar al cuadrado pueden colarse soluciones falsas: una raíz cuadrada nunca da un número negativo." }, fig: { from: 0 } },
    ],
    answer: "Solo x = 2",
    answerTex: String.raw`x = 2`,
  },
  {
    title: "Inecuación de segundo grado",
    level: "medio",
    lesson: 14,
    statement: "Resuelve: $$x^2 - x - 6 < 0$$",
    steps: [
      { tex: String.raw`x^2 - x - 6 = 0 \to x = -2,\ x = 3`, say: "Buscamos dónde la parábola corta al eje." },
      { say: "Vemos que abre hacia arriba: queda por debajo del eje entre las dos raíces.", fig: { from: 0 } },
      { tex: String.raw`(-2,\ 3)`, say: "Escribimos el intervalo sin los extremos, porque la desigualdad es estricta." },
    ],
    answer: "x en (−2, 3)",
    answerTex: String.raw`(-2,\ 3)`,
  },
  {
    title: "Dos capitales",
    level: "medio",
    lesson: 13,
    statement: "Invertimos 5 000 € en dos partes: una al 3 % anual y otra al 5 %. En un año ganamos 190 €. ¿Cuánto pusimos en cada una?",
    steps: [
      { tex: String.raw`\begin{cases} x + y = 5\,000 \\ 0{,}03x + 0{,}05y = 190 \end{cases}`, say: "Contamos el dinero invertido y los intereses." },
      { tex: String.raw`0{,}03x + 0{,}05\,(5\,000 - x) = 190 \;\Rightarrow\; 250 - 0{,}02x = 190`, say: "Sustituimos y = 5 000 − x." },
      { tex: String.raw`x = 3\,000 \qquad y = 2\,000`, say: "Despejamos." },
    ],
    answer: "3 000 € al 3 % y 2 000 € al 5 %",
  },
  {
    title: "El camino alrededor del jardín",
    level: "medio",
    lesson: 3,
    statement: "Un jardín de 12 m por 8 m está rodeado por un camino de anchura constante. Jardín y camino ocupan juntos 165 m². ¿Qué anchura tiene el camino?",
    steps: [
      { tex: String.raw`(12 + 2x)(8 + 2x) = 165`, say: "El camino añade x por cada lado: 2x al largo y 2x al ancho." },
      { tex: String.raw`4x^2 + 40x - 69 = 0`, say: "Desarrollamos y pasamos todo a un lado." },
      { tex: String.raw`x = \frac{-40 \pm \sqrt{1\,600 + 1\,104}}{8} = \frac{-40 \pm 52}{8}`, say: "Aplicamos la fórmula." },
      { tex: String.raw`x = 1{,}5 \text{ m}`, say: "La solución negativa no vale: una anchura es positiva." },
    ],
    answer: "El camino mide 1,5 m de ancho",
  },
  {
    title: "Sistema de inecuaciones",
    level: "reto",
    lesson: 15,
    statement: String.raw`Resuelve el sistema: $$\begin{cases} 2x - 1 > 3 \\ x + 4 \le 10 \end{cases}$$`,
    steps: [
      { tex: String.raw`2x > 4 \to x > 2`, say: "Resolvemos la primera." },
      { tex: String.raw`x \leq 6`, say: "Resolvemos la segunda." },
      { tex: String.raw`(2,\ 6]`, say: "Tomamos la parte común de las dos.", fig: { from: 0 } },
    ],
    answer: "x en (2, 6]",
    answerTex: String.raw`(2,\ 6]`,
  },
  {
    title: "Recta y circunferencia",
    level: "reto",
    lesson: 11,
    statement: String.raw`Resuelve: $$\begin{cases} x^2 + y^2 = 25 \\ x - y = 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`y = x - 1`, say: "Despejamos y de la ecuación lineal." },
      { tex: String.raw`x^2 + (x - 1)^2 = 25 \paso{Desarrollo el cuadrado, junto términos y divido entre 2} x^2 - x - 12 = 0`, say: "Sustituimos y simplificamos entre 2." },
      { tex: String.raw`x = 4 \to y = 3 \qquad x = -3 \to y = -4`, say: "Calculamos los dos puntos de corte de la recta con la circunferencia.", fig: { from: 0 } },
    ],
    answer: "(4, 3) y (−3, −4)",
    answerTex: String.raw`(4,\ 3) \qquad (-3,\ -4)`,
  },
  {
    title: "Diferencia 3 y producto 108",
    level: "reto",
    lesson: 11,
    statement: "Halla dos números cuya diferencia es 3 y cuyo producto es 108.",
    steps: [
      { tex: String.raw`\begin{cases} x - y = 3 \\ x\,y = 108 \end{cases}`, say: "Escribimos el sistema: es no lineal por el producto." },
      { tex: String.raw`(y + 3)\,y = 108 \;\Rightarrow\; y^2 + 3y - 108 = 0`, say: "Sustituimos x = y + 3." },
      { tex: String.raw`y = \frac{-3 \pm 21}{2} \;\Rightarrow\; y = 9 \ \text{o}\ y = -12`, say: "Resolvemos." },
      { tex: String.raw`(12,\ 9) \quad \text{o} \quad (-9,\ -12)`, say: "Calculamos x en cada caso." },
    ],
    answer: "12 y 9, o bien −9 y −12",
  },
  {
    title: "Un área mayor que 21",
    level: "reto",
    lesson: 14,
    statement: String.raw`Un rectángulo tiene lados $x$ y $10 - x$. ¿Para qué valores de $x$ su área es mayor que 21?`,
    steps: [
      { tex: String.raw`x\,(10 - x) > 21`, say: "Escribimos el área y pedimos que pase de 21." },
      { tex: String.raw`x^2 - 10x + 21 < 0`, say: "Pasamos todo a un lado; al cambiar los signos, el sentido se invierte." },
      { tex: String.raw`x^2 - 10x + 21 = 0 \;\Rightarrow\; x = 3,\ x = 7`, say: "Buscamos dónde vale cero." },
      { tex: String.raw`3 < x < 7`, say: "La parábola abre hacia arriba: es negativa entre sus raíces." },
    ],
    answer: "Para x entre 3 y 7: (3, 7)",
    answerTex: String.raw`x \in (3,\ 7)`,
  },
];

function Irracional({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-7} x1={5} y0={-4} y1={6} label="Raíz de x + 7 frente a x + 1" step={2}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => Math.sqrt(x + 7)} from={-7} to={5} k={k} color={C.curve} />
          <Curve a={a} f={(x) => x + 1} from={-5} to={5} k={k} color={C.secant} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={2} y={3} color={C.derivative} label="x = 2" />
            <Dot a={a} x={-3} y={-2} color={C.muted} hollow label="−3 no" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Parabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-4} x1={5} y0={-7} y1={7} label="Parábola y = x² − x − 6" step={2}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x - x - 6} from={-3.5} to={4.5} color={C.curve} />
          <g opacity={k}>
            <Curve a={a} f={(x) => x * x - x - 6} from={-2} to={3} color={C.derivative} />
            <line x1={a.X(-2)} x2={a.X(3)} y1={a.Y(0)} y2={a.Y(0)} stroke={C.tangent} strokeWidth={5} />
          </g>
          <Dot a={a} x={-2} y={0} color={C.tangent} hollow />
          <Dot a={a} x={3} y={0} color={C.tangent} hollow />
        </>
      )}
    </Ejes>
  );
}

function SistemaIneq({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const fmt = (v: number) => (v < 0 ? `−${-v}` : String(v));
  return (
    <NumberLine label="Solución del sistema de inecuaciones" min={0} max={9} tick={1} every={1} height={210} y={170} fmt={fmt}>
      {(line) => (
        <>
          <line x1={line.x(2)} x2={line.x(9) + 10} y1={line.y - 70} y2={line.y - 70} stroke={C.curve} strokeWidth={4} />
          <circle cx={line.x(2)} cy={line.y - 70} r={6} fill="#fffef7" stroke={C.curve} strokeWidth={2.2} />
          <line x1={line.x(0) - 10} x2={line.x(6)} y1={line.y - 46} y2={line.y - 46} stroke={C.secant} strokeWidth={4} />
          <circle cx={line.x(6)} cy={line.y - 46} r={6} fill={C.secant} />
          <g opacity={k}>
            <line x1={line.x(2)} x2={line.x(6)} y1={line.y - 16} y2={line.y - 16} stroke={C.tangent} strokeWidth={6} />
            <circle cx={line.x(2)} cy={line.y - 16} r={7} fill="#fffef7" stroke={C.tangent} strokeWidth={2.4} />
            <circle cx={line.x(6)} cy={line.y - 16} r={7} fill={C.tangent} />
          </g>
        </>
      )}
    </NumberLine>
  );
}

function RectaCirculo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-9} x1={8} y0={-6} y1={6} label="Circunferencia de radio 5 y recta" step={2}>
      {(a) => {
        const pts = Array.from({ length: 73 }, (_, i) => {
          const t = (2 * Math.PI * i) / 72;
          return `${a.X(5 * Math.cos(t)).toFixed(1)},${a.Y(5 * Math.sin(t)).toFixed(1)}`;
        });
        return (
          <>
            <polyline points={pts.join(" ")} fill="none" stroke={C.curve} strokeWidth={2.4} />
            <Curve a={a} f={(x) => x - 1} from={-5} to={6.5} k={k} color={C.secant} />
            <Show at={3} beat={beat}>
              <Dot a={a} x={4} y={3} color={C.derivative} label="(4, 3)" />
              <Dot a={a} x={-3} y={-4} color={C.derivative} label="(−3, −4)" />
            </Show>
          </>
        );
      }}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  Irracional,
  Parabola,
  null,
  null,
  SistemaIneq,
  RectaCirculo,
  null,
  null,
];

export default function EcuacionesEjercicios() {
  return (
    <ExerciseNotebook
      id="e4b-ecuaciones"
      title="Ecuaciones, inecuaciones y sistemas"
      level="4.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as ECUACIONES4B_EJERCICIOS };
