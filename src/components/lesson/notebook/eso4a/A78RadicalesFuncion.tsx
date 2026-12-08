"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const H_MIN = -3;
const H_MAX = 2;
const K_MIN = -2;
const K_MAX = 5;
const Y_MIN = -2;
const Y_MAX = 6;

const snapInt = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, Math.round(v)));

export type RadicalState = {
  h: number;
  k: number;
  py: number;
  qy: number;
  checked: boolean;
};

export const INITIAL_RADICAL_4ESO: RadicalState = {
  h: 1,
  k: -1,
  py: 1,
  qy: 2,
  checked: false,
};

const validate = (raw: unknown): RadicalState => {
  const s = (raw ?? {}) as Partial<RadicalState>;
  return {
    h: snapInt(num(s.h, INITIAL_RADICAL_4ESO.h, H_MIN, H_MAX), H_MIN, H_MAX),
    k: snapInt(num(s.k, INITIAL_RADICAL_4ESO.k, K_MIN, K_MAX), K_MIN, K_MAX),
    py: snapInt(num(s.py, INITIAL_RADICAL_4ESO.py, Y_MIN, Y_MAX), Y_MIN, Y_MAX),
    qy: snapInt(num(s.qy, INITIAL_RADICAL_4ESO.qy, Y_MIN, Y_MAX), Y_MIN, Y_MAX),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de función radical y = √(x + 1) + 1:
 * - origen A(h, k) = (−1, 1);
 * - punto P(3, py) con py = √4 + 1 = 3;
 * - punto Q(8, qy) con qy = √9 + 1 = 4.
 */
export function checkRadical4Eso(h: number, k: number, py: number, qy: number) {
  if (h !== -1) {
    return {
      ok: false,
      message: `El radicando x + 1 se anula en x = −1 (dominio [−1, +∞)), pero has colocado A en x = ${es(h)}.`,
    };
  }
  if (k !== 1) {
    return {
      ok: false,
      message: `Como √(x + 1) ≥ 0, el mínimo de y = √(x + 1) + 1 es 1, no ${es(k)}.`,
    };
  }
  if (py !== 3) {
    return {
      ok: false,
      message: `En x = 3 vale √(3 + 1) + 1 = 2 + 1 = 3, pero P está en (3, ${es(py)}).`,
    };
  }
  if (qy !== 4) {
    return {
      ok: false,
      message: `En x = 8 vale √(8 + 1) + 1 = 3 + 1 = 4, pero Q está en (8, ${es(qy)}).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: y = √(x + 1) + 1 arranca en A(−1, 1) y pasa por P(3, 3) y Q(8, 4).",
  };
}

function texShiftedRadical(a: number, h: number, k: number) {
  const rad = h === 0 ? "x" : h > 0 ? `x - ${tx(h)}` : `x + ${tx(-h)}`;
  const coef = Math.abs(a - 1) < 1e-6 ? "" : `${tx(a, 2)}`;
  const shift = k === 0 ? "" : k > 0 ? ` + ${tx(k)}` : ` - ${tx(-k)}`;
  return `y = ${coef}\\sqrt{${rad}}${shift}`;
}

export default function A78RadicalesFuncion() {
  const [state, setState] = useNotebookState("n4a-78", INITIAL_RADICAL_4ESO, validate);
  const result = state.checked
    ? checkRadical4Eso(state.h, state.k, state.py, state.qy)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "y = √x, media parábola",
      beats: 3,
      tutor: {
        say: ["y = √x e y = −√x son las dos mitades de la parábola x = y² girada sobre el eje X."],
        doubts: [
          {
            id: "dominio",
            label: "¿Por qué el dominio de √x es [0, +∞)?",
            message: "Porque ningún número real al cuadrado es negativo: dentro de la raíz cuadrada hace falta x ≥ 0.",
          },
        ],
      },
    },
    {
      title: "Desplazamientos y reflexión",
      beats: 3,
      tutor: {
        say: ["La curva arranca donde el radicando se hace cero: x − h = 0. Si el signo de x cambia, se refleja hacia la izquierda."],
        doubts: [
          {
            id: "reflejada",
            label: "¿Por qué en y = 2√(−x) sí podemos poner x = −4?",
            message: "Porque entonces el radicando vale −(−4) = 4 ≥ 0, y 2√4 = 4. Su dominio es (−∞, 0].",
          },
        ],
      },
    },
    {
      title: "Elegir valores exactos para tabular",
      beats: 3,
      tutor: {
        say: ["Elige x para que el radicando sea un cuadrado perfecto (0, 1, 4, 9, 16) y obtener puntos exactos."],
        doubts: [
          {
            id: "tabla",
            label: "¿De dónde salen x = −1, 0, 3, 8, 15 en y = √(x + 1)?",
            message: "De igualar x + 1 a 0, 1, 4, 9 y 16: así √(x + 1) da exactamente 0, 1, 2, 3 y 4.",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = √(x + 1) + 1",
      done: solved,
      tutor: {
        say: ["Lleva el origen A a (−1, 1) y ajusta P (en x = 3) y Q (en x = 8) con raíces exactas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El radicando x + 1 vale 0 en x = −1, donde y = 0 + 1 = 1. En x = 3 da √4 + 1 = 3 y en x = 8 da √9 + 1 = 4.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-78"
      title="6. Funciones radicales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_RADICAL_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · definición y dominio">y = √x, media parábola</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Despejando x en <strong>x = y²</strong> se obtienen <strong>y = √x</strong> e{" "}
                    <strong>y = −√x</strong>: dos mitades de parábola con el eje sobre el eje X.
                  </p>
                  <Formula tex="\text{Dominio de } y = \sqrt{x}:\quad [0, +\infty)" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>Radicando ≥ 0:</strong> para x &lt; 0 no hay raíz real. Con{" "}
                      <strong>y = √x + 2</strong>, en x = 9 resulta √9 + 2 = <strong>5</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      La rama inferior <strong>y = −√x</strong> completa la parábola horizontal y recorre{" "}
                      <strong>(−∞, 0]</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Gráfica de y = √x y su rama simétrica y = −√x"
                    xMin={-2}
                    xMax={10}
                    yMin={-4}
                    yMax={5}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x >= 0 ? Math.sqrt(x) : NaN)} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.ink} />
                        <circle cx={plot.x(1)} cy={plot.y(1)} r={4.5} fill={C.curve} />
                        <circle cx={plot.x(4)} cy={plot.y(2)} r={4.5} fill={C.curve} />
                        <circle cx={plot.x(9)} cy={plot.y(3)} r={5} fill={C.curve} />
                        <Tag plot={plot} x={4} y={2} text="(4, 2)" color={C.curve} side={-1} dy={-10} />
                        <Tag plot={plot} x={9} y={3} text="(9, 3)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <Tag plot={plot} x={-1} y={2} text="x < 0: ∄" color={INK.red} side={1} dy={0} />
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(x) => (x >= 0 ? -Math.sqrt(x) : NaN)}
                              color={C.point}
                              dashed
                            />
                            <Tag plot={plot} x={6} y={-2.45} text="y = −√x" color={C.point} side={1} dy={16} />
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
              <PageHeading eyebrow="Explicar · traslaciones y signo interior">Desplazamientos y reflexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La gráfica arranca en el punto donde el radicando vale <strong>0</strong>:
                  </p>
                  <Note tone="blue">
                    <strong>y = √(x − 4):</strong> x − 4 ≥ 0 ⇒ dominio <strong>[4, +∞)</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>y = √(x + 2):</strong> dominio <strong>[−2, +∞)</strong>.
                      <br />
                      <strong>y = √x + 2:</strong> sube 2 unidades ⇒ recorrido <strong>[2, +∞)</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>y = 2√(−x):</strong> reflejada a la izquierda, dominio <strong>(−∞, 0]</strong>. Para{" "}
                      <strong>x = −4</strong>: 2√4 = <strong>4</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Desplazamientos de la función raíz cuadrada"
                    xMin={-6}
                    xMax={10}
                    yMin={-1}
                    yMax={6}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x >= 4 ? Math.sqrt(x - 4) : NaN)} color={C.curve} />
                        <circle cx={plot.x(4)} cy={plot.y(0)} r={5} fill={C.curve} />
                        <Tag plot={plot} x={4} y={0} text="√(x − 4)" color={C.curve} side={1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= -2 ? Math.sqrt(x + 2) : NaN)} color={C.tangent} />
                            <circle cx={plot.x(-2)} cy={plot.y(0)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={-2} y={0} text="√(x + 2)" color={C.tangent} side={-1} dy={-12} />
                            <Curve plot={plot} f={(x) => (x >= 0 ? Math.sqrt(x) + 2 : NaN)} color={C.secant} dashed />
                            <Tag plot={plot} x={7} y={4.65} text="√x + 2" color={C.secant} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x <= 0 ? 2 * Math.sqrt(-x) : NaN)} color={C.point} />
                            <circle cx={plot.x(-4)} cy={plot.y(4)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={-4} y={4} text="(−4, 4)" color={C.point} side={1} dy={-10} />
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
              <PageHeading eyebrow="Ejemplo desarrollado · y = √(x + 1)">Elegir valores exactos para tabular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para dibujar <strong>y = √(x + 1)</strong> sin decimales, elegimos <strong>x</strong> de modo que{" "}
                    <strong>x + 1</strong> sea un cuadrado perfecto:
                  </p>
                  <Formula tex="x + 1 \in \{0,\; 1,\; 4,\; 9,\; 16\}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>x = −1 → 0</strong> · <strong>x = 0 → 1</strong> · <strong>x = 3 → 2</strong> ·{" "}
                      <strong>x = 8 → 3</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Para <strong>x = 15</strong>: y = √(15 + 1) = √16 = <strong>4</strong>. Dominio{" "}
                      <strong>[−1, +∞)</strong> y recorrido <strong>[0, +∞)</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Puntos exactos de y = √(x + 1)"
                    xMin={-2}
                    xMax={17}
                    yMin={-1}
                    yMax={5}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x >= -1 ? Math.sqrt(x + 1) : NaN)} color={C.curve} />
                        <circle cx={plot.x(-1)} cy={plot.y(0)} r={5} fill={C.ink} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(1)} r={5} fill={C.point} />
                            <circle cx={plot.x(3)} cy={plot.y(2)} r={5} fill={C.point} />
                            <circle cx={plot.x(8)} cy={plot.y(3)} r={5} fill={C.point} />
                            <Tag plot={plot} x={3} y={2} text="(3, 2)" color={C.point} side={1} dy={16} />
                            <Tag plot={plot} x={8} y={3} text="(8, 3)" color={C.point} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(15)} cy={plot.y(4)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={15} y={4} text="(15, 4)" color={C.tangent} side={-1} dy={-10} />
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

        const coef = (state.py - state.k) / Math.sqrt(3 - state.h);
        const colMain = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: construye y = √(x + 1) + 1
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Sitúa el vértice de arranque y dos puntos exactos de <strong>y = √(x + 1) + 1</strong>:
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>A</strong> hasta el origen de la curva, donde x + 1 = 0.
                  <br />
                  2. Ajusta <strong>P</strong> en <strong>x = 3</strong> y <strong>Q</strong> en <strong>x = 8</strong>.
                </Note>
                <Formula tex={texShiftedRadical(coef, state.h, state.k)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye y = √(x + 1) + 1"
                  xMin={-3}
                  xMax={9}
                  yMin={-2}
                  yMax={6}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(8)} y1={plot.top} x2={plot.x(8)} y2={plot.bottom} stroke="#5856d61f" />
                        <Curve
                          plot={plot}
                          f={(x) => (x >= state.h ? state.k + coef * Math.sqrt(x - state.h) : NaN)}
                          color={colMain}
                          dashed={!solved}
                        />
                        <Tag
                          plot={plot}
                          x={state.h}
                          y={state.k}
                          text={`A(${es(state.h)}, ${es(state.k)})`}
                          color={solved ? C.tangent : C.ink}
                          side={-1}
                          dy={18}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.py}
                          text={`P(3, ${es(state.py)})`}
                          color={solved ? C.tangent : C.point}
                          side={-1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={8}
                          y={state.qy}
                          text={`Q(8, ${es(state.qy)})`}
                          color={solved ? C.tangent : C.secant}
                          side={-1}
                          dy={-10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.h)}
                        y={plot.y(state.k)}
                        label="Origen A de la función radical"
                        color={solved ? C.tangent : C.ink}
                        step={33}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            h: snapInt(plot.unx(mx), H_MIN, H_MAX),
                            k: snapInt(plot.uny(my), K_MIN, K_MAX),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.py)}
                        label="Punto P en x = 3"
                        color={solved ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            py: snapInt(plot.uny(my), Y_MIN, Y_MAX),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(8)}
                        y={plot.y(state.qy)}
                        label="Punto Q en x = 8"
                        color={solved ? C.tangent : C.secant}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            qy: snapInt(plot.uny(my), Y_MIN, Y_MAX),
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
