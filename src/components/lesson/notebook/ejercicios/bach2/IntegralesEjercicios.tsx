"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes, type Axes } from "../ejes";

/** 2.º Bachillerato · 10 Integrales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Integrales inmediatas",
    level: "basico",
    lesson: 3,
    statement: String.raw`Calcula: $$\int (3x^2 - 4x + 5)\,dx$$`,
    steps: [
      { tex: String.raw`\int x^n\,dx = \frac{x^{n+1}}{n + 1} + C`, say: "Recordamos la integral de una potencia: subimos el exponente y dividimos entre el nuevo." },
      { tex: String.raw`3 \cdot \frac{x^3}{3} - 4 \cdot \frac{x^2}{2} + 5x + C`, say: "Integramos término a término." },
      { tex: String.raw`x^3 - 2x^2 + 5x + C`, say: "Simplificamos, sin olvidar la constante." },
    ],
    answer: "x³ − 2x² + 5x + C",
    answerTex: String.raw`\int (3x^2 - 4x + 5)\,dx = x^3 - 2x^2 + 5x + C`,
  },
  {
    title: "Primitiva con condición inicial",
    level: "basico",
    lesson: 2,
    statement: "Halla la primitiva de $f(x) = 2x + 1$ que pasa por el punto $(1, 5)$.",
    steps: [
      { tex: String.raw`F(x) = x^2 + x + C`, say: "Integramos: hay infinitas primitivas, una familia de curvas desplazadas en vertical." },
      { tex: String.raw`F(1) = 1 + 1 + C = 5 \to C = 3`, say: "Usamos la condición para elegir una de ellas.", fig: { from: 0 } },
    ],
    answer: "F(x) = x² + x + 3",
    answerTex: String.raw`F(x) = x^2 + x + 3`,
  },
  {
    title: "La regla de Barrow",
    level: "basico",
    lesson: 11,
    statement: String.raw`Calcula $$\int_0^2 (3x^2 - 2x)\,dx$$`,
    steps: [
      { tex: String.raw`\int (3x^2 - 2x)\,dx = x^3 - x^2`, say: "Buscamos una primitiva." },
      { tex: String.raw`\left[x^3 - x^2\right]_0^2 = (8 - 4) - 0 = 4`, say: "Restamos su valor en los extremos." },
    ],
    answer: "4",
    answerTex: String.raw`4`,
  },
  {
    title: "Una exponencial con su derivada",
    level: "basico",
    lesson: 5,
    statement: String.raw`Calcula $$\int 2x\,e^{x^2}\,dx$$`,
    steps: [
      { tex: String.raw`(x^2)' = 2x`, say: "Vemos que lo de fuera es la derivada del exponente." },
      { tex: String.raw`\int 2x\,e^{x^2}\,dx = e^{x^2} + C`, say: "Es la regla de la cadena al revés." },
    ],
    answer: "e elevado a x² + C",
    answerTex: String.raw`e^{x^2} + C`,
  },
  {
    title: "Cambio de variable",
    level: "medio",
    lesson: 6,
    statement: String.raw`Calcula: $$\int 2x \cdot e^{x^2}\,dx$$`,
    steps: [
      { tex: String.raw`t = x^2 \qquad dt = 2x\,dx`, say: "Hacemos el cambio t = x²: lo de fuera es justo la derivada de lo de dentro." },
      { tex: String.raw`\int e^t\,dt = e^t + C`, say: "Resolvemos la integral inmediata que queda." },
      { tex: String.raw`e^{x^2} + C`, say: "Deshacemos el cambio." },
    ],
    answer: "e^(x²) + C",
    answerTex: String.raw`\int 2x\,e^{x^2}\,dx = e^{x^2} + C`,
  },
  {
    title: "Integración por partes",
    level: "medio",
    lesson: 7,
    statement: String.raw`Calcula: $$\int x \cdot e^x\,dx$$`,
    steps: [
      { tex: String.raw`u = x \to du = dx \qquad dv = e^x\,dx \to v = e^x`, say: "Elegimos como u la que se simplifica al derivar." },
      { tex: String.raw`\int u\,dv = uv - \int v\,du = x e^x - \int e^x\,dx`, say: "Aplicamos la fórmula de integración por partes." },
      { tex: String.raw`x e^x - e^x + C = e^x (x - 1) + C`, say: "Resolvemos la integral que queda, que es inmediata." },
    ],
    answer: "eˣ(x − 1) + C",
    answerTex: String.raw`\int x\,e^x\,dx = e^x (x - 1) + C`,
  },
  {
    title: "Integral racional",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula $$\int \frac{dx}{x^2 - 1}$$`,
    steps: [
      { tex: String.raw`\frac{1}{x^2 - 1} = \frac{A}{x - 1} + \frac{B}{x + 1}`, say: "Descomponemos en fracciones simples: el denominador tiene raíces 1 y −1." },
      { tex: String.raw`1 = A\,(x + 1) + B\,(x - 1) \;\Rightarrow\; A = \frac{1}{2},\ B = -\frac{1}{2}`, say: "Damos a x los valores 1 y −1." },
      { tex: String.raw`\frac{1}{2}\ln|x - 1| - \frac{1}{2}\ln|x + 1| + C`, say: "Cada fracción da un logaritmo." },
    ],
    answer: "½ ln|x − 1| − ½ ln|x + 1| + C",
    answerTex: String.raw`\frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C`,
  },
  {
    title: "Área bajo una parábola",
    level: "reto",
    statement: "Calcula el área entre $y = x^2$, el eje $X$ y las rectas $x = 0$ y $x = 3$.",
    steps: [
      { tex: String.raw`A = \int_0^3 x^2\,dx`, say: "Planteamos el área como integral definida, porque la función es positiva en el intervalo.", fig: { from: 0 } },
      { tex: String.raw`\left[\frac{x^3}{3}\right]_0^3 = \frac{27}{3} - 0 = 9`, say: "Aplicamos Barrow: primitiva en el extremo superior menos en el inferior." },
    ],
    answer: "El área es 9 u²",
    answerTex: String.raw`A = 9\ \text{u}^2`,
  },
  {
    title: "Área entre dos curvas",
    level: "reto",
    statement: "Calcula el área encerrada entre $y = x^2$ e $y = x$.",
    steps: [
      { tex: String.raw`x^2 = x \to x = 0,\ x = 1`, say: "Calculamos los cortes, que dan los límites de integración." },
      { tex: String.raw`A = \int_0^1 (x - x^2)\,dx`, say: "Integramos la de arriba menos la de abajo: entre 0 y 1, la recta va por encima.", fig: { from: 0 } },
      { tex: String.raw`\left[\frac{x^2}{2} - \frac{x^3}{3}\right]_0^1 = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}`, say: "Aplicamos Barrow." },
    ],
    answer: "El área es 1/6 u²",
    answerTex: String.raw`A = \frac{1}{6}\ \text{u}^2`,
  },
  {
    title: "Volumen de revolución",
    level: "reto",
    lesson: 12,
    statement: String.raw`Calcula el volumen que genera la curva $y = \sqrt{x}$, entre $x = 0$ y $x = 4$, al girar alrededor del eje $X$.`,
    steps: [
      { tex: String.raw`V = \pi \int_0^4 \left(\sqrt{x}\right)^2 dx`, say: "Cada corte es un círculo de radio y: sumamos sus áreas." },
      { tex: String.raw`= \pi \int_0^4 x\,dx = \pi \left[\frac{x^2}{2}\right]_0^4`, say: "El cuadrado quita la raíz." },
      { tex: String.raw`= 8\pi \approx 25{,}13`, say: "Aplicamos Barrow." },
    ],
    answer: "8 pi, unas 25,13 unidades cúbicas",
    answerTex: String.raw`V = 8\pi`,
  },
];

/** Región bajo f entre a y b, rellena hasta la fracción k. */
function Region({ ax, f, g = () => 0, a, b, k, color }: { ax: Axes; f: (x: number) => number; g?: (x: number) => number; a: number; b: number; k: number; color: string }) {
  const end = a + (b - a) * k;
  const n = 60;
  const top = Array.from({ length: n + 1 }, (_, i) => {
    const x = a + ((end - a) * i) / n;
    return `${ax.X(x).toFixed(1)},${ax.Y(f(x)).toFixed(1)}`;
  });
  const bottom = Array.from({ length: n + 1 }, (_, i) => {
    const x = end - ((end - a) * i) / n;
    return `${ax.X(x).toFixed(1)},${ax.Y(g(x)).toFixed(1)}`;
  });
  return <path d={`M${top.join(" L")} L${bottom.join(" L")} Z`} fill={`${color}44`} />;
}

function Familia({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={2} y0={-2} y1={8} step={2} label="Familia de primitivas x² + x + C">
      {(a) => (
        <>
          {[-1, 1, 3, 5].map((c) => (
            <Curve key={c} a={a} f={(x) => x * x + x + c} from={-3} to={2} color={c === 3 ? C.derivative : C.muted} dashed={c !== 3 || k < 0.5} />
          ))}
          <Dot a={a} x={1} y={5} color={C.derivative} label="(1, 5)" />
        </>
      )}
    </Ejes>
  );
}

function Barrow({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={4} y0={-1} y1={10} step={2} label="Área bajo x² entre 0 y 3">
      {(a) => (
        <>
          <Region ax={a} f={(x) => x * x} a={0} b={3} k={k} color={C.tangent} />
          <Curve a={a} f={(x) => x * x} from={-1} to={3.2} />
          <Show at={2} beat={beat}>
            <text x={a.X(2.2)} y={a.Y(1.6)} textAnchor="middle" fontSize={17} fill={C.derivative}>
              9
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function EntreCurvas({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-0.5} x1={1.5} y0={-0.5} y1={1.5} sx={0.5} sy={0.5} step={2} label="Área entre y = x e y = x²">
      {(a) => (
        <>
          <Region ax={a} f={(x) => x} g={(x) => x * x} a={0} b={1} k={k} color={C.secant} />
          <Curve a={a} f={(x) => x} from={-0.4} to={1.5} color={C.curve} />
          <Curve a={a} f={(x) => x * x} from={-0.5} to={1.25} color={C.tangent} />
          <Dot a={a} x={0} y={0} color={C.derivative} />
          <Dot a={a} x={1} y={1} color={C.derivative} />
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Familia,
  null,
  null,
  null,
  null,
  null,
  Barrow,
  EntreCurvas,
  null,
];

export default function IntegralesEjercicios() {
  return <ExerciseNotebook id="e2b-integrales" title="Integrales" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as INTEGRALES2B_EJERCICIOS };
