"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 07 Sistemas de ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "¿Es solución?",
    level: "basico",
    lesson: 2,
    statement: String.raw`¿Es $x = 3$, $y = 1$ solución de este sistema? $$\begin{cases} x + y = 4 \\ 2x - y = 5 \end{cases}$$`,
    steps: [
      { tex: String.raw`3 + 1 = 4`, say: "Sustituimos en la primera ecuación: se cumple." },
      { tex: String.raw`2 \cdot 3 - 1 = 5`, say: "Sustituimos en la segunda: también se cumple." },
      { say: "Concluimos que es solución: el punto (3, 1) está en las dos rectas.", fig: { from: 0 } },
    ],
    answer: "Sí, es la solución del sistema",
  },
  {
    title: "Método de sustitución",
    level: "basico",
    lesson: 3,
    statement: String.raw`Resuelve el sistema: $$\begin{cases} x + y = 10 \\ x - y = 2 \end{cases}$$`,
    steps: [
      { tex: String.raw`y = 10 - x`, say: "Despejamos la y de la primera ecuación." },
      { tex: String.raw`x - (10 - x) = 2`, say: "La sustituimos en la segunda: queda una ecuación con una sola incógnita." },
      { tex: String.raw`2x - 10 = 2 \quad 2x = 12 \quad x = 6`, say: "Resolvemos la ecuación." },
      { tex: String.raw`y = 10 - 6 = 4`, say: "Calculamos la y con la expresión despejada.", fig: { from: 0 } },
    ],
    answer: "x = 6, y = 4",
    answerTex: String.raw`x = 6,\ y = 4`,
  },
  {
    title: "Suma y diferencia",
    level: "basico",
    lesson: 4,
    statement: "La suma de dos números es 63 y su diferencia, 11. ¿Qué números son?",
    steps: [
      { tex: String.raw`x + y = 63 \qquad x - y = 11`, say: "Llamamos x al mayor e y al menor, y escribimos las dos condiciones." },
      { tex: String.raw`x = 11 + y`, say: "Despejamos x en la segunda ecuación." },
      { tex: String.raw`11 + y + y = 63 \;\Rightarrow\; 2y = 52 \;\Rightarrow\; y = 26`, say: "Sustituimos en la primera y despejamos y." },
      { tex: String.raw`x = 11 + 26 = 37`, say: "Volvemos a la x despejada." },
    ],
    answer: "Son 37 y 26",
  },
  {
    title: "Sustitución con coeficientes",
    level: "medio",
    lesson: 3,
    statement: String.raw`Resuelve el sistema: $$\begin{cases} 2x + y = 7 \\ 3x - 2y = 0 \end{cases}$$`,
    steps: [
      { tex: String.raw`y = 7 - 2x`, say: "Despejamos la y de la primera, que no lleva coeficiente." },
      { tex: String.raw`3x - 2\,(7 - 2x) = 0`, say: "Sustituimos en la segunda." },
      { tex: String.raw`3x - 14 + 4x = 0 \quad 7x = 14 \quad x = 2`, say: "Quitamos el paréntesis y despejamos." },
      { tex: String.raw`y = 7 - 2 \cdot 2 = 3`, say: "Calculamos la y.", fig: { from: 0 } },
    ],
    answer: "x = 2, y = 3",
    answerTex: String.raw`x = 2,\ y = 3`,
  },
  {
    title: "Infinitas soluciones de una ecuación",
    level: "medio",
    lesson: 1,
    statement: "Busca tres soluciones de la ecuación $x + 2y = 8$ y represéntalas.",
    steps: [
      { tex: String.raw`y = \frac{8 - x}{2}`, say: "Despejamos la y para dar valores a la x." },
      { tex: String.raw`x = 0 \to y = 4 \qquad x = 2 \to y = 3 \qquad x = 4 \to y = 2`, say: "Elegimos valores pares de x para que salgan enteros." },
      { say: "Dibujamos los puntos: están alineados, y todas las soluciones forman una recta.", fig: { from: 0 } },
    ],
    answer: "Por ejemplo, (0, 4), (2, 3) y (4, 2); hay infinitas",
  },
  {
    title: "Si él le diera dinero",
    level: "medio",
    lesson: 4,
    statement: "Entre Alejandro y Palmira tienen 15 €. Si él le diera a ella 1,50 €, ella tendría el doble que él. ¿Cuánto tiene cada uno?",
    steps: [
      { tex: String.raw`x + y = 15`, say: "Llamamos x al dinero de Alejandro e y al de Palmira." },
      { tex: String.raw`y + 1{,}5 = 2\,(x - 1{,}5)`, say: "Después del regalo, él tiene x − 1,5 y ella, y + 1,5, que es el doble." },
      { tex: String.raw`y = 2x - 4{,}5`, say: "Quitamos el paréntesis y despejamos y." },
      { tex: String.raw`x + 2x - 4{,}5 = 15 \;\Rightarrow\; 3x = 19{,}5 \;\Rightarrow\; x = 6{,}5`, say: "Sustituimos en la primera ecuación." },
      { tex: String.raw`y = 15 - 6{,}5 = 8{,}5`, say: "Calculamos lo de Palmira." },
    ],
    answer: "Alejandro tiene 6,50 € y Palmira 8,50 €",
  },
  {
    title: "Cristina y su prima",
    level: "medio",
    lesson: 4,
    statement: "Cristina tiene el triple de edad que su prima María, pero dentro de diez años solo tendrá el doble. ¿Qué edad tiene cada una?",
    steps: [
      { tex: String.raw`x = 3y`, say: "Llamamos x a la edad de Cristina e y a la de María. Hoy: el triple." },
      { tex: String.raw`x + 10 = 2\,(y + 10)`, say: "Dentro de 10 años las dos tienen 10 más, y Cristina tiene el doble." },
      { tex: String.raw`3y + 10 = 2y + 20 \;\Rightarrow\; y = 10`, say: "Sustituimos x por 3y y despejamos." },
      { tex: String.raw`x = 3 \cdot 10 = 30`, say: "Calculamos la edad de Cristina." },
    ],
    answer: "Cristina tiene 30 años y María 10",
  },
  {
    title: "La alambrada de la parcela",
    level: "medio",
    lesson: 4,
    statement: "Para cercar una parcela rectangular, 25 m más larga que ancha, se han necesitado 210 m de alambrada. ¿Cuánto mide la parcela?",
    steps: [
      { tex: String.raw`x - y = 25 \qquad 2x + 2y = 210`, say: "Llamamos x al largo e y al ancho. La alambrada es el perímetro." },
      { tex: String.raw`x + y = 105`, say: "Dividimos la segunda ecuación entre 2: medio perímetro." },
      { tex: String.raw`2x = 130 \;\Rightarrow\; x = 65`, say: "Sumamos las dos ecuaciones: la y se va." },
      { tex: String.raw`y = 105 - 65 = 40`, say: "Calculamos el ancho." },
    ],
    answer: "Mide 65 m de largo y 40 m de ancho",
  },
  {
    title: "Gallinas y conejos",
    level: "reto",
    lesson: 4,
    statement: <p>En una granja hay gallinas y conejos. En total se cuentan 30 cabezas y 80 patas. ¿Cuántos animales hay de cada tipo?</p>,
    steps: [
      { tex: String.raw`x + y = 30`, say: "Llamamos x a las gallinas e y a los conejos, y contamos cabezas." },
      { tex: String.raw`2x + 4y = 80`, say: "Contamos patas: las gallinas tienen 2 y los conejos, 4." },
      { tex: String.raw`2\,(30 - y) + 4y = 80`, say: "Despejamos x = 30 − y y la sustituimos." },
      { tex: String.raw`60 + 2y = 80 \quad y = 10 \quad x = 20`, say: "Resolvemos y calculamos la x.", fig: { from: 0 } },
    ],
    answer: "Hay 20 gallinas y 10 conejos",
  },
  {
    title: "Las entradas del cine",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        3 adultos y 2 niños pagan 31 € en el cine. 2 adultos y 4 niños pagan 30 €. ¿Cuánto cuesta cada entrada?
      </p>
    ),
    steps: [
      { tex: String.raw`3a + 2n = 31 \qquad 2a + 4n = 30`, say: "Llamamos a al precio de adulto y n al de niño, y planteamos el sistema." },
      { tex: String.raw`a + 2n = 15 \paso{Resto 2n a los dos miembros} a = 15 - 2n`, say: "Dividimos la segunda entre 2 y despejamos a." },
      { tex: String.raw`3\,(15 - 2n) + 2n = 31 \paso{Quito el paréntesis y junto las n: −6n + 2n = −4n} 45 - 4n = 31`, say: "Sustituimos en la primera." },
      { tex: String.raw`4n = 14 \quad n = 3{,}5 \quad a = 15 - 7 = 8`, say: "Resolvemos." },
      { tex: String.raw`3 \cdot 8 + 2 \cdot 3{,}5 = 31`, say: "Comprobamos con la primera ecuación." },
    ],
    answer: "Adulto, 8 €; niño, 3,50 €",
  },
  {
    title: "Cafés y tostadas",
    level: "reto",
    lesson: 4,
    statement: "Ayer pagamos 3 € por dos cafés y una tostada. Hoy nos han cobrado 6,30 € por tres cafés y tres tostadas. ¿Cuánto cuesta un café? ¿Y una tostada?",
    steps: [
      { tex: String.raw`2c + t = 3 \qquad 3c + 3t = 6{,}30`, say: "Llamamos c al precio del café y t al de la tostada." },
      { tex: String.raw`c + t = 2{,}10`, say: "Dividimos la segunda entre 3: un café y una tostada cuestan 2,10 €." },
      { tex: String.raw`(2c + t) - (c + t) = 3 - 2{,}10 \;\Rightarrow\; c = 0{,}90`, say: "Restamos las dos ecuaciones: la tostada desaparece." },
      { tex: String.raw`t = 2{,}10 - 0{,}90 = 1{,}20`, say: "Calculamos la tostada." },
    ],
    answer: "Café 0,90 € y tostada 1,20 €",
  },
];

type Recta = { a: number; b: number; c: number; color: string };

/** Ejes con dos rectas ax + by = c que se trazan y su punto de corte. */
function Plano({
  beat,
  rectas,
  corte,
  max = 10,
  draw = 1,
  puntos = [],
}: {
  beat: number;
  rectas: Recta[];
  corte?: [number, number];
  max?: number;
  draw?: number;
  puntos?: [number, number][];
}) {
  const k = useTween(beat >= draw ? 1 : 0, beat, 1600);
  const u = 260 / max,
    ox = 150,
    oy = 290;
  const X = (v: number) => ox + v * u,
    Y = (v: number) => oy - v * u;
  const seg = ({ a, b, c }: Recta): [number, number, number, number] => {
    // Corta la recta con el cuadrado [0, max] × [0, max].
    const pts: [number, number][] = [];
    for (const x of [0, max]) if (b !== 0) pts.push([x, (c - a * x) / b]);
    for (const y of [0, max]) if (a !== 0) pts.push([(c - b * y) / a, y]);
    const inside = pts.filter(([x, y]) => x >= -1e-9 && x <= max + 1e-9 && y >= -1e-9 && y <= max + 1e-9);
    inside.sort((m, n) => m[0] - n[0] || m[1] - n[1]);
    const p = inside[0]!,
      q = inside[inside.length - 1]!;
    return [p[0], p[1], q[0], q[1]];
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 310" role="img" aria-label="Rectas en los ejes de coordenadas">
      {Array.from({ length: max + 1 }, (_, i) => (
        <g key={i}>
          <line x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(max)} stroke={C.muted} strokeOpacity={0.2} />
          <line x1={X(0)} x2={X(max)} y1={Y(i)} y2={Y(i)} stroke={C.muted} strokeOpacity={0.2} />
          {i > 0 && i % 2 === 0 && (
            <>
              <text x={X(i)} y={oy + 16} textAnchor="middle" fontSize={12} fill={C.muted}>
                {i}
              </text>
              <text x={ox - 8} y={Y(i) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                {i}
              </text>
            </>
          )}
        </g>
      ))}
      <line x1={X(0)} x2={X(max) + 10} y1={oy} y2={oy} stroke={C.ink} strokeWidth={1.6} />
      <line x1={ox} x2={ox} y1={oy} y2={Y(max) - 10} stroke={C.ink} strokeWidth={1.6} />
      {rectas.map((r, i) => {
        const [x1, y1, x2, y2] = seg(r);
        return (
          <line
            key={i}
            x1={X(x1)}
            y1={Y(y1)}
            x2={X(x1 + (x2 - x1) * k)}
            y2={Y(y1 + (y2 - y1) * k)}
            stroke={r.color}
            strokeWidth={2.6}
            strokeLinecap="round"
          />
        );
      })}
      {puntos.map(([x, y], i) => (
        <circle key={i} cx={X(x)} cy={Y(y)} r={6} fill={C.point} stroke="#fffef7" strokeWidth={2} />
      ))}
      {corte && (
        <Show at={draw} beat={beat}>
          <circle cx={X(corte[0])} cy={Y(corte[1])} r={7} fill={C.derivative} stroke="#fffef7" strokeWidth={2} />
          <text x={X(corte[0]) + 12} y={Y(corte[1]) - 10} fontSize={17} fill={C.derivative}>
            ({corte[0]}, {corte[1]})
          </text>
        </Show>
      )}
    </svg>
  );
}

const Solucion: ExerciseFigure = ({ beat }) => (
  <Plano
    beat={beat}
    draw={3}
    max={6}
    rectas={[
      { a: 1, b: 1, c: 4, color: C.curve },
      { a: 2, b: -1, c: 5, color: C.tangent },
    ]}
    corte={[3, 1]}
  />
);

const Sustitucion: ExerciseFigure = ({ beat }) => (
  <Plano
    beat={beat}
    draw={4}
    rectas={[
      { a: 1, b: 1, c: 10, color: C.curve },
      { a: 1, b: -1, c: 2, color: C.tangent },
    ]}
    corte={[6, 4]}
  />
);

const Coeficientes: ExerciseFigure = ({ beat }) => (
  <Plano
    beat={beat}
    draw={4}
    max={6}
    rectas={[
      { a: 2, b: 1, c: 7, color: C.curve },
      { a: 3, b: -2, c: 0, color: C.tangent },
    ]}
    corte={[2, 3]}
  />
);

const Infinitas: ExerciseFigure = ({ beat }) => (
  <Plano
    beat={beat}
    draw={3}
    max={8}
    rectas={[{ a: 1, b: 2, c: 8, color: C.curve }]}
    puntos={[
      [0, 4],
      [2, 3],
      [4, 2],
    ]}
  />
);

/** Gallinas y conejos: 20 cabezas de un color y 10 de otro, con sus patas. */
function Granja({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 4 ? 30 : 0, beat, 1800));
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="20 gallinas y 10 conejos">
      {Array.from({ length: n }, (_, i) => {
        const gallina = i < 20;
        const x = 40 + (i % 10) * 42,
          y = 40 + Math.floor(i / 10) * 64;
        const color = gallina ? C.secant : C.point;
        const legs = gallina ? 2 : 4;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={12} fill={`${color}55`} stroke={color} strokeWidth={1.6} />
            {Array.from({ length: legs }, (_, l) => {
              const lx = x - (legs - 1) * 4 + l * 8;
              return <line key={l} x1={lx} x2={lx} y1={y + 12} y2={y + 26} stroke={color} strokeWidth={2} />;
            })}
          </g>
        );
      })}
      <Show at={4} beat={beat}>
        <text x={40} y={236} fontSize={17} fill={C.secant}>
          20 gallinas; 40 patas
        </text>
        <text x={270} y={236} fontSize={17} fill={C.point}>
          10 conejos; 40 patas
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Solucion,
  Sustitucion,
  null,
  Coeficientes,
  Infinitas,
  null,
  null,
  null,
  Granja,
  null,
  null,
];

export default function SistemasEjercicios() {
  return (
    <ExerciseNotebook id="e2e-sistemas" title="Sistemas de ecuaciones" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as SISTEMAS2_EJERCICIOS };
