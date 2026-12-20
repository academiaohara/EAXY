"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 3.º ESO · 08 Funciones lineales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Pendiente y ordenada",
    level: "basico",
    lesson: 2,
    statement: "Para la recta $y = -3x + 2$, di su pendiente, su ordenada en el origen y si es creciente o decreciente.",
    steps: [
      { tex: String.raw`m = -3 \qquad n = 2`, say: "Leemos la pendiente, el número que multiplica a x, y la ordenada, el que se suma." },
      { say: "Interpretamos la pendiente negativa: por cada paso a la derecha baja 3, así que es decreciente.", fig: { from: 0 } },
    ],
    answer: "m = −3, n = 2; decreciente",
    answerTex: String.raw`m = -3 \qquad n = 2 \qquad \text{decreciente}`,
  },
  {
    title: "Punto y pendiente",
    level: "basico",
    lesson: 4,
    statement: "Escribe la ecuación de la recta que pasa por $(2, 5)$ y tiene pendiente 3.",
    steps: [
      { tex: String.raw`y - y_0 = m\,(x - x_0)`, say: "Escribimos la ecuación punto-pendiente." },
      { tex: String.raw`y - 5 = 3\,(x - 2)`, say: "Sustituimos el punto y la pendiente." },
      { tex: String.raw`y = 3x - 6 + 5 = 3x - 1`, say: "Despejamos y.", fig: { from: 0 } },
    ],
    answer: "y = 3x − 1",
    answerTex: String.raw`y = 3x - 1`,
  },
  {
    title: "Cambiar euros por dólares",
    level: "basico",
    lesson: 1,
    statement: "En el banco nos dan 216 dólares por 200 euros. Escribe la función que da los dólares según los euros. ¿Cuántos dólares nos dan por 350 €? ¿Cuántos euros hemos cambiado si nos dan 270 $?",
    steps: [
      { tex: String.raw`m = \frac{216}{200} = 1{,}08`, say: "Calculamos cuántos dólares dan por cada euro: es la pendiente." },
      { tex: String.raw`y = 1{,}08\,x`, say: "Es una proporcionalidad: 0 euros dan 0 dólares." },
      { tex: String.raw`y = 1{,}08 \cdot 350 = 378`, say: "Sustituimos x = 350." },
      { tex: String.raw`270 = 1{,}08\,x \;\Rightarrow\; x = 250`, say: "Ahora conocemos y: despejamos x dividiendo entre 1,08." },
    ],
    answer: "y = 1,08x; 378 $ por 350 €; 270 $ son 250 €",
  },
  {
    title: "Recta por dos puntos",
    level: "medio",
    lesson: 5,
    statement: "Halla la ecuación de la recta que pasa por $(-2, 7)$ y $(2, -1)$.",
    steps: [
      { tex: String.raw`m = \frac{-1 - 7}{2 - (-2)} = \frac{-8}{4} = -2`, say: "Calculamos la pendiente: variación de y entre variación de x.", fig: { from: 0 } },
      { tex: String.raw`y - 7 = -2\,(x + 2)`, say: "Escribimos la punto-pendiente con uno de los puntos." },
      { tex: String.raw`y = -2x + 3`, say: "Comprobamos con el otro punto: −2 · 2 + 3 = −1." },
    ],
    answer: "y = −2x + 3",
    answerTex: String.raw`y = -2x + 3`,
  },
  {
    title: "De la forma general a la explícita",
    level: "medio",
    lesson: 6,
    statement: "Escribe la recta $2x - 3y + 6 = 0$ en forma explícita y di su pendiente y su ordenada en el origen.",
    steps: [
      { tex: String.raw`3y = 2x + 6`, say: "Dejamos el término en y solo a un lado." },
      { tex: String.raw`y = \frac{2}{3}x + 2`, say: "Dividimos todo entre 3." },
      { tex: String.raw`m = \frac{2}{3} \qquad n = 2`, say: "Leemos la recta: sube 2 por cada 3 hacia la derecha y corta al eje en 2.", fig: { from: 0 } },
    ],
    answer: "y = (2/3)x + 2; m = 2/3 y n = 2",
    answerTex: String.raw`y = \frac{2}{3}x + 2`,
  },
  {
    title: "El billete de tren",
    level: "medio",
    lesson: 5,
    statement: "El precio de un billete de tren depende de los kilómetros. Por 150 km pagamos 20 € y por 400 km, 45 €. Escribe la ecuación de la recta que da el precio, y, según los kilómetros, x.",
    steps: [
      { tex: String.raw`m = \frac{45 - 20}{400 - 150} = \frac{25}{250} = 0{,}1`, say: "Calculamos la pendiente con los dos puntos: lo que sube el precio entre lo que aumentan los kilómetros." },
      { tex: String.raw`y - 20 = 0{,}1\,(x - 150)`, say: "Usamos la ecuación punto-pendiente con (150, 20)." },
      { tex: String.raw`y = 0{,}1\,x + 5`, say: "Despejamos y: hay 5 € fijos más 10 céntimos por kilómetro." },
    ],
    answer: "y = 0,1x + 5",
    answerTex: String.raw`y = 0{,}1\,x + 5`,
  },
  {
    title: "Un depósito se vacía y otro se llena",
    level: "medio",
    lesson: 7,
    statement: "El depósito A tiene 150 L y pierde 15 L cada minuto. El B empieza vacío y recibe 10 L por minuto. Escribe sus ecuaciones. ¿Cuándo tienen la misma cantidad de agua?",
    steps: [
      { tex: String.raw`y_A = 150 - 15\,x \qquad y_B = 10\,x`, say: "Escribimos el agua de cada uno según los minutos, x: A empieza en 150 y baja; B empieza en 0 y sube." },
      { tex: String.raw`150 - 15\,x = 10\,x`, say: "Igualamos las dos para ver cuándo tienen lo mismo." },
      { tex: String.raw`150 = 25\,x \;\Rightarrow\; x = 6 \qquad y = 60`, say: "Despejamos: a los 6 minutos, los dos con 60 litros.", fig: { from: 0 } },
    ],
    answer: "A los 6 minutos, con 60 L cada uno",
  },
  {
    title: "Recta paralela",
    level: "reto",
    lesson: 4,
    statement: "Halla la recta paralela a $y = 2x - 1$ que pasa por el punto $(1, 4)$.",
    steps: [
      { say: "Tomamos la misma pendiente, m = 2, porque las paralelas tienen la misma inclinación." },
      { tex: String.raw`y - 4 = 2\,(x - 1)`, say: "Escribimos la punto-pendiente con el punto (1, 4)." },
      { tex: String.raw`y = 2x + 2`, say: "Despejamos.", fig: { from: 0 } },
    ],
    answer: "y = 2x + 2",
    answerTex: String.raw`y = 2x + 2`,
  },
  {
    title: "Dos tarifas",
    level: "reto",
    lesson: 7,
    statement: (
      <p>
        La tarifa A cuesta 10 € al mes más 0,05 € por minuto. La tarifa B cobra 0,10 € por minuto, sin cuota. ¿A partir de cuántos
        minutos sale más barata la A?
      </p>
    ),
    steps: [
      { tex: String.raw`y_A = 10 + 0{,}05\,x \qquad y_B = 0{,}10\,x`, say: "Escribimos las dos tarifas: x son los minutos e y, lo que se paga." },
      { tex: String.raw`10 + 0{,}05\,x = 0{,}10\,x \quad 0{,}05\,x = 10 \quad x = 200`, say: "Igualamos para ver dónde pagan lo mismo." },
      { say: "Comparamos a partir de 200 minutos: la recta de B queda por encima, así que B sale más cara.", fig: { from: 0 } },
    ],
    answer: "A partir de 200 minutos es más barata la tarifa A",
  },
  {
    title: "Dos contratos de vendedor",
    level: "reto",
    lesson: 7,
    statement: "A un vendedor le ofrecen dos contratos. A: 1 200 € fijos al mes. B: 900 € fijos más el 15 % de lo que venda. ¿Cuánto tiene que vender para ganar lo mismo con los dos? ¿Cuánto gana entonces?",
    steps: [
      { tex: String.raw`y_A = 1\,200 \qquad y_B = 900 + 0{,}15\,x`, say: "Llamamos x a las ventas del mes e y al sueldo: A es una función constante." },
      { tex: String.raw`900 + 0{,}15\,x = 1\,200 \;\Rightarrow\; 0{,}15\,x = 300`, say: "Igualamos los dos sueldos." },
      { tex: String.raw`x = \frac{300}{0{,}15} = 2\,000`, say: "Despejamos las ventas.", fig: { from: 0 } },
      { say: "Comparamos: con ventas de más de 2 000 € le conviene B; con menos, A." },
    ],
    answer: "Vendiendo 2 000 € gana lo mismo, 1 200 €",
  },
  {
    title: "El recibo de la luz",
    level: "reto",
    lesson: 3,
    statement: "La luz cuesta 0,15 € por kWh. Además, se pagan 10 € al mes de alquiler del contador, y a todo se le suma un 21 % de IVA. Escribe la función que da lo que pagamos según los kWh consumidos. ¿Cuánto pagamos si gastamos 300 kWh?",
    steps: [
      { tex: String.raw`y = 0{,}15\,x`, say: "Solo por la energía, el coste es proporcional al consumo." },
      { tex: String.raw`y = 0{,}15\,x + 10`, say: "Sumamos los 10 € fijos: la recta sube 10 unidades." },
      { tex: String.raw`y = 1{,}21\,(0{,}15\,x + 10) = 0{,}1815\,x + 12{,}1`, say: "Con el IVA multiplicamos todo por 1,21: cambian la pendiente y la ordenada." },
      { tex: String.raw`y = 0{,}1815 \cdot 300 + 12{,}1 = 66{,}55`, say: "Sustituimos x = 300." },
    ],
    answer: "y = 0,1815x + 12,1; con 300 kWh pagamos 66,55 €",
  },
];

function Decreciente({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-2} x1={3} y0={-5} y1={6} label="Recta y = −3x + 2">
      {(a) => (
        <>
          <Curve a={a} f={(x) => -3 * x + 2} from={-2} to={3} />
          <Dot a={a} x={0} y={2} color={C.secant} label="n = 2" />
          <g opacity={k}>
            <line x1={a.X(0)} x2={a.X(1)} y1={a.Y(2)} y2={a.Y(2)} stroke={C.tangent} strokeWidth={2.4} />
            <line x1={a.X(1)} x2={a.X(1)} y1={a.Y(2)} y2={a.Y(-1)} stroke={C.derivative} strokeWidth={2.4} />
            <text x={a.X(1) + 8} y={a.Y(0.5)} fontSize={15} fill={C.derivative}>
              baja 3
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

function PuntoPendiente({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-1} x1={4} y0={-2} y1={9} label="Recta por (2, 5) de pendiente 3">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 3 * x - 1} from={-1 / 3} to={3.3} k={k} />
          <Dot a={a} x={2} y={5} label="(2, 5)" />
          <Show at={3} beat={beat}>
            <Dot a={a} x={0} y={-1} color={C.secant} label="n = −1" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function DosPuntos({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={3} y0={-2} y1={8} label="Recta por (−2, 7) y (2, −1)">
      {(a) => (
        <>
          <Curve a={a} f={(x) => -2 * x + 3} from={-2.5} to={2.5} />
          <Dot a={a} x={-2} y={7} label="(−2, 7)" />
          <Dot a={a} x={2} y={-1} label="(2, −1)" />
          <g opacity={k}>
            <line x1={a.X(-2)} x2={a.X(2)} y1={a.Y(7)} y2={a.Y(7)} stroke={C.tangent} strokeWidth={2.4} strokeDasharray="6 4" />
            <line x1={a.X(2)} x2={a.X(2)} y1={a.Y(7)} y2={a.Y(-1)} stroke={C.derivative} strokeWidth={2.4} strokeDasharray="6 4" />
            <text x={a.X(0)} y={a.Y(7) - 8} textAnchor="middle" fontSize={15} fill={C.tangent}>
              +4
            </text>
            <text x={a.X(2) + 8} y={a.Y(3)} fontSize={15} fill={C.derivative}>
              −8
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

function General({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-4} x1={4} y0={-1} y1={5} label="Recta 2x − 3y + 6 = 0">
      {(a) => (
        <>
          <Curve a={a} f={(x) => (2 / 3) * x + 2} from={-4} to={4} k={k} />
          <g opacity={k}>
            <Dot a={a} x={0} y={2} color={C.secant} label="n = 2" />
            <line x1={a.X(0)} x2={a.X(3)} y1={a.Y(2)} y2={a.Y(2)} stroke={C.tangent} strokeWidth={2.4} />
            <line x1={a.X(3)} x2={a.X(3)} y1={a.Y(2)} y2={a.Y(4)} stroke={C.derivative} strokeWidth={2.4} />
            <text x={a.X(1.5)} y={a.Y(2) + 18} textAnchor="middle" fontSize={14} fill={C.tangent}>
              3
            </text>
            <text x={a.X(3) + 8} y={a.Y(3) + 5} fontSize={14} fill={C.derivative}>
              2
            </text>
          </g>
        </>
      )}
    </Ejes>
  );
}

function Paralela({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={3} y0={-3} y1={7} label="Recta paralela por (1, 4)">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 * x - 1} from={-1} to={3} color={C.muted} />
          <Curve a={a} f={(x) => 2 * x + 2} from={-2} to={2.5} k={k} color={C.curve} />
          <Dot a={a} x={1} y={4} label="(1, 4)" />
        </>
      )}
    </Ejes>
  );
}

function Tarifas({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  return (
    <Ejes x0={0} x1={400} y0={0} y1={40} label="Tarifas A y B" sx={50} sy={5} step={2}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => 10 + 0.05 * x} from={0} to={400} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 0.1 * x} from={0} to={400} k={k} color={C.secant} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={200} y={20} color={C.derivative} label="200 min" />
            <text x={a.X(360)} y={a.Y(28) + 22} fontSize={15} fill={C.curve}>
              A
            </text>
            <text x={a.X(330)} y={a.Y(36) - 6} fontSize={15} fill={C.secant}>
              B
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Depositos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={10} y0={0} y1={160} label="Agua en los depósitos (L)" sy={20} step={1}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => 150 - 15 * x} from={0} to={10} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 10 * x} from={0} to={10} k={k} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={6} y={60} color={C.derivative} label="(6, 60)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Sueldos({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={4000} y0={0} y1={1600} label="Sueldo según las ventas (€)" sx={500} sy={200} step={2}>
      {(a) => (
        <>
          <Curve a={a} f={() => 1200} from={0} to={4000} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 900 + 0.15 * x} from={0} to={4000} k={k} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={2000} y={1200} color={C.derivative} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Decreciente,
  PuntoPendiente,
  null,
  DosPuntos,
  General,
  null,
  Depositos,
  Paralela,
  Tarifas,
  Sueldos,
  null,
];

export default function LinealesEjercicios() {
  return <ExerciseNotebook id="e3e-lineales" title="Funciones lineales" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as LINEALES3_EJERCICIOS };
