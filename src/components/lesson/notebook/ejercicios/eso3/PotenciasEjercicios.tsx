"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { HandSvgGlyph } from "../hand-math";

/** 3.º ESO · 02 Potencias y raíces. Números aproximados: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Exponente negativo",
    level: "basico",
    lesson: 2,
    statement: String.raw`Calcula: $$2^{-3} \qquad \left(\frac{2}{3}\right)^{-2}$$`,
    steps: [
      { tex: String.raw`2^{-3} = \frac{1}{2^3} = \frac{1}{8}`, say: "Pasamos al inverso, con el exponente en positivo." },
      { tex: String.raw`\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^{2} = \frac{9}{4}`, say: "Damos la vuelta a la fracción y cambiamos el signo del exponente." },
    ],
    answer: "2⁻³ = 1/8 y (2/3)⁻² = 9/4",
    answerTex: String.raw`2^{-3} = \frac{1}{8} \qquad \left(\frac{2}{3}\right)^{-2} = \frac{9}{4}`,
  },
  {
    title: "Operar con potencias",
    level: "basico",
    lesson: 1,
    statement: String.raw`Simplifica: $$\left(3^5 \cdot 3^{-2}\right) : 3^4$$`,
    steps: [
      { tex: String.raw`3^5 \cdot 3^{-2} = 3^{5 + (-2)} = 3^3`, say: "Sumamos los exponentes, porque es un producto de la misma base." },
      { tex: String.raw`3^3 : 3^4 = 3^{3-4} = 3^{-1}`, say: "Restamos los exponentes, porque es un cociente." },
      { tex: String.raw`3^{-1} = \frac{1}{3}`, say: "Pasamos el exponente negativo a fracción." },
    ],
    answer: "El resultado es 1/3",
    answerTex: String.raw`(3^5 \cdot 3^{-2}) : 3^4 = \frac{1}{3}`,
  },
  {
    title: "Respiraciones en una vida",
    level: "basico",
    lesson: 5,
    statement: "Una persona respira unas 15 veces por minuto. ¿Cuántas veces habrá respirado si vive 80 años? Da el resultado en notación científica.",
    steps: [
      { tex: String.raw`15 \cdot 60 \cdot 24 = 21\,600`, say: "Calculamos las respiraciones de un día: por 60 minutos y por 24 horas." },
      { tex: String.raw`21\,600 \cdot 365 \cdot 80 = 630\,720\,000`, say: "Multiplicamos por los días de un año y por los 80 años." },
      { tex: String.raw`630\,720\,000 \approx 6{,}3 \cdot 10^8`, say: "Lo escribimos en notación científica: movemos la coma 8 lugares." },
    ],
    answer: "Unas 6,3 · 10⁸ veces",
    answerTex: String.raw`\approx 6{,}3 \cdot 10^8`,
  },
  {
    title: "Estrellas del universo",
    level: "basico",
    lesson: 5,
    statement: "Nuestra galaxia tiene unas $1{,}1 \\cdot 10^{11}$ estrellas y en el universo hay unas $1{,}2 \\cdot 10^{12}$ galaxias. Si todas tienen más o menos las mismas estrellas, ¿cuántas estrellas hay en el universo?",
    steps: [
      { tex: String.raw`(1{,}1 \cdot 10^{11}) \cdot (1{,}2 \cdot 10^{12})`, say: "Multiplicamos las estrellas de una galaxia por el número de galaxias." },
      { tex: String.raw`1{,}1 \cdot 1{,}2 = 1{,}32 \qquad 10^{11} \cdot 10^{12} = 10^{23}`, say: "Multiplicamos los números por un lado y las potencias de 10 por otro, sumando exponentes." },
      { tex: String.raw`1{,}32 \cdot 10^{23}`, say: "Juntamos: ya está en notación científica, porque 1,32 está entre 1 y 10." },
    ],
    answer: "Unas 1,32 · 10²³ estrellas",
    answerTex: String.raw`1{,}32 \cdot 10^{23}`,
  },
  {
    title: "Notación científica",
    level: "medio",
    lesson: 5,
    statement: <p>Escribe en notación científica: 0,000045 y 230 000 000.</p>,
    steps: [
      { tex: String.raw`0{,}000045 = 4{,}5 \cdot 10^{-5}`, say: "Corremos la coma 5 lugares a la derecha, hasta dejar una cifra no nula delante: exponente −5.", fig: { from: 0 } },
      { tex: String.raw`230\,000\,000 = 2{,}3 \cdot 10^{8}`, say: "Corremos la coma 8 lugares a la izquierda: exponente 8." },
    ],
    answer: "4,5 · 10⁻⁵ y 2,3 · 10⁸",
    answerTex: String.raw`4{,}5 \cdot 10^{-5} \qquad 2{,}3 \cdot 10^{8}`,
  },
  {
    title: "Operar en notación científica",
    level: "medio",
    lesson: 5,
    statement: String.raw`Calcula y da el resultado en notación científica: $$(3 \cdot 10^5) \cdot (4 \cdot 10^{-2})$$`,
    steps: [
      { tex: String.raw`(3 \cdot 4) \cdot (10^{5} \cdot 10^{-2})`, say: "Juntamos los números por un lado y las potencias de 10 por otro." },
      { tex: String.raw`12 \cdot 10^{3}`, say: "Operamos: 12 tiene dos cifras delante de la coma, así que aún no está en notación científica." },
      { tex: String.raw`1{,}2 \cdot 10^{1} \cdot 10^{3} = 1{,}2 \cdot 10^{4}`, say: "Escribimos 12 como 1,2 · 10 y sumamos exponentes." },
    ],
    answer: "1,2 · 10⁴",
    answerTex: String.raw`1{,}2 \cdot 10^{4}`,
  },
  {
    title: "Papel por habitante",
    level: "medio",
    lesson: 5,
    statement: "En España se consumen unos 7,2 millones de toneladas de papel al año y hay unos 45 millones de habitantes. ¿Cuánto papel consume cada persona al año?",
    steps: [
      { tex: String.raw`7{,}2 \cdot 10^6 \qquad 4{,}5 \cdot 10^7`, say: "Escribimos los dos datos en notación científica." },
      { tex: String.raw`\frac{7{,}2 \cdot 10^6}{4{,}5 \cdot 10^7} = 1{,}6 \cdot 10^{-1}`, say: "Dividimos los números y restamos los exponentes: 6 − 7 = −1." },
      { tex: String.raw`0{,}16 \text{ t} = 160 \text{ kg}`, say: "Lo pasamos a kilos: una tonelada son 1 000 kg." },
    ],
    answer: "Unos 160 kg por persona y año",
  },
  {
    title: "Subida del presupuesto",
    level: "medio",
    lesson: 5,
    statement: "El presupuesto de educación de una comunidad pasa de $8{,}4 \\cdot 10^6$ € a $1{,}3 \\cdot 10^7$ € en tres años. ¿Qué variación porcentual ha tenido?",
    steps: [
      { tex: String.raw`\frac{1{,}3 \cdot 10^7}{8{,}4 \cdot 10^6} = \frac{13 \cdot 10^6}{8{,}4 \cdot 10^6} = \frac{13}{8{,}4}`, say: "Calculamos el índice de variación: final entre inicial. Escribimos los dos con la misma potencia de 10." },
      { tex: String.raw`\frac{13}{8{,}4} \approx 1{,}548`, say: "Hacemos la división." },
      { tex: String.raw`1{,}548 - 1 = 0{,}548 \approx 54{,}8\,\%`, say: "Restamos 1: lo que pasa de 1 es la subida." },
    ],
    answer: "Ha subido un 54,8 %, aproximadamente",
  },
  {
    title: "Simplificar radicales",
    level: "reto",
    lesson: 3,
    statement: String.raw`Calcula: $$\sqrt{50} + \sqrt{8} - \sqrt{18}$$`,
    steps: [
      { tex: String.raw`\sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}`, say: "Buscamos un cuadrado perfecto dentro de la primera raíz." },
      { tex: String.raw`\sqrt{8} = 2\sqrt{2} \qquad \sqrt{18} = 3\sqrt{2}`, say: "Hacemos lo mismo con las otras: 8 = 4 · 2 y 18 = 9 · 2." },
      { tex: String.raw`5\sqrt{2} + 2\sqrt{2} - 3\sqrt{2} = 4\sqrt{2}`, say: "Operamos los coeficientes, porque ahora son radicales semejantes." },
    ],
    answer: "4√2",
    answerTex: String.raw`\sqrt{50} + \sqrt{8} - \sqrt{18} = 4\sqrt{2}`,
  },
  {
    title: "Error absoluto y relativo",
    level: "reto",
    lesson: 4,
    statement: String.raw`Tomamos 3,14 como aproximación de $\pi = 3{,}14159\ldots$ Calcula el error absoluto y el relativo.`,
    steps: [
      { tex: String.raw`E_a = |3{,}14159\ldots - 3{,}14| \approx 0{,}0016`, say: "Calculamos el error absoluto: la distancia entre el valor real y la aproximación.", fig: { from: 0 } },
      { tex: String.raw`E_r = \frac{0{,}0016}{3{,}1416} \approx 0{,}0005`, say: "Calculamos el error relativo: comparamos ese error con el tamaño del número." },
      { tex: String.raw`0{,}0005 = 0{,}05\,\%`, say: "Lo pasamos a porcentaje: es un error muy pequeño." },
    ],
    answer: "Error absoluto 0,0016 y relativo 0,05 % (redondeados)",
    answerTex: String.raw`E_a \approx 0{,}0016 \qquad E_r \approx 0{,}05\,\%`,
  },
  {
    title: "Virus alrededor de la Tierra",
    level: "reto",
    lesson: 5,
    statement: "Un virus mide $5 \\cdot 10^{-4}$ mm de diámetro. ¿Cuántos virus en fila harían falta para rodear la Tierra por el ecuador? (Radio de la Tierra: 6 370 km.)",
    steps: [
      { tex: String.raw`L = 2\pi \cdot 6\,370 \approx 40\,024 \text{ km}`, say: "Calculamos la longitud del ecuador, una circunferencia." },
      { tex: String.raw`40\,024 \text{ km} \approx 4 \cdot 10^4 \text{ km} = 4 \cdot 10^{10} \text{ mm}`, say: "Pasamos a milímetros, como el virus: un kilómetro es un millón de milímetros." },
      { tex: String.raw`\frac{4 \cdot 10^{10}}{5 \cdot 10^{-4}} = 0{,}8 \cdot 10^{14} = 8 \cdot 10^{13}`, say: "Dividimos: restamos exponentes, 10 − (−4) = 14, y ajustamos la coma." },
    ],
    answer: "Unos 8 · 10¹³ virus",
    answerTex: String.raw`\approx 8 \cdot 10^{13}`,
  },
];

/** Cifras de 0,000045 con la coma que salta cinco lugares. */
function Coma({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1800);
  const digits = ["0", "0", "0", "0", "0", "4", "5"];
  const w = 44,
    x0 = 60,
    y = 120;
  // La coma empieza tras la primera cifra y acaba entre el 4 y el 5.
  const pos = 1 + 5 * k;
  const jumps = Math.floor(k * 5 + 0.001);
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="La coma se corre cinco lugares">
      {digits.map((d, i) => (
        <text key={i} x={x0 + i * w + w / 2} y={y} textAnchor="middle" fontSize={36} fill={i >= 5 ? C.curve : k > 0.99 && i < 5 ? `${C.muted}88` : C.ink}>
          {d}
        </text>
      ))}
      <text x={x0 + pos * w} y={y + 4} textAnchor="middle" fontSize={36} fill={C.derivative}>
        ,
      </text>
      {Array.from({ length: jumps }, (_, i) => (
        <path key={i} d={`M${x0 + (1 + i) * w},${y + 18} q${w / 2},22 ${w},0`} fill="none" stroke={C.derivative} strokeWidth={2} />
      ))}
      <text x={x0 + 3.5 * w} y={y + 76} textAnchor="middle" fontSize={18} fill={C.derivative} opacity={k > 0.99 ? 1 : 0}>
        5 saltos a la derecha: exponente −5
      </text>
    </svg>
  );
}

/** Zoom de la recta entre 3,139 y 3,143: π y 3,14. */
function ErrorPi({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="π y 3,14 en la recta" min={3.139} max={3.143} tick={0.0005} every={2} height={200} y={120} fmt={(v) => v.toFixed(3).replace(".", ",")}>
      {(line) => (
        <>
          <Mark line={line} at={3.14} label="3,14" color={C.secant} />
          <Mark line={line} at={Math.PI} color={C.curve} />
          <HandSvgGlyph glyph="pi" x={line.x(Math.PI)} y={line.y - 14} size={14} color={C.curve} anchor="middle" />
          <g opacity={k}>
            <line x1={line.x(3.14)} x2={line.x(Math.PI)} y1={line.y - 40} y2={line.y - 40} stroke={C.derivative} strokeWidth={3} />
            <text x={(line.x(3.14) + line.x(Math.PI)) / 2} y={line.y - 50} textAnchor="middle" fontSize={15} fill={C.derivative}>
              Ea
            </text>
          </g>
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  null,
  Coma,
  null,
  null,
  null,
  null,
  ErrorPi,
  null,
];

export default function PotenciasEjercicios() {
  return (
    <ExerciseNotebook
      id="e3e-potencias"
      title="Potencias y raíces. Números aproximados"
      level="3.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as POTENCIAS3_EJERCICIOS };
