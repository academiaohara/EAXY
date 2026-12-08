"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { notebookNumber } from "../format";
import { useTween } from "../tween";

const RAMPA_SRC = "/lesson/notebook/lineales-3eso/rampa-pendiente.png";

export function RampaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x - 22},${y + 14} ${x + 22},${y + 14} ${x + 22},${y - 12}`}
        fill="#fef3c7"
        stroke={C.ink}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <line x1={x - 16} y1={y + 8} x2={x + 16} y2={y - 11} stroke={INK.amber} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x - 6} cy={y + 2} r={2.5} fill={C.ink} />
    </g>
  );
}

const X_MIN = -6;
const X_MAX = 6;
const Y_MIN = -5;
const Y_MAX = 5;

type State = { px: number; py: number; qy: number; checked: boolean };
const INITIAL: State = { px: 2, py: 2, qy: -1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    px: Math.round(num(s.px, INITIAL.px, 1, X_MAX)),
    py: Math.round(num(s.py, INITIAL.py, Y_MIN, Y_MAX)),
    qy: Math.round(num(s.qy, INITIAL.qy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/** Validador puro del reto de proporcionalidad y = (−3/4)x. */
export function checkProporcionalidadMx3Eso(px: number, py: number, qy: number) {
  if (px <= 0) {
    return {
      ok: false,
      message: "Sitúa P a la derecha del origen (x > 0) para marcar el avance horizontal.",
    };
  }
  const slope = py / px;
  if (Math.abs(slope - -0.75) > 1e-6) {
    return {
      ok: false,
      message: `Con P(${es(px)}, ${es(py)}) la pendiente es ${es(slope, 2)} en lugar de −3/4 (−0,75). Prueba a avanzar 4 y bajar 3 desde (0, 0).`,
    };
  }
  if (qy !== 3) {
    return {
      ok: false,
      message: `La pendiente −3/4 ya es correcta, pero en x = −4 has situado Q en y = ${es(qy)} en lugar de (−3/4) · (−4) = 3.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: P(${es(px)}, ${es(py)}) fija la pendiente m = −3/4 y Q(−4, 3) completa la recta y = −(3/4)x.`,
  };
}

function texProp(m: number) {
  const n = notebookNumber(m, 2);
  if (m === 0) return "y = 0";
  if (m === 1) return "y = x";
  if (m === -1) return "y = -x";
  return `y = ${n.tex}x`;
}

function PropGraphPage0({ beat }: { beat: number }) {
  const animSlope = useTween(beat >= 2 ? 3 : beat === 1 ? 1 : 0.5, beat);
  return (
    <CartesianPlane
      label="Rectas de proporcionalidad con distintas pendientes"
      xMin={0}
      xMax={5}
      yMin={0}
      yMax={10}
      xLabel="l"
      yLabel="€"
    >
      {(plot) => (
        <g pointerEvents="none">
          <Line plot={plot} through={[0, 0]} slope={0.5} color={C.muted} dashed={beat > 0} />
          <Tag plot={plot} x={4} y={2} text="y = 0,5x" color={C.muted} side={1} dy={16} />
          {beat >= 1 && (
            <>
              <Line plot={plot} through={[0, 0]} slope={1} color={C.point} dashed={beat > 1} />
              <Tag plot={plot} x={4} y={4} text="y = x" color={C.point} side={1} dy={-8} />
            </>
          )}
          {beat >= 2 && (
            <>
              <Line plot={plot} through={[0, 0]} slope={animSlope} color={C.curve} />
              <Tag plot={plot} x={3} y={9} text="y = 3x" color={C.curve} side={-1} dy={-8} />
            </>
          )}
          <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.ink} />
          <Tag plot={plot} x={0} y={0} text="(0, 0)" color={C.ink} side={1} dy={-10} />
        </g>
      )}
    </CartesianPlane>
  );
}

export default function T41ProporcionalidadMx() {
  const [state, setState] = useNotebookState("n3e-41", INITIAL, validate);
  const result = state.checked ? checkProporcionalidadMx3Eso(state.px, state.py, state.qy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Magnitudes proporcionales: y = mx",
      beats: 3,
      tutor: {
        say: ["La función de proporcionalidad directa y = mx pasa siempre por (0, 0) y tiene pendiente constante m."],
        doubts: [
          {
            id: "origen",
            label: "¿Por qué pasa por el origen?",
            message: "Porque si x = 0, entonces y = m · 0 = 0 cualquiera que sea la pendiente m.",
          },
        ],
      },
    },
    {
      title: "Representar y = mx",
      beats: 3,
      tutor: {
        say: ["Con pendiente fraccionaria, elige una x múltiplo del denominador para obtener coordenadas enteras."],
        doubts: [
          {
            id: "denominador",
            label: "¿Por qué elegimos x = 5 en y = (3/5)x?",
            message: "Porque (3/5) · 5 = 3: el denominador se cancela y el punto (5, 3) cae exacto en la cuadrícula.",
          },
        ],
      },
    },
    {
      title: "Pendiente desde la gráfica",
      beats: 3,
      tutor: {
        say: ["Divide lo que cambia y entre lo que cambia x entre dos puntos de la recta: m = Δy / Δx."],
        doubts: [
          {
            id: "signo",
            label: "¿Cuándo es negativa la pendiente?",
            message: "Cuando al avanzar hacia la derecha (Δx > 0) la recta baja (Δy < 0), como en m = −3/5.",
          },
        ],
      },
    },
    {
      title: "Reto: recta y = −(3/4)x",
      done: solved,
      tutor: {
        say: ["Coloca P en un punto entero de pendiente −3/4 a la derecha del origen y ajusta Q en x = −4."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Avanza 4 hacia la derecha y baja 3: P = (4, −3). Al otro lado, en x = −4, sube 3: Q = (−4, 3).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-41"
      title="Función de proporcionalidad: y = mx"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · proporcionalidad directa">Magnitudes proporcionales: y = mx</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>función de proporcionalidad</strong> relaciona dos magnitudes directamente
                    proporcionales. Su gráfica es una <strong>recta que pasa por el origen (0, 0)</strong>.
                  </p>
                  <Formula tex="y = mx" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      • Agua a 0,5 €/l → <strong>y = 0,5x</strong> (m = 1/2).
                      <br />• Leche a 1 €/l → <strong>y = x</strong> (m = 1).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      • Aceite a 3 €/l → <strong>y = 3x</strong> (m = 3).
                      <br />
                      La constante <strong>m</strong> es la <strong>pendiente</strong>: mide la inclinación de la recta.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <PropGraphPage0 beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · elegir puntos cómodos">Representar y = mx</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para trazar <strong>y = (3/5)x</strong> bastan dos puntos:
                  </p>
                  <p>
                    1. Marca el origen <strong>(0, 0)</strong>: toda recta <em>y = mx</em> pasa por él.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>2. Elige un valor de x que anule el denominador (x = 5):</p>
                    <Formula tex="x = 5 \;\Rightarrow\; y = \dfrac{3}{5}\cdot 5 = 3 \;\Rightarrow\; (5, 3)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Une (0, 0) y (5, 3) con una recta.</p>
                    <Note tone="green">Si avanzas 5 unidades hacia la derecha, la recta sube 3.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Representación de y = (3/5)x mediante (0, 0) y (5, 3)" xMin={-1} xMax={7} yMin={-1} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={0} text="(0, 0)" color={C.ink} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(5)} V ${plot.y(3)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="5 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={2.5} y={0} text="x = 5" color={C.secant} side={1} dy={16} />
                            <Tag plot={plot} x={5} y={1.5} text="y = 3" color={C.secant} side={1} dy={4} />
                            <circle cx={plot.x(5)} cy={plot.y(3)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={5} y={3} text="(5, 3)" color={C.point} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={0.6} color={C.curve} />
                            <Tag plot={plot} x={2.5} y={1.5} text="y = 3/5 x" color={C.curve} side={-1} dy={-12} />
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
              <PageHeading eyebrow="Explicar · lectura de la gráfica">Pendiente desde la gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si una recta pasa por el origen, su pendiente es el cociente entre la variación vertical y la
                    horizontal:
                  </p>
                  <Formula tex="m = \dfrac{\Delta y}{\Delta x}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      Por (0, 0) y (4, 3): sube 3 al avanzar 4 → <strong>m = 3/4</strong> → <strong>y = (3/4)x</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Por (0, 0) y (5, −3): baja 3 al avanzar 5 → <strong>m = −3/5</strong> →{" "}
                      <strong>y = −(3/5)x</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Pendiente positiva y negativa desde la gráfica" xMin={-1} xMax={6} yMin={-4} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={RAMPA_SRC}
                          x={plot.left + 36}
                          y={plot.bottom - 26}
                          w={50}
                          h={34}
                          fallback={<RampaFallback x={plot.left + 36} y={plot.bottom - 26} />}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5} fill={C.ink} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={0.75} color={C.tangent} />
                            <path
                              d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(4)} V ${plot.y(3)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <circle cx={plot.x(4)} cy={plot.y(3)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={4} y={3} text="(4, 3) · m = 3/4" color={C.tangent} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 0]} slope={-0.6} color={INK.red} />
                            <path
                              d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(5)} V ${plot.y(-3)}`}
                              fill="none"
                              stroke={INK.red}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <circle cx={plot.x(5)} cy={plot.y(-3)} r={5.5} fill={INK.red} />
                            <Tag plot={plot} x={5} y={-3} text="(5, −3) · m = −3/5" color={INK.red} side={-1} dy={18} />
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

        const slope = state.py / state.px;
        const lineCol = solved ? C.tangent : C.curve;
        const qCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Recta y = −(3/4)x</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una recta de proporcionalidad pasa por <strong>(0, 0)</strong> y desciende <strong>3 unidades</strong>{" "}
                  cada <strong>4</strong> que avanza hacia la derecha.
                </p>
                <Note tone="blue">
                  1. Arrastra <strong>P</strong> a un punto entero con <strong>x &gt; 0</strong> que fije la pendiente{" "}
                  <strong>−3/4</strong>.
                  <br />
                  2. Sitúa <strong>Q</strong> (en <strong>x = −4</strong>) sobre la recta.
                </Note>
                <Formula tex={texProp(slope)} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye y = −(3/4)x con P y Q" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={RAMPA_SRC}
                          x={plot.left + 36}
                          y={plot.bottom - 26}
                          w={48}
                          h={32}
                          fallback={<RampaFallback x={plot.left + 36} y={plot.bottom - 26} />}
                        />
                        <line x1={plot.x(-4)} y1={plot.top} x2={plot.x(-4)} y2={plot.bottom} stroke="#5856d61f" />
                        <Line plot={plot} through={[0, 0]} slope={slope} color={lineCol} dashed={!solved} />
                        <path
                          d={`M ${plot.x(0)} ${plot.y(0)} H ${plot.x(state.px)} V ${plot.y(state.py)}`}
                          fill="none"
                          stroke={lineCol}
                          strokeDasharray="4 4"
                          strokeWidth={1.8}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.ink} />
                        <Tag plot={plot} x={0} y={0} text="(0, 0)" color={C.ink} side={1} dy={-10} />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`P(${es(state.px)}, ${es(state.py)})`}
                          color={lineCol}
                          side={state.px >= 5 ? -1 : 1}
                          dy={state.py >= 4 ? 18 : -10}
                        />
                        <Tag
                          plot={plot}
                          x={-4}
                          y={state.qy}
                          text={`Q(−4, ${es(state.qy)})`}
                          color={qCol}
                          side={1}
                          dy={state.qy >= 4 ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P para fijar la pendiente"
                        color={lineCol}
                        step={30}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(1, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            py: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(-4)}
                        y={plot.y(state.qy)}
                        label="Punto Q en x = −4"
                        color={qCol}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, my) =>
                          setState((s) => ({
                            ...s,
                            qy: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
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
