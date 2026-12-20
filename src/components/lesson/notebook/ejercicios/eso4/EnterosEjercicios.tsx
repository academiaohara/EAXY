"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO · 01 Números enteros y racionales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Valor absoluto y orden",
    level: "basico",
    lesson: 1,
    statement: String.raw`Ordena de menor a mayor: $$-3 \qquad |-5| \qquad 2 \qquad -7 \qquad 0$$`,
    steps: [
      { tex: String.raw`|-5| = 5`, say: "Calculamos el valor absoluto: la distancia al cero, siempre positiva." },
      { say: "Colocamos los números en la recta: el menor queda más a la izquierda.", fig: { from: 0 } },
      { tex: String.raw`-7 < -3 < 0 < 2 < |-5|`, say: "Los leemos de izquierda a derecha." },
    ],
    answer: "−7 < −3 < 0 < 2 < |−5|",
    answerTex: String.raw`-7 < -3 < 0 < 2 < |-5|`,
  },
  {
    title: "Operaciones combinadas",
    level: "basico",
    lesson: 2,
    statement: String.raw`Calcula: $$-3 \cdot (4 - 7) + (-12) : (-4)$$`,
    steps: [
      { tex: String.raw`4 - 7 = -3`, say: "Hacemos primero el paréntesis." },
      { tex: String.raw`-3 \cdot (-3) = 9 \qquad (-12) : (-4) = 3`, say: "Hacemos productos y cocientes, con la regla de los signos." },
      { tex: String.raw`9 + 3 = 12`, say: "Hacemos la suma." },
    ],
    answer: "El resultado es 12",
  },
  {
    title: "El congelador",
    level: "basico",
    lesson: 2,
    statement: "Encendemos un congelador que está a 18 °C. Su temperatura baja 3 °C cada 2 minutos. ¿Cuánto tarda en llegar a −15 °C?",
    steps: [
      { tex: String.raw`18 - (-15) = 33`, say: "Calculamos cuántos grados tiene que bajar: de 18 a −15." },
      { tex: String.raw`33 : 3 = 11`, say: "Contamos cuántas bajadas de 3 grados caben en 33." },
      { tex: String.raw`11 \cdot 2 = 22 \text{ min}`, say: "Cada bajada dura 2 minutos: multiplicamos." },
    ],
    answer: "Tarda 22 minutos",
  },
  {
    title: "Los años de Arquímedes",
    level: "basico",
    lesson: 2,
    statement: "Arquímedes nació en el año 287 a. C. y murió en el 212 a. C. ¿Cuántos años vivió?",
    steps: [
      { tex: String.raw`\text{nace: } -287 \qquad \text{muere: } -212`, say: "Escribimos los años antes de Cristo como números negativos." },
      { tex: String.raw`-212 - (-287) = -212 + 287 = 75`, say: "Restamos el año de nacimiento al de la muerte." },
    ],
    answer: "Vivió 75 años",
  },
  {
    title: "Racionales en la recta",
    level: "medio",
    lesson: 4,
    statement: String.raw`Representa en la recta $\frac{7}{4}$ y $-\frac{2}{3}$.`,
    steps: [
      { tex: String.raw`\frac{7}{4} = 1 + \frac{3}{4}`, say: "Sacamos los enteros: 7/4 está entre 1 y 2, a tres cuartos del 1." },
      { tex: String.raw`-\frac{2}{3}`, say: "Partimos en tres la unidad entre −1 y 0 y contamos dos hacia la izquierda.", fig: { from: 0 } },
    ],
    answer: "7/4 entre 1 y 2; −2/3 entre −1 y 0",
    answerTex: String.raw`-1 < -\frac{2}{3} < 0 < 1 < \frac{7}{4} < 2`,
  },
  {
    title: "Simplificar hasta la irreducible",
    level: "medio",
    lesson: 5,
    statement: String.raw`Simplifica $\frac{84}{126}$.`,
    steps: [
      { tex: String.raw`84 = 2^2 \cdot 3 \cdot 7 \qquad 126 = 2 \cdot 3^2 \cdot 7`, say: "Descomponemos numerador y denominador." },
      { tex: String.raw`\text{m.c.d.} = 2 \cdot 3 \cdot 7 = 42`, say: "Calculamos el m.c.d., que simplifica de una sola vez." },
      { tex: String.raw`\frac{84 : 42}{126 : 42} = \frac{2}{3}`, say: "Dividimos arriba y abajo entre 42." },
    ],
    answer: "84/126 = 2/3",
    answerTex: String.raw`\frac{84}{126} = \frac{2}{3}`,
  },
  {
    title: "La pelota que bota",
    level: "medio",
    lesson: 8,
    statement: String.raw`Una pelota cae desde 2,7 m y en cada bote pierde $\frac{1}{3}$ de la altura del bote anterior. ¿Qué fracción de la altura inicial alcanza en el tercer bote? ¿Cuántos metros es eso?`,
    steps: [
      { tex: String.raw`1 - \frac{1}{3} = \frac{2}{3}`, say: "Si pierde un tercio, en cada bote conserva dos tercios." },
      { tex: String.raw`\left(\frac{2}{3}\right)^3 = \frac{8}{27}`, say: "Tres botes: multiplicamos tres veces por dos tercios." },
      { tex: String.raw`\frac{8}{27} \cdot 2{,}7 = 0{,}8 \text{ m}`, say: "Aplicamos esa fracción a la altura inicial." },
    ],
    answer: "Llega a 8/27 de la altura inicial: 0,8 m",
    answerTex: String.raw`\frac{8}{27} \text{ de la altura} = 0{,}8 \text{ m}`,
  },
  {
    title: "El poste de tres colores",
    level: "medio",
    lesson: 8,
    statement: "Un cuarto de un poste está pintado de blanco; dos tercios del resto, de azul, y lo que queda, 1,5 m, de rojo. ¿Cuánto mide el poste? ¿Cuánto mide la parte azul?",
    steps: [
      { tex: String.raw`1 - \frac{1}{4} = \frac{3}{4}`, say: "Tras el blanco queda tres cuartos del poste." },
      { tex: String.raw`\frac{1}{3} \cdot \frac{3}{4} = \frac{1}{4}`, say: "El rojo es el tercio del resto que no es azul." },
      { tex: String.raw`\frac{1}{4} \to 1{,}5 \text{ m} \;\Rightarrow\; \text{poste} = 6 \text{ m}`, say: "Un cuarto del poste mide 1,5 m: el poste entero, cuatro veces más." },
      { tex: String.raw`\frac{2}{3} \cdot \frac{3}{4} = \frac{1}{2} \;\Rightarrow\; 3 \text{ m}`, say: "La parte azul es la mitad del poste." },
    ],
    answer: "El poste mide 6 m y la parte azul, 3 m",
  },
  {
    title: "Potencias de exponente entero",
    level: "reto",
    lesson: 7,
    statement: String.raw`Simplifica: $$\left(\frac{2}{3}\right)^{-2} \cdot \left(\frac{3}{2}\right)^3 : \frac{9}{4}$$`,
    steps: [
      { tex: String.raw`\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^{2} \qquad \frac{9}{4} = \left(\frac{3}{2}\right)^{2}`, say: "Escribimos todo con la misma base, 3/2." },
      { tex: String.raw`\left(\frac{3}{2}\right)^{2 + 3 - 2} = \left(\frac{3}{2}\right)^{3}`, say: "Sumamos exponentes en el producto y restamos en el cociente." },
      { tex: String.raw`\frac{27}{8}`, say: "Calculamos la potencia." },
    ],
    answer: "27/8",
    answerTex: String.raw`\left(\frac{2}{3}\right)^{-2} \cdot \left(\frac{3}{2}\right)^{3} : \frac{9}{4} = \frac{27}{8}`,
  },
  {
    title: "El sueldo",
    level: "reto",
    lesson: 8,
    statement: String.raw`De un sueldo se gasta $\frac{1}{3}$ en alquiler y $\frac{2}{5}$ de lo que queda en comida. Si aún quedan 480 €, ¿cuál es el sueldo?`,
    steps: [
      { tex: String.raw`1 - \frac{1}{3} = \frac{2}{3}`, say: "Calculamos lo que queda tras el alquiler." },
      { tex: String.raw`\frac{2}{5} \cdot \frac{2}{3} = \frac{4}{15}`, say: "Calculamos la comida: fracción de fracción." },
      { tex: String.raw`\frac{2}{3} - \frac{4}{15} = \frac{10 - 4}{15} = \frac{6}{15} = \frac{2}{5}`, say: "Restamos para obtener lo que queda, como fracción del sueldo.", fig: { from: 0 } },
      { tex: String.raw`\frac{2}{5} \to 480 \qquad \frac{1}{5} \to 240 \qquad 1 \to 1\,200`, say: "Reducimos a la unidad." },
    ],
    answer: "El sueldo es de 1 200 €",
  },
  {
    title: "El equipo de música a plazos",
    level: "reto",
    lesson: 8,
    statement: String.raw`Marta compra un equipo de música a plazos. Al comprarlo paga $\frac{2}{7}$ del precio; al mes siguiente, $\frac{3}{5}$ de lo que le quedaba, y al otro mes, el resto, 240 €. ¿Cuánto costaba? ¿Cuánto pagó cada vez?`,
    steps: [
      { tex: String.raw`1 - \frac{2}{7} = \frac{5}{7}`, say: "Tras el primer pago le queda cinco séptimos." },
      { tex: String.raw`\frac{2}{5} \cdot \frac{5}{7} = \frac{2}{7}`, say: "En el último pago abona dos quintos de esos cinco séptimos." },
      { tex: String.raw`\frac{2}{7} \to 240 \;\Rightarrow\; \frac{1}{7} \to 120 \;\Rightarrow\; 840 \text{ €}`, say: "Dos séptimos son 240 €: un séptimo, 120 €, y el total, 7 séptimos." },
      { tex: String.raw`240 \qquad \frac{3}{5} \cdot 600 = 360 \qquad 240`, say: "Calculamos cada pago: el primero son dos séptimos de 840 y el segundo, tres quintos de lo que quedaba." },
    ],
    answer: "Costaba 840 €: pagó 240 €, 360 € y 240 €",
  },
];

function Orden({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const pts: [number, string][] = [
    [-7, "−7"],
    [-3, "−3"],
    [0, "0"],
    [2, "2"],
    [5, "|−5|"],
  ];
  return (
    <NumberLine label="Números ordenados en la recta" min={-8} max={6} tick={1} every={2} height={190} y={120} fmt={(v) => (v < 0 ? `−${-v}` : String(v))}>
      {(line) => (
        <g opacity={k}>
          {pts.map(([v, t]) => (
            <Mark key={t} line={line} at={v} label={t} color={C.curve} />
          ))}
        </g>
      )}
    </NumberLine>
  );
}

function Racionales({ beat }: { beat: number }) {
  return (
    <NumberLine label="7/4 y −2/3 en la recta" min={-2} max={2} tick={1} every={1} height={200} y={120} fmt={(v) => (v < 0 ? `−${-v}` : String(v))}>
      {(line) => (
        <>
          {[1.25, 1.5, 1.75].map((v) => (
            <line key={v} x1={line.x(v)} x2={line.x(v)} y1={line.y - 5} y2={line.y + 5} stroke={C.curve} />
          ))}
          <Mark line={line} at={1.75} label="7/4" color={C.curve} />
          <Show at={2} beat={beat}>
            {[-1 / 3, -2 / 3].map((v) => (
              <line key={v} x1={line.x(v)} x2={line.x(v)} y1={line.y - 5} y2={line.y + 5} stroke={C.secant} />
            ))}
            <Mark line={line} at={-2 / 3} label="−2/3" color={C.secant} />
          </Show>
        </>
      )}
    </NumberLine>
  );
}

function Sueldo({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const x0 = 40,
    w = 400,
    p = w / 15,
    y = 90;
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Sueldo en quinceavos">
      <rect x={x0} y={y} width={w} height={50} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      {Array.from({ length: 14 }, (_, i) => (
        <line key={i} x1={x0 + (i + 1) * p} x2={x0 + (i + 1) * p} y1={y} y2={y + 50} stroke={C.ink} strokeOpacity={(i + 1) % 5 === 0 ? 0.8 : 0.25} />
      ))}
      <rect x={x0} y={y} width={5 * p} height={50} fill={`${C.secant}55`} />
      <text x={x0 + 2.5 * p} y={y - 10} textAnchor="middle" fontSize={15} fill={C.secant}>
        alquiler
      </text>
      <rect x={x0 + 5 * p} y={y} width={4 * p * k} height={50} fill={`${C.derivative}55`} />
      <text x={x0 + 7 * p} y={y - 10} textAnchor="middle" fontSize={15} fill={C.derivative} opacity={k}>
        comida
      </text>
      <g opacity={k}>
        <rect x={x0 + 9 * p} y={y} width={6 * p} height={50} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.4} />
        <text x={x0 + 12 * p} y={y + 80} textAnchor="middle" fontSize={18} fill={C.curve}>
          480 €
        </text>
      </g>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Orden,
  null,
  null,
  null,
  Racionales,
  null,
  null,
  null,
  null,
  Sueldo,
  null,
];

export default function EnterosEjercicios() {
  return (
    <ExerciseNotebook id="e4e-enteros" title="Números enteros y racionales" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ENTEROS4_EJERCICIOS };
