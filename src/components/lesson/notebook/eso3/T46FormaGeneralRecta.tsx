"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const X_MIN = -1;
const X_MAX = 8;
const Y_MIN = -1;
const Y_MAX = 6;

type State = { px: number; qy: number; checked: boolean };
const INITIAL: State = { px: 3, qy: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    px: Math.round(num(s.px, INITIAL.px, 1, X_MAX)),
    qy: Math.round(num(s.qy, INITIAL.qy, 1, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de forma general 2x + 3y − 12 = 0 (cortes (6, 0) y (0, 4)). */
export function checkFormaGeneral3Eso(px: number, qy: number) {
  if (px !== 6) {
    return {
      ok: false,
      message: `En el eje X (y = 0), 2x − 12 = 0 da x = 6, pero has situado P en (${es(px)}, 0).`,
    };
  }
  if (qy !== 4) {
    return {
      ok: false,
      message: `En el eje Y (x = 0), 3y − 12 = 0 da y = 4, pero has situado Q en (0, ${es(qy)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 2x + 3y − 12 = 0 corta a los ejes en P(6, 0) y Q(0, 4), con pendiente m = −2/3.",
  };
}

function texInterceptGeneral(px: number, qy: number) {
  const m = -qy / px;
  const mm = notebookNumber(m, 2);
  return `${qy}x + ${px}y - ${px * qy} = 0 \\;\\Rightarrow\\; m = ${mm.tex}`;
}

export default function T46FormaGeneralRecta() {
  const [state, setState] = useNotebookState("n3e-46", INITIAL, validate);
  const result = state.checked ? checkFormaGeneral3Eso(state.px, state.qy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "ax + by + c = 0 y ax + by = c",
      beats: 3,
      tutor: {
        say: ["Cualquier recta —incluida una vertical— se escribe en forma general reuniendo x, y y el término independiente."],
        doubts: [
          {
            id: "vertical-b0",
            label: "¿Qué pasa si b = 0?",
            message: "Desaparece la y: queda ax + c = 0, es decir, x = −c/a, que es una recta vertical y no es función.",
          },
        ],
      },
    },
    {
      title: "Representar con los cortes con los ejes",
      beats: 3,
      tutor: {
        say: ["Haz x = 0 para hallar el corte con el eje Y, y haz y = 0 para hallar el corte con el eje X."],
        doubts: [
          {
            id: "cortes",
            label: "¿Por qué son tan cómodos x = 0 e y = 0?",
            message: "Porque anulan todo un término y dejan una ecuación de un solo paso para calcular la otra coordenada.",
          },
        ],
      },
    },
    {
      title: "Despejar y y hallar la pendiente",
      beats: 3,
      tutor: {
        say: ["Si b ≠ 0, despeja y para pasar de la forma general a y = mx + n: la pendiente es m = −a/b."],
        doubts: [
          {
            id: "pendiente-general",
            label: "¿Cómo paso 3x + 4y − 12 = 0 a explícita?",
            message: "Pasa 3x y −12 al otro lado: 4y = −3x + 12, y divide entre 4: y = −(3/4)x + 3.",
          },
        ],
      },
    },
    {
      title: "Reto: cortes de 2x + 3y − 12 = 0",
      done: solved,
      tutor: {
        say: ["Calcula el corte con el eje X poniendo y = 0 y el corte con el eje Y poniendo x = 0."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si y = 0 → 2x = 12 → P(6, 0). Si x = 0 → 3y = 12 → Q(0, 4).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-46"
      title="Forma general de la ecuación de una recta"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · un único molde">ax + by + c = 0 y ax + by = c</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Pasando todos los términos a un lado, toda recta se escribe en <strong>forma general</strong>:
                  </p>
                  <Formula tex="ax + by + c = 0 \quad \Longleftrightarrow \quad ax + by = -c" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      • y = 2x − 3 → <strong>2x − y − 3 = 0</strong> (o 2x − y = 3).
                      <br />• y = 3 → <strong>0x + y − 3 = 0</strong> (horizontal).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si <strong>b = 0</strong> (por ejemplo <strong>x − 3 = 0</strong>), la recta es{" "}
                      <strong>vertical</strong> y <strong>no</strong> es la gráfica de una función.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas en forma general: oblicua, horizontal y vertical" xMin={-2} xMax={5} yMin={-4} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, -3]} slope={2} color={C.curve} />
                        <Tag plot={plot} x={2} y={1} text="2x − y − 3 = 0" color={C.curve} side={1} dy={14} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={0} color={C.tangent} />
                            <Tag plot={plot} x={-1} y={3} text="y − 3 = 0" color={C.tangent} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(3)}
                              y1={plot.top}
                              x2={plot.x(3)}
                              y2={plot.bottom}
                              stroke={INK.red}
                              strokeWidth={2.8}
                            />
                            <Tag plot={plot} x={3} y={-2} text="x − 3 = 0 (b = 0)" color={INK.red} side={1} dy={14} />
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
              <PageHeading eyebrow="Explicar · método rápido de dibujo">Representar con los cortes con los ejes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para dibujar <strong>3x + 4y − 12 = 0</strong> (es decir, <strong>3x + 4y = 12</strong>):
                  </p>
                  <p>1. Haz x = 0 → 4y = 12 → y = 3 → corte con Y en (0, 3).</p>
                  <Reveal at={1} beat={beat}>
                    <p>2. Haz y = 0 → 3x = 12 → x = 4 → corte con X en (4, 0).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Traza la recta que une (0, 3) y (4, 0).</p>
                    <Formula tex="3x + 4y - 12 = 0" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Cortes con los ejes de 3x + 4y − 12 = 0" xMin={-1} xMax={6} yMin={-1} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(0)} cy={plot.y(3)} r={6} fill={C.point} />
                        <Tag plot={plot} x={0} y={3} text="(0, 3)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(4)} cy={plot.y(0)} r={6} fill={C.secant} />
                            <Tag plot={plot} x={4} y={0} text="(4, 0)" color={C.secant} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={-0.75} color={C.curve} />
                            <Tag plot={plot} x={2} y={1.5} text="3x + 4y − 12 = 0" color={C.curve} side={1} dy={-10} />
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
              <PageHeading eyebrow="Explicar · pasar a explícita">Despejar y y hallar la pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cuando <strong>b ≠ 0</strong>, despejar <strong>y</strong> descubre la pendiente y la ordenada en el
                    origen:
                  </p>
                  <Formula tex="2x + 5y - 10 = 0 \;\Rightarrow\; 5y = -2x + 10" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = -\dfrac{2}{5}x + 2 \;\Rightarrow\; m = -\dfrac{2}{5},\; n = 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      En general, si ax + by + c = 0 con b ≠ 0, la pendiente es siempre <strong>m = −a/b</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Pendiente de 2x + 5y − 10 = 0" xMin={-1} xMax={6} yMin={-1} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 2]} slope={-0.4} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(2)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={2} text="(0, 2)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(0)} ${plot.y(2)} H ${plot.x(5)} V ${plot.y(0)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={2.5} y={2} text="+5" color={C.secant} side={1} dy={-8} />
                            <Tag plot={plot} x={5} y={1} text="−2" color={C.secant} side={1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(5)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={5} y={0} text="(5, 0) · m = −2/5" color={C.tangent} side={-1} dy={-12} />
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

        const slope = -state.qy / state.px;
        const lineCol = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Cortes de 2x + 3y − 12 = 0
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Representa la recta dada en forma general <strong>2x + 3y − 12 = 0</strong> situando sus dos cortes
                  con los ejes:
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>P</strong> sobre el eje <strong>X</strong> (y = 0).
                  <br />
                  2. Arrastra <strong>Q</strong> sobre el eje <strong>Y</strong> (x = 0).
                </Note>
                <Formula tex={texInterceptGeneral(state.px, state.qy)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: cortes con los ejes de 2x + 3y − 12 = 0" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, state.qy]} slope={slope} color={lineCol} dashed={!solved} />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={0}
                          text={`P(${es(state.px)}, 0)`}
                          color={solved ? C.tangent : C.secant}
                          side={state.px >= 6 ? -1 : 1}
                          dy={-12}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.qy}
                          text={`Q(0, ${es(state.qy)})`}
                          color={solved ? C.tangent : C.point}
                          side={1}
                          dy={state.qy >= 5 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(0)}
                        label="Corte P con el eje X"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(1, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.qy)}
                        label="Corte Q con el eje Y"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            qy: Math.max(1, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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
