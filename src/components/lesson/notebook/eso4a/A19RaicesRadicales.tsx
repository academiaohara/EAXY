"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
export type RootPos = number | "no";

type RootItem = {
  id: string;
  label: string;
  expected: RootPos;
  wrongMsg: (got: RootPos) => string;
};

const MIN_V = -5;
const MAX_V = 5;
const LEFT = 38;
const RIGHT = 342;
const NO_X = 416;
const xVal = (v: number) => LEFT + ((v - MIN_V) / (MAX_V - MIN_V)) * (RIGHT - LEFT);
const xPos = (p: RootPos) => (p === "no" ? NO_X : xVal(p));
const snapPos = (px: number): RootPos => {
  if (px > 372) return "no";
  const raw = MIN_V + ((px - LEFT) / (RIGHT - LEFT)) * (MAX_V - MIN_V);
  return Math.max(MIN_V, Math.min(MAX_V, Math.round(num(raw, 0, MIN_V, MAX_V))));
};

export const ROOT_ITEMS: readonly RootItem[] = [
  {
    id: "a",
    label: "A = √16",
    expected: 4,
    wrongMsg: (got) =>
      got === -4
        ? "Has puesto A = −4. El número 16 tiene dos raíces cuadradas, pero el símbolo √16 designa solo la positiva: 4."
        : `Has puesto A = ${got === "no" ? "∄ en ℝ" : es(got)}. Como 4² = 16 y el símbolo √16 es positivo, vale 4.`,
  },
  {
    id: "b",
    label: "B = ³√(−27)",
    expected: -3,
    wrongMsg: (got) =>
      `Has puesto B = ${got === "no" ? "∄ en ℝ" : es(got)}. El índice 3 es impar, así que existe en ℝ: (−3)³ = −27.`,
  },
  {
    id: "c",
    label: "C = ⁵√(−32)",
    expected: -2,
    wrongMsg: (got) =>
      `Has puesto C = ${got === "no" ? "∄ en ℝ" : es(got)}. Como (−2)⁵ = −32 y el índice es impar, vale −2.`,
  },
  {
    id: "d",
    label: "D = ⁴√(−16)",
    expected: "no",
    wrongMsg: (got) =>
      `Has puesto D = ${got === "no" ? "∄ en ℝ" : es(got)}. El índice 4 es par y el radicando −16 es negativo: ningún real elevado a 4 da −16, así que no existe en ℝ.`,
  },
];

type State = { vals: [RootPos, RootPos, RootPos, RootPos]; checked: boolean };
export const INITIAL_RAICES: [RootPos, RootPos, RootPos, RootPos] = [0, 0, 0, -2];
const INITIAL: State = { vals: INITIAL_RAICES, checked: false };

const validPos = (v: unknown, fb: RootPos): RootPos =>
  v === "no" ? "no" : typeof v === "number" && Number.isFinite(v) ? Math.max(MIN_V, Math.min(MAX_V, Math.round(v))) : fb;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const vals =
    Array.isArray(s.vals) && s.vals.length === 4
      ? ([0, 1, 2, 3].map((i) => validPos(s.vals![i], INITIAL_RAICES[i]!)) as [RootPos, RootPos, RootPos, RootPos])
      : INITIAL_RAICES;
  return { vals, checked: s.checked === true };
};

/** Validador puro: existencia y signo de raíces de índice par e impar. */
export function checkRaicesRadicales(vals: readonly RootPos[]) {
  if (vals.length !== ROOT_ITEMS.length) {
    return { ok: false, message: "Faltan radicales por colocar." };
  }
  const wrong = ROOT_ITEMS.findIndex((item, idx) => vals[idx] !== item.expected);
  if (wrong >= 0) {
    return {
      ok: false,
      message: ROOT_ITEMS[wrong]!.wrongMsg(vals[wrong]!),
    };
  }
  return {
    ok: true,
    message: "Conseguido: √16 = 4 (raíz positiva), ³√(−27) = −3, ⁵√(−32) = −2 y ⁴√(−16) no existe en ℝ.",
  };
}

export default function A19RaicesRadicales() {
  const [state, setState] = useNotebookState("n4a-19", INITIAL, validate);
  const result = state.checked ? checkRaicesRadicales(state.vals) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La raíz n-ésima",
      beats: 3,
      tutor: {
        say: ["La raíz n-ésima de a es el número b cuya potencia n-ésima vale a."],
        doubts: [
          {
            id: "elementos",
            label: "¿Cómo se llama cada parte de ⁿ√a?",
            message: "n es el índice (si no aparece, vale 2), a es el radicando y todo el símbolo se llama radical.",
          },
        ],
      },
    },
    {
      title: "Cuándo existe y por qué √25 = 5",
      beats: 3,
      tutor: {
        say: ["Las raíces de índice par solo existen si el radicando es ≥ 0, y el símbolo √ designa solo la raíz positiva."],
        doubts: [
          {
            id: "negativo-par",
            label: "¿Por qué no existe √(−9) en ℝ?",
            message: "Porque tanto (+3)² como (−3)² dan +9; ninguna potencia de exponente par da un número negativo.",
          },
        ],
      },
    },
    {
      title: "Raíces de potencias y decimales",
      beats: 3,
      tutor: {
        say: ["Para calcular ⁿ√a mentalmente, busca qué número b cumple bⁿ = a; con decimales, cuenta las cifras decimales."],
        doubts: [
          {
            id: "decimal",
            label: "¿Cómo sé que ⁴√0,0016 = 0,2?",
            message: "2⁴ = 16 y cada factor 0,2 aporta 1 cifra decimal: 4 factores → 4 cifras decimales → 0,0016.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba: sitúa o descarta en ℝ",
      done: solved,
      tutor: {
        say: ["Arrastra cada punto a su valor en la recta o hasta la zona «∄ en ℝ» si la raíz no existe."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Índice par de radicando negativo no existe en ℝ; índice impar de negativo sí existe y es negativo; √16 es solo la raíz positiva.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-19"
      title="3. Raíces y radicales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; inversa de la potencia">La raíz n-ésima</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>raíz n-ésima</strong> de a, escrita ⁿ√a, es el número b que elevado al índice n devuelve el radicando a:
                    </p>
                    <Formula tex="\sqrt[n]{a} = b \iff b^n = a" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplos comprobando la potencia:</p>
                    <Formula tex="\sqrt[5]{32} = 2\ (\text{pues } 2^5 = 32) \qquad \sqrt[4]{81} = 3\ (\text{pues } 3^4 = 81)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con índice impar también funciona para radicandos negativos:</p>
                    <Formula tex="\sqrt[3]{-8} = -2\ (\text{pues } (-2)^3 = -8)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ida y vuelta entre potencia y raíz n-ésima">
                    <rect x={44} y={42} width={150} height={60} rx={10} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={119} y={78} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>
                      b = 2
                    </text>

                    <path d="M204,58 H276" stroke={C.ink} strokeWidth={2} />
                    <path d="M276,58 l-7,-4 v8 z" fill={C.ink} />
                    <text x={240} y={48} textAnchor="middle" fontSize={12} fill={C.muted}>
                      eleva a 5 →
                    </text>

                    <path d="M276,88 H204" stroke={C.point} strokeWidth={2} />
                    <path d="M204,88 l7,-4 v8 z" fill={C.point} />
                    <text x={240} y={108} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                      {hsub("← raíz ⁵√")}
                    </text>

                    <rect x={286} y={42} width={150} height={60} rx={10} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.8} />
                    <text x={361} y={78} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                      a = 32
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={136} width={392} height={62} rx={10} fill="#f7f8fd" stroke="#d9deef" />
                        <text x={240} y={162} textAnchor="middle" fontSize={14} fill={C.muted}>
                          Índice n = 4; Radicando a = 81
                        </text>
                        <text x={240} y={186} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                          {hsub("⁴√81 = 3   ⟺   3⁴ = 81")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={220} width={392} height={62} rx={10} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.5} />
                        <text x={240} y={246} textAnchor="middle" fontSize={14} fill={C.muted}>
                          Índice impar con radicando negativo
                        </text>
                        <text x={240} y={270} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          {hsub("³√(−8) = −2   ⟺   (−2)³ = −8")}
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
              <PageHeading eyebrow="Explicar; paridad del índice">Cuándo existe y por qué √25 = 5</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si <strong>a ≥ 0</strong>, la raíz ⁿ√a siempre existe en ℝ. Si <strong>a &lt; 0</strong>, solo existe cuando el índice n es <strong>impar</strong>:
                    </p>
                    <Formula tex="\sqrt[3]{-27} = -3 \qquad \sqrt[4]{-16} \notin \mathbb{R}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Ningún número real elevado a un exponente par da negativo: (+2)² = 4 y (−2)² = 4.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      El número 25 tiene dos raíces cuadradas (5 y −5), pero el símbolo √25 designa únicamente la raíz positiva: √25 = 5, no ±5.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Existencia de raíces de índice par e impar">
                    {/* Tarjeta índice par */}
                    <rect x={36} y={40} width={194} height={240} rx={12} fill="#f9fafd" stroke={C.curve} strokeWidth={1.6} />
                    <text x={133} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      Índice par (n = 2, 4…)
                    </text>
                    <text x={133} y={102} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      a &gt; 0 → existe (solo +)
                    </text>
                    <text x={133} y={128} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                      √25 = 5
                    </text>

                    {beat >= 2 && (
                      <text x={133} y={154} textAnchor="middle" fontSize={12} fill={INK.red}>
                        (no ±5; −√25 = −5)
                      </text>
                    )}

                    {beat >= 1 && (
                      <g>
                        <rect x={52} y={182} width={162} height={74} rx={8} fill={`${INK.red}12`} stroke={INK.red} />
                        <text x={133} y={208} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          a &lt; 0 → no existe en ℝ
                        </text>
                        <text x={133} y={236} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          {hsub("√(−9) · ⁴√(−16) ∄")}
                        </text>
                      </g>
                    )}

                    {/* Tarjeta índice impar */}
                    <rect x={250} y={40} width={194} height={240} rx={12} fill="#f9fafd" stroke={C.point} strokeWidth={1.6} />
                    <text x={347} y={66} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                      Índice impar (n = 3, 5…)
                    </text>
                    <text x={347} y={102} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      a ≥ 0 → resultado ≥ 0
                    </text>
                    <text x={347} y={128} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                      {hsub("³√27 = 3")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={266} y={182} width={162} height={74} rx={8} fill={`${C.point}14`} stroke={C.point} />
                        <text x={347} y={208} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                          a &lt; 0 → existe (negativa)
                        </text>
                        <text x={347} y={236} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                          {hsub("³√(−27) = −3")}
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
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado; cálculo mental">Raíces de potencias y decimales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con radicandos negativos e índice impar, recuerda la potencia del valor absoluto:</p>
                    <Formula tex="\sqrt[5]{-243} = -3 \quad ((-3)^5 = -243)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En potencias de 10, divide el número de ceros entre el índice:</p>
                    <Formula tex="\sqrt[6]{1\,000\,000} = \sqrt[6]{10^6} = 10" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y con decimales, reparte las cifras decimales entre el índice:</p>
                    <Formula tex="\sqrt[4]{0{,}0016} = 0{,}2 \quad (0{,}2^4 = 0{,}0016)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplos de raíz quinta negativa, raíz sexta de un millón y raíz cuarta decimal">
                    <rect x={40} y={40} width={400} height={66} rx={10} fill={`${C.point}12`} stroke={C.point} strokeWidth={1.5} />
                    <text x={240} y={66} textAnchor="middle" fontSize={13} fill={C.muted}>
                      {hsub("3⁵ = 243 · signo impar conserva el menos")}
                    </text>
                    <text x={240} y={92} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.point}>
                      {hsub("⁵√(−243) = −3")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={40} y={126} width={400} height={66} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={240} y={152} textAnchor="middle" fontSize={13} fill={C.muted}>
                          6 ceros repartidos en índice 6 → 1 cero
                        </text>
                        <text x={240} y={178} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                          {hsub("⁶√1 000 000 = 10")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={40} y={212} width={400} height={66} rx={10} fill={`${C.tangent}12`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={240} y={238} textAnchor="middle" fontSize={13} fill={C.muted}>
                          4 cifras decimales repartidas en índice 4 → 1 cifra decimal
                        </text>
                        <text x={240} y={264} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                          {hsub("⁴√0,0016 = 0,2")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Sitúa o descarta cada raíz</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra cada punto hasta su valor exacto en la recta real, o llévalo a <strong>∄ en ℝ</strong> si la raíz no existe:
                </p>
                <Formula tex="A = \sqrt{16} \quad B = \sqrt[3]{-27} \quad C = \sqrt[5]{-32} \quad D = \sqrt[4]{-16}" />
                <Note tone="blue">Cada marca vale 1 unidad. Cuidado con el signo de √16 y con el índice par de negativos.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar o descartar raíces n-ésimas">
                  <rect x={374} y={32} width={84} height={248} rx={10} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.4} pointerEvents="none" />
                  <text x={NO_X} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK.red} pointerEvents="none">
                    ∄ en ℝ
                  </text>

                  <line x1={LEFT - 12} y1={282} x2={RIGHT + 14} y2={282} stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {Array.from({ length: 11 }, (_, k) => {
                    const v = MIN_V + k;
                    const px = xVal(v);
                    return (
                      <g key={v} pointerEvents="none">
                        <line x1={px} y1={48} x2={px} y2={288} stroke="#dbe2f2" strokeWidth={1} />
                        <line x1={px} y1={276} x2={px} y2={288} stroke={C.ink} strokeWidth={1.4} />
                        <text x={px} y={306} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {es(v)}
                        </text>
                      </g>
                    );
                  })}

                  {ROOT_ITEMS.map((item, idx) => {
                    const y = 76 + idx * 54;
                    const pos = state.vals[idx]!;
                    const cx = xPos(pos);
                    const color = solved ? C.tangent : pos === "no" ? INK.red : C.point;
                    const valText = pos === "no" ? "∄ en ℝ" : es(pos);
                    return (
                      <g key={item.id}>
                        <line x1={LEFT} y1={y} x2={NO_X} y2={y} stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.45} pointerEvents="none" />
                        <text x={cx} y={y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {item.label} → {valText}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={y}
                          label={item.label}
                          color={color}
                          step={(RIGHT - LEFT) / (MAX_V - MIN_V)}
                          onMove={(mx) =>
                            setState((s) => {
                              const next = [...s.vals] as [RootPos, RootPos, RootPos, RootPos];
                              next[idx] = snapPos(mx);
                              return { vals: next, checked: false };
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
