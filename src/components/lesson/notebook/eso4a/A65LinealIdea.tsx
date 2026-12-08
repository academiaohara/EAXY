"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { useTween } from "../tween";

const MUELLE_SRC = "/lesson/notebook/lineales-1-4esoa/muelle-pesas.png";

function MuelleFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <line x1={x - 10} y1={y - 20} x2={x + 10} y2={y - 20} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <path
        d={`M ${x} ${y - 20} L ${x} ${y - 14} L ${x - 7} ${y - 10} L ${x + 7} ${y - 5} L ${x - 7} ${y} L ${x + 7} ${y + 5} L ${x} ${y + 9} L ${x} ${y + 13}`}
        fill="none"
        stroke={C.curve}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <rect x={x - 8} y={y + 13} width={16} height={11} rx={2} fill="#fef3c7" stroke={C.ink} strokeWidth={1.6} />
    </g>
  );
}

const X_MIN = 0;
const X_MAX = 6;
const Y_MIN = 0;
const Y_MAX = 130;

export type LinealIdeaState = {
  y0: number;
  px: number;
  py: number;
  y6: number;
  checked: boolean;
};

export const INITIAL_IDEA_4ESO: LinealIdeaState = {
  y0: 15,
  px: 2,
  py: 60,
  y6: 90,
  checked: false,
};

const snap5 = (v: number) => Math.max(Y_MIN, Math.min(Y_MAX, Math.round(v / 5) * 5));

const validate = (raw: unknown): LinealIdeaState => {
  const s = (raw ?? {}) as Partial<LinealIdeaState>;
  return {
    y0: snap5(num(s.y0, INITIAL_IDEA_4ESO.y0, Y_MIN, Y_MAX)),
    px: Math.round(num(s.px, INITIAL_IDEA_4ESO.px, 1, 5)),
    py: snap5(num(s.py, INITIAL_IDEA_4ESO.py, Y_MIN, Y_MAX)),
    y6: snap5(num(s.y6, INITIAL_IDEA_4ESO.y6, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto del muelle y = 30 + 15x en el dominio [0, 6]. */
export function checkLinealIdea4Eso(y0: number, px: number, py: number, y6: number) {
  if (y0 !== 30) {
    return {
      ok: false,
      message: `Sin peso (x = 0), el muelle mide 30 cm, no ${es(y0)} cm. Ajusta A hasta (0, 30).`,
    };
  }
  if (y6 !== 120) {
    return {
      ok: false,
      message: `Con el peso máximo x = 6 kg, la longitud es 30 + 15 · 6 = 120 cm, pero has colocado B en (6, ${es(y6)}).`,
    };
  }
  if (py !== 75) {
    return {
      ok: false,
      message: `El punto P debe marcar cuándo el muelle mide 75 cm, pero está a altura ${es(py)} cm.`,
    };
  }
  if (px !== 3) {
    return {
      ok: false,
      message: `Para que y = 30 + 15x alcance 75 cm ha de ser x = 3 kg, no x = ${es(px)} kg.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: A(0, 30), P(3, 75) y B(6, 120) trazan y = 30 + 15x en el dominio [0, 6] con recorrido [30, 120].",
  };
}

function texSpringLine(y0: number, y6: number) {
  const m = (y6 - y0) / 6;
  const nTex = notebookNumber(y0, 2).tex;
  if (m === 0) return `y = ${nTex}`;
  const mAbs = notebookNumber(Math.abs(m), 2).tex;
  const term = mAbs === "1" ? "x" : `${mAbs}x`;
  return `y = ${nTex} ${m > 0 ? "+" : "-"} ${term}`;
}

function SpringGraphPage0({ beat }: { beat: number }) {
  const endX = useTween(beat >= 2 ? 6 : beat === 1 ? 4 : 1, beat);
  const endY = 30 + 15 * endX;
  return (
    <CartesianPlane
      label="Alargamiento del muelle y = 30 + 15x"
      xMin={0}
      xMax={6}
      yMin={0}
      yMax={130}
      xLabel="kg"
      yLabel="cm"
    >
      {(plot) => (
        <g pointerEvents="none">
          <Sketch
            src={MUELLE_SRC}
            x={plot.left + 44}
            y={plot.top + 32}
            w={38}
            h={50}
            fallback={<MuelleFallback x={plot.left + 44} y={plot.top + 32} />}
          />
          <line
            x1={plot.x(0)}
            y1={plot.y(30)}
            x2={plot.x(endX)}
            y2={plot.y(endY)}
            stroke={C.curve}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <circle cx={plot.x(0)} cy={plot.y(30)} r={5.5} fill={C.ink} />
          <Tag plot={plot} x={0} y={30} text="(0, 30)" color={C.ink} side={1} dy={16} />
          {beat >= 1 && (
            <>
              <path
                d={`M ${plot.x(0)} ${plot.y(30)} H ${plot.x(4)} V ${plot.y(90)}`}
                fill="none"
                stroke={C.secant}
                strokeDasharray="4 4"
                strokeWidth={2}
              />
              <circle cx={plot.x(4)} cy={plot.y(90)} r={5.5} fill={C.point} />
              <Tag plot={plot} x={4} y={90} text="(4, 90)" color={C.point} side={-1} dy={-10} />
            </>
          )}
          {beat >= 2 && (
            <>
              <circle cx={plot.x(3)} cy={plot.y(75)} r={5} fill={C.tangent} />
              <Tag plot={plot} x={3} y={75} text="(3, 75)" color={C.tangent} side={1} dy={16} />
              <circle cx={plot.x(6)} cy={plot.y(120)} r={5.5} fill={C.curve} />
              <Tag plot={plot} x={6} y={120} text="(6, 120)" color={C.curve} side={-1} dy={-10} />
            </>
          )}
        </g>
      )}
    </CartesianPlane>
  );
}

export default function A65LinealIdea() {
  const [state, setState] = useNotebookState("n4a-65", INITIAL_IDEA_4ESO, validate);
  const result = state.checked ? checkLinealIdea4Eso(state.y0, state.px, state.py, state.y6) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un muelle que se alarga",
      beats: 3,
      tutor: {
        say: ["La longitud del muelle suma 30 cm iniciales más 15 cm por cada kilo: y = 30 + 15x."],
        doubts: [
          {
            id: "proporcional",
            label: "¿Qué significa variaciones proporcionales?",
            message: "Si duplicas el peso que añades, el alargamiento extra también se duplica: cada kilo aporta siempre 15 cm.",
          },
        ],
      },
    },
    {
      title: "Mismo avance, misma subida",
      beats: 3,
      tutor: {
        say: ["En una función lineal, igual aumento en x produce siempre el mismo aumento en y."],
        doubts: [
          {
            id: "ritmo",
            label: "¿Por qué sube lo mismo de 1 a 3 kg que de 3 a 5 kg?",
            message: "En ambos tramos Δx = 2 kg, y como el ritmo es 15 cm/kg, y aumenta 2 · 15 = 30 cm en los dos.",
          },
        ],
      },
    },
    {
      title: "Dominio y recorrido del problema",
      beats: 3,
      tutor: {
        say: ["Aunque una recta matemática es infinita, el contexto real limita el dominio a [0, 6] kg."],
        doubts: [
          {
            id: "dominio",
            label: "¿Por qué no seguimos más allá de 6 kg?",
            message: "Porque con más de 6 kg el muelle se deforma y deja de cumplir la ley lineal. Así, el recorrido queda en [30, 120] cm.",
          },
        ],
      },
    },
    {
      title: "Reto: muelle hasta 120 cm",
      done: solved,
      tutor: {
        say: ["Coloca A(0, 30) sin peso, P(3, 75) en 75 cm y B(6, 120) en el extremo del dominio."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sin peso y = 30. Para y = 75 resuelve 30 + 15x = 75 → x = 3. Con 6 kg, y = 30 + 90 = 120.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-65"
      title="1. Idea de función lineal"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_IDEA_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · variaciones proporcionales">Un muelle que se alarga</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un muelle sin estirar mide <strong>30 cm</strong> y se alarga <strong>15 cm</strong> por cada kilo
                    que colgamos. La longitud <strong>y</strong> (cm) según el peso <strong>x</strong> (kg) es:
                  </p>
                  <Formula tex="y = 30 + 15x" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Con <strong>4 kg</strong>: y = 30 + 15 · 4 = <strong>90 cm</strong>.
                      <br />
                      Para alcanzar <strong>75 cm</strong>: 30 + 15x = 75 ⇒ <strong>x = 3 kg</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Cuando las variaciones de la causa influyen <strong>proporcionalmente</strong> en las del efecto,
                      la función es <strong>lineal</strong> y su gráfica es una <strong>recta</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <SpringGraphPage0 beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · ritmo constante">Mismo avance, misma subida</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Observa qué ocurre al aumentar el peso de <strong>2 en 2 kg</strong>:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      De <strong>1 kg</strong> (45 cm) a <strong>3 kg</strong> (75 cm): Δx = 2 kg y el muelle se alarga{" "}
                      <strong>30 cm</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      De <strong>3 kg</strong> (75 cm) a <strong>5 kg</strong> (105 cm): Δx = 2 kg y vuelve a alargarse{" "}
                      <strong>30 cm</strong> (2 · 15).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Escalones iguales de variación en y = 30 + 15x"
                    xMin={0}
                    xMax={6}
                    yMin={0}
                    yMax={130}
                    xLabel="kg"
                    yLabel="cm"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(30)}
                          x2={plot.x(6)}
                          y2={plot.y(120)}
                          stroke={C.curve}
                          strokeWidth={3}
                        />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(1)} ${plot.y(45)} H ${plot.x(3)} V ${plot.y(75)}`}
                              fill="none"
                              stroke={C.point}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <circle cx={plot.x(1)} cy={plot.y(45)} r={5} fill={C.point} />
                            <circle cx={plot.x(3)} cy={plot.y(75)} r={5} fill={C.point} />
                            <Tag plot={plot} x={2} y={45} text="+2 kg" color={C.point} side={1} dy={16} />
                            <Tag plot={plot} x={3} y={60} text="+30 cm" color={C.point} side={1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <path
                              d={`M ${plot.x(3)} ${plot.y(75)} H ${plot.x(5)} V ${plot.y(105)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <circle cx={plot.x(5)} cy={plot.y(105)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={4} y={75} text="+2 kg" color={C.tangent} side={1} dy={16} />
                            <Tag plot={plot} x={5} y={90} text="+30 cm" color={C.tangent} side={1} dy={4} />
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
              <PageHeading eyebrow="Comparar · modelo real frente a recta">Dominio y recorrido del problema</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El muelle solo se estudia para pesos en <strong>[0, 6] kg</strong>: más peso lo deteriora.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Dominio } [0, 6] \;\longrightarrow\; \text{Recorrido } [30, 120]" />
                    <Note tone="green">
                      Con el peso máximo <strong>x = 6 kg</strong>, y(6) = 30 + 90 = <strong>120 cm</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Fuera de <strong>[0, 6]</strong> (tramo rojo discontinuo), la fórmula sigue dibujando una recta,
                      pero ya no representa al muelle real.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Dominio [0, 6] y recorrido [30, 120] del muelle"
                    xMin={-1}
                    xMax={8}
                    yMin={0}
                    yMax={150}
                    xLabel="kg"
                    yLabel="cm"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(-1)}
                              y1={plot.y(15)}
                              x2={plot.x(0)}
                              y2={plot.y(30)}
                              stroke={INK.red}
                              strokeDasharray="6 4"
                              strokeWidth={2.3}
                            />
                            <line
                              x1={plot.x(6)}
                              y1={plot.y(120)}
                              x2={plot.x(8)}
                              y2={plot.y(150)}
                              stroke={INK.red}
                              strokeDasharray="6 4"
                              strokeWidth={2.3}
                            />
                            <Tag plot={plot} x={7} y={135} text="fuera del dominio" color={INK.red} side={-1} dy={18} />
                          </>
                        )}
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(30)}
                          x2={plot.x(6)}
                          y2={plot.y(120)}
                          stroke={C.curve}
                          strokeWidth={3.2}
                          strokeLinecap="round"
                        />
                        <circle cx={plot.x(0)} cy={plot.y(30)} r={5.5} fill={C.tangent} />
                        <Tag plot={plot} x={0} y={30} text="(0, 30)" color={C.tangent} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.x(6)}
                              y1={plot.y(0)}
                              x2={plot.x(6)}
                              y2={plot.y(120)}
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={1.6}
                            />
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(120)}
                              x2={plot.x(6)}
                              y2={plot.y(120)}
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={1.6}
                            />
                            <circle cx={plot.x(6)} cy={plot.y(120)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={6} y={120} text="(6, 120)" color={C.tangent} side={-1} dy={-10} />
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

        const slope = (state.y6 - state.y0) / 6;
        const lineCol = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Reto: muelle hasta 120 cm
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la gráfica del muelle (<strong>30 cm</strong> iniciales y <strong>15 cm/kg</strong>) en el
                  dominio <strong>[0, 6]</strong>:
                </p>
                <Note tone="blue">
                  1. Lleva <strong>A</strong> (x = 0) a la longitud inicial sin peso.
                  <br />
                  2. Sitúa <strong>B</strong> (x = 6) en la longitud máxima.
                  <br />
                  3. Coloca <strong>P</strong> en el punto donde el muelle mide <strong>75 cm</strong>.
                </Note>
                <Formula tex={texSpringLine(state.y0, state.y6)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: construye y = 30 + 15x en [0, 6]"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                  xLabel="kg"
                  yLabel="cm"
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={MUELLE_SRC}
                          x={plot.left + 44}
                          y={plot.top + 32}
                          w={36}
                          h={48}
                          fallback={<MuelleFallback x={plot.left + 44} y={plot.top + 32} />}
                        />
                        <line x1={plot.x(6)} y1={plot.top} x2={plot.x(6)} y2={plot.bottom} stroke="#5856d61f" />
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(75)}
                          x2={plot.x(6)}
                          y2={plot.y(75)}
                          stroke="#5856d626"
                          strokeDasharray="4 4"
                        />
                        <Line plot={plot} through={[0, state.y0]} slope={slope} color={lineCol} dashed={!solved} />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.y0}
                          text={`A(0, ${es(state.y0)})`}
                          color={lineCol}
                          side={1}
                          dy={state.y0 >= 115 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`P(${es(state.px)}, ${es(state.py)})`}
                          color={solved ? C.tangent : C.point}
                          side={state.px >= 5 ? -1 : 1}
                          dy={state.py >= 115 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={6}
                          y={state.y6}
                          text={`B(6, ${es(state.y6)})`}
                          color={lineCol}
                          side={-1}
                          dy={state.y6 >= 115 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.y0)}
                        label="Punto A sin peso"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(5))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y0: snap5(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P a 75 cm"
                        color={solved ? C.tangent : C.point}
                        step={35}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(1, Math.min(5, Math.round(plot.unx(mx)))),
                            py: snap5(plot.uny(my)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(6)}
                        y={plot.y(state.y6)}
                        label="Punto B en el máximo 6 kg"
                        color={lineCol}
                        step={Math.abs(plot.y(0) - plot.y(5))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            y6: snap5(plot.uny(my)),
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
