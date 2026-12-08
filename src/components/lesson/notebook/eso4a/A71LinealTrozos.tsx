"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";

const X_MIN = -4;
const X_MAX = 6;
const Y_MIN = -4;
const Y_MAX = 6;

type State = { yA: number; yB: number; yC: number; yD: number; checked: boolean };
const INITIAL: State = { yA: 1, yB: -1, yC: 2, yD: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    yA: Math.round(num(s.yA, INITIAL.yA, Y_MIN, Y_MAX)),
    yB: Math.round(num(s.yB, INITIAL.yB, Y_MIN, Y_MAX)),
    yC: Math.round(num(s.yC, INITIAL.yC, Y_MIN, Y_MAX)),
    yD: Math.round(num(s.yD, INITIAL.yD, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de función definida a trozos:
 * f(x) = { −2 (x < 0) ; x + 1 (0 ≤ x < 3) ; 4 (x ≥ 3) }.
 */
export function checkFuncionTrozos4Eso(yA: number, yB: number, yC: number, yD: number) {
  if (yA !== -2) {
    return {
      ok: false,
      message: `En el primer tramo (x < 0), la función vale −2, pero has situado A en altura ${es(yA)}.`,
    };
  }
  if (yB !== 1) {
    return {
      ok: false,
      message: `En el tramo central (0 ≤ x < 3), f(0) = 0 + 1 = 1, pero has situado B en (0, ${es(yB)}).`,
    };
  }
  if (yC !== 4) {
    return {
      ok: false,
      message: `Al llegar a x = 3, el tramo x + 1 alcanza altura 3 + 1 = 4, pero has situado C en (3, ${es(yC)}).`,
    };
  }
  if (yD !== 4) {
    return {
      ok: false,
      message: `En el tercer tramo (x ≥ 3), f(x) = 4 empalma con el segundo tramo, pero has situado D en altura ${es(yD)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: f(x) vale −2 para x < 0 (salto en x = 0), x + 1 en [0, 3) y empalma con 4 para x ≥ 3.",
  };
}

function plainMiddleSegment(yB: number, yC: number) {
  const m = (yC - yB) / 3;
  const n = yB;
  if (Math.abs(m) < 1e-9) return es(n);
  const mm = notebookNumber(m, 2);
  const mStr = m === 1 ? "x" : m === -1 ? "−x" : `${mm.plain}x`;
  if (n === 0) return mStr;
  return `${mStr} ${n > 0 ? "+" : "−"} ${Math.abs(n)}`;
}

export default function A71LinealTrozos() {
  const [state, setState] = useNotebookState("n4a-71", INITIAL, validate);
  const result = state.checked
    ? checkFuncionTrozos4Eso(state.yA, state.yB, state.yC, state.yD)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un tramo para cada intervalo",
      beats: 3,
      tutor: {
        say: ["Mira primero en qué intervalo cae x y evalúa únicamente la expresión de ese tramo."],
        doubts: [
          {
            id: "extremo",
            label: "¿Qué fórmula uso justo en x = 3?",
            message: "La que lleva el signo ≤: 3 ≤ 3, así que f(3) = 3 + 4 = 7.",
          },
        ],
      },
    },
    {
      title: "¿Empalman o hay salto?",
      beats: 3,
      tutor: {
        say: ["Compara el valor al que llega un tramo con el que empieza el siguiente; el círculo ● indica el punto incluido."],
        doubts: [
          {
            id: "circulos",
            label: "¿Qué significa el círculo vacío ○ en (0, −3)?",
            message: "Que el primer tramo se acerca hasta (0, −3) sin tomar ese valor: en x = 0 manda el segundo tramo, f(0) = 1.",
          },
        ],
      },
    },
    {
      title: "De la gráfica a la fórmula",
      beats: 3,
      tutor: {
        say: ["Recorre la gráfica de izquierda a derecha: halla la ecuación de cada trozo y anota su intervalo."],
        doubts: [
          {
            id: "central",
            label: "¿Cómo saco la fórmula del tramo inclinado?",
            message: "Pasa por (−1, −2) y (1, 2): pendiente m = 4/2 = 2 y pasa por (0, 0), así que es y = 2x.",
          },
        ],
      },
    },
    {
      title: "Reto: construye la función a trozos",
      done: solved,
      tutor: {
        say: ["Ajusta el tramo constante izquierdo (x < 0), los extremos del tramo central y el tramo derecho (x ≥ 3)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pon A en y = −2, el tramo central desde B(0, 1) hasta C(3, 4), y D en y = 4.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-71"
      title="Funciones definidas a trozos"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · leer la llave">Un tramo para cada intervalo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada condición de <strong>x</strong> elige una expresión distinta:</p>
                  <Formula
                    tex={String.raw`f(x) = \begin{cases} x + 4 & x \le 3 \\ -2x + 13 & 3 < x < 6 \\ 1 & x \ge 6 \end{cases}`}
                  />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      En el corte <strong>x = 3</strong> cumple x ≤ 3: <strong>f(3) = 3 + 4 = 7</strong>.
                      <br />
                      Para <strong>x = 4</strong> (3 &lt; 4 &lt; 6): <strong>f(4) = −2·4 + 13 = 5</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Para <strong>x = 10</strong> (10 ≥ 6): tramo constante <strong>f(10) = 1</strong>. Todos los
                      tramos empalman sin salto.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Función definida en tres tramos continuos" xMin={-2} xMax={9} yMin={0} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x <= 3 ? x + 4 : NaN)} color={C.curve} />
                        <circle cx={plot.x(3)} cy={plot.y(7)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={3} y={7} text="(3, 7)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x > 3 && x < 6 ? -2 * x + 13 : NaN)} color={C.point} />
                            <circle cx={plot.x(4)} cy={plot.y(5)} r={5} fill={C.point} />
                            <Tag plot={plot} x={4} y={5} text="f(4) = 5" color={C.point} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 6 ? 1 : NaN)} color={C.tangent} />
                            <circle cx={plot.x(6)} cy={plot.y(1)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={7.5} y={1} text="y = 1" color={C.tangent} side={-1} dy={-10} />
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
              <PageHeading eyebrow="Explicar · extremos y saltos">¿Empalman o hay salto?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Analizamos qué ocurre en el corte <strong>x = 0</strong>:</p>
                  <Formula
                    tex={String.raw`f(x) = \begin{cases} -3 & x < 0 \\ 2x + 1 & x \ge 0 \end{cases}`}
                  />
                  <Reveal at={1} beat={beat}>
                    <p>
                      A la izquierda tiende a <strong>−3</strong> (<strong>○</strong>, no pertenece). En x = 0 vale{" "}
                      <strong>f(0) = 1</strong> (<strong>●</strong>, sí pertenece).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Hay un <strong>salto de 4 unidades</strong> entre −3 y 1: los tramos no empalman y la función es{" "}
                      <strong>discontinua</strong> en x = 0.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Función con discontinuidad de salto en x = 0" xMin={-4} xMax={4} yMin={-4} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x < 0 ? -3 : NaN)} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(-3)} r={5.5} fill="#ffffff" stroke={C.curve} strokeWidth={2.3} />
                        <Tag plot={plot} x={0} y={-3} text="(0, −3) ○" color={C.curve} side={1} dy={6} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 0 ? 2 * x + 1 : NaN)} color={C.point} />
                            <circle cx={plot.x(0)} cy={plot.y(1)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={0} y={1} text="f(0) = 1 ●" color={C.point} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(-3)}
                              x2={plot.x(0)}
                              y2={plot.y(1)}
                              stroke={INK.red}
                              strokeWidth={2.4}
                              strokeDasharray="4 4"
                            />
                            <Tag plot={plot} x={0} y={-1} text="salto = 4" color={INK.red} side={1} dy={4} />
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
              <PageHeading eyebrow="Explicar · lectura de izquierda a derecha">De la gráfica a la fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para escribir la fórmula de una gráfica a trozos se recorre de izquierda a derecha:</p>
                  <Note tone="blue">
                    1. Hasta <strong>x = −1</strong>: recta horizontal <strong>y = −2</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      2. Entre <strong>−1 ≤ x &lt; 1</strong>: recta por (−1, −2) y (1, 2), es decir{" "}
                      <strong>y = 2x</strong> (así <strong>f(0,5) = 1</strong>).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula
                      tex={String.raw`f(x) = \begin{cases} -2 & x < -1 \\ 2x & -1 \le x < 1 \\ 2 & x \ge 1 \end{cases}`}
                    />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tres tramos continuos de izquierda a derecha" xMin={-4} xMax={4} yMin={-3} yMax={3}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x < -1 ? -2 : NaN)} color={C.curve} />
                        <Tag plot={plot} x={-2.5} y={-2} text="y = −2" color={C.curve} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= -1 && x < 1 ? 2 * x : NaN)} color={C.point} />
                            <circle cx={plot.x(-1)} cy={plot.y(-2)} r={5} fill={C.point} />
                            <circle cx={plot.x(0.5)} cy={plot.y(1)} r={4.5} fill={C.point} />
                            <Tag plot={plot} x={0.5} y={1} text="(0,5; 1)" color={C.point} side={1} dy={14} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 1 ? 2 : NaN)} color={C.tangent} />
                            <circle cx={plot.x(1)} cy={plot.y(2)} r={5} fill={C.tangent} />
                            <Tag plot={plot} x={2.5} y={2} text="y = 2" color={C.tangent} side={-1} dy={-10} />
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

        const midSlope = (state.yC - state.yB) / 3;
        const leftCol = solved ? C.tangent : C.curve;
        const midCol = solved ? C.tangent : C.point;
        const rightCol = solved ? C.tangent : C.secant;
        const jumpZero = state.yA !== state.yB;
        const joinThree = state.yC === state.yD;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Construye la función a trozos
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>Ajusta los puntos sobre la gráfica para construir:</p>
                <Formula
                  tex={String.raw`f(x) = \begin{cases} -2 & x < 0 \\ x + 1 & 0 \le x < 3 \\ 4 & x \ge 3 \end{cases}`}
                />
                <Note tone="blue">
                  Tramo actual en [0, 3): <strong>y = {plainMiddleSegment(state.yB, state.yC)}</strong>.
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
                  label="Reto: construye la función a trozos"
                  xMin={X_MIN}
                  xMax={X_MAX}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(-2)} y1={plot.top} x2={plot.x(-2)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke="#5856d61f" />
                        <line x1={plot.x(5)} y1={plot.top} x2={plot.x(5)} y2={plot.bottom} stroke="#5856d61f" />
                        <Curve plot={plot} f={(x) => (x < 0 ? state.yA : NaN)} color={leftCol} dashed={!solved} />
                        <Curve
                          plot={plot}
                          f={(x) => (x >= 0 && x < 3 ? state.yB + midSlope * x : NaN)}
                          color={midCol}
                          dashed={!solved}
                        />
                        <Curve plot={plot} f={(x) => (x >= 3 ? state.yD : NaN)} color={rightCol} dashed={!solved} />
                        <circle
                          cx={plot.x(0)}
                          cy={plot.y(state.yA)}
                          r={5}
                          fill={jumpZero ? "#ffffff" : leftCol}
                          stroke={leftCol}
                          strokeWidth={2.2}
                        />
                        {!joinThree && (
                          <circle
                            cx={plot.x(3)}
                            cy={plot.y(state.yC)}
                            r={5}
                            fill="#ffffff"
                            stroke={midCol}
                            strokeWidth={2.2}
                          />
                        )}
                        <circle cx={plot.x(3)} cy={plot.y(state.yD)} r={5} fill={rightCol} />
                        <Tag
                          plot={plot}
                          x={-2}
                          y={state.yA}
                          text={`A: y = ${es(state.yA)}`}
                          color={leftCol}
                          side={-1}
                          dy={state.yA >= 5 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={state.yB}
                          text={`B(0, ${es(state.yB)})`}
                          color={midCol}
                          side={1}
                          dy={state.yB >= 5 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={3}
                          y={state.yC}
                          text={`C(3, ${es(state.yC)})`}
                          color={midCol}
                          side={-1}
                          dy={state.yC >= 5 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={5}
                          y={state.yD}
                          text={`D: y = ${es(state.yD)}`}
                          color={rightCol}
                          side={-1}
                          dy={18}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(-2)}
                        y={plot.y(state.yA)}
                        label="Altura A del primer tramo (x < 0)"
                        color={leftCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yA: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(0)}
                        y={plot.y(state.yB)}
                        label="Inicio B del tramo central en x = 0"
                        color={midCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yB: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(state.yC)}
                        label="Fin C del tramo central en x = 3"
                        color={midCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yC: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(5)}
                        y={plot.y(state.yD)}
                        label="Altura D del tercer tramo (x ≥ 3)"
                        color={rightCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            yD: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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
