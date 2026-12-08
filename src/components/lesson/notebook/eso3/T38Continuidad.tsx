"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const DEPOSITO_SRC = "/lesson/notebook/funciones-3eso/deposito.png";

function DepositoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 16} width={32} height={32} rx={3} fill="#ffffff" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 15} y={y} width={30} height={15} rx={2} fill="#bfdbfe" fillOpacity={0.75} />
      <line x1={x - 15} y1={y} x2={x + 15} y2={y} stroke={C.curve} strokeWidth={1.5} />
      <path d={`M${x + 16},${y + 8} H${x + 23} V${y + 13}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
    </g>
  );
}

const Y_MIN = 0;
const Y_MAX = 6;

type State = {
  dot1: number;
  h2: number;
  y5: number;
  checked: boolean;
};

const INITIAL: State = {
  dot1: 5,
  h2: 2,
  y5: 4,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    dot1: Math.round(num(s.dot1, INITIAL.dot1, Y_MIN, Y_MAX)),
    h2: Math.round(num(s.h2, INITIAL.h2, Y_MIN, Y_MAX)),
    y5: Math.round(num(s.y5, INITIAL.y5, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de continuidad, saltos y huecos:
 * 1) dot1 = 2 tapa el hueco en (1, 2) del primer tramo;
 * 2) h2 = 4 elimina el salto en x = 3 y hace continua la función allí;
 * 3) y5 = 2 crea una discontinuidad de salto de 2 unidades hacia abajo en x = 5.
 */
export function checkContinuidad(dot1: number, h2: number, y5: number) {
  if (dot1 !== 2) {
    return {
      ok: false,
      message: `En x = 1 el punto está en altura ${es(dot1)} y deja un hueco en (1, 2). Llévalo a (1, 2) para cerrar el hueco.`,
    };
  }
  if (h2 !== 4) {
    return {
      ok: false,
      message: `El tramo central está a altura ${es(h2)} y provoca un salto en x = 3. Súbelo hasta altura 4 para unirlo con (3, 4).`,
    };
  }
  if (y5 !== 2) {
    return {
      ok: false,
      message: `En x = 5 el tercer tramo empieza en altura ${es(y5)}. Para producir un salto descendente de 2 unidades desde altura 4, colócalo en 2.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: has cerrado el hueco en (1, 2), eliminado el salto en x = 3 y creado un salto de 2 unidades en x = 5.",
  };
}

export default function T38Continuidad() {
  const [state, setState] = useNotebookState("n3e-38", INITIAL, validate);
  const result = state.checked ? checkContinuidad(state.dot1, state.h2, state.y5) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Continua, salto y hueco",
      beats: 3,
      tutor: {
        say: ["Una función es continua si puedes trazar su gráfica sin levantar el lápiz del papel."],
        doubts: [
          {
            id: "hueco-salto",
            label: "¿Qué diferencia hay entre salto y hueco?",
            message: "En un hueco falta solo un punto aislado (o está desplazado) y la curva sigue igual a ambos lados; en un salto la gráfica cambia de altura bruscamente.",
          },
        ],
      },
    },
    {
      title: "Cuándo no se unen los puntos",
      beats: 3,
      tutor: {
        say: ["Si la variable independiente solo admite valores enteros, entre ellos no hay gráfica: son puntos aislados."],
        doubts: [
          {
            id: "fotocopias",
            label: "¿Por qué no es continua si los puntos están alineados?",
            message: "Porque no existen 2,5 fotocopias ni 1,3 entradas de cine: la línea continua inventaría valores imposibles.",
          },
        ],
      },
    },
    {
      title: "Funciones a saltos y tarifas",
      beats: 3,
      tutor: {
        say: ["Al llenarse un depósito por cargas o cobrar un aparcamiento por horas enteras, el valor cambia a escalones."],
        doubts: [
          {
            id: "circulos",
            label: "¿Qué indican el punto relleno y el punto hueco?",
            message: "El punto relleno (●) indica el valor que sí toma la función en ese borde; el hueco (○) indica el extremo que no pertenece al tramo.",
          },
        ],
      },
    },
    {
      title: "Reto: elimina un hueco y un salto",
      done: solved,
      tutor: {
        say: ["Tapa el hueco en x = 1, une los tramos en x = 3 y ajusta el salto de x = 5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Coloca el punto de x = 1 en altura 2, el tramo central en altura 4 y el inicio del tercer tramo en altura 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-38"
      title="Continuidad y discontinuidades"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · trazo y cortes">Continua, salto y hueco</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una función es <strong>continua</strong> si su gráfica se traza <strong>sin levantar el lápiz</strong>{" "}
                    del papel.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong>Discontinuidad de salto:</strong> al pasar por un valor de <strong>x</strong>, la gráfica
                      da un brinco vertical de altura.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      <strong>Discontinuidad de hueco:</strong> falta un punto en la curva (<strong>○</strong>) o está
                      desplazado a otra altura (<strong>●</strong>).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Función con salto en x = 3 y hueco en x = 6" xMin={0} xMax={8} yMin={0} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x >= 0 && x <= 3 ? 1 + x : NaN)} color={C.tangent} />
                        <Tag plot={plot} x={1.5} y={2.5} text="continua" color={C.tangent} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x > 3 && x < 6 ? 2 : NaN)} color={INK.red} />
                            <circle cx={plot.x(3)} cy={plot.y(4)} r={5} fill={C.tangent} />
                            <circle cx={plot.x(3)} cy={plot.y(2)} r={5} fill="#ffffff" stroke={INK.red} strokeWidth={2.2} />
                            <Tag plot={plot} x={3} y={2} text="salto" color={INK.red} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x > 6 && x <= 8 ? 2 + (x - 6) : NaN)} color={C.curve} />
                            <circle cx={plot.x(6)} cy={plot.y(2)} r={5} fill="#ffffff" stroke={C.curve} strokeWidth={2.2} />
                            <circle cx={plot.x(6)} cy={plot.y(4.5)} r={5} fill={C.point} />
                            <Tag plot={plot} x={6} y={4.5} text="hueco" color={C.point} side={-1} dy={-10} />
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
          const pts = [1, 2, 3, 4, 5, 6];
          return (
            <>
              <PageHeading eyebrow="Explicar · variable discreta">Cuándo no se unen los puntos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si cada fotocopia cuesta <strong>0,10 €</strong>, con 1 copia pagas 0,10 €, con 2 pagas 0,20 €, con 3
                    pagas 0,30 €…
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      No existen <strong>2,5 fotocopias</strong>: entre dos enteros no hay gráfica y{" "}
                      <strong>no se pueden unir los puntos</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Aunque los puntos estén alineados, la función está formada por <strong>puntos aislados</strong> y es{" "}
                      <strong>discontinua</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Precio de las fotocopias según el número de copias" xMin={0} xMax={7} yMin={0} yMax={0.7} xLabel="copias" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        {beat >= 1 && (
                          <line
                            x1={plot.x(1)}
                            y1={plot.y(0.1)}
                            x2={plot.x(6)}
                            y2={plot.y(0.6)}
                            stroke={INK.red}
                            strokeWidth={1.6}
                            strokeDasharray="4 5"
                            strokeOpacity={0.45}
                          />
                        )}
                        {pts.map((n) => (
                          <circle key={n} cx={plot.x(n)} cy={plot.y(n * 0.1)} r={5.5} fill={C.curve} />
                        ))}
                        <Tag plot={plot} x={3} y={0.3} text="(3, 0,30)" color={C.curve} side={-1} dy={-10} />
                        {beat >= 2 && (
                          <Tag plot={plot} x={4.5} y={0.2} text="No se unen los puntos" color={INK.red} side={1} dy={8} />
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
          const steps = [
            { x0: 0, x1: 1, y: 2 },
            { x0: 1, x1: 2, y: 4 },
            { x0: 2, x1: 3, y: 6 },
            { x0: 3, x1: 4, y: 8 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · función escalonada">Funciones a saltos y tarifas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Otras veces la variable independiente es continua (el tiempo), pero el resultado cambia de golpe al
                    superar un umbral.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Por ejemplo, un aparcamiento que cobra <strong>2 € por cada hora o fracción</strong> (o un depósito
                      que recibe cargas de 2 L cada minuto): durante cada tramo el valor es constante y luego salta.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El punto relleno <strong>●</strong> pertenece al escalón y el hueco <strong>○</strong> indica que ahí
                      empieza el siguiente.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Función escalonada: 2 € por hora o fracción" xMin={0} xMax={5} yMin={0} yMax={9} xLabel="h" yLabel="€">
                    {(plot) => (
                      <g pointerEvents="none">
                        <Sketch
                          src={DEPOSITO_SRC}
                          x={plot.left + 44}
                          y={plot.top + 38}
                          w={44}
                          h={44}
                          fallback={<DepositoFallback x={plot.left + 44} y={plot.top + 38} />}
                        />
                        {steps.slice(0, beat >= 1 ? 4 : 2).map((st) => (
                          <g key={st.x0}>
                            <line
                              x1={plot.x(st.x0)}
                              y1={plot.y(st.y)}
                              x2={plot.x(st.x1)}
                              y2={plot.y(st.y)}
                              stroke={C.curve}
                              strokeWidth={3.2}
                            />
                            {beat >= 2 && (
                              <>
                                <circle cx={plot.x(st.x0)} cy={plot.y(st.y)} r={4.8} fill="#ffffff" stroke={C.curve} strokeWidth={2} />
                                <circle cx={plot.x(st.x1)} cy={plot.y(st.y)} r={4.8} fill={C.curve} />
                              </>
                            )}
                          </g>
                        ))}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const holeFixed = state.dot1 === 2;
        const jump3Fixed = state.h2 === 4;
        const jump5Ok = state.h2 - state.y5 === 2 && state.h2 === 4;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elimina un hueco y un salto</PageHeading>
            <div className="nb-columns">
              <div>
                <p>Manipula los tres elementos de la gráfica para lograr:</p>
                <Note tone="blue">
                  1. En <strong>x = 1</strong>: cierra el <strong>hueco</strong> para que el primer tramo sea continuo.
                  <br />
                  2. En <strong>x = 3</strong>: sube el tramo central para eliminar el salto y hacer la función{" "}
                  <strong>continua</strong>.
                  <br />
                  3. En <strong>x = 5</strong>: crea un <strong>salto descendente de 2 unidades</strong> en el tercer
                  tramo.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: corrige el hueco y el salto y crea un salto de 2 unidades" xMin={0} xMax={8} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        {/* Tramo 1: de (0, 1) a (3, 4) con posible hueco en (1, 2) */}
                        <line x1={plot.x(0)} y1={plot.y(1)} x2={plot.x(3)} y2={plot.y(4)} stroke={C.curve} strokeWidth={3} />
                        {!holeFixed && (
                          <circle cx={plot.x(1)} cy={plot.y(2)} r={5.5} fill="#ffffff" stroke={C.curve} strokeWidth={2.2} />
                        )}
                        <Tag plot={plot} x={1} y={state.dot1} text={`(${es(1)}, ${es(state.dot1)})`} color={holeFixed ? C.tangent : C.point} side={1} />

                        {/* Tramo 2: horizontal de x = 3 a x = 5 a altura h2 */}
                        <line x1={plot.x(3)} y1={plot.y(state.h2)} x2={plot.x(5)} y2={plot.y(state.h2)} stroke={jump3Fixed ? C.tangent : C.point} strokeWidth={3} />
                        <circle cx={plot.x(3)} cy={plot.y(4)} r={5} fill={jump3Fixed ? C.tangent : C.curve} />
                        {!jump3Fixed && (
                          <circle cx={plot.x(3)} cy={plot.y(state.h2)} r={5} fill="#ffffff" stroke={C.point} strokeWidth={2.2} />
                        )}
                        <Tag plot={plot} x={4} y={state.h2} text={`y = ${es(state.h2)}`} color={jump3Fixed ? C.tangent : C.point} side={1} dy={-12} />

                        {/* Tramo 3: de (5, y5) a (8, 1) */}
                        <line x1={plot.x(5)} y1={plot.y(state.y5)} x2={plot.x(8)} y2={plot.y(1)} stroke={jump5Ok ? C.tangent : C.secant} strokeWidth={3} />
                        <circle cx={plot.x(5)} cy={plot.y(state.h2)} r={5} fill={jump3Fixed ? C.tangent : C.point} />
                        {state.y5 !== state.h2 && (
                          <circle cx={plot.x(5)} cy={plot.y(state.y5)} r={5} fill="#ffffff" stroke={jump5Ok ? C.tangent : C.secant} strokeWidth={2.2} />
                        )}
                        <Tag plot={plot} x={5} y={state.y5} text={`y = ${es(state.y5)}`} color={jump5Ok ? C.tangent : C.secant} side={1} dy={16} />
                      </g>

                      <DraggablePoint
                        x={plot.x(1)}
                        y={plot.y(state.dot1)}
                        label="Valor en x = 1"
                        color={holeFixed ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            dot1: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(4)}
                        y={plot.y(state.h2)}
                        label="Altura del tramo central"
                        color={jump3Fixed ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            h2: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(5)}
                        y={plot.y(state.y5)}
                        label="Altura inicial en x = 5"
                        color={jump5Ok ? C.tangent : C.secant}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            y5: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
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
