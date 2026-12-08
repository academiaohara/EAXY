"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -1;
const X_MAX = 4;
const Y_MIN = -2;
const Y_MAX = 10;

type State = { m: number; qy: number; checked: boolean };
const INITIAL: State = { m: 1, qy: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    m: Math.round(num(s.m, INITIAL.m, -2, 6)),
    qy: Math.round(num(s.qy, INITIAL.qy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

export function checkProporcionalidadMx(m: number, qy: number) {
  if (m !== 3) {
    return {
      ok: false,
      message: `Tu recta tiene pendiente m = ${es(m)}: en x = 2 pasa por y = ${es(m)} · 2 = ${es(2 * m)}, no por P(2, 6). Mueve H hasta que la recta pase por P.`,
    };
  }
  if (qy !== 9) {
    return {
      ok: false,
      message: `La recta y = 3x ya pasa por P, pero Q(3, ${es(qy)}) no está en ella: en x = 3 la recta vale 3 · 3 = 9.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: m = 6 : 2 = 3, y la recta y = 3x pasa por O(0, 0), H(1, 3), P(2, 6) y Q(3, 9).",
  };
}

export default function E62ProporcionalidadMx() {
  const [state, setState] = useNotebookState("n2e-62", INITIAL, validate);
  const result = state.checked ? checkProporcionalidadMx(state.m, state.qy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una función de proporcionalidad",
      beats: 3,
      tutor: {
        say: ["El cociente y/x es constante: esa constante m da la ecuación y = mx."],
        doubts: [
          {
            id: "origen",
            label: "¿Por qué pasa por (0, 0)?",
            message: "Porque si x = 0 horas, el coste es y = m · 0 = 0 €.",
          },
        ],
      },
    },
    {
      title: "Patines, monopatines y bicicletas",
      beats: 3,
      tutor: {
        say: ["Cuanto mayor es la pendiente m, más inclinada sube la recta desde el origen."],
        doubts: [
          {
            id: "pendiente",
            label: "¿Qué mide m?",
            message: "Mide cuánto sube y por cada unidad que avanza x hacia la derecha.",
          },
        ],
      },
    },
    {
      title: "El signo de la pendiente",
      beats: 3,
      tutor: {
        say: ["Con m > 0 la recta es creciente; con m < 0, decreciente."],
        doubts: [
          {
            id: "negativa",
            label: "¿Cómo se lee una pendiente negativa?",
            message: "Por ejemplo, en y = −2x, al avanzar 1 en x la altura y baja 2 unidades.",
          },
        ],
      },
    },
    {
      title: "Traza la función y = mx",
      done: solved,
      tutor: {
        say: ["En y = mx, m es lo que sube la recta por cada unidad de x. Halla m con P y después sitúa Q en x = 3."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si P(2, 6) está en la recta, y : x = 6 : 2 = 3, así que la recta sube 3 por cada unidad de x.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-62"
      title="Funciones de proporcionalidad: y = mx"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const hours = [1, 2, 3, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · y = mx">Una función de proporcionalidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Alquilar patines cuesta <strong>0,50 €</strong> la hora. El coste <strong>y</strong> es
                    proporcional al tiempo <strong>x</strong>:
                  </p>
                  <Formula tex={String.raw`\begin{array}{c|cccc} x\ (\text{horas}) & 1 & 2 & 3 & 4 \\ \hline y\ (\text{euros}) & 0{,}5 & 1 & 1{,}5 & 2 \end{array}`} />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Cada hora más suma 0,5 €: el cociente <strong>y / x</strong> vale siempre <strong>0,5</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con 0 h se paga 0 €: los puntos están en una recta que sale de <strong>(0, 0)</strong>.
                    </p>
                    <Formula tex="y = m x \qquad \Rightarrow \qquad y = 0{,}5 x" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Coste del alquiler de patines: y = 0,5x" xMin={0} xMax={5} yMin={0} yMax={3} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && <Line plot={plot} through={[0, 0]} slope={0.5} color={C.curve} />}
                        {beat >= 1 &&
                          [0, 1, 2, 3].map((h) => (
                            <path
                              key={h}
                              d={`M ${plot.x(h)} ${plot.y(h * 0.5)} H ${plot.x(h + 1)} V ${plot.y((h + 1) * 0.5)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                          ))}
                        {beat >= 1 && (
                          <text x={plot.x(4) + 10} y={plot.y(1.75) + 5} fontSize={14} fill={C.tangent}>
                            +0,5
                          </text>
                        )}
                        {hours.map((h) => (
                          <circle key={h} cx={plot.x(h)} cy={plot.y(h * 0.5)} r={5.5} fill={C.point} />
                        ))}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.ink} />
                            <Tag plot={plot} x={4} y={2} text="y = 0,5x" color={C.curve} side={-1} dy={-12} />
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
              <PageHeading eyebrow="Explicar · pendiente e inclinación">Patines, monopatines y bicicletas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Toda función <strong>y = mx</strong> se representa con una <strong>recta que pasa por (0, 0)</strong>.
                  </p>
                  <p>Patines: y = 0,5x (0,50 €/h).</p>
                  <Reveal at={1} beat={beat}>
                    <p>Monopatines: y = x (1 €/h).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Bicicletas: y = 2x (2 €/h).</p>
                    <Note tone="purple">
                      La constante <strong>m</strong> es la <strong>pendiente</strong>: cuanto mayor es, más sube.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación de pendientes por el origen" xMin={0} xMax={5} yMin={0} yMax={8} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 0]} slope={0.5} color={C.curve} />
                        <Tag plot={plot} x={4} y={2} text="y = 0,5x" color={C.curve} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={1} color={C.point} />
                            <Tag plot={plot} x={4} y={4} text="y = x" color={C.point} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={2} color={C.tangent} />
                            <Tag plot={plot} x={3} y={6} text="y = 2x" color={C.tangent} side={-1} dy={-10} />
                          </>
                        )}
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.ink} />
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
              <PageHeading eyebrow="Explicar · creciente o decreciente">El signo de la pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si <strong>m &gt; 0</strong>, la recta sube de izquierda a derecha: función{" "}
                    <strong>creciente</strong> (y = 2x).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si <strong>m &lt; 0</strong>, la recta baja: función <strong>decreciente</strong> (y = −2x).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      La pendiente <strong>m</strong> es lo que varía <strong>y</strong> cuando <strong>x</strong>{" "}
                      avanza 1 unidad desde (0, 0).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Pendiente positiva y negativa" xMin={-3} xMax={3} yMin={-6} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 0]} slope={2} color={C.tangent} />
                        <Tag plot={plot} x={2} y={4} text="y = 2x (m > 0)" color={C.tangent} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={-2} color="#b3423d" />
                            <Tag plot={plot} x={2} y={-4} text="y = −2x (m < 0)" color="#b3423d" side={-1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <path
                              d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(1)} V ${plot.y(2)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <path
                              d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(1)} V ${plot.y(-2)}`}
                              fill="none"
                              stroke="#b3423d"
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <circle cx={plot.x(1)} cy={plot.y(2)} r={4.5} fill={C.tangent} />
                            <circle cx={plot.x(1)} cy={plot.y(-2)} r={4.5} fill="#b3423d" />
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

        const lineCol = solved ? C.tangent : C.curve;
        const qCol = solved ? C.tangent : C.point;
        // Rótulos fuera de la recta. H va a la derecha: abajo si la recta sube
        // (pasa por encima) y arriba si baja o es horizontal.
        const hDy = state.m > 0 ? 22 : -10;
        // Q va a la izquierda: arriba si la recta llega a Q subiendo y abajo si
        // llega bajando. En los bordes (y = 10, y = −2) el rótulo queda dentro.
        const qDy =
          state.qy >= Y_MAX - 0.5 ? 22 : state.qy <= Y_MIN + 0.5 ? -10 : state.m < 0 ? 22 : -10;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Traza la función y = mx</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una función de proporcionalidad <strong>y = mx</strong> pasa por el punto <strong>P(2, 6)</strong>.
                </p>
                <Note tone="blue">
                  1. Arrastra el asa <strong>H</strong> (en x = 1) hasta que la recta pase por <strong>P</strong>.
                  <br />
                  2. Coloca <strong>Q</strong> (en x = 3) sobre la recta.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: recta por el origen que pase por P(2, 6) y punto Q en x = 3" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 0]} slope={state.m} color={lineCol} dashed={!solved} />
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        {/* Escalón de la pendiente: 1 a la derecha y m hacia arriba. */}
                        <path
                          d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(1)} V ${plot.y(state.m)}`}
                          fill="none"
                          stroke={lineCol}
                          strokeDasharray="4 4"
                          strokeWidth={1.6}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={0} text="O" color={C.ink} side={-1} dy={state.m > 0 ? -10 : 20} />
                        <circle cx={plot.x(2)} cy={plot.y(6)} r={6} fill={C.ink} />
                        <Tag plot={plot} x={2} y={6} text="P(2, 6)" color={C.ink} side={-1} dy={-10} />
                        <Tag plot={plot} x={1} y={state.m} text="H" color={lineCol} side={1} dy={hDy} />
                        <Tag plot={plot} x={3} y={state.qy} text="Q" color={qCol} side={-1} dy={qDy} />
                      </g>
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.m)}
                        label="Asa de pendiente H en x = 1"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            m: Math.max(-2, Math.min(6, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.qy)}
                        label="Punto Q en x = 3"
                        color={qCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            qy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
