"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
const PELOTA_SRC = "/lesson/notebook/ecuaciones-3eso/pelota.png";

function PelotaFallback({ x, y, r = 13 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff7ed" stroke={C.ink} strokeWidth={1.7} />
      <path d={`M${x - r * 0.7},${y - r * 0.4} Q${x},${y + r * 0.2} ${x + r * 0.7},${y - r * 0.4}`} fill="none" stroke={C.secant} strokeWidth={1.4} />
      <path d={`M${x - r * 0.6},${y + r * 0.5} Q${x},${y - r * 0.1} ${x + r * 0.6},${y + r * 0.5}`} fill="none" stroke={C.secant} strokeWidth={1.4} />
    </g>
  );
}

const fQuad = (x: number) => x * x - 4 * x - 5;

type State = { r1: number; r2: number; checked: boolean };
const INITIAL: State = { r1: 0, r2: 3, checked: false };

const clampHalf = (v: number) => Math.max(-3, Math.min(7, Math.round(v * 2) / 2));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r1: clampHalf(num(s.r1, INITIAL.r1, -3, 7)),
    r2: clampHalf(num(s.r2, INITIAL.r2, -3, 7)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de ecuación de 2.º grado completa:
 *   x² − 4x − 5 = 0  (Δ = 36, raíces x = −1 y x = 5).
 */
export function checkQuadraticRoots(r1: number, r2: number) {
  if (Math.abs(r1 - r2) < 1e-6) {
    return {
      ok: false,
      message: `Has colocado ambos puntos en x = ${es(r1)}. Como Δ = (−4)² − 4 · 1 · (−5) = 36 > 0, hay dos cortes distintos.`,
    };
  }
  const y1 = fQuad(r1);
  if (Math.abs(y1) > 1e-6) {
    return {
      ok: false,
      message: `En R₁ (x = ${es(r1)}), x² − 4x − 5 vale ${es(y1)} en lugar de 0. Busca uno de los cortes con el eje X.`,
    };
  }
  const y2 = fQuad(r2);
  if (Math.abs(y2) > 1e-6) {
    return {
      ok: false,
      message: `En R₂ (x = ${es(r2)}), x² − 4x − 5 vale ${es(y2)} en lugar de 0. Sitúa R₂ en el otro corte con el eje X.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: Δ = 36 y x = (4 ± 6)/2 da las dos raíces reales x₁ = −1 y x₂ = 5.",
  };
}

export default function T28EcuacionesSegundoGrado() {
  const [state, setState] = useNotebookState("n3e-28", INITIAL, validate);
  const result = state.checked ? checkQuadraticRoots(state.r1, state.r2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La fórmula general",
      beats: 3,
      tutor: {
        say: ["Ordena la ecuación en ax² + bx + c = 0, lee a, b, c con su signo y aplica la fórmula."],
        doubts: [
          {
            id: "signos",
            label: "¿Qué signo lleva −b si b = −5?",
            message: "−b = −(−5) = +5. Cuida siempre el signo de cada coeficiente.",
          },
        ],
      },
    },
    {
      title: "El discriminante y los cortes",
      beats: 3,
      tutor: {
        say: ["El signo de Δ = b² − 4ac dice si la parábola corta dos veces al eje X, una vez (tangente) o ninguna."],
        doubts: [
          {
            id: "doble",
            label: "¿Por qué Δ = 0 da una solución doble?",
            message: "Porque √0 = 0, así que (−b + 0)/(2a) y (−b − 0)/(2a) coinciden en el vértice de la parábola.",
          },
        ],
      },
    },
    {
      title: "Completar el cuadrado con áreas",
      beats: 3,
      tutor: {
        say: ["La fórmula sale de completar un cuadrado añadiendo el cuadradito que falta en la esquina."],
        doubts: [
          {
            id: "area",
            label: "¿Por qué se divide 4x en dos tiras de 2x?",
            message: "Para repartirlas simétricamente a derecha y abajo del cuadrado x² y dejar solo una esquina 2 × 2.",
          },
        ],
      },
    },
    {
      title: "Reto: raíces de x² − 4x − 5 = 0",
      done: solved,
      tutor: {
        say: ["Calcula las dos raíces con Δ = b² − 4ac y coloca R₁ y R₂ sobre el eje X."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "a = 1, b = −4, c = −5 → Δ = 16 + 20 = 36, así que x = (4 ± 6) / 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-28"
      title="Ecuaciones de segundo grado"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; ax² + bx + c = 0">La fórmula general</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Una ecuación de <strong>segundo grado</strong> tiene la forma <strong>ax² + bx + c = 0</strong> (a ≠ 0) y se resuelve con la fórmula general:
                  </p>
                  <Formula tex="x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />
                  <Reveal at={1} beat={beat}>
                    <p>En 3x² − 5x − 2 = 0 (a = 3, b = −5, c = −2):</p>
                    <Formula tex="x = \dfrac{5 \pm \sqrt{25 + 24}}{6} = \dfrac{5 \pm 7}{6}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x_1 = \dfrac{12}{6} = 2, \qquad x_2 = \dfrac{-2}{6} = -\dfrac{1}{3}" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola y = 3x² − 5x − 2 y sus dos cortes" xMin={-2} xMax={4} yMin={-5} yMax={7}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 3 * x * x - 5 * x - 2} color={C.curve} />
                        <Sketch src={PELOTA_SRC} x={plot.x(2.6)} y={plot.y(5.2)} w={30} fallback={<PelotaFallback x={plot.x(2.6)} y={plot.y(5.2)} />} />
                        {beat >= 1 && (
                          <line
                            x1={plot.x(5 / 6)}
                            y1={plot.top}
                            x2={plot.x(5 / 6)}
                            y2={plot.bottom}
                            stroke={C.muted}
                            strokeDasharray="4 4"
                          />
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(-1 / 3)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <text x={plot.x(-1 / 3) - 8} y={plot.y(0) - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={C.tangent}>
                              −1/3
                            </text>
                            <text x={plot.x(2) + 8} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                              2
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

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; Δ = b² − 4ac">El discriminante y los cortes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El signo del <strong>discriminante Δ = b² − 4ac</strong> indica cuántas soluciones reales tiene la ecuación:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Note tone="green">Δ &gt; 0 → dos soluciones distintas (x² − 2x − 3 = 0, Δ = 16 → −1 y 3).</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">Δ = 0 → una solución doble (x² − 6x + 9 = 0, Δ = 0 → x = 3).</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Δ &lt; 0 → ninguna solución real (x² + x + 3 = 0, Δ = −11 &lt; 0).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tres parábolas según el signo del discriminante" xMin={-3} xMax={6} yMin={-5} yMax={9}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 2 * x - 3} color={beat === 0 ? C.tangent : "#9fb6d8"} width={beat === 0 ? 3 : 1.8} />
                        {beat === 0 && (
                          <>
                            <circle cx={plot.x(-1)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(3)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                          </>
                        )}

                        {beat >= 1 && (
                          <Curve plot={plot} f={(x) => x * x - 6 * x + 9} color={beat === 1 ? C.curve : "#9fb6d8"} width={beat === 1 ? 3 : 1.8} />
                        )}
                        {beat === 1 && <circle cx={plot.x(3)} cy={plot.y(0)} r={6} fill={C.curve} />}

                        {beat >= 2 && <Curve plot={plot} f={(x) => x * x + x + 3} color={INK.red} width={3} />}
                        {beat === 2 && (
                          <text x={plot.x(1.5)} y={plot.y(7.2)} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                            No corta al eje X (Δ &lt; 0)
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
              <PageHeading eyebrow="Explicar; interpretación geométrica">Completar el cuadrado con áreas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Resolvemos <strong>x² + 4x = 12</strong> convirtiendo el primer miembro en el área de un cuadrado:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x^2 + 4x = 12" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Partimos 4x en dos tiras de 2x y añadimos la esquina 2 × 2 = 4 a los dos miembros:</p>
                    <Formula tex="x^2 + 2x + 2x + 4 = 12 + 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="(x + 2)^2 = 16 \;\Rightarrow\; x + 2 = 4 \;\Rightarrow\; x = 2" />
                    <Note tone="blue">Algebraicamente, (x + 2)² = 16 da también x = −6 como segunda solución.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Completar el cuadrado de x² + 4x = 12">
                    <rect x={92} y={54} width={112} height={112} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2} />
                    <text x={148} y={114} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>
                      {hsub("x²")}
                    </text>
                    <text x={148} y={44} textAnchor="middle" fontSize={14} fill={C.curve}>
                      x
                    </text>
                    <text x={80} y={114} textAnchor="end" fontSize={14} fill={C.curve}>
                      x
                    </text>

                    {beat === 0 ? (
                      <g>
                        <rect x={210} y={54} width={112} height={112} fill={`${C.point}24`} stroke={C.point} strokeWidth={2} />
                        <text x={266} y={114} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.point}>
                          4x
                        </text>
                        <text x={266} y={44} textAnchor="middle" fontSize={14} fill={C.point}>
                          4
                        </text>
                      </g>
                    ) : (
                      <g>
                        <rect x={204} y={54} width={56} height={112} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.8} />
                        <text x={232} y={114} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
                          2x
                        </text>
                        <text x={232} y={44} textAnchor="middle" fontSize={14} fill={C.point}>
                          2
                        </text>

                        <rect x={92} y={166} width={112} height={56} fill={`${C.point}24`} stroke={C.point} strokeWidth={1.8} />
                        <text x={148} y={198} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
                          2x
                        </text>
                        <text x={80} y={198} textAnchor="end" fontSize={14} fill={C.point}>
                          2
                        </text>

                        <rect
                          x={204}
                          y={166}
                          width={56}
                          height={56}
                          fill={`${C.tangent}28`}
                          stroke={C.tangent}
                          strokeWidth={2}
                          strokeDasharray={beat === 1 ? "4 3" : undefined}
                        />
                        <text x={232} y={198} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          +4
                        </text>
                      </g>
                    )}

                    <text x={240} y={272} textAnchor="middle" fontSize={16} fontWeight={700} fill={beat >= 2 ? C.tangent : C.ink}>
                      {hsub(beat === 0
                        ? "Área sombreada = 12"
                        : beat === 1
                          ? "Añadimos la esquina 2 × 2 = 4"
                          : "Cuadrado completo: (x + 2)² = 16 → x = 2")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const y1 = fQuad(state.r1);
        const y2 = fQuad(state.r2);
        const col1 = solved ? C.tangent : C.point;
        const col2 = solved ? C.tangent : C.secant;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Raíces de x² − 4x − 5 = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Resuelve la ecuación y arrastra <strong>R₁</strong> y <strong>R₂</strong> sobre el eje <strong>X</strong> hasta sus dos cortes con la parábola.
                </p>
                <Formula tex="x^2 - 4x - 5 = 0" />
                <Note tone="blue">
                  R₁ en x = {es(state.r1)} → y = {es(y1)} · R₂ en x = {es(state.r2)} → y = {es(y2)}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: colocar R1 y R2 en las raíces de x² − 4x − 5 = 0"
                  xMin={-3}
                  xMax={7}
                  yMin={-10}
                  yMax={8}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={fQuad} color={C.curve} />
                        <line x1={plot.x(2)} y1={plot.top} x2={plot.x(2)} y2={plot.bottom} stroke={C.muted} strokeDasharray="4 4" />
                        <circle cx={plot.x(2)} cy={plot.y(-9)} r={4} fill={C.muted} />
                        <line x1={plot.x(state.r1)} y1={plot.y(0)} x2={plot.x(state.r1)} y2={plot.y(y1)} stroke={col1} strokeWidth={2} strokeDasharray="4 3" />
                        <circle cx={plot.x(state.r1)} cy={plot.y(y1)} r={4.5} fill={col1} />
                        <line x1={plot.x(state.r2)} y1={plot.y(0)} x2={plot.x(state.r2)} y2={plot.y(y2)} stroke={col2} strokeWidth={2} strokeDasharray="4 3" />
                        <circle cx={plot.x(state.r2)} cy={plot.y(y2)} r={4.5} fill={col2} />
                        <text x={plot.x(state.r1)} y={plot.y(0) - 14} textAnchor="middle" fontSize={13} fontWeight={600} fill={col1}>
                          {hsub("R₁ (")}{es(state.r1)})
                        </text>
                        <text x={plot.x(state.r2)} y={plot.y(0) - 14} textAnchor="middle" fontSize={13} fontWeight={600} fill={col2}>
                          {hsub("R₂ (")}{es(state.r2)})
                        </text>
                      </g>
                      <DraggablePoint
                        x={plot.x(state.r1)}
                        y={plot.y(0)}
                        label="Raíz R1"
                        color={col1}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            r1: clampHalf(plot.unx(mx)),
                            checked: false,
                          }))
                        }
                      />
                      <DraggablePoint
                        x={plot.x(state.r2)}
                        y={plot.y(0)}
                        label="Raíz R2"
                        color={col2}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            r2: clampHalf(plot.unx(mx)),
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
