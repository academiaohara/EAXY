"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { fr, show } from "../eso2/frac";
import { nat } from "../naturales-1eso/shared";

const CINTA_SRC = "/lesson/notebook/enteros-racionales-1-4esoa/cinta-medida.png";

function CintaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 42} y={y - 10} width={84} height={20} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {[-30, -18, -6, 6, 18, 30].map((dx, i) => (
        <line
          key={dx}
          x1={x + dx}
          y1={y - 10}
          x2={x + dx}
          y2={y - (i % 2 === 0 ? 1 : 4)}
          stroke={C.ink}
          strokeWidth={1.3}
        />
      ))}
    </g>
  );
}

/**
 * Reto: en la recta de −2 a 3 dividida en quintos (enteros en [−10, 15]):
 *   A = −7/5  → a = −7
 *   B = 13/5  → b = 13
 *   M = (A + B) / 2 = 3/5 → m = 3
 */
const MIN_F = -10;
const MAX_F = 15;
const LEFT = 44;
const RIGHT = 446;
const xFifth = (f: number) => LEFT + ((f - MIN_F) / (MAX_F - MIN_F)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_F - MIN_F);

type State = { a: number; b: number; m: number; checked: boolean };
const INITIAL: State = { a: -2, b: 5, m: 0, checked: false };
const clampF = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_F, MAX_F));

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: clampF(s.a, INITIAL.a),
    b: clampF(s.b, INITIAL.b),
    m: clampF(s.m, INITIAL.m),
    checked: s.checked === true,
  };
};

/** Validador puro: A = −7/5, B = 13/5 y M = (A + B) / 2 = 3/5. */
export function checkRationalMidpoint(a: number, b: number, m: number) {
  if (a !== -7) {
    if (a > -5 && a < 0) {
      return {
        ok: false,
        message: `Has situado A (−7/5) en ${show(fr(a, 5))}. Ojo: −7/5 = −1 − 2/5 queda a la izquierda de −1, entre −2 y −1.`,
      };
    }
    return {
      ok: false,
      message: `A = −7/5 = −1 − 2/5 va 7 quintos a la izquierda del 0, pero está en ${show(fr(a, 5))}.`,
    };
  }
  if (b !== 13) {
    return {
      ok: false,
      message: `B = 13/5 = 2 + 3/5 va 3 quintos a la derecha del 2, pero está en ${show(fr(b, 5))}.`,
    };
  }
  if (m !== 3) {
    return {
      ok: false,
      message: `El punto medio de A (−7/5) y B (13/5) es (−7/5 + 13/5) / 2 = 3/5, y has puesto M en ${show(fr(m, 5))}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: A = −7/5, B = 13/5 y su punto medio M = (−7/5 + 13/5) / 2 = 3/5.",
  };
}

export default function A04NumerosRacionales() {
  const [state, setState] = useNotebookState("n4a-04", INITIAL, validate);
  const result = state.checked ? checkRationalMidpoint(state.a, state.b, state.m) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El conjunto ℚ y números mixtos",
      beats: 3,
      tutor: {
        say: ["El conjunto ℚ reúne todas las fracciones a/b con enteros (b ≠ 0). Una fracción impropia se escribe como entero más fracción propia."],
        doubts: [
          {
            id: "mixto",
            label: "¿Cómo pasar 127/10 a número mixto?",
            message: "Divide 127 : 10 = 12 con resto 7. El cociente da las unidades (12) y el resto el numerador: 12 + 7/10.",
          },
        ],
      },
    },
    {
      title: "Racionales negativos en la recta",
      beats: 3,
      tutor: {
        say: ["Un racional negativo es simétrico respecto al 0 de su opuesto positivo; el signo menos afecta tanto al entero como a la parte fraccionaria."],
        doubts: [
          {
            id: "mixto-neg",
            label: "¿Por qué −17/5 está entre −4 y −3?",
            message: "Porque 17/5 = 3 + 2/5 = 3,4; con signo menos es −3 − 2/5 = −3,4, más pequeño que −3 pero mayor que −4.",
          },
        ],
      },
    },
    {
      title: "Densidad y comparación de fracciones",
      beats: 3,
      tutor: {
        say: ["Entre dos racionales siempre cabe su punto medio (a + b) / 2. Para comparar fracciones, reduce al m.c.m. de los denominadores."],
        doubts: [
          {
            id: "orden",
            label: "¿Cuál es mayor, 2/5 o 1/3?",
            message: "En quinceavos: 2/5 = 6/15 y 1/3 = 5/15, así que 2/5 > 1/3. Con signo menos se invierte: −2/5 < −1/3.",
          },
        ],
      },
    },
    {
      title: "Reto: racionales y punto medio",
      done: solved,
      tutor: {
        say: ["Sitúa A = −7/5 y B = 13/5 en quintos y coloca M justo en su punto medio (A + B) / 2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "−7/5 = −1 − 2/5 y 13/5 = 2 + 3/5. Su punto medio es (−7/5 + 13/5) / 2 = (6/5) / 2 = 3/5.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "a" as const, val: state.a, label: "A = −7/5", color: INK.red, y: 84 },
    { key: "b" as const, val: state.b, label: "B = 13/5", color: C.curve, y: 142 },
    { key: "m" as const, val: state.m, label: "M = (A + B) / 2", color: C.point, y: 200 },
  ];

  return (
    <Notebook
      lessonId="n4a-04"
      title="Números racionales y la recta"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const sx = (v: number) => 42 + (v / 5) * 396;
          return (
            <>
              <PageHeading eyebrow="Explicar · el conjunto ℚ">El conjunto ℚ y los números mixtos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Los <strong>números racionales</strong> ℚ son los cocientes <strong>a/b</strong> con <em>a</em>, <em>b</em> ∈ ℤ y{" "}
                    <em>b</em> ≠ 0 (ℕ ⊂ ℤ ⊂ ℚ, pues 7 = 7/1).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si el numerador supera al denominador (fracción <strong>impropia</strong>), la división entera la convierte en{" "}
                      <strong>número mixto</strong>:
                    </p>
                    <Formula tex="\dfrac{23}{5} = 4 + \dfrac{3}{5} \qquad \dfrac{127}{10} = 12 + \dfrac{7}{10}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      A la inversa, 4 unidades en quintos son 20 quintos: <strong>4 + 3/5 = (4 · 5 + 3)/5 = 23/5</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fracciones propias, impropias y número mixto en quintos">
                    <Sketch
                      src={CINTA_SRC}
                      x={78}
                      y={42}
                      w={84}
                      h={26}
                      fallback={<CintaFallback x={78} y={42} />}
                    />
                    <text x={136} y={46} fontSize={13.5} fontWeight={600} fill={C.ink}>
                      Unidad partida en 5 partes iguales (quintos)
                    </text>

                    <line x1={30} y1={170} x2={450} y2={170} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M450,170 l-8,-4 v8 z" fill={C.ink} />
                    {Array.from({ length: 26 }, (_, i) => {
                      const v = i / 5;
                      const major = i % 5 === 0;
                      const px = sx(v);
                      return (
                        <g key={i}>
                          <line x1={px} y1={170 - (major ? 8 : 4)} x2={px} y2={170 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                          {major && (
                            <text x={px} y={196} textAnchor="middle" fontSize={13} fill={C.muted}>
                              {Math.round(v)}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    <circle cx={sx(0.4)} cy={170} r={5} fill={C.curve} />
                    <text x={sx(0.4)} y={142} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      2/5 (propia)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle cx={sx(4.6)} cy={170} r={5.5} fill={C.tangent} />
                        <text x={sx(4.6) - 10} y={142} textAnchor="end" fontSize={13} fontWeight={600} fill={C.tangent}>
                          23/5 = 4 + 3/5
                        </text>
                        <path d={`M${sx(0)},216 H${sx(4)}`} stroke={C.secant} strokeWidth={3} />
                        <text x={sx(2)} y={236} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.secant}>
                          4 unidades = 20/5
                        </text>
                        <path d={`M${sx(4)},216 H${sx(4.6)}`} stroke={C.tangent} strokeWidth={3} />
                        <text x={sx(4.3)} y={236} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.tangent}>
                          +3/5
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={284} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                        127/10 = 12 + 7/10 · 86/5 = 17 + 1/5
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const sx = (v: number) => 46 + ((v + 5) / 10) * 388;
          return (
            <>
              <PageHeading eyebrow="Explicar · simetría y signo del mixto">Racionales negativos en la recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un racional negativo es el <strong>opuesto</strong> del positivo respecto del 0. Las tres escrituras son el mismo número:{" "}
                    <strong>−3/5 = (−3)/5 = 3/(−5)</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      En un mixto negativo el signo afecta a <strong>ambas partes</strong>: <strong>−23/5 = −4 − 3/5 = −4,6</strong>, nunca{" "}
                      −4 + 3/5.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Por eso <strong>−17/5 = −3 − 2/5 = −3,4</strong> cae entre los enteros <strong>−4</strong> y <strong>−3</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Opuestos −23/5 y +23/5 y ubicación de −17/5 entre −4 y −3">
                    <line x1={32} y1={164} x2={448} y2={164} stroke={C.ink} strokeWidth={1.8} />
                    <path d="M448,164 l-8,-4 v8 z" fill={C.ink} />
                    {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((v) => (
                      <g key={v}>
                        <line x1={sx(v)} y1={158} x2={sx(v)} y2={170} stroke={C.ink} strokeWidth={v === 0 ? 2 : 1.2} />
                        <text x={sx(v)} y={190} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                          {nat(v)}
                        </text>
                      </g>
                    ))}
                    <circle cx={sx(4.6)} cy={164} r={5.5} fill={C.curve} />
                    <text x={sx(4.6)} y={142} textAnchor="end" fontSize={13} fontWeight={600} fill={C.curve}>
                      +23/5 = 4 + 3/5
                    </text>

                    {beat >= 1 && (
                      <g>
                        <circle cx={sx(-4.6)} cy={164} r={5.5} fill={INK.red} />
                        <text x={sx(-4.6)} y={142} textAnchor="start" fontSize={13} fontWeight={600} fill={INK.red}>
                          −23/5 = −4 − 3/5
                        </text>
                        <path
                          d={`M${sx(-4.6)},156 Q${sx(0)},76 ${sx(4.6)},156`}
                          fill="none"
                          stroke={C.point}
                          strokeDasharray="4 4"
                          strokeWidth={1.8}
                        />
                        <text x={sx(0)} y={102} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          simétricos respecto al 0
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={sx(-4)} y={214} width={sx(-3) - sx(-4)} height={28} rx={4} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.4} />
                        <circle cx={sx(-3.4)} cy={164} r={5.5} fill={C.tangent} />
                        <line x1={sx(-3.4)} y1={170} x2={sx(-3.4)} y2={214} stroke={C.tangent} strokeDasharray="3 3" />
                        <text x={sx(-3.4)} y={262} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.tangent}>
                          −17/5 = −3,4 está entre −4 y −3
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
          const zx = (v: number) => 60 + ((v - 0.25) / 0.25) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar · densidad y comparación">Densidad y comparación de fracciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Entre dos enteros consecutivos no hay ninguno; pero entre dos racionales <em>a</em> y <em>b</em> siempre cabe su{" "}
                    <strong>punto medio</strong> (y por tanto infinitos):
                  </p>
                  <Formula tex="\dfrac{a + b}{2} \text{ está entre } a \text{ y } b" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para comparar fracciones, reduce a común denominador (m.c.m.):{" "}
                      <strong>2/5 = 6/15 &gt; 5/15 = 1/3</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Con negativos el orden se invierte: <strong>1/3 &gt; 1/5</strong>, pero <strong>−1/3 &lt; −1/5</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Punto medio entre 1/3 y 2/5 en la recta y barras en quinceavos">
                    <text x={44} y={38} fontSize={13.5} fontWeight={600} fill={C.muted}>
                      Zoom entre 1/3 y 2/5: siempre hay otro en medio
                    </text>
                    <line x1={40} y1={108} x2={440} y2={108} stroke={C.ink} strokeWidth={1.8} />
                    <circle cx={zx(1 / 3)} cy={108} r={5.5} fill={C.secant} />
                    <text x={zx(1 / 3)} y={134} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.secant}>
                      1/3 = 10/30
                    </text>
                    <circle cx={zx(2 / 5)} cy={108} r={5.5} fill={C.curve} />
                    <text x={zx(2 / 5)} y={134} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                      2/5 = 12/30
                    </text>
                    <circle cx={zx(11 / 30)} cy={108} r={6} fill={C.point} />
                    <text x={zx(11 / 30)} y={84} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.point}>
                      (1/3 + 2/5)/2 = 11/30
                    </text>

                    {beat >= 1 && (
                      <g>
                        {[
                          { num: 6, label: "2/5 = 6/15", col: C.curve, y: 176 },
                          { num: 5, label: "1/3 = 5/15", col: C.secant, y: 214 },
                        ].map((row) => (
                          <g key={row.label}>
                            <rect x={44} y={row.y} width={270} height={24} rx={4} fill="#fffef7" stroke={C.ink} strokeOpacity={0.35} />
                            <rect x={44} y={row.y} width={(row.num / 15) * 270} height={24} rx={4} fill={`${row.col}55`} stroke={row.col} strokeWidth={1.5} />
                            <text x={326} y={row.y + 17} fontSize={14} fontWeight={600} fill={row.col}>
                              {row.label}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={282} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                        Con negativos se invierte: −2/5 &lt; −1/3 y −1/3 &lt; −1/5
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sitúa racionales y su punto medio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra cada punto hasta su marca exacta en la recta (cada división vale 1/5):
                </p>
                <Note tone="blue">
                  Sitúa <strong>A = −7/5</strong>, <strong>B = 13/5</strong> y su <strong>punto medio M = (A + B) / 2</strong>.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar −7/5, 13/5 y su punto medio en la recta en quintos">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={260} x2={RIGHT + 14} y2={260} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},260 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_F - MIN_F + 1 }, (_, i) => {
                      const f = MIN_F + i;
                      const major = f % 5 === 0;
                      const px = xFifth(f);
                      return (
                        <g key={f}>
                          <line x1={px} y1={62} x2={px} y2={260} stroke="#dbe2f0" strokeWidth={major ? 1.5 : 0.7} />
                          <line x1={px} y1={260 - (major ? 8 : 4)} x2={px} y2={260 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                          {major && (
                            <text x={px} y={288} textAnchor="middle" fontSize={13} fill={C.muted}>
                              {f < 0 ? `−${Math.abs(f / 5)}` : f / 5}
                            </text>
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {tracks.map((tr) => {
                    const px = xFifth(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    const posText = tr.val === 0 ? "0" : show(fr(tr.val, 5));
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={260} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={260} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 16} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <text x={px} y={tr.y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {posText}
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = clampF(MIN_F + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_F - MIN_F), tr.val);
                            setState((s) => ({ ...s, [tr.key]: next, checked: false }));
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
