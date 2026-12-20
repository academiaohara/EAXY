"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
type State = { h: number; k: number; checked: boolean };
const INITIAL: State = { h: 0, k: -1, checked: false };

const clampH = (v: number) => Math.max(-2, Math.min(5, Math.round(v)));
const clampK = (v: number) => Math.max(-5, Math.min(5, Math.round(v)));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    h: clampH(num(s.h, INITIAL.h, -2, 5)),
    k: clampK(num(s.k, INITIAL.k, -5, 5)),
    checked: s.checked === true,
  };
};

export function formatExpandedQuad(b: number, c: number) {
  let out = "x²";
  if (b !== 0) {
    const absB = Math.abs(b);
    const term = absB === 1 ? "x" : `${es(absB)}x`;
    out += b > 0 ? ` + ${term}` : ` − ${term}`;
  }
  if (c !== 0) {
    out += c > 0 ? ` + ${es(c)}` : ` − ${es(Math.abs(c))}`;
  }
  return out;
}

/**
 * Validador puro del reto de ecuaciones incompletas:
 * Arrastra el vértice V(h, k) de y = (x − h)² + k hasta obtener x² − 4x = 0
 * (es decir, b = −2h = −4 y c = h² + k = 0 ⇒ h = 2, k = −4).
 */
export function checkIncompleteParabola(h: number, k: number) {
  const b = -2 * h;
  const c = h * h + k;
  const eq = `${formatExpandedQuad(b, c)} = 0`;
  if (c !== 0) {
    return {
      ok: false,
      message: `Tu ecuación es ${eq}. Como c = ${es(c)} ≠ 0, la parábola no pasa por (0, 0) y sigue teniendo término independiente.`,
    };
  }
  if (b !== -4) {
    return {
      ok: false,
      message: `Tu ecuación es ${eq}: ya pasa por (0, 0), pero la segunda raíz está en x = ${es(-b)} en lugar de x = 4.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: con vértice (2, −4) la parábola es y = x² − 4x, que corta al eje X en x = 0 y x = 4.",
  };
}

export default function T29EcuacionesIncompletas() {
  const [state, setState] = useNotebookState("n3e-29", INITIAL, validate);
  const result = state.checked ? checkIncompleteParabola(state.h, state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sin término en x: ax² + c = 0",
      beats: 3,
      tutor: {
        say: ["Despeja x² y haz la raíz cuadrada con doble signo ±; si x² da negativo, no hay solución real."],
        doubts: [
          {
            id: "simetria",
            label: "¿Por qué las soluciones son opuestas?",
            message: "Porque sin término en x la parábola es simétrica respecto del eje Y: si x = a la anula, x = −a también.",
          },
        ],
      },
    },
    {
      title: "Sin término independiente: ax² + bx = 0",
      beats: 3,
      tutor: {
        say: ["Saca x como factor común: x(ax + b) = 0. Siempre aparece la solución x = 0."],
        doubts: [
          {
            id: "nodiv",
            label: "¿Por qué no puedo dividir entre x?",
            message: "Porque si x = 0 estarías dividiendo entre 0 y perderías la solución x = 0.",
          },
        ],
      },
    },
    {
      title: "Áreas en ecuaciones incompletas",
      beats: 2,
      tutor: {
        say: ["Las incompletas se ven como áreas: un cuadrado x² = 9 o un rectángulo de área 3x(x − 4) = 0."],
        doubts: [
          {
            id: "producto",
            label: "¿Cómo puede dar área 0 un rectángulo?",
            message: "Cuando alguno de sus lados vale 0: o la altura (x = 0) o la base (x − 4 = 0, es decir, x = 4).",
          },
        ],
      },
    },
    {
      title: "Reto: construye y = x² − 4x",
      done: solved,
      tutor: {
        say: ["Mueve el vértice V de la parábola hasta que represente x² − 4x = 0 (cortes en 0 y 4)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El eje de simetría pasa por el punto medio entre 0 y 4 (x = 2) y la parábola ha de pasar por (0, 0).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-29"
      title="Ecuaciones de segundo grado incompletas"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; b = 0">Sin término en x: ax² + c = 0</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si falta el término en <strong>x</strong>, se despeja <strong>x²</strong> y se extrae la raíz cuadrada con doble signo:
                  </p>
                  <Formula tex="ax^2 + c = 0 \;\Rightarrow\; x = \pm\sqrt{-\dfrac{c}{a}}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="3x^2 - 75 = 0 \;\Rightarrow\; x^2 = 25 \;\Rightarrow\; x = \pm 5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">2x² + 98 = 0 ⇒ x² = −49: no tiene solución real (la parábola queda por encima del eje X).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábolas simétricas ax² + c" xMin={-4} xMax={4} yMin={-5} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x - 4} color={C.curve} />
                        <circle cx={plot.x(-2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                        <circle cx={plot.x(2)} cy={plot.y(0)} r={5.5} fill={C.tangent} />
                        <text x={plot.x(-2) - 6} y={plot.y(0) - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={C.tangent}>
                          −2
                        </text>
                        <text x={plot.x(2) + 6} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                          +2
                        </text>
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => x * x + 2} color={INK.red} dashed />
                            <text x={plot.x(0)} y={plot.y(3)} textAnchor="middle" fontSize={12} fontWeight={600} fill={INK.red}>
                              {hsub("x² + 2 = 0 (sin cortes)")}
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
              <PageHeading eyebrow="Explicar; c = 0">Sin término independiente: ax² + bx = 0</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si falta el término independiente, sacamos <strong>x factor común</strong> e igualamos cada factor a 0:
                  </p>
                  <Formula tex="x(ax + b) = 0 \;\Rightarrow\; x_1 = 0,\quad x_2 = -\dfrac{b}{a}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="7x^2 + 14x = 0 \;\Rightarrow\; x(7x + 14) = 0 \;\Rightarrow\; x = 0 \text{ o } x = -2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">No dividas entre x: perderías la solución x = 0. Toda ecuación ax² + bx = 0 pasa por (0, 0).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Parábola y = x² + 2x pasando por el origen" xMin={-4} xMax={2} yMin={-2} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x + 2 * x} color={C.curve} />
                        <circle cx={plot.x(0)} cy={plot.y(0)} r={6} fill={C.tangent} />
                        <text x={plot.x(0) + 8} y={plot.y(0) - 10} fontSize={13} fontWeight={700} fill={C.tangent}>
                          {hsub("x₁ = 0")}
                        </text>
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(-2)} cy={plot.y(0)} r={6} fill={C.point} />
                            <text x={plot.x(-2) - 8} y={plot.y(0) - 10} textAnchor="end" fontSize={13} fontWeight={700} fill={C.point}>
                              {hsub("x₂ = −2")}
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

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; significado geométrico">Áreas en ecuaciones incompletas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Tipo ax² + c = 0:</strong> en <strong>x² − 9 = 0</strong>, el cuadrado de lado x tiene área 9 (lado x = 3; en la ecuación también vale −3).
                    </p>
                    <Formula tex="x^2 = 9 \;\Rightarrow\; x = \pm 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Tipo ax² + bx = 0:</strong> en <strong>3x² − 12x = 0</strong>, quitamos un rectángulo 12 × x a tres cuadrados x² y queda área <strong>3x(x − 4) = 0</strong>.
                    </p>
                    <Formula tex="3x(x - 4) = 0 \;\Rightarrow\; x = 0 \text{ o } x = 4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Interpretación por áreas de x² = 9 y 3x(x − 4) = 0">
                    <text x={115} y={48} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      {hsub("x² = 9")}
                    </text>
                    <rect x={64} y={64} width={102} height={102} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    {[1, 2].map((k) => (
                      <g key={k}>
                        <line x1={64 + k * 34} y1={64} x2={64 + k * 34} y2={166} stroke={C.curve} strokeDasharray="3 3" />
                        <line x1={64} y1={64 + k * 34} x2={166} y2={64 + k * 34} stroke={C.curve} strokeDasharray="3 3" />
                      </g>
                    ))}
                    <text x={115} y={188} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      lado x = 3
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={342} y={48} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          {hsub("3x² − 12x = 3x(x − 4)")}
                        </text>
                        <rect x={256} y={64} width={172} height={102} fill={`${C.point}1e`} stroke={C.point} strokeWidth={2} />
                        <line x1={372} y1={64} x2={372} y2={166} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                        <text x={314} y={120} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
                          3x · x
                        </text>
                        <text x={400} y={120} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          3x(x − 4)
                        </text>
                        <text x={342} y={188} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          área = 0 si x = 0 o x = 4
                        </text>
                      </g>
                    )}

                    <text x={240} y={266} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                      {beat === 0 ? "Cada cuadrado unitario vale 1: 3 × 3 = 9" : "Un producto de dos lados vale 0 cuando uno de los factores es 0"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const b = -2 * state.h;
        const c = state.h * state.h + state.k;
        const eqText = `${formatExpandedQuad(b, c)} = 0`;
        const col = solved ? C.tangent : C.point;
        const hasRoots = state.k <= 0;
        const rootOffset = hasRoots ? Math.sqrt(-state.k) : 0;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye y = x² − 4x</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el vértice <strong>V</strong> de la parábola <strong>y = (x − h)² + k</strong> hasta obtener la ecuación incompleta <strong>x² − 4x = 0</strong> (cortes en <strong>0</strong> y <strong>4</strong>).
                </p>
                <Note tone="blue">
                  Vértice V({es(state.h)}, {es(state.k)}) → ecuación actual: {eqText}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Reto: arrastrar el vértice V hasta construir x² − 4x = 0"
                  xMin={-3}
                  xMax={6}
                  yMin={-6}
                  yMax={6}
                >
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x - state.h) ** 2 + state.k} color={col} />
                        {hasRoots && (
                          <>
                            <circle cx={plot.x(state.h - rootOffset)} cy={plot.y(0)} r={5} fill={C.curve} />
                            <circle cx={plot.x(state.h + rootOffset)} cy={plot.y(0)} r={5} fill={C.curve} />
                          </>
                        )}
                        <text x={plot.x(state.h) + 12} y={plot.y(state.k) + 16} fontSize={13} fontWeight={600} fill={col}>
                          V({es(state.h)}, {es(state.k)})
                        </text>
                      </g>
                      <DraggablePoint
                        x={plot.x(state.h)}
                        y={plot.y(state.k)}
                        label="Vértice V de la parábola"
                        color={col}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx, my) =>
                          setState({
                            h: clampH(plot.unx(mx)),
                            k: clampK(plot.uny(my)),
                            checked: false,
                          })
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
