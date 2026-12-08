"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import {
  CartesianPlane,
  DraggablePoint,
  Formula,
  INK,
  Note,
  PageHeading,
} from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const cubicFn = (x: number) => (x < -4 || x > 4 ? NaN : x ** 3 - 12 * x);

const REL_PTS: [number, number][] = [
  [-7, -6],
  [-5, -1],
  [-3, 2],
  [-1, -1],
  [1, -5],
  [4, 0],
  [7, 5],
];

function relBookFn(x: number): number {
  if (x < -7 || x > 7) return NaN;
  for (let i = 0; i < REL_PTS.length - 1; i += 1) {
    const [x0, y0] = REL_PTS[i]!;
    const [x1, y1] = REL_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

const parabolaFn = (x: number) => (x < -2 || x > 6 ? NaN : x ** 2 - 4 * x);

const Y_MIN = -6;
const Y_MAX = 6;

type State = {
  inspectX: number;
  yM2: number;
  y0: number;
  y2: number;
  y4: number;
  checked: boolean;
};

const INITIAL: State = {
  inspectX: 0,
  yM2: 0,
  y0: 0,
  y2: 0,
  y4: 0,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    inspectX: Math.round(num(s.inspectX, INITIAL.inspectX, -2, 6) * 2) / 2,
    yM2: Math.round(num(s.yM2, INITIAL.yM2, Y_MIN, Y_MAX)),
    y0: Math.round(num(s.y0, INITIAL.y0, Y_MIN, Y_MAX)),
    y2: Math.round(num(s.y2, INITIAL.y2, Y_MIN, Y_MAX)),
    y4: Math.round(num(s.y4, INITIAL.y4, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de crecimiento y extremos (4.º ESO A):
 * partiendo de (−4, −5) y terminando en (6, 5), la gráfica tiene:
 * - máximo relativo en (−2, 3),
 * - mínimo relativo en (0, −3) (aunque f(−4) = −5 < −3),
 * - crecimiento hasta (2, 2) y tramo constante hasta (4, 2).
 */
export function checkCrecimientoExtremos4(
  yM2: number,
  y0: number,
  y2: number,
  y4: number,
) {
  if (yM2 !== 3) {
    return {
      ok: false,
      message: `En x = −2 marcas altura ${es(yM2)}. La función debe crecer desde (−4, −5) hasta el máximo relativo en (−2, 3).`,
    };
  }
  if (y0 !== -3) {
    return {
      ok: false,
      message: `En x = 0 marcas altura ${es(y0)}. Debe decrecer desde (−2, 3) hasta el mínimo relativo en (0, −3).`,
    };
  }
  if (y2 !== 2) {
    return {
      ok: false,
      message: `En x = 2 marcas altura ${es(y2)}. Tras el mínimo relativo, debe crecer en (0, 2) hasta altura 2.`,
    };
  }
  if (y4 !== 2) {
    return {
      ok: false,
      message: `Entre x = 2 y x = 4 la función es constante en 2, pero en x = 4 marcas ${es(y4)}.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: crece hasta (−2, 3), decrece hasta el mínimo relativo (0, −3) —aunque f(−4) = −5 sea menor—, sube a (2, 2), sigue constante hasta (4, 2) y sube a (6, 5).",
  };
}

export default function A61FuncionCrecimiento() {
  const [state, setState] = useNotebookState("n4a-61", INITIAL, validate);
  const result = state.checked
    ? checkCrecimientoExtremos4(state.yM2, state.y0, state.y2, state.y4)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Creciente y decreciente",
      beats: 3,
      tutor: {
        say: [
          "Siempre leemos de izquierda a derecha: si x aumenta, vemos si f(x) sube o baja.",
        ],
        doubts: [
          {
            id: "abiertos",
            label: "¿Por qué se escriben intervalos abiertos (a, b)?",
            message:
              "En los extremos donde cambia de subir a bajar la función no crece ni decrece; por eso se usan paréntesis como (−2, 2).",
          },
        ],
      },
    },
    {
      title: "Máximos y mínimos relativos",
      beats: 3,
      tutor: {
        say: [
          "«Relativo» significa en su entorno: un mínimo relativo no tiene por qué ser el valor más bajo de toda la gráfica.",
        ],
        doubts: [
          {
            id: "entorno",
            label: "¿Cómo puede f(−7) = −6 ser menor que el mínimo relativo?",
            message:
              "Porque (1, −5) solo se compara con los puntos cercanos a x = 1: baja antes y sube después.",
          },
        ],
      },
    },
    {
      title: "Extremos de una parábola",
      beats: 3,
      tutor: {
        say: [
          "En y = x² − 4x, la parábola decrece hasta el vértice y crece después: su único extremo relativo es el mínimo.",
        ],
        doubts: [
          {
            id: "vertice",
            label: "¿Cómo se halla el vértice de y = x² − 4x?",
            message:
              "Su abscisa es x = −b / (2a) = 4 / 2 = 2, y su ordenada vale f(2) = 4 − 8 = −4.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: extremos y tramos",
      done: solved,
      tutor: {
        say: [
          "Arrastra las cuatro alturas entre (−4, −5) y (6, 5) para construir el perfil pedido.",
        ],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message:
              "Coloca los puntos en (−2, 3), (0, −3), (2, 2) y (4, 2).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-61"
      title="Crecimiento, máximos y mínimos"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · lectura de izquierda a derecha">
                Creciente y decreciente
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>y = x³ − 12x</strong> sobre <strong>[−4, 4]</strong>,
                    leemos siempre al aumentar <strong>x</strong>:
                  </p>
                  <Note tone="green">
                    <strong>Creciente:</strong>{" "}
                    <span>x₁ &lt; x₂ ⇒ f(x₁) &lt; f(x₂)</span>. Sube en{" "}
                    <strong>(−4, −2)</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong>Decreciente:</strong>{" "}
                      <span>x₁ &lt; x₂ ⇒ f(x₁) &gt; f(x₂)</span>. Baja en{" "}
                      <strong>(−2, 2)</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Crece en } (-4,-2)\cup(2,4) \quad;\quad \text{Decrece en } (-2,2)" />
                    <p>
                      En el crecimiento se suelen escribir{" "}
                      <strong>intervalos abiertos</strong> (sin incluir los cambios
                      de sentido).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Crecimiento y decrecimiento en y = x³ − 12x"
                    xMin={-4.5}
                    xMax={4.5}
                    yMin={-20}
                    yMax={20}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve
                          plot={plot}
                          f={(x) => (x >= -4 && x <= -2 ? cubicFn(x) : NaN)}
                          color={C.tangent}
                          width={3.5}
                        />
                        <Tag
                          plot={plot}
                          x={-3}
                          y={8}
                          text="crece"
                          color={C.tangent}
                          side={1}
                          dy={-8}
                        />
                        {beat >= 1 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(x) => (x >= -2 && x <= 2 ? cubicFn(x) : NaN)}
                              color={INK.red}
                              width={3.5}
                            />
                            <Tag
                              plot={plot}
                              x={0}
                              y={0}
                              text="decrece"
                              color={INK.red}
                              side={1}
                              dy={-10}
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(x) => (x >= 2 && x <= 4 ? cubicFn(x) : NaN)}
                              color={C.tangent}
                              width={3.5}
                            />
                            <circle
                              cx={plot.x(-2)}
                              cy={plot.y(16)}
                              r={5}
                              fill={C.point}
                            />
                            <Tag
                              plot={plot}
                              x={-2}
                              y={16}
                              text="(−2, 16)"
                              color={C.point}
                              side={1}
                              dy={-6}
                            />
                            <circle
                              cx={plot.x(2)}
                              cy={plot.y(-16)}
                              r={5}
                              fill={C.point}
                            />
                            <Tag
                              plot={plot}
                              x={2}
                              y={-16}
                              text="(2, −16)"
                              color={C.point}
                              side={-1}
                              dy={14}
                            />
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
              <PageHeading eyebrow="Comparar · entorno frente a dominio completo">
                Máximos y mínimos relativos
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un extremo es <strong>relativo</strong> cuando es el mayor o el
                    menor valor <strong>en su entorno</strong>:
                  </p>
                  <Note tone="blue">
                    <strong>Máximo relativo</strong> en <strong>(−3, 2)</strong>:
                    crece hasta él y decrece después.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>Mínimo relativo</strong> en <strong>(1, −5)</strong>:
                      decrece hasta él y crece después.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Aunque <strong>f(−7) = −6 &lt; −5</strong>, el punto{" "}
                      <strong>(1, −5)</strong> sigue siendo mínimo relativo: solo
                      compara con sus puntos cercanos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Máximo y mínimo relativos frente a valores extremos del dominio"
                    xMin={-8}
                    xMax={8}
                    yMin={-8}
                    yMax={7}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={relBookFn} color={C.curve} />
                        <circle
                          cx={plot.x(-3)}
                          cy={plot.y(2)}
                          r={5.5}
                          fill={C.curve}
                        />
                        <Tag
                          plot={plot}
                          x={-3}
                          y={2}
                          text="Máx. rel. (−3, 2)"
                          color={C.curve}
                          side={1}
                          dy={-10}
                        />
                        {beat >= 1 && (
                          <>
                            <circle
                              cx={plot.x(1)}
                              cy={plot.y(-5)}
                              r={5.5}
                              fill={C.tangent}
                            />
                            <Tag
                              plot={plot}
                              x={1}
                              y={-5}
                              text="Mín. rel. (1, −5)"
                              color={C.tangent}
                              side={1}
                              dy={14}
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(-7)}
                              y1={plot.y(-5)}
                              x2={plot.x(7)}
                              y2={plot.y(-5)}
                              stroke={C.muted}
                              strokeDasharray="4 4"
                            />
                            <circle
                              cx={plot.x(-7)}
                              cy={plot.y(-6)}
                              r={5.5}
                              fill={INK.red}
                            />
                            <Tag
                              plot={plot}
                              x={-7}
                              y={-6}
                              text="f(−7) = −6"
                              color={INK.red}
                              side={1}
                              dy={-8}
                            />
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
          const yVal = Math.round(parabolaFn(state.inspectX) * 100) / 100;
          const tramo =
            state.inspectX < 2
              ? "decrece"
              : state.inspectX === 2
                ? "mínimo relativo (vértice)"
                : "crece";
          return (
            <>
              <PageHeading eyebrow="Explorar · parábola en [−2, 6]">
                Extremos de una parábola
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>y = x² − 4x</strong> sobre <strong>[−2, 6]</strong>,
                    el cambio de sentido ocurre en el vértice:
                  </p>
                  <Formula tex="x_{\text{vértice}}=\frac{-(-4)}{2\cdot 1}=2 \;\Rightarrow\; f(2)=-4" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Decrece en <strong>(−2, 2)</strong> y crece en{" "}
                      <strong>(2, 6)</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: en <strong>x = {es(state.inspectX)}</strong>{" "}
                      vale <strong>f(x) = {es(yVal)}</strong> →{" "}
                      <strong>{tramo}</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Explora el crecimiento de y = x² − 4x"
                    xMin={-2.5}
                    xMax={6.5}
                    yMin={-6}
                    yMax={14}
                  >
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Curve
                            plot={plot}
                            f={(x) => (x <= 2 ? parabolaFn(x) : NaN)}
                            color={beat >= 1 ? INK.red : C.curve}
                            width={3.2}
                          />
                          <Curve
                            plot={plot}
                            f={(x) => (x >= 2 ? parabolaFn(x) : NaN)}
                            color={beat >= 1 ? C.tangent : C.curve}
                            width={3.2}
                          />
                          <circle
                            cx={plot.x(2)}
                            cy={plot.y(-4)}
                            r={5}
                            fill={C.curve}
                          />
                          <Tag
                            plot={plot}
                            x={2}
                            y={-4}
                            text="Mín. (2, −4)"
                            color={C.curve}
                            side={1}
                            dy={14}
                          />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={parabolaFn}
                          x={state.inspectX}
                          name={`(${es(state.inspectX)}, ${es(yVal)})`}
                          color={C.point}
                          side={state.inspectX > 4 ? -1 : 1}
                          min={-2}
                          max={6}
                          step={0.5}
                          onMove={(x) =>
                            setState((s) => ({
                              ...s,
                              inspectX: Math.round(x * 2) / 2,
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
        }

        const segs: { x0: number; y0: number; x1: number; y1: number }[] = [
          { x0: -4, y0: -5, x1: -2, y1: state.yM2 },
          { x0: -2, y0: state.yM2, x1: 0, y1: state.y0 },
          { x0: 0, y0: state.y0, x1: 2, y1: state.y2 },
          { x0: 2, y0: state.y2, x1: 4, y1: state.y4 },
          { x0: 4, y0: state.y4, x1: 6, y1: 5 },
        ];
        const segColor = (y0: number, y1: number) =>
          y1 > y0 ? C.tangent : y1 < y0 ? INK.red : C.curve;

        const handles: {
          x: number;
          y: number;
          key: "yM2" | "y0" | "y2" | "y4";
          label: string;
        }[] = [
          { x: -2, y: state.yM2, key: "yM2", label: "Altura en x = −2" },
          { x: 0, y: state.y0, key: "y0", label: "Altura en x = 0" },
          { x: 2, y: state.y2, key: "y2", label: "Altura en x = 2" },
          { x: 4, y: state.y4, key: "y4", label: "Altura en x = 4" },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Construye los extremos y tramos
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Entre <strong>(−4, −5)</strong> y <strong>(6, 5)</strong>,
                  arrastra las cuatro alturas para cumplir:
                </p>
                <Note tone="blue">
                  1. Crece en <strong>(−4, −2)</strong> hasta un{" "}
                  <strong>máximo relativo</strong> en <strong>(−2, 3)</strong>.
                  <br />
                  2. Decrece en <strong>(−2, 0)</strong> hasta un{" "}
                  <strong>mínimo relativo</strong> en <strong>(0, −3)</strong>.
                  <br />
                  3. Crece en <strong>(0, 2)</strong> hasta altura{" "}
                  <strong>2</strong> y sigue <strong>constante</strong> en{" "}
                  <strong>(2, 4)</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, checked: true }))}
                  >
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: ajusta las alturas de la gráfica"
                  xMin={-4.5}
                  xMax={6.5}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {segs.map((sg) => (
                          <line
                            key={sg.x0}
                            x1={plot.x(sg.x0)}
                            y1={plot.y(sg.y0)}
                            x2={plot.x(sg.x1)}
                            y2={plot.y(sg.y1)}
                            stroke={segColor(sg.y0, sg.y1)}
                            strokeWidth={3}
                          />
                        ))}
                        <circle
                          cx={plot.x(-4)}
                          cy={plot.y(-5)}
                          r={5}
                          fill={C.ink}
                        />
                        <Tag
                          plot={plot}
                          x={-4}
                          y={-5}
                          text="(−4, −5)"
                          color={C.ink}
                          side={1}
                          dy={-8}
                        />
                        <circle
                          cx={plot.x(6)}
                          cy={plot.y(5)}
                          r={5}
                          fill={C.ink}
                        />
                        <Tag
                          plot={plot}
                          x={6}
                          y={5}
                          text="(6, 5)"
                          color={C.ink}
                          side={-1}
                          dy={14}
                        />
                        {handles.map((h) => (
                          <g key={h.key}>
                            <line
                              x1={plot.x(h.x)}
                              y1={plot.top}
                              x2={plot.x(h.x)}
                              y2={plot.bottom}
                              stroke="#5856d61f"
                            />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={es(h.y)}
                              color={solved ? C.tangent : C.point}
                              side={1}
                              dy={h.y >= 5 ? 16 : -10}
                            />
                          </g>
                        ))}
                      </g>
                      {handles.map((h) => (
                        <DraggablePoint
                          key={h.key}
                          x={plot.x(h.x)}
                          y={plot.y(h.y)}
                          label={h.label}
                          color={solved ? C.tangent : C.point}
                          step={Math.abs(plot.y(0) - plot.y(1))}
                          onMove={(_, py) =>
                            setState((s) => ({
                              ...s,
                              [h.key]: Math.max(
                                Y_MIN,
                                Math.min(Y_MAX, Math.round(plot.uny(py))),
                              ),
                              checked: false,
                            }))
                          }
                        />
                      ))}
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
