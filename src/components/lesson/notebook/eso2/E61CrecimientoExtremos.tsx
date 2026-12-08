"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const CICLISTA_SRC = "/lesson/notebook/funciones-2eso/ciclista.png";

function CiclistaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x - 13} cy={y + 8} r={7} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 13} cy={y + 8} r={7} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <path
        d={`M${x - 13},${y + 8} L${x - 1},${y + 8} L${x + 6},${y - 2} L${x - 6},${y - 2} Z M${x + 6},${y - 2} L${x + 13},${y + 8}`}
        fill="none"
        stroke={C.curve}
        strokeWidth={1.6}
      />
      <circle cx={x + 1} cy={y - 12} r={4} fill={C.ink} />
    </g>
  );
}

const TEMP_PTS: [number, number][] = [
  [0, 12],
  [5, 6],
  [9, 10],
  [14, 20],
  [17, 20],
  [24, 12],
];

function tempFn(x: number): number {
  if (x <= 0) return 12;
  if (x >= 24) return 12;
  for (let i = 0; i < TEMP_PTS.length - 1; i += 1) {
    const [x0, y0] = TEMP_PTS[i]!;
    const [x1, y1] = TEMP_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return 12;
}

const ROUTE_PTS: [number, number][] = [
  [0, 2],
  [4, 6],
  [7, 6],
  [12, 1],
];

function routeFn(x: number): number {
  if (x <= 0) return 2;
  if (x >= 12) return 1;
  for (let i = 0; i < ROUTE_PTS.length - 1; i += 1) {
    const [x0, y0] = ROUTE_PTS[i]!;
    const [x1, y1] = ROUTE_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return 1;
}

const Y_MIN = 0;
const Y_MAX = 8;

type State = { y2: number; y4: number; y6: number; y8: number; checked: boolean };
const INITIAL: State = { y2: 4, y4: 3, y6: 5, y8: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    y2: Math.round(num(s.y2, INITIAL.y2, Y_MIN, Y_MAX)),
    y4: Math.round(num(s.y4, INITIAL.y4, Y_MIN, Y_MAX)),
    y6: Math.round(num(s.y6, INITIAL.y6, Y_MIN, Y_MAX)),
    y8: Math.round(num(s.y8, INITIAL.y8, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Reto: perfil que crece de 0 a 2, es constante de 2 a 4, decrece de 4 a 6 y
 * crece de 6 a 8, con máximo 7 y mínimo 1. Sale de (0, 2). Hay varias
 * soluciones: el mínimo solo puede estar en x = 6 (altura 1); el máximo 7,
 * en el tramo constante, en x = 8 o en los dos.
 */
export function checkPerfilCiclista(y2: number, y4: number, y6: number, y8: number) {
  const ys = [2, y2, y4, y6, y8];
  const max = Math.max(...ys);
  const min = Math.min(...ys);
  if (y2 <= 2) {
    return {
      ok: false,
      message: `De x = 0 a x = 2 la gráfica tiene que crecer: sale de altura 2 y en x = 2 está en ${es(y2)}.`,
    };
  }
  if (y4 !== y2) {
    return {
      ok: false,
      message: `De x = 2 a x = 4 la gráfica tiene que ser constante: en x = 2 está en ${es(y2)} y en x = 4 en ${es(y4)}.`,
    };
  }
  if (y6 >= y4) {
    return {
      ok: false,
      message: `De x = 4 a x = 6 la gráfica tiene que decrecer: en x = 6 está en ${es(y6)}, no por debajo de ${es(y4)}.`,
    };
  }
  if (y8 <= y6) {
    return {
      ok: false,
      message: `De x = 6 a x = 8 la gráfica tiene que crecer: en x = 8 está en ${es(y8)}, no por encima de ${es(y6)}.`,
    };
  }
  if (max !== 7) {
    return {
      ok: false,
      message: `Los tramos ya suben y bajan bien, pero el punto más alto está a altura ${es(max)}: el máximo de altura 7 no se cumple.`,
    };
  }
  if (min !== 1) {
    return {
      ok: false,
      message: `Los tramos y el máximo están bien, pero el punto más bajo está a altura ${es(min)}: el mínimo de altura 1 no se cumple.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: crece hasta 7, se mantiene constante, decrece hasta el mínimo 1 y vuelve a crecer hasta ${es(y8)}.`,
  };
}

export default function E61CrecimientoExtremos() {
  const [state, setState] = useNotebookState("n2e-61", INITIAL, validate);
  const result = state.checked
    ? checkPerfilCiclista(state.y2, state.y4, state.y6, state.y8)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Creciente, decreciente y constante",
      beats: 3,
      tutor: {
        say: ["Siempre se lee de izquierda a derecha, en el sentido en que crece x."],
        doubts: [
          {
            id: "sentido",
            label: "¿Por qué de izquierda a derecha?",
            message: "Porque crecer o decrecer indica qué hace y cuando x aumenta: si y sube es creciente; si baja, decreciente.",
          },
        ],
      },
    },
    {
      title: "Máximos y mínimos",
      beats: 3,
      tutor: {
        say: ["El máximo es el mayor valor de y en la gráfica; el mínimo es el menor valor de y."],
        doubts: [
          {
            id: "tramo-max",
            label: "¿Puede haber máximo en todo un tramo?",
            message: "Sí: entre las 14 h y las 17 h la temperatura se mantiene en 20 °C, que es el valor máximo (durante 3 horas).",
          },
        ],
      },
    },
    {
      title: "Tramos de la temperatura",
      beats: 4,
      tutor: {
        say: ["Una misma función se divide en tramos según dónde sube, se mantiene igual o baja."],
        doubts: [
          {
            id: "intervalos",
            label: "¿Cómo nombro los tramos?",
            message: "Indica los valores de x donde empieza y termina cada tramo: de 0 h a 5 h decrece; de 5 h a 14 h crece…",
          },
        ],
      },
    },
    {
      title: "Perfil de una etapa ciclista",
      done: solved,
      tutor: {
        say: ["Ajusta las cuatro alturas: primero los tramos (sube, igual, baja, sube) y después el máximo y el mínimo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El mínimo 1 solo puede estar donde termina la bajada (x = 6). El punto más alto, a altura 7, puede ser el tramo constante o el final del perfil.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-61"
      title="Crecimiento y extremos"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · de izquierda a derecha">Creciente, decreciente y constante</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al avanzar hacia la derecha (al <strong>aumentar x</strong>):
                  </p>
                  <Note tone="green">
                    <strong>Creciente:</strong> <strong>y</strong> aumenta (la gráfica sube).
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Constante:</strong> <strong>y</strong> mantiene el mismo valor (tramo horizontal).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>Decreciente:</strong> <strong>y</strong> disminuye (la gráfica baja).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tramos de una ruta" xMin={0} xMax={12} yMin={0} yMax={8} xLabel="km" yLabel="hm">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={CICLISTA_SRC}
                          x={plot.x(2.2)}
                          y={plot.y(5.8)}
                          w={48}
                          h={36}
                          fallback={<CiclistaFallback x={plot.x(2.2)} y={plot.y(5.8)} />}
                        />
                        <Curve plot={plot} f={(x) => (x <= 4 ? routeFn(x) : NaN)} color={C.tangent} width={3.5} />
                        <Tag plot={plot} x={2} y={4} text="crece" color={C.tangent} side={-1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 4 && x <= 7 ? routeFn(x) : NaN)} color={C.curve} width={3.5} />
                            <Tag plot={plot} x={5.5} y={6} text="constante" color={C.curve} side={1} dy={-12} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 7 ? routeFn(x) : NaN)} color="#b3423d" width={3.5} />
                            <Tag plot={plot} x={9.5} y={3.5} text="decrece" color="#b3423d" side={1} dy={-10} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · valores extremos">Máximos y mínimos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>máximo</strong> es el punto en que la ordenada <strong>y</strong> toma su{" "}
                    <strong>mayor valor</strong>; el <strong>mínimo</strong>, aquel en que toma el{" "}
                    <strong>menor valor</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      En la gráfica de temperatura, el <strong>mínimo</strong> es <strong>6 °C</strong> (a las{" "}
                      <strong>5 h</strong>).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      El <strong>máximo</strong> es <strong>20 °C</strong>, alcanzado de las <strong>14 h</strong> a las{" "}
                      <strong>17 h</strong> (durante <strong>3 horas</strong>).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Máximo y mínimo de temperatura" xMin={0} xMax={24} yMin={0} yMax={24} xLabel="h" yLabel="°C">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={tempFn} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(5)} cy={plot.y(6)} r={6} fill={C.point} />
                            <Tag plot={plot} x={5} y={6} text="Mínimo (5, 6)" color={C.point} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(14)}
                              y1={plot.y(20)}
                              x2={plot.x(17)}
                              y2={plot.y(20)}
                              stroke={C.tangent}
                              strokeWidth={5}
                            />
                            <circle cx={plot.x(14)} cy={plot.y(20)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(17)} cy={plot.y(20)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={15.5} y={20} text="Máximo 20 °C (3 h)" color={C.tangent} side={-1} dy={-12} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · estudio por tramos">Tramos de la temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Estudiamos qué ocurre en cada intervalo de horas:</p>
                  <p>• De <strong>0 h a 5 h</strong>: decrece de 12 °C a 6 °C.</p>
                  <Reveal at={1} beat={beat}>
                    <p>• De <strong>5 h a 14 h</strong>: crece de 6 °C hasta 20 °C.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>• De <strong>14 h a 17 h</strong>: constante en 20 °C.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>• De <strong>17 h a 24 h</strong>: decrece de 20 °C a 12 °C.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Estudio por tramos de 0 h a 24 h" xMin={0} xMax={24} yMin={0} yMax={24} xLabel="h" yLabel="°C">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x <= 5 ? tempFn(x) : NaN)} color="#b3423d" width={3.2} />
                        <Tag plot={plot} x={2.5} y={9} text="↓" color="#b3423d" side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 5 && x <= 14 ? tempFn(x) : NaN)} color={C.tangent} width={3.2} />
                            <Tag plot={plot} x={9.5} y={13} text="↑" color={C.tangent} side={-1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <Curve plot={plot} f={(x) => (x >= 14 && x <= 17 ? tempFn(x) : NaN)} color={C.curve} width={4} />
                        )}
                        {beat >= 3 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 17 ? tempFn(x) : NaN)} color="#b3423d" width={3.2} />
                            <Tag plot={plot} x={20.5} y={16} text="↓" color="#b3423d" side={1} dy={-8} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const segs: { x0: number; y0: number; x1: number; y1: number }[] = [
          { x0: 0, y0: 2, x1: 2, y1: state.y2 },
          { x0: 2, y0: state.y2, x1: 4, y1: state.y4 },
          { x0: 4, y0: state.y4, x1: 6, y1: state.y6 },
          { x0: 6, y0: state.y6, x1: 8, y1: state.y8 },
        ];
        const ink = solved ? C.tangent : C.point;

        const handles: { x: number; y: number; key: "y2" | "y4" | "y6" | "y8"; label: string }[] = [
          { x: 2, y: state.y2, key: "y2", label: "Altura en x = 2" },
          { x: 4, y: state.y4, key: "y4", label: "Altura en x = 4" },
          { x: 6, y: state.y6, key: "y6", label: "Altura en x = 6" },
          { x: 8, y: state.y8, key: "y8", label: "Altura en x = 8" },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Perfil de una etapa ciclista</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La etapa sale de <strong>(0, 2)</strong>. Sube o baja los cuatro puntos para que el perfil:
                </p>
                <Note tone="blue">
                  • <strong>crezca</strong> de 0 a 2, sea <strong>constante</strong> de 2 a 4,{" "}
                  <strong>decrezca</strong> de 4 a 6 y <strong>crezca</strong> de 6 a 8;
                  <br />• tenga <strong>máximo</strong> de altura <strong>7</strong> y <strong>mínimo</strong> de
                  altura <strong>1</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: perfil de la etapa ciclista" xMin={0} xMax={8} yMin={Y_MIN} yMax={Y_MAX} xLabel="km" yLabel="hm">
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={CICLISTA_SRC}
                          x={plot.x(1.1)}
                          y={plot.y(6.7)}
                          w={44}
                          h={33}
                          fallback={<CiclistaFallback x={plot.x(1.1)} y={plot.y(6.7)} />}
                        />
                        {segs.map((sg) => (
                          <line
                            key={sg.x0}
                            x1={plot.x(sg.x0)}
                            y1={plot.y(sg.y0)}
                            x2={plot.x(sg.x1)}
                            y2={plot.y(sg.y1)}
                            stroke={ink}
                            strokeWidth={3}
                          />
                        ))}
                        <circle cx={plot.x(0)} cy={plot.y(2)} r={5} fill={C.ink} />
                        {/* El rótulo de la salida va al lado contrario del primer tramo. */}
                        <Tag plot={plot} x={0} y={2} text="(0, 2)" color={C.ink} side={1} dy={state.y2 >= 2 ? 20 : -10} />
                        {handles.map((h) => (
                          <line
                            key={h.key}
                            x1={plot.x(h.x)}
                            y1={plot.top}
                            x2={plot.x(h.x)}
                            y2={plot.bottom}
                            stroke="#5856d61f"
                          />
                        ))}
                      </g>
                      {handles.map((h) => (
                        <DraggablePoint
                          key={h.key}
                          x={plot.x(h.x)}
                          y={plot.y(h.y)}
                          label={h.label}
                          color={ink}
                          step={Math.abs(plot.y(0) - plot.y(1))}
                          onMove={(_, py) =>
                            setState((s) => ({
                              ...s,
                              [h.key]: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                              checked: false,
                            }))
                          }
                        />
                      ))}
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
