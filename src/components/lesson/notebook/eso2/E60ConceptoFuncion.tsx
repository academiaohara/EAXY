"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, INK, Note, PageHeading, Sketch, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback } from "../derivadas-1bach/shared";

const TERMOMETRO_SRC = "/lesson/notebook/funciones-2eso/termometro.png";

function TermometroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 5} y={y - 24} width={10} height={36} rx={5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y + 16} r={9} fill="#e0524c" fillOpacity={0.8} stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 2.5} y={y - 8} width={5} height={22} rx={2.5} fill="#e0524c" fillOpacity={0.8} />
    </g>
  );
}

/** Temperatura de un día: tramos rectos entre estas lecturas (hora, °C). */
const TEMP_POINTS: [number, number][] = [
  [0, 12],
  [5, 6],
  [9, 10],
  [14, 20],
  [17, 20],
  [24, 12],
];

function tempAt(x: number): number {
  if (x <= 0) return 12;
  if (x >= 24) return 12;
  for (let i = 0; i < TEMP_POINTS.length - 1; i += 1) {
    const [x0, y0] = TEMP_POINTS[i]!;
    const [x1, y1] = TEMP_POINTS[i + 1]!;
    if (x >= x0 && x <= x1) {
      return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return 12;
}

/**
 * Gráfica del reto: sube, vuelve hacia atrás y sigue en horizontal. Entre
 * x = 2 y x = 4 una misma x tiene varios valores de y, así que no es función.
 */
export const RETO_GRAFICA: [number, number][] = [
  [0, 1],
  [4, 5],
  [2, 7],
  [7, 7],
];

/** Valores de y que la gráfica del reto tiene en la abscisa x (sin repetir, de menor a mayor). */
export function valoresEn(x: number): number[] {
  const ys: number[] = [];
  for (let i = 0; i < RETO_GRAFICA.length - 1; i += 1) {
    const [x0, y0] = RETO_GRAFICA[i]!;
    const [x1, y1] = RETO_GRAFICA[i + 1]!;
    if (x < Math.min(x0, x1) || x > Math.max(x0, x1)) continue;
    const y = y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
    if (!ys.some((v) => Math.abs(v - y) < 1e-9)) ys.push(y);
  }
  return ys.sort((a, b) => a - b);
}

const onGraph = (x: number, y: number) => valoresEn(x).some((v) => Math.abs(v - y) < 1e-9);

/** Punto de la gráfica del reto, con x entera, más cercano al puntero (medido en píxeles). */
function snapToGraph(plot: Plot, px: number, py: number): { x: number; y: number } {
  let best = { x: 0, y: 1, d: Infinity };
  for (let i = 0; i < RETO_GRAFICA.length - 1; i += 1) {
    const [x0, y0] = RETO_GRAFICA[i]!;
    const [x1, y1] = RETO_GRAFICA[i + 1]!;
    const ax = plot.x(x0),
      ay = plot.y(y0),
      bx = plot.x(x1),
      by = plot.y(y1);
    const len2 = (bx - ax) ** 2 + (by - ay) ** 2;
    const t = Math.max(0, Math.min(1, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / len2));
    const d = Math.hypot(ax + t * (bx - ax) - px, ay + t * (by - ay) - py);
    if (d < best.d) {
      const x = Math.max(Math.min(x0, x1), Math.min(Math.max(x0, x1), Math.round(x0 + t * (x1 - x0))));
      best = { x, y: y0 + ((x - x0) / (x1 - x0)) * (y1 - y0), d };
    }
  }
  return { x: best.x, y: best.y };
}

/**
 * Rótulo de un punto del reto, por fuera del trazo del tramo en el que está:
 * encima en el tramo horizontal (y = 7), arriba a la derecha en el que vuelve
 * hacia atrás (x + y = 9), abajo a la derecha en el pico (4, 5) y arriba a la
 * izquierda en el que sube (abajo a la derecha junto al eje Y, donde a la
 * izquierda no cabe).
 */
function retoTagPlace(x: number, y: number): { side: 1 | -1; dy: number } {
  if (y === 7) return { side: x >= 6 ? -1 : 1, dy: -10 };
  if (x === 4 && y === 5) return { side: 1, dy: 22 };
  if (x + y === 9 && x >= 2 && x < 4) return { side: 1, dy: -10 };
  return x <= 1 ? { side: 1, dy: 22 } : { side: -1, dy: -10 };
}

type State = {
  inspectX: number;
  px: number;
  py: number;
  qx: number;
  qy: number;
  checked: boolean;
};

const INITIAL: State = { inspectX: 14, px: 1, py: 2, qx: 6, qy: 7, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ix = Number(s.inspectX);
  const point = (x: unknown, y: unknown, fx: number, fy: number): [number, number] =>
    typeof x === "number" && typeof y === "number" && onGraph(x, y) ? [x, y] : [fx, fy];
  const [px, py] = point(s.px, s.py, INITIAL.px, INITIAL.py);
  const [qx, qy] = point(s.qx, s.qy, INITIAL.qx, INITIAL.qy);
  return {
    inspectX: Number.isFinite(ix) ? Math.max(0, Math.min(24, Math.round(ix))) : INITIAL.inspectX,
    px,
    py,
    qx,
    qy,
    checked: s.checked === true,
  };
};

/**
 * Reto: probar que la gráfica no es una función marcando dos de sus puntos,
 * P y Q, con la misma x y distinta y.
 */
export function checkConceptoFuncion(px: number, py: number, qx: number, qy: number) {
  if (!onGraph(px, py) || !onGraph(qx, qy)) {
    return { ok: false, message: "P y Q tienen que estar sobre la gráfica." };
  }
  if (px !== qx) {
    return {
      ok: false,
      message: `P está en x = ${es(px)} y Q en x = ${es(qx)}: no están en la misma vertical. Para romper la regla de función necesitas una misma x con dos valores de y.`,
    };
  }
  if (py === qy) {
    return {
      ok: false,
      message:
        valoresEn(px).length === 1
          ? `P y Q son el mismo punto. En x = ${es(px)} la gráfica tiene un solo valor de y: busca una vertical que la corte más de una vez.`
          : `P y Q son el mismo punto (${es(px)}, ${es(py)}). En esa vertical hay otro punto de la gráfica: lleva Q hasta él.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: para x = ${es(px)} la gráfica da y = ${es(Math.min(py, qy))} y también y = ${es(Math.max(py, qy))}. Una misma x con dos valores de y: no es una función.`,
  };
}

/** Rótulo de P en la curva de temperatura, por fuera del tramo en el que está. */
function inspectTagPlace(x: number): { side: 1 | -1; dy: number } {
  if (x < 5) return { side: 1, dy: -10 }; // baja: arriba a la derecha
  if (x < 9) return { side: 1, dy: 22 }; // sube suave: abajo a la derecha
  if (x < 14) return { side: -1, dy: -10 }; // sube fuerte: arriba a la izquierda
  if (x <= 20) return { side: 1, dy: -10 }; // llano o bajada: arriba a la derecha
  return { side: -1, dy: 22 }; // final de la bajada: abajo a la izquierda (a la derecha no cabe)
}

export default function E60ConceptoFuncion() {
  const [state, setState] = useNotebookState("n2e-60", INITIAL, validate);
  const result = state.checked ? checkConceptoFuncion(state.px, state.py, state.qx, state.qy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Las gráficas describen relaciones",
      beats: 3,
      tutor: {
        say: ["La variable x va en el eje horizontal y la variable y, en el vertical."],
        doubts: [
          {
            id: "variables",
            label: "¿Cómo distingo x de y?",
            message: "La independiente (x, aquí la hora) se elige; la dependiente (y, la temperatura) se lee en la gráfica y depende de ella.",
          },
        ],
      },
    },
    {
      title: "¿Es una función?",
      beats: 3,
      tutor: {
        say: ["Pasa rectas verticales por la gráfica: si alguna la corta en dos o más puntos, no es función."],
        doubts: [
          {
            id: "vertical",
            label: "¿Por qué falla la circunferencia?",
            message: "Porque para un mismo x hay un punto arriba y otro abajo: dos valores de y distintos para una misma x.",
          },
        ],
      },
    },
    {
      title: "Leer un valor en la gráfica",
      beats: 2,
      tutor: {
        say: ["Para leer y, sitúa x en el eje horizontal, sube hasta la gráfica y mira la altura en el eje Y."],
        doubts: [
          {
            id: "orden",
            label: "¿Qué significa (14, 20)?",
            message: "El primer número (14) es la hora, en el eje X, y el segundo (20) es la temperatura, en el eje Y.",
          },
        ],
      },
    },
    {
      title: "Demuestra que no es función",
      done: solved,
      tutor: {
        say: ["Mueve P y Q por la gráfica hasta tener dos puntos distintos en la misma vertical."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Mira la zona entre x = 2 y x = 4, donde la gráfica vuelve hacia atrás.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-60"
      title="Concepto de función"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · dos variables">Las gráficas describen relaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Esta gráfica relaciona la <strong>hora</strong> del día con la <strong>temperatura</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Eliges una hora: <strong>x = 14 h</strong>. La hora es la <strong>variable independiente</strong>{" "}
                      y va en el eje horizontal.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      La gráfica da su temperatura: <strong>y = 20 °C</strong>. La temperatura es la{" "}
                      <strong>variable dependiente</strong>: depende de la hora.
                    </p>
                    <Note tone="blue">
                      Lo resume el punto <strong>(14, 20)</strong>: primero x, después y.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Temperatura a lo largo de un día" xMin={0} xMax={24} yMin={0} yMax={24} xLabel="h" yLabel="°C">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={TERMOMETRO_SRC}
                          x={plot.right - 28}
                          y={plot.top + 38}
                          w={28}
                          h={56}
                          fallback={<TermometroFallback x={plot.right - 28} y={plot.top + 38} />}
                        />
                        <Curve plot={plot} f={tempAt} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.x(14)}
                              y1={plot.y(0)}
                              x2={plot.x(14)}
                              y2={plot.y(20)}
                              stroke={C.point}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <circle cx={plot.x(14)} cy={plot.y(0)} r={5} fill={C.point} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(20)}
                              x2={plot.x(14)}
                              y2={plot.y(20)}
                              stroke={C.tangent}
                              strokeDasharray="4 4"
                              strokeWidth={1.8}
                            />
                            <circle cx={plot.x(0)} cy={plot.y(20)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(14)} cy={plot.y(20)} r={5.5} fill={C.ink} />
                            <Tag plot={plot} x={14} y={20} text="(14, 20)" color={C.ink} side={-1} dy={-10} />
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
          const cut = beat === 0 ? 1 : 1.2;
          const cutColor = beat === 0 ? C.tangent : INK.red;
          return (
            <>
              <PageHeading eyebrow="Explicar · criterio de la vertical">¿Es una función?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    <strong>y</strong> es <strong>función</strong> de <strong>x</strong> cuando a cada valor de x le
                    corresponde un <strong>único valor</strong> de y. En la gráfica se comprueba con rectas verticales.
                  </p>
                  <Note tone="green">Parábola: cada vertical la corta una sola vez. Es función.</Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">Circunferencia: la vertical x = 1,2 la corta dos veces. No es función.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Para x = 1,2 hay dos valores, <strong>y = 1,6</strong> e <strong>y = −1,6</strong>. Basta una
                      vertical así para que no sea función.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Criterio de la recta vertical: parábola y circunferencia" xMin={-4.8} xMax={4.8} yMin={-3} yMax={3}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat === 0 ? (
                          <>
                            <Curve plot={plot} f={(t) => (t * t) / 2 - 2} color={C.curve} />
                            <circle cx={plot.x(1)} cy={plot.y(-1.5)} r={5.5} fill={cutColor} />
                          </>
                        ) : (
                          <>
                            <ellipse
                              cx={plot.x(0)}
                              cy={plot.y(0)}
                              rx={plot.x(2) - plot.x(0)}
                              ry={plot.y(0) - plot.y(2)}
                              fill="none"
                              stroke={C.curve}
                              strokeWidth={3}
                            />
                            <circle cx={plot.x(1.2)} cy={plot.y(1.6)} r={5.5} fill={cutColor} />
                            <circle cx={plot.x(1.2)} cy={plot.y(-1.6)} r={5.5} fill={cutColor} />
                          </>
                        )}
                        <line
                          x1={plot.x(cut)}
                          y1={plot.top}
                          x2={plot.x(cut)}
                          y2={plot.bottom}
                          stroke={cutColor}
                          strokeWidth={1.8}
                          strokeDasharray="5 4"
                        />
                        <text x={plot.x(cut) + 10} y={plot.top + 16} fontSize={15} fill={cutColor}>
                          {beat === 0 ? "1 corte" : "2 cortes"}
                        </text>
                        {beat >= 2 && (
                          <>
                            <Tag plot={plot} x={1.2} y={1.6} text="y = 1,6" color={INK.red} side={1} dy={-10} />
                            <Tag plot={plot} x={1.2} y={-1.6} text="y = −1,6" color={INK.red} side={1} dy={22} />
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
          const raw = tempAt(state.inspectX);
          const shown = Math.round(raw * 10) / 10;
          const rel = Math.abs(shown - raw) < 1e-9 ? "=" : "≈";
          const place = inspectTagPlace(state.inspectX);
          return (
            <>
              <PageHeading eyebrow="Explorar · lectura de puntos">Leer un valor en la gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Arrastra <strong>P</strong> por la curva: para cada hora lees <strong>una sola</strong> temperatura.
                  </p>
                  <Note tone="purple">
                    A las <strong>{es(state.inspectX)} h</strong>: y {rel} <strong>{es(shown)} °C</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al revés sí puede repetirse: <strong>12 °C</strong> se alcanza a las 0 h, a las 10 h y a las
                      24 h. Sigue siendo función, porque cada <strong>hora</strong> tiene una sola temperatura.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Lectura de la temperatura a cada hora" xMin={0} xMax={24} yMin={0} yMax={24} xLabel="h" yLabel="°C">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={tempAt} color={C.curve} />
                          {beat >= 1 && (
                            <>
                              <line
                                x1={plot.x(0)}
                                y1={plot.y(12)}
                                x2={plot.x(24)}
                                y2={plot.y(12)}
                                stroke={C.tangent}
                                strokeDasharray="6 4"
                                strokeWidth={1.8}
                              />
                              {[0, 10, 24].map((h) => (
                                <circle key={h} cx={plot.x(h)} cy={plot.y(12)} r={5} fill={C.tangent} />
                              ))}
                            </>
                          )}
                          <line
                            x1={plot.x(state.inspectX)}
                            y1={plot.y(0)}
                            x2={plot.x(state.inspectX)}
                            y2={plot.y(raw)}
                            stroke={C.point}
                            strokeDasharray="4 4"
                          />
                          <line
                            x1={plot.x(0)}
                            y1={plot.y(raw)}
                            x2={plot.x(state.inspectX)}
                            y2={plot.y(raw)}
                            stroke={C.point}
                            strokeDasharray="4 4"
                          />
                          <Tag plot={plot} x={state.inspectX} y={raw} text="P" color={C.point} side={place.side} dy={place.dy} />
                        </g>
                        <DraggablePoint
                          x={plot.x(state.inspectX)}
                          y={plot.y(raw)}
                          label="Punto P sobre la curva de temperatura"
                          color={C.point}
                          step={Math.abs(plot.x(1) - plot.x(0))}
                          onMove={(px) =>
                            setState((s) => ({
                              ...s,
                              inspectX: Math.max(0, Math.min(24, Math.round(plot.unx(px)))),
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
        }

        const colP = solved ? C.tangent : C.point;
        const colQ = solved ? C.tangent : C.secant;
        const same = state.px === state.qx && state.py === state.qy;
        const tagP = retoTagPlace(state.px, state.py);
        const tagQ = retoTagPlace(state.qx, state.qy);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Demuestra que no es función</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Esta gráfica <strong>no</strong> es la de una función. Demuéstralo: mueve <strong>P</strong> y{" "}
                  <strong>Q</strong> por la gráfica hasta tener dos puntos con la <strong>misma x</strong> y distinta y.
                </p>
                <Note tone="blue">La línea discontinua es la vertical que pasa por P.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: dos puntos de la gráfica en la misma vertical" xMin={0} xMax={8} yMin={0} yMax={8}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(state.px)}
                          y1={plot.top}
                          x2={plot.x(state.px)}
                          y2={plot.bottom}
                          stroke={C.muted}
                          strokeWidth={1.5}
                          strokeDasharray="5 4"
                        />
                        <polyline
                          points={RETO_GRAFICA.map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ")}
                          fill="none"
                          stroke={C.curve}
                          strokeWidth={3}
                          strokeLinejoin="round"
                        />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`${same ? "P = Q" : "P"}(${es(state.px)}, ${es(state.py)})`}
                          color={colP}
                          side={tagP.side}
                          dy={tagP.dy}
                        />
                        {!same && (
                          <Tag
                            plot={plot}
                            x={state.qx}
                            y={state.qy}
                            text={`Q(${es(state.qx)}, ${es(state.qy)})`}
                            color={colQ}
                            side={tagQ.side}
                            dy={tagQ.dy}
                          />
                        )}
                      </g>
                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P de la gráfica"
                        color={colP}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx, my) => {
                          const p = snapToGraph(plot, mx, my);
                          setState((s) => ({ ...s, px: p.x, py: p.y, checked: false }));
                        }}
                      />
                      <DraggablePoint
                        x={plot.x(state.qx)}
                        y={plot.y(state.qy)}
                        label="Punto Q de la gráfica"
                        color={colQ}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx, my) => {
                          const q = snapToGraph(plot, mx, my);
                          setState((s) => ({ ...s, qx: q.x, qy: q.y, checked: false }));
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
