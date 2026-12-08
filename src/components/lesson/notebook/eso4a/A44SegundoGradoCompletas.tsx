"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const MIN_C = 5;
const MAX_C = 13;
const MIN_R = -1;
const MAX_R = 7;

const clampHalfR = (v: number) => Math.max(MIN_R, Math.min(MAX_R, Math.round(v * 2) / 2));

export type QuadraticDiscState = { c: number; r: number; checked: boolean };
export const INITIAL_QUAD_4ESO: QuadraticDiscState = { c: 6, r: 1, checked: false };

const validate = (raw: unknown): QuadraticDiscState => {
  const s = (raw ?? {}) as Partial<QuadraticDiscState>;
  return {
    c: Math.round(num(s.c, INITIAL_QUAD_4ESO.c, MIN_C, MAX_C)),
    r: clampHalfR(num(s.r, INITIAL_QUAD_4ESO.r, MIN_R, MAX_R)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de discriminante y solución doble:
 *   x² − 6x + c = 0
 * Tiene solución única (doble) cuando Δ = (−6)² − 4 · 1 · c = 36 − 4c = 0 ⇒ c = 9,
 * y su raíz doble es x = 3.
 */
export function checkQuadraticDiscriminant4Eso(c: number, r: number) {
  const delta = 36 - 4 * c;
  if (c !== 9) {
    if (delta > 0) {
      return {
        ok: false,
        message: `Con c = ${es(c)}, Δ = 36 − 4 · ${es(c)} = ${es(delta)} > 0: la parábola corta dos veces al eje X. Sube el vértice V hasta que Δ = 0.`,
      };
    }
    return {
      ok: false,
      message: `Con c = ${es(c)}, Δ = 36 − 4 · ${es(c)} = ${es(delta)} < 0: la parábola no toca al eje X (sin soluciones reales). Baja el vértice V hasta Δ = 0.`,
    };
  }
  const yVal = r * r - 6 * r + c;
  if (Math.abs(yVal) > 1e-6) {
    return {
      ok: false,
      message: `Ya tienes c = 9 (Δ = 0), pero colocaste R en x = ${es(r, 1)}, donde x² − 6x + 9 = ${es(yVal, 2)}. Lleva R al punto de tangencia con el eje X.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con c = 9 resulta Δ = 36 − 36 = 0 y la ecuación x² − 6x + 9 = 0 tiene solución única (doble) x = 3.",
  };
}

export default function A44SegundoGradoCompletas() {
  const [state, setState] = useNotebookState("n4a-44", INITIAL_QUAD_4ESO, validate);
  const result = state.checked ? checkQuadraticDiscriminant4Eso(state.c, state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La fórmula general",
      beats: 3,
      tutor: {
        say: ["Pasa todos los términos al primer miembro para tener ax² + bx + c = 0 y sustituye a, b y c con su signo en la fórmula."],
        doubts: [
          {
            id: "ordenar",
            label: "¿Qué hago si un término está al otro lado del igual?",
            message: "Pásalo restando o sumando antes de leer a, b y c: por ejemplo, x² + x = 2 pasa a x² + x − 2 = 0 (c = −2).",
          },
        ],
      },
    },
    {
      title: "El discriminante manda",
      beats: 3,
      tutor: {
        say: ["El signo de Δ = b² − 4ac decide antes de calcular la raíz si hay dos soluciones (Δ > 0), una doble (Δ = 0) o ninguna real (Δ < 0)."],
        doubts: [
          {
            id: "parametro-c",
            label: "¿Cómo hallo c para que x² + 4x + c = 0 tenga una única solución?",
            message: "Iguala el discriminante a 0: Δ = 4² − 4 · 1 · c = 16 − 4c = 0 ⇒ c = 4 (queda (x + 2)² = 0).",
          },
        ],
      },
    },
    {
      title: "Signos y raíces fraccionarias",
      beats: 3,
      tutor: {
        say: ["Cuando b o c son negativos, protege −b y −4ac con paréntesis para no equivocar el signo dentro de la raíz."],
        doubts: [
          {
            id: "menos-4ac",
            label: "¿Por qué en 10x² − 3x − 1 = 0 se suma +40 dentro de la raíz?",
            message: "Porque −4ac = −4 · 10 · (−1) = +40, así que Δ = (−3)² + 40 = 49.",
          },
        ],
      },
    },
    {
      title: "Reto: una sola solución",
      done: solved,
      tutor: {
        say: ["Sube o baja el vértice V para ajustar c hasta que Δ = 0 y coloca R en la solución doble."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Δ = (−6)² − 4 · 1 · c = 36 − 4c = 0 se cumple con c = 9; entonces (x − 3)² = 0 da x = 3.",
          },
        ],
      },
    },
  ];

  const vY = state.c - 9;
  const vColor = solved ? C.tangent : C.curve;
  const rColor = solved ? C.tangent : C.point;

  return (
    <Notebook
      lessonId="n4a-44"
      title="Ecuaciones de segundo grado"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_QUAD_4ESO)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · ax² + bx + c = 0 (a ≠ 0)">La fórmula general</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Toda ecuación de segundo grado ordenada como <strong>ax² + bx + c = 0</strong> (a ≠ 0) se resuelve con:
                  </p>
                  <Formula tex="x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}" />
                  <Reveal at={1} beat={beat}>
                    <p>En x² + x − 2 = 0 (a = 1, b = 1, c = −2):</p>
                    <Formula tex="x = \dfrac{-1 \pm \sqrt{1^2 - 4 \cdot 1 \cdot (-2)}}{2} = -\dfrac{1}{2} \pm \dfrac{3}{2}" />
                    <Note tone="blue">−b/2a marca el eje de la parábola; las raíces quedan a la misma distancia a cada lado.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x_1 = 1, \qquad x_2 = -2" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola y = x² + x − 2 y sus raíces x = −2 y x = 1" xMin={-4} xMax={3} yMin={-3} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(t) => t * t + t - 2} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <line x1={plot.x(-0.5)} y1={plot.top} x2={plot.x(-0.5)} y2={plot.bottom} stroke={C.muted} strokeDasharray="4 4" />
                            <text x={plot.x(-0.5)} y={plot.top + 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.muted}>
                              x = −1/2
                            </text>
                            <line x1={plot.x(-0.5)} y1={plot.y(0) + 22} x2={plot.x(1)} y2={plot.y(0) + 22} stroke={C.curve} strokeWidth={2} markerEnd="url(#a44-arrow)" />
                            <line x1={plot.x(-0.5)} y1={plot.y(0) + 22} x2={plot.x(-2)} y2={plot.y(0) + 22} stroke={C.curve} strokeWidth={2} markerEnd="url(#a44-arrow)" />
                            <text x={plot.x(0.25)} y={plot.y(0) + 38} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                              +3/2
                            </text>
                            <text x={plot.x(-1.25)} y={plot.y(0) + 38} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                              −3/2
                            </text>
                            <defs>
                              <marker id="a44-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                                <path d="M0 0 L10 5 L0 10 z" fill={C.curve} />
                              </marker>
                            </defs>
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(-2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(1)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <text x={plot.x(-2) - 8} y={plot.y(0) - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={C.tangent}>
                              −2
                            </text>
                            <text x={plot.x(1) + 8} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                              1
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
              <PageHeading eyebrow="Explicar · Δ = b² − 4ac">El discriminante manda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>x² + 4x + c = 0</strong>, al variar <strong>c</strong> cambia <strong>Δ = 16 − 4c</strong>:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Note tone="green">
                      <strong>Δ &gt; 0 (c = 0):</strong> Δ = 16 → dos soluciones distintas (x = −4 y x = 0).
                    </Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">
                      <strong>Δ = 0 (c = 4):</strong> Δ = 16 − 16 = 0 → una única solución doble: (x + 2)² = 0 ⇒ x = −2.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>Δ &lt; 0 (c = 6):</strong> Δ = −8 → la parábola no llega al eje X: ninguna solución real.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Tres posiciones de x² + 4x + c según el signo de Δ" xMin={-5} xMax={2} yMin={-5} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(t) => t * t + 4 * t} color={beat === 0 ? C.tangent : "#9fb6d8"} width={beat === 0 ? 3 : 1.7} />
                        {beat === 0 && (
                          <>
                            <circle cx={plot.x(-4)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(0)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                          </>
                        )}

                        {beat >= 1 && (
                          <Curve plot={plot} f={(t) => t * t + 4 * t + 4} color={beat === 1 ? C.curve : "#9fb6d8"} width={beat === 1 ? 3 : 1.7} />
                        )}
                        {beat === 1 && (
                          <>
                            <circle cx={plot.x(-2)} cy={plot.y(0)} r={6} fill={C.curve} />
                            <text x={plot.x(-2)} y={plot.y(0) + 24} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                              c = 4 · x = −2 (doble)
                            </text>
                          </>
                        )}

                        {beat >= 2 && <Curve plot={plot} f={(t) => t * t + 4 * t + 6} color={INK.red} width={3} />}
                        {beat === 2 && (
                          <text x={plot.x(-2)} y={plot.y(2) - 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red}>
                            c = 6
                          </text>
                        )}
                        {beat === 0 && (
                          <text x={plot.x(-2)} y={plot.y(-4) + 22} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                            c = 0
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
              <PageHeading eyebrow="Explicar · cuidado con los signos">Signos y raíces fraccionarias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Resolvemos <strong>10x² − 3x − 1 = 0</strong> identificando los tres coeficientes con su signo:
                  </p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a = 10,\quad b = -3,\quad c = -1" />
                    <Note tone="red">−b = −(−3) = +3 y −4ac = −4 · 10 · (−1) = +40.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x = \dfrac{3 \pm \sqrt{9 + 40}}{20} = \dfrac{3 \pm 7}{20}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x_1 = \dfrac{10}{20} = 0{,}5, \qquad x_2 = \dfrac{-4}{20} = -0{,}2" />
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola y = 10x² − 3x − 1: eje en x = 3/20 y raíces a 7/20 de él" xMin={-0.4} xMax={0.7} yMin={-1.6} yMax={2}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(t) => 10 * t * t - 3 * t - 1} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            <line x1={plot.x(0.15)} y1={plot.top} x2={plot.x(0.15)} y2={plot.bottom} stroke={C.muted} strokeDasharray="4 4" />
                            <text x={plot.x(0.15) + 6} y={plot.top + 14} fontSize={12} fontWeight={700} fill={C.muted}>
                              −b/2a = 3/20
                            </text>
                            <line x1={plot.x(0.15)} y1={plot.y(0) - 18} x2={plot.x(0.5)} y2={plot.y(0) - 18} stroke={C.point} strokeWidth={2} />
                            <line x1={plot.x(0.15)} y1={plot.y(0) - 18} x2={plot.x(-0.2)} y2={plot.y(0) - 18} stroke={C.point} strokeWidth={2} />
                            <text x={plot.x(0.325)} y={plot.y(0) - 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.point}>
                              +7/20
                            </text>
                            <text x={plot.x(-0.025)} y={plot.y(0) - 24} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.point}>
                              −7/20
                            </text>
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <circle cx={plot.x(-0.2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <circle cx={plot.x(0.5)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                            <text x={plot.x(-0.2) - 8} y={plot.y(0) + 20} textAnchor="end" fontSize={13} fontWeight={700} fill={C.tangent}>
                              −1/5
                            </text>
                            <text x={plot.x(0.5) + 8} y={plot.y(0) + 20} fontSize={13} fontWeight={700} fill={C.tangent}>
                              1/2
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

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Una sola solución en x² − 6x + c = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el vértice <strong>V</strong> arriba o abajo para ajustar <strong>c</strong> hasta que la ecuación tenga <strong>una única solución</strong> (Δ = 0) y sitúa <strong>R</strong> en esa raíz sobre el eje <strong>X</strong>.
                </p>
                <Formula tex="x^2 - 6x + c = 0" />
                <Note tone="blue">
                  Ahora c = {es(state.c)}. Mira cuántas veces toca la parábola el eje X.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: ajustar c por el vértice V hasta Δ = 0 y marcar la raíz doble R" xMin={-1} xMax={7} yMin={-5} yMax={9}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <line x1={plot.x(3)} y1={plot.top} x2={plot.x(3)} y2={plot.bottom} stroke={C.muted} strokeDasharray="4 4" />
                        <Curve plot={plot} f={(t) => t * t - 6 * t + state.c} color={vColor} />
                        <text x={plot.x(3)} y={plot.y(vY) + 26} textAnchor="middle" fontSize={13} fontWeight={700} fill={vColor}>
                          V
                        </text>
                        <text x={plot.x(state.r) - 10} y={plot.y(0) + 22} textAnchor="end" fontSize={13} fontWeight={700} fill={rColor}>
                          R ({es(state.r, 1)})
                        </text>
                      </g>

                      <DraggablePoint
                        x={plot.x(3)}
                        y={plot.y(vY)}
                        label="Vértice V (ajusta c)"
                        color={vColor}
                        step={Math.abs(plot.y(1) - plot.y(0))}
                        onMove={(_, py) => {
                          const yVal = Math.round(plot.uny(py));
                          const nextC = Math.max(MIN_C, Math.min(MAX_C, 9 + yVal));
                          setState((s) => ({ ...s, c: nextC, checked: false }));
                        }}
                      />
                      <DraggablePoint
                        x={plot.x(state.r)}
                        y={plot.y(0)}
                        label="Raíz R"
                        color={rColor}
                        step={Math.abs(plot.x(0.5) - plot.x(0))}
                        onMove={(mx) =>
                          setState((s) => ({
                            ...s,
                            r: clampHalfR(plot.unx(mx)),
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
