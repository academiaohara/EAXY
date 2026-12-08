"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { dec } from "../naturales-1eso/shared";

const COMPAS_SRC = "/lesson/notebook/reales-4esoa/compas-dibujo.png";

function CompasFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y - 18} r={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x} y1={y - 24} x2={x} y2={y - 22} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 2} y1={y - 14} x2={x - 14} y2={y + 20} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 2} y1={y - 14} x2={x + 14} y2={y + 20} stroke={C.curve} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x + 14} cy={y + 20} r={2} fill={C.curve} />
    </g>
  );
}

const LEFT = 46;
const RIGHT = 434;
const MIN_X = -3;
const MAX_X = 3;
const UNIT = (RIGHT - LEFT) / (MAX_X - MIN_X);
const LINE_Y = 236;
const xAt = (v: number) => LEFT + ((v - MIN_X) / (MAX_X - MIN_X)) * (RIGHT - LEFT);
const snapTenth = (px: number) => {
  const raw = MIN_X + ((px - LEFT) / (RIGHT - LEFT)) * (MAX_X - MIN_X);
  const clamped = Math.max(MIN_X, Math.min(0, raw));
  return Math.round(clamped * 10) / 10;
};

type State = { b: number; h: number; neg: number; checked: boolean };
const INITIAL: State = { b: 1, h: 1, neg: -1.0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    b: Math.round(num(s.b, INITIAL.b, 1, 3)),
    h: Math.round(num(s.h, INITIAL.h, 1, 2)),
    neg: Math.round(num(s.neg, INITIAL.neg, MIN_X, 0) * 10) / 10,
    checked: s.checked === true,
  };
};

/** Validador puro: construir √5 = √(2² + 1²) con regla y compás y situar −√3 ≈ −1,7. */
export function checkRealesRecta(b: number, h: number, neg: number) {
  const rad = b * b + h * h;
  if (rad !== 5) {
    return {
      ok: false,
      message: `El triángulo actual tiene catetos ${b} y ${h}, luego su hipotenusa mide √(${b}² + ${h}²) = √${rad}. Ajusta el vértice para que b² + h² = 5 (2² + 1²).`,
    };
  }
  if (Math.abs(neg - -1.7) > 1e-9) {
    return {
      ok: false,
      message: `Has colocado −√3 en ${dec(neg, 1)}. Como 1,7² = 2,89 y 1,8² = 3,24, la décima más cercana a −√3 es −1,7.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: √5 = √(2² + 1²) ≈ 2,24 queda construido con compás y −√3 ≈ −1,73 en su décima más cercana (−1,7).",
  };
}

export default function A18RealesRecta() {
  const [state, setState] = useNotebookState("n4a-18", INITIAL, validate);
  const result = state.checked ? checkRealesRecta(state.b, state.h, state.neg) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los reales: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ",
      beats: 3,
      tutor: {
        say: ["Al reunir los racionales (ℚ) y los irracionales (𝕀) formamos el conjunto de los números reales (ℝ)."],
        doubts: [
          {
            id: "disfrazados",
            label: "¿Por qué −√36 es entero?",
            message: "Antes de clasificar un número, simplifícalo: −√36 = −6 es entero negativo y 28/7 = 4 es natural.",
          },
        ],
      },
    },
    {
      title: "La recta real con regla y compás",
      beats: 3,
      tutor: {
        say: ["Con los reales no queda ningún hueco en la recta. Además, √a se construye descomponiendo a en suma de dos cuadrados."],
        doubts: [
          {
            id: "otros-rad",
            label: "¿Cómo construyo √10 o √13?",
            message: "Escribe el radicando como suma de dos cuadrados: 10 = 3² + 1² y 13 = 3² + 2², y traslada la hipotenusa con el compás.",
          },
        ],
      },
    },
    {
      title: "Ordenar y situar reales",
      beats: 3,
      tutor: {
        say: ["Para ordenar racionales e irracionales, pásalos a decimal con las cifras necesarias para desempatar."],
        doubts: [
          {
            id: "orden-ejemplo",
            label: "¿Cuál es menor: √3 o 7/4?",
            message: "√3 ≈ 1,732 y 7/4 = 1,750, así que √3 < 7/4 < 1,7̂ = 1,777…",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: √5 y −√3 en la recta",
      done: solved,
      tutor: {
        say: ["Ajusta el vértice del triángulo rectángulo para construir √5 con el compás y coloca el punto B sobre −√3."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Como 5 = 2² + 1², pon un cateto de 2 y otro de 1. Para −√3, prueba los cuadrados: 1,7² = 2,89 y 1,8² = 3,24.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-18"
      title="2. Números reales y la recta real"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · conjuntos anidados">Los reales: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los <strong>números reales (ℝ)</strong> reúnen todos los racionales y todos los irracionales:
                    </p>
                    <Formula tex="\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R} \qquad \mathbb{R} = \mathbb{Q} \cup \mathbb{I}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un número real es <strong>o racional o irracional</strong>, nunca los dos a la vez. Los racionales están encajados unos dentro de otros.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Simplifica antes de clasificar: √49 = 7 es natural, −√36 = −6 es entero y 73/9 = 8,1̂ es racional no entero.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de los conjuntos numéricos reales">
                    <rect x={24} y={28} width={432} height={264} rx={18} fill="#f7f8fd" stroke={C.ink} strokeWidth={1.8} />
                    <text x={42} y={54} fontSize={15} fontWeight={700} fill={C.ink}>ℝ (Reales = ℚ ∪ 𝕀)</text>

                    {/* Q */}
                    <rect x={38} y={66} width={262} height={212} rx={14} fill={`${C.curve}0e`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={54} y={88} fontSize={14} fontWeight={700} fill={C.curve}>ℚ (Racionales)</text>
                    <text x={228} y={102} fontSize={13} fill={C.curve}>3,95 · 73/9</text>

                    {/* Z */}
                    <rect x={52} y={114} width={200} height={150} rx={12} fill={`${C.secant}10`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={66} y={136} fontSize={13} fontWeight={700} fill={C.secant}>ℤ (Enteros)</text>
                    <text x={176} y={152} fontSize={13} fill={C.secant}>−7 · −√36</text>

                    {/* N */}
                    <rect x={66} y={166} width={136} height={84} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={80} y={188} fontSize={13} fontWeight={700} fill={C.tangent}>ℕ (Naturales)</text>
                    <text x={134} y={222} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                      {beat >= 2 ? "107 · √49 = 7" : "0 · 1 · 107"}
                    </text>

                    {/* I */}
                    {beat >= 1 && (
                      <g>
                        <rect x={312} y={66} width={130} height={212} rx={14} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.8} />
                        <text x={377} y={90} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>𝕀 (Irracionales)</text>
                        <text x={377} y={142} textAnchor="middle" fontSize={14} fill={C.point}>√2 · √20</text>
                        <text x={377} y={178} textAnchor="middle" fontSize={14} fill={C.point}>π · π − 3</text>
                        <text x={377} y={214} textAnchor="middle" fontSize={14} fill={C.point}>Φ</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const ox = 86;
          const oy = 236;
          const u = 110;
          const r2x = ox + Math.SQRT2 * u;
          const r5x = ox + Math.sqrt(5) * u;
          return (
            <>
              <PageHeading eyebrow="Explicar · construcción pitagórica">La recta real con regla y compás</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A cada punto de la recta corresponde un único número real y viceversa: con ℝ <strong>no queda ningún hueco</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para situar √2, dibujamos un triángulo de catetos 1 y 1 y trasladamos la hipotenusa con el compás:
                    </p>
                    <Formula tex="\sqrt{2} = \sqrt{1^2 + 1^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Descomponiendo en suma de dos cuadrados se construyen otros irracionales:</p>
                    <Formula tex="\sqrt{5} = \sqrt{2^2 + 1^2} \qquad \sqrt{10} = \sqrt{3^2 + 1^2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Construcción de raíz de 2 y raíz de 5 sobre la recta real">
                    <Sketch
                      src={COMPAS_SRC}
                      x={414}
                      y={64}
                      w={54}
                      h={64}
                      fallback={<CompasFallback x={414} y={64} />}
                    />
                    <line x1={46} y1={oy} x2={444} y2={oy} stroke={C.ink} strokeWidth={1.8} />
                    {[0, 1, 2, 3].map((k) => {
                      const px = ox + k * u;
                      return (
                        <g key={k}>
                          <line x1={px} y1={oy - 6} x2={px} y2={oy + 6} stroke={C.ink} strokeWidth={1.4} />
                          <text x={px} y={oy + 24} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {k}
                          </text>
                        </g>
                      );
                    })}

                    {/* Triángulo 1x1 para √2 */}
                    <polygon
                      points={`${ox},${oy} ${ox + u},${oy} ${ox + u},${oy - u}`}
                      fill={`${C.curve}1a`}
                      stroke={C.curve}
                      strokeWidth={2}
                    />
                    <text x={ox + u / 2} y={oy - u / 2 - 10} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      √2
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path
                          d={`M${ox + u},${oy - u} A${Math.SQRT2 * u},${Math.SQRT2 * u} 0 0 1 ${r2x},${oy}`}
                          fill="none"
                          stroke={C.curve}
                          strokeDasharray="4 4"
                          strokeWidth={1.8}
                        />
                        <circle cx={r2x} cy={oy} r={5} fill={C.curve} />
                        <text x={r2x} y={oy + 42} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          √2 ≈ 1,41
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <polygon
                          points={`${ox},${oy} ${ox + 2 * u},${oy} ${ox + 2 * u},${oy - u}`}
                          fill={`${C.point}14`}
                          stroke={C.point}
                          strokeWidth={2}
                        />
                        <path
                          d={`M${ox + 2 * u},${oy - u} A${Math.sqrt(5) * u},${Math.sqrt(5) * u} 0 0 1 ${r5x},${oy}`}
                          fill="none"
                          stroke={C.point}
                          strokeDasharray="4 4"
                          strokeWidth={1.8}
                        />
                        <circle cx={r5x} cy={oy} r={5} fill={C.point} />
                        <text x={ox + u + 18} y={oy - u - 8} fontSize={13} fontWeight={600} fill={C.point}>
                          catetos 2 y 1 → √5
                        </text>
                        <text x={r5x} y={oy + 42} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          √5 ≈ 2,24
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const zL = 70;
          const zR = 410;
          const zx = (v: number) => zL + ((v - 1.7) / 0.1) * (zR - zL);
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado · comparar en decimal">Ordenar y situar reales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para ordenar de menor a mayor √3, 7/4 y 1,7̂, pasamos todos a forma decimal con suficientes cifras:</p>
                    <Formula tex="\sqrt{3} \approx 1{,}7320\ldots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{7}{4} = 1{,}7500 \qquad 1{,}\overline{7} = 1{,}7777\ldots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Comparando las centésimas (3 &lt; 5 &lt; 7):</p>
                    <Formula tex="\sqrt{3} < \dfrac{7}{4} < 1{,}\overline{7}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Zoom de la recta real entre 1,70 y 1,80">
                    <text x={240} y={54} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.muted}>
                      Ampliación del tramo [1,70 ; 1,80]
                    </text>
                    <line x1={zL} y1={174} x2={zR} y2={174} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 11 }, (_, k) => {
                      const v = 1.7 + k * 0.01;
                      const px = zx(v);
                      const major = k % 5 === 0;
                      return (
                        <g key={k}>
                          <line x1={px} y1={major ? 164 : 168} x2={px} y2={major ? 184 : 180} stroke={C.ink} />
                          {major && (
                            <text x={px} y={206} textAnchor="middle" fontSize={12} fill={C.ink}>
                              {dec(v, 2)}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <circle cx={zx(Math.sqrt(3))} cy={174} r={6} fill={C.point} />
                    <text x={zx(Math.sqrt(3))} y={142} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      √3 ≈ 1,732
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle cx={zx(1.75)} cy={174} r={6} fill={C.curve} />
                        <text x={zx(1.75)} y={116} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          7/4 = 1,75
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <circle cx={zx(16 / 9)} cy={174} r={6} fill={C.tangent} />
                        <text x={zx(16 / 9)} y={142} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                          1,7̂ ≈ 1,778
                        </text>
                        <text x={240} y={258} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                          √3 &lt; 7/4 &lt; 1,7̂
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const ox = xAt(0);
        const vx = xAt(state.b);
        const vy = LINE_Y - state.h * UNIT;
        const rad = state.b * state.b + state.h * state.h;
        const hyp = Math.sqrt(rad);
        const arcEndX = xAt(hyp);
        const hypR = hyp * UNIT;
        const negX = xAt(state.neg);
        const triCol = solved ? C.tangent : C.curve;
        const negCol = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye √5 y sitúa −√3</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  1. Arrastra el vértice azul del triángulo hasta construir <strong>√5</strong> con el compás.
                </p>
                <p className="nb-lead">
                  2. Arrastra <strong>B</strong> a la décima más cercana a <strong>−√3</strong>.
                </p>
                <Note tone="blue">
                  Actual: √({state.b}² + {state.h}²) = √{rad} {rad === 5 ? "≈ 2,24" : ""} · B = {dec(state.neg, 1)}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir raíz de 5 con compás y situar menos raíz de 3">
                  <Sketch
                    src={COMPAS_SRC}
                    x={420}
                    y={56}
                    w={46}
                    h={54}
                    fallback={<CompasFallback x={420} y={56} />}
                  />
                  <line x1={LEFT - 14} y1={LINE_Y} x2={RIGHT + 14} y2={LINE_Y} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  <path d={`M${RIGHT + 14},${LINE_Y} l-8,-4 v8 z`} fill={C.ink} pointerEvents="none" />
                  {Array.from({ length: 61 }, (_, k) => {
                    const v = MIN_X + k * 0.1;
                    const px = xAt(v);
                    const isInt = k % 10 === 0;
                    return (
                      <g key={k} pointerEvents="none">
                        <line
                          x1={px}
                          y1={isInt ? LINE_Y - 8 : LINE_Y - 4}
                          x2={px}
                          y2={isInt ? LINE_Y + 8 : LINE_Y + 4}
                          stroke={C.ink}
                          strokeWidth={isInt ? 1.5 : 0.7}
                        />
                        {isInt && (
                          <text x={px} y={LINE_Y + 26} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {es(Math.round(v))}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Triángulo rectángulo y arco de compás */}
                  <polygon
                    points={`${ox},${LINE_Y} ${vx},${LINE_Y} ${vx},${vy}`}
                    fill={`${triCol}1a`}
                    stroke={triCol}
                    strokeWidth={2}
                    pointerEvents="none"
                  />
                  <path
                    d={`M${vx},${vy} A${hypR},${hypR} 0 0 1 ${arcEndX},${LINE_Y}`}
                    fill="none"
                    stroke={triCol}
                    strokeDasharray="4 4"
                    strokeWidth={1.8}
                    pointerEvents="none"
                  />
                  <circle cx={arcEndX} cy={LINE_Y} r={4.5} fill={triCol} pointerEvents="none" />
                  <text
                    x={state.b >= 3 ? vx - 12 : vx + 12}
                    y={vy - 12}
                    textAnchor={state.b >= 3 ? "end" : "start"}
                    fontSize={13}
                    fontWeight={600}
                    fill={triCol}
                    pointerEvents="none"
                  >
                    √{rad} ({state.b}, {state.h})
                  </text>
                  <DraggablePoint
                    x={vx}
                    y={vy}
                    label="Vértice del triángulo (catetos b y h)"
                    color={triCol}
                    step={UNIT}
                    onMove={(mx, my) => {
                      const rawB = MIN_X + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_X - MIN_X);
                      const rawH = (LINE_Y - my) / UNIT;
                      const b = Math.max(1, Math.min(3, Math.round(rawB)));
                      const h = Math.max(1, Math.min(2, Math.round(rawH)));
                      setState((s) => ({ ...s, b, h, checked: false }));
                    }}
                  />

                  {/* Punto negativo B = -√3 */}
                  <text x={negX} y={LINE_Y - 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={negCol} pointerEvents="none">
                    B = {dec(state.neg, 1)}
                  </text>
                  <DraggablePoint
                    x={negX}
                    y={LINE_Y}
                    label="Posición de −√3"
                    color={negCol}
                    step={UNIT * 0.1}
                    onMove={(mx) => setState((s) => ({ ...s, neg: snapTenth(mx), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
