"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ROUTE_PTS: [number, number][] = [
  [0, 2],
  [3, 6],
  [5, 6],
  [8, 1],
];

function routeFn(x: number): number {
  if (x < 0 || x > 8) return NaN;
  for (let i = 0; i < ROUTE_PTS.length - 1; i += 1) {
    const [x0, y0] = ROUTE_PTS[i]!;
    const [x1, y1] = ROUTE_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

const EXT_PTS: [number, number][] = [
  [0, 3],
  [2, 6],
  [4, 2],
  [7, 8],
  [10, 4],
];

function extFn(x: number): number {
  if (x < 0 || x > 10) return NaN;
  for (let i = 0; i < EXT_PTS.length - 1; i += 1) {
    const [x0, y0] = EXT_PTS[i]!;
    const [x1, y1] = EXT_PTS[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

const Y_MIN = 0;
const Y_MAX = 8;

type State = {
  inspectX: number;
  y2: number;
  y4: number;
  y6: number;
  y8: number;
  y10: number;
  checked: boolean;
};

const INITIAL: State = {
  inspectX: 2,
  y2: 3,
  y4: 4,
  y6: 4,
  y8: 5,
  y10: 5,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    inspectX: Math.round(num(s.inspectX, INITIAL.inspectX, 0, 10) * 2) / 2,
    y2: Math.round(num(s.y2, INITIAL.y2, Y_MIN, Y_MAX)),
    y4: Math.round(num(s.y4, INITIAL.y4, Y_MIN, Y_MAX)),
    y6: Math.round(num(s.y6, INITIAL.y6, Y_MIN, Y_MAX)),
    y8: Math.round(num(s.y8, INITIAL.y8, Y_MIN, Y_MAX)),
    y10: Math.round(num(s.y10, INITIAL.y10, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de crecimiento y extremos (3.º ESO):
 * partiendo de (0, 3), la gráfica alcanza un máximo relativo en (2, 5),
 * un mínimo absoluto en (4, 1), un máximo absoluto en (6, 7),
 * se mantiene constante hasta (8, 7) y decrece hasta (10, 3).
 */
export function checkCrecimientoExtremos(
  y2: number,
  y4: number,
  y6: number,
  y8: number,
  y10: number,
) {
  if (y2 !== 5) {
    return {
      ok: false,
      message: `En x = 2 marcas altura ${es(y2)}. El primer tramo debe crecer hasta un máximo relativo de altura 5.`,
    };
  }
  if (y4 !== 1) {
    return {
      ok: false,
      message: `En x = 4 marcas altura ${es(y4)}. Tras el máximo relativo, debe decrecer hasta el mínimo absoluto de altura 1.`,
    };
  }
  if (y6 !== 7) {
    return {
      ok: false,
      message: `En x = 6 marcas altura ${es(y6)}. Debe crecer desde (4, 1) hasta alcanzar el máximo absoluto de altura 7.`,
    };
  }
  if (y8 !== 7) {
    return {
      ok: false,
      message: `De x = 6 a x = 8 la función es constante en 7, pero en x = 8 marcas ${es(y8)}.`,
    };
  }
  if (y10 !== 3) {
    return {
      ok: false,
      message: `En el último tramo decrece desde (8, 7) hasta altura 3, pero en x = 10 marcas ${es(y10)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: máximo relativo en (2, 5), mínimo absoluto en (4, 1), máximo absoluto en (6, 7), tramo constante y descenso hasta (10, 3).",
  };
}

export default function T37CrecimientoExtremos() {
  const [state, setState] = useNotebookState("n3e-37", INITIAL, validate);
  const result = state.checked
    ? checkCrecimientoExtremos(state.y2, state.y4, state.y6, state.y8, state.y10)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Creciente, decreciente y constante",
      beats: 3,
      tutor: {
        say: ["Siempre se lee de izquierda a derecha, en el sentido en que aumenta x."],
        doubts: [
          {
            id: "tramos",
            label: "¿Cómo indico dónde crece?",
            message: "Por intervalos de valores de x: por ejemplo, es creciente de x = 0 a x = 3 y decreciente de x = 5 a x = 8.",
          },
        ],
      },
    },
    {
      title: "Máximos y mínimos relativos y absolutos",
      beats: 3,
      tutor: {
        say: ["Un extremo relativo se compara con sus vecinos; el absoluto es el mayor o menor valor de toda la gráfica."],
        doubts: [
          {
            id: "rel-abs",
            label: "¿Puede haber un máximo que no sea el punto más alto?",
            message: "Sí: (2, 6) es un máximo relativo porque sube antes y baja después, aunque más adelante (7, 8) suba aún más.",
          },
        ],
      },
    },
    {
      title: "Estudio por tramos",
      beats: 3,
      tutor: {
        say: ["Divide el dominio en intervalos donde la gráfica sube, baja o se mantiene horizontal."],
        doubts: [
          {
            id: "cambio",
            label: "¿Dónde están los extremos?",
            message: "Justo donde cambia el sentido: de crecer a decrecer hay un máximo; de decrecer a crecer, un mínimo.",
          },
        ],
      },
    },
    {
      title: "Reto: crecimiento y extremos",
      done: solved,
      tutor: {
        say: ["Ajusta las cinco alturas para cumplir dónde hay máximos, mínimo absoluto y tramo constante."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Coloca (2, 5), (4, 1), (6, 7), (8, 7) y (10, 3).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-37"
      title="Crecimiento y extremos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · intervalos de monotonía">Creciente, decreciente y constante</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al avanzar de izquierda a derecha (aumentando <strong>x</strong>):
                  </p>
                  <Note tone="green">
                    <strong>Creciente:</strong> si <strong>x</strong> aumenta, <strong>y</strong> aumenta (p. ej. presión
                    al sumergirse).
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Constante:</strong> si <strong>x</strong> aumenta, <strong>y</strong> no varía (tramo
                      horizontal).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>Decreciente:</strong> si <strong>x</strong> aumenta, <strong>y</strong> disminuye (p. ej.
                      presión atmosférica al subir en altura).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tramos crecientes, constantes y decrecientes" xMin={0} xMax={8} yMin={0} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x <= 3 ? routeFn(x) : NaN)} color={C.tangent} width={3.5} />
                        <Tag plot={plot} x={1.5} y={4} text="crece [0, 3]" color={C.tangent} side={-1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 3 && x <= 5 ? routeFn(x) : NaN)} color={C.curve} width={3.5} />
                            <Tag plot={plot} x={4} y={6} text="constante [3, 5]" color={C.curve} side={1} dy={-12} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 5 ? routeFn(x) : NaN)} color={INK.red} width={3.5} />
                            <Tag plot={plot} x={6.5} y={3.5} text="decrece [5, 8]" color={INK.red} side={1} dy={-10} />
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
              <PageHeading eyebrow="Explicar · extremos locales y globales">Máximos y mínimos relativos y absolutos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>máximo relativo</strong> es mayor que los puntos cercanos (antes crece y después decrece).
                    Un <strong>mínimo relativo</strong> es menor que sus vecinos.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Máximo relativo</strong> en <strong>(2, 6)</strong> y <strong>mínimo absoluto</strong> en{" "}
                      <strong>(4, 2)</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      El <strong>máximo absoluto</strong> es el valor mayor de toda la gráfica: aquí{" "}
                      <strong>(7, 8)</strong> (como el pico de 25 €/kg del cordero en diciembre).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Máximo relativo, mínimo absoluto y máximo absoluto" xMin={0} xMax={10} yMin={0} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={extFn} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(6)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={2} y={6} text="Máx. rel. (2, 6)" color={C.point} side={1} dy={-12} />
                            <circle cx={plot.x(4)} cy={plot.y(2)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={4} y={2} text="Mín. abs. (4, 2)" color={INK.red} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(7)} cy={plot.y(8)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={7} y={8} text="Máx. abs. (7, 8)" color={C.tangent} side={-1} dy={-12} />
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
          const yVal = Math.round(extFn(state.inspectX) * 10) / 10;
          const behavior =
            state.inspectX < 2
              ? "crece"
              : state.inspectX === 2
                ? "máximo relativo"
                : state.inspectX < 4
                  ? "decrece"
                  : state.inspectX === 4
                    ? "mínimo absoluto"
                    : state.inspectX < 7
                      ? "crece"
                      : state.inspectX === 7
                        ? "máximo absoluto"
                        : "decrece";
          return (
            <>
              <PageHeading eyebrow="Explorar · lectura completa">Estudio por tramos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para describir una función indicamos sus tramos y dónde cambia de sentido:</p>
                  <p>• Crece en [0, 2] y en [4, 7].</p>
                  <Reveal at={1} beat={beat}>
                    <p>• Decrece en [2, 4] y en [7, 10].</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: en <strong>x = {es(state.inspectX)}</strong> vale{" "}
                      <strong>{es(yVal)}</strong> → <strong>{behavior}</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Recorrido interactivo por tramos de crecimiento" xMin={0} xMax={10} yMin={0} yMax={9}>
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={(x) => (x <= 2 || (x >= 4 && x <= 7) ? extFn(x) : NaN)} color={C.tangent} width={3.2} />
                          {beat >= 1 && (
                            <Curve plot={plot} f={(x) => ((x >= 2 && x <= 4) || x >= 7 ? extFn(x) : NaN)} color={INK.red} width={3.2} />
                          )}
                          <line
                            x1={plot.x(state.inspectX)}
                            y1={plot.y(0)}
                            x2={plot.x(state.inspectX)}
                            y2={plot.y(yVal)}
                            stroke={C.point}
                            strokeDasharray="4 4"
                          />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={extFn}
                          x={state.inspectX}
                          name={`(${es(state.inspectX)}, ${es(yVal)})`}
                          color={C.point}
                          side={state.inspectX > 7 ? -1 : 1}
                          min={0}
                          max={10}
                          step={0.5}
                          onMove={(x) => setState((s) => ({ ...s, inspectX: Math.round(x * 2) / 2 }))}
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
          { x0: 0, y0: 3, x1: 2, y1: state.y2 },
          { x0: 2, y0: state.y2, x1: 4, y1: state.y4 },
          { x0: 4, y0: state.y4, x1: 6, y1: state.y6 },
          { x0: 6, y0: state.y6, x1: 8, y1: state.y8 },
          { x0: 8, y0: state.y8, x1: 10, y1: state.y10 },
        ];
        const segColor = (y0: number, y1: number) =>
          y1 > y0 ? C.tangent : y1 < y0 ? INK.red : C.curve;

        const handles: { x: number; y: number; key: "y2" | "y4" | "y6" | "y8" | "y10"; label: string }[] = [
          { x: 2, y: state.y2, key: "y2", label: "Altura en x = 2" },
          { x: 4, y: state.y4, key: "y4", label: "Altura en x = 4" },
          { x: 6, y: state.y6, key: "y6", label: "Altura en x = 6" },
          { x: 8, y: state.y8, key: "y8", label: "Altura en x = 8" },
          { x: 10, y: state.y10, key: "y10", label: "Altura en x = 10" },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Crecimiento y extremos</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Partiendo de <strong>(0, 3)</strong>, arrastra las cinco alturas para cumplir:
                </p>
                <Note tone="blue">
                  1. Crece hasta un <strong>máximo relativo</strong> en <strong>x = 2</strong> de altura <strong>5</strong>.
                  <br />
                  2. Decrece hasta un <strong>mínimo absoluto</strong> en <strong>x = 4</strong> de altura <strong>1</strong>.
                  <br />
                  3. Crece hasta el <strong>máximo absoluto</strong> en <strong>x = 6</strong> de altura <strong>7</strong>.
                  <br />
                  4. Se mantiene <strong>constante</strong> de <strong>x = 6</strong> a <strong>x = 8</strong> y decrece
                  hasta <strong>(10, 3)</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: ajusta los extremos y tramos de crecimiento" xMin={0} xMax={10} yMin={Y_MIN} yMax={Y_MAX}>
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
                        <circle cx={plot.x(0)} cy={plot.y(3)} r={5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={3} text="(0, 3)" color={C.ink} side={1} dy={16} />
                        {handles.map((h) => (
                          <g key={h.key}>
                            <line x1={plot.x(h.x)} y1={plot.top} x2={plot.x(h.x)} y2={plot.bottom} stroke="#5856d61f" />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={es(h.y)}
                              color={solved ? C.tangent : C.point}
                              side={h.x === 10 ? -1 : 1}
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
                              [h.key]: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
