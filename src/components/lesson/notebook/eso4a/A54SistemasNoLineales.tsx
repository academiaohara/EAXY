"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const MIN_COORD = -6;
const MAX_COORD = 6;

type State = {
  px: number;
  py: number;
  qx: number;
  qy: number;
  checked: boolean;
};

const INITIAL: State = {
  px: 0,
  py: 0,
  qx: 1,
  qy: 0,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    px: Math.round(num(s.px, INITIAL.px, MIN_COORD, MAX_COORD)),
    py: Math.round(num(s.py, INITIAL.py, MIN_COORD, MAX_COORD)),
    qx: Math.round(num(s.qx, INITIAL.qx, MIN_COORD, MAX_COORD)),
    qy: Math.round(num(s.qy, INITIAL.qy, MIN_COORD, MAX_COORD)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de A54 (sistemas no lineales):
 * Sistema: x − y = 1 y x² + y² = 25 → puntos de corte (4, 3) y (−3, −4).
 */
export function checkNonLinearIntersections(px: number, py: number, qx: number, qy: number) {
  if (px === qx && py === qy) {
    return {
      ok: false,
      message: `Has colocado P y Q en el mismo punto (${es(px)}, ${es(py)}). El sistema tiene dos puntos de corte distintos.`,
    };
  }

  const checkPoint = (label: string, x: number, y: number) => {
    const lineVal = x - y;
    const circleVal = x * x + y * y;
    if (lineVal !== 1) {
      return `${label}(${es(x)}, ${es(y)}) no está en la recta: x − y = ${es(lineVal)} ≠ 1.`;
    }
    if (circleVal !== 25) {
      return `${label}(${es(x)}, ${es(y)}) está en la recta, pero x² + y² = ${es(circleVal)} ≠ 25.`;
    }
    return null;
  };

  const errP = checkPoint("P", px, py);
  if (errP) return { ok: false, message: errP };

  const errQ = checkPoint("Q", qx, qy);
  if (errQ) return { ok: false, message: errQ };

  return {
    ok: true,
    message: "Conseguido: los dos puntos de corte de x − y = 1 y x² + y² = 25 son (4, 3) y (−3, −4).",
  };
}

export default function A54SistemasNoLineales() {
  const [state, setState] = useNotebookState("n4a-54", INITIAL, validate);
  const result = state.checked ? checkNonLinearIntersections(state.px, state.py, state.qx, state.qy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Recta y circunferencia: 0, 1 o 2 cortes",
      beats: 3,
      tutor: {
        say: ["Un sistema es no lineal cuando alguna ecuación tiene x², y², x·y, raíces o incógnitas en el denominador."],
        doubts: [
          {
            id: "cuantas",
            label: "¿Por qué puede haber 0, 1 o 2 soluciones?",
            message: "Cada solución real es un punto de corte entre las gráficas; una recta puede no tocar, rozar o cortar en dos puntos a una circunferencia.",
          },
        ],
      },
    },
    {
      title: "Por sustitución: recta y curva",
      beats: 3,
      tutor: {
        say: ["Despeja una letra en la ecuación lineal y sustitúyela con paréntesis en la ecuación cuadrática."],
        doubts: [
          {
            id: "cuadrado",
            label: "¿Por qué (1 + x)² no es 1 + x²?",
            message: "Por la identidad notable: (1 + x)² = 1 + 2x + x². Olvidar el doble producto 2x cambia las soluciones.",
          },
        ],
      },
    },
    {
      title: "Por reducción: cuatro soluciones",
      beats: 3,
      tutor: {
        say: ["Cuando ambas ecuaciones tienen x² e y², suma o resta para despejar x² primero y combina todos los signos ±."],
        doubts: [
          {
            id: "cuatro",
            label: "¿Por qué salen cuatro pares ordenados?",
            message: "Porque x = ±7 aporta 2 valores e y = ±3 otros 2: sus cuatro combinaciones cumplen las dos ecuaciones.",
          },
        ],
      },
    },
    {
      title: "Reto: los dos puntos de corte",
      done: solved,
      tutor: {
        say: ["Arrastra P y Q a los dos cruces entre la recta x − y = 1 y la circunferencia x² + y² = 25."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sustituye y = x − 1 en x² + y² = 25: 2x² − 2x − 24 = 0 ⇒ x² − x − 12 = 0 ⇒ x = 4 y x = −3.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-54"
      title="Sistemas no lineales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · interpretación geométrica">Recta y circunferencia: 0, 1 o 2 cortes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un sistema es <strong>no lineal</strong> si alguna ecuación contiene <strong>x²</strong>, <strong>y²</strong>,{" "}
                    <strong>x·y</strong>, raíces o denominadores con incógnitas.
                  </p>
                  <p>
                    Con la circunferencia <strong>x² + y² = 4</strong> (radio 2), la recta decide cuántas soluciones reales hay:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      La recta <strong>y = 2</strong> toca en un único punto <strong>(0, 2)</strong>: 1 solución (tangente).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      La recta <strong>y = x</strong> corta en dos puntos <strong>(±√2, ±√2)</strong>: 2 soluciones. En cambio,{" "}
                      <strong>y = 3</strong> no corta (0 soluciones).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Posiciones de una recta respecto a la circunferencia x² + y² = 4" xMin={-4} xMax={4} yMin={-3} yMax={4}>
                    {(plot) => (
                      <>
                        <ellipse
                          cx={plot.x(0)}
                          cy={plot.y(0)}
                          rx={Math.abs(plot.x(2) - plot.x(0))}
                          ry={Math.abs(plot.y(0) - plot.y(2))}
                          fill={`${C.curve}0e`}
                          stroke={C.curve}
                          strokeWidth={2.5}
                          pointerEvents="none"
                        />
                        <Line plot={plot} through={[0, 3]} slope={0} color={INK.red} dashed />
                        <text x={plot.x(-3.7)} y={plot.y(3.15)} fontSize={12} fill={INK.red} pointerEvents="none">
                          y = 3 (0 cortes)
                        </text>

                        {beat >= 1 && (
                          <g pointerEvents="none">
                            <Line plot={plot} through={[0, 2]} slope={0} color={C.point} />
                            <circle cx={plot.x(0)} cy={plot.y(2)} r={5} fill={C.point} />
                            <Tag plot={plot} x={0} y={2} text="(0, 2)" color={C.point} side={1} dy={-8} />
                          </g>
                        )}

                        {beat >= 2 && (
                          <g pointerEvents="none">
                            <Line plot={plot} through={[0, 0]} slope={1} color={C.tangent} />
                            <circle cx={plot.x(Math.SQRT2)} cy={plot.y(Math.SQRT2)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(-Math.SQRT2)} cy={plot.y(-Math.SQRT2)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={Math.SQRT2} y={Math.SQRT2} text="y = x (2 cortes)" color={C.tangent} side={1} dy={14} />
                          </g>
                        )}
                      </>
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
              <PageHeading eyebrow="Explicar · método de sustitución">Por sustitución: recta y curva</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Despejamos la incógnita en la ecuación lineal y la sustituimos en la no lineal:</p>
                  <Formula tex="\begin{cases} y - x = 1 \;\Rightarrow\; y = 1 + x \\ x^2 + y^2 = 5 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x^2 + (1 + x)^2 = 5 \;\Rightarrow\; 2x^2 + 2x - 4 = 0 \;\Rightarrow\; x^2 + x - 2 = 0" />
                    <Note tone="red">
                      Error frecuente: desarrollar (1 + x)² como 1 + x². Siempre es 1 + 2x + x².
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Raíces x = 1 y x = −2. Con y = 1 + x resultan dos soluciones: (1, 2) y (−2, −1).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Intersección de y - x = 1 y x² + y² = 5 en (1, 2) y (-2, -1)" xMin={-4} xMax={4} yMin={-4} yMax={4}>
                    {(plot) => {
                      const r = Math.sqrt(5);
                      return (
                        <>
                          <ellipse
                            cx={plot.x(0)}
                            cy={plot.y(0)}
                            rx={Math.abs(plot.x(r) - plot.x(0))}
                            ry={Math.abs(plot.y(0) - plot.y(r))}
                            fill="none"
                            stroke={C.curve}
                            strokeWidth={2.4}
                            pointerEvents="none"
                          />
                          <Line plot={plot} through={[0, 1]} slope={1} color={C.secant} />
                          <text x={plot.x(-3.5)} y={plot.y(-1.9)} fontSize={12} fill={C.secant} pointerEvents="none">
                            y = 1 + x
                          </text>
                          {beat >= 2 && (
                            <g pointerEvents="none">
                              <circle cx={plot.x(1)} cy={plot.y(2)} r={5.5} fill={C.tangent} />
                              <Tag plot={plot} x={1} y={2} text="(1, 2)" color={C.tangent} side={1} dy={-8} />
                              <circle cx={plot.x(-2)} cy={plot.y(-1)} r={5.5} fill={C.tangent} />
                              <Tag plot={plot} x={-2} y={-1} text="(−2, −1)" color={C.tangent} side={-1} dy={16} />
                            </g>
                          )}
                        </>
                      );
                    }}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · combinar signos">Por reducción: cuatro soluciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Si ambas ecuaciones solo tienen <strong>x²</strong> e <strong>y²</strong>, la reducción directa es inmediata:</p>
                  <Formula tex="\begin{cases} x^2 + y^2 = 58 \\ x^2 - y^2 = 40 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Sumando desaparece <strong>y²</strong>:</p>
                    <Formula tex="2x^2 = 98 \;\Rightarrow\; x^2 = 49 \;\Rightarrow\; x = \pm 7" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sustituyendo <strong>x² = 49</strong>: <strong>y² = 9 ⇒ y = ±3</strong>.</p>
                    <Note tone="green">
                      Hay que combinar todos los signos: (7, 3), (7, −3), (−7, 3) y (−7, −3).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Cuatro puntos de corte de x² + y² = 58 y x² - y² = 40" xMin={-9} xMax={9} yMin={-9} yMax={9}>
                    {(plot) => {
                      const r = Math.sqrt(58);
                      return (
                        <>
                          <ellipse
                            cx={plot.x(0)}
                            cy={plot.y(0)}
                            rx={Math.abs(plot.x(r) - plot.x(0))}
                            ry={Math.abs(plot.y(0) - plot.y(r))}
                            fill="none"
                            stroke={C.curve}
                            strokeWidth={2.2}
                            pointerEvents="none"
                          />
                          <Curve
                            plot={plot}
                            f={(x) => (Math.abs(x) >= Math.sqrt(40) ? Math.sqrt(x * x - 40) : NaN)}
                            color={C.secant}
                            width={2.2}
                          />
                          <Curve
                            plot={plot}
                            f={(x) => (Math.abs(x) >= Math.sqrt(40) ? -Math.sqrt(x * x - 40) : NaN)}
                            color={C.secant}
                            width={2.2}
                          />
                          {beat >= 2 && (
                            <g pointerEvents="none">
                              {[
                                [7, 3],
                                [7, -3],
                                [-7, 3],
                                [-7, -3],
                              ].map(([sx, sy]) => (
                                <g key={`${sx}-${sy}`}>
                                  <circle cx={plot.x(sx)} cy={plot.y(sy)} r={5} fill={C.tangent} />
                                  <Tag
                                    plot={plot}
                                    x={sx}
                                    y={sy}
                                    text={`(${es(sx)}, ${es(sy)})`}
                                    color={C.tangent}
                                    side={sx > 0 ? -1 : 1}
                                    dy={sy > 0 ? -10 : 16}
                                  />
                                </g>
                              ))}
                            </g>
                          )}
                        </>
                      );
                    }}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const pOk = state.px - state.py === 1 && state.px * state.px + state.py * state.py === 25;
        const qOk = state.qx - state.qy === 1 && state.qx * state.qx + state.qy * state.qy === 25;
        const pCol = solved || pOk ? C.tangent : C.point;
        const qCol = solved || qOk ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Los dos puntos de corte</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra los puntos <strong>P</strong> y <strong>Q</strong> hasta los dos cortes entre la recta y la circunferencia:
                </p>
                <Formula tex="\begin{cases} x - y = 1 \\ x^2 + y^2 = 25 \end{cases}" />
                <Note tone="blue">
                  P({es(state.px)}, {es(state.py)}) · Q({es(state.qx)}, {es(state.qy)})
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: sitúa P y Q en las dos soluciones de x - y = 1 y x² + y² = 25"
                  xMin={MIN_COORD}
                  xMax={MAX_COORD}
                  yMin={MIN_COORD}
                  yMax={MAX_COORD}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <ellipse
                          cx={plot.x(0)}
                          cy={plot.y(0)}
                          rx={Math.abs(plot.x(5) - plot.x(0))}
                          ry={Math.abs(plot.y(0) - plot.y(5))}
                          fill="none"
                          stroke={C.curve}
                          strokeWidth={2.4}
                        />
                        <Line plot={plot} through={[0, -1]} slope={1} color={C.secant} />
                        <text x={plot.x(-5.4)} y={plot.y(4.9)} fontSize={12} fill={C.curve}>
                          x² + y² = 25
                        </text>
                        <text x={plot.x(1.3)} y={plot.y(-0.3)} fontSize={12} fill={C.secant}>
                          x − y = 1
                        </text>
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`P(${es(state.px)}, ${es(state.py)})`}
                          color={pCol}
                          side={state.px >= 4 ? -1 : 1}
                          dy={-10}
                        />
                        <Tag
                          plot={plot}
                          x={state.qx}
                          y={state.qy}
                          text={`Q(${es(state.qx)}, ${es(state.qy)})`}
                          color={qCol}
                          side={state.qx <= -4 ? 1 : -1}
                          dy={16}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P primera solución"
                        color={pCol}
                        step={24}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(MIN_COORD, Math.min(MAX_COORD, Math.round(plot.unx(mx)))),
                            py: Math.max(MIN_COORD, Math.min(MAX_COORD, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.qx)}
                        y={plot.y(state.qy)}
                        label="Punto Q segunda solución"
                        color={qCol}
                        step={24}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            qx: Math.max(MIN_COORD, Math.min(MAX_COORD, Math.round(plot.unx(mx)))),
                            qy: Math.max(MIN_COORD, Math.min(MAX_COORD, Math.round(plot.uny(my)))),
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
