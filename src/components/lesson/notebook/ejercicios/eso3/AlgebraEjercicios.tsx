"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 3.º ESO · 04 El lenguaje algebraico: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Números consecutivos",
    level: "basico",
    lesson: 1,
    statement: <p>Expresa la suma de tres números consecutivos y simplifícala.</p>,
    steps: [
      { tex: String.raw`x \qquad x + 1 \qquad x + 2`, say: "Llamamos x al primero y sumamos 1 para cada uno de los siguientes." },
      { tex: String.raw`x + (x + 1) + (x + 2)`, say: "Sumamos los tres." },
      { tex: String.raw`3x + 3 = 3\,(x + 1)`, say: "Sacamos factor común: siempre sale el triple del número del medio." },
    ],
    answer: "3x + 3, el triple del número central",
    answerTex: String.raw`x + (x + 1) + (x + 2) = 3x + 3`,
  },
  {
    title: "Cuadrado de una suma",
    level: "basico",
    lesson: 6,
    statement: "Desarrolla: $$(x + 3)^2$$",
    steps: [
      { tex: String.raw`(a + b)^2 = a^2 + 2ab + b^2`, say: "Escribimos la identidad: cuadrado del primero, más el doble del primero por el segundo, más el cuadrado del segundo." },
      { tex: String.raw`(x + 3)^2 = x^2 + 2 \cdot x \cdot 3 + 3^2`, say: "Sustituimos a por x y b por 3." },
      { tex: String.raw`x^2 + 6x + 9`, say: "Operamos.", note: "En el dibujo: un cuadrado grande, dos rectángulos iguales y un cuadrado pequeño.", fig: { from: 0 } },
    ],
    answer: "(x + 3)² = x² + 6x + 9",
    answerTex: String.raw`(x + 3)^2 = x^2 + 6x + 9`,
  },
  {
    title: "Lo que queda en el depósito",
    level: "basico",
    lesson: 1,
    statement: String.raw`Un depósito tiene $x$ litros. Sacamos $\frac{2}{5}$ de su contenido y otros 20 litros. Escribe lo que queda.`,
    steps: [
      { tex: String.raw`\frac{2}{5}\,x`, say: "Escribimos lo que sacamos la primera vez: dos quintos de x." },
      { tex: String.raw`x - \frac{2}{5}\,x - 20`, say: "Restamos al contenido las dos cosas que sacamos." },
      { tex: String.raw`\frac{3}{5}\,x - 20`, say: "Juntamos los términos con x: un entero menos dos quintos son tres quintos." },
    ],
    answer: "Quedan 3/5 x − 20 litros",
    answerTex: String.raw`\frac{3}{5}\,x - 20`,
  },
  {
    title: "Dos camisetas rebajadas",
    level: "basico",
    lesson: 1,
    statement: "Dos camisetas tenían el mismo precio, $x$. Una está rebajada un 15 % y la otra, un 20 %. Escribe lo que pagamos por las dos.",
    steps: [
      { tex: String.raw`0{,}85\,x`, say: "Con un 15 % de rebaja pagamos el 85 % del precio." },
      { tex: String.raw`0{,}80\,x`, say: "Con un 20 % de rebaja pagamos el 80 %." },
      { tex: String.raw`0{,}85\,x + 0{,}80\,x = 1{,}65\,x`, say: "Sumamos las dos camisetas." },
    ],
    answer: "Pagamos 1,65x",
    answerTex: String.raw`1{,}65\,x`,
  },
  {
    title: "Factor común con tres términos",
    level: "basico",
    lesson: 5,
    statement: "Extrae factor común: $$12x^3 - 8x^2 - 4x$$",
    steps: [
      { tex: String.raw`\text{m.c.d.}(12,\,8,\,4) = 4`, say: "Buscamos el mayor número que divide a los tres coeficientes." },
      { tex: String.raw`x^3,\ x^2,\ x \;\Rightarrow\; x`, say: "Buscamos la x con el menor exponente: está en los tres términos." },
      { tex: String.raw`12x^3 - 8x^2 - 4x = 4x\,(3x^2 - 2x - 1)`, say: "Dividimos cada término entre 4x y lo escribimos dentro del paréntesis." },
    ],
    answer: "4x(3x² − 2x − 1)",
    answerTex: String.raw`4x\,(3x^2 - 2x - 1)`,
  },
  {
    title: "Cuadrado de una diferencia",
    level: "medio",
    lesson: 6,
    statement: "Desarrolla: $$(2x - 5)^2$$",
    steps: [
      { tex: String.raw`(a - b)^2 = a^2 - 2ab + b^2`, say: "Escribimos la identidad: como la de la suma, pero el doble producto resta." },
      { tex: String.raw`(2x)^2 - 2 \cdot 2x \cdot 5 + 5^2`, say: "Sustituimos a por 2x, entero.", note: { q: "¿Por qué 4x² y no 2x²?", a: "El cuadrado afecta a todo el término: (2x)² = 2x · 2x = 4x²." } },
      { tex: String.raw`4x^2 - 20x + 25`, say: "Operamos cada término." },
    ],
    answer: "(2x − 5)² = 4x² − 20x + 25",
    answerTex: String.raw`(2x - 5)^2 = 4x^2 - 20x + 25`,
  },
  {
    title: "Suma por diferencia",
    level: "medio",
    lesson: 6,
    statement: String.raw`Calcula: $$(3x + 2) \cdot (3x - 2)$$`,
    steps: [
      { tex: String.raw`(a + b)(a - b) = a^2 - b^2`, say: "Escribimos la identidad: suma por diferencia es diferencia de cuadrados." },
      { tex: String.raw`(3x)^2 - 2^2`, say: "Sustituimos: los productos cruzados se anulan entre sí." },
      { tex: String.raw`9x^2 - 4`, say: "Operamos." },
    ],
    answer: "(3x + 2)(3x − 2) = 9x² − 4",
    answerTex: String.raw`(3x + 2)(3x - 2) = 9x^2 - 4`,
  },
  {
    title: "Opera y reduce",
    level: "medio",
    lesson: 4,
    statement: "Efectúa y reduce: $$x\,(3x - 2) - (x - 3)(2x - 1)$$",
    steps: [
      { tex: String.raw`x\,(3x - 2) = 3x^2 - 2x`, say: "Multiplicamos la x por cada término del paréntesis." },
      { tex: String.raw`(x - 3)(2x - 1) = 2x^2 - x - 6x + 3 = 2x^2 - 7x + 3`, say: "Multiplicamos los dos binomios: todos con todos." },
      { tex: String.raw`3x^2 - 2x - (2x^2 - 7x + 3) = 3x^2 - 2x - 2x^2 + 7x - 3`, say: "Restamos el producto entero: el menos cambia todos sus signos." },
      { tex: String.raw`x^2 + 5x - 3`, say: "Juntamos los términos semejantes." },
    ],
    answer: "x² + 5x − 3",
    answerTex: String.raw`x^2 + 5x - 3`,
  },
  {
    title: "Un rectángulo de 24 m²",
    level: "medio",
    lesson: 1,
    statement: "Un rectángulo tiene 24 m² de área y uno de sus lados mide 5 m más que el otro. Escríbelo en lenguaje algebraico con dos incógnitas y después con una.",
    steps: [
      { tex: String.raw`x \cdot y = 24 \qquad y = x + 5`, say: "Llamamos x al lado corto e y al largo, y escribimos las dos condiciones." },
      { tex: String.raw`x\,(x + 5) = 24`, say: "Sustituimos y por x + 5 en el área." },
      { tex: String.raw`x^2 + 5x = 24`, say: "Quitamos el paréntesis: nos queda una ecuación de segundo grado." },
    ],
    answer: "xy = 24 con y = x + 5; o x² + 5x = 24",
    answerTex: String.raw`x^2 + 5x = 24`,
  },
  {
    title: "Factorizar con identidades",
    level: "reto",
    lesson: 6,
    statement: String.raw`Factoriza: $$x^2 - 10x + 25 \qquad 4x^2 - 9$$`,
    steps: [
      { tex: String.raw`x^2 = (x)^2 \qquad 25 = 5^2 \qquad 2 \cdot x \cdot 5 = 10x`, say: "Comprobamos que los extremos son cuadrados y el término del medio es el doble producto, restando." },
      { tex: String.raw`x^2 - 10x + 25 = (x - 5)^2`, say: "Lo escribimos como el cuadrado de una diferencia." },
      { tex: String.raw`4x^2 - 9 = (2x)^2 - 3^2 = (2x + 3)(2x - 3)`, say: "Factorizamos la diferencia de cuadrados como suma por diferencia." },
    ],
    answer: "(x − 5)² y (2x + 3)(2x − 3)",
    answerTex: String.raw`(x - 5)^2 \qquad (2x + 3)(2x - 3)`,
  },
  {
    title: "Multiplicar polinomios",
    level: "reto",
    lesson: 4,
    statement: String.raw`Calcula: $$(x + 2) \cdot (x^2 - 3x + 1)$$`,
    steps: [
      { say: "Colocamos cada polinomio en un lado de una tabla y rellenamos cada casilla con su producto." },
      { tex: String.raw`x^3 - 3x^2 + x \qquad 2x^2 - 6x + 2`, say: "Escribimos una fila con lo que da x y otra con lo que da 2." },
      { tex: String.raw`x^3 + (-3x^2 + 2x^2) + (x - 6x) + 2`, say: "Juntamos los términos del mismo grado: las diagonales de la tabla.", fig: { from: 0 } },
      { tex: String.raw`x^3 - x^2 - 5x + 2`, say: "Reducimos." },
    ],
    answer: "x³ − x² − 5x + 2",
    answerTex: String.raw`(x + 2)(x^2 - 3x + 1) = x^3 - x^2 - 5x + 2`,
  },
  {
    title: "Identidad notable y resta",
    level: "reto",
    lesson: 6,
    statement: "Efectúa y reduce: $$(x - 2)^2 - 2\,(x^2 - 4)$$",
    steps: [
      { tex: String.raw`(x - 2)^2 = x^2 - 4x + 4`, say: "Desarrollamos el cuadrado de una diferencia: cuadrado del primero, menos el doble del producto, más el cuadrado del segundo." },
      { tex: String.raw`2\,(x^2 - 4) = 2x^2 - 8`, say: "Multiplicamos el 2 por cada término." },
      { tex: String.raw`x^2 - 4x + 4 - 2x^2 + 8`, say: "Restamos: el −8 pasa a +8." },
      { tex: String.raw`-x^2 - 4x + 12`, say: "Juntamos los términos semejantes." },
    ],
    answer: "−x² − 4x + 12",
    answerTex: String.raw`-x^2 - 4x + 12`,
  },
];

/** Cuadrado de lado x + 3 partido en x², 3x, 3x y 9. */
function Cuadrado({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const X = 140,
    u = 30,
    x0 = 120,
    y0 = 30;
  const p = (x: number, y: number, w: number, h: number, color: string, label: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={`${color}44`} stroke={color} strokeWidth={1.8} />
      <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize={18} fill={color} opacity={k}>
        {label}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Cuadrado de lado x más 3">
      {p(x0, y0, X, X, C.curve, "x²")}
      {p(x0 + X, y0, 3 * u, X, C.tangent, "3x")}
      {p(x0, y0 + X, X, 3 * u, C.tangent, "3x")}
      {p(x0 + X, y0 + X, 3 * u, 3 * u, C.secant, "9")}
      <text x={x0 + X / 2} y={y0 - 8} textAnchor="middle" fontSize={16} fill={C.ink}>
        x
      </text>
      <text x={x0 + X + 1.5 * u} y={y0 - 8} textAnchor="middle" fontSize={16} fill={C.ink}>
        3
      </text>
      <text x={x0 - 10} y={y0 + X / 2 + 6} textAnchor="end" fontSize={16} fill={C.ink}>
        x
      </text>
      <text x={x0 - 10} y={y0 + X + 1.5 * u + 6} textAnchor="end" fontSize={16} fill={C.ink}>
        3
      </text>
    </svg>
  );
}

/** Tabla de multiplicar polinomios: filas x y 2, columnas x², −3x y 1. */
function Tabla({ beat }: { beat: number }) {
  const cols = ["x²", "−3x", "+1"];
  const rows = ["x", "+2"];
  const cells = [
    ["x³", "−3x²", "x"],
    ["2x²", "−6x", "2"],
  ];
  const tint = (r: number, c: number) => {
    const g = r + c; // misma diagonal, mismo grado
    return [C.curve, C.secant, C.tangent, C.point][g]!;
  };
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

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Cuadrado,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  Tabla,
  null,
];

export default function AlgebraEjercicios() {
  return (
    <ExerciseNotebook id="e3e-algebra" title="El lenguaje algebraico" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ALGEBRA3_EJERCICIOS };
