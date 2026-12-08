"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num, texLine } from "../derivadas-1bach/shared";

const TAXI_SRC = "/lesson/notebook/funciones-2eso/taxi.png";

function TaxiFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 6} width={48} height={16} rx={4} fill="#fde047" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 14},${y - 6} L${x - 8},${y - 16} H${x + 8} L${x + 14},${y - 6} Z`} fill="#e0f2fe" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 5} y={y - 20} width={10} height={4} rx={1} fill="#fef08a" stroke={C.ink} strokeWidth={1.3} />
      <circle cx={x - 13} cy={y + 11} r={4.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x + 13} cy={y + 11} r={4.5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
    </g>
  );
}

const X_MIN = 0;
const X_MAX = 6;
const Y_MIN = 0;
const Y_MAX = 9;

type State = { ax: number; ay: number; bx: number; by: number; checked: boolean };
const INITIAL: State = { ax: 1, ay: 4, bx: 3, by: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    ax: Math.round(num(s.ax, INITIAL.ax, X_MIN, X_MAX)),
    ay: Math.round(num(s.ay, INITIAL.ay, Y_MIN, Y_MAX)),
    bx: Math.round(num(s.bx, INITIAL.bx, X_MIN, X_MAX)),
    by: Math.round(num(s.by, INITIAL.by, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

export function checkEcuacionRecta(ax: number, ay: number, bx: number, by: number) {
  if (ax !== 0 || ay !== 2) {
    return {
      ok: false,
      message: `El punto A está en (${es(ax)}, ${es(ay)}). Para x = 0 km solo se paga la bajada de bandera: sitúa A en (0, 2).`,
    };
  }
  if (bx <= 0) {
    return {
      ok: false,
      message: `Coloca B en un punto con x > 0 (por ejemplo x = 2 o x = 4 km) para determinar la recta.`,
    };
  }
  const wantY = 2 + 1.5 * bx;
  if (Math.abs(by - wantY) > 1e-9) {
    return {
      ok: false,
      message: `Para x = ${es(bx)} km el coste es 2 + 1,5 · ${es(bx)} = ${es(wantY)} €, pero B está en y = ${es(by)}.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: A(0, 2) y B(${es(bx)}, ${es(by)}) determinan la recta y = 1,5x + 2.`,
  };
}

export default function E65EcuacionRecta() {
  const [state, setState] = useNotebookState("n2e-65", INITIAL, validate);
  const result = state.checked
    ? checkEcuacionRecta(state.ax, state.ay, state.bx, state.by)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Representar una recta con una tabla",
      beats: 3,
      tutor: {
        say: ["Calcula dos o tres parejas (x, y) de valores sencillos, dibuja los puntos y únelos con una recta."],
        doubts: [
          {
            id: "valores",
            label: "¿Qué valores de x conviene elegir?",
            message: "Valores pequeños como x = 0, x = 1 y x = 2 hacen los cálculos más rápidos.",
          },
        ],
      },
    },
    {
      title: "Escribir la ecuación desde dos puntos",
      beats: 3,
      tutor: {
        say: ["Halla primero la pendiente m = (y₂ − y₁)/(x₂ − x₁) y después sustituye un punto para despejar n."],
        doubts: [
          {
            id: "despejar",
            label: "¿Sirve cualquiera de los dos puntos para hallar n?",
            message: "Sí: con (1, 3) sale 3 = 2 · 1 + n → n = 1; con (3, 7) sale 7 = 2 · 3 + n → n = 1.",
          },
        ],
      },
    },
    {
      title: "De un enunciado a la ecuación",
      beats: 3,
      tutor: {
        say: ["La cuota fija inicial es la ordenada en el origen n y el precio por cada unidad es la pendiente m."],
        doubts: [
          {
            id: "orden",
            label: "¿Cómo no intercambiar m y n?",
            message: "Pregúntate qué cantidad se paga una sola vez al empezar (x = 0): esa es n.",
          },
        ],
      },
    },
    {
      title: "Reto: tarifa del taxi",
      done: solved,
      tutor: {
        say: ["Marca primero (0, 2) para la bajada de bandera y elige un x > 0 cuyo precio sea exacto en la cuadrícula."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Con x = 2 km cuesta 2 + 1,5 · 2 = 5 € → (2, 5); con x = 4 km cuesta 8 € → (4, 8).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-65"
      title="Ecuación de la recta"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · tabla → gráfica">Representar una recta con una tabla</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para dibujar <strong>y = 2x − 1</strong>:
                  </p>
                  <p>1. Haz una tabla con valores fáciles:</p>
                  <Formula tex="x = 0 \to -1 \quad|\quad x = 1 \to 1 \quad|\quad x = 2 \to 3" />
                  <Reveal at={1} beat={beat}>
                    <p>2. Marca los puntos (0, −1), (1, 1) y (2, 3) en los ejes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>3. Únelos con una recta.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Representación de y = 2x − 1 desde tabla" xMin={-1} xMax={4} yMin={-2} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 2 && <Line plot={plot} through={[0, -1]} slope={2} color={C.curve} />}
                        <circle cx={plot.x(0)} cy={plot.y(-1)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={-1} text="(0, −1)" color={C.point} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(1)} cy={plot.y(1)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={1} y={1} text="(1, 1)" color={C.point} side={1} />
                            <circle cx={plot.x(2)} cy={plot.y(3)} r={5.5} fill={C.point} />
                            <Tag plot={plot} x={2} y={3} text="(2, 3)" color={C.point} side={-1} />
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
              <PageHeading eyebrow="Explicar · dos puntos → ecuación">Escribir la ecuación desde dos puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Halla la recta que pasa por <strong>(1, 3)</strong> y <strong>(3, 7)</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>1. Pendiente (variación de y entre variación de x):</p>
                    <Formula tex="m = \dfrac{7 - 3}{3 - 1} = \dfrac{4}{2} = 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>2. Sustituye un punto para hallar n:</p>
                    <Formula tex="3 = 2 \cdot 1 + n \;\Rightarrow\; n = 1 \;\Rightarrow\; y = 2x + 1" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Ecuación de la recta por (1, 3) y (3, 7)" xMin={-1} xMax={5} yMin={-1} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <circle cx={plot.x(1)} cy={plot.y(3)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={1} y={3} text="(1, 3)" color={C.curve} side={-1} />
                        <circle cx={plot.x(3)} cy={plot.y(7)} r={5.5} fill={C.curve} />
                        <Tag plot={plot} x={3} y={7} text="(3, 7)" color={C.curve} side={-1} />
                        {beat >= 1 && (
                          <>
                            <path
                              d={`M ${plot.x(1)} ${plot.y(3)} H ${plot.x(3)} V ${plot.y(7)}`}
                              fill="none"
                              stroke={C.secant}
                              strokeDasharray="4 4"
                              strokeWidth={2}
                            />
                            <Tag plot={plot} x={2} y={3} text="Δx = 2" color={C.secant} side={1} dy={18} />
                            <Tag plot={plot} x={3} y={5} text="Δy = 4" color={C.secant} side={1} dy={4} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[1, 3]} slope={2} color={C.tangent} />
                            <circle cx={plot.x(0)} cy={plot.y(1)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={0} y={1} text="(0, 1)" color={C.tangent} side={-1} />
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
              <PageHeading eyebrow="Explicar · modelizar tarifas">De un enunciado a la ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una llamada cuesta <strong>0,40 €</strong> de cuota fija más <strong>0,20 €</strong> por minuto.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      • La cuota fija (en x = 0) es la ordenada: <strong>n = 0,4</strong>.
                      <br />• El coste por minuto es la pendiente: <strong>m = 0,2</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="y = 0{,}2x + 0{,}4" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tarifa y = 0,2x + 0,4" xMin={0} xMax={6} yMin={0} yMax={2} xLabel="min" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={TAXI_SRC}
                          x={plot.x(4.6)}
                          y={plot.y(0.45)}
                          w={64}
                          h={36}
                          fallback={<TaxiFallback x={plot.x(4.6)} y={plot.y(0.45)} />}
                        />
                        <circle cx={plot.x(0)} cy={plot.y(0.4)} r={5.5} fill={C.point} />
                        <Tag plot={plot} x={0} y={0.4} text="(0; 0,4)" color={C.point} side={1} dy={16} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 0.4]} slope={0.2} color={C.curve} />
                            <circle cx={plot.x(3)} cy={plot.y(1)} r={5} fill={C.curve} />
                            <Tag plot={plot} x={3} y={1} text="(3; 1)" color={C.curve} side={-1} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(5)} cy={plot.y(1.4)} r={5.5} fill={C.tangent} />
                            <Tag plot={plot} x={5} y={1.4} text="(5; 1,4)" color={C.tangent} side={-1} />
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

        const same = state.ax === state.bx && state.ay === state.by;
        const slope = state.ax === state.bx ? null : (state.by - state.ay) / (state.bx - state.ax);
        const intercept = slope === null ? null : state.ay - slope * state.ax;
        const lineCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Tarifa del taxi</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Un taxi cobra <strong>2 €</strong> de bajada de bandera (al subir, x = 0 km) más{" "}
                  <strong>1,50 €</strong> por kilómetro.
                </p>
                <Note tone="blue">
                  1. Sitúa <strong>A</strong> en el coste inicial (<strong>x = 0</strong>).
                  <br />
                  2. Sitúa <strong>B</strong> en otro punto entero de la tarifa (<strong>x &gt; 0</strong>).
                </Note>
                {slope !== null && intercept !== null && <Formula tex={texLine(slope, intercept)} />}
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: representa la tarifa del taxi y = 1,5x + 2" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX} xLabel="km" yLabel="€">
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={TAXI_SRC}
                          x={plot.right - 44}
                          y={plot.bottom - 26}
                          w={66}
                          h={37}
                          fallback={<TaxiFallback x={plot.right - 44} y={plot.bottom - 26} />}
                        />
                        {!same && slope !== null && (
                          <Line plot={plot} through={[state.ax, state.ay]} slope={slope} color={lineCol} dashed={!solved} />
                        )}
                        {!same && slope === null && (
                          <line
                            x1={plot.x(state.ax)}
                            y1={plot.top}
                            x2={plot.x(state.ax)}
                            y2={plot.bottom}
                            stroke={lineCol}
                            strokeWidth={2.5}
                            strokeDasharray="8 5"
                          />
                        )}
                        <Tag
                          plot={plot}
                          x={state.ax}
                          y={state.ay}
                          text={`A(${es(state.ax)}, ${es(state.ay)})`}
                          color={solved ? C.tangent : C.curve}
                          side={state.ax >= 5 ? -1 : 1}
                        />
                        <Tag
                          plot={plot}
                          x={state.bx}
                          y={state.by}
                          text={`B(${es(state.bx)}, ${es(state.by)})`}
                          color={lineCol}
                          side={state.bx >= 5 ? -1 : 1}
                          dy={same ? 18 : -10}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.ax)}
                        y={plot.y(state.ay)}
                        label="Punto A"
                        color={solved ? C.tangent : C.curve}
                        step={36}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            ax: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            ay: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.bx)}
                        y={plot.y(state.by)}
                        label="Punto B"
                        color={lineCol}
                        step={36}
                        onMove={(px, py) =>
                          setState((s) => ({
                            ...s,
                            bx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            by: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
