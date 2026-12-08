"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 1.º Bachillerato CCSS · 06 Derivadas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tasa de variación media",
    level: "basico",
    lesson: 1,
    statement: "Los beneficios de una empresa, en miles de euros, son $B(t) = t^2 + 2t$ ($t$ en años). ¿Cuánto crecen de media al año entre $t = 1$ y $t = 3$?",
    steps: [
      { tex: String.raw`B(1) = 3 \qquad B(3) = 15`, say: "Calculamos los beneficios en los dos instantes." },
      { tex: String.raw`TVM = \frac{15 - 3}{3 - 1} = 6`, say: "Dividimos lo que crecen entre el tiempo transcurrido." },
    ],
    answer: "6 000 € al año de media",
  },
  {
    title: "Derivada con la definición",
    level: "basico",
    lesson: 3,
    statement: "Calcula $f'(3)$ para $f(x) = x^2$ usando la definición.",
    steps: [
      { tex: String.raw`f'(3) = \lim_{h \to 0} \frac{(3 + h)^2 - 9}{h}`, say: "Escribimos el límite de la tasa de variación media cuando el intervalo se hace muy pequeño." },
      { tex: String.raw`= \lim_{h \to 0} \frac{6h + h^2}{h} = \lim_{h \to 0} (6 + h)`, say: "Desarrollamos y simplificamos la h." },
      { tex: String.raw`= 6`, say: "Calculamos el límite.", note: "Es la pendiente de la tangente en x = 3." },
    ],
    answer: "f′(3) = 6",
    answerTex: String.raw`f'(3) = 6`,
  },
  {
    title: "Velocidad y aceleración",
    level: "medio",
    lesson: 9,
    statement: "Un móvil recorre $e(t) = 5t^2 + 2t$ metros en $t$ segundos. Halla su velocidad a los 3 s y su aceleración.",
    steps: [
      { tex: String.raw`v(t) = e'(t) = 10t + 2`, say: "Derivamos el espacio para obtener la velocidad." },
      { tex: String.raw`v(3) = 32\ \text{m/s}`, say: "Sustituimos t = 3." },
      { tex: String.raw`a(t) = v'(t) = 10\ \text{m/s}^2`, say: "Derivamos la velocidad: la aceleración es constante." },
    ],
    answer: "v(3) = 32 m/s y a = 10 m/s²",
    answerTex: String.raw`v(3) = 32\ \text{m/s} \qquad a = 10\ \text{m/s}^2`,
  },
  {
    title: "Crecimiento y extremos",
    level: "medio",
    statement: "Estudia el crecimiento de $f(x) = x^3 - 12x$ y halla sus extremos.",
    steps: [
      { tex: String.raw`f'(x) = 3x^2 - 12 = 0 \to x = \pm 2`, say: "Derivamos e igualamos a cero." },
      { say: "Estudiamos el signo de la derivada: crece, decrece y vuelve a crecer." },
      { tex: String.raw`\text{máx. } (-2,\ 16) \qquad \text{mín. } (2,\ -16)`, say: "Calculamos las alturas del máximo y del mínimo.", fig: { from: 0 } },
    ],
    answer: "Máximo (−2, 16) y mínimo (2, −16)",
    answerTex: String.raw`\text{máx. } (-2,\ 16) \qquad \text{mín. } (2,\ -16)`,
  },
  {
    title: "Coste marginal",
    level: "reto",
    lesson: 13,
    statement: "El coste de fabricar $q$ unidades es $C(q) = q^2 + 10q + 100$ euros. Calcula el coste marginal en $q = 20$ e interprétalo.",
    steps: [
      { tex: String.raw`C'(q) = 2q + 10`, say: "Derivamos el coste para obtener el coste marginal." },
      { tex: String.raw`C'(20) = 50`, say: "Sustituimos q = 20." },
      { say: "Interpretamos el resultado: fabricar la unidad número 21 cuesta unos 50 € más." },
    ],
    answer: "Unos 50 € por la unidad siguiente",
    answerTex: String.raw`C'(20) = 50\ \text{€}`,
  },
  {
    title: "Beneficio máximo",
    level: "reto",
    lesson: 13,
    statement: "Cada unidad se vende a 80 € y el coste es $C(q) = q^2 + 10q + 100$. ¿Cuántas unidades dan el beneficio máximo?",
    steps: [
      { tex: String.raw`B(q) = 80q - (q^2 + 10q + 100) = -q^2 + 70q - 100`, say: "Restamos los costes a los ingresos para obtener el beneficio." },
      { tex: String.raw`B'(q) = -2q + 70 = 0 \to q = 35`, say: "Derivamos e igualamos a cero.", note: "Es un máximo porque la parábola abre hacia abajo." },
      { tex: String.raw`B(35) = -1\,225 + 2\,450 - 100 = 1\,125`, say: "Calculamos el beneficio en ese punto.", fig: { from: 0 } },
    ],
    answer: "35 unidades, con 1 125 € de beneficio",
  },
];

function Extremos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-5} x1={5} y0={-24} y1={24} sy={4} step={2} label="f(x) = x³ − 12x">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 12 * x} from={-4.3} to={4.3} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={-2} y={16} color={C.tangent} label="máx." />
            <Dot a={a} x={2} y={-16} color={C.derivative} label="mín." />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Beneficio({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={70} y0={-200} y1={1400} sx={10} sy={200} step={2} label="Beneficio según las unidades">
      {(a) => (
        <>
          <Curve a={a} f={(q) => -q * q + 70 * q - 100} from={0} to={70} k={k} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={35} y={1125} color={C.derivative} label="(35, 1 125)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, Extremos, null, Beneficio];

export default function DerivadasEjercicios() {
  return <ExerciseNotebook id="e1c-derivadas" title="Derivadas" level="1.º de Bachillerato CCSS" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as DERIVADAS1C_EJERCICIOS };
