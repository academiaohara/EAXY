"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const CALCULADORA_SRC = "/lesson/notebook/ecuaciones-3eso/calculadora.png";

function CalculadoraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 22} width={32} height={44} rx={4} fill="#eef3fb" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x - 11} y={y - 17} width={22} height={11} rx={2} fill="#ffffff" stroke={C.curve} strokeWidth={1.3} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={x - 10 + c * 7.5}
            y={y - 2 + r * 7}
            width={5}
            height={4.5}
            rx={1}
            fill={r === 2 && c === 2 ? INK.amber : C.muted}
            fillOpacity={0.55}
          />
        )),
      )}
    </g>
  );
}

const fTarget = (x: number) => x * x - 5 * x + 6;

type State = { x1: number; x2: number; checked: boolean };
const INITIAL: State = { x1: 1, x2: 4.5, checked: false };

const clampHalf = (v: number) => Math.max(0, Math.min(6, Math.round(v * 2) / 2));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x1: clampHalf(num(s.x1, INITIAL.x1, 0, 6)),
    x2: clampHalf(num(s.x2, INITIAL.x2, 0, 6)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de soluciones:
 * x² − 5x + 6 = 0 tiene exactamente dos soluciones distintas: x = 2 y x = 3.
 */
export function checkEquationSolutions(x1: number, x2: number) {
  if (Math.abs(x1 - x2) < 1e-6) {
    return {
      ok: false,
      message: `Has colocado los dos marcadores en x = ${es(x1)}. Busca dos soluciones distintas de x² − 5x + 6 = 0.`,
    };
  }
  const y1 = fTarget(x1);
  if (Math.abs(y1) > 1e-6) {
    return {
      ok: false,
      message: `En A (x = ${es(x1)}), el primer miembro vale ${es(y1)} en lugar de 0. Mueve A hasta donde la parábola corta al eje X.`,
    };
  }
  const y2 = fTarget(x2);
  if (Math.abs(y2) > 1e-6) {
    return {
      ok: false,
      message: `En B (x = ${es(x2)}), el primer miembro vale ${es(y2)} en lugar de 0. Mueve B hasta el otro corte con el eje X.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: tanto x = 2 como x = 3 anulan x² − 5x + 6 = 0 (2² − 10 + 6 = 0 y 3² − 15 + 6 = 0).",
  };
}

export default function T25EcuacionesSoluciones() {
  const [state, setState] = useNotebookState("n3e-25", INITIAL, validate);
  const result = state.checked ? checkEquationSolutions(state.x1, state.x2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Identidad o ecuación",
      beats: 2,
      tutor: {
        say: ["Una identidad se cumple para cualquier valor de x; una ecuación solo para algunas soluciones concretas."],
        doubts: [
          {
            id: "diferencia",
            label: "¿Cómo distingo una identidad de una ecuación?",
            message: "Desarrolla y simplifica: 5(x + 4) = 5x + 20 se reduce a 0 = 0 (identidad); 5(x + 4) = x + 44 solo vale para x = 6.",
          },
        ],
      },
    },
    {
      title: "Solución de una ecuación",
      beats: 3,
      tutor: {
        say: ["Para comprobar si un número es solución, sustitúyelo en los dos miembros y mira si dan lo mismo."],
        doubts: [
          {
            id: "sustituir",
            label: "¿Cómo compruebo x = 2 en 2x² − 10 = 3x?",
            message: "Primer miembro: 2 · 2² − 10 = −2. Segundo miembro: 3 · 2 = 6. Como −2 ≠ 6, x = 2 no es solución.",
          },
        ],
      },
    },
    {
      title: "Resolver por tanteo",
      beats: 3,
      tutor: {
        say: ["Acota primero entre dos enteros consecutivos y luego afina con decimales."],
        doubts: [
          {
            id: "acotar",
            label: "¿Por qué 3 < x < 4 en x⁶ = 1 200?",
            message: "Porque 3⁶ = 729 es menor que 1 200 y 4⁶ = 4 096 ya se pasa.",
          },
        ],
      },
    },
    {
      title: "Reto: soluciones de x² − 5x + 6 = 0",
      done: solved,
      tutor: {
        say: ["Arrastra A y B sobre el eje X hasta los dos valores que hacen valer 0 a x² − 5x + 6."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba los enteros entre 1 y 4: la parábola corta al eje X en dos enteros consecutivos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-25"
      title="Ecuaciones y soluciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; dos tipos de igualdad">Identidad o ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una <strong>identidad</strong> es una igualdad algebraica cierta para <strong>cualquier</strong> valor de las letras.
                  </p>
                  <Formula tex="5(x + 4) = 5x + 20" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una <strong>ecuación</strong> solo se cumple para <strong>algunos</strong> valores de la incógnita. Cada lado del igual es un <strong>miembro</strong> y sus sumandos son <strong>términos</strong>.
                    </p>
                    <Formula tex="5(x + 4) = x + 44 \;\Rightarrow\; x = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Identidad frente a ecuación probando valores de x">
                    {[1, 2, 4, 6].map((v, i) => (
                      <text key={`h-${v}`} x={184 + i * 74} y={50} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.muted}>
                        x = {v}
                      </text>
                    ))}

                    <text x={24} y={108} fontSize={14} fontWeight={600} fill={C.tangent}>
                      5(x + 4) = 5x + 20
                    </text>
                    {[1, 2, 4, 6].map((v, i) => {
                      const cx = 184 + i * 74;
                      return (
                        <g key={`id-${v}`}>
                          <circle cx={cx} cy={102} r={22} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                          <text x={cx} y={99} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                            {5 * (v + 4)} = {5 * v + 20}
                          </text>
                          <text x={cx} y={114} textAnchor="middle" fontSize={11} fill={C.tangent}>
                            cierto
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <text x={24} y={208} fontSize={14} fontWeight={600} fill={C.curve}>
                          5(x + 4) = x + 44
                        </text>
                        {[1, 2, 4, 6].map((v, i) => {
                          const cx = 184 + i * 74;
                          const lhs = 5 * (v + 4);
                          const rhs = v + 44;
                          const ok = lhs === rhs;
                          const col = ok ? C.tangent : INK.red;
                          return (
                            <g key={`ec-${v}`}>
                              <circle cx={cx} cy={202} r={22} fill={`${col}1c`} stroke={col} strokeWidth={2} />
                              <text x={cx} y={199} textAnchor="middle" fontSize={12} fontWeight={600} fill={col}>
                                {lhs} {ok ? "=" : "≠"} {rhs}
                              </text>
                              <text x={cx} y={214} textAnchor="middle" fontSize={11} fill={col}>
                                {ok ? "solución" : "no"}
                              </text>
                            </g>
                          );
                        })}
                        <text x={240} y={276} textAnchor="middle" fontSize={14} fill={C.curve}>
                          La identidad se cumple siempre; la ecuación solo con x = 6
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; sustituir en los dos miembros">Solución de una ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>solución</strong> es el valor de la incógnita que iguala ambos miembros. <strong>Resolver</strong> es hallar todas las soluciones o saber que no hay ninguna.
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Note tone="red">¿Es x = 2 solución de 2x² − 10 = 3x? 2 · 2² − 10 = −2, pero 3 · 2 = 6 (−2 ≠ 6: no es solución).</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En cambio, prueba x = 2 en x² − 5x + 6 = 0:</p>
                    <Formula tex="2^2 - 5 \cdot 2 + 6 = 4 - 10 + 6 = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">x = 2 sí es solución (y x = 3 también: 3² − 5 · 3 + 6 = 0).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comprobación sustituyendo valores en los dos miembros">
                    <rect x={36} y={42} width={180} height={82} rx={8} fill="#fff5f5" stroke={INK.red} strokeWidth={1.7} />
                    <text x={126} y={66} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1.º miembro (x = 2)
                    </text>
                    <text x={126} y={96} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK.red}>
                      {hsub("2 · 2² − 10 = −2")}
                    </text>

                    <text x={240} y={90} textAnchor="middle" fontSize={24} fontWeight={700} fill={INK.red}>
                      ≠
                    </text>

                    <rect x={264} y={42} width={180} height={82} rx={8} fill="#fff5f5" stroke={INK.red} strokeWidth={1.7} />
                    <text x={354} y={66} textAnchor="middle" fontSize={13} fill={C.muted}>
                      2.º miembro (x = 2)
                    </text>
                    <text x={354} y={96} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK.red}>
                      3 · 2 = 6
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={176} width={180} height={82} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={126} y={200} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {hsub("x² − 5x + 6 en x = 2")}
                        </text>
                        <text x={126} y={230} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          4 − 10 + 6 = 0
                        </text>

                        <text x={240} y={224} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.tangent}>
                          =
                        </text>

                        <rect x={264} y={176} width={180} height={82} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={354} y={200} textAnchor="middle" fontSize={13} fill={C.muted}>
                          2.º miembro
                        </text>
                        <text x={354} y={230} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          0
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={294} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                        Una ecuación de 2.º grado puede tener más de una solución
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; acotar y afinar">Resolver por tanteo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cualquier camino válido lleva a la solución, también <strong>probar valores</strong>. Resolvamos <strong>x⁶ = 1 200</strong>:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3^6 = 729 < 1\,200 < 4\,096 = 4^6 \;\Rightarrow\; 3 < x < 4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3{,}2^6 \approx 1\,073{,}7 < 1\,200 < 1\,291{,}5 \approx 3{,}3^6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x \approx 3{,}26" />
                    <Note tone="blue">Con la calculadora se puede afinar décima a décima o centésima a centésima.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tanteo de x⁶ = 1200 entre 3 y 4 y entre 3,2 y 3,3">
                    <Sketch src={CALCULADORA_SRC} x={426} y={58} w={44} h={56} fallback={<CalculadoraFallback x={426} y={58} />} />

                    <text x={44} y={56} fontSize={14} fill={C.curve}>
                      Paso 1: entre 3 y 4
                    </text>
                    <line x1={68} y1={92} x2={368} y2={92} stroke={C.ink} strokeWidth={2} />
                    <circle cx={100} cy={92} r={5} fill={C.curve} />
                    <text x={100} y={76} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("3⁶ = 729")}
                    </text>
                    <circle cx={340} cy={92} r={5} fill={C.curve} />
                    <text x={340} y={76} textAnchor="middle" fontSize={13} fill={C.curve}>
                      {hsub("4⁶ = 4 096")}
                    </text>
                    <rect x={148} y={84} width={48} height={16} rx={4} fill={`${C.point}33`} stroke={C.point} strokeWidth={1.6} />

                    {beat >= 1 && (
                      <g>
                        <line x1={148} y1={100} x2={76} y2={168} stroke={C.point} strokeDasharray="4 3" />
                        <line x1={196} y1={100} x2={404} y2={168} stroke={C.point} strokeDasharray="4 3" />
                        <text x={44} y={156} fontSize={14} fill={C.point}>
                          Paso 2: entre 3,2 y 3,3
                        </text>
                        <line x1={76} y1={192} x2={404} y2={192} stroke={C.ink} strokeWidth={2} />
                        <circle cx={116} cy={192} r={5} fill={C.point} />
                        <text x={116} y={176} textAnchor="middle" fontSize={13} fill={C.point}>
                          {hsub("3,2⁶ ≈ 1 073,7")}
                        </text>
                        <circle cx={364} cy={192} r={5} fill={C.point} />
                        <text x={364} y={176} textAnchor="middle" fontSize={13} fill={C.point}>
                          {hsub("3,3⁶ ≈ 1 291,5")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={260} cy={192} r={6.5} fill={C.tangent} />
                        <text x={260} y={232} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("x ≈ 3,26 → 3,26⁶ ≈ 1 200")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const y1 = fTarget(state.x1);
        const y2 = fTarget(state.x2);
        const col1 = solved ? C.tangent : C.point;
        const col2 = solved ? C.tangent : C.secant;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Soluciones de x² − 5x + 6 = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Una solución anula el primer miembro. Arrastra los puntos <strong>A</strong> y <strong>B</strong> sobre el eje <strong>X</strong> hasta las <strong>dos soluciones distintas</strong> de la ecuación.
                </p>
                <Formula tex="x^2 - 5x + 6 = 0" />
                <Note tone="blue">
                  A en x = {es(state.x1)} → valor {es(y1)} · B en x = {es(state.x2)} → valor {es(y2)}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: situar las dos soluciones de x² − 5x + 6 = 0"
                  xMin={0}
                  xMax={6}
                  yMin={-2}
                  yMax={7}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={fTarget} color={C.curve} />
                        <line
                          x1={plot.x(state.x1)}
                          y1={plot.y(0)}
                          x2={plot.x(state.x1)}
                          y2={plot.y(y1)}
                          stroke={col1}
                          strokeWidth={2}
                          strokeDasharray="4 3"
                        />
                        <circle cx={plot.x(state.x1)} cy={plot.y(y1)} r={4.5} fill={col1} />
                        <line
                          x1={plot.x(state.x2)}
                          y1={plot.y(0)}
                          x2={plot.x(state.x2)}
                          y2={plot.y(y2)}
                          stroke={col2}
                          strokeWidth={2}
                          strokeDasharray="4 3"
                        />
                        <circle cx={plot.x(state.x2)} cy={plot.y(y2)} r={4.5} fill={col2} />
                        <text x={plot.x(state.x1)} y={plot.y(0) + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={col1}>
                          A ({es(state.x1)})
                        </text>
                        <text x={plot.x(state.x2)} y={plot.y(0) + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={col2}>
                          B ({es(state.x2)})
                        </text>
                      </g>
                      <DraggablePoint
                        x={plot.x(state.x1)}
                        y={plot.y(0)}
                        label="Solución A"
                        color={col1}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            x1: clampHalf(plot.unx(mx)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.x2)}
                        y={plot.y(0)}
                        label="Solución B"
                        color={col2}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            x2: clampHalf(plot.unx(mx)),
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
