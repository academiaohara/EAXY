"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dot, Ejes, type Axes } from "../ejes";

/** 1.º Bachillerato · 01 Números reales y complejos. Logaritmos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Valor absoluto y entornos",
    level: "basico",
    lesson: 5,
    statement: "Resuelve y escribe la solución como intervalo: $$|x - 3| < 2$$",
    steps: [
      { say: "Interpretamos |x − 3| como la distancia de x a 3: buscamos los puntos a menos de 2 del 3." },
      { tex: String.raw`-2 < x - 3 < 2 \paso 1 < x < 5`, say: "Sumamos 3 en los tres miembros.", fig: { from: 0 } },
      { tex: String.raw`(1,\ 5)`, say: "Lo escribimos como el entorno de centro 3 y radio 2." },
    ],
    answer: "(1, 5)",
    answerTex: String.raw`|x - 3| < 2 \iff x \in (1,\ 5)`,
  },
  {
    title: "Producto de complejos",
    level: "basico",
    lesson: 9,
    statement: String.raw`Calcula: $$(3 + 2i) \cdot (1 - i)$$`,
    steps: [
      { tex: String.raw`3 - 3i + 2i - 2i^2`, say: "Multiplicamos como dos binomios." },
      { tex: String.raw`i^2 = -1 \to -2i^2 = 2`, say: "Sustituimos i² por −1." },
      { tex: String.raw`(3 + 2) + (-3 + 2)\,i = 5 - i`, say: "Juntamos parte real y parte imaginaria." },
    ],
    answer: "5 − i",
    answerTex: String.raw`(3 + 2i)(1 - i) = 5 - i`,
  },
  {
    title: "A distancia 6 de −3",
    level: "basico",
    lesson: 3,
    statement: String.raw`Halla los números reales que están a distancia 6 de $-3$.`,
    steps: [
      { tex: String.raw`|x - (-3)| = 6 \;\Rightarrow\; |x + 3| = 6`, say: "La distancia entre dos números es el valor absoluto de su diferencia." },
      { tex: String.raw`x + 3 = 6 \quad \text{o} \quad x + 3 = -6`, say: "Un valor absoluto igual a 6 deja dos posibilidades." },
      { tex: String.raw`x = 3 \quad \text{o} \quad x = -9`, say: "Despejamos en cada una." },
    ],
    answer: "3 y −9",
    answerTex: String.raw`x = 3,\ x = -9`,
  },
  {
    title: "Cociente de complejos",
    level: "medio",
    lesson: 9,
    statement: String.raw`Calcula en forma binómica: $$\frac{2 + i}{1 - i}$$`,
    steps: [
      { tex: String.raw`\frac{(2 + i)(1 + i)}{(1 - i)(1 + i)}`, say: "Multiplicamos arriba y abajo por el conjugado del denominador." },
      { tex: String.raw`\frac{2 + 2i + i + i^2}{1 - i^2} = \frac{1 + 3i}{2}`, say: "Operamos: abajo queda un número real, 1 + 1 = 2." },
      { tex: String.raw`\frac{1}{2} + \frac{3}{2}\,i`, say: "Separamos parte real e imaginaria." },
    ],
    answer: "1/2 + (3/2)i",
    answerTex: String.raw`\frac{2 + i}{1 - i} = \frac{1}{2} + \frac{3}{2}\,i`,
  },
  {
    title: "Forma polar",
    level: "medio",
    lesson: 11,
    statement: String.raw`Expresa en forma polar: $$z = 1 + \sqrt{3}\,i$$`,
    steps: [
      { tex: String.raw`|z| = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{4} = 2`, say: "Calculamos el módulo: la distancia al origen." },
      { tex: String.raw`\operatorname{tg}\alpha = \frac{\sqrt{3}}{1} \to \alpha = 60^{\circ}`, say: "Calculamos el argumento: está en el primer cuadrante, así que es 60°.", fig: { from: 0 } },
      { tex: String.raw`z = 2_{60^{\circ}}`, say: "Escribimos la forma polar: módulo y argumento." },
    ],
    answer: "z = 2 con argumento 60°",
    answerTex: String.raw`z = 2_{60^{\circ}}`,
  },
  {
    title: "El inverso de un complejo",
    level: "medio",
    lesson: 9,
    statement: String.raw`Calcula el inverso de $z = 2 + 3i$ en forma binómica.`,
    steps: [
      { tex: String.raw`\frac{1}{2 + 3i} = \frac{2 - 3i}{(2 + 3i)(2 - 3i)}`, say: "Multiplicamos arriba y abajo por el conjugado." },
      { tex: String.raw`(2 + 3i)(2 - 3i) = 4 + 9 = 13`, say: "Abajo queda la suma de los cuadrados: un número real." },
      { tex: String.raw`z^{-1} = \frac{2}{13} - \frac{3}{13}\,i`, say: "Separamos parte real y parte imaginaria." },
    ],
    answer: "2/13 − (3/13) i",
    answerTex: String.raw`\frac{2}{13} - \frac{3}{13}\,i`,
  },
  {
    title: "Parte real igual a la imaginaria",
    level: "medio",
    lesson: 9,
    statement: String.raw`Halla $a$ para que el producto $(a + i)(2 - i)$ tenga la parte real igual a la imaginaria.`,
    steps: [
      { tex: String.raw`(a + i)(2 - i) = 2a - ai + 2i - i^2`, say: "Multiplicamos como binomios." },
      { tex: String.raw`= (2a + 1) + (2 - a)\,i`, say: "Usamos i² = −1 y agrupamos." },
      { tex: String.raw`2a + 1 = 2 - a \;\Rightarrow\; a = \frac{1}{3}`, say: "Igualamos las dos partes y despejamos." },
    ],
    answer: "a = 1/3",
    answerTex: String.raw`a = \frac{1}{3}`,
  },
  {
    title: "La energía de un terremoto",
    level: "medio",
    lesson: 14,
    statement: String.raw`La energía $E$ (en ergios) de un terremoto de magnitud $M$ cumple $\log E = 11{,}4 + 1{,}5\,M$. ¿Cuántas veces más energía libera un terremoto de magnitud 6 que uno de magnitud 4?`,
    steps: [
      { tex: String.raw`\log E_6 = 11{,}4 + 9 = 20{,}4 \qquad \log E_4 = 11{,}4 + 6 = 17{,}4`, say: "Sustituimos cada magnitud." },
      { tex: String.raw`\log \frac{E_6}{E_4} = 20{,}4 - 17{,}4 = 3`, say: "El logaritmo de un cociente es la resta de logaritmos." },
      { tex: String.raw`\frac{E_6}{E_4} = 10^3 = 1\,000`, say: "Deshacemos el logaritmo decimal." },
    ],
    answer: "Mil veces más",
  },
  {
    title: "Raíces cúbicas de 8",
    level: "reto",
    lesson: 13,
    statement: <p>Calcula las tres raíces cúbicas de 8 y represéntalas.</p>,
    steps: [
      { tex: String.raw`8 = 8_{0^{\circ}} \qquad \sqrt[3]{8} = 2`, say: "Calculamos el módulo de las raíces: la raíz cúbica de 8." },
      { tex: String.raw`\frac{0^{\circ} + 360^{\circ}\,k}{3} = 0^{\circ},\ 120^{\circ},\ 240^{\circ}`, say: "Repartimos la vuelta en tres para los argumentos." },
      { tex: String.raw`2_{0^{\circ}} \qquad 2_{120^{\circ}} = -1 + \sqrt{3}\,i \qquad 2_{240^{\circ}} = -1 - \sqrt{3}\,i`, say: "Escribimos las tres raíces.", note: "En el plano son los vértices de un triángulo equilátero.", fig: { from: 0 } },
    ],
    answer: "2, −1 + √3 i y −1 − √3 i",
    answerTex: String.raw`2 \qquad -1 + \sqrt{3}\,i \qquad -1 - \sqrt{3}\,i`,
  },
  {
    title: "Propiedades de los logaritmos",
    level: "reto",
    lesson: 15,
    statement: String.raw`Calcula: $$\log_2 32 - \log_3 \frac{1}{9} + \log 0{,}01$$`,
    steps: [
      { tex: String.raw`\log_2 32 = 5`, say: "Buscamos el exponente: 2 elevado a 5 es 32." },
      { tex: String.raw`\log_3 \tfrac{1}{9} = \log_3 3^{-2} = -2`, say: "Escribimos el inverso como exponente negativo." },
      { tex: String.raw`\log 0{,}01 = \log 10^{-2} = -2`, say: "Escribimos 0,01 como potencia de 10, la base del logaritmo decimal." },
      { tex: String.raw`5 - (-2) + (-2) = 5`, say: "Operamos con cuidado con los signos al restar." },
    ],
    answer: "El resultado es 5",
  },
  {
    title: "Las raíces cuartas de −16",
    level: "reto",
    lesson: 13,
    statement: String.raw`Resuelve $z^4 + 16 = 0$ en los complejos.`,
    steps: [
      { tex: String.raw`z^4 = -16 = 16_{180^\circ}`, say: "Despejamos y escribimos −16 en forma polar: módulo 16 y argumento 180°." },
      { tex: String.raw`r = \sqrt[4]{16} = 2`, say: "El módulo de las raíces es la raíz cuarta del módulo." },
      { tex: String.raw`\theta = \frac{180^\circ + 360^\circ k}{4} = 45^\circ,\ 135^\circ,\ 225^\circ,\ 315^\circ`, say: "Los argumentos se reparten cada 90°." },
      { tex: String.raw`z = \pm\sqrt{2} \pm \sqrt{2}\,i`, say: "Pasamos a binómica: 2 cos 45° = 2 sen 45° = raíz de 2." },
    ],
    answer: "Las cuatro combinaciones de ±√2 ± √2 i",
    answerTex: String.raw`z = \pm\sqrt{2} \pm \sqrt{2}\,i`,
  },
];

function Entorno({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Entorno de centro 3 y radio 2" min={-1} max={7} tick={1} every={1} height={180} y={120} fmt={(v) => (v < 0 ? `−${-v}` : String(v))}>
      {(line) => (
        <>
          <circle cx={line.x(3)} cy={line.y} r={6} fill={C.derivative} />
          <g opacity={k}>
            <line x1={line.x(1)} x2={line.x(5)} y1={line.y - 18} y2={line.y - 18} stroke={C.curve} strokeWidth={5} />
            <circle cx={line.x(1)} cy={line.y - 18} r={7} fill="#fffef7" stroke={C.curve} strokeWidth={2.4} />
            <circle cx={line.x(5)} cy={line.y - 18} r={7} fill="#fffef7" stroke={C.curve} strokeWidth={2.4} />
            <text x={line.x(2)} y={line.y - 30} textAnchor="middle" fontSize={14} fill={C.curve}>
              2
            </text>
            <text x={line.x(4)} y={line.y - 30} textAnchor="middle" fontSize={14} fill={C.curve}>
              2
            </text>
          </g>
        </>
      )}
    </NumberLine>
  );
}

function Vec({ a, x, y, color, k = 1 }: { a: Axes; x: number; y: number; color: string; k?: number }) {
  return <line x1={a.X(0)} y1={a.Y(0)} x2={a.X(x * k)} y2={a.Y(y * k)} stroke={color} strokeWidth={2.8} />;
}

function Polar({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const s3 = Math.sqrt(3);
  return (
    <Ejes x0={-1} x1={3} y0={-0.5} y1={2.3} sx={0.5} sy={0.5} step={2} label="z = 1 + raíz de 3 i en el plano complejo">
      {(a) => (
        <>
          <Vec a={a} x={1} y={s3} color={C.curve} />
          <line x1={a.X(1)} x2={a.X(1)} y1={a.Y(0)} y2={a.Y(s3)} stroke={C.muted} strokeDasharray="4 4" />
          <Dot a={a} x={1} y={s3} label="z" />
          <path
            d={`M${a.X(0.5)},${a.Y(0)} A${a.X(0.5) - a.X(0)},${a.Y(0) - a.Y(0.5)} 0 0 0 ${a.X(0.5 * Math.cos((Math.PI / 3) * k))},${a.Y(0.5 * Math.sin((Math.PI / 3) * k))}`}
            fill="none"
            stroke={C.derivative}
            strokeWidth={2}
          />
          <Show at={2} beat={beat}>
            <text x={a.X(0.62)} y={a.Y(0.22)} fontSize={14} fill={C.derivative}>
              60°
            </text>
            <text x={a.X(0.3)} y={a.Y(1.05)} fontSize={15} fill={C.curve}>
              2
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function RaicesCubicas({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  const pts = [0, 120, 240].map((d) => [2 * Math.cos((d * Math.PI) / 180), 2 * Math.sin((d * Math.PI) / 180)] as const);
  return (
    <Ejes x0={-3.5} x1={3.5} y0={-2.45} y1={2.45} sx={0.5} sy={0.5} step={2} label="Raíces cúbicas de 8">
      {(a) => (
        <>
          <ellipse cx={a.X(0)} cy={a.Y(0)} rx={a.X(2) - a.X(0)} ry={a.Y(0) - a.Y(2)} fill="none" stroke={C.muted} strokeDasharray="5 5" />
          <path d={`M${pts.map(([x, y]) => `${a.X(x)},${a.Y(y)}`).join(" L")} Z`} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={2} opacity={k} />
          {pts.map(([x, y], i) => (
            <g key={i} opacity={i === 0 ? 1 : k}>
              <Vec a={a} x={x} y={y} color={C.curve} />
              <Dot a={a} x={x} y={y} color={C.derivative} />
            </g>
          ))}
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
  Polar,
  null,
  null,
  null,
  RaicesCubicas,
  null,
  null,
];

export default function NumerosEjercicios() {
  return (
    <ExerciseNotebook
      id="e1b-numeros"
      title="Números reales y complejos. Logaritmos"
      level="1.º de Bachillerato"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as NUMEROS1B_EJERCICIOS };
