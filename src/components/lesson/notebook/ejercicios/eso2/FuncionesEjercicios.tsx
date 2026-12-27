"use client";

import type { ReactNode } from "react";
import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 11 Funciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tabla de valores",
    level: "basico",
    lesson: 4,
    statement: "Haz una tabla de valores de $y = 2x - 1$ y represéntala.",
    steps: [
      { tex: String.raw`x = -1 \to y = -3 \qquad x = 0 \to y = -1`, say: "Damos valores a x y calculamos y." },
      { tex: String.raw`x = 1 \to y = 1 \qquad x = 2 \to y = 3`, say: "Calculamos un punto más para comprobar.", note: "Para dibujar una recta bastan dos puntos; el tercero sirve para detectar errores." },
      { say: "Unimos los puntos: están alineados, así que la gráfica es una recta.", fig: { from: 0 } },
    ],
    answer: "Puntos (−1, −3), (0, −1), (1, 1) y (2, 3), sobre una recta",
  },
  {
    title: "Función de proporcionalidad",
    level: "basico",
    lesson: 3,
    statement: "3 kg de naranjas cuestan 4,50 €. Escribe la función que da el precio $y$ según los kilos $x$.",
    steps: [
      { tex: String.raw`m = \frac{4{,}50}{3} = 1{,}5`, say: "Calculamos el precio de un kilo, que es la pendiente." },
      { tex: String.raw`y = 1{,}5\,x`, say: "Escribimos la función: con 0 kg se pagan 0 €, así que la recta pasa por el origen.", fig: { from: 0 } },
    ],
    answer: "y = 1,5x",
    answerTex: String.raw`y = 1{,}5\,x`,
  },
  {
    title: "Una recta que baja",
    level: "basico",
    lesson: 4,
    statement: String.raw`Representa la función $$y = -\frac{4}{3}\,x + 1$$`,
    steps: [
      { tex: String.raw`x = 0 \;\Rightarrow\; y = 1`, say: "Empezamos por la ordenada en el origen: la recta corta al eje vertical en 1." },
      { tex: String.raw`x = 3 \;\Rightarrow\; y = -\frac{4}{3} \cdot 3 + 1 = -3`, say: "Elegimos x = 3 para que el 3 del denominador se vaya.", fig: { from: 0 } },
      { tex: String.raw`m = -\frac{4}{3}`, say: "Lo vemos con la pendiente: cada 3 pasos a la derecha, la recta baja 4. Unimos los dos puntos.", fig: { from: 2 } },
    ],
    answer: "Recta por (0, 1) y (3, −3), decreciente",
  },
  {
    title: "Pendiente y ordenada en el origen",
    level: "medio",
    lesson: 6,
    statement: "Una recta pasa por los puntos $(0, 2)$ y $(3, 8)$. Escribe su ecuación.",
    steps: [
      { tex: String.raw`n = 2`, say: "Leemos la ordenada en el origen: la recta corta al eje vertical en 2." },
      { tex: String.raw`m = \frac{8 - 2}{3 - 0} = \frac{6}{3} = 2`, say: "Calculamos la pendiente: lo que sube entre lo que avanza.", fig: { from: 0 } },
      { tex: String.raw`y = 2x + 2`, say: "Juntamos pendiente y ordenada." },
    ],
    answer: "y = 2x + 2",
    answerTex: String.raw`y = 2x + 2`,
  },
  {
    title: "Leer una gráfica",
    level: "medio",
    lesson: 2,
    statement: <p>Observa la gráfica. ¿Dónde crece y dónde decrece? ¿Tiene máximos o mínimos?</p>,
    datos: true,
    steps: [
      { say: "Recorremos la gráfica de izquierda a derecha." },
      { say: "Marcamos los tramos: de 0 a 3 crece, de 3 a 7 decrece y de 7 a 9 vuelve a crecer.", fig: { from: 0 } },
      { tex: String.raw`\text{máximo en } (3,\,6) \qquad \text{mínimo en } (7,\,1)`, say: "Buscamos los extremos: donde pasa de subir a bajar hay un máximo y, al revés, un mínimo." },
    ],
    answer: "Crece de 0 a 3 y de 7 a 9, decrece de 3 a 7; máximo en (3, 6) y mínimo en (7, 1)",
  },
  {
    title: "El paseo de Margarita",
    level: "medio",
    lesson: 4,
    statement: "Margarita se aleja de su pueblo paseando a 2 km/h. Ahora está a 4 km del pueblo. ¿Dónde estará dentro de una hora? ¿Dónde estaba hace una hora? Escribe la función que da su distancia y al pueblo según las horas x que pasan desde ahora.",
    steps: [
      { tex: String.raw`4 + 2 = 6 \text{ km} \qquad 4 - 2 = 2 \text{ km}`, say: "Cada hora se aleja 2 km más: dentro de una hora, 6 km; hace una hora, 2 km." },
      { tex: String.raw`y = 2x + 4`, say: "Parte de 4 km y suma 2 por cada hora: pendiente 2 y ordenada en el origen 4." },
      { tex: String.raw`x = 1 \to y = 6 \qquad x = -1 \to y = 2`, say: "Comprobamos con la función: el tiempo pasado lleva x negativo.", fig: { from: 0 } },
    ],
    answer: "A 6 km dentro de una hora; a 2 km hace una hora; y = 2x + 4",
    answerTex: String.raw`y = 2x + 4`,
  },
  {
    title: "La estatura del bebé",
    level: "medio",
    lesson: 2,
    statement: (
      <p>
        Medimos cada mes la estatura de un bebé durante su primer año. Al nacer mide 54 cm; a los 3 meses, 64 cm; a los 6
        meses, 71 cm; a los 9 meses, 75 cm, y a los 12 meses, 80 cm. ¿Es creciente la función? ¿Crece siempre igual de
        deprisa?
      </p>
    ),
    steps: [
      { tex: String.raw`54 < 64 < 71 < 75 < 80`, say: "Cada medida es mayor que la anterior: la función es creciente." },
      { tex: String.raw`+10 \qquad +7 \qquad +4 \qquad +5`, say: "Calculamos cuánto crece en cada tramo de 3 meses." },
      { say: "Crece mucho al principio y cada vez menos: la gráfica sube, pero se va aplanando." },
    ],
    answer: "Es creciente, pero crece cada vez más despacio",
  },
  {
    title: "La tarifa del taxi",
    level: "reto",
    lesson: 4,
    statement: (
      <p>Un taxi cobra 3 € al subir y 1,20 € por kilómetro. Escribe la función y calcula cuánto cuesta un viaje de 10 km.</p>
    ),
    steps: [
      { tex: String.raw`y = 1{,}2\,x + 3`, say: "Escribimos la función: los 3 € fijos son la ordenada y cada kilómetro suma 1,20." },
      { tex: String.raw`y = 1{,}2 \cdot 10 + 3 = 15`, say: "Sustituimos x por 10.", fig: { from: 0 } },
      { say: "Comprobamos que no es proporcional: el doble de kilómetros no cuesta el doble." },
    ],
    answer: "y = 1,2x + 3; el viaje de 10 km cuesta 15 €",
    answerTex: String.raw`y = 1{,}2\,x + 3 \qquad y(10) = 15`,
  },
  {
    title: "Ecuación de una recta dibujada",
    level: "reto",
    lesson: 6,
    statement: "Una recta pasa por $(-1, 4)$ y $(2, -2)$. Escribe su ecuación.",
    datos: true,
    steps: [
      { tex: String.raw`m = \frac{-2 - 4}{2 - (-1)} = \frac{-6}{3} = -2`, say: "Calculamos la pendiente: es negativa porque la recta baja.", fig: { from: 0 } },
      { tex: String.raw`4 = -2 \cdot (-1) + n \paso{−2 · (−1) = 2; resto 2 a los dos miembros} n = 2`, say: "Sustituimos un punto en y = mx + n para hallar n." },
      { tex: String.raw`y = -2x + 2`, say: "Comprobamos con el otro punto: −2 · 2 + 2 = −2." },
    ],
    answer: "y = −2x + 2",
    answerTex: String.raw`y = -2x + 2`,
  },
  {
    title: "La recta por dos puntos",
    level: "reto",
    lesson: 6,
    statement: "Escribe la ecuación de la recta que pasa por los puntos A(1, 2) y B(4, −4).",
    steps: [
      { tex: String.raw`m = \frac{-4 - 2}{4 - 1} = \frac{-6}{3} = -2`, say: "Calculamos la pendiente: lo que cambia y entre lo que cambia x.", fig: { from: 0 } },
      { tex: String.raw`2 = -2 \cdot 1 + n \;\Rightarrow\; n = 4`, say: "Sustituimos el punto A en y = −2x + n para hallar la ordenada en el origen." },
      { tex: String.raw`y = -2x + 4`, say: "Escribimos la ecuación y comprobamos con B: −2 · 4 + 4 = −4.", fig: { from: 1 } },
    ],
    answer: "y = −2x + 4",
    answerTex: String.raw`y = -2x + 4`,
  },
];

type Axes = { X: (v: number) => number; Y: (v: number) => number };

/** Ejes cartesianos con cuadrícula en [x0, x1] × [y0, y1]. */
function Ejes({
  x0,
  x1,
  y0,
  y1,
  label,
  children,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  label: string;
  children: (a: Axes) => ReactNode;
}) {
  const W = 400,
    H = 280,
    L = 50,
    T = 14;
  const u = Math.min(W / (x1 - x0), H / (y1 - y0));
  const X = (v: number) => L + (v - x0) * u,
    Y = (v: number) => T + (y1 - v) * u;
  return (
    <svg className="nb-graph" viewBox={`0 0 480 ${T + (y1 - y0) * u + 24}`} role="img" aria-label={label}>
      {Array.from({ length: x1 - x0 + 1 }, (_, i) => (
        <line key={`v${i}`} x1={X(x0 + i)} x2={X(x0 + i)} y1={Y(y0)} y2={Y(y1)} stroke={C.muted} strokeOpacity={0.2} />
      ))}
      {Array.from({ length: y1 - y0 + 1 }, (_, i) => (
        <line key={`h${i}`} x1={X(x0)} x2={X(x1)} y1={Y(y0 + i)} y2={Y(y0 + i)} stroke={C.muted} strokeOpacity={0.2} />
      ))}
      <line x1={X(x0)} x2={X(x1)} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={1.6} />
      <line x1={X(0)} x2={X(0)} y1={Y(y0)} y2={Y(y1)} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: x1 - x0 + 1 }, (_, i) => x0 + i)
        .filter((v) => v !== 0)
        .map((v) => (
          <text key={`tx${v}`} x={X(v)} y={Y(0) + 16} textAnchor="middle" fontSize={12} fill={C.muted}>
            {v < 0 ? `−${-v}` : v}
          </text>
        ))}
      {Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i)
        .filter((v) => v !== 0)
        .map((v) => (
          <text key={`ty${v}`} x={X(0) - 8} y={Y(v) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
            {v < 0 ? `−${-v}` : v}
          </text>
        ))}
      {children({ X, Y })}
    </svg>
  );
}

/** Recta y = m x + n trazada de a hasta b con avance k. */
function Line({ a, m, n, from, to, k = 1, color = C.curve }: { a: Axes; m: number; n: number; from: number; to: number; k?: number; color?: string }) {
  const end = from + (to - from) * k;
  return <line x1={a.X(from)} y1={a.Y(m * from + n)} x2={a.X(end)} y2={a.Y(m * end + n)} stroke={color} strokeWidth={2.6} strokeLinecap="round" />;
}

function Dot({ a, x, y, color = C.point, label }: { a: Axes; x: number; y: number; color?: string; label?: string }) {
  return (
    <g>
      <circle cx={a.X(x)} cy={a.Y(y)} r={6} fill={color} stroke="#fffef7" strokeWidth={2} />
      {label && (
        <text x={a.X(x) + 10} y={a.Y(y) - 8} fontSize={14} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

function Tabla({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={4} y0={-4} y1={4} label="Recta y = 2x − 1">
      {(a) => (
        <>
          <Line a={a} m={2} n={-1} from={-1.5} to={2.5} k={k} />
          <Dot a={a} x={-1} y={-3} />
          <Dot a={a} x={0} y={-1} />
          <Show at={2} beat={beat}>
            <Dot a={a} x={1} y={1} />
            <Dot a={a} x={2} y={3} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Naranjas({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={6} y0={0} y1={9} label="Precio de las naranjas">
      {(a) => (
        <>
          <Line a={a} m={1.5} n={0} from={0} to={6} k={k} color={C.secant} />
          <Dot a={a} x={3} y={4.5} label="(3; 4,5)" color={C.secant} />
        </>
      )}
    </Ejes>
  );
}

function Pendiente({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={5} y0={0} y1={10} label="Recta por (0, 2) y (3, 8)">
      {(a) => (
        <>
          <Line a={a} m={2} n={2} from={-0.5} to={4} k={1} />
          <g opacity={k}>
            <line x1={a.X(0)} y1={a.Y(2)} x2={a.X(3)} y2={a.Y(2)} stroke={C.tangent} strokeWidth={2.4} />
            <line x1={a.X(3)} y1={a.Y(2)} x2={a.X(3)} y2={a.Y(8)} stroke={C.derivative} strokeWidth={2.4} />
            <text x={a.X(1.5)} y={a.Y(2) + 18} textAnchor="middle" fontSize={15} fill={C.tangent}>
              avanza 3
            </text>
            <text x={a.X(3) + 8} y={a.Y(5)} fontSize={15} fill={C.derivative}>
              sube 6
            </text>
          </g>
          <Dot a={a} x={0} y={2} />
          <Dot a={a} x={3} y={8} />
        </>
      )}
    </Ejes>
  );
}

/** Curva que sube hasta (3, 6), baja hasta (7, 1) y vuelve a subir. */
function Lectura({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={0} x1={9} y0={0} y1={7} label="Gráfica con un máximo y un mínimo">
      {(a) => {
        const p = (x: number, y: number) => `${a.X(x)},${a.Y(y)}`;
        // Tangente horizontal en el máximo (3, 6) y en el mínimo (7, 1).
        const d = `M${p(0, 2)} C${p(1, 3.6)} ${p(2, 6)} ${p(3, 6)} C${p(4.5, 6)} ${p(5.5, 1)} ${p(7, 1)} C${p(8, 1)} ${p(8.6, 2.8)} ${p(9, 4)}`;
        return (
          <>
            <path d={d} fill="none" stroke={C.curve} strokeWidth={2.8} />
            <g opacity={k}>
              <Dot a={a} x={3} y={6} color={C.tangent} label="máx." />
              <Dot a={a} x={7} y={1} color={C.derivative} label="mín." />
            </g>
          </>
        );
      }}
    </Ejes>
  );
}

function Taxi({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={12} y0={0} y1={18} label="Tarifa del taxi">
      {(a) => (
        <>
          <Line a={a} m={1.2} n={3} from={0} to={12} k={k} color={C.secant} />
          <Dot a={a} x={0} y={3} label="3 €" color={C.secant} />
          <Show at={2} beat={beat}>
            <line x1={a.X(10)} x2={a.X(10)} y1={a.Y(0)} y2={a.Y(15)} stroke={C.derivative} strokeDasharray="4 4" />
            <Dot a={a} x={10} y={15} label="15 €" color={C.derivative} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Recta({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={4} y0={-4} y1={6} label="Recta por (−1, 4) y (2, −2)">
      {(a) => (
        <>
          <Line a={a} m={-2} n={2} from={-2} to={3} k={k} />
          <Dot a={a} x={-1} y={4} label="(−1, 4)" />
          <Dot a={a} x={2} y={-2} label="(2, −2)" />
        </>
      )}
    </Ejes>
  );
}

function PendienteNegativa({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-3} x1={5} y0={-4} y1={5} label="Recta y = −4/3 x + 1">
      {(a) => (
        <>
          <Line a={a} m={-4 / 3} n={1} from={-2.5} to={4.2} k={k} />
          <Dot a={a} x={0} y={1} label="(0, 1)" />
          <Show at={2} beat={beat}>
            <Dot a={a} x={3} y={-3} label="(3, −3)" />
          </Show>
          <Show at={3} beat={beat}>
            <line x1={a.X(0)} y1={a.Y(1)} x2={a.X(3)} y2={a.Y(1)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
            <line x1={a.X(3)} y1={a.Y(1)} x2={a.X(3)} y2={a.Y(-3)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
            <text x={a.X(1.5)} y={a.Y(1) - 6} textAnchor="middle" fontSize={14} fill={C.secant}>
              +3
            </text>
            <text x={a.X(3) + 8} y={a.Y(-1)} fontSize={14} fill={C.secant}>
              −4
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Margarita({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={4} y0={0} y1={12} label="Distancia de Margarita al pueblo">
      {(a) => (
        <>
          <Line a={a} m={2} n={4} from={-2} to={4} k={k} color={C.tangent} />
          <Dot a={a} x={0} y={4} label="ahora" color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={1} y={6} label="(1, 6)" />
            <Dot a={a} x={-1} y={2} label="(−1, 2)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function DosPuntos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={5} y0={-5} y1={6} label="Recta por A(1, 2) y B(4, −4)">
      {(a) => (
        <>
          <Line a={a} m={-2} n={4} from={-0.8} to={4.4} k={k} />
          <Dot a={a} x={1} y={2} label="A" />
          <Dot a={a} x={4} y={-4} label="B" />
          <Show at={1} beat={beat}>
            <line x1={a.X(1)} y1={a.Y(2)} x2={a.X(4)} y2={a.Y(2)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
            <line x1={a.X(4)} y1={a.Y(2)} x2={a.X(4)} y2={a.Y(-4)} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
            <text x={a.X(2.5)} y={a.Y(2) - 6} textAnchor="middle" fontSize={14} fill={C.secant}>
              +3
            </text>
            <text x={a.X(4) + 8} y={a.Y(-1)} fontSize={14} fill={C.secant}>
              −6
            </text>
          </Show>
          <Show at={3} beat={beat}>
            <Dot a={a} x={0} y={4} label="(0, 4)" color={C.tangent} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Tabla,
  Naranjas,
  PendienteNegativa,
  Pendiente,
  Lectura,
  Margarita,
  null,
  Taxi,
  Recta,
  DosPuntos,
];

export default function FuncionesEjercicios() {
  return <ExerciseNotebook id="e2e-funciones" title="Funciones" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as FUNCIONES2_EJERCICIOS };
