"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -4;
const X_MAX = 7;
const Y_MIN = -4;
const Y_MAX = 4;

type State = { ax: number; ay: number; bx: number; by: number; checked: boolean };
const INITIAL: State = { ax: 0, ay: 1, bx: 3, by: 2, checked: false };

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

/**
 * Validador puro del reto de T31:
 * Colocar dos puntos enteros distintos A y B que cumplan 2x − 3y = 6.
 */
export function checkLinearEqPoints(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) {
    return {
      ok: false,
      message: "Los puntos A y B están en el mismo sitio; colócalos en dos soluciones distintas de la recta.",
    };
  }
  const valA = 2 * ax - 3 * ay;
  if (Math.abs(valA - 6) > 1e-9) {
    return {
      ok: false,
      message: `En A(${es(ax)}, ${es(ay)}), 2 · ${es(ax)} − 3 · ${es(ay)} = ${es(valA)}, pero debe dar 6.`,
    };
  }
  const valB = 2 * bx - 3 * by;
  if (Math.abs(valB - 6) > 1e-9) {
    return {
      ok: false,
      message: `En B(${es(bx)}, ${es(by)}), 2 · ${es(bx)} − 3 · ${es(by)} = ${es(valB)}, pero debe dar 6.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: A(${es(ax)}, ${es(ay)}) y B(${es(bx)}, ${es(by)}) cumplen 2x − 3y = 6 y trazan su recta.`,
  };
}

export default function T31EcuacionesDosIncognitas() {
  const [state, setState] = useNotebookState("n3e-31", INITIAL, validate);
  const result = state.checked ? checkLinearEqPoints(state.ax, state.ay, state.bx, state.by) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ecuación lineal ax + by = c",
      beats: 2,
      tutor: {
        say: ["Una ecuación lineal con dos incógnitas admite infinitos pares (x, y) que cumplen la igualdad."],
        doubts: [
          {
            id: "infinitas",
            label: "¿Por qué tiene infinitas soluciones?",
            message: "Porque al fijar cualquier valor de x, la ecuación determina automáticamente el valor correspondiente de y.",
          },
        ],
      },
    },
    {
      title: "Comprobar y tabular soluciones",
      beats: 3,
      tutor: {
        say: ["Para comprobar un par, sustituye x e y; para obtener varios, despeja una incógnita y haz una tabla."],
        doubts: [
          {
            id: "multiplos",
            label: "¿Qué valores de x conviene elegir?",
            message: "En y = (2x − 3) / 3 conviene elegir múltiplos de 3 para obtener coordenadas enteras sin fracciones.",
          },
        ],
      },
    },
    {
      title: "Una ecuación lineal es una recta",
      beats: 3,
      tutor: {
        say: ["Todos los pares (x, y) que cumplen la ecuación están alineados sobre una misma recta del plano."],
        doubts: [
          {
            id: "fuera",
            label: "¿Qué ocurre con un punto fuera de la recta?",
            message: "Que al sustituir sus coordenadas en la ecuación no se cumple la igualdad.",
          },
        ],
      },
    },
    {
      title: "Reto: traza 2x − 3y = 6",
      done: solved,
      tutor: {
        say: ["Despeja y = (2x − 6) / 3, busca dos soluciones enteras distintas y lleva A y B hasta ellas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba con x = 0 (sale y = −2) y con x = 3 (sale y = 0), o con x = 6 (y = 2) y x = −3 (y = −4).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-31"
      title="Ecuaciones con dos incógnitas"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pairs = beat >= 1 ? [[10, 40], [25, 25], [38, 12]] : [[10, 40]];
          return (
            <>
              <PageHeading eyebrow="Explicar · ax + by = c">Ecuación lineal ax + by = c</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>ecuación lineal con dos incógnitas</strong> relaciona dos valores desconocidos mediante{" "}
                    <strong>ax + by = c</strong>.
                  </p>
                  <Formula tex="x + y = 50 \qquad 2x - 3y = 3" />
                  <p>
                    Cada <strong>solución</strong> es un par <strong>(x, y)</strong> que hace cierta la igualdad.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Tiene <strong>infinitas soluciones</strong>: en x + y = 50 valen (10, 40), (25, 25), (38, 12)… y en{" "}
                      2x − 3y = 3 vale (6, 3).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pares de edades que suman 50 años y ejemplo 2x menos 3y igual a 3">
                    <text x={48} y={44} fontSize={14} fill={C.muted}>
                      Alba (x) + Mario (y) = 50 años
                    </text>
                    {pairs.map(([x, y], i) => {
                      const rowY = 64 + i * 62;
                      const totalW = 340;
                      const wX = (x / 50) * totalW;
                      const wY = (y / 50) * totalW;
                      return (
                        <g key={`${x}-${y}`}>
                          <rect x={48} y={rowY} width={wX} height={32} rx={4} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.6} />
                          <text x={48 + wX / 2} y={rowY + 21} textAnchor="middle" fontSize={14} fill={C.curve}>
                            x = {x}
                          </text>
                          <rect x={48 + wX} y={rowY} width={wY} height={32} rx={4} fill={`${C.point}2c`} stroke={C.point} strokeWidth={1.6} />
                          <text x={48 + wX + wY / 2} y={rowY + 21} textAnchor="middle" fontSize={14} fill={C.point}>
                            y = {y}
                          </text>
                          <text x={402} y={rowY + 21} fontSize={14} fill={C.tangent}>
                            = 50 ✓
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 1 && (
                      <g>
                        <rect x={48} y={252} width={384} height={42} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={278} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          En 2x − 3y = 3: para (6, 3) → 2 · 6 − 3 · 3 = 12 − 9 = 3 ✓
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
          const table = [
            [-3, -3],
            [0, -1],
            [3, 1],
            [6, 3],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · sustituir y tabular">Comprobar y tabular soluciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    ¿Es solución de <strong>3x − 5y = 10</strong>? Sustituimos cada par:
                  </p>
                  <Note tone="green">(0, −2) → 3 · 0 − 5 · (−2) = 10 ✓</Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">(4, 1) → 3 · 4 − 5 · 1 = 7 ≠ 10 ✗</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para generar muchas soluciones de 2x − 3y = 3, despejamos y:</p>
                    <Formula tex="y = \dfrac{2x - 3}{3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comprobación de pares y tabla de valores de 2x - 3y = 3">
                    <rect x={36} y={28} width={196} height={68} rx={8} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={134} y={52} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      (0, −2) → 0 + 10 = 10
                    </text>
                    <text x={134} y={78} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      ✓ Cumple 3x − 5y = 10
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={248} y={28} width={196} height={68} rx={8} fill={`${INK.red}18`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={346} y={52} textAnchor="middle" fontSize={14} fill={INK.red}>
                          (4, 1) → 12 − 5 = 7
                        </text>
                        <text x={346} y={78} textAnchor="middle" fontSize={13} fill={INK.red}>
                          ✗ 7 ≠ 10 (no es solución)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={240} y={134} textAnchor="middle" fontSize={14} fill={C.ink}>
                          Tabla de valores para 2x − 3y = 3 (múltiplos de 3 en x)
                        </text>
                        <rect x={54} y={150} width={372} height={120} rx={6} fill="#ffffff" stroke={C.ink} strokeWidth={1.4} />
                        <line x1={54} y1={190} x2={426} y2={190} stroke={C.ink} strokeWidth={1.2} />
                        <line x1={54} y1={230} x2={426} y2={230} stroke={C.ink} strokeWidth={1.2} />
                        <line x1={126} y1={150} x2={126} y2={270} stroke={C.ink} strokeWidth={1.2} />
                        <text x={90} y={175} textAnchor="middle" fontSize={14} fill={C.curve}>
                          x
                        </text>
                        <text x={90} y={215} textAnchor="middle" fontSize={14} fill={C.point}>
                          y
                        </text>
                        <text x={90} y={255} textAnchor="middle" fontSize={13} fill={C.muted}>
                          (x, y)
                        </text>
                        {table.map(([x, y], i) => {
                          const cx = 163 + i * 75;
                          return (
                            <g key={x}>
                              <line x1={126 + i * 75} y1={150} x2={126 + i * 75} y2={270} stroke="#d5dff0" strokeWidth={1} />
                              <text x={cx} y={175} textAnchor="middle" fontSize={15} fill={C.curve}>
                                {es(x)}
                              </text>
                              <text x={cx} y={215} textAnchor="middle" fontSize={15} fill={C.point}>
                                {es(y)}
                              </text>
                              <text x={cx} y={255} textAnchor="middle" fontSize={13} fill={C.tangent}>
                                ({es(x)}, {es(y)})
                              </text>
                            </g>
                          );
                        })}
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
              <PageHeading eyebrow="Explicar · representación gráfica">Una ecuación lineal es una recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cada solución de <strong>2x − 3y = 3</strong> es un punto del plano. Basta situar dos puntos para trazar la recta.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Al unir (0, −1) y (3, 1) aparece la recta con todas sus soluciones.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      (−3, −3) y (6, 3) caen sobre la recta (son soluciones). En cambio, (4, 1) queda fuera: 2 · 4 − 3 · 1 = 5 ≠ 3.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta de 2x - 3y = 3" xMin={-4} xMax={7} yMin={-4} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 1 && <Line plot={plot} through={[0, -1]} slope={2 / 3} color={C.curve} />}
                        <circle cx={plot.x(0)} cy={plot.y(-1)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={0} y={-1} text="(0, −1)" color={C.curve} side={1} dy={16} />
                        <circle cx={plot.x(3)} cy={plot.y(1)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={3} y={1} text="(3, 1)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(-3)} cy={plot.y(-3)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={-3} y={-3} text="(−3, −3)" color={C.tangent} side={1} dy={14} />
                            <circle cx={plot.x(6)} cy={plot.y(3)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={6} y={3} text="(6, 3)" color={C.tangent} side={-1} dy={-10} />
                            <circle cx={plot.x(4)} cy={plot.y(1)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={4} y={1} text="(4, 1) ✗" color={INK.red} side={1} dy={14} />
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
        const lineCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Traza la recta 2x − 3y = 6</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra los puntos <strong>A</strong> y <strong>B</strong> hasta situarlos sobre{" "}
                  <strong>dos soluciones enteras distintas</strong> de la ecuación:
                </p>
                <Formula tex="2x - 3y = 6" />
                <Note tone="blue">
                  Posición actual: A({es(state.ax)}, {es(state.ay)}) · B({es(state.bx)}, {es(state.by)})
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa dos puntos de 2x - 3y = 6" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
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
                            stroke={lineCol}
                            strokeWidth={2.5}
                            strokeDasharray={solved ? undefined : "8 5"}
                          />
                        )}
                        <Tag
                          plot={plot}
                          x={state.ax}
                          y={state.ay}
                          text={`A(${es(state.ax)}, ${es(state.ay)})`}
                          color={solved ? C.tangent : C.curve}
                          side={state.ax >= 4 ? -1 : 1}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={solved ? C.tangent : C.point}
                          side={state.bx >= 4 ? -1 : 1}
                          dy={same ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={solved ? C.tangent : C.curve}
                        step={30}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            ax: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            ay: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Punto B"
                        color={solved ? C.tangent : C.point}
                        step={30}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
