"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";
import { HandSvgGlyph } from "../hand-math";

import { hsub } from "../../svg-sub";
/** 2.º Bachillerato · 07 Límites y continuidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "0/0 con raíces",
    level: "basico",
    statement: String.raw`Calcula: $$\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x}$$`,
    steps: [
      { tex: String.raw`\frac{(\sqrt{x + 4} - 2)(\sqrt{x + 4} + 2)}{x\,(\sqrt{x + 4} + 2)}`, say: "Multiplicamos por el conjugado, porque es 0/0 con una raíz." },
      { tex: String.raw`\frac{x + 4 - 4}{x\,(\sqrt{x + 4} + 2)} = \frac{1}{\sqrt{x + 4} + 2}`, say: "Simplificamos la x." },
      { tex: String.raw`\to \frac{1}{2 + 2} = \frac{1}{4}`, say: "Sustituimos." },
    ],
    answer: "El límite es 1/4",
    answerTex: String.raw`\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x} = \frac{1}{4}`,
  },
  {
    title: "Infinito entre infinito",
    level: "basico",
    statement: String.raw`Calcula: $$\lim_{x \to +\infty} \frac{3x^3 - x}{2x^3 + 5}$$`,
    steps: [
      { say: "Comparamos los grados: son iguales, así que manda el término de mayor grado." },
      { tex: String.raw`\lim_{x \to +\infty} \frac{3x^3}{2x^3} = \frac{3}{2}`, say: "Dividimos los coeficientes principales." },
    ],
    answer: "El límite es 3/2",
    answerTex: String.raw`\lim_{x \to +\infty} \frac{3x^3 - x}{2x^3 + 5} = \frac{3}{2}`,
  },
  {
    title: "Infinito menos infinito con raíz",
    level: "basico",
    lesson: 8,
    statement: String.raw`Calcula $$\lim_{x \to +\infty} \left(\sqrt{x^2 + 4x} - x\right)$$`,
    steps: [
      { tex: String.raw`\infty - \infty`, say: "Sustituyendo sale una indeterminación." },
      { tex: String.raw`\frac{(x^2 + 4x) - x^2}{\sqrt{x^2 + 4x} + x} = \frac{4x}{\sqrt{x^2 + 4x} + x}`, say: "Multiplicamos y dividimos por el conjugado." },
      { tex: String.raw`\lim_{x \to +\infty} \frac{4x}{\sqrt{x^2 + 4x} + x} = \frac{4}{1 + 1} = 2`, say: "Dividimos todo entre x: queda infinito entre infinito de igual grado." },
    ],
    answer: "2",
    answerTex: String.raw`2`,
  },
  {
    title: "Indeterminación 1 elevado a infinito",
    level: "medio",
    statement: String.raw`Calcula: $$\lim_{x \to +\infty} \left(1 + \frac{2}{x}\right)^{x}$$`,
    steps: [
      { say: "Identificamos el tipo: la base tiende a 1 y el exponente a infinito, así que lleva al número e." },
      { tex: String.raw`\lim (1 + f)^{g} = e^{\lim f \cdot g}`, say: "Escribimos la fórmula, con f tendiendo a 0 y g a infinito." },
      { tex: String.raw`e^{\lim \frac{2}{x} \cdot x} = e^{2}`, say: "Calculamos el producto del exponente: vale 2.", fig: { from: 0 } },
    ],
    answer: "El límite es e²",
    answerTex: String.raw`\lim_{x \to +\infty} \left(1 + \frac{2}{x}\right)^x = e^2`,
  },
  {
    title: "Tipos de discontinuidad",
    level: "medio",
    statement: String.raw`Clasifica la discontinuidad de cada función en el punto indicado: $$f(x) = \frac{x^2 - 1}{x - 1} \text{ en } x = 1 \qquad g(x) = \frac{1}{x} \text{ en } x = 0$$`,
    steps: [
      { tex: String.raw`\lim_{x \to 1} \frac{(x - 1)(x + 1)}{x - 1} = 2`, say: "Estudiamos f: no existe en 1 pero tiene límite, así que es evitable.", note: "Bastaría definir f(1) = 2 para que fuese continua.", fig: { from: 0 } },
      { tex: String.raw`\lim_{x \to 0^{\pm}} \frac{1}{x} = \pm\infty`, say: "Estudiamos g: tiene límites infinitos, discontinuidad inevitable de salto infinito." },
    ],
    answer: "f: evitable; g: de salto infinito",
  },
  {
    title: "Uno elevado a infinito en cero",
    level: "medio",
    lesson: 7,
    statement: String.raw`Calcula $$\lim_{x \to 0} (1 + 2x)^{1/x}$$`,
    steps: [
      { tex: String.raw`1^{\infty}`, say: "La base tiende a 1 y el exponente a infinito." },
      { tex: String.raw`\lim_{x \to 0} (1 + 2x)^{1/x} = e^{\,\frac{1}{x} \cdot 2x}`, say: "Usamos e elevado al límite de exponente por lo que se suma a 1." },
      { tex: String.raw`e^{2}`, say: "Simplificamos la x." },
    ],
    answer: "e²",
    answerTex: String.raw`e^2`,
  },
  {
    title: "Continuidad con un parámetro",
    level: "reto",
    statement: String.raw`¿Para qué valor de $a$ es continua esta función? $$f(x) = \begin{cases} e^x & \text{si } x \le 0 \\ x + a & \text{si } x > 0 \end{cases}$$`,
    steps: [
      { tex: String.raw`\lim_{x \to 0^-} e^x = 1 = f(0)`, say: "Calculamos el límite por la izquierda y el valor en el punto." },
      { tex: String.raw`\lim_{x \to 0^+} (x + a) = a`, say: "Calculamos el límite por la derecha." },
      { tex: String.raw`a = 1`, say: "Los igualamos para que no haya salto.", fig: { from: 0 } },
    ],
    answer: "a = 1",
    answerTex: String.raw`a = 1`,
  },
  {
    title: "Teorema de Bolzano",
    level: "reto",
    statement: String.raw`Demuestra que $\cos x = x$ tiene alguna solución en $\left(0, \frac{\pi}{2}\right)$.`,
    steps: [
      { tex: String.raw`f(x) = \cos x - x`, say: "Pasamos todo a un lado: buscamos un cero de f, que es continua." },
      { tex: String.raw`f(0) = 1 > 0 \qquad f\!\left(\tfrac{\pi}{2}\right) = -\tfrac{\pi}{2} < 0`, say: "Comprobamos que cambia de signo en los extremos." },
      { say: "Aplicamos Bolzano: hay un c en (0, pi/2) con f(c) = 0, es decir, cos c = c.", fig: { from: 0 } },
    ],
    answer: "Hay solución en (0, π/2) por Bolzano",
    answerTex: String.raw`\text{Hay solución en }\left(0,\ \tfrac{\pi}{2}\right)\text{ por Bolzano}`,
  },
  {
    title: "Continuidad en dos puntos",
    level: "reto",
    lesson: 9,
    statement: String.raw`Halla $a$ y $b$ para que sea continua en todo $\mathbb{R}$: $$f(x) = \begin{cases} x + a & x < 1 \\ b x^2 & 1 \le x \le 2 \\ 3x - 2 & x > 2 \end{cases}$$`,
    steps: [
      { tex: String.raw`x = 2: \quad 4b = 6 - 2 \;\Rightarrow\; b = 1`, say: "Igualamos los límites laterales en 2." },
      { tex: String.raw`x = 1: \quad 1 + a = b \;\Rightarrow\; a = 0`, say: "Hacemos lo mismo en 1, ya con b = 1." },
    ],
    answer: "a = 0 y b = 1",
    answerTex: String.raw`a = 0 \qquad b = 1`,
  },
];

function NumeroE2({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 40 : 6, beat, 1800));
  return (
    <Ejes x0={0} x1={42} y0={3} y1={8} sx={2} sy={0.5} step={5} label="Términos de (1 + 2/x) elevado a x">
      {(a) => (
        <>
          <line x1={a.X(0)} x2={a.X(42)} y1={a.Y(Math.E ** 2)} y2={a.Y(Math.E ** 2)} stroke={C.derivative} strokeDasharray="6 4" />
          <text x={a.X(42) - 4} y={a.Y(Math.E ** 2) - 6} textAnchor="end" fontSize={14} fill={C.derivative}>
            {hsub("e²")}
          </text>
          {Array.from({ length: n }, (_, i) => {
            const x = i + 1;
            const y = (1 + 2 / x) ** x;
            return y >= 3 ? <Dot key={i} a={a} x={x} y={y} color={C.curve} /> : null;
          })}
        </>
      )}
    </Ejes>
  );
}

function Evitable({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={4} y0={-1} y1={5} label="Discontinuidad evitable en x = 1">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x + 1} from={-2} to={4} k={k} />
          <Show at={1} beat={beat}>
            <Dot a={a} x={1} y={2} color={C.curve} hollow label="(1, 2)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Parametro({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const aa = 3 - 2 * k;
  return (
    <Ejes x0={-3} x1={3} y0={-1} y1={5} label="Función a trozos continua para a = 1">
      {(a) => (
        <>
          <Curve a={a} f={(x) => Math.exp(x)} from={-3} to={0} color={C.curve} />
          <Dot a={a} x={0} y={1} color={C.curve} />
          <Curve a={a} f={(x) => x + aa} from={0.02} to={3} color={C.secant} />
          {k < 0.99 && <Dot a={a} x={0} y={aa} color={C.secant} hollow />}
        </>
      )}
    </Ejes>
  );
}

function Bolzano({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-0.5} x1={2} y0={-2} y1={1.5} sx={0.5} sy={0.5} step={2} label="cos x − x cambia de signo">
      {(a) => (
        <>
          <Curve a={a} f={(x) => Math.cos(x) - x} from={-0.3} to={1.9} k={k} />
          <Dot a={a} x={0} y={1} color={C.tangent} label="f(0)" />
          <Dot a={a} x={Math.PI / 2} y={-Math.PI / 2} color={C.derivative} />
          <g aria-label="f(π/2)">
            <text x={a.X(Math.PI / 2) + 10} y={a.Y(-Math.PI / 2) - 8} fontSize={14} fill={C.derivative}>
              f(
            </text>
            <HandSvgGlyph glyph="pi" x={a.X(Math.PI / 2) + 21} y={a.Y(-Math.PI / 2) - 8} size={14} color={C.derivative} />
            <text x={a.X(Math.PI / 2) + 32} y={a.Y(-Math.PI / 2) - 8} fontSize={14} fill={C.derivative}>
              /2)
            </text>
          </g>
          <Show at={3} beat={beat}>
            <Dot a={a} x={0.739} y={0} color={C.point} label="c" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  NumeroE2,
  Evitable,
  null,
  Parametro,
  Bolzano,
  null,
];

export default function LimitesEjercicios() {
  return (
    <ExerciseNotebook id="e2b-limites" title="Límites y continuidad" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as LIMITES2B_EJERCICIOS };
