"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 05 Álgebra: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Lenguaje algebraico",
    level: "basico",
    lesson: 1,
    statement: <p>Escribe en lenguaje algebraico: «el triple de un número menos su mitad».</p>,
    steps: [
      { tex: String.raw`x`, say: "Llamamos x al número." },
      { tex: String.raw`3x \qquad \frac{x}{2}`, say: "Escribimos el triple, 3x, y la mitad, x entre 2." },
      { tex: String.raw`3x - \frac{x}{2}`, say: "Restamos la mitad al triple." },
    ],
    answer: "3x − x/2",
    answerTex: String.raw`3x - \frac{x}{2}`,
  },
  {
    title: "Monomios semejantes",
    level: "basico",
    lesson: 2,
    statement: "Reduce: $$5x^2 - 2x^2 + x^2$$",
    datos: true,
    steps: [
      { say: "Comprobamos que los tres tienen la misma parte literal, x²: son semejantes." },
      { tex: String.raw`(5 - 2 + 1)\,x^2`, say: "Operamos los coeficientes y dejamos igual la parte literal." },
      { tex: String.raw`5x^2 - 2x^2 + x^2 = 4x^2`, say: "Escribimos el resultado: cuatro cuadrados de lado x.", fig: { from: 0 } },
    ],
    answer: "4x²",
    answerTex: String.raw`4x^2`,
  },
  {
    title: "Sumar polinomios",
    level: "medio",
    lesson: 4,
    statement: String.raw`Dados $$P(x) = 3x^2 - 2x + 5 \qquad Q(x) = x^2 + 4x - 7$$ calcula $P(x) + Q(x)$.`,
    steps: [
      { tex: String.raw`(3x^2 - 2x + 5) + (x^2 + 4x - 7)`, say: "Escribimos la suma con los dos polinomios." },
      { tex: String.raw`3x^2 + x^2 = 4x^2 \qquad -2x + 4x = 2x \qquad 5 - 7 = -2`, say: "Juntamos los términos del mismo grado." },
      { tex: String.raw`P(x) + Q(x) = 4x^2 + 2x - 2`, say: "Lo ordenamos de mayor a menor grado." },
    ],
    answer: "P(x) + Q(x) = 4x² + 2x − 2",
    answerTex: String.raw`P(x) + Q(x) = 4x^2 + 2x - 2`,
  },
  {
    title: "Multiplicar polinomios",
    level: "medio",
    lesson: 4,
    statement: String.raw`Calcula: $$(x + 3) \cdot (x + 2)$$`,
    steps: [
      { tex: String.raw`x \cdot x + x \cdot 2 + 3 \cdot x + 3 \cdot 2`, say: "Multiplicamos cada término del primero por cada término del segundo." },
      { tex: String.raw`x^2 + 2x + 3x + 6`, say: "Escribimos las cuatro piezas del rectángulo.", fig: { from: 0 } },
      { tex: String.raw`x^2 + 5x + 6`, say: "Juntamos los dos términos en x." },
    ],
    answer: "(x + 3)(x + 2) = x² + 5x + 6",
    answerTex: String.raw`(x + 3)(x + 2) = x^2 + 5x + 6`,
  },
  {
    title: "Valor numérico",
    level: "reto",
    lesson: 3,
    statement: "Calcula el valor numérico de $P(x) = 2x^2 - 3x + 1$ para $x = -2$.",
    steps: [
      { tex: String.raw`P(-2) = 2 \cdot (-2)^2 - 3 \cdot (-2) + 1`, say: "Cambiamos cada x por −2, siempre entre paréntesis." },
      { tex: String.raw`2 \cdot 4 + 6 + 1`, say: "Calculamos: el cuadrado de −2 es 4, y menos por menos, más." },
      { tex: String.raw`8 + 6 + 1 = 15`, say: "Sumamos." },
    ],
    answer: "P(−2) = 15",
    answerTex: String.raw`P(-2) = 15`,
  },
  {
    title: "Sacar factor común",
    level: "reto",
    lesson: 5,
    statement: "Extrae factor común: $$6x^3 - 9x^2 + 3x$$",
    steps: [
      { tex: String.raw`\text{m.c.d.}(6,\,9,\,3) = 3`, say: "Sacamos el m.c.d. de los coeficientes." },
      { tex: String.raw`x^3,\ x^2,\ x \ \to\ x`, say: "Tomamos la x con el menor exponente." },
      { tex: String.raw`6x^3 : 3x = 2x^2 \qquad -9x^2 : 3x = -3x \qquad 3x : 3x = 1`, say: "Dividimos cada término entre 3x.", fig: { from: 0 } },
      { tex: String.raw`6x^3 - 9x^2 + 3x = 3x\,(2x^2 - 3x + 1)`, say: "Lo comprobamos multiplicando: vuelve a salir lo de partida." },
    ],
    answer: "3x(2x² − 3x + 1)",
    answerTex: String.raw`3x\,(2x^2 - 3x + 1)`,
  },
];

/** Cuadrados de lado x: 5, se van 2 y llega 1. */
function Cuadrados({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const s = 62;
  const sq = (i: number, color: string, opacity: number) => (
    <g key={`${color}${i}`} opacity={opacity}>
      <rect x={30 + i * (s + 12)} y={70} width={s} height={s} fill={`${color}44`} stroke={color} strokeWidth={2} />
      <text x={30 + i * (s + 12) + s / 2} y={70 + s / 2 + 6} textAnchor="middle" fontSize={18} fill={color}>
        x²
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Cuadrados de área x al cuadrado">
      {[0, 1, 2].map((i) => sq(i, C.curve, 1))}
      {[3, 4].map((i) => sq(i, C.curve, 1 - k))}
      {sq(3, C.tangent, k)}
      <Show at={3} beat={beat}>
        <text x={30 + 2 * (s + 12)} y={190} textAnchor="middle" fontSize={20} fill={C.derivative}>
          4x²
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulo de lados x + 3 y x + 2 en cuatro piezas. */
function Rectangulo({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const X = 130,
    u = 32,
    x0 = 100,
    y0 = 40;
  const piece = (x: number, y: number, w: number, h: number, color: string, label: string) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={`${color}44`} stroke={color} strokeWidth={1.8} />
      <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize={18} fill={color} opacity={k}>
        {label}
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Rectángulo de lados x más 3 y x más 2">
      {piece(x0, y0, X, X, C.curve, "x²")}
      {piece(x0 + X, y0, 3 * u, X, C.tangent, "3x")}
      {piece(x0, y0 + X, X, 2 * u, C.secant, "2x")}
      {piece(x0 + X, y0 + X, 3 * u, 2 * u, C.point, "6")}
      <text x={x0 + X / 2} y={y0 - 10} textAnchor="middle" fontSize={17} fill={C.ink}>
        x
      </text>
      <text x={x0 + X + 1.5 * u} y={y0 - 10} textAnchor="middle" fontSize={17} fill={C.ink}>
        3
      </text>
      <text x={x0 - 12} y={y0 + X / 2 + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        x
      </text>
      <text x={x0 - 12} y={y0 + X + u + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        2
      </text>
    </svg>
  );
}

/** Un rectángulo de altura 3x partido en tres trozos. */
function FactorComun({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const x0 = 70,
    y0 = 70,
    h = 90;
  const parts: [number, string, string, string][] = [
    [160, "6x³", "2x²", C.curve],
    [120, "−9x²", "−3x", C.derivative],
    [60, "3x", "1", C.tangent],
  ];
  let x = x0;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Factor común 3x">
      {parts.map(([w, area, side, color]) => {
        const left = x;
        x += w;
        return (
          <g key={area}>
            <rect x={left} y={y0} width={w} height={h} fill={`${color}33`} stroke={color} strokeWidth={2} />
            <text x={left + w / 2} y={y0 + h / 2 + 6} textAnchor="middle" fontSize={18} fill={color}>
              {area}
            </text>
            <text x={left + w / 2} y={y0 - 12} textAnchor="middle" fontSize={18} fill={color} opacity={k}>
              {side}
            </text>
          </g>
        );
      })}
      <text x={x0 - 12} y={y0 + h / 2 + 6} textAnchor="end" fontSize={20} fill={C.ink} opacity={k}>
        3x
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Cuadrados, null, Rectangulo, null, FactorComun];

export default function AlgebraEjercicios() {
  return <ExerciseNotebook id="e2e-algebra" title="Álgebra" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ALGEBRA2_EJERCICIOS };
