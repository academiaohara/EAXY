"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num, texLine } from "../derivadas-1bach/shared";

const X_MIN = -2;
const X_MAX = 5;
const Y_MIN = -4;
const Y_MAX = 9;

type State = { n: number; m: number; checked: boolean };
const INITIAL: State = { n: -1, m: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    n: Math.round(num(s.n, INITIAL.n, -3, 6)),
    m: Math.round(num(s.m, INITIAL.m, -4, 4)),
    checked: s.checked === true,
  };
};

export function checkFuncionLineal(n: number, m: number) {
  if (n !== 3) {
    return {
      ok: false,
      message: `Tu ordenada en el origen es n = ${es(n)} (corta al eje Y en (0, ${es(n)})). Lleva N hasta (0, 3).`,
    };
  }
  if (m !== 2) {
    return {
      ok: false,
      message: `La recta azul tiene pendiente 2, pero la tuya tiene pendiente m = ${es(m)}. Mueve H en x = 1 para que suba 2 unidades desde N.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con n = 3 y m = 2 la recta y = 2x + 3 es paralela a y = 2x − 2.",
  };
}

export default function E63FuncionLineal() {
  const [state, setState] = useNotebookState("n2e-63", INITIAL, validate);
  const result = state.checked ? checkFuncionLineal(state.n, state.m) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una cuota fija y un precio por hora",
      beats: 3,
      tutor: {
        say: ["Al añadir una cantidad fija n al precio por hora mx se obtiene una función lineal y = mx + n."],
        doubts: [
          {
            id: "origen",
            label: "¿Pasa por (0, 0)?",
            message: "No cuando n ≠ 0: con x = 0 horas ya pagas 1,50 € de entrada, así que pasa por (0; 1,5).",
          },
        ],
      },
    },
    {
      title: "Pendiente y ordenada en el origen",
      beats: 3,
      tutor: {
        say: ["En y = mx + n, n indica el corte con el eje Y y m indica cuánto sube o baja por cada unidad de x."],
        doubts: [
          {
            id: "diferencia",
            label: "¿Qué relación hay con y = mx?",
            message: "Si n = 0, la función lineal y = mx + 0 es una función de proporcionalidad y pasa por el origen.",
          },
        ],
      },
    },
    {
      title: "Rectas paralelas",
      beats: 3,
      tutor: {
        say: ["Dos rectas con la misma pendiente m tienen la misma inclinación y son paralelas."],
        doubts: [
          {
            id: "corte",
            label: "¿Llegan a cortarse?",
            message: "No: suben exactamente igual de rápido (2 unidades por cada x) y mantienen siempre la misma separación vertical.",
          },
        ],
      },
    },
    {
      title: "Reto: construye la paralela",
      done: solved,
      tutor: {
        say: ["Fija primero el corte con el eje Y en N(0, 3) y ajusta H para igualar la pendiente 2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Coloca N en (0, 3) y H en (1, 5), ya que 3 + 2 = 5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-63"
      title="Funciones lineales: y = mx + n"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const hours = [1, 2, 3, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · cuota fija + variación">Una cuota fija y un precio por hora</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Alquilar una canoa cuesta <strong>1,50 €</strong> de entrada al recinto más <strong>1 €</strong> por
                    cada hora.
                  </p>
                  <p>Con 0 horas ya se pagan los 1,50 €: el punto <strong>(0; 1,5)</strong>.</p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada hora más sube <strong>1 €</strong>: 2,5 €, 3,5 €, 4,5 €…
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los puntos están en una recta que no sale de (0, 0):</p>
                    <Formula tex="y = x + 1{,}5" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Coste de la canoa: 1,5 € de entrada más 1 € por hora" xMin={0} xMax={5} yMin={0} yMax={7} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && <Line plot={plot} through={[0, 1.5]} slope={1} color={C.curve} />}
                        {/* La entrada: una barra vertical de 1,5 sobre el eje Y. */}
                        <line x1={plot.x(0)} y1={plot.y(0)} x2={plot.x(0)} y2={plot.y(1.5)} stroke={C.point} strokeWidth={6} />
                        <circle cx={plot.x(0)} cy={plot.y(1.5)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={1.5} text="entrada 1,5 €" color={C.point} side={1} dy={20} />
                        {beat >= 1 &&
                          hours.map((h) => (
                            <g key={h}>
                              <path
                                d={`M ${plot.x(h - 1)} ${plot.y(h + 0.5)} H ${plot.x(h)} V ${plot.y(h + 1.5)}`}
                                fill="none"
                                stroke={C.tangent}
                                strokeDasharray="4 4"
                                strokeWidth={2}
                              />
                              <circle cx={plot.x(h)} cy={plot.y(h + 1.5)} r={5.5} fill={C.point} />
                            </g>
                          ))}
                        {beat >= 1 && (
                          <text x={plot.x(4) + 10} y={plot.y(5) + 5} fontSize={14} fill={C.tangent}>
                            +1
                          </text>
                        )}
                        {beat >= 2 && <Tag plot={plot} x={2} y={3.5} text="y = x + 1,5" color={C.curve} side={-1} dy={-12} />}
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
              <PageHeading eyebrow="Explicar · y = mx + n">Pendiente y ordenada en el origen</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La ecuación <strong>y = mx + n</strong> se representa con una recta:
                  </p>
                  <p>
                    • <strong>n</strong> es la <strong>ordenada en el origen</strong>: la recta corta al eje Y en{" "}
                    <strong>(0, n)</strong>. En la canoa, n = 1,5.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      • <strong>m</strong> es la <strong>pendiente</strong>: lo que sube <strong>y</strong> al
                      avanzar 1 unidad en <strong>x</strong>. En la canoa, m = 1.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Si <strong>n = 0</strong>, la recta y = x pasa por (0, 0): es una función de proporcionalidad,
                      paralela a la anterior.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Ordenada en el origen y pendiente de y = x + 1,5, y la recta y = x por el origen" xMin={-1} xMax={5} yMin={-1} yMax={7} xLabel="x" yLabel="y">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 1.5]} slope={1} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(1.5)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={1.5} text="n = 1,5" color={C.point} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(1)} ${plot.y(2.5)} H ${plot.x(2)} V ${plot.y(3.5)}`}
                              fill="none"
                              stroke={C.curve}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={2} y={3} text="+1" color={C.curve} side={1} dy={5} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={1} color={C.muted} dashed />
                            <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.muted} />
                            <Tag plot={plot} x={4} y={4} text="y = x" color={C.muted} side={1} dy={20} />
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
              <PageHeading eyebrow="Explicar · misma pendiente">Rectas paralelas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dos ecuaciones con la <strong>misma pendiente</strong> se representan con{" "}
                    <strong>rectas paralelas</strong>: solo cambia dónde cortan al eje Y.
                  </p>
                  <Formula tex="y = 2x + 1" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = 2x - 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Ambas tienen <strong>m = 2</strong>: nunca se cortan porque suben igual de rápido.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas paralelas y = 2x + 1 e y = 2x − 3" xMin={-3} xMax={4} yMin={-5} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 1]} slope={2} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(1)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={0} y={1} text="(0, 1)" color={C.curve} side={-1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, -3]} slope={2} color="#b3423d" />
                            <circle cx={plot.x(0)} cy={plot.y(-3)} r={5.5} fill="#b3423d" />
                            <Tag plot={plot} x={0} y={-3} text="(0, −3)" color="#b3423d" side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <path
                              d={`M ${plot.x(1)} ${plot.y(3)} H ${plot.x(2)} V ${plot.y(5)}`}
                              fill="none"
                              stroke={C.curve}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <path
                              d={`M ${plot.x(1)} ${plot.y(-1)} H ${plot.x(2)} V ${plot.y(1)}`}
                              fill="none"
                              stroke="#b3423d"
                              strokeDasharray="4 4"
                              strokeWidth={2}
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

        const hy = state.n + state.m;
        const lineCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye la paralela</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye una recta <strong>paralela</strong> a la recta azul (<strong>y = 2x − 2</strong>) que corte
                  al eje Y en <strong>(0, 3)</strong>.
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>N</strong> sobre el eje Y hasta su ordenada en el origen.
                  <br />
                  2. Arrastra <strong>H</strong> (en x = 1) para igualar la pendiente.
                </Note>
                <Formula tex={texLine(state.m, state.n)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye y = 2x + 3 paralela a y = 2x − 2" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, -2]} slope={2} color={C.curve} dashed />
                        <Tag plot={plot} x={2} y={2} text="y = 2x − 2" color={C.curve} side={1} dy={16} />
                        <Line plot={plot} through={[0, state.n]} slope={state.m} color={lineCol} dashed={!solved} />
                        <line x1={plot.x(1)} y1={plot.top} x2={plot.x(1)} y2={plot.bottom} stroke="#5856d61f" />
                        <path
                          d={`M ${plot.x(0)} ${plot.y(state.n)} H ${plot.x(1)} V ${plot.y(hy)}`}
                          fill="none"
                          stroke={lineCol}
                          strokeDasharray="4 4"
                          strokeWidth={1.8}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.n}
                          text={`N(0, ${es(state.n)})`}
                          color={solved ? C.tangent : C.curve}
                          side={-1}
                        />
                        <Tag
                          plot={plot}
                          x={1}
                          y={hy}
                          text={`H(1, ${es(hy)})`}
                          color={lineCol}
                          side={1}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.n)}
                        label="Ordenada en el origen N"
                        color={solved ? C.tangent : C.curve}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            n: Math.max(-3, Math.min(6, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(hy)}
                        label="Asa de pendiente H"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) => {
                          const targetY = Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py))));
                          setState((s) => ({
                            ...s,
                            m: Math.max(-4, Math.min(4, targetY - s.n)),
                            checked: false,
                          }));
                        }}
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
