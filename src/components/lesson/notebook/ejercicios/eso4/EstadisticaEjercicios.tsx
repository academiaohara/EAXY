"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 4.º ESO · 13 Estadística: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Tabla de frecuencias y media",
    level: "basico",
    lesson: 3,
    statement: <p>En una clase de 20 alumnos, las notas son: 2 cuatros, 5 cincos, 6 seises, 4 sietes y 3 ochos. Calcula la media.</p>,
    datos: true,
    steps: [
      { tex: String.raw`4 \cdot 2 + 5 \cdot 5 + 6 \cdot 6 + 7 \cdot 4 + 8 \cdot 3`, say: "Multiplicamos cada nota por su frecuencia absoluta." },
      { tex: String.raw`8 + 25 + 36 + 28 + 24 = 121`, say: "Sumamos todas las notas." },
      { tex: String.raw`\bar{x} = \frac{121}{20} = 6{,}05`, say: "Dividimos entre el número de alumnos.", fig: { from: 0 } },
    ],
    answer: "La media es 6,05",
  },
  {
    title: "Mediana y cuartiles",
    level: "basico",
    lesson: 6,
    statement: <p>Calcula la mediana y los cuartiles de: 3, 5, 7, 8, 9, 10, 12, 15.</p>,
    steps: [
      { tex: String.raw`\text{Me} = \frac{8 + 9}{2} = 8{,}5`, say: "Calculamos la mediana: con 8 datos, la media de los dos centrales." },
      { tex: String.raw`Q_1 = \frac{5 + 7}{2} = 6 \qquad Q_3 = \frac{10 + 12}{2} = 11`, say: "Calculamos cada cuartil como la mediana de una mitad." },
      { say: "Dibujamos la caja entre Q1 y Q3: la mitad central de los datos.", fig: { from: 0 } },
    ],
    answer: "Me = 8,5; Q1 = 6; Q3 = 11",
    answerTex: String.raw`\text{Me} = 8{,}5 \qquad Q_1 = 6 \qquad Q_3 = 11`,
  },
  {
    title: "La nota con pesos",
    level: "basico",
    lesson: 3,
    statement: "La nota de una asignatura se calcula así: examen, 60 %; trabajos, 30 %; actitud, 10 %. Lucía saca un 6,5 en el examen, un 8 en los trabajos y un 9 en actitud. ¿Qué nota final tiene?",
    steps: [
      { tex: String.raw`6{,}5 \cdot 0{,}6 = 3{,}9 \quad 8 \cdot 0{,}3 = 2{,}4 \quad 9 \cdot 0{,}1 = 0{,}9`, say: "Multiplicamos cada nota por su peso." },
      { tex: String.raw`3{,}9 + 2{,}4 + 0{,}9 = 7{,}2`, say: "Sumamos: es la media ponderada." },
    ],
    answer: "Un 7,2",
  },
  {
    title: "Del dato al diagrama de caja",
    level: "basico",
    lesson: 7,
    statement: "Estas son las notas de 11 alumnos: 3, 4, 4, 5, 6, 6, 7, 7, 8, 9, 10. Halla los cuartiles y los extremos para dibujar el diagrama de caja.",
    steps: [
      { tex: String.raw`\text{Me} = 6`, say: "Con 11 datos ordenados, la mediana es el sexto." },
      { tex: String.raw`Q_1 = 4 \qquad Q_3 = 8`, say: "Los cuartiles son las medianas de cada mitad: el tercero y el noveno dato." },
      { tex: String.raw`\min = 3 \qquad \max = 10`, say: "Los bigotes llegan a los extremos." },
    ],
    answer: "Mín. 3; Q1 = 4; Me = 6; Q3 = 8; máx. 10",
  },
  {
    title: "Desviación típica",
    level: "medio",
    lesson: 4,
    statement: <p>Calcula la media y la desviación típica de 2, 4, 4, 4, 5, 5, 7, 9.</p>,
    steps: [
      { tex: String.raw`\bar{x} = \frac{40}{8} = 5`, say: "Calculamos la media." },
      { tex: String.raw`(-3)^2 + 3 \cdot (-1)^2 + 0 + 0 + 2^2 + 4^2 = 32`, say: "Sumamos las distancias de cada dato a la media, al cuadrado.", fig: { from: 0 } },
      { tex: String.raw`\sigma^2 = \frac{32}{8} = 4 \qquad \sigma = 2`, say: "Calculamos la varianza, la media de esos cuadrados, y su raíz, la desviación típica." },
    ],
    answer: "Media 5 y desviación típica 2",
  },
  {
    title: "Comparar dispersión",
    level: "medio",
    lesson: 5,
    statement: <p>El grupo A tiene media 50 y desviación típica 5. El grupo B, media 20 y desviación típica 4. ¿Cuál es más disperso?</p>,
    steps: [
      { say: "Comparamos las medias: son muy distintas, así que no basta con comparar las desviaciones." },
      { tex: String.raw`CV_A = \frac{5}{50} = 0{,}10 \qquad CV_B = \frac{4}{20} = 0{,}20`, say: "Calculamos el coeficiente de variación: desviación entre media." },
      { say: "Comparamos: el de B es el doble, así que B está más disperso respecto a su media." },
    ],
    answer: "El grupo B (10 % frente a 20 %)",
  },
  {
    title: "¿Qué varía más?",
    level: "medio",
    lesson: 5,
    statement: "En un grupo, la estatura media es 160 cm con desviación típica de 8 cm, y el peso medio es 50 kg con desviación típica de 5 kg. ¿Qué varía más, la estatura o el peso?",
    steps: [
      { tex: String.raw`CV_{\text{estatura}} = \frac{8}{160} = 0{,}05 = 5\,\%`, say: "Dividimos la desviación típica entre la media." },
      { tex: String.raw`CV_{\text{peso}} = \frac{5}{50} = 0{,}10 = 10\,\%`, say: "Hacemos lo mismo con el peso." },
      { say: "Comparamos: el peso tiene el doble de dispersión relativa." },
    ],
    answer: "Varía más el peso (CV del 10 % frente al 5 %)",
  },
  {
    title: "Datos agrupados",
    level: "reto",
    lesson: 3,
    statement: "Los tiempos de 20 personas se agrupan así: 4 en $[0, 10)$, 10 en $[10, 20)$ y 6 en $[20, 30)$ minutos. Calcula la media.",
    steps: [
      { tex: String.raw`5 \qquad 15 \qquad 25`, say: "Tomamos la marca de clase de cada intervalo: el punto medio." },
      { tex: String.raw`5 \cdot 4 + 15 \cdot 10 + 25 \cdot 6 = 320`, say: "Multiplicamos cada marca por su frecuencia.", fig: { from: 0 } },
      { tex: String.raw`\bar{x} = \frac{320}{20} = 16`, say: "Dividimos entre el total." },
    ],
    answer: "La media es 16 minutos",
  },
  {
    title: "La nota que falta",
    level: "reto",
    lesson: 3,
    statement: <p>La media de 5 exámenes es 6. ¿Qué nota hace falta en el sexto para que la media suba a 6,5?</p>,
    steps: [
      { tex: String.raw`5 \cdot 6 = 30`, say: "Calculamos lo que suman las 5 notas: media 6 por 5." },
      { tex: String.raw`6 \cdot 6{,}5 = 39`, say: "Calculamos lo que tienen que sumar las 6 notas para media 6,5." },
      { tex: String.raw`39 - 30 = 9`, say: "Restamos: la diferencia es la nota del sexto.", fig: { from: 0 } },
    ],
    answer: "Hace falta un 9",
  },
];

function Barras({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const f = [2, 5, 6, 4, 3];
  const X = (v: number) => 80 + (v - 4) * 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Diagrama de barras de las notas">
      <line x1={40} x2={460} y1={220} y2={220} stroke={C.ink} />
      {f.map((n, i) => (
        <g key={i}>
          <rect x={X(4 + i) - 18} y={220 - n * 30} width={36} height={n * 30} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.6} />
          <text x={X(4 + i)} y={238} textAnchor="middle" fontSize={14} fill={C.ink}>
            {4 + i}
          </text>
          <text x={X(4 + i)} y={220 - n * 30 - 6} textAnchor="middle" fontSize={13} fill={C.curve}>
            {n}
          </text>
        </g>
      ))}
      <g opacity={k}>
        <line x1={X(6.05)} x2={X(6.05)} y1={226} y2={20} stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
        <text x={X(6.05) + 6} y={30} fontSize={15} fill={C.derivative}>
          6,05
        </text>
      </g>
    </svg>
  );
}

function Caja({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  const data = [3, 5, 7, 8, 9, 10, 12, 15];
  return (
    <NumberLine label="Diagrama de caja" min={2} max={16} tick={1} every={2} height={220} y={170}>
      {(line) => (
        <>
          {data.map((v) => (
            <Mark key={v} line={line} at={v} color={C.muted} />
          ))}
          <g opacity={k}>
            <line x1={line.x(3)} x2={line.x(6)} y1={90} y2={90} stroke={C.ink} strokeWidth={2} />
            <line x1={line.x(11)} x2={line.x(15)} y1={90} y2={90} stroke={C.ink} strokeWidth={2} />
            <rect x={line.x(6)} y={66} width={line.x(11) - line.x(6)} height={48} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2.2} />
            <line x1={line.x(8.5)} x2={line.x(8.5)} y1={66} y2={114} stroke={C.derivative} strokeWidth={3} />
            {(
              [
                [6, "Q1"],
                [8.5, "Me"],
                [11, "Q3"],
              ] as const
            ).map(([v, t]) => (
              <text key={t} x={line.x(v)} y={56} textAnchor="middle" fontSize={14} fill={t === "Me" ? C.derivative : C.curve}>
                {t}
              </text>
            ))}
          </g>
        </>
      )}
    </NumberLine>
  );
}

function Desviacion({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const data = [2, 4, 4, 4, 5, 5, 7, 9];
  return (
    <NumberLine label="Datos y su distancia a la media" min={1} max={10} tick={1} every={1} height={230} y={190}>
      {(line) => (
        <>
          <line x1={line.x(5)} x2={line.x(5)} y1={20} y2={line.y} stroke={C.derivative} strokeDasharray="5 4" />
          {data.map((v, i) => {
            const n = data.slice(0, i + 1).filter((d) => d === v).length;
            const y = line.y - 14 - (n - 1) * 20;
            return (
              <g key={i}>
                <circle cx={line.x(v)} cy={y} r={7} fill={`${C.curve}aa`} stroke={C.curve} />
                {v !== 5 && (
                  <rect
                    x={Math.min(line.x(v), line.x(5))}
                    y={y - 12}
                    width={Math.abs(line.x(v) - line.x(5)) * k}
                    height={3}
                    fill={C.secant}
                  />
                )}
              </g>
            );
          })}
        </>
      )}
    </NumberLine>
  );
}

function Histograma({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const f = [4, 10, 6];
  const X = (v: number) => 60 + v * 12;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Histograma de los tiempos">
      <line x1={40} x2={440} y1={220} y2={220} stroke={C.ink} />
      {f.map((n, i) => (
        <g key={i}>
          <rect x={X(i * 10)} y={220 - n * 18} width={120} height={n * 18} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.6} />
          <text x={X(i * 10 + 5)} y={220 - n * 18 - 8} textAnchor="middle" fontSize={14} fill={C.tangent}>
            {n}
          </text>
          <circle cx={X(i * 10 + 5)} cy={220} r={5} fill={C.derivative} opacity={k} />
        </g>
      ))}
      {[0, 10, 20, 30].map((v) => (
        <text key={v} x={X(v)} y={240} textAnchor="middle" fontSize={13} fill={C.muted}>
          {v}
        </text>
      ))}
      <g opacity={k}>
        <line x1={X(16)} x2={X(16)} y1={226} y2={20} stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
        <text x={X(16) + 6} y={30} fontSize={15} fill={C.derivative}>
          media 16
        </text>
      </g>
    </svg>
  );
}

function Notas({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 250" role="img" aria-label="Notas de los seis exámenes">
      <line x1={40} x2={460} y1={210} y2={210} stroke={C.ink} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const v = i < 5 ? 6 : 9 * k;
        return (
          <g key={i}>
            <rect x={60 + i * 66} y={210 - v * 18} width={44} height={v * 18} fill={i < 5 ? `${C.curve}44` : `${C.derivative}55`} stroke={i < 5 ? C.curve : C.derivative} strokeWidth={1.6} />
            <text x={82 + i * 66} y={228} textAnchor="middle" fontSize={13} fill={C.muted}>
              {i + 1}
            </text>
          </g>
        );
      })}
      <line x1={50} x2={450} y1={210 - 6.5 * 18} y2={210 - 6.5 * 18} stroke={C.tangent} strokeDasharray="6 4" opacity={k} />
      <Show at={3} beat={beat}>
        <text x={452} y={210 - 6.5 * 18 - 6} textAnchor="end" fontSize={14} fill={C.tangent}>
          media 6,5
        </text>
        <text x={82 + 5 * 66} y={210 - 9 * 18 - 8} textAnchor="middle" fontSize={16} fill={C.derivative}>
          9
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Barras,
  Caja,
  null,
  null,
  Desviacion,
  null,
  null,
  Histograma,
  Notas,
];

export default function EstadisticaEjercicios() {
  return <ExerciseNotebook id="e4e-estadistica" title="Estadística" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ESTADISTICA4_EJERCICIOS };
