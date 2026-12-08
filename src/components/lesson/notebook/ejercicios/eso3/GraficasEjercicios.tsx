"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 3.º ESO · 07 Funciones y gráficas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Dominio y recorrido",
    level: "basico",
    lesson: 1,
    statement: <p>Observa la gráfica. ¿Cuál es su dominio? ¿Y su recorrido?</p>,
    datos: true,
    steps: [
      { tex: String.raw`\text{Dom} = [-2,\ 5]`, say: "Leemos el dominio: las x en las que hay gráfica, de izquierda a derecha." },
      { tex: String.raw`\text{Rec} = [-1,\ 4]`, say: "Leemos el recorrido: los valores de y que alcanza, de abajo arriba.", fig: { from: 0 } },
    ],
    answer: "Dominio [−2, 5] y recorrido [−1, 4]",
    answerTex: String.raw`\text{Dom} = [-2,\ 5] \qquad \text{Rec} = [-1,\ 4]`,
  },
  {
    title: "Crecimiento, máximos y mínimos",
    level: "basico",
    lesson: 2,
    statement: <p>En la misma gráfica, ¿dónde crece y dónde decrece? ¿Tiene máximos o mínimos?</p>,
    datos: true,
    steps: [
      { tex: String.raw`\text{crece en } (-2,\ 0) \cup (3,\ 5)`, say: "Marcamos los tramos en que sube, de izquierda a derecha." },
      { tex: String.raw`\text{decrece en } (0,\ 3)`, say: "Marcamos el tramo en que baja." },
      { tex: String.raw`\text{máx. en } (0,\ 4) \qquad \text{mín. en } (3,\ -1)`, say: "Buscamos los extremos: de subir a bajar, máximo; de bajar a subir, mínimo.", fig: { from: 0 } },
    ],
    answer: "Crece en (−2, 0) y (3, 5); decrece en (0, 3); máximo en (0, 4) y mínimo en (3, −1)",
    answerTex: String.raw`\text{máximo } (0,\ 4) \qquad \text{mínimo } (3,\ -1)`,
  },
  {
    title: "El aparcamiento",
    level: "medio",
    lesson: 3,
    statement: (
      <p>Un aparcamiento cobra 2 € por cada hora o fracción. Dibuja la gráfica del precio durante las 4 primeras horas. ¿Es continua?</p>
    ),
    steps: [
      { say: "Leemos la tarifa: hasta 1 hora, 2 €; en cuanto pasa de 1, 4 €; de 2 a 3, 6 €." },
      { say: "Dibujamos los escalones: punto lleno a la izquierda de cada salto y hueco a la derecha.", fig: { from: 0 } },
      { say: "Marcamos los saltos en x = 1, 2 y 3, donde es discontinua." },
    ],
    answer: "No: es discontinua en 1, 2 y 3 horas",
  },
  {
    title: "La noria",
    level: "medio",
    lesson: 4,
    statement: <p>Una noria da una vuelta completa cada 8 minutos. ¿A qué altura estará la cabina a los 27 minutos si a los 3 minutos estaba a 14 m?</p>,
    steps: [
      { say: "Vemos que la altura se repite cada vuelta: es periódica de periodo 8." },
      { tex: String.raw`27 = 3 \cdot 8 + 3`, say: "Dividimos 27 entre 8: 3 vueltas enteras y 3 minutos más.", fig: { from: 0 } },
      { tex: String.raw`f(27) = f(3) = 14`, say: "Leemos la altura a los 3 minutos, que es la misma." },
    ],
    answer: "A 14 m de altura",
  },
  {
    title: "Expresión analítica",
    level: "reto",
    lesson: 5,
    statement: String.raw`Busca la expresión de la función de esta tabla: $$\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\ \hline y & 5 & 8 & 11 & 14 \end{array}$$`,
    steps: [
      { say: "Observamos que cada vez que x aumenta 1, y aumenta 3." },
      { tex: String.raw`y = 3x + \ldots`, say: "Escribimos el término en x: 3 veces x." },
      { tex: String.raw`x = 0 \to y = 5 \qquad y = 3x + 5`, say: "Añadimos el número que se suma: cuando x vale 0, y vale 5.", fig: { from: 0 } },
    ],
    answer: "y = 3x + 5",
    answerTex: String.raw`y = 3x + 5`,
  },
  {
    title: "Una tendencia",
    level: "reto",
    lesson: 4,
    statement: String.raw`Un trabajo de 12 horas se reparte entre $x$ personas: cada una trabaja $y = \frac{12}{x}$ horas. ¿Qué pasa con $y$ cuando $x$ es muy grande?`,
    steps: [
      { tex: String.raw`x = 1 \to 12 \quad x = 2 \to 6 \quad x = 4 \to 3 \quad x = 12 \to 1`, say: "Hacemos una tabla de valores." },
      { say: "Observamos que, con más personas, a cada una le toca menos, sin llegar nunca a cero.", fig: { from: 0 } },
      { tex: String.raw`x = 100 \to y = 0{,}12`, say: "Probamos con muchas personas: la gráfica se pega al eje horizontal." },
    ],
    answer: "y tiende a 0 cuando x crece",
  },
];

/** Línea quebrada de (−2, 1) a (0, 4), (3, −1) y (5, 2), suavizada. */
const g = (x: number) => {
  if (x <= 0) return 4 - (3 * (x * x)) / 4;
  if (x <= 3) return 4 - (5 * (3 * (x / 3) ** 2 - 2 * (x / 3) ** 3));
  const t = (x - 3) / 2;
  return -1 + 3 * (3 * t * t - 2 * t * t * t);
};

function Dominio({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={6} y0={-2} y1={5} label="Gráfica de dominio [−2, 5]">
      {(a) => (
        <>
          <Curve a={a} f={g} from={-2} to={5} />
          <Dot a={a} x={-2} y={g(-2)} color={C.curve} />
          <Dot a={a} x={5} y={g(5)} color={C.curve} />
          <g opacity={k}>
            <line x1={a.X(-2)} x2={a.X(5)} y1={a.Y(-2) - 4} y2={a.Y(-2) - 4} stroke={C.tangent} strokeWidth={5} strokeLinecap="round" />
            <line x1={a.X(-3) + 4} x2={a.X(-3) + 4} y1={a.Y(-1)} y2={a.Y(4)} stroke={C.derivative} strokeWidth={5} strokeLinecap="round" />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Crecimiento({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-3} x1={6} y0={-2} y1={5} label="Tramos de crecimiento">
      {(a) => (
        <>
          <Curve a={a} f={g} from={-2} to={5} color={C.muted} />
          <g opacity={Math.max(k, beat >= 1 ? 1 : 0)}>
            <Curve a={a} f={g} from={-2} to={0} color={C.tangent} />
            <Curve a={a} f={g} from={3} to={5} color={C.tangent} />
            <Curve a={a} f={g} from={0} to={3} color={C.derivative} />
          </g>
          <g opacity={k}>
            <Dot a={a} x={0} y={4} color={C.tangent} label="máx." />
            <Dot a={a} x={3} y={-1} color={C.derivative} label="mín." />
          </g>
        </>
      )}
    </Ejes>
  );
}

function Parking({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 4 : 0, beat, 1600));
  return (
    <Ejes x0={0} x1={4.5} y0={0} y1={9} label="Precio del aparcamiento" sx={0.5} step={2}>
      {(a) => (
        <>
          {Array.from({ length: n }, (_, i) => (
            <g key={i}>
              <line x1={a.X(i)} x2={a.X(i + 1)} y1={a.Y(2 * (i + 1))} y2={a.Y(2 * (i + 1))} stroke={C.secant} strokeWidth={3} />
              <Dot a={a} x={i} y={2 * (i + 1)} color={C.secant} hollow />
              <Dot a={a} x={i + 1} y={2 * (i + 1)} color={C.secant} />
            </g>
          ))}
        </>
      )}
    </Ejes>
  );
}

function Noria({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 2000);
  // A los 3 minutos, 14 m: 10 + 4√2 · cos(π/4) = 14.
  const h = (t: number) => 10 - 4 * Math.SQRT2 * Math.cos((2 * Math.PI * t) / 8);
  return (
    <Ejes x0={0} x1={32} y0={0} y1={20} label="Altura de la noria" sx={4} sy={4}>
      {(a) => (
        <>
          <Curve a={a} f={h} from={0} to={32} k={0.25 + 0.75 * k} color={C.curve} />
          <Dot a={a} x={3} y={h(3)} color={C.tangent} label="3 min" />
          <Show at={2} beat={beat}>
            <Dot a={a} x={27} y={h(27)} color={C.derivative} label="27 min" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function TablaRecta({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-1} x1={4} y0={0} y1={16} label="Puntos de la tabla" sy={2} step={1}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => 3 * x + 5} from={-0.3} to={3.6} k={k} color={C.curve} />
          {[0, 1, 2, 3].map((x) => (
            <Dot key={x} a={a} x={x} y={3 * x + 5} />
          ))}
        </>
      )}
    </Ejes>
  );
}

function Hiperbola({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 2000);
  return (
    <Ejes x0={0} x1={16} y0={0} y1={13} label="y = 12/x" sx={2} step={1}>
      {(a) => (
        <>
          <Curve a={a} f={(x) => 12 / x} from={0.93} to={16} k={k} color={C.secant} />
          {[1, 2, 4, 12].map((x) => (
            <Dot key={x} a={a} x={x} y={12 / x} color={C.secant} />
          ))}
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Dominio, Crecimiento, Parking, Noria, TablaRecta, Hiperbola];

export default function GraficasEjercicios() {
  return (
    <ExerciseNotebook id="e3e-graficas" title="Funciones y gráficas" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as GRAFICAS3_EJERCICIOS };
