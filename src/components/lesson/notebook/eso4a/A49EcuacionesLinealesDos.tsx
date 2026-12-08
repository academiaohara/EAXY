"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const MONEDAS_SRC = "/lesson/notebook/sistemas-1-4esoa/monedas-euro.png";

function MonedasFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x - 10} cy={y + 2} r={11} fill="#fef3c7" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x - 10} cy={y + 2} r={7} fill="none" stroke={INK.amber} strokeWidth={1.1} />
      <circle cx={x + 11} cy={y - 2} r={13} fill="#fde68a" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 11} cy={y - 2} r={8.5} fill="none" stroke={C.curve} strokeWidth={1.1} />
    </g>
  );
}

const X_MIN = -2;
const X_MAX = 5;
const Y_MIN = -5;
const Y_MAX = 6;

type State = { ax: number; ay: number; bx: number; by: number; checked: boolean };
const INITIAL: State = { ax: 0, ay: 1, bx: 2, by: 2, checked: false };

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
 * Validador puro del reto de A49:
 * Situar dos puntos enteros distintos A y B sobre la recta 3x + y = 5.
 */
export function checkLinearEquationLine(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) {
    return {
      ok: false,
      message: "Los puntos A y B coinciden; colócalos en dos soluciones distintas de 3x + y = 5.",
    };
  }
  const valA = 3 * ax + ay;
  if (Math.abs(valA - 5) > 1e-9) {
    return {
      ok: false,
      message: `En A(${es(ax)}, ${es(ay)}), 3 · (${es(ax)}) + (${es(ay)}) = ${es(valA)} ≠ 5.`,
    };
  }
  const valB = 3 * bx + by;
  if (Math.abs(valB - 5) > 1e-9) {
    return {
      ok: false,
      message: `En B(${es(bx)}, ${es(by)}), 3 · (${es(bx)}) + (${es(by)}) = ${es(valB)} ≠ 5.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: A(${es(ax)}, ${es(ay)}) y B(${es(bx)}, ${es(by)}) cumplen 3x + y = 5 y determinan su recta.`,
  };
}

export default function A49EcuacionesLinealesDos() {
  const [state, setState] = useNotebookState("n4a-49", INITIAL, validate);
  const result = state.checked ? checkLinearEquationLine(state.ax, state.ay, state.bx, state.by) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ecuación lineal ax + by = c",
      beats: 2,
      tutor: {
        say: ["Una solución de ax + by = c es un par ordenado (x, y) que cumple la igualdad."],
        doubts: [
          {
            id: "orden",
            label: "¿Es lo mismo el par (1, 2) que (2, 1)?",
            message: "No: el primer número es x y el segundo es y. En 3x + y = 5, (1, 2) da 5 ✓, pero (2, 1) da 7 ≠ 5 ✗.",
          },
        ],
      },
    },
    {
      title: "Infinitas soluciones, una recta",
      beats: 3,
      tutor: {
        say: ["Despeja una incógnita (y = 5 − 3x) para fabricar puntos; todos quedan alineados sobre una recta."],
        doubts: [
          {
            id: "dos-puntos",
            label: "¿Cuántos puntos hacen falta para dibujar la recta?",
            message: "Bastan dos puntos distintos, aunque calcular un tercero sirve para comprobar que no te has equivocado.",
          },
        ],
      },
    },
    {
      title: "Rectas horizontales y verticales",
      beats: 3,
      tutor: {
        say: ["Cuando solo aparece una incógnita, la recta es horizontal (y = k) o vertical (x = k)."],
        doubts: [
          {
            id: "eje",
            label: "¿Por qué x = −2 es vertical?",
            message: "Porque exige que la abscisa valga −2 a cualquier altura y: (−2, −1), (−2, 0), (−2, 3)…",
          },
        ],
      },
    },
    {
      title: "Reto: traza 3x + y = 5",
      done: solved,
      tutor: {
        say: ["Despeja y = 5 − 3x, elige dos valores enteros de x y arrastra A y B hasta esos puntos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con x = 0 sale y = 5; con x = 1 sale y = 2; con x = 2 sale y = −1.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-49"
      title="Ecuaciones lineales con dos incógnitas"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · pares ordenados (x, y)">Ecuación lineal ax + by = c</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>ecuación lineal con dos incógnitas</strong> se escribe{" "}
                    <strong>ax + by = c</strong>, con a, b y c números reales (y puede usar otras letras).
                  </p>
                  <Formula tex="x + 2y = 4" />
                  <p>
                    Cada <strong>solución</strong> es un <strong>par de valores (x, y)</strong>: para x + 2y = 4 vale{" "}
                    <strong>(2, 1)</strong> porque 2 + 2 · 1 = 4.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      En <strong>3x + y = 5</strong>: (1, 2) es solución (3 · 1 + 2 = 5 ✓), pero{" "}
                      <span style={{ color: INK.red }}>(2, 1) da 7 ≠ 5 ✗</span> y{" "}
                      <span style={{ color: INK.red }}>(0, 3) da 3 ≠ 5 ✗</span>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Monedas que suman 4 euros y comprobación de pares en 3x + y = 5"
                  >
                    <Sketch
                      src={MONEDAS_SRC}
                      x={418}
                      y={50}
                      w={48}
                      h={38}
                      fallback={<MonedasFallback x={418} y={50} />}
                    />
                    <text x={36} y={44} fontSize={14} fontWeight={600} fill={C.ink}>
                      x monedas de 1 € + y monedas de 2 € = 4 €
                    </text>

                    <rect x={36} y={64} width={150} height={30} rx={5} fill={`${C.curve}28`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={111} y={84} textAnchor="middle" fontSize={14} fill={C.curve}>
                      x = 2 (1 € + 1 €)
                    </text>
                    <rect x={186} y={64} width={150} height={30} rx={5} fill={`${C.point}28`} stroke={C.point} strokeWidth={1.6} />
                    <text x={261} y={84} textAnchor="middle" fontSize={14} fill={C.point}>
                      y = 1 (2 €)
                    </text>
                    <text x={348} y={84} fontSize={14} fontWeight={600} fill={C.tangent}>
                      = 4 € ✓
                    </text>

                    <rect x={36} y={106} width={300} height={30} rx={5} fill={`${C.point}28`} stroke={C.point} strokeWidth={1.6} />
                    <text x={186} y={126} textAnchor="middle" fontSize={14} fill={C.point}>
                      x = 0, y = 2 (dos monedas de 2 €)
                    </text>
                    <text x={348} y={126} fontSize={14} fontWeight={600} fill={C.tangent}>
                      = 4 € ✓
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={36} y={176} fontSize={14} fontWeight={600} fill={C.ink}>
                          Comprobación en 3x + y = 5 (el orden importa):
                        </text>
                        <rect x={36} y={192} width={196} height={78} rx={8} fill={`${C.tangent}1c`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={134} y={220} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          (1, 2)
                        </text>
                        <text x={134} y={248} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          3 · 1 + 2 = 5 ✓
                        </text>

                        <rect x={248} y={192} width={196} height={78} rx={8} fill={`${INK.red}18`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={346} y={220} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          (2, 1)
                        </text>
                        <text x={346} y={248} textAnchor="middle" fontSize={14} fill={INK.red}>
                          3 · 2 + 1 = 7 ≠ 5 ✗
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
              <PageHeading eyebrow="Explicar · tabla y representación">Infinitas soluciones, una recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al despejar una incógnita obtienes una regla para generar infinitas soluciones:
                  </p>
                  <Formula tex="3x + y = 5 \;\Rightarrow\; y = 5 - 3x" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Tabla: x = 0 → y = 5 · x = 1 → y = 2 · x = 2 → y = −1. Todos los pares caen sobre la misma{" "}
                      <strong>recta</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Para dibujar una recta bastan <strong>dos puntos</strong>. En x + 2y = 4, si x = −2 sale{" "}
                      <strong>y = 3</strong>, y el par (−2, 3) también está en su recta.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Puntos y recta de 3x + y = 5" xMin={-2} xMax={5} yMin={-3} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 1 && <Line plot={plot} through={[0, 5]} slope={-3} color={C.curve} />}
                        <circle cx={plot.x(0)} cy={plot.y(5)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={0} y={5} text="(0, 5)" color={C.curve} side={1} dy={12} />
                        <circle cx={plot.x(1)} cy={plot.y(2)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={1} y={2} text="(1, 2)" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(-1)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={-1} text="(2, −1)" color={C.tangent} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={2} y={1} text="(2, 1) ✗" color={INK.red} side={1} dy={-6} />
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
              <PageHeading eyebrow="Explicar · casos particulares">Rectas horizontales y verticales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si aparecen las dos incógnitas (<strong>2x + y = 3</strong>), la recta es <strong>oblicua</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>y = k</strong> es <strong>horizontal</strong>: todos sus puntos tienen altura k (por ejemplo{" "}
                      <strong>y = 3</strong> pasa por (0, 3) y (2, 3)).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>x = k</strong> es <strong>vertical</strong>: todos sus puntos tienen abscisa k (por ejemplo{" "}
                      <strong>x = −2</strong> pasa por (−2, −1) y (−2, 1)).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas oblicua, horizontal y vertical" xMin={-4} xMax={5} yMin={-3} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 3]} slope={-2} color={C.curve} />
                        <Tag plot={plot} x={1.5} y={0} text="2x + y = 3" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={0} color={C.tangent} />
                            <circle cx={plot.x(0)} cy={plot.y(3)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(2)} cy={plot.y(3)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={3} text="y = 3" color={C.tangent} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(-2)}
                              y1={plot.top}
                              x2={plot.x(-2)}
                              y2={plot.bottom}
                              stroke={C.point}
                              strokeWidth={2.5}
                            />
                            <circle cx={plot.x(-2)} cy={plot.y(-1)} r={5} fill={C.point} />
                            <circle cx={plot.x(-2)} cy={plot.y(1)} r={5} fill={C.point} />
                            <Tag plot={plot} x={-2} y={-1} text="x = −2" color={C.point} side={-1} dy={4} />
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Traza la recta 3x + y = 5</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra <strong>A</strong> y <strong>B</strong> hasta situarlos sobre{" "}
                  <strong>dos soluciones enteras distintas</strong> de la ecuación:
                </p>
                <Formula tex="3x + y = 5" />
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
                <CartesianPlane label="Reto: sitúa dos puntos de 3x + y = 5" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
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
                          side={state.ax >= 3 ? -1 : 1}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={solved ? C.tangent : C.point}
                          side={state.bx >= 3 ? -1 : 1}
                          dy={same ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={solved ? C.tangent : C.curve}
                        step={33}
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
                        step={33}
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
