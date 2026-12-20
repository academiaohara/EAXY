"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 09 Las funciones lineales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tipos de funciones lineales",
    level: "basico",
    lesson: 2,
    statement: String.raw`Clasifica estas funciones: $$y = 3x \qquad y = -2x + 1 \qquad y = 4$$`,
    steps: [
      { tex: String.raw`y = 3x`, say: "Clasificamos la primera: sin término independiente es de proporcionalidad y pasa por el origen." },
      { tex: String.raw`y = -2x + 1`, say: "Clasificamos la segunda: con pendiente y ordenada es afín y corta al eje vertical en 1." },
      { tex: String.raw`y = 4`, say: "Clasificamos la tercera: con pendiente cero es constante, una recta horizontal.", fig: { from: 0 } },
    ],
    answer: "Proporcionalidad, afín y constante",
  },
  {
    title: "Pendiente con dos puntos",
    level: "basico",
    lesson: 4,
    statement: "Halla la pendiente de la recta que pasa por $A(1, 2)$ y $B(4, 11)$.",
    datos: true,
    steps: [
      { tex: String.raw`m = \frac{y_2 - y_1}{x_2 - x_1}`, say: "Escribimos la pendiente: lo que sube entre lo que avanza." },
      { tex: String.raw`m = \frac{11 - 2}{4 - 1} = \frac{9}{3} = 3`, say: "Sustituimos: avanza 3 y sube 9.", fig: { from: 0 } },
    ],
    answer: "m = 3",
    answerTex: String.raw`m = 3`,
  },
  {
    title: "El coche teledirigido",
    level: "basico",
    lesson: 6,
    statement: "Un coche teledirigido está a 5 m de Manuela y se aleja de ella a 2 m/s. Escribe su distancia a Manuela según el tiempo. ¿A qué distancia está al cabo de un minuto? ¿Cuánto ha recorrido?",
    steps: [
      { tex: String.raw`d = 5 + 2t`, say: "Empieza a 5 m y cada segundo suma 2 m." },
      { tex: String.raw`t = 60 \;\Rightarrow\; d = 5 + 120 = 125 \text{ m}`, say: "Un minuto son 60 segundos: sustituimos." },
      { tex: String.raw`125 - 5 = 120 \text{ m}`, say: "Lo recorrido no cuenta los 5 m iniciales." },
    ],
    answer: "d = 5 + 2t; a 125 m; ha recorrido 120 m",
  },
  {
    title: "Ecuación punto-pendiente",
    level: "medio",
    lesson: 5,
    statement: String.raw`Escribe la recta que pasa por $(-1, 3)$ con pendiente $-\frac{1}{2}$.`,
    steps: [
      { tex: String.raw`y - 3 = -\frac{1}{2}\,(x + 1)`, say: "Escribimos la punto-pendiente; restar −1 es sumar 1." },
      { tex: String.raw`y = -\frac{1}{2}x - \frac{1}{2} + 3`, say: "Quitamos el paréntesis." },
      { tex: String.raw`y = -\frac{1}{2}x + \frac{5}{2}`, say: "Reducimos: baja 1 por cada 2 hacia la derecha.", fig: { from: 0 } },
    ],
    answer: "y = −x/2 + 5/2",
    answerTex: String.raw`y = -\frac{1}{2}x + \frac{5}{2}`,
  },
  {
    title: "El fontanero",
    level: "medio",
    lesson: 6,
    statement: <p>Un fontanero cobra 30 € por la salida y 25 € por hora. Escribe la función del precio y calcula lo que cobra por 3 horas.</p>,
    steps: [
      { tex: String.raw`y = 25x + 30`, say: "Escribimos la función: los 30 € fijos son la ordenada y el precio por hora, la pendiente." },
      { tex: String.raw`y(3) = 25 \cdot 3 + 30 = 105`, say: "Sustituimos x = 3.", fig: { from: 0 } },
    ],
    answer: "y = 25x + 30; 3 horas cuestan 105 €",
    answerTex: String.raw`y = 25x + 30 \qquad y(3) = 105`,
  },
  {
    title: "La temperatura al subir la montaña",
    level: "medio",
    lesson: 6,
    statement: "Al subir una montaña medimos: a 0 m, 12 °C; a 400 m, 10 °C; a 800 m, 8 °C. Si sigue igual, escribe la temperatura según la altura. ¿A partir de qué altura baja de 0 °C?",
    steps: [
      { tex: String.raw`m = \frac{10 - 12}{400 - 0} = -\frac{1}{200}`, say: "Calculamos la pendiente con dos puntos de la tabla: baja medio grado cada 100 m." },
      { tex: String.raw`T = 12 - \frac{x}{200}`, say: "La ordenada en el origen es la temperatura a 0 m." },
      { tex: String.raw`12 - \frac{x}{200} < 0 \;\Rightarrow\; x > 2\,400 \text{ m}`, say: "Pedimos que la temperatura sea negativa y despejamos." },
    ],
    answer: "T = 12 − x/200; por encima de 2 400 m",
  },
  {
    title: "Dos compañías de teléfono",
    level: "medio",
    lesson: 6,
    statement: "La compañía A cobra 0,40 € por llamada más 0,15 € por minuto. La B cobra 0,20 € por minuto. ¿A partir de qué duración sale más barata A?",
    steps: [
      { tex: String.raw`y_A = 0{,}40 + 0{,}15\,t \qquad y_B = 0{,}20\,t`, say: "Escribimos lo que cuesta una llamada de t minutos en cada una." },
      { tex: String.raw`0{,}40 + 0{,}15\,t = 0{,}20\,t \;\Rightarrow\; t = 8`, say: "Igualamos para saber cuándo cuestan lo mismo." },
      { say: "Pasados 8 minutos, la recta de A queda por debajo: A es más barata.", fig: { from: 0 } },
    ],
    answer: "Para llamadas de más de 8 minutos",
  },
  {
    title: "Una tarifa a trozos",
    level: "reto",
    lesson: 7,
    statement: (
      <p>El agua cuesta 0,50 €/m³ hasta 10 m³, y cada m³ que pasa de 10 cuesta 0,80 €. Escribe la función y calcula el precio de 15 m³.</p>
    ),
    steps: [
      { tex: String.raw`f(x) = 0{,}5\,x \quad \text{si } x \leq 10`, say: "Escribimos el primer tramo." },
      { tex: String.raw`f(x) = 5 + 0{,}8\,(x - 10) \quad \text{si } x > 10`, say: "Escribimos el segundo tramo: los 10 primeros cuestan 5 € y el resto va al precio nuevo." },
      { tex: String.raw`f(15) = 5 + 0{,}8 \cdot 5 = 9`, say: "Calculamos f(15).", note: "En la gráfica, a partir de 10 la recta se empina.", fig: { from: 0 } },
    ],
    answer: "15 m³ cuestan 9 €",
  },
  {
    title: "Cortes con los ejes",
    level: "reto",
    statement: "La recta $3x + 2y = 12$, ¿dónde corta a los ejes? ¿Qué área tiene el triángulo que forma con ellos?",
    steps: [
      { tex: String.raw`y = 0 \to 3x = 12 \to x = 4`, say: "Buscamos el corte con el eje horizontal: allí y vale 0." },
      { tex: String.raw`x = 0 \to 2y = 12 \to y = 6`, say: "Buscamos el corte con el eje vertical: allí x vale 0." },
      { tex: String.raw`A = \frac{4 \cdot 6}{2} = 12`, say: "Calculamos el área del triángulo rectángulo con esos catetos.", fig: { from: 0 } },
    ],
    answer: "Corta en (4, 0) y (0, 6); el triángulo tiene 12 u²",
  },
];

function Tipos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={3} y0={-4} y1={6} label="Tres rectas: proporcional, afín y constante" step={2}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => 3 * x} from={-3} to={3} k={k} color={C.curve} />
          <Curve a={a} f={(x) => -2 * x + 1} from={-3} to={3} k={k} color={C.secant} />
          <Curve a={a} f={() => 4} from={-3} to={3} k={k} color={C.tangent} />
        </>
      )}
    </Ejes>
  );
}

function DosPuntos({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={0} x1={5} y0={0} y1={12} label="Recta por (1, 2) y (4, 11)" step={2}>
      {(a) => (
        <>
          <Dot a={a} x={1} y={2} label="A" />
          <Dot a={a} x={4} y={11} label="B" />
          <g opacity={k}>
            <Curve a={a} f={(x) => 3 * x - 1} from={0.4} to={4.3} color={C.curve} />
            <line x1={a.X(1)} x2={a.X(4)} y1={a.Y(2)} y2={a.Y(2)} stroke={C.tangent} strokeWidth={2.4} />
            <line x1={a.X(4)} x2={a.X(4)} y1={a.Y(2)} y2={a.Y(11)} stroke={C.derivative} strokeWidth={2.4} />
            <text x={a.X(2.5)} y={a.Y(2) + 18} textAnchor="middle" fontSize={14} fill={C.tangent}>
              3
            </text>
            <text x={a.X(4) + 8} y={a.Y(6.5)} fontSize={14} fill={C.derivative}>
              9
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

function PuntoPendiente({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={6} y0={-1} y1={5} label="Recta de pendiente −1/2 por (−1, 3)">
      {(a) => (
        <>
          <Curve a={a} f={(x) => -x / 2 + 2.5} from={-3} to={6} k={k} />
          <Dot a={a} x={-1} y={3} label="(−1, 3)" />
          <Show at={3} beat={beat}>
            <line x1={a.X(1)} x2={a.X(3)} y1={a.Y(2)} y2={a.Y(2)} stroke={C.tangent} strokeWidth={2.2} />
            <line x1={a.X(3)} x2={a.X(3)} y1={a.Y(2)} y2={a.Y(1)} stroke={C.derivative} strokeWidth={2.2} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Fontanero({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={5} y0={0} y1={160} sy={20} step={2} label="Precio del fontanero">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 25 * x + 30} from={0} to={5} k={k} color={C.secant} />
          <Dot a={a} x={0} y={30} color={C.secant} label="30 €" />
          <Show at={2} beat={beat}>
            <Dot a={a} x={3} y={105} color={C.derivative} label="105 €" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Agua({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const f = (x: number) => (x <= 10 ? 0.5 * x : 5 + 0.8 * (x - 10));
  return (
    <Ejes x0={0} x1={20} y0={0} y1={14} sx={2} sy={2} step={1} label="Tarifa del agua">
      {(a) => (
        <>
          <Curve a={a} f={f} from={0} to={10} color={C.curve} />
          <Curve a={a} f={f} from={10} to={10 + 10 * k} color={C.secant} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={15} y={9} color={C.derivative} label="(15, 9)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Triangulo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={7} label="Triángulo que forma la recta con los ejes">
      {(a) => (
        <>
          <path d={`M${a.X(0)},${a.Y(0)} L${a.X(4)},${a.Y(0)} L${a.X(0)},${a.Y(6)} Z`} fill={`${C.secant}44`} opacity={k} />
          <Curve a={a} f={(x) => (12 - 3 * x) / 2} from={-0.5} to={4.6} />
          <Dot a={a} x={4} y={0} color={C.derivative} label="(4, 0)" />
          <Dot a={a} x={0} y={6} color={C.derivative} label="(0, 6)" />
        </>
      )}
    </Ejes>
  );
}

function Companias({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={16} y0={0} y1={3.5} label="Precio de la llamada (€)" sx={2} sy={0.5} step={1}>
      {(a) => (
        <>
          <Curve a={a} f={(t) => 0.4 + 0.15 * t} from={0} to={16} k={k} color={C.curve} />
          <Curve a={a} f={(t) => 0.2 * t} from={0} to={16} k={k} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={8} y={1.6} color={C.derivative} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Tipos,
  DosPuntos,
  null,
  PuntoPendiente,
  Fontanero,
  null,
  Companias,
  Agua,
  Triangulo,
];

export default function LinealesEjercicios() {
  return (
    <ExerciseNotebook id="e4e-lineales" title="Las funciones lineales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as LINEALES4_EJERCICIOS };
