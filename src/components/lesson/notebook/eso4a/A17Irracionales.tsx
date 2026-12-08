"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

const RUEDA_SRC = "/lesson/notebook/reales-4esoa/rueda-bici.png";

function RuedaFallback({ x, y, r = 28 }: { x: number; y: number; r?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <circle cx={x} cy={y} r={r - 5} fill="none" stroke={C.curve} strokeWidth={1.2} strokeDasharray="3 3" />
      <circle cx={x} cy={y} r={3.5} fill={C.ink} />
      {[0, 45, 90, 135].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const dx = Math.cos(rad) * (r - 2);
        const dy = Math.sin(rad) * (r - 2);
        return (
          <line
            key={deg}
            x1={x - dx}
            y1={y - dy}
            x2={x + dx}
            y2={y + dy}
            stroke={C.muted}
            strokeWidth={1.1}
          />
        );
      })}
    </g>
  );
}

export type IrrChoice = "none" | "Q" | "I";

type IrrItem = {
  id: string;
  label: string;
  expected: "Q" | "I";
  reason: string;
};

export const IRR_ITEMS: readonly IrrItem[] = [
  {
    id: "dec-exacto",
    label: "−3,75",
    expected: "Q",
    reason: "−3,75 es decimal exacto: equivale a la fracción −15/4, luego es racional (ℚ).",
  },
  {
    id: "periodico",
    label: "1,7̂ (1,777…)",
    expected: "Q",
    reason: "1,7̂ tiene infinitas cifras pero se repiten en periodo (1,7̂ = 16/9): es racional (ℚ).",
  },
  {
    id: "raiz-exacta",
    label: "√49",
    expected: "Q",
    reason: "49 = 7², así que √49 = 7 es un número entero y, por tanto, racional (ℚ).",
  },
  {
    id: "raiz-no-exacta",
    label: "√12",
    expected: "I",
    reason: "12 no es cuadrado perfecto (3² < 12 < 4²), luego √12 es irracional (𝕀).",
  },
  {
    id: "multiplo-pi",
    label: "3π",
    expected: "I",
    reason: "Multiplicar π por un racional distinto de cero mantiene un decimal infinito no periódico: 3π ∈ 𝕀.",
  },
  {
    id: "multiplo-raiz",
    label: "−2√5",
    expected: "I",
    reason: "√5 es irracional y multiplicarlo por −2 sigue dando un número irracional (𝕀).",
  },
];

export const INITIAL_IRR: IrrChoice[] = ["none", "none", "none", "none", "none", "none"];

type State = { choices: IrrChoice[]; checked: boolean };
const INITIAL: State = { choices: INITIAL_IRR, checked: false };

const isChoice = (v: unknown): v is IrrChoice => v === "none" || v === "Q" || v === "I";

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const choices =
    Array.isArray(s.choices) && s.choices.length === IRR_ITEMS.length
      ? s.choices.map((c) => (isChoice(c) ? c : "none"))
      : INITIAL_IRR;
  return { choices, checked: s.checked === true };
};

/** Validador puro del reto de clasificación racional frente a irracional. */
export function checkIrracionales(choices: readonly IrrChoice[]) {
  if (choices.length !== IRR_ITEMS.length) {
    return { ok: false, message: "Faltan números por clasificar en el tablero." };
  }
  const missing = choices.findIndex((c) => c === "none");
  if (missing >= 0) {
    return {
      ok: false,
      message: `Aún queda ${IRR_ITEMS[missing]!.label} en el centro. Arrástralo a Racional (ℚ) o Irracional (𝕀).`,
    };
  }
  const wrong = IRR_ITEMS.findIndex((item, idx) => choices[idx] !== item.expected);
  if (wrong >= 0) {
    return {
      ok: false,
      message: `Revisa ${IRR_ITEMS[wrong]!.label}: ${IRR_ITEMS[wrong]!.reason}`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: los decimales exactos o periódicos y las raíces exactas son racionales (ℚ); las raíces no exactas y múltiplos de π son irracionales (𝕀).",
  };
}

const X_Q = 112;
const X_NONE = 240;
const X_I = 368;

const choiceToX = (c: IrrChoice) => (c === "Q" ? X_Q : c === "I" ? X_I : X_NONE);
const xToChoice = (px: number): IrrChoice => {
  const clamped = num(px, X_NONE, 48, 432);
  if (clamped < 176) return "Q";
  if (clamped > 304) return "I";
  return "none";
};

export default function A17Irracionales() {
  const [state, setState] = useNotebookState("n4a-17", INITIAL, validate);
  const result = state.checked ? checkIrracionales(state.choices) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los que no son cociente de enteros",
      beats: 3,
      tutor: {
        say: ["Un número irracional no puede escribirse como fracción a/b porque sus infinitas cifras decimales no tienen periodo."],
        doubts: [
          {
            id: "infinitas",
            label: "¿1/3 es irracional por tener infinitas cifras?",
            message: "No: 1/3 = 0,333… repite siempre la cifra 3. Lo que define al irracional es que no hay ningún bloque que se repita.",
          },
        ],
      },
    },
    {
      title: "La diagonal del cuadrado: √2",
      beats: 3,
      tutor: {
        say: ["Por Pitágoras, la diagonal del cuadrado de lado 1 mide √2. Una raíz ⁿ√p es irracional cuando p no es potencia n-ésima exacta."],
        doubts: [
          {
            id: "cuando-racional",
            label: "¿Cómo sé si una raíz es racional?",
            message: "Comprueba si el radicando es una potencia exacta del índice: √49 = 7 y ∛27 = 3 son racionales; √12 y ∛4 son irracionales.",
          },
        ],
      },
    },
    {
      title: "Dos irracionales célebres: Φ y π",
      beats: 3,
      tutor: {
        say: ["El número áureo Φ y el número π aparecen en geometría desde la Antigüedad y tienen infinitas cifras sin periodo."],
        doubts: [
          {
            id: "pi-aprox",
            label: "¿3,14 y 3,1416 son irracionales?",
            message: "No: 3,14 = 314/100 es una aproximación racional muy útil, pero π no termina ni se repite nunca.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: clasifica en ℚ o 𝕀",
      done: solved,
      tutor: {
        say: ["Arrastra cada número hacia la izquierda si puede escribirse como fracción a/b, o hacia la derecha si es irracional."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Simplifica √49 primero, recuerda que los decimales periódicos como 1,7̂ vienen de una fracción y que multiplicar un irracional por un racional no nulo sigue dando irracional.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-17"
      title="1. Números irracionales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · decimal infinito no periódico">Los que no son cociente de enteros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los <strong>racionales (ℚ)</strong> se escriben como cociente a/b de enteros y su decimal es exacto o periódico:
                    </p>
                    <Formula tex="\dfrac{3}{4} = 0{,}75 \qquad \dfrac{1}{3} = 0{,}333\ldots = 0{,}\overline{3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los <strong>irracionales (𝕀)</strong> no pueden escribirse como fracción: su decimal es infinito <strong>sin periodo</strong>.
                    </p>
                    <Formula tex="\sqrt{2} \approx 1{,}41421356\ldots \qquad \pi \approx 3{,}14159265\ldots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Tener infinitas cifras no basta: 1/3 = 0,333… es racional porque repite periodo. En √2 nunca aparece un bloque repetido.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Aproximación decimal sucesiva de raíz de 2">
                    <text x={240} y={36} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      Atrapando √2 ≈ 1,4142135… por encaje decimal
                    </text>

                    {/* Nivel 0: [1, 2] */}
                    <line x1={60} y1={82} x2={420} y2={82} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={60} y1={74} x2={60} y2={90} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={420} y1={74} x2={420} y2={90} stroke={C.ink} strokeWidth={1.6} />
                    <text x={60} y={108} textAnchor="middle" fontSize={13} fill={C.ink}>1</text>
                    <text x={420} y={108} textAnchor="middle" fontSize={13} fill={C.ink}>2</text>
                    <rect x={60 + 0.4 * 360} y={72} width={36} height={20} rx={4} fill={`${C.curve}26`} stroke={C.curve} />
                    <circle cx={60 + 0.4142 * 360} cy={82} r={5} fill={C.point} />
                    <text x={60 + 0.4142 * 360} y={64} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      1 &lt; √2 &lt; 2
                    </text>

                    {/* Nivel 1: [1,4 ; 1,5] */}
                    {beat >= 1 && (
                      <g>
                        <path d={`M${60 + 0.4 * 360},92 L60,152 M${60 + 0.5 * 360},92 L420,152`} stroke={C.curve} strokeOpacity={0.35} strokeDasharray="4 3" />
                        <line x1={60} y1={164} x2={420} y2={164} stroke={C.ink} strokeWidth={1.6} />
                        <text x={60} y={190} textAnchor="middle" fontSize={13} fill={C.ink}>1,4</text>
                        <text x={420} y={190} textAnchor="middle" fontSize={13} fill={C.ink}>1,5</text>
                        <rect x={60 + 0.1 * 360} y={154} width={36} height={20} rx={4} fill={`${C.tangent}26`} stroke={C.tangent} />
                        <circle cx={60 + 0.1421 * 360} cy={164} r={5} fill={C.point} />
                        <text x={60 + 0.1421 * 360} y={146} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          1,4 &lt; √2 &lt; 1,5
                        </text>
                      </g>
                    )}

                    {/* Nivel 2: [1,41 ; 1,42] */}
                    {beat >= 2 && (
                      <g>
                        <path d={`M${60 + 0.1 * 360},174 L60,234 M${60 + 0.2 * 360},174 L420,234`} stroke={C.tangent} strokeOpacity={0.35} strokeDasharray="4 3" />
                        <line x1={60} y1={246} x2={420} y2={246} stroke={C.ink} strokeWidth={1.6} />
                        <text x={60} y={272} textAnchor="middle" fontSize={13} fill={C.ink}>1,41</text>
                        <text x={420} y={272} textAnchor="middle" fontSize={13} fill={C.ink}>1,42</text>
                        <circle cx={60 + 0.4213 * 360} cy={246} r={5.5} fill={INK.red} />
                        <text x={60 + 0.4213 * 360} y={228} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          1,41 &lt; √2 &lt; 1,42 … sin fin ni periodo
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
              <PageHeading eyebrow="Explicar · raíz n-ésima no exacta">La diagonal del cuadrado: √2</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La diagonal de un cuadrado de lado 1 forma un triángulo rectángulo con dos lados. Por Pitágoras:
                    </p>
                    <Formula tex="d = \sqrt{1^2 + 1^2} = \sqrt{2} \approx 1{,}4142\ldots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En general, <strong>ⁿ√p es irracional</strong> si p no es una potencia n-ésima exacta; si lo es, resulta entero (racional):
                    </p>
                    <Formula tex="\sqrt{49} = 7,\ \sqrt[3]{27} = 3 \in \mathbb{Q}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      √3, √5, √12, ∛4 y ⁵√10 son irracionales porque ningún entero elevado al índice da ese radicando.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagonal de cuadrado de lado 1 y comparación de raíces exactas y no exactas">
                    <rect x={44} y={84} width={136} height={136} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    <path d="M44,204 h16 v16" fill="none" stroke={C.ink} strokeWidth={1.4} />
                    <text x={112} y={242} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      lado = 1
                    </text>
                    <text x={28} y={156} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                      1
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={44} y1={220} x2={180} y2={84} stroke={C.point} strokeWidth={2.8} />
                        <text x={126} y={142} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point} transform="rotate(-45 126 142)">
                          d = √2
                        </text>
                      </g>
                    )}

                    <rect x={236} y={64} width={208} height={86} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                    <text x={340} y={92} textAnchor="middle" fontSize={13} fill={C.muted}>
                      Potencia exacta → Racional (ℚ)
                    </text>
                    <text x={340} y={122} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                      √49 = 7   ·   ∛27 = 3
                    </text>

                    {beat >= 2 && (
                      <g>
                        <rect x={236} y={176} width={208} height={86} rx={10} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={340} y={204} textAnchor="middle" fontSize={13} fill={C.muted}>
                          No exacta → Irracional (𝕀)
                        </text>
                        <text x={340} y={234} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          √12   ·   ∛4   ·   ⁵√10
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
          const cx = 118;
          const cy = 152;
          const R = 74;
          const pts = Array.from({ length: 5 }, (_, k) => {
            const ang = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
            return [cx + R * Math.cos(ang), cy + R * Math.sin(ang)] as const;
          });
          const poly = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
          return (
            <>
              <PageHeading eyebrow="Explicar · proporción áurea y circunferencia">Dos irracionales célebres: Φ y π</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>número áureo Φ</strong> es la razón entre la diagonal y el lado de un pentágono regular. Fue el primer irracional reconocido:
                    </p>
                    <Formula tex="\Phi = \dfrac{\sqrt{5} + 1}{2} \approx 1{,}6180339\ldots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>número π</strong> es el cociente entre la longitud de cualquier circunferencia y su diámetro:
                    </p>
                    <Formula tex="\pi = \dfrac{L}{d} \approx 3{,}14159265\ldots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      3,14 y 3,1416 son aproximaciones racionales útiles para calcular, pero nunca coinciden exactamente con π.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pentágono regular con razón áurea y rueda midiendo pi">
                    <polygon points={poly} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2} />
                    <line
                      x1={pts[0]![0]}
                      y1={pts[0]![1]}
                      x2={pts[2]![0]}
                      y2={pts[2]![1]}
                      stroke={C.point}
                      strokeWidth={2.4}
                    />
                    <text x={118} y={254} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                      diagonal / lado = Φ ≈ 1,618
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Sketch
                          src={RUEDA_SRC}
                          x={344}
                          y={112}
                          w={84}
                          h={84}
                          fallback={<RuedaFallback x={344} y={112} r={38} />}
                        />
                        <line x1={306} y1={112} x2={382} y2={112} stroke={INK.red} strokeWidth={2} />
                        <text x={344} y={60} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          diámetro d = 1
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <line x1={246} y1={212} x2={446} y2={212} stroke={C.tangent} strokeWidth={3} />
                        {[0, 1, 2, 3].map((k) => {
                          const tx = 246 + k * 63.66;
                          return (
                            <g key={k}>
                              <line x1={tx} y1={205} x2={tx} y2={219} stroke={C.ink} strokeWidth={1.4} />
                              <text x={tx} y={236} textAnchor="middle" fontSize={11} fill={C.muted}>
                                {k}d
                              </text>
                            </g>
                          );
                        })}
                        <circle cx={446} cy={212} r={4.5} fill={C.tangent} />
                        <text x={346} y={260} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          L = π · d ≈ 3,14159… d
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Clasifica en racionales e irracionales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra cada ficha hacia la izquierda si es <strong>racional (ℚ)</strong> o hacia la derecha si es <strong>irracional (𝕀)</strong>:
                </p>
                <Note tone="blue">
                  Si ves una raíz o un decimal con periodo, decide primero si equivale o no a una fracción a/b.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: clasificar números en racionales e irracionales">
                  <rect x={28} y={24} width={166} height={278} rx={12} fill={`${C.tangent}12`} stroke={C.tangent} strokeWidth={1.4} pointerEvents="none" />
                  <text x={111} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent} pointerEvents="none">
                    Racional (ℚ = a/b)
                  </text>

                  <rect x={204} y={24} width={72} height={278} rx={10} fill="#f4f5fb" stroke="#d9deef" strokeWidth={1.2} pointerEvents="none" />
                  <text x={240} y={46} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted} pointerEvents="none">
                    Sin poner
                  </text>

                  <rect x={286} y={24} width={166} height={278} rx={12} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.4} pointerEvents="none" />
                  <text x={369} y={46} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point} pointerEvents="none">
                    Irracional (𝕀)
                  </text>

                  {IRR_ITEMS.map((item, idx) => {
                    const y = 76 + idx * 41;
                    const choice = state.choices[idx]!;
                    const cx = choiceToX(choice);
                    const color =
                      choice === "Q" ? C.tangent : choice === "I" ? C.point : C.muted;
                    return (
                      <g key={item.id}>
                        <line x1={62} y1={y} x2={418} y2={y} stroke="#dbe2f2" strokeDasharray="3 3" pointerEvents="none" />
                        <rect
                          x={cx - 46}
                          y={y - 14}
                          width={92}
                          height={28}
                          rx={14}
                          fill="#ffffff"
                          stroke={color}
                          strokeWidth={1.6}
                          pointerEvents="none"
                        />
                        <text x={cx} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink} pointerEvents="none">
                          {item.label}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={y}
                          label={`Clasificar ${item.label}`}
                          color={color}
                          step={128}
                          onMove={(mx) =>
                            setState((s) => {
                              const next = [...s.choices];
                              next[idx] = xToChoice(mx);
                              return { choices: next, checked: false };
                            })
                          }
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
