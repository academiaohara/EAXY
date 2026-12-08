"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "./shared";
import { Dot } from "./geo";
import { Axes, plane } from "./graficas";

/** Llamada: x en minutos (0…8); y en unidades de 0,20 € (0…10). */
const L = { ux: 40, uy: 24, ox: 70, oy: 280 };
const lp = plane(L.ux, L.uy, L.ox, L.oy);
const euros = (u: number) => `${dec(u * 0.2, 2)}`;

/** Tiempo–distancia de las explicaciones: x en horas (0…6), y en km (0…5). */
const T = { ux: 60, uy: 44, ox: 60, oy: 270 };
const tp = plane(T.ux, T.uy, T.ox, T.oy);
const TRAMOS = [
  { a: [0, 0], b: [2, 4], name: "sube" },
  { a: [2, 4], b: [3, 4], name: "plano" },
  { a: [3, 4], b: [5, 0], name: "baja" },
] as const;

/** Reto: x en horas (0…4) e y en km (0…40), de 5 en 5. */
const B = { ux: 80, uy: 5.6, ox: 70, oy: 270 };
const bp = plane(B.ux, B.uy, B.ox, B.oy);
export const BIKE_TARGET = [15, 30, 30, 0];

type State = { ys: number[]; checked: boolean };
const INITIAL: State = { ys: [5, 10, 15, 20], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ys = Array.isArray(s.ys) && s.ys.length === 4 ? s.ys.map((v, i) => Math.round(num(v, INITIAL.ys[i]!, 0, 40) / 5) * 5) : INITIAL.ys;
  return { ys, checked: s.checked === true };
};

const HINTS = [
  "Durante las 2 primeras horas va siempre a la misma velocidad: en la primera hora hace la mitad del camino.",
  "Al cabo de 2 horas está a 30 km de casa.",
  "En la tercera hora está parado: la distancia no cambia.",
  "En la cuarta hora vuelve a casa: la distancia acaba en 0.",
];

/** Reto: la gráfica de la ruta en bici. */
export function checkRide(ys: number[]) {
  const i = ys.findIndex((y, k) => y !== BIKE_TARGET[k]);
  if (i < 0) return { ok: true, message: "Conseguido: sube hasta 30 km en 2 horas, un tramo plano de 1 hora y baja a 0 en la última hora." };
  return { ok: false, message: `A las ${i + 1} h marcas ${ys[i]} km. ${HINTS[i]}` };
}

export default function N63InterpretarGraficas() {
  const [state, setState] = useNotebookState("n1e-63", INITIAL, validate);
  const result = state.checked ? checkRide(state.ys) : null;

  const pages: NotebookPage[] = [
    {
      title: "Variable independiente y dependiente",
      beats: 3,
      tutor: {
        say: ["El coste de una llamada depende de los minutos: el coste es función del tiempo."],
        doubts: [
          {
            id: "cual",
            label: "¿Cuál es la independiente?",
            message: "La que se elige o pasa sola, como el tiempo. Va en el eje X. La otra depende de ella y va en el eje Y.",
          },
        ],
      },
    },
    {
      title: "Los tramos cuentan una historia",
      beats: 3,
      tutor: {
        say: ["Una gráfica se lee de izquierda a derecha, tramo a tramo."],
        doubts: [
          {
            id: "pendiente",
            label: "¿Qué dice la inclinación?",
            message: "La velocidad: cuanto más inclinado el tramo, más kilómetros por hora.",
          },
        ],
      },
    },
    {
      title: "Reto: una ruta en bici",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra los puntos para dibujar la gráfica de la ruta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En el eje Y está la distancia a casa. Parado: tramo horizontal. Volver: tramo hacia abajo.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-63"
      title="Interpretación de gráficas"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una variable depende de otra">Variable independiente y dependiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Primero, los ejes: <strong>minutos</strong> en X (variable independiente) y <strong>coste en euros</strong> en Y (dependiente), de 0,20 en 0,20.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al descolgar ya se pagan 0,40 €: la gráfica no empieza en 0.</p>
                    <Formula tex="y(0) = 0{,}40\ €" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cada minuto suma 0,20 €. Para leer y(4), se sube desde el 4 hasta la gráfica y se mira la altura.</p>
                    <Formula tex="y(4) = 0{,}40 + 4 \cdot 0{,}20 = 1{,}20\ €" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica del coste de una llamada">
                    <Axes
                      ux={L.ux}
                      uy={L.uy}
                      ox={L.ox}
                      oy={L.oy}
                      x0={0}
                      x1={8}
                      y0={0}
                      y1={10}
                      xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
                      yTicks={[2, 4, 6, 8, 10]}
                      fmtY={euros}
                      xLabel="minutos"
                      yLabel="€"
                    />
                    {beat >= 1 && <Dot x={lp.px(0)} y={lp.py(2)} color={C.secant} />}
                    {beat >= 2 && (
                      <>
                        <line x1={lp.px(0)} y1={lp.py(2)} x2={lp.px(8)} y2={lp.py(10)} stroke={C.curve} strokeWidth={3} />
                        <line x1={lp.px(4)} x2={lp.px(4)} y1={lp.py(0)} y2={lp.py(6)} stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />
                        <line x1={lp.px(0)} x2={lp.px(4)} y1={lp.py(6)} y2={lp.py(6)} stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />
                        <Dot x={lp.px(4)} y={lp.py(6)} color={C.secant} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const colors = [C.curve, C.tangent, C.secant];
          const texts = ["Sube: te alejas de casa.", "Plano: la distancia no cambia, estás parado.", "Baja: vuelves hacia casa."];
          return (
            <>
              <PageHeading eyebrow="Explicar · leer de izquierda a derecha">Los tramos cuentan una historia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Distancia a casa a lo largo de un paseo.</p>
                  {texts.map((t, i) => (
                    <Reveal key={t} at={i} beat={beat}>
                      <p style={{ color: colors[i] }}>
                        <strong>{t}</strong>
                      </p>
                    </Reveal>
                  ))}
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Cuanto más inclinado un tramo, más deprisa.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica tiempo–distancia con tres tramos">
                    <Axes ux={T.ux} uy={T.uy} ox={T.ox} oy={T.oy} x0={0} x1={6} y0={0} y1={5} xTicks={[1, 2, 3, 4, 5, 6]} yTicks={[1, 2, 3, 4, 5]} xLabel="horas" yLabel="km" />
                    {TRAMOS.map((t, i) => (
                      <line
                        key={t.name}
                        x1={tp.px(t.a[0])}
                        y1={tp.py(t.a[1])}
                        x2={tp.px(t.b[0])}
                        y2={tp.py(t.b[1])}
                        stroke={i <= beat ? colors[i] : `${C.muted}66`}
                        strokeWidth={i === beat ? 5 : 3}
                        strokeLinecap="round"
                      />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const ys = state.ys;
        const solved = result?.ok === true;
        const pts = [0, ...ys].map((y, t) => `${bp.px(t)},${bp.py(y)}`).join(" ");
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una ruta en bici</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dibuja la distancia a casa de esta ruta:</p>
                <ul>
                  <li>2 horas pedaleando, siempre a la misma velocidad, hasta un pueblo a 30 km;</li>
                  <li>1 hora parado en el pueblo;</li>
                  <li>1 hora de vuelta a casa.</li>
                </ul>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: gráfica de una ruta en bici">
                  <Axes ux={B.ux} uy={B.uy * 5} ox={B.ox} oy={B.oy} x0={0} x1={4} y0={0} y1={8} xTicks={[1, 2, 3, 4]} yTicks={[2, 4, 6, 8]} fmtY={(v) => String(v * 5)} xLabel="horas" yLabel="km" />
                  <polyline points={pts} fill="none" stroke={solved ? C.tangent : C.curve} strokeWidth={3} pointerEvents="none" />
                  <Dot x={bp.px(0)} y={bp.py(0)} />
                  {ys.map((y, i) => (
                    <DraggablePoint
                      key={i}
                      x={bp.px(i + 1)}
                      y={bp.py(y)}
                      label={`Distancia a las ${i + 1} h`}
                      color={solved ? C.tangent : C.point}
                      step={B.uy * 5}
                      onMove={(_, my) => setState((s) => ({ ys: s.ys.map((v, j) => (j === i ? Math.max(0, Math.min(40, Math.round(bp.uny(my) / 5) * 5)) : v)), checked: false }))}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
