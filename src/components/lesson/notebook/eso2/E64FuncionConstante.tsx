"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num, texLine } from "../derivadas-1bach/shared";

const DEPOSITO_SRC = "/lesson/notebook/funciones-2eso/deposito.png";

function DepositoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 18} y={y - 20} width={36} height={40} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 16} y={y} width={32} height={18} rx={2} fill="#60a5fa" fillOpacity={0.35} />
      <line x1={x - 16} y1={y} x2={x + 16} y2={y} stroke={C.curve} strokeWidth={1.6} />
      <path d={`M${x + 18},${y + 10} H${x + 25} V${y + 14}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

const Y_MIN = -2;
const Y_MAX = 7;

type State = { yA: number; yB: number; checked: boolean };
const INITIAL: State = { yA: 2, yB: 5, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    yA: Math.round(num(s.yA, INITIAL.yA, Y_MIN, Y_MAX)),
    yB: Math.round(num(s.yB, INITIAL.yB, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

export function checkFuncionConstante(yA: number, yB: number) {
  if (yA !== yB) {
    return {
      ok: false,
      message: `A está en altura ${es(yA)} y B en ${es(yB)}: la recta está inclinada y no es constante. Pon ambos puntos a la misma altura.`,
    };
  }
  if (yA !== 4) {
    return {
      ok: false,
      message: `Tu recta ya es constante (y = ${es(yA)}), pero el depósito debe mantenerse exactamente a altura 4 (y = 4).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: ambos puntos tienen altura 4 y forman la función constante y = 4, paralela al eje X.",
  };
}

export default function E64FuncionConstante() {
  const [state, setState] = useNotebookState("n2e-64", INITIAL, validate);
  const result = state.checked ? checkFuncionConstante(state.yA, state.yB) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El valor de y no depende de x",
      beats: 3,
      tutor: {
        say: ["En una función constante y = k, cambies lo que cambies x, el valor de y es siempre k."],
        doubts: [
          {
            id: "tiempo",
            label: "¿Qué pasa si aumenta x?",
            message: "Nada: si entras con tarifa plana de 5 €, pagas 5 € por 1 hora, por 2 horas o por 4 horas.",
          },
        ],
      },
    },
    {
      title: "Rectas horizontales",
      beats: 3,
      tutor: {
        say: ["Toda función constante y = k se representa con una recta paralela al eje X a altura k."],
        doubts: [
          {
            id: "pendiente",
            label: "¿Cuál es su pendiente?",
            message: "Su pendiente es m = 0, porque al avanzar x la altura y sube 0 unidades.",
          },
        ],
      },
    },
    {
      title: "Constante, lineal o vertical",
      beats: 3,
      tutor: {
        say: ["No confundas y = 4 (recta horizontal, sí es función) con x = 4 (recta vertical, no es función)."],
        doubts: [
          {
            id: "vertical",
            label: "¿Por qué x = 4 no es función?",
            message: "Porque para x = 4 habría infinitos valores de y a la vez, rompiendo el criterio de la vertical.",
          },
        ],
      },
    },
    {
      title: "Reto: depósito a nivel constante",
      done: solved,
      tutor: {
        say: ["Para que la recta sea constante debe ser horizontal (misma altura en A y B) y estar en y = 4."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Lleva A(1, y) y B(5, y) ambos hasta altura 4.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-64"
      title="Funciones constantes: y = k"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const hours = beat >= 1 ? [0, 1, 2, 3, 4] : [0, 1, 2];
          return (
            <>
              <PageHeading eyebrow="Explicar · y = k">El valor de y no depende de x</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El acceso a unas pistas de patinaje cuesta <strong>3 €</strong> para niños, <strong>5 €</strong>{" "}
                    para jóvenes y <strong>10 €</strong> para adultos, sin límite de tiempo.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para un joven, pase <strong>1, 2, 3 o 4 horas</strong>, siempre paga <strong>5 €</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="y = k \qquad \Rightarrow \qquad y = 5" />
                    <Note tone="blue">
                      En una <strong>función constante</strong>, el valor de <strong>y</strong> no depende de{" "}
                      <strong>x</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tarifa constante de 5 € independientemente de las horas">
                    <text x={52} y={48} fontSize={14} fill={C.muted}>
                      Entrada joven: y = 5 €
                    </text>
                    {hours.map((h, i) => {
                      const x = 66 + i * 76;
                      return (
                        <g key={h}>
                          <rect x={x} y={120} width={44} height={110} rx={6} fill={`${C.curve}2b`} stroke={C.curve} strokeWidth={1.7} />
                          <text x={x + 22} y={108} textAnchor="middle" fontSize={14} fill={C.curve}>
                            5 €
                          </text>
                          <text x={x + 22} y={252} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {h} h
                          </text>
                        </g>
                      );
                    })}
                    {beat >= 2 && (
                      <line x1={54} y1={120} x2={430} y2={120} stroke={C.tangent} strokeWidth={2.5} strokeDasharray="6 4" />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · paralelas al eje X">Rectas horizontales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La función <strong>y = k</strong> se representa con una <strong>recta paralela al eje X</strong>, a
                    distancia <strong>k</strong> de este.
                  </p>
                  <p>Niños: y = 3.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Jóvenes: y = 5.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Adultos: y = 10.</p>
                    <Note tone="green">
                      Su pendiente es <strong>m = 0</strong>: ni sube ni baja.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Funciones constantes y = 3, y = 5 e y = 10" xMin={-1} xMax={6} yMin={-1} yMax={11} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 3]} slope={0} color={C.tangent} />
                        <Tag plot={plot} x={4} y={3} text="y = 3 (niños)" color={C.tangent} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 5]} slope={0} color={C.curve} />
                            <Tag plot={plot} x={4} y={5} text="y = 5 (jóvenes)" color={C.curve} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 10]} slope={0} color="#b3423d" />
                            <Tag plot={plot} x={4} y={10} text="y = 10 (adultos)" color="#b3423d" side={-1} dy={16} />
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
              <PageHeading eyebrow="Comparar · no las confundas">Constante, lineal o vertical</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    • <strong>y = 4</strong>: no aparece <strong>x</strong>. Recta horizontal →{" "}
                    <strong>función constante</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      • <strong>y = 2x</strong> o <strong>y = 2x + 1</strong>: aparece <strong>x</strong> →{" "}
                      <strong>proporcionalidad o lineal</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      • <strong>x = 4</strong>: recta vertical. A x = 4 le corresponden infinitos valores de y →{" "}
                      <strong>no es función</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre y = 4, y = 2x + 1 y x = 4">
                    <rect x={20} y={48} width={132} height={154} rx={8} fill="#ffffff" stroke={C.tangent} strokeWidth={1.6} />
                    <line x1={32} y1={154} x2={140} y2={154} stroke="#cbd5e1" strokeWidth={1.2} />
                    <line x1={54} y1={64} x2={54} y2={186} stroke="#cbd5e1" strokeWidth={1.2} />
                    <line x1={32} y1={104} x2={140} y2={104} stroke={C.tangent} strokeWidth={3} />
                    <text x={86} y={226} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      y = 4
                    </text>
                    <text x={86} y={246} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Constante (sí)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={174} y={48} width={132} height={154} rx={8} fill="#ffffff" stroke={C.curve} strokeWidth={1.6} />
                        <line x1={186} y1={154} x2={294} y2={154} stroke="#cbd5e1" strokeWidth={1.2} />
                        <line x1={208} y1={64} x2={208} y2={186} stroke="#cbd5e1" strokeWidth={1.2} />
                        <line x1={186} y1={174} x2={290} y2={78} stroke={C.curve} strokeWidth={3} />
                        <text x={240} y={226} textAnchor="middle" fontSize={14} fill={C.curve}>
                          y = 2x + 1
                        </text>
                        <text x={240} y={246} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Lineal (sí)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={328} y={48} width={132} height={154} rx={8} fill="#ffffff" stroke="#b3423d" strokeWidth={1.6} />
                        <line x1={340} y1={154} x2={448} y2={154} stroke="#cbd5e1" strokeWidth={1.2} />
                        <line x1={362} y1={64} x2={362} y2={186} stroke="#cbd5e1" strokeWidth={1.2} />
                        <line x1={408} y1={66} x2={408} y2={186} stroke="#b3423d" strokeWidth={3} />
                        <text x={394} y={226} textAnchor="middle" fontSize={14} fill="#b3423d">
                          x = 4
                        </text>
                        <text x={394} y={246} textAnchor="middle" fontSize={12} fill={C.muted}>
                          No es función
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const slope = (state.yB - state.yA) / 4;
        const intercept = state.yA - slope;
        const lineCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Depósito a nivel constante</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Un depósito mantiene un nivel <strong>constante</strong> de <strong>4 m³</strong> con el paso de las
                  horas.
                </p>
                <Note tone="blue">
                  Arrastra <strong>A</strong> (en x = 1) y <strong>B</strong> (en x = 5) para construir la recta
                  horizontal <strong>y = 4</strong>.
                </Note>
                <Formula tex={texLine(slope, intercept)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: ajusta A y B a la función constante y = 4" xMin={0} xMax={6} yMin={Y_MIN} yMax={Y_MAX} xLabel="h" yLabel="m³">
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={DEPOSITO_SRC}
                          x={plot.right - 34}
                          y={plot.bottom - 34}
                          w={50}
                          h={50}
                          fallback={<DepositoFallback x={plot.right - 34} y={plot.bottom - 34} />}
                        />
                        <Line plot={plot} through={[1, state.yA]} slope={slope} color={lineCol} dashed={!solved} />
                        <line x1={plot.x(1)} y1={plot.top} x2={plot.x(1)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(5)} y1={plot.top} x2={plot.x(5)} y2={plot.bottom} stroke="#5856d61f" />
                        <Tag
                          plot={plot}
                          x={1}
                          y={state.yA}
                          text={`A(1, ${es(state.yA)})`}
                          color={lineCol}
                          side={1}
                        />
                        <Tag
                          plot={plot}
                          x={5}
                          y={state.yB}
                          text={`B(5, ${es(state.yB)})`}
                          color={lineCol}
                          side={-1}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.yA)}
                        label="Punto A en x = 1"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            yA: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(5)}
                        y={plot.y(state.yB)}
                        label="Punto B en x = 5"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            yB: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
