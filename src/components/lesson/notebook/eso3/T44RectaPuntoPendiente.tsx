"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { RampaFallback } from "./T41ProporcionalidadMx";

const RAMPA_SRC = "/lesson/notebook/lineales-3eso/rampa-pendiente.png";

const X_MIN = -5;
const X_MAX = 5;
const Y_MIN = -3;
const Y_MAX = 8;

type State = { px: number; py: number; hx: number; hy: number; checked: boolean };
const INITIAL: State = { px: 0, py: 2, hx: 2, hy: 3, checked: false };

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

/** Validador puro del reto de punto-pendiente por (−3, 1) con m = 5/4. */
export function checkPuntoPendiente3Eso(px: number, py: number, hx: number, hy: number) {
  if (px !== -3 || py !== 1) {
    return {
      ok: false,
      message: `Has colocado P en (${es(px)}, ${es(py)}). Sitúa primero el punto de partida P en (−3, 1).`,
    };
  }
  if (hx === px && hy === py) {
    return {
      ok: false,
      message: "Separa el punto H de P para indicar la pendiente de la recta.",
    };
  }
  if (hx === px) {
    return {
      ok: false,
      message: "P y H están en la misma vertical: desplaza H hacia la derecha para formar pendiente 5/4.",
    };
  }
  const slope = (hy - py) / (hx - px);
  if (Math.abs(slope - 1.25) > 1e-6) {
    return {
      ok: false,
      message: `Desde (−3, 1) hasta H(${es(hx)}, ${es(hy)}) la pendiente es ${es(slope, 2)} en lugar de 5/4 (1,25). Avanza 4 en x y sube 5 en y.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: P(−3, 1) y H(${es(hx)}, ${es(hy)}) determinan la recta y = 1 + (5/4)(x + 3).`,
  };
}

function texPointSlope(px: number, py: number, hx: number, hy: number) {
  if (px === hx) return `x = ${es(px)}`;
  const m = (hy - py) / (hx - px);
  const mm = notebookNumber(m, 2);
  const xPart = px === 0 ? "x" : px > 0 ? `(x - ${px})` : `(x + ${Math.abs(px)})`;
  if (m === 0) return `y = ${py}`;
  const mStr = m === 1 ? "" : m === -1 ? "-" : mm.tex;
  if (py === 0) return `y = ${mStr}${xPart}`;
  return m < 0
    ? `y = ${py} - ${notebookNumber(Math.abs(m), 2).tex === "1" ? "" : notebookNumber(Math.abs(m), 2).tex}${xPart}`
    : `y = ${py} + ${mStr}${xPart}`;
}

export default function T44RectaPuntoPendiente() {
  const [state, setState] = useNotebookState("n3e-44", INITIAL, validate);
  const result = state.checked
    ? checkPuntoPendiente3Eso(state.px, state.py, state.hx, state.hy)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ecuación punto-pendiente",
      beats: 3,
      tutor: {
        say: ["Con un punto (x₀, y₀) y la pendiente m basta escribir y = y₀ + m(x − x₀)."],
        doubts: [
          {
            id: "origen-formula",
            label: "¿De dónde sale y = y₀ + m(x − x₀)?",
            message: "Desde x₀ hasta x avanzas (x − x₀), así que y sube m(x − x₀) desde la altura inicial y₀.",
          },
        ],
      },
    },
    {
      title: "Cuidado con el signo de x₀",
      beats: 3,
      tutor: {
        say: ["Como la fórmula resta x₀, si x₀ es negativo queda (x + |x₀|)."],
        doubts: [
          {
            id: "signo-x0",
            label: "¿Por qué aparece (x + 2) cuando x₀ = −2?",
            message: "Porque x − (−2) = x + 2: sustituir x = −2 debe anular el paréntesis y dejar y = y₀.",
          },
        ],
      },
    },
    {
      title: "De punto-pendiente a y = mx + n",
      beats: 3,
      tutor: {
        say: ["Abre el paréntesis multiplicando por m y agrupa los números para obtener y = mx + n."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Cómo paso una pendiente fraccionaria a explícita?",
            message: "Multiplica el número por la fracción y suma y₀ reduciendo a común denominador.",
          },
        ],
      },
    },
    {
      title: "Reto: recta por (−3, 1) con m = 5/4",
      done: solved,
      tutor: {
        say: ["Pon P en (−3, 1) y desplaza H aumentando x en 4 e y en 5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Desde P(−3, 1), suma 4 a x (−3 + 4 = 1) y 5 a y (1 + 5 = 6) para situar H en (1, 6).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-44"
      title="Recta conociendo un punto y la pendiente"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · punto + pendiente">Ecuación punto-pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si una recta pasa por <strong>(x₀, y₀)</strong> y tiene pendiente <strong>m</strong>, su ecuación
                    es:
                  </p>
                  <Formula tex="y = y_0 + m(x - x_0)" />
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplo: pasa por P(4, 3) con pendiente m = 2.</p>
                    <Formula tex="y = 3 + 2(x - 4)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al desarrollar el paréntesis queda la forma explícita:</p>
                    <Formula tex="y = 3 + 2x - 8 = 2x - 5" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta por (4, 3) con pendiente 2" xMin={-1} xMax={6} yMin={-6} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={RAMPA_SRC}
                          x={plot.left + 36}
                          y={plot.top + 24}
                          w={48}
                          h={32}
                          fallback={<RampaFallback x={plot.left + 36} y={plot.top + 24} />}
                        />
                        <circle cx={plot.x(4)} cy={plot.y(3)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={4} y={3} text="P(4, 3)" color={C.point} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[4, 3]} slope={2} color={C.curve} />
                            <path
                              d={`M ${plot.x(4)} ${plot.y(3)} H ${plot.x(5)} V ${plot.y(5)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={5} y={4} text="m = 2" color={C.secant} side={-1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(-5)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={-5} text="(0, −5)" color={C.tangent} side={1} dy={-8} />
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
              <PageHeading eyebrow="Explicar · abscisa negativa">Cuidado con el signo de x₀</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Como la fórmula lleva <strong>x − x₀</strong>, si x₀ es negativo cambia de signo dentro del
                    paréntesis:
                  </p>
                  <Note tone="red">
                    Para <strong>P(−2, 5)</strong> y pendiente <strong>m = −2/3</strong>, queda <strong>x − (−2) = x + 2</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = 5 - \dfrac{2}{3}(x + 2)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al avanzar 3 hacia la derecha, la recta baja 2:</p>
                    <Formula tex="y = -\dfrac{2}{3}x + \dfrac{11}{3}" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recta por (−2, 5) con pendiente −2/3" xMin={-4} xMax={4} yMin={-1} yMax={7}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(-2)} cy={plot.y(5)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={-2} y={5} text="P(−2, 5)" color={C.point} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(-2)} ${plot.y(5)} H ${plot.x(1)} V ${plot.y(3)}`}
                              fill="none"
                              stroke={INK.red}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={-0.5} y={5} text="+3" color={INK.red} side={1} dy={-8} />
                            <Tag plot={plot} x={1} y={4} text="−2" color={INK.red} side={1} dy={4} />
                            <circle cx={plot.x(1)} cy={plot.y(3)} r={5} fill={INK.red} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[-2, 5]} slope={-2 / 3} color={C.curve} />
                            <Tag plot={plot} x={2} y={7 / 3} text="(1, 3)" color={C.curve} side={-1} dy={16} />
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
              <PageHeading eyebrow="Explicar · simplificar la ecuación">De punto-pendiente a y = mx + n</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al quitar el paréntesis se obtiene directamente la ecuación explícita:</p>
                  <Formula tex="P(3, 7),\, m = 4:\quad y = 7 + 4(x - 3) = 4x - 5" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P(1, -1),\, m = -2:\quad y = -1 - 2(x - 1) = -2x + 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Comprueba siempre sustituyendo el punto inicial: para x = 1, −2 · 1 + 1 = −1.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Paso de punto-pendiente a y = mx + n" xMin={-2} xMax={5} yMin={-6} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[3, 7]} slope={4} color={C.curve} />
                        <circle cx={plot.x(3)} cy={plot.y(7)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={3} y={7} text="(3, 7)" color={C.curve} side={-1} dy={12} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[1, -1]} slope={-2} color={C.point} />
                            <circle cx={plot.x(1)} cy={plot.y(-1)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={1} y={-1} text="(1, −1)" color={C.point} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(1)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={1} text="(0, 1)" color={C.tangent} side={-1} dy={-10} />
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
              Recta por (−3, 1) con m = 5/4
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la recta de ecuación <strong>y = 1 + (5/4)(x + 3)</strong>:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>P</strong> al punto <strong>(−3, 1)</strong>.
                  <br />
                  2. Sitúa <strong>H</strong> en otro punto entero que fije pendiente <strong>5/4</strong> (avanza 4,
                  sube 5).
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
                  label="Reto: recta por (−3, 1) con pendiente 5/4"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {!same && slope !== null && (
                          <Line plot={plot} through={[state.px, state.py]} slope={slope} color={lineCol} dashed={!solved} />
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
                          dy={state.py >= 7 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.hx}
                          y={state.hy}
                          text={`H(${es(state.hx)}, ${es(state.hy)})`}
                          color={lineCol}
                          side={state.hx >= 3 ? -1 : 1}
                          dy={same ? 18 : state.hy >= 7 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P"
                        color={solved ? C.tangent : C.curve}
                        step={30}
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
                        step={30}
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
