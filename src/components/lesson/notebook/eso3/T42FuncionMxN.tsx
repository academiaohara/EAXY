"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { useTween } from "../tween";

const X_MIN = -1;
const X_MAX = 5;
const Y_MIN = -3;
const Y_MAX = 7;

type State = { yN: number; yP: number; checked: boolean };
const INITIAL: State = { yN: 2, yP: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    yN: Math.round(num(s.yN, INITIAL.yN, Y_MIN, Y_MAX)),
    yP: Math.round(num(s.yP, INITIAL.yP, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de función lineal y = −2x + 5. */
export function checkFuncionMxN3Eso(yN: number, yP: number) {
  if (yN !== 5) {
    return {
      ok: false,
      message: `La ordenada en el origen es n = 5 (corta al eje Y en (0, 5)), pero has situado N en (0, ${es(yN)}).`,
    };
  }
  if (yP !== -1) {
    return {
      ok: false,
      message: `En x = 3, la función y = −2x + 5 vale −2 · 3 + 5 = −1, pero has situado P en (3, ${es(yP)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: N(0, 5) fija n = 5 y P(3, −1) fija la pendiente m = −2 en la recta y = −2x + 5.",
  };
}

function texLineFrac(m: number, n: number) {
  const mm = notebookNumber(m, 2);
  const nn = notebookNumber(Math.abs(n), 2);
  const slopePart = m === 0 ? "" : m === 1 ? "x" : m === -1 ? "-x" : `${mm.tex}x`;
  if (!slopePart) return `y = ${notebookNumber(n, 2).tex}`;
  if (n === 0) return `y = ${slopePart}`;
  return `y = ${slopePart} ${n > 0 ? "+" : "-"} ${nn.tex}`;
}

function ParallelGraphPage2({ beat }: { beat: number }) {
  const shiftN = useTween(beat >= 1 ? 2 : 0, beat);
  return (
    <CartesianPlane label="Familia de rectas paralelas con m = −3/4" xMin={-3} xMax={4} yMin={-4} yMax={5}>
      {(plot) => (
        <g pointerEvents="none">
          <Line plot={plot} through={[0, 0]} slope={-0.75} color={C.muted} dashed />
          <Tag plot={plot} x={-2} y={1.5} text="n = 0" color={C.muted} side={-1} dy={16} />
          {beat >= 1 && (
            <>
              <Line plot={plot} through={[0, shiftN]} slope={-0.75} color={C.curve} />
              <circle cx={plot.x(0)} cy={plot.y(shiftN)} r={5.5} fill={C.curve} />
              <Tag plot={plot} x={0} y={shiftN} text="n = 2" color={C.curve} side={1} dy={-10} />
            </>
          )}
          {beat >= 2 && (
            <>
              <Line plot={plot} through={[0, -2]} slope={-0.75} color={C.tangent} />
              <circle cx={plot.x(0)} cy={plot.y(-2)} r={5.5} fill={C.tangent} />
              <Tag plot={plot} x={0} y={-2} text="n = −2" color={C.tangent} side={-1} dy={16} />
            </>
          )}
        </g>
      )}
    </CartesianPlane>
  );
}

export default function T42FuncionMxN() {
  const [state, setState] = useNotebookState("n3e-42", INITIAL, validate);
  const result = state.checked ? checkFuncionMxN3Eso(state.yN, state.yP) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Pendiente y ordenada en el origen",
      beats: 3,
      tutor: {
        say: ["En y = mx + n, n es el valor inicial (en x = 0) y m es lo que varía y por cada unidad de x."],
        doubts: [
          {
            id: "origen",
            label: "¿Qué diferencia hay con y = mx?",
            message: "Si n ≠ 0 la recta no pasa por (0, 0), sino por (0, n). Si n = 0 recuperamos y = mx.",
          },
        ],
      },
    },
    {
      title: "Representar y = mx + n",
      beats: 3,
      tutor: {
        say: ["Empieza en (0, n) y usa la pendiente m (o un segundo punto cómodo) para trazar la recta."],
        doubts: [
          {
            id: "ordenada",
            label: "¿Cómo leo m y n en y = 7 − 4x?",
            message: "Ordénala como y = −4x + 7: el coeficiente de x es m = −4 y el término independiente es n = 7.",
          },
        ],
      },
    },
    {
      title: "Rectas paralelas",
      beats: 3,
      tutor: {
        say: ["Si cambias n sin cambiar m, la recta sube o baja conservando exactamente la misma inclinación."],
        doubts: [
          {
            id: "paralelas",
            label: "¿Por qué no se cortan?",
            message: "Porque ambas tienen la misma pendiente m = −3/4 y mantienen siempre la misma distancia vertical.",
          },
        ],
      },
    },
    {
      title: "Reto: representa y = −2x + 5",
      done: solved,
      tutor: {
        say: ["Sitúa primero N(0, 5) en el eje Y y después coloca P en x = 3 con y = −2 · 3 + 5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para x = 0 es y = 5 → N(0, 5). Para x = 3 es y = −6 + 5 = −1 → P(3, −1).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-42"
      title="La función lineal: y = mx + n"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · término independiente y pendiente">Pendiente y ordenada en el origen</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La ecuación <strong>y = mx + n</strong> se representa por una recta de <strong>pendiente m</strong>{" "}
                    que corta al eje Y en <strong>(0, n)</strong>. El valor <strong>n</strong> es la{" "}
                    <strong>ordenada en el origen</strong>.
                  </p>
                  <Formula tex="y = mx + n" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Pista de patinaje: <strong>3 €</strong> de entrada más <strong>0,50 €</strong> por hora →{" "}
                      <strong>y = 0,5x + 3</strong> (m = 0,5 y n = 3).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Si <strong>n = 0</strong>, queda <strong>y = 0,5x</strong>: es una función de proporcionalidad y
                      pasa por (0, 0).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación entre y = 0,5x + 3 e y = 0,5x" xMin={0} xMax={6} yMin={0} yMax={7} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(0)} cy={plot.y(3)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={3} text="n = 3 → (0, 3)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={0.5} color={C.curve} />
                            <Tag plot={plot} x={4} y={5} text="y = 0,5x + 3" color={C.curve} side={-1} dy={-12} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={0.5} color={C.tangent} dashed />
                            <Tag plot={plot} x={4} y={2} text="y = 0,5x (n = 0)" color={C.tangent} side={-1} dy={16} />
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
              <PageHeading eyebrow="Explicar · de la fórmula al plano">Representar y = mx + n</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para representar <strong>y = 2x − 3</strong>:
                  </p>
                  <p>1. Empieza en la ordenada en el origen: (0, −3).</p>
                  <Reveal at={1} beat={beat}>
                    <p>2. Calcula otro punto (x = 2 → y = 1) o avanza 1 y sube m = 2.</p>
                    <Formula tex="x = 0 \to -3 \quad|\quad x = 2 \to 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      En <strong>y = 7 − 4x</strong> (= −4x + 7), la pendiente es <strong>m = −4</strong> y{" "}
                      <strong>n = 7</strong>: baja 4 unidades por cada unidad que avanza.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Representación de y = 2x − 3 e y = 7 − 4x" xMin={-1} xMax={4} yMin={-4} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(0)} cy={plot.y(-3)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={-3} text="(0, −3)" color={C.point} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, -3]} slope={2} color={C.curve} />
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={5.5} fill={C.curve} />
                            <Tag plot={plot} x={2} y={1} text="(2, 1)" color={C.curve} side={1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 7]} slope={-4} color={INK.red} />
                            <circle cx={plot.x(0)} cy={plot.y(7)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={0} y={7} text="(0, 7)" color={INK.red} side={1} dy={14} />
                            <Tag plot={plot} x={2} y={-1} text="y = 7 − 4x" color={INK.red} side={1} dy={-8} />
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
              <PageHeading eyebrow="Explicar · misma inclinación">Rectas paralelas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos rectas con la <strong>misma pendiente</strong> tienen la misma inclinación: son{" "}
                    <strong>paralelas</strong>.
                  </p>
                  <Formula tex="y = -\dfrac{3}{4}x" />
                  <Reveal at={1} beat={beat}>
                    <p>Al sumar n = 2, toda la recta sube 2 unidades sin girar:</p>
                    <Formula tex="y = -\dfrac{3}{4}x + 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Todas las rectas <strong>y = −(3/4)x + n</strong> son paralelas entre sí porque comparten{" "}
                      <strong>m = −3/4</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <ParallelGraphPage2 beat={beat} />
                </div>
              </div>
            </>
          );
        }

        const slope = (state.yP - state.yN) / 3;
        const lineCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Representa y = −2x + 5</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la gráfica de la función lineal <strong>y = −2x + 5</strong>:
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>N</strong> sobre el eje <strong>Y</strong> hasta la ordenada en el origen.
                  <br />
                  2. Arrastra <strong>P</strong> (en <strong>x = 3</strong>) hasta el punto de la recta.
                </Note>
                <Formula tex={texLineFrac(slope, state.yN)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: representa y = −2x + 5" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        <Line plot={plot} through={[0, state.yN]} slope={slope} color={lineCol} dashed={!solved} />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.yN}
                          text={`N(0, ${es(state.yN)})`}
                          color={solved ? C.tangent : C.curve}
                          side={1}
                          dy={state.yN >= 6 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.yP}
                          text={`P(3, ${es(state.yP)})`}
                          color={lineCol}
                          side={1}
                          dy={state.yP >= 6 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.yN)}
                        label="Ordenada en el origen N"
                        color={solved ? C.tangent : C.curve}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yN: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.yP)}
                        label="Punto P en x = 3"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yP: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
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
