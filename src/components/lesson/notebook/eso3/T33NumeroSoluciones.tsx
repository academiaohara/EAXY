"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -1;
const X_MAX = 7;
const Y_MIN = -2;
const Y_MAX = 6;

type State = { px: number; py: number; qx: number; qy: number; checked: boolean };
const INITIAL: State = { px: 4, py: 4, qx: 1, qy: -1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    px: Math.round(num(s.px, INITIAL.px, X_MIN, X_MAX)),
    py: Math.round(num(s.py, INITIAL.py, Y_MIN, Y_MAX)),
    qx: Math.round(num(s.qx, INITIAL.qx, X_MIN, X_MAX)),
    qy: Math.round(num(s.qy, INITIAL.qy, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de T33:
 * Recta base r1: x + 2y = 4.
 * - P define con (0, 4) la recta naranja r2: debe ser paralela a r1 (x + 2y = 8, P ≠ (0, 4)).
 * - Q define con (2, 1) la recta morada r3: debe coincidir con r1 (x + 2y = 4, Q ≠ (2, 1)).
 */
export function checkLinePositions(px: number, py: number, qx: number, qy: number) {
  if (px === 0 && py === 4) {
    return {
      ok: false,
      message: "El punto P coincide con el anclaje (0, 4); muévelo a otro punto para trazar la recta naranja paralela.",
    };
  }
  const parVal = px + 2 * py;
  if (Math.abs(parVal - 8) > 1e-9) {
    return {
      ok: false,
      message: `Con P(${es(px)}, ${es(py)}), la recta naranja corta a la azul (es secante). Para ser paralela pasando por (0, 4), debe cumplir x + 2y = 8 (ahora da ${es(parVal)}).`,
    };
  }
  if (qx === 2 && qy === 1) {
    return {
      ok: false,
      message: "El punto Q coincide con el anclaje (2, 1); muévelo a otro punto distinto de la recta azul x + 2y = 4.",
    };
  }
  const coinVal = qx + 2 * qy;
  if (Math.abs(coinVal - 4) > 1e-9) {
    return {
      ok: false,
      message: `La recta naranja ya es paralela, pero Q(${es(qx)}, ${es(qy)}) da x + 2y = ${es(coinVal)} ≠ 4: la recta morada corta en (2, 1) en vez de coincidir con la azul.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: con P(${es(px)}, ${es(py)}) la recta naranja es paralela (0 soluciones) y con Q(${es(qx)}, ${es(qy)}) la morada es coincidente (infinitas soluciones).`,
  };
}

export default function T33NumeroSoluciones() {
  const [state, setState] = useNotebookState("n3e-33", INITIAL, validate);
  const result = state.checked ? checkLinePositions(state.px, state.py, state.qx, state.qy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Rectas secantes: solución única",
      beats: 3,
      tutor: {
        say: ["Si los coeficientes de x e y no son proporcionales, las rectas tienen distinta pendiente y se cortan."],
        doubts: [
          {
            id: "nombre",
            label: "¿Cómo se llama este sistema?",
            message: "Compatible determinado: tiene una única solución, el punto donde se cortan las dos rectas.",
          },
        ],
      },
    },
    {
      title: "Rectas paralelas: sistema incompatible",
      beats: 3,
      tutor: {
        say: ["Si los coeficientes de x e y son proporcionales pero los términos independientes no, surge una contradicción."],
        doubts: [
          {
            id: "ejemplo-inc",
            label: "¿Por qué 2x + 3y = 15 y 4x + 6y = 18 es imposible?",
            message: "Porque el doble de 2x + 3y = 15 tendría que valer 30, nunca 18. Las rectas son paralelas y no se cortan.",
          },
        ],
      },
    },
    {
      title: "Rectas coincidentes: infinitas soluciones",
      beats: 3,
      tutor: {
        say: ["Cuando una ecuación es múltiplo de la otra en todos sus términos, representan exactamente la misma recta."],
        doubts: [
          {
            id: "cocientes",
            label: "¿Cómo distinguir los tres casos con cocientes?",
            message: "Compara a/a′, b/b′ y c/c′: si a/a′ ≠ b/b′ son secantes; si a/a′ = b/b′ ≠ c/c′ son paralelas; si los tres coinciden son coincidentes.",
          },
        ],
      },
    },
    {
      title: "Reto: paralela y coincidente",
      done: solved,
      tutor: {
        say: ["Mueve P para hacer la recta naranja paralela a x + 2y = 4, y mueve Q para que la morada coincida con ella."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En x + 2y = 4, al avanzar 2 en x la recta baja 1 en y. Usa esa misma inclinación desde (0, 4) para P y quédate sobre la recta azul para Q.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-33"
      title="Número de soluciones de un sistema"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · sistema compatible determinado">Rectas secantes: solución única</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Considera dos ecuaciones con distinta inclinación:</p>
                  <Formula tex="\begin{cases} x + y = 4 \\ 2x - y = 2 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Los coeficientes de x e y no son proporcionales:</p>
                    <Formula tex="\dfrac{1}{2} \neq \dfrac{1}{-1}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Las rectas son <strong>secantes</strong>: el sistema es <strong>compatible determinado</strong> y tiene{" "}
                      <strong>una sola solución</strong>, (2, 2).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas secantes x + y = 4 y 2x - y = 2" xMin={-1} xMax={5} yMin={-1} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 4]} slope={-1} color={C.curve} />
                        <Tag plot={plot} x={0.4} y={3.6} text="x + y = 4" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[1, 0]} slope={2} color={C.secant} />
                            <Tag plot={plot} x={1} y={0} text="2x − y = 2" color={C.secant} side={1} dy={14} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(2)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={2} y={2} text="(2, 2) · 1 solución" color={C.tangent} side={1} />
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
              <PageHeading eyebrow="Explicar · sistema incompatible">Rectas paralelas: sistema incompatible</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Observa estas dos ecuaciones:</p>
                  <Formula tex="\begin{cases} 2x + 3y = 15 \\ 4x + 6y = 18 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>El primer miembro es el doble, pero el segundo debería ser 30, no 18:</p>
                    <Formula tex="\dfrac{2}{4} = \dfrac{3}{6} \neq \dfrac{15}{18}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Las rectas son <strong>paralelas</strong>: nunca se cortan. El sistema es{" "}
                      <strong>incompatible</strong> (<strong>0 soluciones</strong>).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas paralelas 2x + 3y = 15 y 4x + 6y = 18" xMin={-1} xMax={8} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={-2 / 3} color={C.curve} />
                        <Tag plot={plot} x={1.5} y={4} text="2x + 3y = 15" color={C.curve} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 3]} slope={-2 / 3} color={INK.red} />
                            <Tag plot={plot} x={0.6} y={2.6} text="4x + 6y = 18" color={INK.red} side={1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <text x={240} y={258} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                            Misma pendiente (−2/3), distinta altura → 0 cortes
                          </text>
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
              <PageHeading eyebrow="Explicar · sistema compatible indeterminado">Rectas coincidentes: infinitas soluciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Ahora multiplicamos toda la primera ecuación por 2:</p>
                  <Formula tex="\begin{cases} 2x + 3y = 15 \\ 4x + 6y = 30 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <p>Todos los coeficientes son proporcionales:</p>
                    <Formula tex="\dfrac{2}{4} = \dfrac{3}{6} = \dfrac{15}{30}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      Las dos rectas <strong>coinciden</strong>: cualquier punto de una pertenece a la otra. Hay{" "}
                      <strong>infinitas soluciones</strong> (compatible indeterminado).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas coincidentes 2x + 3y = 15 y 4x + 6y = 30" xMin={-1} xMax={8} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={-2 / 3} color={C.curve} width={5} />
                        <Tag plot={plot} x={1.5} y={4} text="2x + 3y = 15" color={C.curve} side={1} dy={-12} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 5]} slope={-2 / 3} color={C.point} dashed width={2.5} />
                            <Tag plot={plot} x={4.5} y={2} text="4x + 6y = 30" color={C.point} side={1} dy={14} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(0)} cy={plot.y(5)} r={5} fill={C.point} />
                            <circle cx={plot.x(3)} cy={plot.y(3)} r={5} fill={C.point} />
                            <circle cx={plot.x(6)} cy={plot.y(1)} r={5} fill={C.point} />
                            <text x={240} y={260} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                              Misma recta → infinitas soluciones
                            </text>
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

        const pSame = state.px === 0 && state.py === 4;
        const pSlope = state.px === 0 ? null : (state.py - 4) / state.px;
        const pOk = !pSame && state.px + 2 * state.py === 8;

        const qSame = state.qx === 2 && state.qy === 1;
        const qSlope = state.qx === 2 ? null : (state.qy - 1) / (state.qx - 2);
        const qOk = !qSame && state.qx + 2 * state.qy === 4;

        const parCol = pOk ? C.tangent : C.secant;
        const coinCol = qOk ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Paralela y coincidente</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Partimos de la recta azul <strong>x + 2y = 4</strong>:
                </p>
                <p>
                  1. Mueve <strong>P</strong> (anclada en (0, 4)) para que la recta naranja sea <strong>paralela</strong> (0 soluciones).
                </p>
                <p>
                  2. Mueve <strong>Q</strong> (anclada en (2, 1)) para que la recta morada sea <strong>coincidente</strong> (∞ soluciones).
                </p>
                <Note tone="blue">
                  P({es(state.px)}, {es(state.py)}) · Q({es(state.qx)}, {es(state.qy)})
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: construye una recta paralela con P y una coincidente con Q" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 2]} slope={-0.5} color={C.curve} width={3.2} />
                        <Tag plot={plot} x={0.2} y={1.9} text="x + 2y = 4" color={C.curve} side={1} dy={16} />

                        {/* Recta naranja por (0, 4) y P */}
                        {!pSame && pSlope !== null && (
                          <Line plot={plot} through={[0, 4]} slope={pSlope} color={parCol} dashed={!pOk} />
                        )}
                        {!pSame && pSlope === null && (
                          <line x1={plot.x(0)} y1={plot.top} x2={plot.x(0)} y2={plot.bottom} stroke={parCol} strokeWidth={2.5} strokeDasharray="8 5" />
                        )}
                        <circle cx={plot.x(0)} cy={plot.y(4)} r={5} fill={parCol} />
                        <Tag plot={plot} x={0} y={4} text="(0, 4)" color={parCol} side={1} dy={-10} />
                        <Tag
                          plot={plot}
                          x={state.px}
                          y={state.py}
                          text={`P(${es(state.px)}, ${es(state.py)})`}
                          color={parCol}
                          side={state.px >= 5 ? -1 : 1}
                          dy={-10}
                        />

                        {/* Recta morada por (2, 1) y Q */}
                        {!qSame && qSlope !== null && (
                          <Line plot={plot} through={[2, 1]} slope={qSlope} color={coinCol} dashed width={2.5} />
                        )}
                        {!qSame && qSlope === null && (
                          <line x1={plot.x(2)} y1={plot.top} x2={plot.x(2)} y2={plot.bottom} stroke={coinCol} strokeWidth={2.5} strokeDasharray="8 5" />
                        )}
                        <circle cx={plot.x(2)} cy={plot.y(1)} r={5} fill={coinCol} />
                        <Tag plot={plot} x={2} y={1} text="(2, 1)" color={coinCol} side={-1} dy={-10} />
                        <Tag
                          plot={plot}
                          x={state.qx}
                          y={state.qy}
                          text={`Q(${es(state.qx)}, ${es(state.qy)})`}
                          color={coinCol}
                          side={state.qx >= 5 ? -1 : 1}
                          dy={16}
                        />
                      </g>

                      <DraggablePoint
                        x={plot.x(state.px)}
                        y={plot.y(state.py)}
                        label="Punto P para la recta paralela"
                        color={parCol}
                        step={30}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
                            py: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(my)))),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.qx)}
                        y={plot.y(state.qy)}
                        label="Punto Q para la recta coincidente"
                        color={coinCol}
                        step={30}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            qx: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(mx)))),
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
