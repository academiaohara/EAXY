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

const VASO_SRC = "/lesson/notebook/funciones-2-4esoa/vaso-agua.png";

function VasoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - 14},${y - 18} L${x - 11},${y + 18} L${x + 11},${y + 18} L${x + 14},${y - 18} Z`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <path
        d={`M${x - 12},${y + 2} Q${x},${y - 2} ${x + 12},${y + 2} L${x + 11},${y + 18} L${x - 11},${y + 18} Z`}
        fill="#60a5fa38"
        stroke={C.curve}
        strokeWidth={1.3}
      />
    </g>
  );
}

const tempVaso = (t: number) => (t < 0 ? NaN : 22 - 20 * Math.exp(-0.15 * t));
const noria30 = (t: number) =>
  t < 0 ? NaN : 12 - 10 * Math.cos((Math.PI * t) / 15);

const FIRST_WAVE: [number, number][] = [
  [0, 4],
  [2, 9],
  [4, 4],
  [6, 1],
  [8, 4],
];

const Y_MIN = 0;
const Y_MAX = 10;

type State = {
  inspectT: number;
  y10: number;
  y12: number;
  y14: number;
  y16: number;
  checked: boolean;
};

const INITIAL: State = {
  inspectT: 42,
  y10: 5,
  y12: 5,
  y14: 5,
  y16: 5,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    inspectT: Math.round(num(s.inspectT, INITIAL.inspectT, 0, 100)),
    y10: Math.round(num(s.y10, INITIAL.y10, Y_MIN, Y_MAX)),
    y12: Math.round(num(s.y12, INITIAL.y12, Y_MIN, Y_MAX)),
    y14: Math.round(num(s.y14, INITIAL.y14, Y_MIN, Y_MAX)),
    y16: Math.round(num(s.y16, INITIAL.y16, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de periodicidad (4.º ESO A, T = 8):
 * el primer ciclo pasa por (0, 4), (2, 9), (4, 4), (6, 1) y (8, 4).
 * El segundo ciclo [8, 16] debe repetir (10, 9), (12, 4), (14, 1) y (16, 4).
 */
export function checkTendenciaPeriodicidad4(
  y10: number,
  y12: number,
  y14: number,
  y16: number,
) {
  if (y10 !== 9) {
    return {
      ok: false,
      message: `En x = 10 marcas ${es(y10)}. Con periodo T = 8, f(10) = f(10 − 8) = f(2) = 9.`,
    };
  }
  if (y12 !== 4) {
    return {
      ok: false,
      message: `En x = 12 marcas ${es(y12)}. Con periodo T = 8, f(12) = f(4) = 4.`,
    };
  }
  if (y14 !== 1) {
    return {
      ok: false,
      message: `En x = 14 marcas ${es(y14)}. El mínimo se repite en f(14) = f(6) = 1.`,
    };
  }
  if (y16 !== 4) {
    return {
      ok: false,
      message: `En x = 16 marcas ${es(y16)}. Al cerrar el segundo periodo, f(16) = f(8) = f(0) = 4.`,
    };
  }
  return {
    ok: true,
    message:
      "Conseguido: el segundo ciclo repite exactamente el patrón de periodo T = 8.",
  };
}

export default function A62FuncionTendencia() {
  const [state, setState] = useNotebookState("n4a-62", INITIAL, validate);
  const result = state.checked
    ? checkTendenciaPeriodicidad4(state.y10, state.y12, state.y14, state.y16)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tendencia hacia un valor",
      beats: 3,
      tutor: {
        say: [
          "«Tiende a L» significa que la gráfica se acerca tanto como quieras a L al avanzar, aunque no llegue a alcanzarlo.",
        ],
        doubts: [
          {
            id: "vaso",
            label: "¿Puede el agua superar los 22 °C?",
            message:
              "No: se calienta tomando la temperatura de la habitación (22 °C), así que su gráfica tiende a 22 °C sin rebasarlo.",
          },
        ],
      },
    },
    {
      title: "Funciones periódicas",
      beats: 3,
      tutor: {
        say: [
          "El periodo T es la longitud mínima del intervalo tras el cual la gráfica se repite por completo: f(x + T) = f(x).",
        ],
        doubts: [
          {
            id: "minimo-T",
            label: "¿Por qué T = 30 s y no T = 60 s?",
            message:
              "Cada 60 s también se repite, pero el periodo es la longitud mínima de repetición: una vuelta completa dura 30 s.",
          },
        ],
      },
    },
    {
      title: "Equivalencia dentro de un periodo",
      beats: 3,
      tutor: {
        say: [
          "Divide el instante entre T (o resta múltiplos de T) para caer en el primer ciclo [0, 30).",
        ],
        doubts: [
          {
            id: "t95",
            label: "¿A qué equivale t = 95 s en la noria?",
            message:
              "Como 95 = 3 · 30 + 5, la altura en t = 95 s es exactamente la misma que en t = 5 s.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: segundo periodo",
      done: solved,
      tutor: {
        say: [
          "Usa f(x + 8) = f(x) para situar los cuatro puntos del intervalo [8, 16].",
        ],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message:
              "Copia el primer ciclo desplazado 8 unidades a la derecha: (10, 9), (12, 4), (14, 1) y (16, 4).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-62"
      title="Tendencia y periodicidad"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · comportamiento a largo plazo">
                Tendencia hacia un valor
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un vaso con agua a <strong>2 °C</strong> sale de la nevera y
                    se deja en una habitación a <strong>22 °C</strong>:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      La temperatura sube cada vez más despacio y se acerca tanto
                      como queramos a <strong>22 °C</strong>, sin llegar a
                      superarlos.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Decimos que la función <strong>tiende a 22 °C</strong> (como
                      las plantas en alta montaña tienden a 0 por hectárea).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Temperatura del vaso de agua tendiendo a 22 °C"
                    xMin={0}
                    xMax={30}
                    yMin={0}
                    yMax={26}
                    xLabel="min"
                    yLabel="°C"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={VASO_SRC}
                          x={plot.right - 34}
                          y={plot.bottom - 34}
                          w={36}
                          h={44}
                          fallback={
                            <VasoFallback
                              x={plot.right - 34}
                              y={plot.bottom - 34}
                            />
                          }
                        />
                        <Curve plot={plot} f={tempVaso} color={C.curve} />
                        <circle
                          cx={plot.x(0)}
                          cy={plot.y(2)}
                          r={5}
                          fill={INK.red}
                        />
                        <Tag
                          plot={plot}
                          x={0}
                          y={2}
                          text="2 °C"
                          color={INK.red}
                          side={1}
                          dy={-8}
                        />
                        {beat >= 1 && (
                          <>
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(22)}
                              x2={plot.x(30)}
                              y2={plot.y(22)}
                              stroke={C.tangent}
                              strokeWidth={2}
                              strokeDasharray="6 4"
                            />
                            <Tag
                              plot={plot}
                              x={18}
                              y={22}
                              text="Tiende a 22 °C"
                              color={C.tangent}
                              side={-1}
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
              <PageHeading eyebrow="Explicar · definición de periodo">
                Funciones periódicas
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una función es <strong>periódica</strong> cuando su gráfica se
                    repite cada cierto intervalo fijo de longitud mínima{" "}
                    <strong>T</strong> (el <strong>periodo</strong>):
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="f(x + T) = f(x)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Noria con <strong>T = 30 s</strong>: alcanza el punto más
                      alto a mitad de vuelta (<strong>15 s</strong>) y lo repite
                      cada 30 s: <strong>45 s</strong>, <strong>75 s</strong>…
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Altura de una cabina de noria de periodo 30 s"
                    xMin={0}
                    xMax={90}
                    yMin={0}
                    yMax={25}
                    xLabel="t (s)"
                    yLabel="h (m)"
                  >
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve
                          plot={plot}
                          f={(t) => (t <= 30 ? noria30(t) : NaN)}
                          color={C.curve}
                          width={3.3}
                        />
                        {beat >= 1 && (
                          <>
                            <Curve
                              plot={plot}
                              f={(t) => (t >= 30 ? noria30(t) : NaN)}
                              color={C.point}
                              width={2.6}
                            />
                            <line
                              x1={plot.x(30)}
                              y1={plot.top}
                              x2={plot.x(30)}
                              y2={plot.bottom}
                              stroke={C.tangent}
                              strokeDasharray="5 4"
                            />
                            <line
                              x1={plot.x(60)}
                              y1={plot.top}
                              x2={plot.x(60)}
                              y2={plot.bottom}
                              stroke={C.tangent}
                              strokeDasharray="5 4"
                            />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            {[15, 45, 75].map((t) => (
                              <g key={t}>
                                <circle
                                  cx={plot.x(t)}
                                  cy={plot.y(22)}
                                  r={5}
                                  fill={C.tangent}
                                />
                                <Tag
                                  plot={plot}
                                  x={t}
                                  y={22}
                                  text={`${t} s`}
                                  color={C.tangent}
                                  side={t === 75 ? -1 : 1}
                                  dy={-8}
                                />
                              </g>
                            ))}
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
          const turns = Math.floor(state.inspectT / 30);
          const baseT = state.inspectT - turns * 30;
          const hVal = Math.round(noria30(state.inspectT) * 10) / 10;
          return (
            <>
              <PageHeading eyebrow="Explorar · restar vueltas completas">
                Equivalencia dentro de un periodo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con <strong>T = 30 s</strong>, cualquier instante equivale a
                    uno del primer ciclo <strong>[0, 30)</strong>:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      • <strong>t = 42 s</strong> = 1 · 30 + 12 →{" "}
                      <strong>f(42) = f(12)</strong>
                      <br />• <strong>t = 95 s</strong> = 3 · 30 + 5 →{" "}
                      <strong>f(95) = f(5)</strong>
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: <strong>t = {es(state.inspectT)} s</strong>{" "}
                      = {turns} · 30 + {es(baseT)} ⇒{" "}
                      <strong>f({es(state.inspectT)}) = f({es(baseT)})</strong>{" "}
                      ≈ <strong>{es(hVal, 1)} m</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane
                    label="Restar múltiplos de 30 s en la gráfica de la noria"
                    xMin={0}
                    xMax={100}
                    yMin={0}
                    yMax={25}
                    xLabel="t (s)"
                    yLabel="h (m)"
                  >
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Curve
                            plot={plot}
                            f={(t) => (t <= 30 ? noria30(t) : NaN)}
                            color={C.curve}
                            width={3.2}
                          />
                          <Curve
                            plot={plot}
                            f={(t) => (t >= 30 ? noria30(t) : NaN)}
                            color={C.muted}
                            width={2.4}
                            dashed
                          />
                          <circle
                            cx={plot.x(baseT)}
                            cy={plot.y(hVal)}
                            r={5}
                            fill={C.curve}
                          />
                          <line
                            x1={plot.x(baseT)}
                            y1={plot.y(hVal)}
                            x2={plot.x(state.inspectT)}
                            y2={plot.y(hVal)}
                            stroke={C.tangent}
                            strokeDasharray="4 4"
                          />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={noria30}
                          x={state.inspectT}
                          name={`t=${es(state.inspectT)}`}
                          color={C.point}
                          side={state.inspectT > 82 ? -1 : 1}
                          min={0}
                          max={100}
                          step={1}
                          onMove={(t) =>
                            setState((s) => ({ ...s, inspectT: Math.round(t) }))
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
          key: "y10" | "y12" | "y14" | "y16";
          label: string;
        }[] = [
          { x: 10, y: state.y10, key: "y10", label: "Altura en x = 10" },
          { x: 12, y: state.y12, key: "y12", label: "Altura en x = 12" },
          { x: 14, y: state.y14, key: "y14", label: "Altura en x = 14" },
          { x: 16, y: state.y16, key: "y16", label: "Altura en x = 16" },
        ];
        const secondWave: [number, number][] = [
          [8, 4],
          [10, state.y10],
          [12, state.y12],
          [14, state.y14],
          [16, state.y16],
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Construye el segundo periodo (T = 8)
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La línea azul muestra el primer periodo completo sobre{" "}
                  <strong>[0, 8]</strong> (periodo <strong>T = 8</strong>).
                </p>
                <Note tone="blue">
                  Arrastra los cuatro puntos en <strong>x = 10, 12, 14, 16</strong>{" "}
                  para completar el segundo ciclo cumpliendo{" "}
                  <strong>f(x + 8) = f(x)</strong>.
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
                  label="Reto: completa el segundo periodo de T = 8"
                  xMin={0}
                  xMax={17}
                  yMin={Y_MIN}
                  yMax={Y_MAX}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line
                          x1={plot.x(8)}
                          y1={plot.top}
                          x2={plot.x(8)}
                          y2={plot.bottom}
                          stroke={C.muted}
                          strokeDasharray="5 4"
                        />
                        <polyline
                          points={FIRST_WAVE.map(
                            ([x, y]) => `${plot.x(x)},${plot.y(y)}`,
                          ).join(" ")}
                          fill="none"
                          stroke={C.curve}
                          strokeWidth={3}
                        />
                        {FIRST_WAVE.map(([x, y]) => (
                          <circle
                            key={x}
                            cx={plot.x(x)}
                            cy={plot.y(y)}
                            r={4.5}
                            fill={C.curve}
                          />
                        ))}
                        <polyline
                          points={secondWave
                            .map(([x, y]) => `${plot.x(x)},${plot.y(y)}`)
                            .join(" ")}
                          fill="none"
                          stroke={solved ? C.tangent : C.point}
                          strokeWidth={3}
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
                              side={h.x === 16 ? -1 : 1}
                              dy={h.y >= 9 ? 16 : -10}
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
                          step={Math.abs(plot.y(0) - plot.y(1))}
                          onMove={(_, py) =>
                            setState((s) => ({
                              ...s,
                              [h.key]: Math.max(
                                Y_MIN,
                                Math.min(Y_MAX, Math.round(plot.uny(py))),
                              ),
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
