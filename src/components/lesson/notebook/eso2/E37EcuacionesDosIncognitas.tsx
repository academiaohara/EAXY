"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { useTween } from "../tween";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -1;
const X_MAX = 6;
const Y_MIN = -2;
const Y_MAX = 9;

type State = { ax: number; ay: number; bx: number; by: number; checked: boolean };
const INITIAL: State = { ax: 1, ay: 2, bx: 3, by: 4, checked: false };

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

export function checkLinePoints(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) {
    return {
      ok: false,
      message: "Los puntos A y B coinciden en el mismo lugar; colócalos en dos puntos distintos de la recta.",
    };
  }
  const evalA = 2 * ax + ay;
  if (Math.abs(evalA - 7) > 1e-9) {
    return {
      ok: false,
      message: `En A(${es(ax)}, ${es(ay)}), 2 · ${es(ax)} + ${es(ay)} = ${es(evalA)}, pero debe dar 7.`,
    };
  }
  const evalB = 2 * bx + by;
  if (Math.abs(evalB - 7) > 1e-9) {
    return {
      ok: false,
      message: `En B(${es(bx)}, ${es(by)}), 2 · ${es(bx)} + ${es(by)} = ${es(evalB)}, pero debe dar 7.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: A(${es(ax)}, ${es(ay)}) y B(${es(bx)}, ${es(by)}) cumplen 2x + y = 7 y trazan su recta.`,
  };
}

/* ---------- Hoja 1: una barra de 50 años partida en dos trozos ---------- */

const AGES = [10, 25, 38];
const BAR_L = 60;
const BAR_R = 420;
const YEAR = (BAR_R - BAR_L) / 50;

function SplitBar({ beat }: { beat: number }) {
  const x = useTween(AGES[Math.min(beat, AGES.length - 1)]!, beat, 800);
  const cut = BAR_L + x * YEAR;
  const shown = Math.round(x);
  const top = 120;
  const h = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Barra de 50 años partida en x = ${shown} e y = ${50 - shown}`}>
      <rect x={BAR_L} y={top} width={cut - BAR_L} height={h} fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={1.8} />
      <rect x={cut} y={top} width={BAR_R - cut} height={h} fill={`${C.point}26`} stroke={C.point} strokeWidth={1.8} />
      <text x={(BAR_L + cut) / 2} y={top - 12} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
        x = {shown}
      </text>
      <text x={(cut + BAR_R) / 2} y={top - 12} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
        y = {50 - shown}
      </text>
      <path d={`M${BAR_L},${top + h + 14} v8 H${BAR_R} v-8`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <text x={(BAR_L + BAR_R) / 2} y={top + h + 44} textAnchor="middle" fontSize={16} fill={C.ink}>
        50 años en total
      </text>
      <text x={(BAR_L + BAR_R) / 2} y={top + h + 84} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK.green}>
        ({shown}, {50 - shown})
      </text>
    </svg>
  );
}

export default function E37EcuacionesDosIncognitas() {
  const [state, setState] = useNotebookState("n2e-37", INITIAL, validate);
  const result = state.checked ? checkLinePoints(state.ax, state.ay, state.bx, state.by) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una ecuación, muchas parejas",
      beats: 3,
      tutor: {
        say: ["Una sola ecuación con dos incógnitas relaciona dos cantidades y tiene muchas parejas posibles."],
        doubts: [
          {
            id: "lineal",
            label: "¿Por qué se llama lineal?",
            message: "Porque x e y tienen exponente 1 y no se multiplican entre sí. Su representación es una recta.",
          },
        ],
      },
    },
    {
      title: "Soluciones: parejas que cumplen la igualdad",
      beats: 3,
      tutor: {
        say: ["Una solución es una pareja (x, y) que cumple la igualdad. Para hallar varias, despeja una letra."],
        doubts: [
          {
            id: "orden",
            label: "¿Importa el orden de (x, y)?",
            message: "Sí: el primer número es x y el segundo es y. En 3x + y = 12, (1, 9) sirve pero (9, 1) da 28.",
          },
        ],
      },
    },
    {
      title: "Las soluciones forman una recta",
      beats: 3,
      tutor: {
        say: ["Todos los puntos de la recta cumplen la ecuación; con dos puntos distintos ya queda dibujada."],
        doubts: [
          {
            id: "fuera",
            label: "¿Qué pasa con un punto fuera de la recta?",
            message: "Que al sustituir sus coordenadas en la ecuación, la igualdad no se cumple.",
          },
        ],
      },
    },
    {
      title: "Reto: traza 2x + y = 7",
      done: solved,
      tutor: {
        say: ["Elige dos valores enteros de x, calcula y = 7 − 2x y coloca A y B en esas coordenadas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Por ejemplo, si x = 1 entonces y = 7 − 2 · 1 = 5 → (1, 5). Prueba otro valor para B.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-37"
      title="Ecuaciones con dos incógnitas"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · ax + by = c">Una ecuación, muchas parejas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las edades de Alba (<strong>x</strong>) y Mario (<strong>y</strong>) suman 50 años.
                  </p>
                  <Formula tex="x + y = 50" />
                  <p>Si Alba tiene 10 años, Mario tiene 40: la pareja (10, 40) cumple la ecuación.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Movemos el corte de la barra: (25, 25) también suma 50.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Y (38, 12) también. Una <strong>ecuación lineal con dos incógnitas</strong>, ax + by = c, tiene muchas soluciones.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <SplitBar beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const table: [number, number][] = [
            [0, 12],
            [2, 6],
            [3, 3],
            [4, 0],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · sustituir y despejar">Soluciones: parejas que cumplen la igualdad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="3x + y = 12" />
                  <p>
                    <strong>(1, 9)</strong> es solución: 3 · 1 + 9 = 12.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>(4, 1)</strong> no lo es: 3 · 4 + 1 = 13 ≠ 12.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Despejando y, cada valor de x da una pareja:</p>
                    <Formula tex="y = 12 - 3x" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Soluciones de 3x + y = 12 en el plano" xMin={-1} xMax={6} yMin={-2} yMax={14}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(1)} cy={plot.y(9)} r={5.5} fill={C.tangent} />
                        <Tag plot={plot} x={1} y={9} text="(1, 9)" color={C.tangent} side={1} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(4)} cy={plot.y(1)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={4} y={1} text="(4, 1)" color={INK.red} side={1} dy={-6} />
                          </>
                        )}
                        {beat >= 2 &&
                          table.map(([x, y]) => (
                            <g key={x}>
                              <circle cx={plot.x(x)} cy={plot.y(y)} r={5.5} fill={C.curve} />
                              <Tag plot={plot} x={x} y={y} text={`(${x}, ${y})`} color={C.curve} side={x === 4 ? -1 : 1} dy={x === 4 ? 20 : -10} />
                            </g>
                          ))}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const sols: [number, number][] = [
            [0, 12],
            [1, 9],
            [2, 6],
            [3, 3],
            [4, 0],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · representación gráfica">Las soluciones forman una recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las soluciones de <strong>3x + y = 12</strong> que hemos hallado están alineadas.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las une una recta: es la <strong>recta asociada</strong> a la ecuación. Para trazarla bastan dos puntos.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Todo punto de la recta es solución, también (2,5; 4,5): 3 · 2,5 + 4,5 = 12. Un punto fuera, como (4, 1), no lo es.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta de 3x + y = 12" xMin={-1} xMax={6} yMin={-2} yMax={14}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 1 && <Line plot={plot} through={[1, 9]} slope={-3} color={C.curve} />}
                        {sols.map(([x, y]) => (
                          <circle key={x} cx={plot.x(x)} cy={plot.y(y)} r={5} fill={C.curve} />
                        ))}
                        {beat >= 1 && <Tag plot={plot} x={0} y={12} text="3x + y = 12" color={C.curve} side={1} dy={-8} />}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(2.5)} cy={plot.y(4.5)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={2.5} y={4.5} text="(2,5; 4,5)" color={C.tangent} side={-1} dy={20} />
                            <circle cx={plot.x(4)} cy={plot.y(1)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={4} y={1} text="(4, 1)" color={INK.red} side={1} dy={-6} />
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
        // Rótulos fuera del asa: a la izquierda cerca del borde derecho y al lado (no encima) en la fila de arriba.
        const tag = (plot: Plot, name: string, x: number, y: number, color: string, other: boolean) => (
          <Tag
            plot={plot}
            x={x}
            y={y}
            text={`${name}(${es(x)}, ${es(y)})`}
            color={color}
            side={x >= 4 ? -1 : 1}
            dy={other ? 22 : y >= Y_MAX - 1 ? 5 : -10}
          />
        );

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: traza 2x + y = 7</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra <strong>A</strong> y <strong>B</strong> hasta dos <strong>soluciones enteras distintas</strong> de la ecuación. La
                  recta que pasa por ellos será la de la ecuación.
                </p>
                <Formula tex="2x + y = 7" />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa dos puntos de 2x + y = 7" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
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
                        {tag(plot, "A", state.ax, state.ay, solved ? C.tangent : C.curve, false)}
                        {tag(plot, "B", state.bx, state.by, solved ? C.tangent : C.secant, same)}
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={solved ? C.tangent : C.curve}
                        step={32}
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
                        color={solved ? C.tangent : C.secant}
                        step={32}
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
