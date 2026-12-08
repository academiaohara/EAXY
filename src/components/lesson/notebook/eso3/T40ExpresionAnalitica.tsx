"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const perimFn = (x: number) => (x > 0 && x < 40 ? 40 - x : NaN);
const area12Fn = (x: number) => (x > 0.8 ? 12 / x : NaN);

const Y_MIN = 0;
const Y_MAX = 8;

type State = {
  baseX: number;
  y2: number;
  y3: number;
  y4: number;
  y6: number;
  checked: boolean;
};

const INITIAL: State = {
  baseX: 15,
  y2: 3,
  y3: 5,
  y4: 4,
  y6: 4,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    baseX: Math.round(num(s.baseX, INITIAL.baseX, 5, 35)),
    y2: Math.round(num(s.y2, INITIAL.y2, Y_MIN, Y_MAX)),
    y3: Math.round(num(s.y3, INITIAL.y3, Y_MIN, Y_MAX)),
    y4: Math.round(num(s.y4, INITIAL.y4, Y_MIN, Y_MAX)),
    y6: Math.round(num(s.y6, INITIAL.y6, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de expresión analítica y = 12 / x:
 * en x = 2, 3, 4 y 6 las alturas deben ser 6, 4, 3 y 2 respectivamente.
 */
export function checkExpresionAnalitica(
  y2: number,
  y3: number,
  y4: number,
  y6: number,
) {
  if (y2 !== 6) {
    return {
      ok: false,
      message: `En x = 2 marcas y = ${es(y2)} (área ${es(2 * y2)} m²). Con y = 12/x, para x = 2 corresponde y = 12 : 2 = 6.`,
    };
  }
  if (y3 !== 4) {
    return {
      ok: false,
      message: `En x = 3 marcas y = ${es(y3)} (área ${es(3 * y3)} m²). Para x = 3 corresponde y = 12 : 3 = 4.`,
    };
  }
  if (y4 !== 3) {
    return {
      ok: false,
      message: `En x = 4 marcas y = ${es(y4)} (área ${es(4 * y4)} m²). Para x = 4 corresponde y = 12 : 4 = 3.`,
    };
  }
  if (y6 !== 2) {
    return {
      ok: false,
      message: `En x = 6 marcas y = ${es(y6)} (área ${es(6 * y6)} m²). Para x = 6 corresponde y = 12 : 6 = 2.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: los cuatro puntos (2, 6), (3, 4), (4, 3) y (6, 2) cumplen y = 12/x (área constante de 12 m²).",
  };
}

export default function T40ExpresionAnalitica() {
  const [state, setState] = useNotebookState("n3e-40", INITIAL, validate);
  const result = state.checked
    ? checkExpresionAnalitica(state.y2, state.y3, state.y4, state.y6)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De la tabla a la fórmula",
      beats: 3,
      tutor: {
        say: ["La expresión analítica relaciona algebraicamente las dos variables x e y con una ecuación."],
        doubts: [
          {
            id: "restriccion",
            label: "¿Por qué 0 < x < 40?",
            message: "La base de un rectángulo no puede ser negativa ni superar el semiperímetro de 40 cm (la altura sería negativa).",
          },
        ],
      },
    },
    {
      title: "Calcular y despejar con una fórmula",
      beats: 3,
      tutor: {
        say: ["Sustituye x para hallar y, o resuelve la ecuación para averiguar qué x produce un valor y concreto."],
        doubts: [
          {
            id: "despeje",
            label: "¿Cómo hallo x si y = 18?",
            message: "Igualas 40 − x = 18 y despejas: x = 40 − 18 = 22 cm.",
          },
        ],
      },
    },
    {
      title: "Relaciones de producto constante",
      beats: 3,
      tutor: {
        say: ["Cuando el producto x · y es constante, al despejar y aparece una división entre x: y = k / x."],
        doubts: [
          {
            id: "curva",
            label: "¿Por qué no es una recta?",
            message: "Porque al duplicar x la altura se reduce a la mitad: la gráfica es una curva llamada hipérbola.",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = 12 / x",
      done: solved,
      tutor: {
        say: ["Sustituye x = 2, 3, 4 y 6 en y = 12/x y coloca cada punto en su altura exacta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Busca alturas enteras cuyo producto con x dé 12: (2, 6), (3, 4), (4, 3) y (6, 2).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-40"
      title="Expresión analítica de una función"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pairs = [
            { x: 10, y: 30 },
            { x: 15, y: 25 },
            { x: 20, y: 20 },
            { x: 30, y: 10 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · del enunciado a la ecuación">De la tabla a la fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con un hilo de <strong>80 cm</strong> cerrado formamos rectángulos de base <strong>x</strong> y
                    altura <strong>y</strong>. Como <strong>2x + 2y = 80</strong>, el semiperímetro vale 40:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      (10, 30), (15, 25), (20, 20), (30, 10) → siempre suman <strong>40 cm</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="y = 40 - x, \quad 0 < x < 40" />
                    <p>
                      Esa ecuación es la <strong>expresión analítica</strong> exacta de la función.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectángulos de perímetro 80 cm: y = 40 − x" xMin={0} xMax={45} yMin={0} yMax={45} xLabel="base (cm)" yLabel="altura (cm)">
                    {(plot) => (
                      <g pointerEvents="none">
                        {/* Rectángulo ejemplo (0..20, 0..20) */}
                        <rect
                          x={plot.x(0)}
                          y={plot.y(20)}
                          width={plot.x(20) - plot.x(0)}
                          height={plot.y(0) - plot.y(20)}
                          fill={`${C.curve}18`}
                          stroke={C.curve}
                          strokeDasharray="4 4"
                        />
                        {beat >= 2 && <Curve plot={plot} f={perimFn} color={C.curve} />}
                        {(beat >= 1 ? pairs : pairs.slice(0, 2)).map((p) => (
                          <g key={p.x}>
                            <circle cx={plot.x(p.x)} cy={plot.y(p.y)} r={5} fill={C.point} />
                            <Tag plot={plot} x={p.x} y={p.y} text={`(${p.x}, ${p.y})`} color={C.point} side={1} dy={-8} />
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

        if (page === 1) {
          const yVal = 40 - state.baseX;
          return (
            <>
              <PageHeading eyebrow="Explorar · sustituir y despejar">Calcular y despejar con una fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Con la expresión analítica podemos operar con precisión:</p>
                  <p>
                    1. <strong>Calcular y:</strong> si x = 12, entonces y = 40 − 12 = <strong>28 cm</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      2. <strong>Hallar x:</strong> si y = 18, resolvemos 40 − x = 18 → x = <strong>22 cm</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto por <strong>y = 40 − x</strong>: para base{" "}
                      <strong>x = {es(state.baseX)} cm</strong>, la altura es{" "}
                      <strong>y = 40 − {es(state.baseX)} = {es(yVal)} cm</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Explora y = 40 − x arrastrando el punto" xMin={0} xMax={45} yMin={0} yMax={45} xLabel="x" yLabel="y">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <rect
                            x={plot.x(0)}
                            y={plot.y(yVal)}
                            width={plot.x(state.baseX) - plot.x(0)}
                            height={plot.y(0) - plot.y(yVal)}
                            fill={`${C.tangent}20`}
                            stroke={C.tangent}
                            strokeWidth={1.8}
                          />
                          <Curve plot={plot} f={perimFn} color={C.curve} />
                          {beat >= 1 && (
                            <>
                              <circle cx={plot.x(22)} cy={plot.y(18)} r={4.5} fill={C.secant} />
                              <Tag plot={plot} x={22} y={18} text="(22, 18)" color={C.secant} side={-1} dy={16} />
                            </>
                          )}
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={perimFn}
                          x={state.baseX}
                          name={`(${es(state.baseX)}, ${es(yVal)})`}
                          color={C.point}
                          side={1}
                          min={5}
                          max={35}
                          step={1}
                          onMove={(x) => setState((s) => ({ ...s, baseX: Math.round(x) }))}
                        />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const pts = [
            { x: 2, y: 6 },
            { x: 3, y: 4 },
            { x: 4, y: 3 },
            { x: 6, y: 2 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · área constante">Relaciones de producto constante</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Queremos formar rectángulos de <strong>área 12 m²</strong> con base <strong>x</strong> y altura{" "}
                    <strong>y</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x \cdot y = 12 \;\Rightarrow\; y = \dfrac{12}{x} \quad (x > 0)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Al duplicar la base (de 2 a 4), la altura pasa a la mitad (de 6 a 3): la gráfica es una curva
                      descendente llamada <strong>hipérbola</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Hipérbola y = 12 / x para área constante 12 m²" xMin={0} xMax={8} yMin={0} yMax={8} xLabel="base (m)" yLabel="altura (m)">
                    {(plot) => (
                      <g pointerEvents="none">
                        <rect
                          x={plot.x(0)}
                          y={plot.y(6)}
                          width={plot.x(2) - plot.x(0)}
                          height={plot.y(0) - plot.y(6)}
                          fill={`${C.curve}18`}
                          stroke={C.curve}
                          strokeWidth={1.4}
                        />
                        {beat >= 2 && (
                          <rect
                            x={plot.x(0)}
                            y={plot.y(2)}
                            width={plot.x(6) - plot.x(0)}
                            height={plot.y(0) - plot.y(2)}
                            fill={`${C.tangent}18`}
                            stroke={C.tangent}
                            strokeWidth={1.4}
                          />
                        )}
                        {beat >= 1 && <Curve plot={plot} f={area12Fn} color={C.curve} />}
                        {pts.map((p) => (
                          <g key={p.x}>
                            <circle cx={plot.x(p.x)} cy={plot.y(p.y)} r={5} fill={C.point} />
                            <Tag plot={plot} x={p.x} y={p.y} text={`(${p.x}, ${p.y})`} color={C.point} side={1} dy={-8} />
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

        const handles: { x: number; y: number; key: "y2" | "y3" | "y4" | "y6"; label: string }[] = [
          { x: 2, y: state.y2, key: "y2", label: "Altura para x = 2" },
          { x: 3, y: state.y3, key: "y3", label: "Altura para x = 3" },
          { x: 4, y: state.y4, key: "y4", label: "Altura para x = 4" },
          { x: 6, y: state.y6, key: "y6", label: "Altura para x = 6" },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye y = 12 / x</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Representa la función de expresión analítica <strong>y = 12 / x</strong> (rectángulos de área{" "}
                  <strong>12 m²</strong>):
                </p>
                <Note tone="blue">
                  Arrastra cada punto verticalmente sobre las bases <strong>x = 2, 3, 4</strong> y <strong>6</strong>{" "}
                  hasta su altura exacta.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa los cuatro puntos de y = 12 / x" xMin={0} xMax={8} yMin={Y_MIN} yMax={Y_MAX} xLabel="x" yLabel="y">
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {solved && <Curve plot={plot} f={area12Fn} color={C.tangent} width={2.8} />}
                        {handles.map((h) => (
                          <g key={h.key}>
                            <line x1={plot.x(h.x)} y1={plot.top} x2={plot.x(h.x)} y2={plot.bottom} stroke="#5856d61f" />
                            <rect
                              x={plot.x(0)}
                              y={plot.y(h.y)}
                              width={plot.x(h.x) - plot.x(0)}
                              height={plot.y(0) - plot.y(h.y)}
                              fill={`${h.x * h.y === 12 ? C.tangent : C.point}10`}
                              stroke={h.x * h.y === 12 ? C.tangent : C.muted}
                              strokeOpacity={0.35}
                              strokeDasharray="3 3"
                            />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={`(${es(h.x)}, ${es(h.y)})`}
                              color={solved ? C.tangent : C.point}
                              side={1}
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
