"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

export type CandidateVerdict = "pending" | "valid" | "false";

export type IrrationalSolveState = {
  squared: boolean;
  rearranged: boolean;
  factored: boolean;
  rootNeg2: CandidateVerdict;
  root3: CandidateVerdict;
  actionError: string | null;
  checked: boolean;
};

export const INITIAL_IRRATIONAL_SOLVE: IrrationalSolveState = {
  squared: false,
  rearranged: false,
  factored: false,
  rootNeg2: "pending",
  root3: "pending",
  actionError: null,
  checked: false,
};

const isVerdict = (v: unknown): v is CandidateVerdict =>
  v === "pending" || v === "valid" || v === "false";

const validate = (raw: unknown): IrrationalSolveState => {
  const s = (raw ?? {}) as Partial<IrrationalSolveState>;
  const squared = s.squared === true;
  const rearranged = squared && s.rearranged === true;
  const factored = rearranged && s.factored === true;
  return {
    squared,
    rearranged,
    factored,
    rootNeg2: factored && isVerdict(s.rootNeg2) ? s.rootNeg2 : "pending",
    root3: factored && isVerdict(s.root3) ? s.root3 : "pending",
    actionError: typeof s.actionError === "string" ? s.actionError : null,
    checked: s.checked === true,
  };
};

export function applyIrrationalStep(
  s: IrrationalSolveState,
  step: "square" | "rearrange" | "factor",
): IrrationalSolveState {
  if (step === "square") {
    if (s.squared) return { ...s, actionError: "Ya has elevado ambos miembros al cuadrado." };
    return { ...s, squared: true, actionError: null, checked: false };
  }
  if (step === "rearrange") {
    if (!s.squared) return { ...s, actionError: "Eleva primero al cuadrado para quitar la raíz." };
    if (s.rearranged) return { ...s, actionError: "Los términos ya están agrupados en un miembro." };
    return { ...s, rearranged: true, actionError: null, checked: false };
  }
  if (!s.rearranged) {
    return { ...s, actionError: "Agrupa antes todos los términos en un miembro (= 0)." };
  }
  if (s.factored) return { ...s, actionError: "La ecuación ya está factorizada." };
  return { ...s, factored: true, actionError: null, checked: false };
}

export function toggleCandidateStatus(
  s: IrrationalSolveState,
  target: "neg2" | "pos3",
): IrrationalSolveState {
  if (!s.factored) {
    return {
      ...s,
      actionError: "Completa los tres pasos algebraicos antes de comprobar las soluciones candidatas.",
    };
  }
  const cycle = (v: CandidateVerdict): CandidateVerdict =>
    v === "pending" ? "valid" : v === "valid" ? "false" : "pending";
  return {
    ...s,
    rootNeg2: target === "neg2" ? cycle(s.rootNeg2) : s.rootNeg2,
    root3: target === "pos3" ? cycle(s.root3) : s.root3,
    actionError: null,
    checked: false,
  };
}

/**
 * Validador puro del reto de ecuación irracional:
 *   √(x + 6) = x  ⇒  x + 6 = x²  ⇒  x² − x − 6 = 0  ⇒  (x − 3)(x + 2) = 0.
 * Solución válida: x = 3 (√9 = 3). Solución falsa: x = −2 (√4 = 2 ≠ −2).
 */
export function checkIrrationalSolve(s: IrrationalSolveState) {
  if (!s.squared) {
    return {
      ok: false,
      message: "Todavía tienes la raíz √(x + 6) = x. Pulsa «Elevar al cuadrado» en ambos miembros.",
    };
  }
  if (!s.rearranged) {
    return {
      ok: false,
      message: "Tienes x + 6 = x². Pasa todo al mismo miembro para obtener x² − x − 6 = 0.",
    };
  }
  if (!s.factored) {
    return {
      ok: false,
      message: "Factoriza x² − x − 6 = 0 para obtener las dos raíces candidatas.",
    };
  }
  if (s.rootNeg2 !== "false") {
    return {
      ok: false,
      message: "Comprueba x = −2 en √(x + 6) = x: √(−2 + 6) = √4 = 2 ≠ −2. Marca x = −2 como falsa.",
    };
  }
  if (s.root3 !== "valid") {
    return {
      ok: false,
      message: "Comprueba x = 3 en √(x + 6) = x: √(3 + 6) = √9 = 3 sí se cumple. Marca x = 3 como válida.",
    };
  }
  return {
    ok: true,
    message: "Conseguido: al elevar al cuadrado salen x = 3 y x = −2; tras comprobar, solo x = 3 es válida y x = −2 se descarta.",
  };
}

const verdictLabel = (v: CandidateVerdict) =>
  v === "valid" ? "Válida ✓" : v === "false" ? "Falsa (descartada)" : "Sin revisar";

export default function A47OtrasEcuaciones() {
  const [state, setState] = useNotebookState("n4a-47", INITIAL_IRRATIONAL_SOLVE, validate);
  const result = state.checked ? checkIrrationalSolve(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ecuaciones bicuadradas",
      beats: 3,
      tutor: {
        say: ["Con el cambio t = x², una bicuadrada ax⁴ + bx² + c = 0 pasa a ser de segundo grado en t."],
        doubts: [
          {
            id: "tneg",
            label: "¿Qué pasa si sale t < 0?",
            message: "Como t = x², ningún valor negativo de t produce raíces reales: esa rama se descarta.",
          },
        ],
      },
    },
    {
      title: "Con x en el denominador",
      beats: 3,
      tutor: {
        say: ["Multiplica por el m.c.m. de los denominadores y comprueba al final que ninguno se anula."],
        doubts: [
          {
            id: "excluidos",
            label: "¿Qué valores hay que vigilar?",
            message: "Todos los que anulan algún denominador: en 1/x + 1/(x + 1) = 3/2 están prohibidos x = 0 y x = −1.",
          },
        ],
      },
    },
    {
      title: "Con raíces: ojo a las falsas",
      beats: 3,
      tutor: {
        say: ["Aísla la raíz, eleva al cuadrado, resuelve y comprueba cada resultado en la ecuación original."],
        doubts: [
          {
            id: "por-que-falsas",
            label: "¿Por qué aparecen soluciones falsas?",
            message: "Porque tanto +2 como −2 tienen el mismo cuadrado (4): elevar al cuadrado mezcla √(x + 2) = x con −√(x + 2) = x.",
          },
        ],
      },
    },
    {
      title: "Reto: resuelve √(x + 6) = x",
      done: solved,
      tutor: {
        say: ["Ejecuta los pasos algebraicos en orden y luego clasifica x = −2 y x = 3 comprobando en la ecuación inicial."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Sustituye en √(x + 6) = x: la raíz cuadrada aritmética nunca es negativa, así que x < 0 no puede cumplirla.",
          },
        ],
      },
    },
  ];

  const currentEqTex = !state.squared
    ? String.raw`\sqrt{x + 6} = x`
    : !state.rearranged
      ? String.raw`x + 6 = x^2`
      : !state.factored
        ? String.raw`x^2 - x - 6 = 0`
        : String.raw`(x - 3)(x + 2) = 0`;

  return (
    <Notebook
      lessonId="n4a-47"
      title="Otras ecuaciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_IRRATIONAL_SOLVE)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · cambio de variable t = x²">Ecuaciones bicuadradas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una ecuación <strong>bicuadrada</strong> solo tiene potencias pares de x. Con el cambio <strong>t = x²</strong> se transforma en una de segundo grado:
                    </p>
                    <Formula tex="x^4 - 5x^2 + 4 = 0 \;\xrightarrow{t = x^2}\; t^2 - 5t + 4 = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="t = 1 \text{ o } t = 4 \;\Rightarrow\; x = \pm\sqrt{1} = \pm 1,\quad x = \pm\sqrt{4} = \pm 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Solo se deshace el cambio si <strong>t ≥ 0</strong>; si sale <span style={{ color: INK.red }}>t &lt; 0</span>, no aporta soluciones reales.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de y = x⁴ − 5x² + 4 con cuatro raíces" xMin={-3} xMax={3} yMin={-3} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x ** 4 - 5 * x ** 2 + 4} color={C.curve} />
                        {beat >= 1 && (
                          <>
                            {[-2, -1, 1, 2].map((rx) => (
                              <g key={rx}>
                                <circle cx={plot.x(rx)} cy={plot.y(0)} r={5.5} fill={Math.abs(rx) === 1 ? C.point : C.tangent} />
                                <text
                                  x={plot.x(rx)}
                                  y={plot.y(0) - 12}
                                  textAnchor="middle"
                                  fontSize={13}
                                  fontWeight={700}
                                  fill={Math.abs(rx) === 1 ? C.point : C.tangent}
                                >
                                  {rx < 0 ? `−${Math.abs(rx)}` : rx}
                                </text>
                              </g>
                            ))}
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
              <PageHeading eyebrow="Explicar · ecuaciones racionales">Con x en el denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Multiplica toda la ecuación por el <strong>m.c.m.</strong> de los denominadores (excluyendo los valores que los anulan):
                    </p>
                    <Formula tex="\dfrac{1}{x} + \dfrac{1}{x + 1} = \dfrac{3}{2} \qquad (x \neq 0,\; x \neq -1)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{m.c.m.} = 2x(x + 1) \;\Rightarrow\; 2(x + 1) + 2x = 3x(x + 1)" />
                    <Formula tex="3x^2 - x - 2 = 0 \;\Rightarrow\; x = 1 \text{ o } x = -\dfrac{2}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>Comprobación obligatoria:</span> ni 1 ni −2/3 anulan x ni x + 1, luego ambas valen. Si alguna anulara un denominador, se descartaría.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos para resolver una ecuación racional sin anular denominadores">
                    {[
                      { y: 26, title: "1. Denominadores ≠ 0", expr: "x ≠ 0 y x ≠ −1", col: INK.red, show: true },
                      { y: 98, title: "2. Multiplicar por el m.c.m.", expr: "2(x + 1) + 2x = 3x(x + 1)", col: C.curve, show: beat >= 1 },
                      { y: 170, title: "3. Resolver el polinomio", expr: "3x² − x − 2 = 0 → x = 1, x = −2/3", col: C.point, show: beat >= 1 },
                      { y: 242, title: "4. Validar en el dominio", expr: "1 ≠ 0, −1 y −2/3 ≠ 0, −1 ✓", col: C.tangent, show: beat >= 2 },
                    ].map((card) => (
                      <g key={card.title} opacity={card.show ? 1 : 0.22}>
                        <rect x={44} y={card.y} width={392} height={54} rx={9} fill={`${card.col}12`} stroke={card.col} strokeWidth={1.7} />
                        <text x={62} y={card.y + 22} fontSize={13} fontWeight={700} fill={card.col}>
                          {card.title}
                        </text>
                        <text x={62} y={card.y + 42} fontSize={14} fontWeight={600} fill={C.ink}>
                          {card.expr}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · ecuaciones irracionales">Con raíces: ojo a las falsas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Aísla la raíz cuadrada en un miembro y eleva los dos miembros al cuadrado:
                    </p>
                    <Formula tex="\sqrt{x + 2} = x \;\Rightarrow\; x + 2 = x^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x^2 - x - 2 = 0 \;\Rightarrow\; x = 2 \text{ o } x = -1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Comprobamos en √(x + 2) = x: para x = 2, √4 = 2 ✓; pero para <span style={{ color: INK.red }}>x = −1, √1 = 1 ≠ −1</span> (solución falsa, se descarta).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Intersección de y = √(x + 2) y y = x" xMin={-2.5} xMax={4} yMin={-2.5} yMax={3.5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x >= -2 ? Math.sqrt(x + 2) : NaN)} color={C.curve} />
                        <Curve plot={plot} f={(x) => x} color={C.point} />
                        {beat >= 2 && (
                          <>
                            <Curve plot={plot} f={(x) => (x >= -2 ? -Math.sqrt(x + 2) : NaN)} color={INK.red} dashed width={2} />
                            <circle cx={plot.x(-1)} cy={plot.y(-1)} r={5.5} fill="#fff" stroke={INK.red} strokeWidth={2.2} />
                            <text x={plot.x(-1) - 8} y={plot.y(-1) + 18} textAnchor="end" fontSize={12} fontWeight={700} fill={INK.red}>
                              (−1, −1) falsa
                            </text>
                          </>
                        )}
                        {beat >= 1 && (
                          <>
                            <circle cx={plot.x(2)} cy={plot.y(2)} r={5.5} fill={C.tangent} />
                            <text x={plot.x(2) + 8} y={plot.y(2) - 8} fontSize={12} fontWeight={700} fill={C.tangent}>
                              (2, 2) válida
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

        const neg2Color =
          state.rootNeg2 === "false" ? C.tangent : state.rootNeg2 === "valid" ? INK.red : C.muted;
        const pos3Color =
          state.root3 === "valid" ? C.tangent : state.root3 === "false" ? INK.red : C.muted;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Resuelve √(x + 6) = x</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Manipula los pasos para eliminar la raíz de <strong>√(x + 6) = x</strong> y clasifica después las dos candidatas comprobando cuál cumple la ecuación original.
                </p>
                <Formula tex={currentEqTex} />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button
                    type="button"
                    disabled={state.squared}
                    onClick={() => setState((s) => applyIrrationalStep(s, "square"))}
                  >
                    Elevar al cuadrado
                  </button>
                  <button
                    type="button"
                    disabled={state.rearranged}
                    onClick={() => setState((s) => applyIrrationalStep(s, "rearrange"))}
                  >
                    Agrupar en un miembro
                  </button>
                  <button
                    type="button"
                    disabled={state.factored}
                    onClick={() => setState((s) => applyIrrationalStep(s, "factor"))}
                  >
                    Factorizar
                  </button>
                </div>
                <div className="nb-controls" data-notebook-interactive="true" style={{ marginTop: "0.45em" }}>
                  <button
                    type="button"
                    disabled={!state.factored}
                    onClick={() => setState((s) => toggleCandidateStatus(s, "neg2"))}
                  >
                    x = −2: {verdictLabel(state.rootNeg2)}
                  </button>
                  <button
                    type="button"
                    disabled={!state.factored}
                    onClick={() => setState((s) => toggleCandidateStatus(s, "pos3"))}
                  >
                    x = 3: {verdictLabel(state.root3)}
                  </button>
                </div>
                {state.actionError && (
                  <Note tone="red">
                    <span style={{ color: INK.red }}>{state.actionError}</span>
                  </Note>
                )}
                <div className="nb-controls" data-notebook-interactive="true" style={{ marginTop: "0.45em" }}>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane
                  label="Gráfica de √(x + 6) = x y su reflejo al elevar al cuadrado"
                  xMin={-6.5}
                  xMax={5}
                  yMin={-3.5}
                  yMax={4.5}
                >
                  {(plot) => (
                    <g pointerEvents="none">
                      <Curve plot={plot} f={(x) => (x >= -6 ? Math.sqrt(x + 6) : NaN)} color={C.curve} />
                      <Curve plot={plot} f={(x) => x} color={C.point} />
                      {state.squared && (
                        <Curve plot={plot} f={(x) => (x >= -6 ? -Math.sqrt(x + 6) : NaN)} color={INK.red} dashed width={2} />
                      )}
                      {state.factored && (
                        <>
                          <circle
                            cx={plot.x(-2)}
                            cy={plot.y(-2)}
                            r={6}
                            fill={state.rootNeg2 === "false" ? "#fff" : neg2Color}
                            stroke={neg2Color}
                            strokeWidth={2.2}
                          />
                          <text x={plot.x(-2) - 8} y={plot.y(-2) + 18} textAnchor="end" fontSize={12} fontWeight={700} fill={neg2Color}>
                            x = −2 ({verdictLabel(state.rootNeg2)})
                          </text>
                          <circle
                            cx={plot.x(3)}
                            cy={plot.y(3)}
                            r={6}
                            fill={pos3Color}
                            stroke="#fff"
                            strokeWidth={1.8}
                          />
                          <text x={plot.x(3) - 10} y={plot.y(3) - 10} textAnchor="end" fontSize={12} fontWeight={700} fill={pos3Color}>
                            x = 3 ({verdictLabel(state.root3)})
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
      }}
    </Notebook>
  );
}
