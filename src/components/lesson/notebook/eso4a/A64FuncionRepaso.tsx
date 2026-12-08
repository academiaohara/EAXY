"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import {
  CartesianPlane,
  DraggablePoint,
  Formula,
  INK,
  Note,
  PageHeading,
  Sketch,
} from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BICI_SRC = "/lesson/notebook/funciones-2-4esoa/bicicleta-ruta.png";

function BiciFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle
        cx={x - 14}
        cy={y + 8}
        r={8}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <circle
        cx={x + 14}
        cy={y + 8}
        r={8}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <path
        d={`M${x - 14},${y + 8} L${x - 3},${y - 4} L${x + 11},${y - 4} L${x + 14},${y + 8} M${x - 3},${y - 4} L${x},${y + 8} L${x + 11},${y - 4} M${x + 9},${y - 9} L${x + 13},${y - 9}`}
        fill="none"
        stroke={C.curve}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

const BIKE_PTS: [number, number][] = [
  [0, 0],
  [1, 15],
  [1.5, 15],
  [2.5, 30],
  [3, 30],
  [5, 0],
];

function bikeFn(t: number): number {
  if (t < 0 || t > 5) return NaN;
  for (let i = 0; i < BIKE_PTS.length - 1; i += 1) {
    const [x0, y0] = BIKE_PTS[i]!;
    const [x1, y1] = BIKE_PTS[i + 1]!;
    if (t >= x0 && t <= x1) return y0 + ((t - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

const parabolaFn = (x: number) => (x < -2 || x > 6 ? NaN : x ** 2 - 4 * x);

const D_MIN = 0;
const D_MAX = 35;
const snap5 = (v: number) =>
  Math.max(D_MIN, Math.min(D_MAX, Math.round(v / 5) * 5));

type State = {
  inspectX: number;
  d1: number;
  d15: number;
  d25: number;
  d3: number;
  d5: number;
  checked: boolean;
};

const INITIAL: State = {
  inspectX: 0,
  d1: 10,
  d15: 10,
  d25: 20,
  d3: 20,
  d5: 10,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    inspectX: Math.round(num(s.inspectX, INITIAL.inspectX, -2, 6) * 2) / 2,
    d1: snap5(num(s.d1, INITIAL.d1, D_MIN, D_MAX)),
    d15: snap5(num(s.d15, INITIAL.d15, D_MIN, D_MAX)),
    d25: snap5(num(s.d25, INITIAL.d25, D_MIN, D_MAX)),
    d3: snap5(num(s.d3, INITIAL.d3, D_MIN, D_MAX)),
    d5: snap5(num(s.d5, INITIAL.d5, D_MIN, D_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de repaso (ruta del ciclista):
 * - t = 1 h -> 15 km (15 km/h)
 * - t = 1,5 h -> 15 km (parada 0,5 h)
 * - t = 2,5 h -> 30 km (llega al destino a 15 km/h)
 * - t = 3 h -> 30 km (descanso 0,5 h)
 * - t = 5 h -> 0 km (regreso a 15 km/h en 2 h)
 */
export function checkCiclistaRepaso4(
  d1: number,
  d15: number,
  d25: number,
  d3: number,
  d5: number,
) {
  if (d1 !== 15) {
    return {
      ok: false,
      message: `En t = 1 h marcas ${es(d1)} km. Tras 1 hora a 15 km/h debe llevar 15 km.`,
    };
  }
  if (d15 !== 15) {
    return {
      ok: false,
      message: `En t = 1,5 h marcas ${es(d15)} km. Para media hora, así que la distancia se mantiene en 15 km.`,
    };
  }
  if (d25 !== 30) {
    return {
      ok: false,
      message: `En t = 2,5 h marcas ${es(d25)} km. Reanuda 1 h a 15 km/h hasta llegar al destino a 30 km.`,
    };
  }
  if (d3 !== 30) {
    return {
      ok: false,
      message: `En t = 3 h marcas ${es(d3)} km. Descansa media hora en el destino, así que sigue a 30 km.`,
    };
  }
  if (d5 !== 0) {
    return {
      ok: false,
      message: `En t = 5 h marcas ${es(d5)} km. Tarda 2 h en volver los 30 km hasta el punto de partida (0 km).`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: los cinco tramos de ida, paradas y vuelta a 15 km/h están completos (a las 2 h pasa por 22,5 km).",
  };
}

export default function A64FuncionRepaso() {
  const [state, setState] = useNotebookState("n4a-64", INITIAL, validate);
  const result = state.checked
    ? checkCiclistaRepaso4(
        state.d1,
        state.d15,
        state.d25,
        state.d3,
        state.d5,
      )
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La excursión del ciclista",
      beats: 3,
      tutor: {
        say: [
          "En una gráfica tiempo–distancia, la inclinación es la velocidad y los tramos horizontales son paradas.",
        ],
        doubts: [
          {
            id: "dos-horas",
            label: "¿A qué distancia está a las 2 horas?",
            message:
              "Reanuda en t = 1,5 h desde 15 km a 15 km/h: en 0,5 h avanza 7,5 km, luego está a 22,5 km.",
          },
        ],
      },
    },
    {
      title: "Tabla, gráfica y periodicidad",
      beats: 3,
      tutor: {
        say: [
          "Que una función tome el mismo valor en dos puntos, como f(0) = f(4) = 0, no la hace periódica.",
        ],
        doubts: [
          {
            id: "periodica",
            label: "¿Cómo compruebo que y = x² − 4x no es periódica?",
            message:
              "Si el periodo fuera 4, tendría que cumplirse f(6) = f(2). Pero f(6) = 12 y f(2) = −4.",
          },
        ],
      },
    },
    {
      title: "Repaso completo de características",
      beats: 3,
      tutor: {
        say: [
          "Repasa dominio, recorrido, monotonía, extremos, continuidad y periodicidad sobre un mismo ejemplo.",
        ],
        doubts: [
          {
            id: "recorrido",
            label: "¿Cómo se lee el recorrido [−4, 12]?",
            message:
              "Proyectando la gráfica sobre el eje y: el valor más bajo es −4 en el vértice y el más alto es 12 en x = −2 y x = 6.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: ruta del ciclista",
      done: solved,
      tutor: {
        say: [
          "Sitúa los cinco puntos de cambio de tramo para representar toda la excursión.",
        ],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message:
              "Marca (1; 15), (1,5; 15), (2,5; 30), (3; 30) y (5; 0).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-64"
      title="Repaso: reconoce las características"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · gráfica tiempo–distancia">
                La excursión del ciclista
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un ciclista va a un lugar a <strong>30 km</strong> a{" "}
                    <strong>15 km/h</strong> constantes:
                  </p>
                  <Note tone="green">
                    1. Sale a 15 km/h durante 1 h (<strong>15 km</strong>) y
                    para media hora hasta <strong>t = 1,5 h</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      2. Reanuda 1 h hasta llegar en <strong>t = 2,5 h</strong>{" "}
                      (a las 2 h lleva <strong>22,5 km</strong>) y descansa hasta{" "}
                      <strong>t = 3 h</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      3. Vuelve los 30 km a 15 km/h: tarda 2 h y regresa en{" "}
                      <strong>t = 5 h</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Gráfica de la excursión del ciclista en 5 tramos"
                    xMin={0}
                    xMax={5.5}
                    yMin={0}
                    yMax={35}
                    xLabel="t (h)"
                    yLabel="d (km)"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={BICI_SRC}
                          x={plot.right - 38}
                          y={plot.top + 30}
                          w={54}
                          h={36}
                          fallback={
                            <BiciFallback
                              x={plot.right - 38}
                              y={plot.top + 30}
                            />
                          }
                        />
                        <Curve
                          plot={plot}
                          f={(t) => (t <= 1 ? bikeFn(t) : NaN)}
                          color={C.tangent}
                          width={3.2}
                        />
                        <Curve
                          plot={plot}
                          f={(t) => (t >= 1 && t <= 1.5 ? bikeFn(t) : NaN)}
                          color={C.curve}
                          width={3.2}
                        />
                        {beat >= 1 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(t) =>
                                t >= 1.5 && t <= 2.5 ? bikeFn(t) : NaN
                              }
                              color={C.tangent}
                              width={3.2}
                            />
                            <Curve
                              plot={plot}
                              f={(t) => (t >= 2.5 && t <= 3 ? bikeFn(t) : NaN)}
                              color={C.curve}
                              width={3.2}
                            />
                            <circle
                              cx={plot.x(2)}
                              cy={plot.y(22.5)}
                              r={4.5}
                              fill={C.point}
                            />
                            <Tag
                              plot={plot}
                              x={2}
                              y={22.5}
                              text="(2; 22,5)"
                              color={C.point}
                              side={-1}
                              dy={-8}
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(t) => (t >= 3 ? bikeFn(t) : NaN)}
                              color={INK.red}
                              width={3.2}
                            />
                            <Tag
                              plot={plot}
                              x={4}
                              y={15}
                              text="vuelta 15 km/h"
                              color={INK.red}
                              side={1}
                              dy={-8}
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

        if (page === 1) {
          const yVal = Math.round(parabolaFn(state.inspectX) * 100) / 100;
          return (
            <>
              <PageHeading eyebrow="Explorar · fórmula frente a repetición">
                Tabla, gráfica y periodicidad
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para <strong>y = x² − 4x</strong> en <strong>[−2, 6]</strong>,
                    evaluamos puntos clave: <strong>f(0) = 0</strong>,{" "}
                    <strong>f(2) = −4</strong>, <strong>f(4) = 0</strong>,{" "}
                    <strong>f(6) = 12</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      ¿Es periódica si se prolonga? <strong>No:</strong> aunque{" "}
                      <span>f(0) = f(4) = 0</span>, crece sin límite y{" "}
                      <strong>f(6) = 12 ≠ f(2) = −4</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: <strong>f({es(state.inspectX)})</strong>{" "}
                      = <strong>{es(yVal)}</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Tabla y gráfica de y = x² − 4x en [−2, 6]"
                    xMin={-2.5}
                    xMax={6.5}
                    yMin={-6}
                    yMax={14}
                  >
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={parabolaFn} color={C.curve} />
                          {[-2, 0, 2, 4, 6].map((xv) => (
                            <circle
                              key={xv}
                              cx={plot.x(xv)}
                              cy={plot.y(parabolaFn(xv))}
                              r={4}
                              fill={C.curve}
                            />
                          ))}
                          {beat >= 1 && (
                            <>
                              <Tag
                                plot={plot}
                                x={2}
                                y={-4}
                                text="f(2) = −4"
                                color={INK.red}
                                side={1}
                                dy={14}
                              />
                              <Tag
                                plot={plot}
                                x={6}
                                y={12}
                                text="f(6) = 12"
                                color={INK.red}
                                side={-1}
                                dy={10}
                              />
                            </>
                          )}
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={parabolaFn}
                          x={state.inspectX}
                          name={`(${es(state.inspectX)}; ${es(yVal)})`}
                          color={C.point}
                          side={state.inspectX > 4 ? -1 : 1}
                          min={-2}
                          max={6}
                          step={0.5}
                          onMove={(x) =>
                            setState((s) => ({
                              ...s,
                              inspectX: Math.round(x * 2) / 2,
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

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Sintetizar · ficha de análisis">
                Repaso completo de características
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="y = x^2 - 4x \quad \text{en } [-2, 6]" />
                  <Note tone="blue">
                    • <strong>Dominio:</strong> [−2, 6] ·{" "}
                    <strong>Continua:</strong> sí, sin saltos.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      • <strong>Recorrido:</strong> [−4, 12] ·{" "}
                      <strong>Mínimo relativo:</strong> en x = 2 (valor −4).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      • <strong>Decrece:</strong> (−2, 2) ·{" "}
                      <strong>Crece:</strong> (2, 6) ·{" "}
                      <strong>Periódica:</strong> no.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Ficha visual de características de y = x² − 4x"
                    xMin={-2.5}
                    xMax={6.5}
                    yMin={-6}
                    yMax={14}
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve
                          plot={plot}
                          f={(x) => (x <= 2 ? parabolaFn(x) : NaN)}
                          color={beat >= 2 ? INK.red : C.curve}
                          width={3.2}
                        />
                        <Curve
                          plot={plot}
                          f={(x) => (x >= 2 ? parabolaFn(x) : NaN)}
                          color={beat >= 2 ? C.tangent : C.curve}
                          width={3.2}
                        />
                        {beat >= 1 && (
                          <>
                            <rect
                              x={plot.x(-2)}
                              y={plot.y(12)}
                              width={plot.x(6) - plot.x(-2)}
                              height={plot.y(-4) - plot.y(12)}
                              fill="#71508c12"
                              stroke={C.point}
                              strokeDasharray="4 4"
                            />
                            <circle
                              cx={plot.x(2)}
                              cy={plot.y(-4)}
                              r={5.5}
                              fill={C.point}
                            />
                            <Tag
                              plot={plot}
                              x={2}
                              y={-4}
                              text="Mín. (2, −4)"
                              color={C.point}
                              side={1}
                              dy={14}
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Tag
                              plot={plot}
                              x={-1}
                              y={5}
                              text="decrece"
                              color={INK.red}
                              side={1}
                              dy={-8}
                            />
                            <Tag
                              plot={plot}
                              x={4.5}
                              y={2.5}
                              text="crece"
                              color={C.tangent}
                              side={1}
                              dy={-8}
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

        const handles: {
          x: number;
          y: number;
          key: "d1" | "d15" | "d25" | "d3" | "d5";
          label: string;
        }[] = [
          { x: 1, y: state.d1, key: "d1", label: "Distancia en t = 1 h" },
          { x: 1.5, y: state.d15, key: "d15", label: "Distancia en t = 1,5 h" },
          { x: 2.5, y: state.d25, key: "d25", label: "Distancia en t = 2,5 h" },
          { x: 3, y: state.d3, key: "d3", label: "Distancia en t = 3 h" },
          { x: 5, y: state.d5, key: "d5", label: "Distancia en t = 5 h" },
        ];
        const pts: [number, number][] = [
          [0, 0],
          [1, state.d1],
          [1.5, state.d15],
          [2.5, state.d25],
          [3, state.d3],
          [5, state.d5],
        ];
        const segColor = (y0: number, y1: number) =>
          y1 > y0 ? C.tangent : y1 < y0 ? INK.red : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Construye la ruta del ciclista
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Desde <strong>(0, 0)</strong>, ajusta los cinco puntos de
                  cambio de tramo:
                </p>
                <Note tone="blue">
                  • <strong>0 → 1 h:</strong> sube a <strong>15 km/h</strong> y{" "}
                  <strong>para 0,5 h</strong>.
                  <br />• <strong>1,5 → 2,5 h:</strong> sigue a{" "}
                  <strong>15 km/h</strong> hasta <strong>30 km</strong> y{" "}
                  <strong>para 0,5 h</strong>.
                  <br />• <strong>3 → 5 h:</strong> regresa a{" "}
                  <strong>15 km/h</strong> hasta el inicio.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    onClick={() => setState((s) => ({ ...s, checked: true }))}
                  >
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: dibuja los cinco tramos de la excursión"
                  xMin={0}
                  xMax={5.5}
                  yMin={D_MIN}
                  yMax={D_MAX}
                  xLabel="t (h)"
                  yLabel="d (km)"
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={BICI_SRC}
                          x={plot.right - 38}
                          y={plot.top + 30}
                          w={54}
                          h={36}
                          opacity={0.85}
                          fallback={
                            <BiciFallback
                              x={plot.right - 38}
                              y={plot.top + 30}
                            />
                          }
                        />
                        {pts.slice(0, -1).map(([x0, y0], i) => {
                          const [x1, y1] = pts[i + 1]!;
                          return (
                            <line
                              key={x0}
                              x1={plot.x(x0)}
                              y1={plot.y(y0)}
                              x2={plot.x(x1)}
                              y2={plot.y(y1)}
                              stroke={segColor(y0, y1)}
                              strokeWidth={3}
                            />
                          );
                        })}
                        <circle
                          cx={plot.x(0)}
                          cy={plot.y(0)}
                          r={4.5}
                          fill={C.ink}
                        />
                        {handles.map((h) => (
                          <g key={h.key}>
                            <line
                              x1={plot.x(h.x)}
                              y1={plot.top}
                              x2={plot.x(h.x)}
                              y2={plot.bottom}
                              stroke="#5856d61f"
                            />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={es(h.y)}
                              color={solved ? C.tangent : C.point}
                              side={h.x === 1 || h.x === 2.5 || h.x === 5 ? -1 : 1}
                              dy={h.y >= 30 ? 16 : -10}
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
                          step={Math.abs(plot.y(0) - plot.y(5))}
                          onMove={(_, py) =>
                            setState((s) => ({
                              ...s,
                              [h.key]: snap5(plot.uny(py)),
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
