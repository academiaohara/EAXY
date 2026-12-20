"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

import { hsub } from "../../svg-sub";
/** 4.º ESO · 05 Expresiones algebraicas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Grado y valor numérico",
    level: "basico",
    lesson: 1,
    statement: "Del monomio $-3x^2y^3$, di el coeficiente y el grado, y calcula su valor para $x = -1$, $y = 2$.",
    steps: [
      { tex: String.raw`\text{coeficiente} = -3 \qquad \text{grado} = 2 + 3 = 5`, say: "Leemos el coeficiente y sumamos los exponentes de las letras para el grado." },
      { tex: String.raw`-3 \cdot (-1)^2 \cdot 2^3`, say: "Sustituimos cada letra, con paréntesis." },
      { tex: String.raw`-3 \cdot 1 \cdot 8 = -24`, say: "Operamos." },
    ],
    answer: "Coeficiente −3, grado 5 y valor −24",
  },
  {
    title: "Operar monomios",
    level: "basico",
    lesson: 2,
    statement: String.raw`Calcula: $$(6x^3y) \cdot (-2xy^2) \qquad (12x^5) : (4x^2)$$`,
    steps: [
      { tex: String.raw`6 \cdot (-2) \cdot x^{3+1} \cdot y^{1+2} = -12x^4y^3`, say: "Multiplicamos coeficiente por coeficiente y sumamos los exponentes de cada letra." },
      { tex: String.raw`\frac{12}{4}\,x^{5-2} = 3x^3`, say: "Dividimos los coeficientes y restamos los exponentes." },
    ],
    answer: "−12x⁴y³ y 3x³",
    answerTex: String.raw`-12x^4y^3 \qquad 3x^3`,
  },
  {
    title: "El ortoedro",
    level: "basico",
    lesson: 3,
    statement: String.raw`Un ortoedro mide $x$, $2x$ y 5 cm. Escribe con polinomios su volumen y su área total.`,
    steps: [
      { tex: String.raw`V = x \cdot 2x \cdot 5 = 10x^3`, say: "Multiplicamos las tres dimensiones: los números por un lado y las x por otro." },
      { tex: String.raw`A = 2\,(x \cdot 2x + x \cdot 5 + 2x \cdot 5)`, say: "El ortoedro tiene tres parejas de caras iguales." },
      { tex: String.raw`A = 2\,(2x^2 + 5x + 10x) = 4x^2 + 30x`, say: "Reducimos dentro del paréntesis y multiplicamos por 2." },
    ],
    answer: "V = 10x³ cm³; A = 4x² + 30x cm²",
    answerTex: String.raw`V = 10x^3 \qquad A = 4x^2 + 30x`,
  },
  {
    title: "Diferencia de dos cuadrados",
    level: "basico",
    lesson: 8,
    statement: String.raw`Expresa y simplifica la diferencia de áreas entre un cuadrado de lado $x + 3$ y otro de lado $x$.`,
    steps: [
      { tex: String.raw`(x + 3)^2 - x^2`, say: "Escribimos las dos áreas y las restamos." },
      { tex: String.raw`x^2 + 6x + 9 - x^2`, say: "Desarrollamos el cuadrado de una suma." },
      { tex: String.raw`6x + 9`, say: "Los x² se anulan." },
    ],
    answer: "6x + 9",
    answerTex: String.raw`6x + 9`,
  },
  {
    title: "Restar polinomios",
    level: "medio",
    lesson: 4,
    statement: String.raw`Con $$P(x) = 2x^3 - x + 4 \qquad Q(x) = x^3 + 3x^2 - 5x + 1$$ calcula $P(x) - Q(x)$.`,
    steps: [
      { tex: String.raw`2x^3 - x + 4 - x^3 - 3x^2 + 5x - 1`, say: "Cambiamos el signo de todos los términos de Q: restar es sumar el opuesto." },
      { tex: String.raw`(2x^3 - x^3) - 3x^2 + (-x + 5x) + (4 - 1)`, say: "Agrupamos por grados." },
      { tex: String.raw`x^3 - 3x^2 + 4x + 3`, say: "Reducimos." },
    ],
    answer: "P(x) − Q(x) = x³ − 3x² + 4x + 3",
    answerTex: String.raw`P(x) - Q(x) = x^3 - 3x^2 + 4x + 3`,
  },
  {
    title: "Producto de polinomios",
    level: "medio",
    lesson: 5,
    statement: String.raw`Calcula: $$(2x - 1) \cdot (x^2 + 3x - 2)$$`,
    steps: [
      { say: "Organizamos el producto en una tabla: cada casilla es un producto." },
      { tex: String.raw`2x^3 + 6x^2 - 4x \qquad -x^2 - 3x + 2`, say: "Rellenamos la primera fila con 2x y la segunda con −1." },
      { tex: String.raw`2x^3 + 5x^2 - 7x + 2`, say: "Juntamos los términos de igual grado: las diagonales.", fig: { from: 0 } },
    ],
    answer: "2x³ + 5x² − 7x + 2",
    answerTex: String.raw`(2x - 1)(x^2 + 3x - 2) = 2x^3 + 5x^2 - 7x + 2`,
  },
  {
    title: "Quitar denominadores",
    level: "medio",
    lesson: 7,
    statement: String.raw`Multiplica por el mínimo común múltiplo de los denominadores y simplifica: $$\frac{x + 1}{2} + \frac{x - 3}{5}$$`,
    steps: [
      { tex: String.raw`\text{m.c.m.}(2,\,5) = 10`, say: "Buscamos el mínimo común múltiplo." },
      { tex: String.raw`10 \cdot \frac{x + 1}{2} + 10 \cdot \frac{x - 3}{5} = 5\,(x + 1) + 2\,(x - 3)`, say: "Multiplicamos cada fracción por 10: se van los denominadores." },
      { tex: String.raw`5x + 5 + 2x - 6 = 7x - 1`, say: "Quitamos paréntesis y reducimos." },
    ],
    answer: "7x − 1",
    answerTex: String.raw`7x - 1`,
  },
  {
    title: "El jardín de 70 m de perímetro",
    level: "medio",
    lesson: 8,
    statement: String.raw`Un jardín rectangular tiene 70 m de perímetro y $x$ metros de base. Expresa su superficie.`,
    steps: [
      { tex: String.raw`2x + 2h = 70 \;\Rightarrow\; h = 35 - x`, say: "Despejamos la altura del perímetro: base más altura son 35." },
      { tex: String.raw`A = x\,(35 - x)`, say: "Multiplicamos base por altura." },
      { tex: String.raw`A = 35x - x^2`, say: "Quitamos el paréntesis." },
    ],
    answer: "A = 35x − x² m²",
    answerTex: String.raw`A = 35x - x^2`,
  },
  {
    title: "Sacar factor común",
    level: "reto",
    lesson: 6,
    statement: "Saca factor común: $$8x^3y - 12x^2y^2 + 4x^2y$$",
    steps: [
      { tex: String.raw`\text{m.c.d.}(8,\,12,\,4) = 4`, say: "Sacamos el m.c.d. de los coeficientes." },
      { tex: String.raw`x^2 \qquad y`, say: "Tomamos de cada letra la menor potencia que aparece en todos los términos." },
      { tex: String.raw`4x^2y\,(2x - 3y + 1)`, say: "Dividimos cada término entre 4x²y.", note: "No hay que olvidar el 1 que deja el último término." },
    ],
    answer: "4x²y(2x − 3y + 1)",
    answerTex: String.raw`8x^3y - 12x^2y^2 + 4x^2y = 4x^2y\,(2x - 3y + 1)`,
  },
  {
    title: "El camino del jardín",
    level: "reto",
    lesson: 8,
    statement: "Un jardín cuadrado de lado $x$ metros está rodeado por un camino de 1 m de ancho. Expresa el área del camino.",
    datos: true,
    steps: [
      { tex: String.raw`(x + 2)^2`, say: "Escribimos el lado del cuadrado grande: x + 2, un metro por cada lado." },
      { tex: String.raw`(x + 2)^2 - x^2 = x^2 + 4x + 4 - x^2`, say: "Restamos el jardín al cuadrado grande.", fig: { from: 0 } },
      { tex: String.raw`4x + 4`, say: "Reducimos: queda una expresión de primer grado." },
    ],
    answer: "El camino ocupa 4x + 4 m²",
    answerTex: String.raw`A = 4x + 4`,
  },
  {
    title: "Opera y factoriza",
    level: "reto",
    lesson: 8,
    statement: String.raw`Opera, simplifica y factoriza: $$(x - 3)(x + 3) + (x - 4)(x + 4) - 25$$`,
    steps: [
      { tex: String.raw`(x - 3)(x + 3) = x^2 - 9 \qquad (x - 4)(x + 4) = x^2 - 16`, say: "Las dos son sumas por diferencias: cuadrado menos cuadrado." },
      { tex: String.raw`x^2 - 9 + x^2 - 16 - 25 = 2x^2 - 50`, say: "Juntamos términos semejantes." },
      { tex: String.raw`2x^2 - 50 = 2\,(x^2 - 25) = 2\,(x - 5)(x + 5)`, say: "Sacamos factor común 2 y reconocemos otra suma por diferencia." },
    ],
    answer: "2x² − 50 = 2(x − 5)(x + 5)",
    answerTex: String.raw`2\,(x - 5)(x + 5)`,
  },
];

function Tabla({ beat }: { beat: number }) {
  const cols = ["x²", "+3x", "−2"];
  const rows = ["2x", "−1"];
  const cells = [
    ["2x³", "6x²", "−4x"],
    ["−x²", "−3x", "+2"],
  ];
  const tint = (r: number, c: number) => [C.curve, C.secant, C.tangent, C.point][r + c]!;
  const w = 100,
    h = 60,
    x0 = 120,
    y0 = 60;
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Tabla para multiplicar polinomios">
      {cols.map((t, c) => (
        <text key={t} x={x0 + c * w + w / 2} y={y0 - 14} textAnchor="middle" fontSize={20} fill={C.ink}>
          {t}
        </text>
      ))}
      {rows.map((t, r) => (
        <text key={t} x={x0 - 14} y={y0 + r * h + h / 2 + 7} textAnchor="end" fontSize={20} fill={C.ink}>
          {t}
        </text>
      ))}
      {cells.map((row, r) =>
        row.map((t, c) => (
          <g key={`${r}${c}`}>
            <rect x={x0 + c * w} y={y0 + r * h} width={w} height={h} fill={beat >= 3 ? `${tint(r, c)}33` : "#fffef7"} stroke={C.ink} strokeWidth={1.6} />
            <Show at={2} beat={beat}>
              <text x={x0 + c * w + w / 2} y={y0 + r * h + h / 2 + 7} textAnchor="middle" fontSize={20} fill={beat >= 3 ? tint(r, c) : C.curve}>
                {t}
              </text>
            </Show>
          </g>
        )),
      )}
    </svg>
  );
}

function Jardin({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const X = 150,
    m = 34,
    x0 = 130,
    y0 = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Jardín cuadrado con un camino alrededor">
      <rect x={x0} y={y0} width={X + 2 * m} height={X + 2 * m} fill={`${C.secant}${k > 0 ? "55" : "22"}`} stroke={C.secant} strokeWidth={2} />
      <rect x={x0 + m} y={y0 + m} width={X} height={X} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={2} />
      <text x={x0 + m + X / 2} y={y0 + m + X / 2 + 6} textAnchor="middle" fontSize={18} fill={C.tangent}>
        {hsub("x²")}
      </text>
      <text x={x0 + m + X / 2} y={y0 + m + X + 20} textAnchor="middle" fontSize={15} fill={C.tangent}>
        x
      </text>
      <text x={x0 + m / 2} y={y0 + X + 2 * m + 20} textAnchor="middle" fontSize={14} fill={C.secant}>
        1
      </text>
      <text x={x0 + X + 2 * m + 12} y={y0 + (X + 2 * m) / 2 + 6} fontSize={15} fill={C.secant}>
        x + 2
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  null,
  null,
  Tabla,
  null,
  null,
  null,
  Jardin,
  null,
];

export default function ExpresionesEjercicios() {
  return (
    <ExerciseNotebook id="e4e-expresiones" title="Expresiones algebraicas" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as EXPRESIONES4_EJERCICIOS };
