"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes, type Axes } from "../ejes";

/** 1.º Bachillerato · 05 Geometría: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Producto escalar y ángulo",
    level: "basico",
    lesson: 3,
    statement: String.raw`Dados $\vec u = (3, 4)$ y $\vec v = (2, -1)$, calcula $\vec u \cdot \vec v$ y el ángulo que forman.`,
    steps: [
      { tex: String.raw`\vec u \cdot \vec v = 3 \cdot 2 + 4 \cdot (-1) = 2`, say: "Calculamos el producto escalar: componente por componente y sumamos." },
      { tex: String.raw`|\vec u| = 5 \qquad |\vec v| = \sqrt{5}`, say: "Calculamos los módulos." },
      { tex: String.raw`\cos\alpha = \frac{2}{5\sqrt{5}} \approx 0{,}179 \paso{Arcocoseno con la calculadora} \alpha \approx 79{,}7^{\circ}`, say: "Despejamos el coseno de la definición geométrica.", fig: { from: 0 } },
    ],
    answer: "u · v = 2; forman unos 79,7°",
    answerTex: String.raw`\vec u \cdot \vec v = 2 \qquad \alpha \approx 79{,}7^{\circ}`,
  },
  {
    title: "Ecuaciones de una recta",
    level: "basico",
    lesson: 5,
    statement: "Escribe las ecuaciones paramétricas, continua y general de la recta que pasa por $A(1, 2)$ con vector director $(3, 1)$.",
    steps: [
      { tex: String.raw`x = 1 + 3t \qquad y = 2 + t`, say: "Escribimos las paramétricas: el punto más t veces el vector." },
      { tex: String.raw`\frac{x - 1}{3} = \frac{y - 2}{1}`, say: "Despejamos t en las dos e igualamos para la continua." },
      { tex: String.raw`x - 3y + 5 = 0`, say: "Multiplicamos en cruz y lo pasamos todo a un lado para la general.", fig: { from: 0 } },
    ],
    answer: "x − 3y + 5 = 0",
    answerTex: String.raw`x - 3y + 5 = 0`,
  },
  {
    title: "Dividir un segmento en tres",
    level: "basico",
    lesson: 2,
    statement: String.raw`Halla los puntos que dividen el segmento de extremos $P(1,\ -3)$ y $Q(7,\ 6)$ en tres partes iguales.`,
    steps: [
      { tex: String.raw`\overrightarrow{PQ} = (6,\ 9) \;\Rightarrow\; \frac{1}{3}\overrightarrow{PQ} = (2,\ 3)`, say: "Calculamos el vector y tomamos su tercera parte." },
      { tex: String.raw`P + (2,\ 3) = (3,\ 0)`, say: "Avanzamos un tercio desde P." },
      { tex: String.raw`(3,\ 0) + (2,\ 3) = (5,\ 3)`, say: "Avanzamos otro tercio." },
    ],
    answer: "(3, 0) y (5, 3)",
  },
  {
    title: "Posición relativa",
    level: "medio",
    lesson: 6,
    statement: String.raw`Estudia la posición de estas rectas: $$r: 2x - y + 1 = 0 \qquad s: 4x - 2y + 5 = 0$$`,
    steps: [
      { tex: String.raw`\frac{2}{4} = \frac{-1}{-2} = \frac{1}{2}`, say: "Comparamos los coeficientes de x e y: son proporcionales, misma dirección." },
      { tex: String.raw`\frac{1}{5} \neq \frac{1}{2}`, say: "Comparamos los términos independientes: no lo son, así que son paralelas y no la misma recta.", fig: { from: 0 } },
    ],
    answer: "Son paralelas",
  },
  {
    title: "Distancia de un punto a una recta",
    level: "medio",
    lesson: 7,
    statement: "Calcula la distancia de $P(3, 1)$ a la recta $3x + 4y - 3 = 0$.",
    steps: [
      { tex: String.raw`d = \frac{|A x_0 + B y_0 + C|}{\sqrt{A^2 + B^2}}`, say: "Escribimos la fórmula de la distancia punto-recta." },
      { tex: String.raw`d = \frac{|9 + 4 - 3|}{\sqrt{9 + 16}} = \frac{10}{5} = 2`, say: "Sustituimos el punto en la ecuación.", fig: { from: 0 } },
    ],
    answer: "La distancia es 2",
  },
  {
    title: "El ángulo de las diagonales",
    level: "medio",
    lesson: 3,
    statement: String.raw`Calcula el ángulo agudo que forman las diagonales del rectángulo de vértices $A(1,\ 1)$, $B(5,\ 1)$, $C(5,\ 4)$ y $D(1,\ 4)$.`,
    steps: [
      { tex: String.raw`\overrightarrow{AC} = (4,\ 3) \qquad \overrightarrow{BD} = (-4,\ 3)`, say: "Calculamos los vectores de las diagonales." },
      { tex: String.raw`\cos\alpha = \frac{|-16 + 9|}{5 \cdot 5} = \frac{7}{25}`, say: "Producto escalar entre producto de módulos; el valor absoluto da el ángulo agudo." },
      { tex: String.raw`\alpha \approx 73{,}74^\circ`, say: "Sacamos el ángulo." },
    ],
    answer: "Unos 73,74°",
  },
  {
    title: "Dos rectas que se cortan",
    level: "medio",
    lesson: 6,
    statement: String.raw`Estudia la posición de $r: 2x - y + 1 = 0$ y $s: x + 3y - 10 = 0$; si se cortan, halla el punto y el ángulo.`,
    steps: [
      { tex: String.raw`\frac{2}{1} \neq \frac{-1}{3}`, say: "Los coeficientes no son proporcionales: las rectas se cortan." },
      { tex: String.raw`y = 2x + 1 \;\Rightarrow\; x + 6x + 3 - 10 = 0 \;\Rightarrow\; (1,\ 3)`, say: "Resolvemos el sistema por sustitución." },
      { tex: String.raw`\cos\alpha = \frac{|2 \cdot 1 + (-1) \cdot 3|}{\sqrt{5}\,\sqrt{10}} = \frac{1}{\sqrt{50}}`, say: "Usamos los vectores normales (2, −1) y (1, 3)." },
      { tex: String.raw`\alpha \approx 81{,}87^\circ`, say: "Sacamos el ángulo." },
    ],
    answer: "Se cortan en (1, 3) formando unos 81,87°",
  },
  {
    title: "Centro y radio de una circunferencia",
    level: "reto",
    lesson: 9,
    statement: "Halla el centro y el radio de la circunferencia $$x^2 + y^2 - 4x + 6y - 3 = 0$$",
    steps: [
      { tex: String.raw`(x^2 - 4x + 4) + (y^2 + 6y + 9) = 3 + 4 + 9`, say: "Completamos cuadrados en x y en y." },
      { tex: String.raw`(x - 2)^2 + (y + 3)^2 = 16`, say: "Escribimos la forma de la circunferencia." },
      { tex: String.raw`C(2,\ -3) \qquad r = 4`, say: "Leemos el centro, con el signo cambiado, y el radio, la raíz de 16.", fig: { from: 0 } },
    ],
    answer: "Centro (2, −3) y radio 4",
    answerTex: String.raw`C(2,\ -3) \qquad r = 4`,
  },
  {
    title: "Elementos de una elipse",
    level: "reto",
    lesson: 10,
    statement: String.raw`Para la elipse $$\frac{x^2}{25} + \frac{y^2}{9} = 1$$ halla sus semiejes, sus focos y su excentricidad.`,
    steps: [
      { tex: String.raw`a = 5 \qquad b = 3`, say: "Hacemos las raíces de los denominadores." },
      { tex: String.raw`c = \sqrt{a^2 - b^2} = \sqrt{16} = 4`, say: "Calculamos la distancia del centro a los focos.", fig: { from: 0 } },
      { tex: String.raw`F(\pm 4,\ 0) \qquad e = \frac{c}{a} = 0{,}8`, say: "Calculamos la excentricidad.", note: "Cuanto más cerca de 1, más alargada es la elipse." },
    ],
    answer: "a = 5, b = 3, focos (±4, 0) y e = 0,8",
    answerTex: String.raw`a = 5 \quad b = 3 \quad F(\pm 4,\ 0) \quad e = 0{,}8`,
  },
  {
    title: "Área con la distancia",
    level: "reto",
    lesson: 7,
    statement: String.raw`Calcula el área del triángulo de vértices $A(1,\ 1)$, $B(5,\ 4)$ y $C(2,\ 6)$.`,
    steps: [
      { tex: String.raw`|\overrightarrow{AB}| = |(4,\ 3)| = 5`, say: "Tomamos AB como base." },
      { tex: String.raw`AB: \ 3x - 4y + 1 = 0`, say: "Escribimos la recta AB con vector normal (3, −4)." },
      { tex: String.raw`h = d(C,\ AB) = \frac{|6 - 24 + 1|}{5} = \frac{17}{5}`, say: "La altura es la distancia de C a la recta AB." },
      { tex: String.raw`S = \frac{5 \cdot \frac{17}{5}}{2} = 8{,}5`, say: "Base por altura entre dos." },
    ],
    answer: "8,5 unidades cuadradas",
  },
];

function Flecha({ a, x, y, color, ox = 0, oy = 0 }: { a: Axes; x: number; y: number; color: string; ox?: number; oy?: number }) {
  const x1 = a.X(ox),
    y1 = a.Y(oy),
    x2 = a.X(ox + x),
    y2 = a.Y(oy + y);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2.8} />
      <path d={`M${x2},${y2} L${x2 - 12 * Math.cos(ang - 0.4)},${y2 - 12 * Math.sin(ang - 0.4)} L${x2 - 12 * Math.cos(ang + 0.4)},${y2 - 12 * Math.sin(ang + 0.4)} Z`} fill={color} />
    </g>
  );
}

const ellipsePts = (a: Axes, cx: number, cy: number, rx: number, ry: number, k = 1) =>
  Array.from({ length: 73 }, (_, i) => {
    const t = (2 * Math.PI * k * i) / 72;
    return `${a.X(cx + rx * Math.cos(t)).toFixed(1)},${a.Y(cy + ry * Math.sin(t)).toFixed(1)}`;
  }).join(" ");

function Vectores({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const au = Math.atan2(4, 3),
    av = Math.atan2(-1, 2);
  return (
    <Ejes x0={-3} x1={7} y0={-2} y1={5} label="Vectores u y v">
      {(a) => (
        <>
          <Flecha a={a} x={3} y={4} color={C.curve} />
          <Flecha a={a} x={2} y={-1} color={C.secant} />
          <text x={a.X(3) + 6} y={a.Y(4)} fontSize={15} fill={C.curve}>
            u
          </text>
          <text x={a.X(2) + 6} y={a.Y(-1) + 4} fontSize={15} fill={C.secant}>
            v
          </text>
          <path
            d={`M${a.X(Math.cos(av))},${a.Y(Math.sin(av))} A${a.X(1) - a.X(0)},${a.Y(0) - a.Y(1)} 0 0 0 ${a.X(Math.cos(av + (au - av) * k))},${a.Y(Math.sin(av + (au - av) * k))}`}
            fill="none"
            stroke={C.derivative}
            strokeWidth={2}
          />
          <Show at={3} beat={beat}>
            <text x={a.X(1.2)} y={a.Y(0.6)} fontSize={14} fill={C.derivative}>
              79,7°
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Recta({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-6} x1={6} y0={-1} y1={5} label="Recta por A con vector (3, 1)" step={2}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => (x + 5) / 3} from={-6} to={6} k={k} />
          <Flecha a={a} x={3} y={1} ox={1} oy={2} color={C.secant} />
          <Dot a={a} x={1} y={2} label="A" />
        </>
      )}
    </Ejes>
  );
}

function Paralelas({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-4} x1={3} y0={-3} y1={4} label="Dos rectas paralelas">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 * x + 1} from={-4} to={3} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 2 * x + 2.5} from={-4} to={3} k={k} color={C.secant} />
        </>
      )}
    </Ejes>
  );
}

function Distancia({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  // Pie de la perpendicular desde P(3, 1) a 3x + 4y − 3 = 0.
  const t = (3 * 3 + 4 * 1 - 3) / 25;
  const H = [3 - 3 * t, 1 - 4 * t];
  return (
    <Ejes x0={-2} x1={5} y0={-2} y1={3} label="Distancia de P a la recta">
      {(a) => (
        <>
          <Curve a={a} f={(x) => (3 - 3 * x) / 4} from={-2} to={5} color={C.curve} />
          <line x1={a.X(3)} y1={a.Y(1)} x2={a.X(3 + (H[0]! - 3) * k)} y2={a.Y(1 + (H[1]! - 1) * k)} stroke={C.derivative} strokeWidth={2.6} strokeDasharray="6 4" />
          <Dot a={a} x={3} y={1} label="P" />
          <Show at={2} beat={beat}>
            <text x={a.X(2.3)} y={a.Y(0.6)} fontSize={15} fill={C.derivative}>
              2
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Circunferencia({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={-5} x1={9} y0={-8} y1={2} label="Circunferencia de centro (2, −3) y radio 4" step={2}>
      {(a) => (
        <>
          <polyline points={ellipsePts(a, 2, -3, 4, 4, k)} fill="none" stroke={C.curve} strokeWidth={2.6} />
          <Dot a={a} x={2} y={-3} color={C.derivative} label="C" />
          <Show at={3} beat={beat}>
            <line x1={a.X(2)} y1={a.Y(-3)} x2={a.X(6)} y2={a.Y(-3)} stroke={C.secant} strokeWidth={2} />
            <text x={a.X(4)} y={a.Y(-3) - 8} textAnchor="middle" fontSize={14} fill={C.secant}>
              4
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Elipse({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-6} x1={6} y0={-4} y1={4} label="Elipse de semiejes 5 y 3" step={2}>
      {(a) => (
        <>
          <polyline points={ellipsePts(a, 0, 0, 5, 3)} fill="none" stroke={C.curve} strokeWidth={2.6} />
          <g opacity={k}>
            <Dot a={a} x={4} y={0} color={C.derivative} label="F" />
            <Dot a={a} x={-4} y={0} color={C.derivative} label="F'" />
            <line x1={a.X(0)} y1={a.Y(3)} x2={a.X(4)} y2={a.Y(0)} stroke={C.secant} strokeDasharray="5 4" />
            <text x={a.X(2.2)} y={a.Y(1.8)} fontSize={14} fill={C.secant}>
              a = 5
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Vectores,
  Recta,
  null,
  Paralelas,
  Distancia,
  null,
  null,
  Circunferencia,
  Elipse,
  null,
];

export default function GeometriaEjercicios() {
  return <ExerciseNotebook id="e1b-geometria" title="Geometría" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as GEOMETRIA1B_EJERCICIOS };
