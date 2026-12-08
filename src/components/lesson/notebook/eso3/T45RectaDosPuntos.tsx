"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const X_MIN = -4;
const X_MAX = 6;
const Y_MIN = -1;
const Y_MAX = 7;

type State = { ax: number; ay: number; bx: number; by: number; ny: number; checked: boolean };
const INITIAL: State = { ax: -3, ay: 2, bx: 3, by: 5, ny: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    ax: Math.round(num(s.ax, INITIAL.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL.by, Y_MIN, Y_MAX)),
    ny: Math.round(num(s.ny, INITIAL.ny, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de recta por dos puntos A(−2, 5) y B(4, 2) y su corte N(0, 4). */
export function checkRectaDosPuntos3Eso(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  ny: number,
) {
  if (ax !== -2 || ay !== 5) {
    return {
      ok: false,
      message: `Has colocado A en (${es(ax)}, ${es(ay)}). Sitúa A exactamente en (−2, 5).`,
    };
  }
  if (bx !== 4 || by !== 2) {
    return {
      ok: false,
      message: `Has colocado B en (${es(bx)}, ${es(by)}). Sitúa B exactamente en (4, 2).`,
    };
  }
  if (ny !== 4) {
    return {
      ok: false,
      message: `La pendiente entre (−2, 5) y (4, 2) es −1/2, por lo que la recta corta al eje Y en (0, 4), no en (0, ${es(ny)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: A(−2, 5) y B(4, 2) fijan la recta y = −(1/2)x + 4, que corta al eje Y en N(0, 4).",
  };
}

function texTwoPointLine(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) return String.raw`\text{Separa A y B}`;
  if (ax === bx) return `x = ${es(ax)}`;
  const m = (by - ay) / (bx - ax);
  const n = ay - m * ax;
  const mm = notebookNumber(m, 2);
  const nn = notebookNumber(Math.abs(n), 2);
  if (m === 0) return `y = ${notebookNumber(n, 2).tex}`;
  const slope = m === 1 ? "x" : m === -1 ? "-x" : `${mm.tex}x`;
  if (n === 0) return `y = ${slope}`;
  return `y = ${slope} ${n > 0 ? "+" : "-"} ${nn.tex}`;
}

export default function T45RectaDosPuntos() {
  const [state, setState] = useNotebookState("n3e-45", INITIAL, validate);
  const result = state.checked
    ? checkRectaDosPuntos3Eso(state.ax, state.ay, state.bx, state.by, state.ny)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Pendiente conociendo dos puntos",
      beats: 3,
      tutor: {
        say: ["Calcula la pendiente dividiendo la diferencia de ordenadas entre la diferencia de abscisas en el mismo orden."],
        doubts: [
          {
            id: "orden",
            label: "¿Importa qué punto pongo primero?",
            message: "Puedes elegir cualquiera como P₁, pero debes restar en el mismo orden arriba y abajo.",
          },
        ],
      },
    },
    {
      title: "Ecuación de la recta por dos puntos",
      beats: 3,
      tutor: {
        say: ["Halla primero la pendiente m, aplica después la punto-pendiente con cualquiera de los dos puntos y simplifica."],
        doubts: [
          {
            id: "cualquier-punto",
            label: "¿Da igual usar P o Q en la punto-pendiente?",
            message: "Sí: ambos puntos están sobre la misma recta y conducen a la misma ecuación y = mx + n.",
          },
        ],
      },
    },
    {
      title: "Comprobar y leer el signo",
      beats: 3,
      tutor: {
        say: ["Sustituye el segundo punto en la ecuación final para comprobar que no hay errores de cálculo."],
        doubts: [
          {
            id: "signo",
            label: "¿Cómo sé a simple vista si m es negativa?",
            message: "Si al crecer x la coordenada y disminuye, la recta desciende y la pendiente m es negativa.",
          },
        ],
      },
    },
    {
      title: "Reto: recta por (−2, 5) y (4, 2)",
      done: solved,
      tutor: {
        say: ["Sitúa A(−2, 5) y B(4, 2) y lleva N(0, y) hasta el punto en que la recta corta al eje Y."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "De (−2, 5) a (4, 2) avanza 6 y baja 3: m = −3/6 = −1/2. En x = 0 baja 1 respecto a (−2, 5): N = (0, 4).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-45"
      title="Recta que pasa por dos puntos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · variación entre dos puntos">Pendiente conociendo dos puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La pendiente de la recta que pasa por <strong>P₁(x₁, y₁)</strong> y <strong>P₂(x₂, y₂)</strong> es:
                  </p>
                  <Formula tex="m = \dfrac{y_2 - y_1}{x_2 - x_1}" />
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplo con P(2, −5) y Q(6, 1):</p>
                    <Formula tex="m = \dfrac{1 - (-5)}{6 - 2} = \dfrac{6}{4} = \dfrac{3}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Resta siempre en el mismo sentido: de P hacia Q avanzas 4 en x y subes 6 en y.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Pendiente entre P(2, −5) y Q(6, 1)" xMin={-1} xMax={7} yMin={-6} yMax={3}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(2)} cy={plot.y(-5)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={2} y={-5} text="P(2, −5)" color={C.curve} side={-1} dy={-8} />
                        <circle cx={plot.x(6)} cy={plot.y(1)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={6} y={1} text="Q(6, 1)" color={C.point} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(2)} ${plot.y(-5)} H ${plot.x(6)} V ${plot.y(1)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={4} y={-5} text="Δx = 4" color={C.secant} side={1} dy={18} />
                            <Tag plot={plot} x={6} y={-2} text="Δy = 6" color={C.secant} side={-1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && <Line plot={plot} through={[2, -5]} slope={1.5} color={C.tangent} />}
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
              <PageHeading eyebrow="Explicar · tres pasos">Ecuación de la recta por dos puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Halla la recta por <strong>P(5, 3)</strong> y <strong>Q(−3, 4)</strong>:
                  </p>
                  <Formula tex="m = \dfrac{4 - 3}{-3 - 5} = -\dfrac{1}{8}" />
                  <Reveal at={1} beat={beat}>
                    <p>2. Escribe la ecuación punto-pendiente usando P(5, 3):</p>
                    <Formula tex="y = 3 - \dfrac{1}{8}(x - 5)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Simplifica hasta la forma explícita:</p>
                    <Formula tex="y = -\dfrac{1}{8}x + \dfrac{29}{8}" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta por P(5, 3) y Q(−3, 4)" xMin={-4} xMax={6} yMin={0} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(-3)} cy={plot.y(4)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={-3} y={4} text="Q(−3, 4)" color={C.point} side={1} dy={-10} />
                        <circle cx={plot.x(5)} cy={plot.y(3)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={5} y={3} text="P(5, 3)" color={C.curve} side={-1} dy={16} />
                        {beat >= 1 && (
                          <path
                            d={`M ${plot.x(-3)} ${plot.y(4)} H ${plot.x(5)} V ${plot.y(3)}`}
                            fill="none"
                            stroke={C.secant}
                            strokeDasharray="4 4"
                            strokeWidth={2}
                          />
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[5, 3]} slope={-1 / 8} color={C.tangent} />
                            <circle cx={plot.x(0)} cy={plot.y(29 / 8)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={29 / 8} text="(0; 29/8)" color={C.tangent} side={1} dy={-12} />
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
              <PageHeading eyebrow="Explicar · verificar el resultado">Comprobar y leer el signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para <strong>(1, 3)</strong> y <strong>(3, 7)</strong>, m = 2 y la ecuación es{" "}
                    <strong>y = 2x + 1</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      Comprobación con (3, 7): 2 · 3 + 1 = 7. Como cumple la ecuación, el resultado es correcto.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si pasa por <strong>(0, 4)</strong> y <strong>(2, 0)</strong>, y baja de 4 a 0 →{" "}
                      <strong>m = (0 − 4)/(2 − 0) = −2 &lt; 0</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación de pendiente positiva y negativa" xMin={-1} xMax={5} yMin={-2} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[1, 3]} slope={2} color={C.tangent} />
                        <circle cx={plot.x(1)} cy={plot.y(3)} r={5} fill={C.tangent} />
                        <circle cx={plot.x(3)} cy={plot.y(7)} r={5} fill={C.tangent} />
                        <Tag plot={plot} x={3} y={7} text="y = 2x + 1 (m = 2)" color={C.tangent} side={-1} dy={12} />
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 4]} slope={-2} color={INK.red} />
                            <circle cx={plot.x(0)} cy={plot.y(4)} r={5} fill={INK.red} />
                            <circle cx={plot.x(2)} cy={plot.y(0)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={2} y={0} text="y = −2x + 4 (m = −2)" color={INK.red} side={1} dy={-10} />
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
        const slope = state.ax === state.bx ? null : (state.by - state.ay) / (state.bx - state.ax);
        const lineCol = solved ? C.tangent : C.curve;
        const nCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Recta por (−2, 5) y (4, 2)
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Traza la recta que pasa por <strong>A(−2, 5)</strong> y <strong>B(4, 2)</strong> y marca su corte con
                  el eje <strong>Y</strong>:
                </p>
                <Note tone="blue">
                  1. Coloca <strong>A</strong> en <strong>(−2, 5)</strong> y <strong>B</strong> en{" "}
                  <strong>(4, 2)</strong>.
                  <br />
                  2. Desliza <strong>N</strong> sobre el eje Y hasta el corte de la recta.
                </Note>
                <Formula tex={texTwoPointLine(state.ax, state.ay, state.bx, state.by)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: recta por (−2, 5) y (4, 2) y corte N" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {!same && slope !== null && (
                          <Line plot={plot} through={[state.ax, state.ay]} slope={slope} color={lineCol} dashed={!solved} />
                        )}
                        {!same && slope === null && (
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
                          side={state.ax >= 4 ? -1 : 1}
                          dy={state.ay >= 6 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={lineCol}
                          side={state.bx >= 4 ? -1 : 1}
                          dy={same ? 18 : state.by >= 6 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.ny}
                          text={`N(0, ${es(state.ny)})`}
                          color={nCol}
                          side={-1}
                          dy={state.ny >= 6 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={lineCol}
                        step={32}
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
                        step={32}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.ny)}
                        label="Corte con el eje Y, N"
                        color={nCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ny: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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
