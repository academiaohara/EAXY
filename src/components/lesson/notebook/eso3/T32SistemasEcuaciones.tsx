"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -2;
const X_MAX = 6;
const Y_MIN = -4;
const Y_MAX = 6;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 0, y: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, X_MIN, X_MAX)),
    y: Math.round(num(s.y, INITIAL.y, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de T32:
 * Situar P(x, y) en la solución común de 2x + y = 4 y x − y = 5 → P(3, −2).
 */
export function checkSystemIntersection(x: number, y: number) {
  const eq1 = 2 * x + y;
  const eq2 = x - y;
  const ok1 = Math.abs(eq1 - 4) < 1e-9;
  const ok2 = Math.abs(eq2 - 5) < 1e-9;

  if (!ok1 && !ok2) {
    return {
      ok: false,
      message: `En P(${es(x)}, ${es(y)}), 2 · ${es(x)} + (${es(y)}) = ${es(eq1)} ≠ 4 y ${es(x)} − (${es(y)}) = ${es(eq2)} ≠ 5. Busca el cruce de ambas rectas.`,
    };
  }
  if (!ok1) {
    return {
      ok: false,
      message: `P(${es(x)}, ${es(y)}) cumple x − y = 5, pero 2 · ${es(x)} + (${es(y)}) = ${es(eq1)} ≠ 4. Sigue la recta naranja hasta cortar a la azul.`,
    };
  }
  if (!ok2) {
    return {
      ok: false,
      message: `P(${es(x)}, ${es(y)}) cumple 2x + y = 4, pero ${es(x)} − (${es(y)}) = ${es(eq2)} ≠ 5. Sigue la recta azul hasta cortar a la naranja.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: P(3, −2) cumple 2 · 3 + (−2) = 4 y 3 − (−2) = 5 a la vez.",
  };
}

export default function T32SistemasEcuaciones() {
  const [state, setState] = useNotebookState("n3e-32", INITIAL, validate);
  const result = state.checked ? checkSystemIntersection(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Qué es un sistema de ecuaciones",
      beats: 2,
      tutor: {
        say: ["Un sistema busca la solución común: el par (x, y) que cumple las dos ecuaciones al mismo tiempo."],
        doubts: [
          {
            id: "llave",
            label: "¿Para qué sirve la llave del sistema?",
            message: "Indica que las dos ecuaciones van juntas y deben cumplirse a la vez para el mismo par (x, y).",
          },
        ],
      },
    },
    {
      title: "Comprobar si un par es solución",
      beats: 3,
      tutor: {
        say: ["Sustituye el par en las dos ecuaciones: basta con que falle una para descartarlo."],
        doubts: [
          {
            id: "orden",
            label: "¿Importa qué ecuación compruebo primero?",
            message: "No; si falla en la primera ya sabes que no es solución del sistema y no hace falta comprobar la segunda.",
          },
        ],
      },
    },
    {
      title: "Solución gráfica: punto de corte",
      beats: 3,
      tutor: {
        say: ["Cada ecuación es una recta en el plano. El punto donde se cortan pertenece a ambas y resuelve el sistema."],
        doubts: [
          {
            id: "corte",
            label: "¿Por qué solo vale el cruce?",
            message: "Cualquier otro punto está fuera de al menos una recta y solo cumple esa ecuación, no las dos.",
          },
        ],
      },
    },
    {
      title: "Reto: el punto de corte",
      done: solved,
      tutor: {
        say: ["Arrastra P hasta la intersección de 2x + y = 4 y x − y = 5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Fíjate en la cuadrícula por debajo del eje x: x es positivo y y es negativo.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-32"
      title="Sistemas de ecuaciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · dos condiciones a la vez">Qué es un sistema de ecuaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Alba (<strong>x</strong>) y Mario (<strong>y</strong>) suman 50 años, y Alba tiene 10 años más que Mario.
                  </p>
                  <Formula tex="\begin{cases} x + y = 50 \\ x - y = 10 \end{cases}" />
                  <p>
                    Dos ecuaciones lineales forman un <strong>sistema</strong> cuando buscamos su{" "}
                    <strong>solución común</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      (30, 20) cumple 30 + 20 = 50 y 30 − 20 = 10. En cambio, (25, 25) solo cumple la primera ecuación.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de (25, 25) con la solución común (30, 20)">
                    <g>
                      <text x={44} y={56} fontSize={14} fill={C.ink}>
                        Prueba (25, 25): cumple x + y = 50, pero x − y = 0
                      </text>
                      <rect x={44} y={70} width={166} height={28} rx={4} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.5} />
                      <text x={127} y={89} textAnchor="middle" fontSize={13} fill={C.curve}>
                        x = 25
                      </text>
                      <rect x={210} y={70} width={166} height={28} rx={4} fill={`${C.point}30`} stroke={C.point} strokeWidth={1.5} />
                      <text x={293} y={89} textAnchor="middle" fontSize={13} fill={C.point}>
                        y = 25
                      </text>
                      <text x={390} y={89} fontSize={13} fill={INK.red}>
                        x − y = 0 ✗
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={162} fontSize={14} fill={C.tangent}>
                          Solución (30, 20): cumple las dos ecuaciones
                        </text>
                        <rect x={44} y={178} width={200} height={30} rx={4} fill={`${C.tangent}2e`} stroke={C.tangent} strokeWidth={1.7} />
                        <text x={144} y={198} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          x = 30
                        </text>
                        <rect x={244} y={178} width={132} height={30} rx={4} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.7} />
                        <text x={310} y={198} textAnchor="middle" fontSize={14} fill={C.curve}>
                          y = 20
                        </text>
                        <text x={390} y={198} fontSize={14} fill={C.tangent}>
                          50 ✓
                        </text>
                        <rect x={44} y={224} width={132} height={24} rx={4} fill={`${C.curve}1c`} stroke={C.curve} strokeDasharray="4 3" strokeWidth={1.3} />
                        <rect x={176} y={224} width={68} height={24} rx={4} fill={`${C.tangent}2e`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={210} y={241} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          + 10 ✓
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · verificar en ambas ecuaciones">Comprobar si un par es solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Comprobemos pares candidatos en el sistema:</p>
                  <Formula tex="\begin{cases} 5x + 6y = 15 \\ 3x + 4y = 8 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      (−3, 5) cumple la 1.ª (5 · (−3) + 6 · 5 = 15 ✓), pero falla la 2.ª (3 · (−3) + 4 · 5 = 11 ≠ 8 ✗).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      (2, 1) ya falla en la 1.ª (10 + 6 = 16 ≠ 15). En cambio, sí resuelve x + 2y = 4 y 3x − y = 5.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comprobación paso a paso de pares candidatos en dos sistemas">
                    <rect x={36} y={28} width={408} height={74} rx={8} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={52} y={54} fontSize={14} fontWeight={600} fill={C.curve}>
                      Candidato (−3, 5) en 5x + 6y = 15 y 3x + 4y = 8
                    </text>
                    <text x={52} y={82} fontSize={14} fill={C.tangent}>
                      1.ª: 5 · (−3) + 6 · 5 = −15 + 30 = 15 ✓
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={114} width={408} height={54} rx={8} fill={`${INK.red}16`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={52} y={146} fontSize={14} fill={INK.red}>
                          2.ª: 3 · (−3) + 4 · 5 = −9 + 20 = 11 ≠ 8 ✗ → Descartado
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={182} width={408} height={48} rx={8} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={52} y={211} fontSize={14} fill={INK.red}>
                          Candidato (2, 1): 5 · 2 + 6 · 1 = 16 ≠ 15 ✗ (falla ya la 1.ª)
                        </text>

                        <rect x={36} y={244} width={408} height={52} rx={8} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={52} y={275} fontSize={14} fontWeight={600} fill={C.tangent}>
                          En x + 2y = 4 y 3x − y = 5: (2, 1) cumple 2 + 2 = 4 y 6 − 1 = 5 ✓
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · interpretación en el plano">Solución gráfica: punto de corte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada ecuación del sistema representa una recta en los mismos ejes:</p>
                  <Formula tex="\begin{cases} x + 2y = 4 \\ 3x - y = 5 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>La recta azul pasa por (0, 2) y (4, 0); la naranja, por (1, −2) y (2, 1).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Se cortan en (2, 1): es el único punto común a las dos rectas, así que x = 2, y = 1.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Solución gráfica de x + 2y = 4 y 3x - y = 5" xMin={-1} xMax={5} yMin={-3} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 2]} slope={-0.5} color={C.curve} />
                        <Tag plot={plot} x={-0.5} y={2.25} text="x + 2y = 4" color={C.curve} side={1} dy={-12} />
                        <circle cx={plot.x(0)} cy={plot.y(2)} r={4.5} fill={C.curve} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[1, -2]} slope={3} color={C.secant} />
                            <Tag plot={plot} x={1} y={-2} text="3x − y = 5" color={C.secant} side={-1} dy={14} />
                            <circle cx={plot.x(1)} cy={plot.y(-2)} r={4.5} fill={C.secant} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={plot.x(2)} y1={plot.y(1)} x2={plot.x(2)} y2={plot.y(0)} stroke={C.tangent} strokeDasharray="4 4" />
                            <line x1={plot.x(0)} y1={plot.y(1)} x2={plot.x(2)} y2={plot.y(1)} stroke={C.tangent} strokeDasharray="4 4" />
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={1} text="(2, 1)" color={C.tangent} side={1} />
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

        const pCol = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El punto de corte</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el punto <strong>P</strong> hasta la solución común del sistema:
                </p>
                <Formula tex="\begin{cases} 2x + y = 4 \\ x - y = 5 \end{cases}" />
                <Note tone="blue">
                  Posición actual: P({es(state.x)}, {es(state.y)})
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa P en la intersección de 2x + y = 4 y x - y = 5" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 4]} slope={-2} color={C.curve} />
                        <Tag plot={plot} x={0.2} y={3.6} text="2x + y = 4" color={C.curve} side={1} dy={-8} />
                        <Line plot={plot} through={[0, -5]} slope={1} color={C.secant} />
                        <Tag plot={plot} x={1.4} y={-3.6} text="x − y = 5" color={C.secant} side={1} dy={14} />
                        <line
                          x1={plot.x(state.x)}
                          y1={plot.y(state.y)}
                          x2={plot.x(state.x)}
                          y2={plot.y(0)}
                          stroke={pCol}
                          strokeDasharray="4 4"
                          strokeOpacity={0.7}
                        />
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(state.y)}
                          x2={plot.x(state.x)}
                          y2={plot.y(state.y)}
                          stroke={pCol}
                          strokeDasharray="4 4"
                          strokeOpacity={0.7}
                        />
                        <Tag
                          plot={plot}
                          x={state.x}
                          y={state.y}
                          text={`P(${es(state.x)}, ${es(state.y)})`}
                          color={pCol}
                          side={state.x >= 4 ? -1 : 1}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.x)}
                        y={plot.y(state.y)}
                        label="Punto P solución del sistema"
                        color={pCol}
                        step={30}
                        onMove={(px, py) =>
                          setState({
                            x: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            y: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          })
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
