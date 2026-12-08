"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { RampaEscalonFallback } from "./A67LinealPendienteGrafica";

const RAMPA_SRC = "/lesson/notebook/lineales-1-4esoa/rampa-escalon.png";

const X_MIN = -3;
const X_MAX = 7;
const Y_MIN = -3;
const Y_MAX = 6;

export type PendientePuntosState = {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  checked: boolean;
};

export const INITIAL_PENDIENTE_PUNTOS_4ESO: PendientePuntosState = {
  ax: 0,
  ay: 0,
  bx: 3,
  by: 2,
  checked: false,
};

const validate = (raw: unknown): PendientePuntosState => {
  const s = (raw ?? {}) as Partial<PendientePuntosState>;
  return {
    ax: Math.round(num(s.ax, INITIAL_PENDIENTE_PUNTOS_4ESO.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL_PENDIENTE_PUNTOS_4ESO.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL_PENDIENTE_PUNTOS_4ESO.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL_PENDIENTE_PUNTOS_4ESO.by, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto 2x + 3y − 7 = 0 (pendiente −2/3 y dos puntos sobre la recta). */
export function checkPendientePuntos4Eso(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) {
    return {
      ok: false,
      message: `Has colocado A y B en el mismo punto (${es(ax)}, ${es(ay)}). Sepáralos para definir la recta.`,
    };
  }
  if (ax === bx) {
    return {
      ok: false,
      message: `A y B tienen la misma abscisa x = ${es(ax)}: la recta es vertical y su pendiente no está definida.`,
    };
  }
  const slope = (by - ay) / (bx - ax);
  if (Math.abs(slope - -2 / 3) > 1e-6) {
    return {
      ok: false,
      message: `Al despejar y en 2x + 3y − 7 = 0 resulta y = −(2/3)x + 7/3, de pendiente −2/3; tu recta tiene pendiente ${notebookNumber(slope, 2).plain}.`,
    };
  }
  const valA = 2 * ax + 3 * ay;
  if (valA !== 7) {
    return {
      ok: false,
      message: `La pendiente ya es −2/3, pero la recta no pasa por 2x + 3y − 7 = 0: en A(${es(ax)}, ${es(ay)}) da 2x + 3y = ${es(valA)} en lugar de 7.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: A(${es(ax)}, ${es(ay)}) y B(${es(bx)}, ${es(by)}) verifican 2x + 3y − 7 = 0 con pendiente m = −2/3.`,
  };
}

function texTwoPointsFormula(ax: number, ay: number, bx: number, by: number) {
  if (ax === bx && ay === by) return String.raw`\text{Separa los puntos A y B}`;
  const fmt = (v: number) => (v < 0 ? `(${es(v)})` : es(v));
  if (ax === bx) {
    return String.raw`m = \dfrac{${es(by)} - ${fmt(ay)}}{${es(bx)} - ${fmt(ax)}} = \dfrac{${es(by - ay)}}{0} \;\text{(sin pendiente)}`;
  }
  const m = (by - ay) / (bx - ax);
  return String.raw`m = \dfrac{${es(by)} - ${fmt(ay)}}{${es(bx)} - ${fmt(ax)}} = ${notebookNumber(m, 2).tex}`;
}

export default function A68LinealPendientePuntos() {
  const [state, setState] = useNotebookState("n4a-68", INITIAL_PENDIENTE_PUNTOS_4ESO, validate);
  const result = state.checked
    ? checkPendientePuntos4Eso(state.ax, state.ay, state.bx, state.by)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Pendiente por dos puntos",
      beats: 3,
      tutor: {
        say: ["Con P₁(x₁, y₁) y P₂(x₂, y₂), resta ordenadas y abscisas en el mismo orden: m = (y₂ − y₁)/(x₂ − x₁)."],
        doubts: [
          {
            id: "vertical",
            label: "¿Qué pasa si x₁ = x₂?",
            message: "El denominador vale 0, así que la recta es vertical y no tiene pendiente (ni es función).",
          },
        ],
      },
    },
    {
      title: "Cuidado con el orden al restar",
      beats: 3,
      tutor: {
        say: ["Si empiezas por el segundo punto arriba, empieza también por el segundo punto abajo."],
        doubts: [
          {
            id: "orden",
            label: "¿Cambia m si invierto el orden en ambos?",
            message: "No: cambiar el orden arriba y abajo multiplica numerador y denominador por −1, dejando el cociente igual.",
          },
        ],
      },
    },
    {
      title: "Pendiente desde la ecuación",
      beats: 3,
      tutor: {
        say: ["Con la y despejada (y = mx + n), la pendiente es el coeficiente de x; si no está despejada, despéjala primero."],
        doubts: [
          {
            id: "despejar",
            label: "¿Cómo despejo y en 2x + 3y − 7 = 0?",
            message: "Pasa 2x y −7 al otro lado: 3y = −2x + 7, y divide entre 3: y = −(2/3)x + 7/3, así m = −2/3.",
          },
        ],
      },
    },
    {
      title: "Reto: traza 2x + 3y − 7 = 0",
      done: solved,
      tutor: {
        say: ["Busca dos puntos enteros que cumplan 2x + 3y = 7 y sitúa en ellos A y B."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba con x = −1 → y = 3: (−1, 3), con x = 2 → y = 1: (2, 1) o con x = 5 → y = −1: (5, −1).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-68"
      title="4. Pendiente con dos puntos y con la ecuación"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_PENDIENTE_PUNTOS_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula con dos puntos">Pendiente por dos puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si una recta pasa por <strong>(x₁, y₁)</strong> y <strong>(x₂, y₂)</strong>, su pendiente es:
                  </p>
                  <Formula tex="m = \dfrac{y_2 - y_1}{x_2 - x_1}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Por <strong>A(7, 4)</strong> y <strong>B(2, −5)</strong>:
                      <br />m = (−5 − 4) / (2 − 7) = (−9) / (−5) = <strong>9/5</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si <strong>x₁ = x₂</strong> (por ejemplo en x = 2), el denominador es 0: la recta es{" "}
                      <strong>vertical</strong> y no tiene pendiente.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Pendiente entre A(7, 4) y B(2, −5) frente a recta vertical"
                    xMin={-1}
                    xMax={8}
                    yMin={-6}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(2)} cy={plot.y(-5)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={2} y={-5} text="B(2, −5)" color={C.point} side={1} dy={-8} />
                        <circle cx={plot.x(7)} cy={plot.y(4)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={7} y={4} text="A(7, 4)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[7, 4]} slope={9 / 5} color={C.tangent} />
                            <path
                              d={`M ${plot.x(2)} ${plot.y(-5)} H ${plot.x(7)} V ${plot.y(4)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={4.5} y={-5} text="Δx = 5" color={C.secant} side={1} dy={16} />
                            <Tag plot={plot} x={7} y={-0.5} text="Δy = 9" color={C.secant} side={-1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(2)}
                              y1={plot.top}
                              x2={plot.x(2)}
                              y2={plot.bottom}
                              stroke={INK.red}
                              strokeDasharray="6 4"
                              strokeWidth={2.2}
                            />
                            <Tag plot={plot} x={2} y={4.5} text="x = 2 (sin m)" color={INK.red} side={1} dy={-8} />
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
              <PageHeading eyebrow="Ejemplo desarrollado · mismo sentido">Cuidado con el orden al restar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Calcula la pendiente de la recta que pasa por <strong>(3, 5)</strong> y <strong>(7, −2)</strong>:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="m = \dfrac{-2 - 5}{7 - 3} = -\dfrac{7}{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      En el otro orden (restando en ambos al revés): (5 − (−2)) / (3 − 7) = 7 / (−4) ={" "}
                      <strong>−7/4</strong>. El resultado no cambia si mantienes el orden.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Recta por (3, 5) y (7, −2) con pendiente −7/4"
                    xMin={0}
                    xMax={9}
                    yMin={-4}
                    yMax={7}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(3)} cy={plot.y(5)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={3} y={5} text="(3, 5)" color={C.curve} side={-1} dy={-10} />
                        <circle cx={plot.x(7)} cy={plot.y(-2)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={7} y={-2} text="(7, −2)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[3, 5]} slope={-7 / 4} color={INK.red} />
                            <path
                              d={`M ${plot.x(3)} ${plot.y(5)} H ${plot.x(7)} V ${plot.y(-2)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={5} y={5} text="+4" color={C.secant} side={1} dy={-10} />
                            <Tag plot={plot} x={7} y={1.5} text="−7" color={C.secant} side={1} dy={4} />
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
              <PageHeading eyebrow="Explicar · despejar y">Pendiente desde la ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con la <strong>y despejada</strong> (y = mx + n), la pendiente es el{" "}
                    <strong>coeficiente de x</strong>: en <strong>y = 3x + 5</strong>, m = 3.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x + 3y - 7 = 0 \;\Rightarrow\; y = -\dfrac{2}{3}x + \dfrac{7}{3} \quad (m = -\tfrac{2}{3})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4x - 5y + 2 = 0 \;\Rightarrow\; y = \dfrac{4}{5}x + \dfrac{2}{5} \quad (m = \tfrac{4}{5})" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Lectura de la pendiente desde ecuaciones generales despejadas"
                    xMin={-3}
                    xMax={6}
                    yMin={-3}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={3} color={C.muted} dashed={beat > 0} />
                        <Tag plot={plot} x={-1} y={2} text="y = 3x + 5" color={C.muted} side={-1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[-1, 3]} slope={-2 / 3} color={INK.red} />
                            <circle cx={plot.x(-1)} cy={plot.y(3)} r={5} fill={INK.red} />
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={2} y={1} text="2x + 3y − 7 = 0 (m = −2/3)" color={INK.red} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[2, 2]} slope={0.8} color={C.tangent} />
                            <Tag plot={plot} x={3} y={2.8} text="4x − 5y + 2 = 0 (m = 4/5)" color={C.tangent} side={-1} dy={18} />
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
        const lineCol = solved ? C.tangent : vertical ? INK.red : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: traza 2x + 3y − 7 = 0
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Despeja mentalmente <strong>y</strong> en <strong>2x + 3y − 7 = 0</strong> y traza la recta:
                </p>
                <Note tone="blue">
                  Arrastra <strong>A</strong> y <strong>B</strong> hasta dos puntos enteros distintos cuyas coordenadas
                  verifiquen <strong>2x + 3y − 7 = 0</strong> (y pendiente <strong>−2/3</strong>).
                </Note>
                <Formula tex={texTwoPointsFormula(state.ax, state.ay, state.bx, state.by)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: sitúa A y B sobre 2x + 3y − 7 = 0"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={RAMPA_SRC}
                          x={plot.left + 42}
                          y={plot.bottom - 24}
                          w={44}
                          h={30}
                          fallback={<RampaEscalonFallback x={plot.left + 42} y={plot.bottom - 24} />}
                        />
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
                            strokeWidth={2.4}
                            strokeDasharray="6 4"
                          />
                        )}
                        <Tag
                          plot={plot}
                          x={state.ax}
                          y={state.ay}
                          text={`A(${es(state.ax)}, ${es(state.ay)})`}
                          color={lineCol}
                          side={state.ax >= 5 ? -1 : 1}
                          dy={state.ay >= 5 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={solved ? C.tangent : C.point}
                          side={state.bx >= 5 ? -1 : 1}
                          dy={same ? 18 : state.by >= 5 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={lineCol}
                        step={29}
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
                        color={solved ? C.tangent : C.point}
                        step={29}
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
