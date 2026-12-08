"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Jump, Mark, NumberLine, PrimeChips } from "../naturales-1eso/shared";

type Chip = { p: number; gone: boolean };

/** Reto: (−10/9) · (12/25) descompuesto en primos, más elección de signo. */
const TOP_PRIMES = [2, 5, 2, 2, 3];
const BOTTOM_PRIMES = [3, 3, 5, 5];

export type ProductState = {
  top: Chip[];
  bottom: Chip[];
  sel: number | null;
  sign: 1 | -1;
  checked: boolean;
};

const makeChips = (ps: number[]): Chip[] => ps.map((p) => ({ p, gone: false }));
const INITIAL: ProductState = {
  top: makeChips(TOP_PRIMES),
  bottom: makeChips(BOTTOM_PRIMES),
  sel: null,
  sign: 1,
  checked: false,
};

const validate = (raw: unknown): ProductState => {
  const s = (raw ?? {}) as Partial<ProductState>;
  const okArr = (v: unknown, ref: number[]) =>
    Array.isArray(v) && v.length === ref.length && v.every((c, i) => c && (c as Chip).p === ref[i]);
  if (!okArr(s.top, TOP_PRIMES) || !okArr(s.bottom, BOTTOM_PRIMES)) return INITIAL;
  const top = (s.top as Chip[]).map((c) => ({ p: c.p, gone: c.gone === true }));
  const bottom = (s.bottom as Chip[]).map((c) => ({ p: c.p, gone: c.gone === true }));
  const goneTop = top.filter((c) => c.gone).map((c) => c.p).sort().join();
  const goneBottom = bottom.filter((c) => c.gone).map((c) => c.p).sort().join();
  if (goneTop !== goneBottom) return INITIAL;
  const sel = typeof s.sel === "number" && top[s.sel] && !top[s.sel]!.gone ? s.sel : null;
  return {
    top,
    bottom,
    sel,
    sign: s.sign === -1 ? -1 : 1,
    checked: s.checked === true,
  };
};

export function pickTopFactor(s: ProductState, i: number): ProductState {
  const c = s.top[i];
  if (!c || c.gone) return s;
  return { ...s, sel: s.sel === i ? null : i, checked: false };
}

export function pickBottomFactor(s: ProductState, j: number): ProductState {
  const b = s.bottom[j];
  if (s.sel === null || !b || b.gone) return s;
  if (s.top[s.sel]!.p !== b.p) return { ...s, sel: null };
  return {
    ...s,
    top: s.top.map((c, k) => (k === s.sel ? { ...c, gone: true } : c)),
    bottom: s.bottom.map((c, k) => (k === j ? { ...c, gone: true } : c)),
    sel: null,
    checked: false,
  };
}

export function toggleProductSign(s: ProductState): ProductState {
  return { ...s, sign: s.sign === 1 ? -1 : 1, checked: false };
}

/** Comprueba el signo (−) y que no queden factores comunes arriba y abajo. */
export function checkSignedProduct(s: ProductState) {
  if (s.sign !== -1) {
    return {
      ok: false,
      message: "Revisa el signo: un factor negativo (−10/9) por uno positivo (12/25) da resultado negativo.",
    };
  }
  const up = s.top.filter((c) => !c.gone).map((c) => c.p);
  const down = s.bottom.filter((c) => !c.gone).map((c) => c.p);
  const common = up.find((p) => down.includes(p));
  if (common) {
    return {
      ok: false,
      message: `Todavía queda un ${common} arriba y otro abajo que se pueden tachar.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: −(2 · 2 · 2) / (3 · 5) = −8/15, irreducible.",
  };
}

export default function T03MultFracciones() {
  const [state, setState] = useNotebookState("n3e-03", INITIAL, validate);
  const result = state.checked ? checkSignedProduct(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Regla y modelo de área",
      beats: 2,
      tutor: {
        say: ["Al multiplicar fracciones no hace falta común denominador: numerador por numerador y denominador por denominador."],
        doubts: [
          {
            id: "menor",
            label: "¿Por qué sale menor al multiplicar?",
            message: "Porque tomas una parte de otra parte: 1/2 de 3/4 son 3/8.",
          },
        ],
      },
    },
    {
      title: "Simplificar antes de multiplicar",
      beats: 3,
      tutor: {
        say: ["Descompón en factores y tacha los comunes de cualquier numerador con cualquier denominador."],
        doubts: [
          {
            id: "suma",
            label: "¿Se puede tachar en una suma?",
            message: "No: en (2 + 3)/(2 + 5) = 5/7 no hay producto, así que el 2 no se puede tachar.",
          },
        ],
      },
    },
    {
      title: "Signos y enteros",
      beats: 3,
      tutor: {
        say: ["La regla de los signos es la misma de los enteros, y un entero n equivale a n/1."],
        doubts: [
          {
            id: "entero",
            label: "¿6 · 5/9 multiplica también al 9?",
            message: "No: 6 = 6/1, así que multiplica solo al numerador: (6 · 5)/(1 · 9) = 30/9 = 10/3.",
          },
        ],
      },
    },
    {
      title: "Reto: factores y signo",
      done: solved,
      tutor: {
        say: ["Tacha los factores repetidos arriba y abajo y ajusta el signo de (−10/9) · (12/25)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pulsa un factor de arriba y otro igual de abajo para tacharlos; pulsa la ficha del signo para cambiar + por −.",
          },
        ],
      },
    },
  ];

  const chipColor = (p: number) => (p === 2 ? C.curve : p === 3 ? C.secant : C.tangent);
  const xsTop = [88, 134, 240, 286, 332];
  const xsBot = [108, 154, 260, 306];

  return (
    <Notebook
      lessonId="n3e-03"
      title="Multiplicación de fracciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const s = 220;
          const x0 = 130;
          const y0 = 46;
          return (
            <>
              <PageHeading eyebrow="Explicar · parte de una parte">Regla y modelo de área</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Se multiplican los numeradores entre sí y los denominadores entre sí. No hace falta común denominador.</p>
                  <Formula tex="\dfrac{a}{b} \cdot \dfrac{c}{d} = \dfrac{a \cdot c}{b \cdot d}" />
                  <Reveal at={1} beat={beat}>
                    <p>La mitad de 3/4 es el cruce de las dos franjas: 3 casillas de 8.</p>
                    <Formula tex="\dfrac{1}{2} \cdot \dfrac{3}{4} = \dfrac{1 \cdot 3}{2 \cdot 4} = \dfrac{3}{8}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado unidad mostrando un medio por tres cuartos igual a tres octavos">
                    <rect x={x0} y={y0} width={(3 * s) / 4} height={s} fill={`${C.curve}40`} />
                    {beat >= 1 && <rect x={x0} y={y0 + s / 2} width={s} height={s / 2} fill={`${C.secant}44`} />}
                    {[1, 2, 3].map((i) => (
                      <line key={`v${i}`} x1={x0 + (i * s) / 4} y1={y0} x2={x0 + (i * s) / 4} y2={y0 + s} stroke={C.ink} strokeOpacity={0.45} />
                    ))}
                    {beat >= 1 && <line x1={x0} y1={y0 + s / 2} x2={x0 + s} y2={y0 + s / 2} stroke={C.ink} strokeOpacity={0.55} />}
                    <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={x0 + (3 * s) / 8} y={y0 - 12} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      3/4
                    </text>
                    {beat >= 1 && (
                      <>
                        <text x={x0 - 14} y={y0 + (3 * s) / 4 + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={C.secant}>
                          1/2
                        </text>
                        <text x={240} y={298} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                          Cruce: 3 de 8 casillas = 3/8
                        </text>
                      </>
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
              <PageHeading eyebrow="Explicar · factorizar primero">Simplificar antes de multiplicar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Es más rápido tachar factores comunes entre cualquier numerador y cualquier denominador antes de multiplicar.</p>
                  <Formula tex="\dfrac{4}{8} \cdot \dfrac{3}{4} = \dfrac{2 \cdot 2 \cdot 3}{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \dfrac{3}{2^3} = \dfrac{3}{8}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Solo se tacha en <strong>productos</strong>. En una suma como (2 + 3)/(2 + 5) = 5/7 no se puede tachar el 2.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de primos tachadas antes de multiplicar">
                    <PrimeChips x={132} y={86} primes={[2, 2, 3]} dim={beat >= 1 ? [0, 1] : []} r={18} />
                    <line x1={116} y1={122} x2={364} y2={122} stroke={C.ink} strokeWidth={2} />
                    <PrimeChips x={132} y={160} primes={[2, 2, 2, 2, 2]} dim={beat >= 1 ? [0, 1] : []} r={18} />
                    {beat >= 1 && (
                      <text x={240} y={214} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                        Queda 3 / (2 · 2 · 2) = 3/8
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={190} y={254} textAnchor="middle" fontSize={20} fill={C.ink}>
                          2 + 3
                        </text>
                        <line x1={150} y1={264} x2={230} y2={264} stroke={C.ink} strokeWidth={1.8} />
                        <text x={190} y={290} textAnchor="middle" fontSize={20} fill={C.ink}>
                          2 + 5
                        </text>
                        <line x1={160} y1={258} x2={180} y2={236} stroke={INK.red} strokeWidth={2} strokeDasharray="3 3" />
                        <line x1={160} y1={294} x2={180} y2={272} stroke={INK.red} strokeWidth={2} strokeDasharray="3 3" />
                        <text x={250} y={272} fontSize={16} fontWeight={600} fill={INK.red}>
                          = 5/7, no 3/5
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
          const nx = (v: number) => 60 + ((v + 2) / 4) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar · regla de los signos y enteros">Signos y enteros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Signos iguales dan producto positivo; signos distintos, negativo.</p>
                  <Formula tex="\left(-\dfrac{3}{10}\right) \cdot \dfrac{5}{6} = -\dfrac{15}{60} = -\dfrac{1}{4}" />
                  <Reveal at={1} beat={beat}>
                    <p>Un entero multiplica solo al numerador (denominador 1):</p>
                    <Formula tex="6 \cdot \dfrac{5}{9} = \dfrac{6}{1} \cdot \dfrac{5}{9} = \dfrac{30}{9} = \dfrac{10}{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\left(-\dfrac{2}{3}\right) \cdot \left(-\dfrac{9}{4}\right) = +\dfrac{18}{12} = \dfrac{3}{2}" />
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Productos en la recta: el factor negativo lleva el resultado al otro lado del 0" min={-3} max={4} tick={0.5} every={2} height={300} y={170}>
                    {(line) => {
                      const steps = [
                        { from: 5 / 6, to: -1 / 4, start: "5/6", end: "−1/4", op: "· (−3/10)", color: INK.red, below: false },
                        { from: 5 / 9, to: 10 / 3, start: "5/9", end: "10/3", op: "· 6", color: C.curve, below: true },
                        { from: -9 / 4, to: 3 / 2, start: "−9/4", end: "3/2", op: "· (−2/3)", color: C.tangent, below: false },
                      ];
                      return (
                        <g pointerEvents="none">
                          {steps.map((st, i) =>
                            i < beat ? (
                              <g key={i} opacity={0.25}>
                                <Jump line={line} from={st.from} to={st.to} color={st.color} below={st.below} lift={i === 2 ? 1.2 : 1} />
                              </g>
                            ) : i === beat ? (
                              <g key={i}>
                                <Mark line={line} at={st.from} label={st.start} color={C.ink} />
                                <Jump line={line} from={st.from} to={st.to} label={st.op} color={st.color} below={st.below} lift={i === 2 ? 1.2 : 1} />
                                <Mark line={line} at={st.to} label={st.end} color={st.color} above={false} />
                              </g>
                            ) : null,
                          )}
                        </g>
                      );
                    }}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        }

        const signTxt = state.sign === -1 ? "−" : "+";
        const upLeft = state.top.filter((c) => !c.gone).reduce((a, c) => a * c.p, 1);
        const downLeft = state.bottom.filter((c) => !c.gone).reduce((a, c) => a * c.p, 1);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Factores y signo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Simplifica antes de multiplicar y ajusta el signo del producto:{" "}
                  <strong>(−10/9) · (12/25)</strong>.
                </p>
                <Formula tex="\left(-\dfrac{10}{9}\right) \cdot \dfrac{12}{25} = \pm \dfrac{2 \cdot 5}{3 \cdot 3} \cdot \dfrac{2 \cdot 2 \cdot 3}{5 \cdot 5}" />
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                  <button type="button" onClick={() => setState(INITIAL)}>
                    Reiniciar fichas
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir signo y tachar factores en (−10/9) · (12/25)">
                  <g pointerEvents="none">
                    <line x1={62} y1={156} x2={166} y2={156} stroke={C.ink} strokeWidth={2} />
                    <line x1={214} y1={156} x2={362} y2={156} stroke={C.ink} strokeWidth={2} />
                    <text x={190} y={163} textAnchor="middle" fontSize={26} fill={C.ink}>
                      ·
                    </text>
                    <text x={392} y={163} textAnchor="middle" fontSize={22} fill={C.ink}>
                      =
                    </text>
                    <text x={438} y={142} textAnchor="middle" fontSize={18} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {signTxt} {upLeft}
                    </text>
                    <line x1={418} y1={156} x2={460} y2={156} stroke={solved ? C.tangent : C.ink} strokeWidth={1.8} />
                    <text x={438} y={180} textAnchor="middle" fontSize={18} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {downLeft}
                    </text>
                    <text x={32} y={114} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Signo
                    </text>
                  </g>

                  <g data-notebook-interactive="true">
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={`Signo del producto: ${signTxt}`}
                      aria-pressed={state.sign === -1}
                      style={{ cursor: "pointer" }}
                      onClick={() => setState((s) => toggleProductSign(s))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setState((s) => toggleProductSign(s));
                        }
                      }}
                    >
                      <circle
                        cx={32}
                        cy={156}
                        r={20}
                        fill={state.sign === -1 ? `${INK.red}28` : `${C.curve}22`}
                        stroke={state.sign === -1 ? INK.red : C.curve}
                        strokeWidth={2}
                      />
                      <text x={32} y={163} textAnchor="middle" fontSize={24} fontWeight={700} fill={state.sign === -1 ? INK.red : C.curve} pointerEvents="none">
                        {signTxt}
                      </text>
                    </g>

                    {state.top.map((c, i) => {
                      const col = chipColor(c.p);
                      const sel = state.sel === i;
                      const x = xsTop[i]!;
                      return (
                        <g
                          key={`t${i}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Arriba ${c.p}`}
                          aria-pressed={sel}
                          opacity={c.gone ? 0.25 : 1}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          onClick={() => setState((s) => pickTopFactor(s, i))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickTopFactor(s, i));
                            }
                          }}
                        >
                          <circle cx={x} cy={112} r={19} fill={sel ? `${col}77` : `${col}26`} stroke={col} strokeWidth={sel ? 3 : 1.7} />
                          <text x={x} y={118} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink} pointerEvents="none">
                            {c.p}
                          </text>
                          {c.gone && <line x1={x - 16} y1={128} x2={x + 16} y2={96} stroke={C.ink} strokeWidth={2} pointerEvents="none" />}
                        </g>
                      );
                    })}

                    {state.bottom.map((c, j) => {
                      const col = chipColor(c.p);
                      const x = xsBot[j]!;
                      return (
                        <g
                          key={`b${j}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Abajo ${c.p}`}
                          opacity={c.gone ? 0.25 : 1}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          onClick={() => setState((s) => pickBottomFactor(s, j))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickBottomFactor(s, j));
                            }
                          }}
                        >
                          <circle cx={x} cy={200} r={19} fill={`${col}26`} stroke={col} strokeWidth={1.7} />
                          <text x={x} y={206} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink} pointerEvents="none">
                            {c.p}
                          </text>
                          {c.gone && <line x1={x - 16} y1={216} x2={x + 16} y2={184} stroke={C.ink} strokeWidth={2} pointerEvents="none" />}
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
