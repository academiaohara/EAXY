"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const X_MIN = -4;
const X_MAX = 4;
const Y_MIN = -4;
const Y_MAX = 4;

type State = { ax: number; ay: number; bx: number; by: number; checked: boolean };
const INITIAL: State = { ax: -2, ay: 1, bx: -2, by: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    ax: Math.round(num(s.ax, INITIAL.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL.by, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de función constante y = −2. */
export function checkFuncionConstante3Eso(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) {
    return {
      ok: false,
      message: `Has colocado A y B en el mismo punto (${es(ax)}, ${es(ay)}). Sepáralos para definir la recta.`,
    };
  }
  if (ax === bx) {
    return {
      ok: false,
      message: `A y B están en la misma vertical x = ${es(ax)}: una recta vertical no es función.`,
    };
  }
  if (ay !== by) {
    return {
      ok: false,
      message: `A está a altura ${es(ay)} y B a altura ${es(by)}: la recta tiene pendiente distinta de 0 y no es constante.`,
    };
  }
  if (ay !== -2) {
    return {
      ok: false,
      message: `Tu recta ya es constante (y = ${es(ay)}), pero debe pasar por altura −2 (y = −2).`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: A(${es(ax)}, −2) y B(${es(bx)}, −2) forman la función constante y = −2, paralela al eje X.`,
  };
}

function texCurrentEq(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) return String.raw`\text{Separa A y B}`;
  if (ax === bx) return `x = ${es(ax)} \\; (\\text{no es funci\\'{o}n})`;
  const m = (by - ay) / (bx - ax);
  const n = ay - m * ax;
  if (m === 0) return `y = ${notebookNumber(n, 2).tex}`;
  const mm = notebookNumber(m, 2);
  const nn = notebookNumber(Math.abs(n), 2);
  const slope = m === 1 ? "x" : m === -1 ? "-x" : `${mm.tex}x`;
  if (n === 0) return `y = ${slope}`;
  return `y = ${slope} ${n > 0 ? "+" : "-"} ${nn.tex}`;
}

export default function T43FuncionConstante() {
  const [state, setState] = useNotebookState("n3e-43", INITIAL, validate);
  const result = state.checked ? checkFuncionConstante3Eso(state.ax, state.ay, state.bx, state.by) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuando y no depende de x",
      beats: 3,
      tutor: {
        say: ["La función constante y = k asigna el mismo valor k a cualquier x: su pendiente es m = 0."],
        doubts: [
          {
            id: "pendiente",
            label: "¿Por qué su pendiente es 0?",
            message: "Es el caso m = 0 de y = mx + n: al avanzar en x, la altura y no sube ni baja.",
          },
        ],
      },
    },
    {
      title: "Altura positiva, cero o negativa",
      beats: 3,
      tutor: {
        say: ["Según el signo de k, la recta horizontal queda encima del eje X, sobre él (y = 0) o por debajo."],
        doubts: [
          {
            id: "ejex",
            label: "¿Cuál es la ecuación del eje X?",
            message: "Todos los puntos del eje X tienen altura y = 0, así que su ecuación es la función constante y = 0.",
          },
        ],
      },
    },
    {
      title: "No confundir y = k con x = k",
      beats: 3,
      tutor: {
        say: ["y = k es horizontal y sí es función; x = k es vertical y no es función."],
        doubts: [
          {
            id: "vertical",
            label: "¿Por qué x = 5 no es función?",
            message: "Porque para un único valor x = 5 hay infinitos valores de y: (5, 0), (5, 2), (5, 4)…",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = −2",
      done: solved,
      tutor: {
        say: ["Arrastra A y B hasta dos puntos distintos con la misma altura y = −2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pon A y B a la altura y = −2, pero en valores distintos de x, por ejemplo (−2, −2) y (2, −2).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-43"
      title="La función constante: y = k"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · y = k">Cuando y no depende de x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La función <strong>y = k</strong> se llama <strong>función constante</strong>: el valor de{" "}
                    <strong>y</strong> no depende de <strong>x</strong>. Su gráfica es una{" "}
                    <strong>recta paralela al eje X</strong> a distancia |k| de él.
                  </p>
                  <Formula tex="y = k \qquad (m = 0)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Tarifa plana sin límite de horas en una pista de patinaje: niños <strong>y = 3 €</strong>, jóvenes{" "}
                      <strong>y = 5 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Adultos <strong>y = 10 €</strong>: pase el tiempo que pase, el coste se mantiene plano.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Funciones constantes y = 3, y = 5 e y = 10" xMin={0} xMax={5} yMin={0} yMax={11} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 3]} slope={0} color={C.tangent} />
                        <Tag plot={plot} x={4} y={3} text="y = 3 (niños)" color={C.tangent} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 5]} slope={0} color={C.curve} />
                            <Tag plot={plot} x={4} y={5} text="y = 5 (jóvenes)" color={C.curve} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 10]} slope={0} color={C.point} />
                            <Tag plot={plot} x={4} y={10} text="y = 10 (adultos)" color={C.point} side={-1} dy={18} />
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
              <PageHeading eyebrow="Explicar · signo de k">Altura positiva, cero o negativa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si <strong>k &gt; 0</strong>, la recta está por encima del eje X (por ejemplo, <strong>y = 2</strong>
                    ).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si <strong>k = 0</strong>, la función <strong>y = 0</strong> coincide con el propio eje X.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Si <strong>k &lt; 0</strong>, queda por debajo del eje X: <strong>y = −2</strong> es horizontal a
                      2 unidades por debajo del eje X.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Funciones constantes y = 2, y = 0 e y = −2" xMin={-4} xMax={4} yMin={-4} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 2]} slope={0} color={C.curve} />
                        <Tag plot={plot} x={2.5} y={2} text="y = 2 (k > 0)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={0} color={C.tangent} width={3} />
                            <Tag plot={plot} x={2.5} y={0} text="y = 0 (eje X)" color={C.tangent} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, -2]} slope={0} color={C.point} />
                            <circle cx={plot.x(0)} cy={plot.y(-2)} r={5} fill={C.point} />
                            <Tag plot={plot} x={2.5} y={-2} text="y = −2 (k < 0)" color={C.point} side={-1} dy={16} />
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
              <PageHeading eyebrow="Comparar · horizontal frente a vertical">No confundir y = k con x = k</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>función</strong> asocia a cada valor de <strong>x</strong> un <strong>único</strong>{" "}
                    valor de <strong>y</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>y = 3</strong> (horizontal): a cada x le corresponde solo y = 3 →{" "}
                      <strong>sí es función</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>x = 5</strong> (vertical): al único valor x = 5 le corresponden infinitos y →{" "}
                      <strong>no es función</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación entre la función y = 3 y la recta vertical x = 5" xMin={-1} xMax={7} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 3]} slope={0} color={C.tangent} />
                        <Tag plot={plot} x={2} y={3} text="y = 3 (sí es función)" color={C.tangent} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(1)} cy={plot.y(3)} r={4.5} fill={C.tangent} />
                            <circle cx={plot.x(3)} cy={plot.y(3)} r={4.5} fill={C.tangent} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(5)}
                              y1={plot.top}
                              x2={plot.x(5)}
                              y2={plot.bottom}
                              stroke={INK.red}
                              strokeWidth={2.8}
                            />
                            <circle cx={plot.x(5)} cy={plot.y(1)} r={4.5} fill={INK.red} />
                            <circle cx={plot.x(5)} cy={plot.y(3)} r={4.5} fill={INK.red} />
                            <circle cx={plot.x(5)} cy={plot.y(5)} r={4.5} fill={INK.red} />
                            <Tag plot={plot} x={5} y={4.5} text="x = 5 (no)" color={INK.red} side={1} dy={-8} />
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

        const same = state.ax === state.bx && state.ay === state.by;
        const vertical = !same && state.ax === state.bx;
        const slope = state.ax === state.bx ? null : (state.by - state.ay) / (state.bx - state.ax);
        const lineCol = solved ? C.tangent : vertical ? INK.red : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye y = −2</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Dibuja la gráfica de la función constante <strong>y = −2</strong>.
                </p>
                <Note tone="blue">
                  Arrastra <strong>A</strong> y <strong>B</strong> hasta dos puntos distintos cuya recta sea{" "}
                  <strong>horizontal</strong> (sí es función) a altura <strong>−2</strong>.
                </Note>
                <Formula tex={texCurrentEq(state.ax, state.ay, state.bx, state.by)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa A y B para representar y = −2" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {!same && slope !== null && (
                          <Line plot={plot} through={[state.ax, state.ay]} slope={slope} color={lineCol} dashed={!solved} />
                        )}
                        {vertical && (
                          <line
                            x1={plot.x(state.ax)}
                            y1={plot.top}
                            x2={plot.x(state.ax)}
                            y2={plot.bottom}
                            stroke={INK.red}
                            strokeWidth={2.5}
                            strokeDasharray="7 5"
                          />
                        )}
                        <Tag
                          plot={plot}
                          x={state.ax}
                          y={state.ay}
                          text={`A(${es(state.ax)}, ${es(state.ay)})`}
                          color={lineCol}
                          side={state.ax >= 3 ? -1 : 1}
                          dy={state.ay >= 3 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={lineCol}
                          side={state.bx >= 3 ? -1 : 1}
                          dy={same ? 18 : state.by >= 3 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={lineCol}
                        step={36}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            ax: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            ay: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Punto B"
                        color={lineCol}
                        step={36}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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
