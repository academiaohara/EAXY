"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const TERMOMETRO_SRC = "/lesson/notebook/funciones-3eso/termometro.png";
const NORIA_SRC = "/lesson/notebook/funciones-3eso/noria.png";
const ONDA_SRC = "/lesson/notebook/funciones-3eso/onda-ecg.png";

function TermometroFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 5} y={y - 22} width={10} height={34} rx={5} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y + 15} r={8.5} fill={INK.red} fillOpacity={0.8} stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 2.5} y={y - 7} width={5} height={20} rx={2.5} fill={INK.red} fillOpacity={0.8} />
    </g>
  );
}

function NoriaFallback({ x, y, r = 20 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.curve} strokeWidth={2} />
      <circle cx={x} cy={y} r={3} fill={C.ink} />
      <line x1={x - r} y1={y} x2={x + r} y2={y} stroke={C.muted} strokeWidth={1.2} />
      <line x1={x} y1={y - r} x2={x} y2={y + r} stroke={C.muted} strokeWidth={1.2} />
      <path d={`M${x - r * 0.5},${y + r + 8} L${x},${y} L${x + r * 0.5},${y + r + 8}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

function OndaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 24} y={y - 14} width={48} height={28} rx={4} fill="#ffffff" stroke={C.ink} strokeWidth={1.5} />
      <path
        d={`M${x - 20},${y + 2} H${x - 10} L${x - 5},${y - 9} L${x},${y + 8} L${x + 5},${y - 4} L${x + 9},${y + 2} H${x + 20}`}
        fill="none"
        stroke={INK.red}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

const coolingFn = (t: number) => 20 + 60 * Math.exp(-0.18 * t);
const noriaWave = (t: number) => 5.5 - 3.5 * Math.cos((Math.PI * t) / 2);

const ECG_CYCLE = (u: number): number => {
  if (u < 1) return 2 + 4 * u;
  if (u < 2) return 6 - 3 * (u - 1);
  if (u < 3) return 3 + 2 * (u - 2);
  return 5 - 3 * (u - 3);
};

const ecgPeriodic = (x: number) => {
  const u = ((x % 4) + 4) % 4;
  return ECG_CYCLE(u);
};

const Y_MIN = 0;
const Y_MAX = 10;

type State = {
  inspectX: number;
  y5: number;
  y6: number;
  y7: number;
  y8: number;
  checked: boolean;
};

const INITIAL: State = {
  inspectX: 9,
  y5: 4,
  y6: 4,
  y7: 4,
  y8: 4,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    inspectX: Math.round(num(s.inspectX, INITIAL.inspectX, 0, 12)),
    y5: Math.round(num(s.y5, INITIAL.y5, Y_MIN, Y_MAX)),
    y6: Math.round(num(s.y6, INITIAL.y6, Y_MIN, Y_MAX)),
    y7: Math.round(num(s.y7, INITIAL.y7, Y_MIN, Y_MAX)),
    y8: Math.round(num(s.y8, INITIAL.y8, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de periodicidad (noria de periodo T = 4 min):
 * el primer ciclo pasa por (0, 2), (1, 6), (2, 9), (3, 6), (4, 2).
 * El segundo ciclo [4, 8] debe repetir (5, 6), (6, 9), (7, 6) y (8, 2).
 */
export function checkTendenciasPeriodicidad(
  y5: number,
  y6: number,
  y7: number,
  y8: number,
) {
  if (y5 !== 6) {
    return {
      ok: false,
      message: `En t = 5 min marcas ${es(y5)} m. Como el periodo es 4 min, f(5) = f(5 − 4) = f(1) = 6 m.`,
    };
  }
  if (y6 !== 9) {
    return {
      ok: false,
      message: `En t = 6 min marcas ${es(y6)} m. Como f(6) = f(2), la cabina alcanza de nuevo su punto más alto: 9 m.`,
    };
  }
  if (y7 !== 6) {
    return {
      ok: false,
      message: `En t = 7 min marcas ${es(y7)} m. Al bajar como en t = 3 min, f(7) = f(3) = 6 m.`,
    };
  }
  if (y8 !== 2) {
    return {
      ok: false,
      message: `En t = 8 min marcas ${es(y8)} m. Al completar la segunda vuelta vuelve a la altura inicial: f(8) = f(0) = 2 m.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: el segundo ciclo repite exactamente al primero con periodo T = 4 min.",
  };
}

export default function T39TendenciasPeriodicidad() {
  const [state, setState] = useNotebookState("n3e-39", INITIAL, validate);
  const result = state.checked
    ? checkTendenciasPeriodicidad(state.y5, state.y6, state.y7, state.y8)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tendencia de una función",
      beats: 3,
      tutor: {
        say: ["La tendencia describe hacia qué valor se acerca la gráfica cuando x crece mucho."],
        doubts: [
          {
            id: "llegar",
            label: "¿Llega a tocar los 20 °C?",
            message: "En el modelo matemático se acerca todo lo que quieras a 20 °C sin bajar de ahí ni llegar exactamente.",
          },
        ],
      },
    },
    {
      title: "Funciones periódicas",
      beats: 3,
      tutor: {
        say: ["Una función periódica repite su forma cada cierto intervalo fijo llamado periodo (T)."],
        doubts: [
          {
            id: "ejemplos",
            label: "¿Qué ejemplos son periódicos?",
            message: "La altura de una noria en cada vuelta, las mareas cada 12 h o el cometa Halley cada 76 años.",
          },
        ],
      },
    },
    {
      title: "Predecir usando el periodo",
      beats: 3,
      tutor: {
        say: ["Para conocer f(x) lejos del origen, resta múltiplos del periodo T hasta caer en el primer ciclo."],
        doubts: [
          {
            id: "calculo",
            label: "¿Cómo calculo f(9) si el periodo es 4?",
            message: "Resto 4 dos veces: 9 − 4 − 4 = 1, luego f(9) = f(1).",
          },
        ],
      },
    },
    {
      title: "Reto: segunda vuelta de la noria",
      done: solved,
      tutor: {
        say: ["Copia el comportamiento del intervalo [0, 4] en el segundo periodo [4, 8] arrastrando los cuatro puntos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para T = 4 min: f(5) = f(1) = 6, f(6) = f(2) = 9, f(7) = f(3) = 6 y f(8) = f(4) = 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-39"
      title="Tendencias y periodicidad"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · comportamiento a largo plazo">Tendencia de una función</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Algunas funciones permiten <strong>predecir</strong> qué ocurre lejos del tramo observado porque sus
                    ramas muestran una <strong>tendencia</strong> clara.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Un café o una olla a <strong>80 °C</strong> en una habitación a <strong>20 °C</strong> se enfría
                      cada vez más despacio.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con el paso del tiempo la temperatura <strong>tiende a 20 °C</strong> (se acerca sin bajar de la
                      temperatura ambiente).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Enfriamiento hacia la temperatura ambiente de 20 °C" xMin={0} xMax={25} yMin={0} yMax={90} xLabel="min" yLabel="°C">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={TERMOMETRO_SRC}
                          x={plot.right - 26}
                          y={plot.top + 36}
                          w={26}
                          h={52}
                          fallback={<TermometroFallback x={plot.right - 26} y={plot.top + 36} />}
                        />
                        <Curve plot={plot} f={coolingFn} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(80)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={0} y={80} text="80 °C" color={INK.red} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line
                              x1={plot.x(0)}
                              y1={plot.y(20)}
                              x2={plot.x(25)}
                              y2={plot.y(20)}
                              stroke={C.tangent}
                              strokeWidth={2}
                              strokeDasharray="6 4"
                            />
                            <Tag plot={plot} x={15} y={20} text="Tiende a 20 °C" color={C.tangent} side={1} dy={-10} />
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
              <PageHeading eyebrow="Explicar · repetición regular">Funciones periódicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una función es <strong>periódica</strong> cuando su gráfica se <strong>repite</strong> exactamente cada
                    cierto intervalo fijo.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      La longitud de un ciclo completo es el <strong>periodo (T)</strong>. En esta noria cada vuelta dura{" "}
                      <strong>T = 4 min</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Igual ocurre con el cometa Halley (<strong>T = 76 años</strong>: pasó en 1986 y volverá en{" "}
                      <strong>2062</strong>).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Altura periódica de una cabina de noria" xMin={0} xMax={12} yMin={0} yMax={10} xLabel="min" yLabel="m">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={NORIA_SRC}
                          x={plot.right - 34}
                          y={plot.top + 34}
                          w={48}
                          h={48}
                          fallback={<NoriaFallback x={plot.right - 34} y={plot.top + 34} />}
                        />
                        <Curve plot={plot} f={(x) => (x >= 0 && x <= 4 ? noriaWave(x) : NaN)} color={C.curve} width={3.4} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= 4 && x <= 12 ? noriaWave(x) : NaN)} color={C.point} width={2.8} />
                            <line x1={plot.x(4)} y1={plot.top} x2={plot.x(4)} y2={plot.bottom} stroke={C.tangent} strokeDasharray="5 4" />
                            <line x1={plot.x(8)} y1={plot.top} x2={plot.x(8)} y2={plot.bottom} stroke={C.tangent} strokeDasharray="5 4" />
                            <Tag plot={plot} x={2} y={9} text="1.er periodo (T = 4)" color={C.curve} side={1} dy={-8} />
                          </>
                        )}
                        {beat >= 2 && (
                          <Tag plot={plot} x={6} y={9} text="Se repite cada 4 min" color={C.point} side={1} dy={-8} />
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
          const baseX = ((state.inspectX % 4) + 4) % 4;
          const yVal = Math.round(ecgPeriodic(state.inspectX));
          return (
            <>
              <PageHeading eyebrow="Explorar · restar periodos">Predecir usando el periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si conoces un periodo completo (aquí de <strong>0 a 4</strong>, luego <strong>T = 4</strong>), conoces
                    toda la función:
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Basta restar múltiplos del periodo hasta volver al primer ciclo: por ejemplo,{" "}
                      <strong>f(9) = f(9 − 2 · 4) = f(1) = 6</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Arrastra el punto: <strong>f({es(state.inspectX)}) = f({es(baseX)}) = {es(yVal)}</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Predicción en una onda periódica de periodo 4" xMin={0} xMax={12} yMin={0} yMax={8}>
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Sketch
                            src={ONDA_SRC}
                            x={plot.right - 34}
                            y={plot.top + 26}
                            w={52}
                            h={32}
                            fallback={<OndaFallback x={plot.right - 34} y={plot.top + 26} />}
                          />
                          <Curve plot={plot} f={(x) => (x >= 0 && x <= 4 ? ecgPeriodic(x) : NaN)} color={C.curve} width={3.2} />
                          <Curve plot={plot} f={(x) => (x >= 4 && x <= 12 ? ecgPeriodic(x) : NaN)} color={C.muted} width={2.4} dashed />
                          <circle cx={plot.x(baseX)} cy={plot.y(yVal)} r={5} fill={C.curve} />
                          <line
                            x1={plot.x(baseX)}
                            y1={plot.y(yVal)}
                            x2={plot.x(state.inspectX)}
                            y2={plot.y(yVal)}
                            stroke={C.tangent}
                            strokeDasharray="4 4"
                          />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={ecgPeriodic}
                          x={state.inspectX}
                          name={`(${es(state.inspectX)}, ${es(yVal)})`}
                          color={C.point}
                          side={state.inspectX > 9 ? -1 : 1}
                          min={0}
                          max={12}
                          step={1}
                          onMove={(x) => setState((s) => ({ ...s, inspectX: Math.round(x) }))}
                        />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const firstCycle: [number, number][] = [
          [0, 2],
          [1, 6],
          [2, 9],
          [3, 6],
          [4, 2],
        ];
        const secondHandles: { x: number; y: number; key: "y5" | "y6" | "y7" | "y8"; label: string }[] = [
          { x: 5, y: state.y5, key: "y5", label: "Altura en t = 5 min" },
          { x: 6, y: state.y6, key: "y6", label: "Altura en t = 6 min" },
          { x: 7, y: state.y7, key: "y7", label: "Altura en t = 7 min" },
          { x: 8, y: state.y8, key: "y8", label: "Altura en t = 8 min" },
        ];
        const secondPts: [number, number][] = [
          [4, 2],
          [5, state.y5],
          [6, state.y6],
          [7, state.y7],
          [8, state.y8],
        ];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Segunda vuelta de la noria</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La gráfica azul muestra la primera vuelta completa de la noria (periodo <strong>T = 4 min</strong>).
                </p>
                <Note tone="blue">
                  Arrastra los cuatro puntos entre <strong>t = 5</strong> y <strong>t = 8 min</strong> para dibujar el
                  segundo periodo completo respetando la repetición.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: completa el segundo periodo de la noria" xMin={0} xMax={9} yMin={Y_MIN} yMax={Y_MAX} xLabel="min" yLabel="m">
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Sketch
                          src={NORIA_SRC}
                          x={plot.right - 34}
                          y={plot.top + 32}
                          w={46}
                          h={46}
                          fallback={<NoriaFallback x={plot.right - 34} y={plot.top + 32} />}
                        />
                        <line x1={plot.x(4)} y1={plot.top} x2={plot.x(4)} y2={plot.bottom} stroke={C.muted} strokeDasharray="5 4" />
                        <polyline
                          points={firstCycle.map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ")}
                          fill="none"
                          stroke={C.curve}
                          strokeWidth={3}
                        />
                        {firstCycle.map(([x, y]) => (
                          <circle key={x} cx={plot.x(x)} cy={plot.y(y)} r={4.5} fill={C.curve} />
                        ))}
                        <polyline
                          points={secondPts.map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ")}
                          fill="none"
                          stroke={solved ? C.tangent : C.point}
                          strokeWidth={3}
                        />
                        {secondHandles.map((h) => (
                          <g key={h.key}>
                            <line x1={plot.x(h.x)} y1={plot.top} x2={plot.x(h.x)} y2={plot.bottom} stroke="#5856d61f" />
                            <Tag
                              plot={plot}
                              x={h.x}
                              y={h.y}
                              text={es(h.y)}
                              color={solved ? C.tangent : C.point}
                              side={h.x === 8 ? -1 : 1}
                            />
                          </g>
                        ))}
                      </g>
                      {secondHandles.map((h) => (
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
                              [h.key]: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
