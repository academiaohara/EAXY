"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const X_MIN = -1;
const X_MAX = 7;
const Y_MIN = -5;
const Y_MAX = 7;

export type CuadGeneralState = {
  vx: number;
  vy: number;
  ly: number;
  ry: number;
  checked: boolean;
};

export const INITIAL_GENERAL_4ESO: CuadGeneralState = {
  vx: 2,
  vy: 0,
  ly: 3,
  ry: 3,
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

const validate = (raw: unknown): CuadGeneralState => {
  const s = (raw ?? {}) as Partial<CuadGeneralState>;
  return {
    vx: clampInt(s.vx, INITIAL_GENERAL_4ESO.vx, 0, 6),
    vy: clampInt(s.vy, INITIAL_GENERAL_4ESO.vy, -4, 6),
    ly: clampInt(s.ly, INITIAL_GENERAL_4ESO.ly, -4, 6),
    ry: clampInt(s.ry, INITIAL_GENERAL_4ESO.ry, -4, 6),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de y = x² − 6x + 6: vértice V(3, −3) y simétricos L(1, 1) y R(5, 1). */
export function checkCuadGeneral4Eso(vx: number, vy: number, ly: number, ry: number) {
  if (vx !== 3) {
    return {
      ok: false,
      message: `La abscisa del vértice es x_v = −b / (2a) = 6 / 2 = 3, pero has situado V en x = ${es(vx)}.`,
    };
  }
  if (vy !== -3) {
    return {
      ok: false,
      message: `Con x_v = 3, la ordenada es y = 3² − 6 · 3 + 6 = −3, pero V está a altura ${es(vy)}.`,
    };
  }
  if (ly !== 1) {
    return {
      ok: false,
      message: `En x = 1, y = 1² − 6 · 1 + 6 = 1, pero has situado L en (1, ${es(ly)}).`,
    };
  }
  if (ry !== 1) {
    return {
      ok: false,
      message: `Por simetría respecto al eje x = 3, en x = 5 también es y = 1, pero has colocado R en (5, ${es(ry)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: V(3, −3) es el mínimo y los puntos simétricos L(1, 1) y R(5, 1) trazan y = x² − 6x + 6.",
  };
}

function texFromVertex(vx: number, vy: number, ry: number) {
  const dx = 5 - vx;
  const a = dx !== 0 ? (ry - vy) / (dx * dx) : 1;
  const aTex = a === 1 ? "" : a === -1 ? "-" : `${notebookNumber(a, 2).tex}`;
  const xPart = vx === 0 ? "x^2" : `(x - ${es(vx)})^2`;
  if (vy === 0) return `y = ${aTex}${xPart}`;
  return `y = ${aTex}${xPart} ${vy > 0 ? "+" : "-"} ${es(Math.abs(vy))}`;
}

export default function A74CuadGeneral() {
  const [state, setState] = useNotebookState("n4a-74", INITIAL_GENERAL_4ESO, validate);
  const result = state.checked
    ? checkCuadGeneral4Eso(state.vx, state.vy, state.ly, state.ry)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La función y = ax² + bx + c",
      beats: 3,
      tutor: {
        say: ["Toda función cuadrática y = ax² + bx + c (a ≠ 0) se representa con una parábola de eje vertical."],
        doubts: [
          {
            id: "anchura",
            label: "¿Qué cambia al variar a?",
            message: "El signo de a decide si el vértice es mínimo (a > 0) o máximo (a < 0), y |a| mide lo estilizada que es la curva.",
          },
        ],
      },
    },
    {
      title: "El vértice y la tabla simétrica",
      beats: 3,
      tutor: {
        say: ["Primero calculas el eje de simetría x_v = −b / (2a), luego y_v sustituyendo en la fórmula y completas la tabla a ambos lados."],
        doubts: [
          {
            id: "signo-b",
            label: "¿Por qué sale positivo en x² − 6x + 6?",
            message: "Porque b = −6 y la fórmula lleva un menos delante: x_v = −(−6) / (2 · 1) = 6 / 2 = 3.",
          },
        ],
      },
    },
    {
      title: "Máximos y vértices tangentes",
      beats: 3,
      tutor: {
        say: ["Con a < 0 el vértice es un máximo; cuando la parábola solo toca el eje X, su vértice tiene y_v = 0."],
        doubts: [
          {
            id: "maximo",
            label: "¿Cómo queda el vértice de y = −x² − 4x + 5?",
            message: "x_v = −(−4) / (2 · (−1)) = −2, y_v = −4 + 8 + 5 = 9. Como a = −1 < 0, (−2, 9) es un máximo.",
          },
        ],
      },
    },
    {
      title: "Reto: traza y = x² − 6x + 6",
      done: solved,
      tutor: {
        say: ["Sitúa el vértice V en (3, −3) y coloca L(1, 1) y R(5, 1) simétricos a ambos lados del eje."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "x_v = 6 / 2 = 3 y y(3) = 9 − 18 + 6 = −3. A distancia 2 del vértice, y(1) = 1 − 6 + 6 = 1 = y(5).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-74"
      title="2. Funciones cuadráticas"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_GENERAL_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explorar · forma general">La función y = ax² + bx + c</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Las funciones <strong>y = ax² + bx + c</strong> (a ≠ 0) se llaman <strong>cuadráticas</strong>. El
                    coeficiente <strong>a</strong> controla la orientación y la abertura:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>a &gt; 0</strong>: ramas hacia arriba, el vértice es un <strong>mínimo</strong> (como{" "}
                      <em>y = x² − 6x + 6</em>). Cuanto menor es |a| (<em>0,5x² + 2x − 4</em>), más abierta es la curva.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>a &lt; 0</strong>: ramas hacia abajo, el vértice es un <strong>máximo</strong> (como{" "}
                      <em>y = −x² − 4x + 5</em>).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación de parábolas según el signo y tamaño de a" xMin={-5} xMax={6} yMin={-6} yMax={10}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 6 * x + 6} color={C.curve} />
                        <Tag plot={plot} x={5} y={1} text="a = 1" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => 0.5 * x * x + 2 * x - 4} color={C.tangent} dashed />
                            <Tag plot={plot} x={-2} y={-6} text="a = 0,5" color={C.tangent} side={-1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => -x * x - 4 * x + 5} color={INK.red} />
                            <circle cx={plot.x(-2)} cy={plot.y(9)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={-2} y={9} text="a = −1 (máx)" color={INK.red} side={1} dy={4} />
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
              <PageHeading eyebrow="Demostrar · pasos y simetría">El vértice y la tabla simétrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para representar <strong>y = x² − 6x + 6</strong> empezamos por su eje de simetría:
                  </p>
                  <Formula tex="x_v = \dfrac{-b}{2a} = \dfrac{-(-6)}{2 \cdot 1} = 3" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Sustituimos x = 3: y_v = 3² − 6 · 3 + 6 = <strong>−3</strong>. El vértice es{" "}
                      <strong>V(3, −3)</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Tabla a ambos lados de x = 3: (2, −2) y (4, −2); (1, 1) y (5, 1).
                    </Note>
                    <Note tone="red">
                      Error frecuente: olvidar el signo menos de la fórmula cuando b &lt; 0 y escribir x_v = −3 en lugar de 3.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Vértice y puntos simétricos de y = x² − 6x + 6" xMin={0} xMax={6} yMin={-4} yMax={7}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(3)}
                          y1={plot.top}
                          x2={plot.x(3)}
                          y2={plot.bottom}
                          stroke={C.point}
                          strokeDasharray="5 4"
                          strokeWidth={1.8}
                        />
                        <Tag plot={plot} x={3} y={6} text="eje x = 3" color={C.point} side={1} dy={0} />
                        <Curve plot={plot} f={(x) => x * x - 6 * x + 6} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(3)} cy={plot.y(-3)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={3} y={-3} text="V(3, −3)" color={C.tangent} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={plot.x(2)} y1={plot.y(-2)} x2={plot.x(4)} y2={plot.y(-2)} stroke={C.secant} strokeDasharray="3 3" />
                            <line x1={plot.x(1)} y1={plot.y(1)} x2={plot.x(5)} y2={plot.y(1)} stroke={C.secant} strokeDasharray="3 3" />
                            <circle cx={plot.x(2)} cy={plot.y(-2)} r={4.5} fill={C.secant} />
                            <circle cx={plot.x(4)} cy={plot.y(-2)} r={4.5} fill={C.secant} />
                            <circle cx={plot.x(1)} cy={plot.y(1)} r={5} fill={C.point} />
                            <circle cx={plot.x(5)} cy={plot.y(1)} r={5} fill={C.point} />
                            <Tag plot={plot} x={1} y={1} text="(1, 1)" color={C.point} side={-1} dy={-8} />
                            <Tag plot={plot} x={5} y={1} text="(5, 1)" color={C.point} side={1} dy={-8} />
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
              <PageHeading eyebrow="Comparar · extremos y cortes">Máximos y vértices tangentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Aplicando la misma fórmula <strong>x_v = −b / (2a)</strong> distinguimos dos casos clave:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      <strong>y = −5x² + 10x − 3</strong>: x_v = −10 / (−10) = <strong>1</strong>, y_v = −5 + 10 − 3 ={" "}
                      <strong>2</strong>. Vértice <strong>(1, 2)</strong>, un <strong>máximo</strong> estrecho.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      <strong>y = x² + 4x + 4 = (x + 2)²</strong>: x_v = −4 / 2 = <strong>−2</strong>, y_v ={" "}
                      <strong>0</strong>. La parábola toca al eje X en un único punto, <strong>(−2, 0)</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Ejemplos de máximo en (1, 2) y vértice tangente en (−2, 0)" xMin={-5} xMax={4} yMin={-4} yMax={7}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => -5 * x * x + 10 * x - 3} color={C.point} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(1)} cy={plot.y(2)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={1} y={2} text="Máx (1, 2)" color={C.point} side={1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => x * x + 4 * x + 4} color={C.tangent} />
                            <circle cx={plot.x(-2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={-2} y={0} text="(−2, 0)" color={C.tangent} side={-1} dy={18} />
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

        const dx = 5 - state.vx;
        const aPreview = dx !== 0 ? (state.ry - state.vy) / (dx * dx) : 1;
        const curveColor = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: traza y = x² − 6x + 6
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la parábola <strong>y = x² − 6x + 6</strong> hallando su vértice y dos puntos simétricos:
                </p>
                <Note tone="blue">
                  1. Lleva el vértice <strong>V</strong> a (x_v, y_v).
                  <br />
                  2. Ajusta <strong>L</strong> en x = 1 y su simétrico <strong>R</strong> en x = 5.
                </Note>
                <Formula tex={texFromVertex(state.vx, state.vy, state.ry)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: traza y = x² − 6x + 6" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => {
                    const xStep = Math.abs(plot.x(1) - plot.x(0));
                    return (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(1)} y1={plot.top} x2={plot.x(1)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(5)} y1={plot.top} x2={plot.x(5)} y2={plot.bottom} stroke="#5856d61f" />
                        <line
                          x1={plot.x(state.vx)}
                          y1={plot.top}
                          x2={plot.x(state.vx)}
                          y2={plot.bottom}
                          stroke="#5856d633"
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
                          dy={state.vy <= -3 ? -12 : 16}
                        />
                        <Tag
                          plot={plot}
                          x={1}
                          y={state.ly}
                          text={`L(1, ${es(state.ly)})`}
                          color={solved ? C.tangent : C.point}
                          side={-1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={5}
                          y={state.ry}
                          text={`R(5, ${es(state.ry)})`}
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
                            vx: clampInt(plot.unx(mx), s.vx, 0, 6),
                            vy: nextY2D(s.vx, s.vy, mx, my, plot, xStep, -4, 6),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.ly)}
                        label="Punto izquierdo L en x = 1"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ly: clampInt(plot.uny(my), s.ly, -4, 6),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(5)}
                        y={plot.y(state.ry)}
                        label="Punto derecho R en x = 5"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            ry: clampInt(plot.uny(my), s.ry, -4, 6),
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
