"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const cubicFn = (x: number) => (x >= -2 && x <= 3 ? x * x * x - 3 * x + 2 : NaN);
const parabolaFn = (x: number) => (x >= -2 && x <= 6 ? x * x - 4 * x : NaN);
const depFn = (t: number) => (t >= 0 && t <= 5 ? 12 * Math.pow(0.8, t) : NaN);

const Y_MIN = -5;
const Y_MAX = 5;

export type TablaState = {
  parX: number;
  y0: number;
  y1: number;
  y2: number;
  y3: number;
  y4: number;
  checked: boolean;
};

export const INITIAL_TABLA_4ESO: TablaState = {
  parX: 1,
  y0: 2,
  y1: -1,
  y2: -2,
  y3: 1,
  y4: 3,
  checked: false,
};

const validate = (raw: unknown): TablaState => {
  const s = (raw ?? {}) as Partial<TablaState>;
  return {
    parX: Math.round(num(s.parX, INITIAL_TABLA_4ESO.parX, -2, 6)),
    y0: Math.round(num(s.y0, INITIAL_TABLA_4ESO.y0, Y_MIN, Y_MAX)),
    y1: Math.round(num(s.y1, INITIAL_TABLA_4ESO.y1, Y_MIN, Y_MAX)),
    y2: Math.round(num(s.y2, INITIAL_TABLA_4ESO.y2, Y_MIN, Y_MAX)),
    y3: Math.round(num(s.y3, INITIAL_TABLA_4ESO.y3, Y_MIN, Y_MAX)),
    y4: Math.round(num(s.y4, INITIAL_TABLA_4ESO.y4, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de tabla y gráfica de y = x² − 4x en x = 0, 1, 2, 3, 4:
 * las ordenadas exactas son 0, −3, −4, −3 y 0 respectivamente.
 */
export function checkTablaParabola4Eso(
  y0: number,
  y1: number,
  y2: number,
  y3: number,
  y4: number,
) {
  const expected: [number, number, number][] = [
    [0, y0, 0],
    [1, y1, -3],
    [2, y2, -4],
    [3, y3, -3],
    [4, y4, 0],
  ];
  for (const [x, actual, target] of expected) {
    if (actual !== target) {
      return {
        ok: false,
        message: `En x = ${es(x)} marcas y = ${es(actual)}, pero ${es(x)}² − 4 · ${es(x)} = ${es(target)}. Ajusta ese punto.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: los cinco puntos (0, 0), (1, −3), (2, −4), (3, −3) y (4, 0) trazan y = x² − 4x con simetría respecto a x = 2.",
  };
}

export default function A59FuncionTablaGrafica() {
  const [state, setState] = useNotebookState("n4a-59", INITIAL_TABLA_4ESO, validate);
  const result = state.checked
    ? checkTablaParabola4Eso(state.y0, state.y1, state.y2, state.y3, state.y4)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De la fórmula a la gráfica",
      beats: 3,
      tutor: {
        say: ["Elige valores de x dentro del dominio, calcula y = f(x) en una tabla, marca los puntos y únelos suavemente."],
        doubts: [
          {
            id: "recorrido-cubica",
            label: "¿Cómo hallo el recorrido de y = x³ − 3x + 2 en [−2, 3]?",
            message: "Buscas el menor y el mayor valor que alcanza la gráfica: el mínimo es 0 (en x = −2 y x = 1) y el máximo 20 (en x = 3), luego el recorrido es [0, 20].",
          },
        ],
      },
    },
    {
      title: "Simetría de una parábola: y = x² − 4x",
      beats: 3,
      tutor: {
        say: ["Toda parábola es simétrica respecto a la vertical de su vértice: los valores se repiten a izquierda y derecha."],
        doubts: [
          {
            id: "simetria",
            label: "¿Por qué f(−1) = f(5) = 5?",
            message: "Porque tanto x = −1 como x = 5 están a distancia 3 del eje de simetría x = 2.",
          },
        ],
      },
    },
    {
      title: "Tabla con porcentajes: un coche que se deprecia",
      beats: 3,
      tutor: {
        say: ["Perder un 20 % cada año equivale a multiplicar por 0,8 en cada paso de la tabla."],
        doubts: [
          {
            id: "cero",
            label: "¿Llega alguna vez el valor a 0 €?",
            message: "No exactamente: cada año queda el 80 % del valor anterior, así que la curva decrece acercándose a 0 sin tocarlo.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: dibuja y = x² − 4x",
      done: solved,
      tutor: {
        say: ["Calcula y = x² − 4x para x = 0, 1, 2, 3 y 4 y arrastra cada punto hasta su altura."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El vértice está en (2, −4) y la gráfica es simétrica: f(1) = f(3) = −3 y f(0) = f(4) = 0.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-59"
      title="Tabla de valores y gráfica"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_TABLA_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          const pts = [
            { x: -2, y: 0 },
            { x: -1, y: 4 },
            { x: 0, y: 2 },
            { x: 1, y: 0 },
            { x: 2, y: 4 },
            { x: 3, y: 20 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · método en 4 pasos">De la fórmula a la gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para representar <strong>y = x³ − 3x + 2</strong> en <strong>[−2, 3]</strong>:
                  </p>
                  <Note tone="blue">
                    1. Elige valores de x en el dominio.
                    <br />2. Calcula y = f(x) en una <strong>tabla</strong>.
                    <br />3. Marca los puntos (x, y) en los ejes.
                    <br />4. <strong>Únelos</strong> con una línea suave.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Tabla: (−2, 0), (−1, 4), (0, 2), (1, 0), (2, 4), (3, 20). Ojo con los signos: (−1)³ − 3·(−1) + 2 = <strong>4</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      El menor valor es <strong>0</strong> y el mayor <strong>20</strong> (en x = 3): el recorrido es{" "}
                      <strong>[0, 20]</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de y = x³ − 3x + 2 en [−2, 3]" xMin={-3} xMax={3.8} yMin={-2} yMax={22}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && <Curve plot={plot} f={cubicFn} color={C.curve} />}
                        {(beat >= 1 ? pts : pts.slice(0, 4)).map((p) => (
                          <g key={p.x}>
                            <circle cx={plot.x(p.x)} cy={plot.y(p.y)} r={4.8} fill={C.point} />
                            <Tag
                              plot={plot}
                              x={p.x}
                              y={p.y}
                              text={`(${es(p.x)}, ${es(p.y)})`}
                              color={C.point}
                              side={p.x === 3 ? -1 : 1}
                              dy={p.y === 0 ? 15 : -8}
                            />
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
          const yVal = parabolaFn(state.parX);
          const symX = 4 - state.parX;
          return (
            <>
              <PageHeading eyebrow="Explorar · simetría respecto al vértice">Una parábola: y = x² − 4x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Completa la tabla de <strong>f(x) = x² − 4x</strong> en <strong>[−2, 6]</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      La parábola es <strong>simétrica respecto a x = 2</strong>: f(1) = f(3) = −3, f(−1) = f(5) = 5. El mínimo está en el vértice <strong>(2, −4)</strong> (recorrido <strong>[−4, 12]</strong>).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: <strong>f({es(state.parX)}) = {es(yVal)}</strong> coincide con su simétrico{" "}
                      <strong>f({es(symX)}) = {es(yVal)}</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Simetría de la parábola y = x² − 4x" xMin={-2.5} xMax={6.5} yMin={-5} yMax={13.5}>
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <line x1={plot.x(2)} y1={plot.top} x2={plot.x(2)} y2={plot.bottom} stroke={C.tangent} strokeDasharray="5 4" strokeWidth={1.6} />
                          <Curve plot={plot} f={parabolaFn} color={C.curve} />
                          {beat >= 1 && (
                            <>
                              <circle cx={plot.x(2)} cy={plot.y(-4)} r={5} fill={C.tangent} />
                              <Tag plot={plot} x={2} y={-4} text="Vértice (2, −4)" color={C.tangent} side={1} dy={14} />
                            </>
                          )}
                          {symX !== state.parX && (
                            <>
                              <line x1={plot.x(state.parX)} y1={plot.y(yVal)} x2={plot.x(symX)} y2={plot.y(yVal)} stroke={C.secant} strokeDasharray="3 3" strokeWidth={1.6} />
                              <circle cx={plot.x(symX)} cy={plot.y(yVal)} r={4.8} fill={C.secant} />
                              <Tag plot={plot} x={symX} y={yVal} text={`(${es(symX)}, ${es(yVal)})`} color={C.secant} side={symX >= 2 ? 1 : -1} dy={-8} />
                            </>
                          )}
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={parabolaFn}
                          x={state.parX}
                          name={`(${es(state.parX)}, ${es(yVal)})`}
                          color={C.point}
                          side={state.parX >= 2 ? 1 : -1}
                          min={-2}
                          max={6}
                          step={1}
                          onMove={(x) => setState((s) => ({ ...s, parX: Math.round(x) }))}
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
            { t: 0, v: 12 },
            { t: 1, v: 9.6 },
            { t: 2, v: 7.68 },
            { t: 3, v: 6.144 },
            { t: 4, v: 4.9152 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · variación porcentual en tabla">Un coche que se deprecia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un coche de <strong>12 000 €</strong> pierde un <strong>20 %</strong> de su valor cada año: cada año conserva el{" "}
                    <strong>80 %</strong> (se multiplica por <strong>0,8</strong>).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>t = 0:</strong> 12 000 € · <strong>t = 1:</strong> 9 600 € · <strong>t = 2:</strong> 7 680 € ·{" "}
                      <strong>t = 3:</strong> 12 000 · 0,8³ = <strong>6 144 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      La gráfica decrece suavemente cada vez más despacio, acercándose a <strong>0 €</strong> sin llegar a tocar el eje.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Valor del coche en miles de euros según los años" xMin={0} xMax={5.5} yMin={0} yMax={13.5} xLabel="años" yLabel="miles €">
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && <Curve plot={plot} f={depFn} color={C.curve} />}
                        {(beat >= 1 ? pts : pts.slice(0, 2)).map((p) => (
                          <g key={p.t}>
                            <circle cx={plot.x(p.t)} cy={plot.y(p.v)} r={5} fill={p.t === 3 ? C.tangent : C.point} />
                            <Tag
                              plot={plot}
                              x={p.t}
                              y={p.v}
                              text={`${es(p.v * 1000, 0)} €`}
                              color={p.t === 3 ? C.tangent : C.point}
                              side={1}
                              dy={-8}
                            />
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

        const handles: { x: number; y: number; key: "y0" | "y1" | "y2" | "y3" | "y4"; label: string }[] = [
          { x: 0, y: state.y0, key: "y0", label: "Ordenada en x = 0" },
          { x: 1, y: state.y1, key: "y1", label: "Ordenada en x = 1" },
          { x: 2, y: state.y2, key: "y2", label: "Ordenada en x = 2" },
          { x: 3, y: state.y3, key: "y3", label: "Ordenada en x = 3" },
          { x: 4, y: state.y4, key: "y4", label: "Ordenada en x = 4" },
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Tabla y gráfica de y = x² − 4x</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Completa la representación de <strong>y = x² − 4x</strong> arrastrando cada punto verticalmente sobre{" "}
                  <strong>x = 0, 1, 2, 3, 4</strong>:
                </p>
                <Formula tex="y = x^2 - 4x" />
                <Note tone="blue">
                  Tabla actual: (0, {es(state.y0)}), (1, {es(state.y1)}), (2, {es(state.y2)}), (3, {es(state.y3)}), (4, {es(state.y4)}).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa los cinco puntos de y = x² − 4x" xMin={-0.8} xMax={4.8} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(2)} y1={plot.top} x2={plot.x(2)} y2={plot.bottom} stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.55} />
                        {solved && <Curve plot={plot} f={(x) => (x >= 0 && x <= 4 ? x * x - 4 * x : NaN)} color={C.tangent} width={2.8} />}
                        {!solved && (
                          <polyline
                            points={handles.map((h) => `${plot.x(h.x)},${plot.y(h.y)}`).join(" ")}
                            fill="none"
                            stroke={C.curve}
                            strokeWidth={2}
                            strokeDasharray="6 4"
                          />
                        )}
                        {handles.map((h) => (
                          <g key={h.key}>
                            <line x1={plot.x(h.x)} y1={plot.top} x2={plot.x(h.x)} y2={plot.bottom} stroke="#5856d61f" />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={`(${es(h.x)}, ${es(h.y)})`}
                              color={solved ? C.tangent : C.point}
                              side={h.x >= 3 ? -1 : 1}
                              dy={-10}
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
