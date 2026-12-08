"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 1.º Bachillerato · 10 Estadística: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Media y desviación típica",
    level: "basico",
    lesson: 7,
    statement: <p>Calcula la media y la desviación típica de 4, 6, 8, 10 y 12.</p>,
    steps: [
      { tex: String.raw`\bar{x} = \frac{40}{5} = 8`, say: "Calculamos la media." },
      { tex: String.raw`\sigma^2 = \frac{16 + 4 + 0 + 4 + 16}{5} = 8`, say: "Calculamos la varianza: la media de las distancias a la media, al cuadrado." },
      { tex: String.raw`\sigma = \sqrt{8} \approx 2{,}83`, say: "Hacemos la raíz para obtener la desviación típica." },
    ],
    answer: "Media 8 y desviación típica 2,83 (redondeada)",
    answerTex: String.raw`\bar{x} = 8 \qquad \sigma \approx 2{,}83`,
  },
  {
    title: "Nube de puntos",
    level: "basico",
    lesson: 10,
    statement: <p>Estas parejas son (horas de estudio, nota): (1, 3), (2, 4), (3, 6), (4, 6), (5, 8). ¿Qué tipo de relación hay?</p>,
    datos: true,
    steps: [
      { say: "Dibujamos cada pareja como un punto: la nube de puntos." },
      { say: "Observamos la forma: los puntos suben de izquierda a derecha y casi forman una recta.", fig: { from: 0 } },
      { say: "Concluimos que hay correlación positiva y fuerte: a más horas, mejor nota." },
    ],
    answer: "Correlación positiva fuerte",
  },
  {
    title: "Covarianza",
    level: "medio",
    lesson: 11,
    statement: String.raw`Calcula la covarianza de estos datos: $$\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\ \hline y & 2 & 4 & 5 & 7 \end{array}$$`,
    steps: [
      { tex: String.raw`\bar{x} = 2{,}5 \qquad \bar{y} = 4{,}5`, say: "Calculamos las dos medias." },
      { tex: String.raw`\sum x_i y_i = 2 + 8 + 15 + 28 = 53`, say: "Sumamos los productos de cada pareja." },
      { tex: String.raw`\sigma_{xy} = \frac{53}{4} - 2{,}5 \cdot 4{,}5 = 13{,}25 - 11{,}25 = 2`, say: "Restamos a la media de los productos el producto de las medias." },
    ],
    answer: "La covarianza es 2",
    answerTex: String.raw`\sigma_{xy} = 2`,
  },
  {
    title: "Coeficiente de correlación",
    level: "medio",
    lesson: 11,
    statement: <p>Con los datos anteriores, calcula el coeficiente de correlación.</p>,
    steps: [
      { tex: String.raw`\sigma_x = \sqrt{\tfrac{30}{4} - 2{,}5^2} = \sqrt{1{,}25} \approx 1{,}118`, say: "Calculamos la desviación típica de x." },
      { tex: String.raw`\sigma_y = \sqrt{\tfrac{94}{4} - 4{,}5^2} = \sqrt{3{,}25} \approx 1{,}803`, say: "Calculamos la desviación típica de y." },
      { tex: String.raw`r = \frac{\sigma_{xy}}{\sigma_x \sigma_y} = \frac{2}{1{,}118 \cdot 1{,}803} \approx 0{,}992`, say: "Dividimos la covarianza entre el producto de las desviaciones: muy cerca de 1, relación lineal casi perfecta." },
    ],
    answer: "r = 0,992 (aproximado)",
    answerTex: String.raw`r \approx 0{,}992`,
  },
  {
    title: "Recta de regresión",
    level: "reto",
    lesson: 12,
    statement: "Con los mismos datos, halla la recta de regresión de $y$ sobre $x$.",
    steps: [
      { tex: String.raw`m = \frac{\sigma_{xy}}{\sigma_x^2} = \frac{2}{1{,}25} = 1{,}6`, say: "Calculamos la pendiente: covarianza entre varianza de x." },
      { tex: String.raw`y - 4{,}5 = 1{,}6\,(x - 2{,}5)`, say: "Escribimos la recta por el punto de las medias." },
      { tex: String.raw`y = 1{,}6x + 0{,}5`, say: "Despejamos.", fig: { from: 0 } },
    ],
    answer: "y = 1,6x + 0,5",
    answerTex: String.raw`y = 1{,}6\,x + 0{,}5`,
  },
  {
    title: "Estimar con la recta",
    level: "reto",
    lesson: 12,
    statement: "Usa la recta $y = 1{,}6x + 0{,}5$ para estimar $y$ cuando $x = 6$. ¿Es fiable?",
    steps: [
      { tex: String.raw`y(6) = 1{,}6 \cdot 6 + 0{,}5 = 10{,}1`, say: "Sustituimos x = 6." },
      { say: "Valoramos la fiabilidad: la correlación es muy alta, lo que da confianza." },
      { say: "Tomamos la estimación con cautela, porque 6 queda fuera de los datos, que llegan hasta 4.", fig: { from: 0 } },
    ],
    answer: "y = 10,1, con cautela porque x = 6 está fuera del rango de los datos",
    answerTex: String.raw`\hat{y}(6) = 10{,}1`,
  },
];

const datos: [number, number][] = [
  [1, 2],
  [2, 4],
  [3, 5],
  [4, 7],
];

function Nube({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const pts: [number, number][] = [
    [1, 3],
    [2, 4],
    [3, 6],
    [4, 6],
    [5, 8],
  ];
  return (
    <Ejes x0={0} x1={6} y0={0} y1={9} label="Horas de estudio y nota">
      {(a) => (
        <>
          {pts.map(([x, y]) => (
            <Dot key={x} a={a} x={x} y={y} color={C.curve} />
          ))}
          <g opacity={k}>
            <Curve a={a} f={(x) => 1.2 * x + 1.8} from={0.5} to={5.5} color={C.secant} dashed />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Regresion({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={5} y0={0} y1={8} label="Recta de regresión">
      {(a) => (
        <>
          {datos.map(([x, y]) => (
            <Dot key={x} a={a} x={x} y={y} color={C.curve} />
          ))}
          <Dot a={a} x={2.5} y={4.5} color={C.point} label="medias" />
          <Curve a={a} f={(x) => 1.6 * x + 0.5} from={0} to={4.6 * k} color={C.derivative} />
        </>
      )}
    </Ejes>
  );
}

function Estimar({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={7} y0={0} y1={12} sy={2} step={1} label="Estimación fuera del rango">
      {(a) => (
        <>
          <rect x={a.X(1)} y={a.Y(12)} width={a.X(4) - a.X(1)} height={a.Y(0) - a.Y(12)} fill={`${C.tangent}18`} />
          {datos.map(([x, y]) => (
            <Dot key={x} a={a} x={x} y={y} color={C.curve} />
          ))}
          <Curve a={a} f={(x) => 1.6 * x + 0.5} from={0} to={4} color={C.derivative} />
          <Curve a={a} f={(x) => 1.6 * x + 0.5} from={4} to={6.5} color={C.derivative} dashed />
          <Dot a={a} x={6} y={10.1} color={C.secant} label="10,1" />
          <Show at={3} beat={beat}>
            <text x={a.X(2.5)} y={a.Y(11)} textAnchor="middle" fontSize={14} fill={C.tangent} opacity={k}>
              datos
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Nube, null, null, Regresion, Estimar];

export default function EstadisticaEjercicios() {
  return <ExerciseNotebook id="e1b-estadistica" title="Estadística" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ESTADISTICA1B_EJERCICIOS };
