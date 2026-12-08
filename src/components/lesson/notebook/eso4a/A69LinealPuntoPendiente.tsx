"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const X_MIN = -6;
const X_MAX = 6;
const Y_MIN = -1;
const Y_MAX = 9;

type State = { px: number; py: number; hx: number; hy: number; checked: boolean };
const INITIAL: State = { px: -2, py: 3, hx: 3, hy: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    px: Math.round(num(s.px, INITIAL.px, X_MIN, X_MAX)),
    py: Math.round(num(s.py, INITIAL.py, Y_MIN, Y_MAX)),
    hx: Math.round(num(s.hx, INITIAL.hx, X_MIN, X_MAX)),
    hy: Math.round(num(s.hy, INITIAL.hy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto punto-pendiente por P(−5, 7) con pendiente m = −3/5. */
export function checkPuntoPendiente4Eso(px: number, py: number, hx: number, hy: number) {
  if (px !== -5 || py !== 7) {
    return {
      ok: false,
      message: `Has situado P en (${es(px)}, ${es(py)}). Lleva primero el punto de partida P a (−5, 7).`,
    };
  }
  if (hx === px && hy === py) {
    return {
      ok: false,
      message: "Separa el asa H de P para fijar la pendiente de la recta.",
    };
  }
  if (hx === px) {
    return {
      ok: false,
      message: "P y H están en la misma vertical: desplaza H hacia la derecha para formar pendiente −3/5.",
    };
  }
  const slope = (hy - py) / (hx - px);
  if (Math.abs(slope + 0.6) > 1e-6) {
    return {
      ok: false,
      message: `Desde (−5, 7) hasta H(${es(hx)}, ${es(hy)}) la pendiente es ${es(slope, 2)} en lugar de −3/5 (−0,6). Avanza 5 en x y baja 3 en y.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: P(−5, 7) y H(${es(hx)}, ${es(hy)}) fijan la recta y = 7 − (3/5)(x + 5) = −(3/5)x + 4.`,
  };
}

function texPointSlope(px: number, py: number, hx: number, hy: number) {
  if (px === hx && py === hy) return String.raw`\text{Separa H de P}`;
  if (px === hx) return `x = ${px}`;
  const m = (hy - py) / (hx - px);
  const mm = notebookNumber(m, 2);
  const absMm = notebookNumber(Math.abs(m), 2);
  const xPart = px === 0 ? "x" : px > 0 ? `(x - ${px})` : `(x + ${Math.abs(px)})`;
  if (m === 0) return `y = ${py}`;
  const mStr = m === 1 ? "" : m === -1 ? "-" : mm.tex;
  const absMStr = Math.abs(m) === 1 ? "" : absMm.tex;
  if (py === 0) return `y = ${mStr}${xPart}`;
  return m < 0 ? `y = ${py} - ${absMStr}${xPart}` : `y = ${py} + ${mStr}${xPart}`;
}

export default function A69LinealPuntoPendiente() {
  const [state, setState] = useNotebookState("n4a-69", INITIAL, validate);
  const result = state.checked
    ? checkPuntoPendiente4Eso(state.px, state.py, state.hx, state.hy)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un punto y una pendiente bastan",
      beats: 3,
      tutor: {
        say: ["Con un punto (x₀, y₀) y la pendiente m, la ecuación es y = y₀ + m(x − x₀)."],
        doubts: [
          {
            id: "por-que-p",
            label: "¿Por qué pasa por P(x₀, y₀)?",
            message: "Al sustituir x = x₀, el paréntesis (x − x₀) vale 0 y queda y = y₀.",
          },
          {
            id: "por-que-m",
            label: "¿Por qué la pendiente es m?",
            message: "Al desarrollar el paréntesis, el coeficiente que multiplica a x es exactamente m.",
          },
        ],
      },
    },
    {
      title: "Desde dos puntos da igual cuál elijas",
      beats: 3,
      tutor: {
        say: ["Calcula primero m con los dos puntos y aplica la fórmula con cualquiera de ellos: sale la misma recta."],
        doubts: [
          {
            id: "cualquier-punto",
            label: "¿Seguro que da igual usar (−2, 7) o (4, 5)?",
            message: "Sí: ambos conducen exactamente a y = −(1/3)x + 19/3 porque están sobre la misma recta.",
          },
        ],
      },
    },
    {
      title: "Cortes con Y y signos negativos",
      beats: 3,
      tutor: {
        say: ["Si el punto está en el eje Y, x₀ = 0 y n = y₀ sin cálculos; si x₀ < 0, (x − x₀) pasa a suma."],
        doubts: [
          {
            id: "signos",
            label: "¿Cómo paso y = −5 + (4/9)(x + 3) a explícita?",
            message: "Multiplica (4/9)·3 = 4/3 y súmalo a −5 = −15/3: queda n = −11/3.",
          },
        ],
      },
    },
    {
      title: "Reto: recta por (−5, 7) con m = −3/5",
      done: solved,
      tutor: {
        say: ["Lleva P a (−5, 7) y sitúa H avanzando 5 en x y bajando 3 en y."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Desde (−5, 7), al avanzar 5 llegas a x = 0 y al bajar 3 quedas en y = 4: H = (0, 4) o (5, 1).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-69"
      title="Ecuación punto-pendiente"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula general">Un punto y una pendiente bastan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La recta que pasa por <strong>P(x₀, y₀)</strong> con pendiente <strong>m</strong> tiene ecuación:
                  </p>
                  <Formula tex="y = y_0 + m\,(x - x_0)" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Por <strong>P(−5, 7)</strong> con <strong>m = −3/5</strong>, como x − (−5) = x + 5:
                    </p>
                    <Formula tex="y = 7 - \dfrac{3}{5}(x + 5)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al desarrollar el paréntesis queda en forma explícita:</p>
                    <Formula tex="y = 7 - \dfrac{3}{5}x - 3 = -\dfrac{3}{5}x + 4" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta por (−5, 7) con pendiente −3/5" xMin={-7} xMax={4} yMin={-1} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(-5)} cy={plot.y(7)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={-5} y={7} text="P(−5, 7)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(-5)} ${plot.y(7)} H ${plot.x(0)} V ${plot.y(4)}`}
                              fill="none"
                              stroke={INK.red}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={-2.5} y={7} text="+5" color={INK.red} side={1} dy={-8} />
                            <Tag plot={plot} x={0} y={5.5} text="−3" color={INK.red} side={1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[-5, 7]} slope={-0.6} color={C.curve} />
                            <circle cx={plot.x(0)} cy={plot.y(4)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={4} text="(0, 4)" color={C.tangent} side={-1} dy={16} />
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
              <PageHeading eyebrow="Explicar · dos puntos">Desde dos puntos da igual cuál elijas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para la recta por <strong>A(−2, 7)</strong> y <strong>B(4, 5)</strong>, hallamos primero la pendiente:
                  </p>
                  <Formula tex="m = \dfrac{5 - 7}{4 - (-2)} = \dfrac{-2}{6} = -\dfrac{1}{3}" />
                  <Reveal at={1} beat={beat}>
                    <p>Con el punto A(−2, 7):</p>
                    <Formula tex="y = 7 - \dfrac{1}{3}(x + 2) = -\dfrac{1}{3}x + \dfrac{19}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con el punto B(4, 5):</p>
                    <Formula tex="y = 5 - \dfrac{1}{3}(x - 4) = -\dfrac{1}{3}x + \dfrac{19}{3}" />
                    <Note tone="green">¡Coinciden! Puedes usar cualquiera de los dos puntos.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta por (−2, 7) y (4, 5)" xMin={-4} xMax={6} yMin={1} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(-2)} cy={plot.y(7)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={-2} y={7} text="A(−2, 7)" color={C.point} side={1} dy={-10} />
                        <circle cx={plot.x(4)} cy={plot.y(5)} r={5.5} fill={C.secant} />
                        <Tag plot={plot} x={4} y={5} text="B(4, 5)" color={C.secant} side={-1} dy={18} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(-2)} ${plot.y(7)} H ${plot.x(4)} V ${plot.y(5)}`}
                              fill="none"
                              stroke={INK.red}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={1} y={7} text="+6" color={INK.red} side={1} dy={-8} />
                            <Tag plot={plot} x={4} y={6} text="−2" color={INK.red} side={1} dy={4} />
                            <Line plot={plot} through={[-2, 7]} slope={-1 / 3} color={C.curve} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(19 / 3)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={19 / 3} text="(0; 19/3)" color={C.tangent} side={-1} dy={18} />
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
              <PageHeading eyebrow="Explicar · eje Y y fracciones">Cortes con Y y signos negativos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si el punto está en el eje Y, como <strong>(0, −3)</strong> con <strong>m = 4</strong>, se lee
                    directamente:
                  </p>
                  <Formula tex="y = -3 + 4(x - 0) = 4x - 3" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si pasa por <strong>(−3, −5)</strong> con <strong>m = 4/9</strong>:
                    </p>
                    <Formula tex="y = -5 + \dfrac{4}{9}(x + 3) = \dfrac{4}{9}x - \dfrac{11}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Cuidado con el orden: <strong>y₀</strong> va fuera y <strong>x₀</strong> resta a x dentro del
                      paréntesis. No intercambies <strong>m</strong> y <strong>n</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas por (0, −3) y (−3, −5)" xMin={-5} xMax={7} yMin={-6} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, -3]} slope={4} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(-3)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={0} y={-3} text="(0, −3)" color={C.curve} side={1} dy={14} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[-3, -5]} slope={4 / 9} color={C.tangent} />
                            <path
                              d={`M ${plot.x(-3)} ${plot.y(-5)} H ${plot.x(6)} V ${plot.y(-1)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <circle cx={plot.x(-3)} cy={plot.y(-5)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={-3} y={-5} text="(−3, −5)" color={C.tangent} side={1} dy={-10} />
                            <circle cx={plot.x(6)} cy={plot.y(-1)} r={4.5} fill={C.tangent} />
                            <Tag plot={plot} x={6} y={-1} text="(6, −1)" color={C.tangent} side={-1} dy={-10} />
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

        const same = state.px === state.hx && state.py === state.hy;
        const vertical = !same && state.px === state.hx;
        const slope = state.px === state.hx ? null : (state.hy - state.py) / (state.hx - state.px);
        const lineCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Recta por (−5, 7) con m = −3/5
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la recta de ecuación <strong>y = 7 − (3/5)(x + 5)</strong>:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>P</strong> a <strong>(−5, 7)</strong>.
                  <br />
                  2. Sitúa <strong>H</strong> en otro punto entero que marque pendiente <strong>−3/5</strong> (avanza 5,
                  baja 3).
                </Note>
                <Formula tex={texPointSlope(state.px, state.py, state.hx, state.hy)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: recta por (−5, 7) con pendiente −3/5"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {!same && slope !== null && (
                          <Line
                            plot={plot}
                            through={[state.px, state.py]}
                            slope={slope}
                            color={lineCol}
                            dashed={!solved}
                          />
                        )}
                        {vertical && (
                          <line
                            x1={plot.x(state.px)}
                            y1={plot.top}
                            x2={plot.x(state.px)}
                            y2={plot.bottom}
                            stroke={INK.red}
                            strokeWidth={2.5}
                            strokeDasharray="7 5"
                          />
                        )}
                        {!same && (
                          <path
                            d={`M ${plot.x(state.px)} ${plot.y(state.py)} H ${plot.x(state.hx)} V ${plot.y(state.hy)}`}
                            fill="none"
                            stroke={lineCol}
                            strokeDasharray="4 4"
                            strokeWidth={1.8}
                          />
                        )}
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`P(${es(state.px)}, ${es(state.py)})`}
                          color={solved ? C.tangent : C.curve}
                          side={state.px >= 3 ? -1 : 1}
                          dy={state.py >= 8 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.hx}
                          y={state.hy}
                          text={`H(${es(state.hx)}, ${es(state.hy)})`}
                          color={lineCol}
                          side={state.hx >= 3 ? -1 : 1}
                          dy={same ? 18 : state.hy >= 8 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P"
                        color={solved ? C.tangent : C.curve}
                        step={26}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            py: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.hx)}
                        y={plot.y(state.hy)}
                        label="Asa de pendiente H"
                        color={lineCol}
                        step={26}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            hx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            hy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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
