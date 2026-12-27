"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine, type Line } from "../../naturales-1eso/shared";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO B · 01 Números reales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De desigualdad a intervalo",
    level: "basico",
    lesson: 3,
    statement: String.raw`Escribe como intervalo y representa: $$-2 \le x < 3$$`,
    steps: [
      { say: "Cerramos el −2 con corchete y punto lleno, porque está incluido." },
      { say: "Abrimos el 3 con paréntesis y punto hueco, porque no está incluido." },
      { tex: String.raw`[-2,\ 3)`, say: "Escribimos el intervalo semiabierto.", fig: { from: 0 } },
    ],
    answer: "[−2, 3)",
    answerTex: String.raw`[-2,\ 3)`,
  },
  {
    title: "Semirrectas",
    level: "basico",
    lesson: 4,
    statement: String.raw`Escribe como intervalo: $$x > 1 \qquad x \le 0$$`,
    steps: [
      { tex: String.raw`x > 1 \to (1,\ +\infty)`, say: "Escribimos los mayores que 1, sin el 1; por la derecha no termina." },
      { tex: String.raw`x \leq 0 \to (-\infty,\ 0]`, say: "Escribimos los menores o iguales que 0: hacia la izquierda sin fin, con el 0.", fig: { from: 0 } },
    ],
    answer: "(1, +∞) y (−∞, 0]",
    answerTex: String.raw`(1,\ +\infty) \qquad (-\infty,\ 0]`,
  },
  {
    title: "El error de tomar 3,14",
    level: "basico",
    lesson: 11,
    statement: String.raw`Tomamos 3,14 como valor de $\pi = 3{,}14159\ldots$ Calcula el error absoluto y el error relativo.`,
    steps: [
      { tex: String.raw`E_a = |3{,}14159 - 3{,}14| = 0{,}00159`, say: "El error absoluto es la diferencia entre el valor real y el aproximado, en positivo." },
      { tex: String.raw`E_r = \frac{0{,}00159}{3{,}14159} \approx 0{,}0005`, say: "El error relativo compara ese error con el tamaño del valor real." },
      { tex: String.raw`0{,}0005 = 0{,}05\,\%`, say: "Lo expresamos en porcentaje." },
    ],
    answer: "Error absoluto 0,00159; error relativo del 0,05 %, aproximadamente",
  },
  {
    title: "Simplificar índices",
    level: "basico",
    lesson: 7,
    statement: String.raw`Simplifica: a) $\sqrt[6]{a^4}$ b) $\sqrt[4]{9}$`,
    steps: [
      { tex: String.raw`\sqrt[6]{a^4} = a^{4/6} = a^{2/3} = \sqrt[3]{a^2}`, say: "Pasamos a potencia y simplificamos la fracción del exponente." },
      { tex: String.raw`\sqrt[4]{9} = \sqrt[4]{3^2} = 3^{2/4} = 3^{1/2} = \sqrt{3}`, say: "Escribimos 9 como 3² y hacemos lo mismo." },
    ],
    answer: "a) ∛(a²); b) √3",
    answerTex: String.raw`\sqrt[3]{a^2} \qquad \sqrt{3}`,
  },
  {
    title: "Intersección de intervalos",
    level: "medio",
    lesson: 3,
    statement: String.raw`Calcula: $$[-1, 4) \cap (2, 6]$$`,
    steps: [
      { say: "Buscamos los números que están en los dos intervalos a la vez." },
      { say: "Dibujamos los dos sobre la misma recta y nos quedamos con la parte común.", fig: { from: 0 } },
      { tex: String.raw`[-1,\ 4) \cap (2,\ 6] = (2,\ 4)`, say: "Escribimos el resultado: empieza en 2 y acaba en 4, sin incluir ninguno." },
    ],
    answer: "(2, 4)",
    answerTex: String.raw`(2,\ 4)`,
  },
  {
    title: "Radicales de distinto índice",
    level: "medio",
    lesson: 6,
    statement: String.raw`Calcula como un solo radical: $$\sqrt{2} \cdot \sqrt[3]{2}$$`,
    steps: [
      { tex: String.raw`\sqrt{2} \cdot \sqrt[3]{2} = 2^{1/2} \cdot 2^{1/3}`, say: "Pasamos los radicales a potencias de exponente fraccionario." },
      { tex: String.raw`2^{1/2 + 1/3} = 2^{5/6}`, say: "Sumamos los exponentes, porque la base es la misma." },
      { tex: String.raw`2^{5/6} = \sqrt[6]{2^5} = \sqrt[6]{32}`, say: "Lo volvemos a escribir como radical." },
    ],
    answer: "La raíz sexta de 32",
    answerTex: String.raw`\sqrt{2} \cdot \sqrt[3]{2} = \sqrt[6]{32}`,
  },
  {
    title: "El cuadrado de un binomio con raíces",
    level: "medio",
    lesson: 8,
    statement: String.raw`Desarrolla y simplifica: $$\left(2\sqrt{3} - 1\right)^2$$`,
    steps: [
      { tex: String.raw`(2\sqrt{3})^2 - 2 \cdot 2\sqrt{3} \cdot 1 + 1^2`, say: "Aplicamos el cuadrado de una diferencia." },
      { tex: String.raw`(2\sqrt{3})^2 = 4 \cdot 3 = 12`, say: "Elevamos al cuadrado el número y la raíz por separado." },
      { tex: String.raw`12 - 4\sqrt{3} + 1 = 13 - 4\sqrt{3}`, say: "Juntamos los números sin raíz." },
    ],
    answer: "13 − 4√3",
    answerTex: String.raw`13 - 4\sqrt{3}`,
  },
  {
    title: "La luz del Sol",
    level: "medio",
    lesson: 13,
    statement: String.raw`La luz del Sol tarda unos 8 minutos y 20 segundos en llegar a la Tierra y viaja a $3 \cdot 10^5$ km/s. ¿A qué distancia está el Sol?`,
    steps: [
      { tex: String.raw`8 \cdot 60 + 20 = 500 \text{ s} = 5 \cdot 10^2 \text{ s}`, say: "Pasamos el tiempo a segundos, como la velocidad." },
      { tex: String.raw`d = 3 \cdot 10^5 \cdot 5 \cdot 10^2 = 15 \cdot 10^7`, say: "Multiplicamos velocidad por tiempo: números por un lado y potencias por otro." },
      { tex: String.raw`15 \cdot 10^7 = 1{,}5 \cdot 10^8 \text{ km}`, say: "Ajustamos a notación científica." },
    ],
    answer: "Unos 1,5 · 10⁸ km, 150 millones de kilómetros",
    answerTex: String.raw`1{,}5 \cdot 10^8 \text{ km}`,
  },
  {
    title: "Racionalizar con el conjugado",
    level: "reto",
    lesson: 9,
    statement: String.raw`Racionaliza: $$\frac{2 + \sqrt{3}}{2 - \sqrt{3}}$$`,
    steps: [
      { tex: String.raw`\frac{(2 + \sqrt{3})(2 + \sqrt{3})}{(2 - \sqrt{3})(2 + \sqrt{3})}`, say: "Multiplicamos arriba y abajo por el conjugado del denominador." },
      { tex: String.raw`\frac{4 + 4\sqrt{3} + 3}{4 - 3}`, say: "Desarrollamos: arriba, cuadrado de una suma; abajo, suma por diferencia." },
      { tex: String.raw`7 + 4\sqrt{3}`, say: "Simplificamos: el denominador vale 1." },
    ],
    answer: "7 + 4√3",
    answerTex: String.raw`\frac{2 + \sqrt{3}}{2 - \sqrt{3}} = 7 + 4\sqrt{3}`,
  },
  {
    title: "La Tierra y la Luna",
    level: "reto",
    lesson: 13,
    statement: String.raw`La masa de la Tierra es $5{,}97 \cdot 10^{24}$ kg y la de la Luna, $7{,}35 \cdot 10^{22}$ kg. ¿Cuántas veces mayor es la de la Tierra?`,
    steps: [
      { tex: String.raw`\frac{5{,}97 \cdot 10^{24}}{7{,}35 \cdot 10^{22}} = \frac{5{,}97}{7{,}35} \cdot 10^{2}`, say: "Dividimos números y potencias por separado." },
      { tex: String.raw`0{,}812 \cdot 10^{2} \approx 81{,}2`, say: "Redondeamos a tres cifras significativas, como los datos." },
    ],
    answer: "Unas 81 veces mayor",
    answerTex: String.raw`\approx 81{,}2`,
  },
];

const fmt = (v: number) => (v < 0 ? `−${-v}` : String(v));

/** Tramo de la recta con sus extremos llenos o huecos. */
function Tramo({ line, a, b, ca, cb, y, color, k = 1 }: { line: Line; a: number; b: number; ca: boolean | null; cb: boolean | null; y: number; color: string; k?: number }) {
  const xa = line.x(Math.max(a, line.min)),
    xb = line.x(Math.min(b, line.max));
  return (
    <g opacity={k}>
      <line x1={xa} x2={xa + (xb - xa) * k} y1={y} y2={y} stroke={color} strokeWidth={5} strokeLinecap="round" />
      {ca !== null && <circle cx={line.x(a)} cy={y} r={7} fill={ca ? color : "#fffef7"} stroke={color} strokeWidth={2.4} />}
      {cb !== null && <circle cx={line.x(b)} cy={y} r={7} fill={cb ? color : "#fffef7"} stroke={color} strokeWidth={2.4} />}
    </g>
  );
}

function Intervalo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Intervalo de −2 a 3" min={-4} max={5} tick={1} every={1} height={170} y={110} fmt={fmt}>
      {(line) => <Tramo line={line} a={-2} b={3} ca cb={false} y={line.y - 16} color={C.curve} k={k} />}
    </NumberLine>
  );
}

function Semirrectas({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Dos semirrectas" min={-4} max={5} tick={1} every={1} height={190} y={140} fmt={fmt}>
      {(line) => (
        <>
          <Tramo line={line} a={1} b={99} ca={false} cb={null} y={line.y - 16} color={C.curve} />
          <Tramo line={line} a={-99} b={0} ca={null} cb y={line.y - 46} color={C.secant} k={k} />
        </>
      )}
    </NumberLine>
  );
}

function Interseccion({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Intersección de dos intervalos" min={-2} max={7} tick={1} every={1} height={210} y={170} fmt={fmt}>
      {(line) => (
        <>
          <Tramo line={line} a={-1} b={4} ca cb={false} y={line.y - 70} color={C.curve} k={k} />
          <Tramo line={line} a={2} b={6} ca={false} cb y={line.y - 46} color={C.secant} k={k} />
          <rect x={line.x(2)} y={line.y - 84} width={line.x(4) - line.x(2)} height={50} fill={`${C.tangent}33`} opacity={k} />
          <Tramo line={line} a={2} b={4} ca={false} cb={false} y={line.y - 16} color={C.tangent} k={k} />
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Intervalo,
  Semirrectas,
  null,
  null,
  Interseccion,
  null,
  null,
  null,
  null,
  null,
];

export default function RealesEjercicios() {
  return <ExerciseNotebook id="e4b-reales" title="Números reales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as REALES4B_EJERCICIOS };
