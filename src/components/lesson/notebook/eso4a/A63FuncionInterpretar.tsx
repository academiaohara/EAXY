"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import {
  CartesianPlane,
  DraggablePoint,
  INK,
  Note,
  PageHeading,
  Sketch,
} from "../primitives";
import { useNotebookState } from "../state";
import { plainRelation } from "../format";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const COCHE_SRC = "/lesson/notebook/funciones-2-4esoa/coche-valor.png";

function CocheFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 22},${y + 6} L${x - 18},${y - 2} L${x - 8},${y - 10} L${x + 10},${y - 10} L${x + 18},${y - 2} L${x + 22},${y + 6} Z`}
        fill="#dbeafe"
        stroke={C.ink}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <circle
        cx={x - 12}
        cy={y + 8}
        r={5}
        fill="#ffffff"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <circle
        cx={x + 12}
        cy={y + 8}
        r={5}
        fill="#ffffff"
        stroke={C.ink}
        strokeWidth={1.7}
      />
    </g>
  );
}

const TEMP_DAY: [number, number][] = [
  [0, 10],
  [4, 8],
  [8, 12],
  [14, 24],
  [20, 16],
  [24, 11],
];

function tempDayFn(x: number): number {
  if (x < 0 || x > 24) return NaN;
  for (let i = 0; i < TEMP_DAY.length - 1; i += 1) {
    const [x0, y0] = TEMP_DAY[i]!;
    const [x1, y1] = TEMP_DAY[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

const SWIM_A: [number, number][] = [
  [0, 0],
  [5, 95],
  [10, 235],
  [15, 425],
  [20, 650],
  [25, 875],
  [30, 1100],
];
const SWIM_B: [number, number][] = [
  [0, 0],
  [5, 250],
  [10, 500],
  [15, 750],
  [20, 1000],
  [25, 1250],
  [30, 1500],
];
const SWIM_C: [number, number][] = [
  [0, 0],
  [5, 360],
  [10, 710],
  [15, 1020],
  [20, 1300],
  [25, 1490],
  [30, 1600],
];

function interp(pts: [number, number][], x: number): number {
  if (x < pts[0]![0] || x > pts[pts.length - 1]![0]) return NaN;
  for (let i = 0; i < pts.length - 1; i += 1) {
    const [x0, y0] = pts[i]!;
    const [x1, y1] = pts[i + 1]!;
    if (x >= x0 && x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return NaN;
}

const carValue = (t: number) => (t < 0 ? NaN : 12000 * 0.8 ** t);

const Y_MIN = 0;
const Y_MAX = 1600;
const snap50 = (v: number) =>
  Math.max(Y_MIN, Math.min(Y_MAX, Math.round(v / 50) * 50));

type State = {
  carYear: number;
  y5: number;
  y10: number;
  y20: number;
  y30: number;
  checked: boolean;
};

const INITIAL: State = {
  carYear: 2,
  y5: 200,
  y10: 400,
  y20: 800,
  y30: 1200,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    carYear: Math.round(num(s.carYear, INITIAL.carYear, 0, 10)),
    y5: snap50(num(s.y5, INITIAL.y5, Y_MIN, Y_MAX)),
    y10: snap50(num(s.y10, INITIAL.y10, Y_MIN, Y_MAX)),
    y20: snap50(num(s.y20, INITIAL.y20, Y_MIN, Y_MAX)),
    y30: snap50(num(s.y30, INITIAL.y30, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de interpretación (nadador B a 50 m/min):
 * recta constante que pasa por (5, 250), (10, 500), (20, 1000) y (30, 1500).
 */
export function checkInterpretarGraficas4(
  y5: number,
  y10: number,
  y20: number,
  y30: number,
) {
  if (y5 !== 250) {
    return {
      ok: false,
      message: `En t = 5 min marcas ${es(y5)} m. A velocidad constante de 50 m/min recorre 5 · 50 = 250 m.`,
    };
  }
  if (y10 !== 500) {
    return {
      ok: false,
      message: `En t = 10 min marcas ${es(y10)} m. Debe avanzar 250 m cada 5 min: a los 10 min lleva 500 m.`,
    };
  }
  if (y20 !== 1000) {
    return {
      ok: false,
      message: `En t = 20 min marcas ${es(y20)} m. A 50 m/min constantes lleva 20 · 50 = 1 000 m.`,
    };
  }
  if (y30 !== 1500) {
    return {
      ok: false,
      message: `En t = 30 min marcas ${es(y30)} m. El recorrido de B es [0, 1 500], así que termina en 1 500 m.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: la gráfica de B es una recta de pendiente 50 m/min y recorrido [0, 1 500] m.",
  };
}

export default function A63FuncionInterpretar() {
  const [state, setState] = useNotebookState("n4a-63", INITIAL, validate);
  const result = state.checked
    ? checkInterpretarGraficas4(state.y5, state.y10, state.y20, state.y30)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Leer una gráfica como un informe",
      beats: 3,
      tutor: {
        say: [
          "Sigue siempre un guion ordenado: variables y unidades, dominio y recorrido, crecimiento y extremos, y tendencia.",
        ],
        doubts: [
          {
            id: "unidades",
            label: "¿Por qué mirar primero los ejes?",
            message:
              "La misma curva cambia de significado según las unidades: horas frente a °C no se interpreta igual que minutos frente a metros.",
          },
        ],
      },
    },
    {
      title: "Tres nadadores en 30 minutos",
      beats: 3,
      tutor: {
        say: [
          "Los incrementos por tramo indican el ritmo: constante en B, creciente en A y decreciente en C.",
        ],
        doubts: [
          {
            id: "nadadorC",
            label: "¿Si C se cansa, por qué gana la prueba?",
            message:
              "Sus avances bajan (360, 350, 310, 280, 190, 110 m), pero siguen siendo positivos y suman 1 600 m, más que B (1 500 m) y A (1 100 m).",
          },
        ],
      },
    },
    {
      title: "Un coche que pierde valor",
      beats: 3,
      tutor: {
        say: [
          "Multiplicar por 0,8 cada año reduce el precio en un 20 % respecto al año anterior.",
        ],
        doubts: [
          {
            id: "nunca-cero",
            label: "¿Cuándo llegará a valer 0 €?",
            message:
              "Matemáticamente nunca: un número positivo multiplicado por 0,8 siempre da positivo; la gráfica tiende a 0.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: nadador B",
      done: solved,
      tutor: {
        say: [
          "Traza el avance del nadador B a ritmo constante de 50 m/min (250 m cada 5 min).",
        ],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message:
              "Multiplica cada minuto por 50: (5, 250), (10, 500), (20, 1 000) y (30, 1 500).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-63"
      title="Interpretar gráficas"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · guion de análisis">
                Leer una gráfica como un informe
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para describir cualquier gráfica sin olvidar nada, revisa
                    cuatro puntos:
                  </p>
                  <Note tone="blue">
                    1. <strong>Variables y unidades</strong> en los ejes (aquí,
                    hora del día y °C).
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      2. <strong>Dominio</strong> [0, 24] h y{" "}
                      <strong>recorrido</strong> [8, 24] °C.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      3. <strong>Crecimiento y extremos:</strong> mínimo a las{" "}
                      <strong>4 h (8 °C)</strong>, máximo a las{" "}
                      <strong>14 h (24 °C)</strong>. 4. Continua y sin saltos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Guion de lectura sobre una gráfica de temperatura diaria"
                    xMin={0}
                    xMax={25}
                    yMin={0}
                    yMax={28}
                    xLabel="h"
                    yLabel="°C"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={tempDayFn} color={C.curve} />
                        {beat >= 1 && (
                          <rect
                            x={plot.x(0)}
                            y={plot.y(24)}
                            width={plot.x(24) - plot.x(0)}
                            height={plot.y(8) - plot.y(24)}
                            fill="#71508c14"
                            stroke={C.point}
                            strokeDasharray="4 4"
                          />
                        )}
                        {beat >= 2 && (
                          <>
                            <circle
                              cx={plot.x(4)}
                              cy={plot.y(8)}
                              r={5.5}
                              fill={INK.red}
                            />
                            <Tag
                              plot={plot}
                              x={4}
                              y={8}
                              text="Mín. (4, 8)"
                              color={INK.red}
                              side={1}
                              dy={14}
                            />
                            <circle
                              cx={plot.x(14)}
                              cy={plot.y(24)}
                              r={5.5}
                              fill={C.tangent}
                            />
                            <Tag
                              plot={plot}
                              x={14}
                              y={24}
                              text="Máx. (14, 24)"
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

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Comparar · ritmo y pendiente">
                Tres nadadores en 30 minutos
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Distancia recorrida cada 5 min durante media hora (dominio{" "}
                    <strong>[0, 30]</strong> min):
                  </p>
                  <Note tone="blue">
                    <strong>B (recta):</strong> avanza <strong>250 m</strong> cada
                    5 min (<strong>50 m/min</strong> constante). Recorrido{" "}
                    <strong>[0, 1 500]</strong> m.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>C:</strong> empieza fuerte (+360 m) y se cansa
                      (+110 m al final), pero termina primero con{" "}
                      <strong>1 600 m</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>A:</strong> empieza lento (+95 m) y acelera (+225 m
                      en los últimos tramos) hasta <strong>1 100 m</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Distancia recorrida por tres nadadores A, B y C"
                    xMin={0}
                    xMax={32}
                    yMin={0}
                    yMax={1750}
                    xLabel="min"
                    yLabel="m"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve
                          plot={plot}
                          f={(x) => interp(SWIM_B, x)}
                          color={C.curve}
                          width={3}
                        />
                        <Tag
                          plot={plot}
                          x={20}
                          y={1000}
                          text="B (50 m/min)"
                          color={C.curve}
                          side={1}
                          dy={14}
                        />
                        {beat >= 1 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(x) => interp(SWIM_C, x)}
                              color={C.tangent}
                              width={3}
                            />
                            <Tag
                              plot={plot}
                              x={30}
                              y={1600}
                              text="C: 1 600 m"
                              color={C.tangent}
                              side={-1}
                              dy={-8}
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(x) => interp(SWIM_A, x)}
                              color={INK.red}
                              width={3}
                            />
                            <Tag
                              plot={plot}
                              x={30}
                              y={1100}
                              text="A: 1 100 m"
                              color={INK.red}
                              side={-1}
                              dy={14}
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

        if (page === 2) {
          const val = carValue(state.carYear);
          const rel = plainRelation(val, 2);
          return (
            <>
              <PageHeading eyebrow="Explorar · depreciación del 20 % anual">
                Un coche que pierde valor
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un coche nuevo cuesta <strong>12 000 €</strong> y pierde un{" "}
                    <strong>20 %</strong> cada año (se multiplica por{" "}
                    <strong>0,8</strong>):
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      La gráfica es <strong>decreciente</strong> y{" "}
                      <strong>tiende a 0</strong>, sin llegar nunca a valer 0 €.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: en el año{" "}
                      <strong>{es(state.carYear)}</strong> el valor{" "}
                      <strong>{rel} €</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Valor del coche con el paso de los años"
                    xMin={0}
                    xMax={10.5}
                    yMin={0}
                    yMax={13000}
                    xLabel="años"
                    yLabel="€"
                  >
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Sketch
                            src={COCHE_SRC}
                            x={plot.right - 44}
                            y={plot.top + 32}
                            w={56}
                            h={34}
                            fallback={
                              <CocheFallback
                                x={plot.right - 44}
                                y={plot.top + 32}
                              />
                            }
                          />
                          <Curve plot={plot} f={carValue} color={C.curve} />
                          {beat >= 1 && (
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(0)}
                              x2={plot.x(10)}
                              y2={plot.y(0)}
                              stroke={C.tangent}
                              strokeWidth={2}
                              strokeDasharray="6 4"
                            />
                          )}
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={carValue}
                          x={state.carYear}
                          name={`t=${es(state.carYear)}`}
                          color={C.point}
                          side={state.carYear > 7 ? -1 : 1}
                          min={0}
                          max={10}
                          step={1}
                          onMove={(x) =>
                            setState((s) => ({ ...s, carYear: Math.round(x) }))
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

        const handles: {
          x: number;
          y: number;
          key: "y5" | "y10" | "y20" | "y30";
          label: string;
        }[] = [
          { x: 5, y: state.y5, key: "y5", label: "Distancia de B en t = 5 min" },
          {
            x: 10,
            y: state.y10,
            key: "y10",
            label: "Distancia de B en t = 10 min",
          },
          {
            x: 20,
            y: state.y20,
            key: "y20",
            label: "Distancia de B en t = 20 min",
          },
          {
            x: 30,
            y: state.y30,
            key: "y30",
            label: "Distancia de B en t = 30 min",
          },
        ];
        const ptsB: [number, number][] = [
          [0, 0],
          [5, state.y5],
          [10, state.y10],
          [20, state.y20],
          [30, state.y30],
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Construye la gráfica del nadador B
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Las líneas tenues muestran a los nadadores{" "}
                  <strong>C</strong> (verde) y <strong>A</strong> (rojo).
                </p>
                <Note tone="blue">
                  Arrastra los cuatro puntos para trazar al nadador{" "}
                  <strong>B</strong>, que avanza a velocidad constante de{" "}
                  <strong>50 m/min</strong> durante los 30 minutos.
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
                  label="Reto: traza la recta del nadador B a 50 m/min"
                  xMin={0}
                  xMax={32}
                  yMin={Y_MIN}
                  yMax={1750}
                  xLabel="min"
                  yLabel="m"
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <g opacity={0.4}>
                          <Curve
                            plot={plot}
                            f={(x) => interp(SWIM_C, x)}
                            color={C.tangent}
                            width={2}
                            dashed
                          />
                          <Curve
                            plot={plot}
                            f={(x) => interp(SWIM_A, x)}
                            color={INK.red}
                            width={2}
                            dashed
                          />
                        </g>
                        <polyline
                          points={ptsB
                            .map(([x, y]) => `${plot.x(x)},${plot.y(y)}`)
                            .join(" ")}
                          fill="none"
                          stroke={solved ? C.tangent : C.point}
                          strokeWidth={3}
                        />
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
                              side={h.x === 30 ? -1 : 1}
                              dy={h.y >= 1500 ? 16 : -10}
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
                          step={Math.abs(plot.y(0) - plot.y(50))}
                          onMove={(_, py) =>
                            setState((s) => ({
                              ...s,
                              [h.key]: snap50(plot.uny(py)),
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
