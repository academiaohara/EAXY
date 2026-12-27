"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 06 Ecuaciones e inecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Con denominadores",
    level: "basico",
    lesson: 2,
    statement: String.raw`Resuelve: $$\frac{x + 1}{3} - \frac{x - 2}{4} = 1$$`,
    steps: [
      { tex: String.raw`4\,(x + 1) - 3\,(x - 2) = 12`, say: "Multiplicamos todo por 12, el m.c.m. de 3 y 4." },
      { tex: String.raw`4x + 4 - 3x + 6 = 12`, say: "Quitamos los paréntesis: el menos cambia los dos signos." },
      { tex: String.raw`x + 10 = 12 \paso{Resto 10 a los dos miembros} x = 2`, say: "Reducimos y despejamos." },
    ],
    answer: "x = 2",
    answerTex: String.raw`x = 2`,
  },
  {
    title: "Segundo grado completa",
    level: "basico",
    lesson: 4,
    statement: "Resuelve: $$2x^2 - 3x - 2 = 0$$",
    steps: [
      { tex: String.raw`\Delta = (-3)^2 - 4 \cdot 2 \cdot (-2) = 9 + 16 = 25`, say: "Calculamos el discriminante: es positivo, así que hay dos soluciones." },
      { tex: String.raw`x = \frac{3 \pm 5}{4}`, say: "Aplicamos la fórmula general, con 2a = 4 abajo." },
      { tex: String.raw`x_1 = \frac{8}{4} = 2 \qquad x_2 = \frac{-2}{4} = -\frac{1}{2}`, say: "Separamos las dos soluciones.", note: "En la gráfica, son los dos puntos donde la parábola corta al eje.", fig: { from: 0 } },
    ],
    answer: "x = 2 y x = −1/2",
    answerTex: String.raw`x_1 = 2 \qquad x_2 = -\frac{1}{2}`,
  },
  {
    title: "La cena de amigos",
    level: "basico",
    lesson: 3,
    statement: "Unos amigos salen a cenar y pagan 20 € cada uno. Si hubieran ido tres menos, cada uno habría pagado 10 € más por la misma cuenta. ¿Cuántos son? ¿Cuánto costó la cena?",
    steps: [
      { tex: String.raw`20x \qquad 30\,(x - 3)`, say: "Escribimos la cuenta de dos maneras: x amigos a 20 €, o x − 3 amigos a 30 €." },
      { tex: String.raw`20x = 30\,(x - 3)`, say: "La cuenta es la misma: igualamos." },
      { tex: String.raw`20x = 30x - 90 \;\Rightarrow\; x = 9`, say: "Quitamos el paréntesis y despejamos." },
      { tex: String.raw`9 \cdot 20 = 180 \text{ €}`, say: "Calculamos la cuenta." },
    ],
    answer: "Son 9 amigos y la cena costó 180 €",
  },
  {
    title: "Jorge y Berta",
    level: "basico",
    lesson: 3,
    statement: "Jorge tiene 7 años menos que su hermana Berta y entre los dos suman 41. ¿Qué edad tiene cada uno?",
    steps: [
      { tex: String.raw`x + (x - 7) = 41`, say: "Llamamos x a Berta: Jorge tiene x − 7." },
      { tex: String.raw`2x = 48 \;\Rightarrow\; x = 24`, say: "Reducimos y despejamos." },
      { tex: String.raw`24 - 7 = 17`, say: "Calculamos la edad de Jorge." },
    ],
    answer: "Berta tiene 24 años y Jorge, 17",
  },
  {
    title: "Producto igual a cero",
    level: "medio",
    lesson: 5,
    statement: String.raw`Resuelve: $$(x - 3) \cdot (2x + 5) = 0$$`,
    steps: [
      { say: "Usamos que ya está factorizada: un producto es cero si lo es algún factor." },
      { tex: String.raw`x - 3 = 0 \to x = 3`, say: "Igualamos a cero el primer factor." },
      { tex: String.raw`2x + 5 = 0 \to x = -\frac{5}{2}`, say: "Igualamos a cero el segundo factor." },
    ],
    answer: "x = 3 y x = −5/2",
    answerTex: String.raw`x_1 = 3 \qquad x_2 = -\frac{5}{2}`,
  },
  {
    title: "Ecuación bicuadrada",
    level: "medio",
    lesson: 7,
    statement: "Resuelve: $$x^4 - 13x^2 + 36 = 0$$",
    steps: [
      { tex: String.raw`t = x^2 \qquad t^2 - 13t + 36 = 0`, say: "Cambiamos x² por t, porque solo aparecen x a la cuarta y x al cuadrado." },
      { tex: String.raw`t = \frac{13 \pm 5}{2} \qquad t_1 = 9 \quad t_2 = 4`, say: "Resolvemos la ecuación de segundo grado en t." },
      { tex: String.raw`x^2 = 9 \to x = \pm 3 \qquad x^2 = 4 \to x = \pm 2`, say: "Deshacemos el cambio: cada t positiva da dos soluciones." },
    ],
    answer: "x = 3, −3, 2 y −2",
    answerTex: String.raw`x = \pm 3 \qquad x = \pm 2`,
  },
  {
    title: "El precio del aceite barato",
    level: "medio",
    lesson: 3,
    statement: "Un aceite de 4,25 €/L se obtiene mezclando un 70 % de aceite virgen de 5 €/L y un 30 % de otro más barato. ¿Cuánto cuesta el litro del barato?",
    steps: [
      { tex: String.raw`0{,}70 \cdot 5 + 0{,}30\,x = 4{,}25`, say: "En un litro de mezcla hay 0,7 L del virgen y 0,3 L del barato: sumamos sus costes." },
      { tex: String.raw`3{,}5 + 0{,}3x = 4{,}25 \;\Rightarrow\; 0{,}3x = 0{,}75`, say: "Calculamos el primer producto y pasamos el número." },
      { tex: String.raw`x = 2{,}5 \text{ €/L}`, say: "Dividimos entre 0,3." },
    ],
    answer: "2,50 € el litro",
  },
  {
    title: "La nota que necesita",
    level: "medio",
    lesson: 8,
    statement: "La nota final de una asignatura es el 70 % del examen escrito y el 30 % de la lectura. Ana tiene un 5 en lectura. ¿Qué nota necesita en el escrito para aprobar con al menos un 6?",
    steps: [
      { tex: String.raw`0{,}7\,x + 0{,}3 \cdot 5 \geq 6`, say: "Escribimos la nota final y pedimos que sea 6 o más." },
      { tex: String.raw`0{,}7\,x \geq 4{,}5`, say: "Pasamos el 1,5 al otro lado." },
      { tex: String.raw`x \geq \frac{4{,}5}{0{,}7} \approx 6{,}43`, say: "Dividimos entre 0,7, que es positivo: el sentido no cambia." },
    ],
    answer: "Necesita al menos un 6,43 en el escrito",
  },
  {
    title: "Área 40 y perímetro 26",
    level: "medio",
    lesson: 6,
    statement: "Un rectángulo tiene 40 cm² de área y 26 cm de perímetro. ¿Cuánto miden sus lados?",
    steps: [
      { tex: String.raw`x + y = 13 \;\Rightarrow\; y = 13 - x`, say: "La mitad del perímetro es base más altura." },
      { tex: String.raw`x\,(13 - x) = 40 \;\Rightarrow\; x^2 - 13x + 40 = 0`, say: "Escribimos el área y lo pasamos todo a un lado." },
      { tex: String.raw`x = \frac{13 \pm \sqrt{169 - 160}}{2} = \frac{13 \pm 3}{2}`, say: "Aplicamos la fórmula." },
      { tex: String.raw`x = 8 \;\text{ o }\; x = 5`, say: "Las dos soluciones dan el mismo rectángulo, girado." },
    ],
    answer: "Los lados miden 5 cm y 8 cm",
  },
  {
    title: "Una inecuación",
    level: "reto",
    lesson: 8,
    statement: "Resuelve la inecuación y representa la solución: $$3x - 5 < x + 3$$",
    steps: [
      { tex: String.raw`3x - x < 3 + 5`, say: "Pasamos los términos de un lado a otro, como en una ecuación." },
      { tex: String.raw`2x < 8 \paso x < 4`, say: "Dividimos entre 2, que es positivo, así que el sentido de la desigualdad no cambia." },
      { tex: String.raw`(-\infty,\ 4)`, say: "Escribimos la solución: los números menores que 4, sin el 4, con punto hueco.", fig: { from: 0 } },
    ],
    answer: "x < 4",
    answerTex: String.raw`x < 4 \qquad (-\infty,\ 4)`,
  },
  {
    title: "Dos números consecutivos",
    level: "reto",
    lesson: 6,
    statement: <p>El producto de dos números enteros consecutivos es 156. ¿Cuáles son?</p>,
    steps: [
      { tex: String.raw`x\,(x + 1) = 156`, say: "Llamamos x al primero y x + 1 al siguiente, y planteamos el producto." },
      { tex: String.raw`x^2 + x - 156 = 0 \qquad \Delta = 1 + 624 = 625`, say: "Pasamos la ecuación a la forma general." },
      { tex: String.raw`x = \frac{-1 \pm 25}{2} \qquad x_1 = 12 \quad x_2 = -13`, say: "Aplicamos la fórmula: las dos soluciones valen, porque son enteros." },
    ],
    answer: "12 y 13, o bien −13 y −12",
  },
  {
    title: "Un cateto de 4/5 de la hipotenusa",
    level: "reto",
    lesson: 6,
    statement: String.raw`En un triángulo rectángulo, un cateto mide $\frac{4}{5}$ de la hipotenusa y el otro, 8 cm menos que la hipotenusa. Halla su perímetro.`,
    steps: [
      { tex: String.raw`\left(\frac{4h}{5}\right)^2 + (h - 8)^2 = h^2`, say: "Llamamos h a la hipotenusa y aplicamos Pitágoras." },
      { tex: String.raw`\frac{16h^2}{25} - 16h + 64 = 0 \;\Rightarrow\; h^2 - 25h + 100 = 0`, say: "Los h² se anulan con el de la derecha; multiplicamos por 25 y dividimos entre 16." },
      { tex: String.raw`h = \frac{25 \pm 15}{2} \;\Rightarrow\; h = 20 \ \text{o}\ h = 5`, say: "Resolvemos." },
      { tex: String.raw`h = 20: \ 16,\ 12,\ 20 \qquad P = 48 \text{ cm}`, say: "Con h = 5 el segundo cateto saldría negativo: nos quedamos con 20." },
    ],
    answer: "Catetos de 16 y 12 cm, hipotenusa de 20 cm: perímetro de 48 cm",
  },
  {
    title: "Dos personas haciendo un trabajo",
    level: "reto",
    lesson: 7,
    statement: "Una persona tarda 5 horas más que otra en hacer un trabajo. Juntas lo terminan en 6 horas. ¿Cuánto tarda cada una por separado?",
    steps: [
      { tex: String.raw`\frac{1}{x} + \frac{1}{x + 5} = \frac{1}{6}`, say: "En una hora, cada una hace una fracción del trabajo; juntas hacen un sexto." },
      { tex: String.raw`6\,(x + 5) + 6x = x\,(x + 5)`, say: "Multiplicamos por 6x(x + 5) para quitar denominadores." },
      { tex: String.raw`x^2 - 7x - 30 = 0 \;\Rightarrow\; x = \frac{7 \pm 13}{2}`, say: "Lo pasamos todo a un lado y aplicamos la fórmula." },
      { tex: String.raw`x = 10 \qquad x + 5 = 15`, say: "La solución negativa no vale: un tiempo es positivo." },
    ],
    answer: "Una tarda 10 horas y la otra, 15",
  },
];

function Parabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={3} y0={-4} y1={6} label="Parábola y = 2x² − 3x − 2">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 * x * x - 3 * x - 2} from={-1.6} to={2.8} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={2} y={0} color={C.derivative} label="2" />
            <Dot a={a} x={-0.5} y={0} color={C.derivative} label="−1/2" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Inecuacion({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Solución x menor que 4" min={-2} max={8} tick={1} every={1} height={180} y={110} fmt={(v) => (v < 0 ? `−${-v}` : String(v))}>
      {(line) => (
        <>
          <line x1={line.x(4)} x2={line.x(4) - (line.x(4) - line.x(-2) + 14) * k} y1={line.y - 12} y2={line.y - 12} stroke={C.curve} strokeWidth={5} strokeLinecap="round" />
          <circle cx={line.x(4)} cy={line.y - 12} r={7} fill="#fffef7" stroke={C.curve} strokeWidth={2.4} />
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  Parabola,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  Inecuacion,
  null,
  null,
  null,
];

export default function EcuacionesEjercicios() {
  return (
    <ExerciseNotebook id="e4e-ecuaciones" title="Ecuaciones e inecuaciones" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ECUACIONES4_EJERCICIOS };
