"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 1.º Bachillerato CCSS · 01 Números reales: potencias, radicales y logaritmos. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Valor absoluto e intervalos",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve y escribe la solución como intervalo: $$|x + 1| \le 3$$`,
    steps: [
      { say: "Interpretamos |x + 1| como la distancia de x a −1: buscamos los puntos a 3 o menos de −1." },
      { tex: String.raw`-3 \leq x + 1 \leq 3 \paso -4 \leq x \leq 2`, say: "Restamos 1 en los tres miembros.", fig: { from: 0 } },
      { tex: String.raw`[-4,\ 2]`, say: "Escribimos el intervalo con corchetes, porque los extremos entran." },
    ],
    answer: "[−4, 2]",
    answerTex: String.raw`[-4,\ 2]`,
  },
  {
    title: "Potencias de exponente negativo",
    level: "basico",
    lesson: 7,
    statement: String.raw`Simplifica: $$\left(2^{-3} \cdot 4^2\right) : 8^{-1}$$`,
    steps: [
      { tex: String.raw`4^2 = 2^4 \qquad 8^{-1} = 2^{-3}`, say: "Pasamos todo a base 2." },
      { tex: String.raw`2^{-3 + 4 - (-3)} = 2^{4}`, say: "Sumamos exponentes en el producto y restamos en el cociente." },
      { tex: String.raw`2^4 = 16`, say: "Calculamos la potencia." },
    ],
    answer: "16",
    answerTex: String.raw`(2^{-3} \cdot 4^2) : 8^{-1} = 16`,
  },
  {
    title: "La deuda por habitante",
    level: "basico",
    lesson: 13,
    statement: String.raw`Un país tiene una deuda de $1{,}6 \cdot 10^{12}$ € y $4{,}8 \cdot 10^{7}$ habitantes. ¿Cuánto debe cada habitante?`,
    steps: [
      { tex: String.raw`\frac{1{,}6 \cdot 10^{12}}{4{,}8 \cdot 10^{7}} = \frac{1{,}6}{4{,}8} \cdot 10^{5}`, say: "Dividimos los números por un lado y las potencias por otro." },
      { tex: String.raw`0{,}333\ldots \cdot 10^5 = 3{,}33 \cdot 10^4 \text{ €}`, say: "Ajustamos a notación científica." },
    ],
    answer: "Unos 33 300 € por habitante",
    answerTex: String.raw`3{,}33 \cdot 10^4 \text{ €}`,
  },
  {
    title: "Logaritmos con la definición",
    level: "basico",
    lesson: 14,
    statement: String.raw`Calcula sin calculadora: $\log_2 32$, $\log_3 \frac{1}{9}$ y $\log 0{,}001$.`,
    steps: [
      { tex: String.raw`\log_2 32 = 5 \quad \text{porque} \quad 2^5 = 32`, say: "Buscamos a qué hay que elevar la base para obtener el número." },
      { tex: String.raw`\log_3 \frac{1}{9} = -2 \quad \text{porque} \quad 3^{-2} = \frac{1}{9}`, say: "Un número menor que 1 tiene logaritmo negativo." },
      { tex: String.raw`\log 0{,}001 = -3 \quad \text{porque} \quad 10^{-3} = 0{,}001`, say: "Sin base escrita, la base es 10." },
    ],
    answer: "5; −2; −3",
    answerTex: String.raw`5 \qquad -2 \qquad -3`,
  },
  {
    title: "Exponente racional",
    level: "medio",
    lesson: 9,
    statement: String.raw`Calcula: $$27^{2/3} \qquad 16^{-3/4}$$`,
    steps: [
      { tex: String.raw`27^{2/3} = \left(\sqrt[3]{27}\right)^2 = 3^2 = 9`, say: "Escribimos el denominador como índice de la raíz." },
      { tex: String.raw`16^{-3/4} = \frac{1}{\left(\sqrt[4]{16}\right)^3} = \frac{1}{2^3} = \frac{1}{8}`, say: "Pasamos al inverso por el signo menos." },
    ],
    answer: "9 y 1/8",
    answerTex: String.raw`27^{2/3} = 9 \qquad 16^{-3/4} = \frac{1}{8}`,
  },
  {
    title: "Racionalizar con dos raíces",
    level: "medio",
    lesson: 12,
    statement: String.raw`Racionaliza: $$\frac{6}{\sqrt{5} - \sqrt{2}}$$`,
    steps: [
      { tex: String.raw`\frac{6\,(\sqrt{5} + \sqrt{2})}{(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2})}`, say: "Multiplicamos por el conjugado." },
      { tex: String.raw`\frac{6\,(\sqrt{5} + \sqrt{2})}{5 - 2} = \frac{6\,(\sqrt{5} + \sqrt{2})}{3}`, say: "Operamos el denominador: suma por diferencia." },
      { tex: String.raw`2\,(\sqrt{5} + \sqrt{2})`, say: "Simplificamos." },
    ],
    answer: "2(√5 + √2)",
    answerTex: String.raw`\frac{6}{\sqrt{5} - \sqrt{2}} = 2\,(\sqrt{5} + \sqrt{2})`,
  },
  {
    title: "Sumar radicales",
    level: "medio",
    lesson: 11,
    statement: String.raw`Simplifica $\sqrt{50} - 2\sqrt{18} + \sqrt{8}$.`,
    steps: [
      { tex: String.raw`\sqrt{50} = 5\sqrt{2} \quad \sqrt{18} = 3\sqrt{2} \quad \sqrt{8} = 2\sqrt{2}`, say: "Extraemos factores: 50 = 25 · 2, 18 = 9 · 2, 8 = 4 · 2." },
      { tex: String.raw`5\sqrt{2} - 6\sqrt{2} + 2\sqrt{2} = \sqrt{2}`, say: "Ya son semejantes: sumamos los coeficientes." },
    ],
    answer: "√2",
    answerTex: String.raw`\sqrt{2}`,
  },
  {
    title: "Propiedades de los logaritmos",
    level: "reto",
    lesson: 15,
    statement: String.raw`Sabiendo que $\log 2 \approx 0{,}301$, calcula $\log 40$ y $\log 0{,}5$.`,
    steps: [
      { tex: String.raw`\log 40 = \log(4 \cdot 10) = 2\log 2 + \log 10`, say: "Escribimos el logaritmo del producto como suma de logaritmos." },
      { tex: String.raw`2 \cdot 0{,}301 + 1 = 1{,}602`, say: "Sustituimos: el logaritmo decimal de 10 es 1." },
      { tex: String.raw`\log 0{,}5 = \log \tfrac{1}{2} = -\log 2 \approx -0{,}301`, say: "Cambiamos el signo, porque es un inverso." },
    ],
    answer: "log 40 ≈ 1,602 y log 0,5 ≈ −0,301",
    answerTex: String.raw`\log 40 \approx 1{,}602 \qquad \log 0{,}5 \approx -0{,}301`,
  },
  {
    title: "Ecuación exponencial",
    level: "reto",
    lesson: 15,
    statement: "Resuelve: $$2^x = 50$$",
    steps: [
      { tex: String.raw`\log 2^x = \log 50 \paso x \log 2 = \log 50`, say: "Tomamos logaritmos: el exponente baja multiplicando." },
      { tex: String.raw`x = \frac{\log 50}{\log 2} \approx \frac{1{,}699}{0{,}301} \approx 5{,}64`, say: "Despejamos y usamos la calculadora.", fig: { from: 0 } },
    ],
    answer: "x ≈ 5,64",
    answerTex: String.raw`x = \log_2 50 \approx 5{,}64`,
  },
  {
    title: "¿Cuándo se duplica la población?",
    level: "reto",
    lesson: 15,
    statement: "Una población crece un 2 % cada año. ¿Cuántos años tarda en duplicarse?",
    steps: [
      { tex: String.raw`P_0 \cdot 1{,}02^t = 2P_0 \;\Rightarrow\; 1{,}02^t = 2`, say: "Cada año se multiplica por 1,02." },
      { tex: String.raw`t = \frac{\log 2}{\log 1{,}02} = \frac{0{,}3010}{0{,}0086} \approx 35`, say: "Tomamos logaritmos para bajar el exponente." },
    ],
    answer: "Unos 35 años",
  },
];

function Entorno({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Puntos a 3 unidades o menos de −1" min={-6} max={4} tick={1} every={1} height={180} y={120} fmt={(v) => (v < 0 ? `−${-v}` : String(v))}>
      {(line) => (
        <>
          <circle cx={line.x(-1)} cy={line.y} r={6} fill={C.derivative} />
          <g opacity={k}>
            <line x1={line.x(-4)} x2={line.x(2)} y1={line.y - 18} y2={line.y - 18} stroke={C.curve} strokeWidth={5} />
            <circle cx={line.x(-4)} cy={line.y - 18} r={7} fill={C.curve} />
            <circle cx={line.x(2)} cy={line.y - 18} r={7} fill={C.curve} />
          </g>
        </>
      )}
    </NumberLine>
  );
}

function Exponencial({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={7} y0={0} y1={70} sy={10} step={2} label="2 elevado a x corta a y = 50">
      {(a) => (
        <>
          <line x1={a.X(-1)} x2={a.X(7)} y1={a.Y(50)} y2={a.Y(50)} stroke={C.secant} strokeDasharray="6 4" />
          <Curve a={a} f={(x) => 2 ** x} from={-1} to={6.2} k={k} />
          <Show at={2} beat={beat}>
            <Dot a={a} x={Math.log2(50)} y={50} color={C.derivative} label="5,64" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Entorno,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  Exponencial,
  null,
];

export default function NumerosEjercicios() {
  return (
    <ExerciseNotebook
      id="e1c-numeros"
      title="Números reales: potencias, radicales y logaritmos"
      level="1.º de Bachillerato CCSS"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as NUMEROS1C_EJERCICIOS };
