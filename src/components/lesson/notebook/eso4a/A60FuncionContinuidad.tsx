"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const BARRERA_SRC = "/lesson/notebook/funciones-1-4esoa/barrera-parking.png";

function BarreraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 16} y={y - 4} width={10} height={20} rx={2} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 10} y1={y} x2={x + 22} y2={y - 12} stroke={INK.red} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={x - 2} y1={y - 3} x2={x + 4} y2={y - 5} stroke="#ffffff" strokeWidth={2.5} />
      <line x1={x + 10} y1={y - 7.5} x2={x + 16} y2={y - 10} stroke="#ffffff" strokeWidth={2.5} />
    </g>
  );
}

const model2Fn = (t: number) => (t >= 0 && t <= 4 ? 2 * t : NaN);
const model3Fn = (t: number) => (t > 0 && t <= 4 ? 2 + 1.6 * t : NaN);

const Y_MIN = 0;
const Y_MAX = 6;

export type ContinuidadState = {
  tPark: number;
  dot2: number;
  h2: number;
  y5: number;
  checked: boolean;
};

export const INITIAL_CONTINUIDAD_4ESO: ContinuidadState = {
  tPark: 1.25,
  dot2: 5,
  h2: 1,
  y5: 3,
  checked: false,
};

const validate = (raw: unknown): ContinuidadState => {
  const s = (raw ?? {}) as Partial<ContinuidadState>;
  return {
    tPark: Math.round(num(s.tPark, INITIAL_CONTINUIDAD_4ESO.tPark, 0.25, 4) * 4) / 4,
    dot2: Math.round(num(s.dot2, INITIAL_CONTINUIDAD_4ESO.dot2, Y_MIN, Y_MAX)),
    h2: Math.round(num(s.h2, INITIAL_CONTINUIDAD_4ESO.h2, Y_MIN, Y_MAX)),
    y5: Math.round(num(s.y5, INITIAL_CONTINUIDAD_4ESO.y5, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de continuidad y discontinuidades:
 * 1) dot2 = 3 cierra el hueco en (2, 3) del primer tramo;
 * 2) h2 = 3 une el tramo central en x = 2 para hacerla continua allí;
 * 3) y5 = 5 crea un salto ascendente de 2 unidades en x = 5.
 */
export function checkContinuidad4Eso(dot2: number, h2: number, y5: number) {
  if (dot2 !== 3) {
    return {
      ok: false,
      message: `En x = 2 el punto está en altura ${es(dot2)} y deja un hueco en (2, 3). Llévalo a (2, 3) para cerrar el hueco.`,
    };
  }
  if (h2 !== 3) {
    return {
      ok: false,
      message: `El tramo central está en altura ${es(h2)} y provoca un salto en x = 2. Súbelo hasta altura 3 para hacer la función continua en x = 2.`,
    };
  }
  if (y5 !== 5) {
    return {
      ok: false,
      message: `En x = 5 el tercer tramo empieza en altura ${es(y5)}. Para provocar un salto ascendente de 2 unidades desde altura 3, sitúalo en 5.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: has cerrado el hueco en (2, 3), hecho continua la gráfica en x = 2 y creado un salto de 2 unidades en x = 5.",
  };
}

export default function A60FuncionContinuidad() {
  const [state, setState] = useNotebookState("n4a-60", INITIAL_CONTINUIDAD_4ESO, validate);
  const result = state.checked
    ? checkContinuidad4Eso(state.dot2, state.h2, state.y5)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Continua: sin saltos ni huecos",
      beats: 3,
      tutor: {
        say: ["Una función es continua si puedes dibujar su gráfica sin levantar el lápiz del papel."],
        doubts: [
          {
            id: "variacion",
            label: "¿Qué significa que pequeñas variaciones de x dan pequeñas variaciones de y?",
            message: "Que si cambias muy poco x alrededor de un punto, el valor de y no pega saltos ni desaparece.",
          },
        ],
      },
    },
    {
      title: "¿Continua o discontinua en la vida real?",
      beats: 3,
      tutor: {
        say: ["Pregúntate si la magnitud dependiente puede pasar de un valor a otro sin recorrer los intermedios."],
        doubts: [
          {
            id: "alumnos",
            label: "¿Por qué el número de alumnos por año es discontinuo?",
            message: "Porque la variable independiente (el año) toma solo valores sueltos y la dependiente da valores aislados.",
          },
        ],
      },
    },
    {
      title: "Tres tarifas de aparcamiento",
      beats: 3,
      tutor: {
        say: ["Compara las tres tarifas: por horas empezadas (saltos en cada hora), exacta (continua) y entrada + exacta (continua para t > 0)."],
        doubts: [
          {
            id: "modelo3",
            label: "¿Cuánto cuesta aparcar 4 h 6 min en el modelo 3?",
            message: "4 h 6 min = 4,1 h, así que cuesta 2 + 1,6 · 4,1 = 8,56 €.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: huecos y saltos",
      done: solved,
      tutor: {
        say: ["Cierra el hueco en (2, 3), une el tramo central en x = 2 y sube el inicio en x = 5 para generar un salto de 2 unidades."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Coloca el punto de x = 2 en altura 3, el tramo central en altura 3 y el punto de x = 5 en altura 5.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-60"
      title="Continuidad y discontinuidades"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_CONTINUIDAD_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · idea intuitiva y causas">Continua: sin saltos ni huecos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una función es <strong>continua</strong> si se traza <strong>sin levantar el lápiz</strong>: una pequeña variación de x produce una pequeña variación de y.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>Discontinuidad de salto o hueco:</strong> la gráfica pega un brinco o le falta un punto (<strong>○</strong>).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      <strong>Puntos aislados:</strong> cuando solo tiene sentido en valores sueltos (por ejemplo, enteros), no se unen los puntos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Función continua frente a salto, hueco y puntos aislados" xMin={0} xMax={9} yMin={0} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x >= 0 && x <= 2.5 ? 1 + x : NaN)} color={C.tangent} />
                        <Tag plot={plot} x={1.2} y={2.2} text="continua" color={C.tangent} side={-1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Curve plot={plot} f={(x) => (x > 2.5 && x < 5.5 ? 2 : NaN)} color={INK.red} />
                            <circle cx={plot.x(2.5)} cy={plot.y(3.5)} r={4.8} fill={C.tangent} />
                            <circle cx={plot.x(2.5)} cy={plot.y(2)} r={4.8} fill="#ffffff" stroke={INK.red} strokeWidth={2.2} />
                            <Tag plot={plot} x={2.5} y={2} text="salto" color={INK.red} side={1} dy={16} />
                            <Curve plot={plot} f={(x) => (x > 5.5 && x <= 7 ? 2 + (x - 5.5) : NaN)} color={C.curve} />
                            <circle cx={plot.x(5.5)} cy={plot.y(2)} r={4.8} fill="#ffffff" stroke={C.curve} strokeWidth={2.2} />
                            <circle cx={plot.x(5.5)} cy={plot.y(4.5)} r={4.8} fill={C.point} />
                            <Tag plot={plot} x={5.5} y={4.5} text="hueco" color={C.point} side={-1} dy={-10} />
                          </>
                        )}
                        {beat >= 2 &&
                          [7.5, 8, 8.5].map((px, i) => (
                            <circle key={px} cx={plot.x(px)} cy={plot.y(3 + i)} r={4.5} fill={C.secant} />
                          ))}
                        {beat >= 2 && <Tag plot={plot} x={8} y={5} text="aislados" color={C.secant} side={-1} dy={-10} />}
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
              <PageHeading eyebrow="Comparar · fenómenos cotidianos">¿Continua o discontinua en la vida real?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Son <strong>continuas</strong> la temperatura de una habitación, la altura de una pelota que cae o la longitud de una barra al calentarla.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Son <strong style={{ color: INK.red }}>discontinuas</strong> el precio de un envío por tramos de peso, un aparcamiento por horas empezadas o el número de alumnos en cada año.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Criterio práctico: si pasa de un valor a otro sin recorrer los intermedios, hay discontinuidad.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre gráficas continuas y discontinuas">
                    <g pointerEvents="none">
                      <rect x={22} y={28} width={206} height={240} rx={10} fill="#ffffff" stroke={C.tangent} strokeWidth={1.6} />
                      <line x1={42} y1={212} x2={212} y2={212} stroke="#cbd5e1" strokeWidth={1.3} />
                      <line x1={42} y1={56} x2={42} y2={224} stroke="#cbd5e1" strokeWidth={1.3} />
                      <path d="M46,184 Q120,76 204,132" fill="none" stroke={C.tangent} strokeWidth={2.8} />
                      <text x={125} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                        Temperatura · Pelota · Barra
                      </text>
                      <text x={125} y={248} textAnchor="middle" fontSize={13} fill={C.tangent}>
                        Continua (trazo único)
                      </text>

                      {beat >= 1 && (
                        <>
                          <rect x={252} y={28} width={206} height={240} rx={10} fill="#ffffff" stroke={INK.red} strokeWidth={1.6} />
                          <line x1={272} y1={212} x2={442} y2={212} stroke="#cbd5e1" strokeWidth={1.3} />
                          <line x1={272} y1={56} x2={272} y2={224} stroke="#cbd5e1" strokeWidth={1.3} />
                          <line x1={276} y1={182} x2={330} y2={182} stroke={INK.red} strokeWidth={2.8} />
                          <line x1={330} y1={142} x2={384} y2={142} stroke={INK.red} strokeWidth={2.8} />
                          <line x1={384} y1={102} x2={436} y2={102} stroke={INK.red} strokeWidth={2.8} />
                          <circle cx={330} cy={182} r={4} fill={INK.red} />
                          <circle cx={330} cy={142} r={4} fill="#ffffff" stroke={INK.red} strokeWidth={2} />
                          <circle cx={384} cy={142} r={4} fill={INK.red} />
                          <circle cx={384} cy={102} r={4} fill="#ffffff" stroke={INK.red} strokeWidth={2} />
                          <text x={355} y={50} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red}>
                            Envíos · Parking · Alumnos
                          </text>
                          <text x={355} y={248} textAnchor="middle" fontSize={13} fill={INK.red}>
                            Discontinua (saltos o puntos)
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const p1 = 2 * Math.ceil(state.tPark);
          const p2 = 2 * state.tPark;
          const p3 = 2 + 1.6 * state.tPark;
          const steps = [
            { x0: 0, x1: 1, y: 2 },
            { x0: 1, x1: 2, y: 4 },
            { x0: 2, x1: 3, y: 6 },
            { x0: 3, x1: 4, y: 8 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explorar · comparar modelos">Tres tarifas de aparcamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Compara tres modelos: <strong>1</strong> por horas empezadas (<span style={{ color: INK.red }}>discontinuo</span>),{" "}
                    <strong>2</strong> exacta 2t y <strong>3</strong> entrada 2 € + 1,6t (continua para t &gt; 0).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      Por <strong>5 minutos</strong> el usuario prefiere el modelo 2 (≈ 0,17 € frente a 2 €). En 4 h 6 min (4,1 h), el modelo 3 cuesta <strong>8,56 €</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      En <strong>t = {es(state.tPark, 2)} h</strong>: Mod. 1 = <strong>{es(p1)} €</strong> · Mod. 2 ={" "}
                      <strong>{es(p2, 2)} €</strong> · Mod. 3 = <strong>{es(p3, 2)} €</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Comparación de tres tarifas de aparcamiento" xMin={0} xMax={4.5} yMin={0} yMax={9.5} xLabel="t (h)" yLabel="€">
                    {(plot) => (
                      <>
                        <g pointerEvents="none">
                          <Sketch
                            src={BARRERA_SRC}
                            x={plot.left + 44}
                            y={plot.top + 32}
                            w={46}
                            h={38}
                            fallback={<BarreraFallback x={plot.left + 44} y={plot.top + 32} />}
                          />
                          {steps.map((st) => (
                            <g key={st.x0}>
                              <line x1={plot.x(st.x0)} y1={plot.y(st.y)} x2={plot.x(st.x1)} y2={plot.y(st.y)} stroke={INK.red} strokeWidth={2.6} />
                              <circle cx={plot.x(st.x0)} cy={plot.y(st.y)} r={4} fill="#ffffff" stroke={INK.red} strokeWidth={1.8} />
                              <circle cx={plot.x(st.x1)} cy={plot.y(st.y)} r={4} fill={INK.red} />
                            </g>
                          ))}
                          <Curve plot={plot} f={model2Fn} color={C.tangent} />
                          {beat >= 1 && (
                            <>
                              <Curve plot={plot} f={model3Fn} color={C.curve} />
                              <circle cx={plot.x(0)} cy={plot.y(2)} r={4.5} fill="#ffffff" stroke={C.curve} strokeWidth={2} />
                            </>
                          )}
                          <line x1={plot.x(state.tPark)} y1={plot.y(0)} x2={plot.x(state.tPark)} y2={plot.y(p1)} stroke={C.point} strokeDasharray="4 4" />
                        </g>
                        <PointOnCurve
                          plot={plot}
                          f={model2Fn}
                          x={state.tPark}
                          name={`t = ${es(state.tPark, 2)} h`}
                          color={C.point}
                          side={state.tPark > 3 ? -1 : 1}
                          min={0.25}
                          max={4}
                          step={0.25}
                          onMove={(x) => setState((s) => ({ ...s, tPark: Math.round(x * 4) / 4 }))}
                        />
                      </>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        const holeFixed = state.dot2 === 3;
        const jump2Fixed = state.h2 === 3;
        const jump5Ok = state.y5 - state.h2 === 2 && state.h2 === 3;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Repara el hueco y diseña un salto</PageHeading>
            <div className="nb-columns">
              <div>
                <p>Manipula los tres elementos en la gráfica para cumplir:</p>
                <Note tone="blue">
                  1. En <strong>x = 2</strong>: cierra el <strong>hueco</strong> en (2, 3).
                  <br />
                  2. En el tramo central: ajústalo para que sea <strong>continua</strong> en x = 2.
                  <br />
                  3. En <strong>x = 5</strong>: provoca un <strong>salto ascendente de 2 unidades</strong> en el tercer tramo.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: cierra el hueco en x = 2, une el tramo y crea un salto de 2 unidades en x = 5" xMin={0} xMax={8} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(0)} y1={plot.y(1)} x2={plot.x(2)} y2={plot.y(3)} stroke={C.curve} strokeWidth={3} />
                        {!holeFixed && (
                          <circle cx={plot.x(2)} cy={plot.y(3)} r={5.5} fill="#ffffff" stroke={C.curve} strokeWidth={2.2} />
                        )}
                        <Tag plot={plot} x={2} y={state.dot2} text={`(2, ${es(state.dot2)})`} color={holeFixed ? C.tangent : C.point} side={-1} />

                        <line x1={plot.x(2)} y1={plot.y(state.h2)} x2={plot.x(5)} y2={plot.y(state.h2)} stroke={jump2Fixed ? C.tangent : C.point} strokeWidth={3} />
                        {!jump2Fixed && (
                          <circle cx={plot.x(2)} cy={plot.y(state.h2)} r={5} fill="#ffffff" stroke={C.point} strokeWidth={2.2} />
                        )}
                        <Tag plot={plot} x={3.5} y={state.h2} text={`y = ${es(state.h2)}`} color={jump2Fixed ? C.tangent : C.point} side={1} dy={-12} />

                        <line x1={plot.x(5)} y1={plot.y(state.y5)} x2={plot.x(8)} y2={plot.y(4)} stroke={jump5Ok ? C.tangent : C.secant} strokeWidth={3} />
                        <circle cx={plot.x(5)} cy={plot.y(state.h2)} r={5} fill={jump2Fixed ? C.tangent : C.point} />
                        {state.y5 !== state.h2 && (
                          <circle cx={plot.x(5)} cy={plot.y(state.y5)} r={5} fill="#ffffff" stroke={jump5Ok ? C.tangent : C.secant} strokeWidth={2.2} />
                        )}
                        <Tag plot={plot} x={5} y={state.y5} text={`y = ${es(state.y5)}`} color={jump5Ok ? C.tangent : C.secant} side={1} dy={-10} />
                      </g>

                      <DraggablePoint
                        x={plot.x(2)}
                        y={plot.y(state.dot2)}
                        label="Valor en x = 2"
                        color={holeFixed ? C.tangent : C.point}
                        step={Math.abs(plot.y(0) - plot.y(1))}
                        onMove={(_, py) =>
                          setState((s) => ({
                            ...s,
                            dot2: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(3.5)}
                        y={plot.y(state.h2)}
                        label="Altura del tramo central"
                        color={jump2Fixed ? C.tangent : C.point}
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
