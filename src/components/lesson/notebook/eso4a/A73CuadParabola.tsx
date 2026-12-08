"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { useTween } from "../tween";

const X_MIN = -4;
const X_MAX = 4;
const Y_MIN = -6;
const Y_MAX = 7;

export type CuadParabolaState = {
  vx: number;
  vy: number;
  ax: number;
  ay: number;
  bx: number;
  by: number;
  checked: boolean;
};

export const INITIAL_PARABOLA_4ESO: CuadParabolaState = {
  vx: 0,
  vy: 2,
  ax: -1,
  ay: 3,
  bx: 1,
  by: 3,
  checked: false,
};

const clampInt = (v: unknown, fb: number, lo: number, hi: number) =>
  Math.round(num(v, fb, lo, hi));

const nextY2D = (
  curX: number,
  curY: number,
  mx: number,
  my: number,
  plot: Plot,
  xStep: number,
  lo: number,
  hi: number,
) => {
  const dy = my - plot.y(curY);
  if (Math.abs(mx - plot.x(curX)) < 0.5 && Math.abs(Math.abs(dy) - xStep) < 0.5) {
    return clampInt(curY + (dy < 0 ? 1 : -1), curY, lo, hi);
  }
  return clampInt(plot.uny(my), curY, lo, hi);
};

const validate = (raw: unknown): CuadParabolaState => {
  const s = (raw ?? {}) as Partial<CuadParabolaState>;
  return {
    vx: clampInt(s.vx, INITIAL_PARABOLA_4ESO.vx, -3, 3),
    vy: clampInt(s.vy, INITIAL_PARABOLA_4ESO.vy, -5, 6),
    ax: clampInt(s.ax, INITIAL_PARABOLA_4ESO.ax, -3, -1),
    ay: clampInt(s.ay, INITIAL_PARABOLA_4ESO.ay, -5, 6),
    bx: clampInt(s.bx, INITIAL_PARABOLA_4ESO.bx, 1, 3),
    by: clampInt(s.by, INITIAL_PARABOLA_4ESO.by, -5, 6),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de y = x² − 4: vértice V(0, −4) y cortes A(−2, 0), B(2, 0). */
export function checkCuadParabola4Eso(
  vx: number,
  vy: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
) {
  if (vx !== 0 || vy !== -4) {
    return {
      ok: false,
      message: `El vértice de y = x² − 4 está en (0, −4) porque la parábola y = x² baja 4 unidades, pero has colocado V en (${es(vx)}, ${es(vy)}).`,
    };
  }
  if (ax !== -2 || ay !== 0) {
    return {
      ok: false,
      message: `Al resolver x² − 4 = 0 resulta x = −2 y x = 2. Sitúa el corte izquierdo A en (−2, 0), no en (${es(ax)}, ${es(ay)}).`,
    };
  }
  if (bx !== 2 || by !== 0) {
    return {
      ok: false,
      message: `El corte positivo con el eje X es B(2, 0), pero has situado B en (${es(bx)}, ${es(by)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: vértice V(0, −4) y cortes simétricos A(−2, 0) y B(2, 0) trazan y = x² − 4 con recorrido [−4, +∞).",
  };
}

function texShifted(vx: number, vy: number, a: number) {
  const aTex = a === 1 ? "" : a === -1 ? "-" : `${notebookNumber(a, 2).tex}`;
  const xTerm =
    vx === 0 ? "x^2" : vx > 0 ? `(x - ${es(vx)})^2` : `(x + ${es(Math.abs(vx))})^2`;
  if (vy === 0) return `y = ${aTex}${xTerm}`;
  return `y = ${aTex}${xTerm} ${vy > 0 ? "+" : "-"} ${es(Math.abs(vy))}`;
}

function ParabolaBasicaGraph({ beat }: { beat: number }) {
  const halfSpan = useTween(beat >= 2 ? 3.2 : beat === 1 ? 2.2 : 1.1, beat);
  return (
    <CartesianPlane label="La parábola y = x² y sus puntos simétricos" xMin={-4} xMax={4} yMin={-1} yMax={10}>
      {(plot) => (
        <g pointerEvents="none">
          <Curve plot={plot} f={(x) => (Math.abs(x) <= halfSpan ? x * x : NaN)} color={C.curve} />
          <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
          <Tag plot={plot} x={0} y={0} text="V(0, 0)" color={C.tangent} side={1} dy={16} />
          {beat >= 1 && (
            <>
              <line
                x1={plot.x(-2)}
                y1={plot.y(4)}
                x2={plot.x(2)}
                y2={plot.y(4)}
                stroke={C.point}
                strokeDasharray="4 4"
                strokeWidth={1.8}
              />
              <circle cx={plot.x(-2)} cy={plot.y(4)} r={5} fill={C.point} />
              <circle cx={plot.x(2)} cy={plot.y(4)} r={5} fill={C.point} />
              <Tag plot={plot} x={-2} y={4} text="(−2, 4)" color={C.point} side={-1} dy={-8} />
              <Tag plot={plot} x={2} y={4} text="(2, 4)" color={C.point} side={1} dy={-8} />
            </>
          )}
          {beat >= 2 && (
            <>
              <line
                x1={plot.x(-3)}
                y1={plot.y(9)}
                x2={plot.x(3)}
                y2={plot.y(9)}
                stroke={C.secant}
                strokeDasharray="4 4"
                strokeWidth={1.6}
              />
              <circle cx={plot.x(-3)} cy={plot.y(9)} r={5} fill={C.secant} />
              <circle cx={plot.x(3)} cy={plot.y(9)} r={5} fill={C.secant} />
              <Tag plot={plot} x={-3} y={9} text="(−3, 9)" color={C.secant} side={1} dy={14} />
              <Tag plot={plot} x={3} y={9} text="(3, 9)" color={C.secant} side={-1} dy={14} />
            </>
          )}
        </g>
      )}
    </CartesianPlane>
  );
}

export default function A73CuadParabola() {
  const [state, setState] = useNotebookState("n4a-73", INITIAL_PARABOLA_4ESO, validate);
  const result = state.checked
    ? checkCuadParabola4Eso(state.vx, state.vy, state.ax, state.ay, state.bx, state.by)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La función y = x² y su simetría",
      beats: 3,
      tutor: {
        say: ["En y = x², los valores opuestos de x dan el mismo y porque (−x)² = x²: la gráfica es simétrica respecto al eje Y."],
        doubts: [
          {
            id: "minimo",
            label: "¿Por qué (0, 0) es el vértice?",
            message: "Un cuadrado nunca es negativo y vale 0 solo en x = 0: por eso (0, 0) es el punto más bajo (mínimo) y el recorrido es [0, +∞).",
          },
        ],
      },
    },
    {
      title: "Traslaciones verticales: y = x² + c",
      beats: 3,
      tutor: {
        say: ["Sumar o restar un número c a x² sube o baja la parábola sin cambiar su forma ni su eje."],
        doubts: [
          {
            id: "cortes-x",
            label: "¿Cómo se hallan los cortes de y = x² − 4?",
            message: "Haces y = 0: x² − 4 = 0 ⇒ x² = 4 ⇒ x = −2 y x = 2. El vértice está en (0, −4) y el recorrido es [−4, +∞).",
          },
        ],
      },
    },
    {
      title: "Estirar, invertir y desplazar",
      beats: 3,
      tutor: {
        say: ["En y = ax², si a < 0 la parábola se invierte; en y = (x − 3)² el vértice se desplaza a (3, 0)."],
        doubts: [
          {
            id: "signo-parentesis",
            label: "¿Por qué y = (x − 3)² va a la derecha?",
            message: "Porque el cuadrado se anula cuando x − 3 = 0, es decir, en x = 3 (no en x = −3).",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = x² − 4",
      done: solved,
      tutor: {
        say: ["Lleva el vértice V a (0, −4) y coloca los dos cortes con el eje X en A(−2, 0) y B(2, 0)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Restar 4 a x² baja el vértice de (0, 0) a (0, −4). Para y = 0, resuelve x² = 4: x = −2 y x = 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-73"
      title="1. La parábola y = x²"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_PARABOLA_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explorar · parábola básica">La función y = x² y su simetría</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al elevar cada número al cuadrado obtenemos una curva en forma de copa llamada{" "}
                    <strong>parábola</strong>:
                  </p>
                  <Formula tex="f(-4) = (-4)^2 = 16 = f(4)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Valores opuestos de <strong>x</strong> tienen la misma imagen: es{" "}
                      <strong>simétrica respecto al eje Y</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Dominio <strong>ℝ</strong>, continua y con <strong>vértice (0, 0)</strong> (mínimo). Recorrido{" "}
                      <strong>[0, +∞)</strong>: decrece para x &lt; 0 y crece para x &gt; 0.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <ParabolaBasicaGraph beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Comparar · traslación vertical">Traslaciones verticales: y = x² + c</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Sumar una constante <strong>c</strong> a x² desplaza la parábola en vertical sin cambiar su abertura:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>y = x² + 3</strong> sube 3 unidades: vértice en <strong>(0, 3)</strong>, recorrido{" "}
                      <strong>[3, +∞)</strong> y no corta al eje X.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      <strong>y = x² − 4</strong> baja 4 unidades: vértice <strong>(0, −4)</strong>, recorrido{" "}
                      <strong>[−4, +∞)</strong> y corta al eje X en <strong>x = −2</strong> y <strong>x = 2</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación de y = x², y = x² + 3 e y = x² − 4" xMin={-4} xMax={4} yMin={-5} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x} color={C.muted} width={2} dashed />
                        <Tag plot={plot} x={2.4} y={5.8} text="y = x²" color={C.muted} side={1} dy={4} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => x * x + 3} color={C.curve} />
                            <circle cx={plot.x(0)} cy={plot.y(3)} r={5.5} fill={C.curve} />
                            <Tag plot={plot} x={0} y={3} text="(0, 3)" color={C.curve} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => x * x - 4} color={C.tangent} />
                            <circle cx={plot.x(0)} cy={plot.y(-4)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(-2)} cy={plot.y(0)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(2)} cy={plot.y(0)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={-4} text="(0, −4)" color={C.tangent} side={1} dy={14} />
                            <Tag plot={plot} x={-2} y={0} text="(−2, 0)" color={C.tangent} side={-1} dy={-10} />
                            <Tag plot={plot} x={2} y={0} text="(2, 0)" color={C.tangent} side={1} dy={-10} />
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
              <PageHeading eyebrow="Comparar · abertura, signo y paréntesis">Estirar, invertir y desplazar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El coeficiente <strong>a</strong> en <strong>y = ax²</strong> cambia la abertura y el sentido: si{" "}
                    <strong>a &lt; 0</strong>, las ramas miran hacia abajo.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      En <strong>y = −x²</strong> el vértice (0, 0) pasa a ser un <strong>máximo</strong> y el recorrido es{" "}
                      <strong>(−∞, 0]</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Cuidado con el paréntesis: <strong>y = (x − 3)²</strong> se anula en <strong>x = 3</strong>, así que
                      su vértice es <strong>(3, 0)</strong> (a la derecha), no (−3, 0).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Inversión y = −x² y traslación horizontal y = (x − 3)²" xMin={-3} xMax={6} yMin={-6} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x} color={C.muted} width={2} dashed />
                        <Tag plot={plot} x={-2.2} y={4.8} text="y = x²" color={C.muted} side={-1} dy={0} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => -x * x} color={INK.red} />
                            <Tag plot={plot} x={-2} y={-4} text="y = −x²" color={INK.red} side={-1} dy={6} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x - 3) * (x - 3)} color={C.point} />
                            <circle cx={plot.x(3)} cy={plot.y(0)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={3} y={0} text="V(3, 0)" color={C.point} side={1} dy={16} />
                            <Tag plot={plot} x={5} y={4} text="y = (x − 3)²" color={C.point} side={-1} dy={-8} />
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

        const dx = state.bx - state.vx;
        const aPreview = dx !== 0 ? (state.by - state.vy) / (dx * dx) : 1;
        const curveColor = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: construye y = x² − 4
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la parábola <strong>y = x² − 4</strong> situando sus tres puntos clave:
                </p>
                <Note tone="blue">
                  1. Lleva el vértice <strong>V</strong> a su altura mínima.
                  <br />
                  2. Coloca los cortes con el eje X: <strong>A</strong> a la izquierda y <strong>B</strong> a la derecha.
                </Note>
                <Formula tex={texShifted(state.vx, state.vy, aPreview)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye y = x² − 4" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => {
                    const xStep = Math.abs(plot.x(1) - plot.x(0));
                    return (
                    <>
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(state.vx)}
                          y1={plot.top}
                          x2={plot.x(state.vx)}
                          y2={plot.bottom}
                          stroke="#5856d626"
                          strokeDasharray="4 4"
                        />
                        <Curve
                          plot={plot}
                          f={(x) => aPreview * (x - state.vx) * (x - state.vx) + state.vy}
                          color={curveColor}
                          dashed={!solved}
                        />
                        <Tag
                          plot={plot}
                          x={state.vx}
                          y={state.vy}
                          text={`V(${es(state.vx)}, ${es(state.vy)})`}
                          color={curveColor}
                          side={1}
                          dy={state.vy <= -4 ? -12 : 16}
                        />
                        <Tag
                          plot={plot}
                          x={state.ax}
                          y={state.ay}
                          text={`A(${es(state.ax)}, ${es(state.ay)})`}
                          color={solved ? C.tangent : C.point}
                          side={-1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={solved ? C.tangent : C.secant}
                          side={1}
                          dy={-10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.vx)}
                        y={plot.y(state.vy)}
                        label="Vértice V"
                        color={curveColor}
                        step={xStep}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            vx: clampInt(plot.unx(mx), s.vx, -3, 3),
                            vy: nextY2D(s.vx, s.vy, mx, my, plot, xStep, -5, 6),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Corte izquierdo A"
                        color={solved ? C.tangent : C.point}
                        step={xStep}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            ax: clampInt(plot.unx(mx), s.ax, -3, -1),
                            ay: nextY2D(s.ax, s.ay, mx, my, plot, xStep, -5, 6),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Corte derecho B"
                        color={solved ? C.tangent : C.secant}
                        step={xStep}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            bx: clampInt(plot.unx(mx), s.bx, 1, 3),
                            by: nextY2D(s.bx, s.by, mx, my, plot, xStep, -5, 6),
                            checked: false,
                          }))
                        }
                      />
                    </>
                    );
                  }}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
