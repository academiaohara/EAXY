"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { gcd, natTex } from "../naturales-1eso/shared";
import { FracText } from "../eso2/frac";

/** Formato decimal español breve de n/d (exacto o periódico). */
function decimalPreview(n: number, d: number): string {
  const whole = Math.floor(n / d);
  let rem = n % d;
  if (rem === 0) return String(whole);
  const digits: number[] = [];
  const seen = new Map<number, number>();
  let repeatAt = -1;
  while (rem !== 0 && digits.length < 12) {
    if (seen.has(rem)) {
      repeatAt = seen.get(rem)!;
      break;
    }
    seen.set(rem, digits.length);
    rem *= 10;
    digits.push(Math.floor(rem / d));
    rem %= d;
  }
  if (repeatAt === -1 && rem === 0) return `${whole},${digits.join("")}`;
  return `${whole},${digits.slice(0, 5).join("")}…`;
}

const BAR_X = 48;
const BAR_W = 264;
const MIN_DEN = 2;
const MAX_DEN = 12;

type State = { n1: number; d1: number; n2: number; d2: number; checked: boolean };
const INITIAL: State = { n1: 2, d1: 5, n2: 2, d2: 5, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d1 = Math.round(num(s.d1, INITIAL.d1, MIN_DEN, MAX_DEN));
  const d2 = Math.round(num(s.d2, INITIAL.d2, MIN_DEN, MAX_DEN));
  return {
    d1,
    n1: Math.round(num(s.n1, INITIAL.n1, 1, d1)),
    d2,
    n2: Math.round(num(s.n2, INITIAL.n2, 1, d2)),
    checked: s.checked === true,
  };
};

/**
 * Reto: construir la fracción generatriz irreducible de dos periódicos mixtos:
 * 0,8333… = (83 − 8)/90 = 75/90 = 5/6 y 0,08333… = (83 − 8)/900 = 75/900 = 1/12.
 */
export function checkMixedGenerating(n1: number, d1: number, n2: number, d2: number) {
  if (n1 * 6 !== d1 * 5) {
    return {
      ok: false,
      message: `La primera barra marca ${n1}/${d1} (= ${decimalPreview(n1, d1)}). Para 0,8333… (anteperiodo 8, periodo 3), (83 − 8)/90 = 75/90 = 5/6.`,
    };
  }
  if (gcd(n1, d1) !== 1) {
    return {
      ok: false,
      message: `La primera barra vale ${n1}/${d1} = 0,8333…, pero aún se puede simplificar entre ${gcd(n1, d1)} hasta la irreducible 5/6.`,
    };
  }
  if (n2 * 12 !== d2 * 1) {
    return {
      ok: false,
      message: `La segunda barra marca ${n2}/${d2} (= ${decimalPreview(n2, d2)}). Para 0,08333… (dos cifras antes del periodo 3), (83 − 8)/900 = 75/900 = 1/12.`,
    };
  }
  if (gcd(n2, d2) !== 1) {
    return {
      ok: false,
      message: `La segunda barra equivale a ${n2}/${d2}, pero falta simplificarla a la irreducible 1/12.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 0,8333… = 5/6 y 0,08333… = 1/12.",
  };
}

export default function A11PeriodicosMixtos() {
  const [state, setState] = useNotebookState("n4a-11", INITIAL, validate);
  const result = state.checked ? checkMixedGenerating(state.n1, state.d1, state.n2, state.d2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Periódicos mixtos: dos multiplicaciones",
      beats: 3,
      tutor: {
        say: ["Con a cifras en el anteperiodo y p en el periodo, multiplica por 10ᵃ⁺ᵖ y por 10ᵃ para que coincida la cola."],
        doubts: [
          {
            id: "dos-mult",
            label: "¿Por qué hace falta multiplicar dos veces?",
            message: "La primera multiplicación pasa un periodo completo; la segunda coloca la coma justo delante del periodo para poder cancelar la cola.",
          },
        ],
      },
    },
    {
      title: "El atajo para mixtos",
      beats: 3,
      tutor: {
        say: ["Numerador: cifras hasta el final del periodo menos cifras antes del periodo. Denominador: tantos 9 como cifras del periodo y tantos 0 como del anteperiodo."],
        doubts: [
          {
            id: "cero-delante",
            label: "¿Cuenta el cero en 0,0555…?",
            message: "Sí: es 1 cifra del anteperiodo, así que aporta un 0 en el denominador (90). Numerador 5 − 0 = 5 → 5/90 = 1/18.",
          },
        ],
      },
    },
    {
      title: "Racionales: los que admiten fracción",
      beats: 3,
      tutor: {
        say: ["Son racionales exactamente los números con desarrollo decimal exacto o periódico."],
        doubts: [
          {
            id: "patron-no-periodico",
            label: "¿Por qué 3,101001000… no es racional si sigue una regla?",
            message: "Aunque tenga un patrón, no se repite siempre el mismo bloque fijo: no es periódico ni tiene fracción.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba",
      done: solved,
      tutor: {
        say: ["Construye las fracciones generatrices irreducibles de 0,8333… y de 0,08333… en las dos barras."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "0,8333… = (83 − 8)/90 = 75/90 = 5/6. Y 0,08333… es diez veces menor: 75/900 = 1/12.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-11"
      title="Periódicos mixtos y números racionales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · de mixto a puro">Periódicos mixtos: dos multiplicaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>N = 1,23434…</strong> hay <strong>a = 1</strong> cifra sin repetir (2) y un periodo de <strong>p = 2</strong> cifras (34):
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={`\\text{Por } 10^{1+2}: \\quad ${natTex(1000)}N = ${natTex(1234)}{,}3434\\dots`} />
                    <Formula tex="\text{Por } 10^1: \quad 10N = 12{,}3434\dots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={`990N = ${natTex(1234)} - 12 = ${natTex(1222)} \\;\Rightarrow\\; N = \\dfrac{611}{495}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta vertical 1 000N menos 10N para cancelar la cola 3434…">
                    <text x={50} y={64} fontSize={14} fill={C.muted}>
                      Dejar el periodo justo tras la coma en ambas filas:
                    </text>
                    <text x={136} y={116} textAnchor="end" fontSize={18} fill={C.point}>
                      1 000N =
                    </text>
                    <text x={208} y={116} textAnchor="end" fontSize={20} fill={C.ink}>
                      1 234,
                    </text>
                    <text x={213} y={116} fontSize={20} fill={beat >= 2 ? INK.red : C.point}>
                      3434…
                    </text>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <text x={136} y={156} textAnchor="end" fontSize={18} fill={C.point}>
                          − 10N =
                        </text>
                        <text x={208} y={156} textAnchor="end" fontSize={20} fill={C.ink}>
                          12,
                        </text>
                        <text x={213} y={156} fontSize={20} fill={beat >= 2 ? INK.red : C.point}>
                          3434…
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <line x1={52} y1={172} x2={346} y2={172} stroke={C.ink} strokeWidth={1.8} />
                        <line x1={211} y1={110} x2={288} y2={110} stroke={INK.red} strokeWidth={1.8} />
                        <line x1={211} y1={150} x2={288} y2={150} stroke={INK.red} strokeWidth={1.8} />
                        <text x={136} y={206} textAnchor="end" fontSize={18} fontWeight={600} fill={C.tangent}>
                          990N =
                        </text>
                        <text x={208} y={206} textAnchor="end" fontSize={20} fontWeight={600} fill={C.tangent}>
                          1 222,
                        </text>
                        <text x={214} y={206} fontSize={20} fill={C.muted}>
                          0000…
                        </text>
                        <text x={240} y={258} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                          N = 1 222 / 990 = 611 / 495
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
              <PageHeading eyebrow="Explicar · nueves y ceros">El atajo para mixtos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con <strong>a</strong> cifras en el anteperiodo y <strong>p</strong> en el periodo:
                  </p>
                  <Note tone="purple">
                    <strong>Denominador:</strong> p nueves seguidos de a ceros. <br />
                    <strong>Numerador:</strong> cifras hasta el fin del periodo − cifras anteriores al periodo.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2{,}1\overline{3} = \dfrac{213 - 21}{90} = \dfrac{192}{90} = \dfrac{32}{15}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="0{,}13\overline{5} = \dfrac{135 - 13}{900} = \dfrac{61}{450} \qquad 0{,}0\overline{5} = \dfrac{5 - 0}{90} = \dfrac{1}{18}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición de 2,1333… en parte entera, anteperiodo y periodo">
                    <text x={240} y={48} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Anatomía del atajo en 2,1333…:
                    </text>

                    <g pointerEvents="none">
                      <rect x={82} y={70} width={86} height={54} rx={8} fill="#f8fafc" stroke={C.muted} strokeWidth={1.5} />
                      <text x={125} y={96} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                        2
                      </text>
                      <text x={125} y={115} textAnchor="middle" fontSize={11} fill={C.muted}>
                        entera
                      </text>

                      <text x={179} y={102} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.ink}>
                        ,
                      </text>

                      <rect x={192} y={70} width={96} height={54} rx={8} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.5} />
                      <text x={240} y={96} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.curve}>
                        1
                      </text>
                      <text x={240} y={115} textAnchor="middle" fontSize={11} fill={C.curve}>
                        anteperiodo (a=1)
                      </text>

                      <rect x={300} y={70} width={98} height={54} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.5} />
                      <text x={349} y={96} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.point}>
                        333…
                      </text>
                      <text x={349} y={115} textAnchor="middle" fontSize={11} fill={C.point}>
                        periodo (p=1)
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <text x={240} y={168} textAnchor="middle" fontSize={16} fill={C.ink}>
                          Numerador: <tspan fontWeight={600}>213 − 21 = 192</tspan>
                        </text>
                        <text x={240} y={198} textAnchor="middle" fontSize={16} fill={C.ink}>
                          Denominador: <tspan fontWeight={600} fill={C.point}>9</tspan><tspan fontWeight={600} fill={C.curve}>0</tspan> (un 9 por el periodo, un 0 por el anteperiodo)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={92} y={224} width={296} height={46} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={253} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                          192 / 90 = 32 / 15 (= 2,1333…)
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
              <PageHeading eyebrow="Explicar · racionales frente a no racionales">Racionales: los que admiten fracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un número es <strong>racional</strong> si puede escribirse como fracción de enteros. Son exactamente los de desarrollo decimal <strong>exacto o periódico</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      <strong>Racionales:</strong> 0,25 · 1,333… · 2,1666… · y cualquier decimal que termine, como 3,1416 (= 3 1416 / 10 000).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <strong>No racionales (irracionales):</strong> infinitas cifras <strong>sin periodo</strong>, como 3,1010010001… o π = 3,14159265…
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre números decimales racionales y no racionales">
                    <g pointerEvents="none">
                      <rect x={36} y={40} width={408} height={110} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.6} />
                      <text x={54} y={66} fontSize={15} fontWeight={600} fill={C.tangent}>
                        Racionales (tienen fracción generatriz)
                      </text>
                      <text x={54} y={92} fontSize={14} fill={C.ink}>
                        • Exactos: 5,983 = 5 983 / 1 000 · 3,1416 = 3 1416 / 10 000
                      </text>
                      <text x={54} y={118} fontSize={14} fill={C.ink}>
                        • Periódicos: 6,7878… = 224/33 · 0,00444… = 2/450 = 1/225
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={36} y={170} width={408} height={116} rx={8} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={54} y={196} fontSize={15} fontWeight={600} fill={INK.red}>
                          No racionales (infinitas cifras sin bloque repetido)
                        </text>
                        <text x={54} y={224} fontSize={14} fill={C.ink}>
                          • 3,101001000100001… (cada vez un cero más: no es periódico)
                        </text>
                        {beat >= 2 && (
                          <text x={54} y={252} fontSize={14} fill={C.ink}>
                            • π = 3,14159265359… (su aproximación 3,1416 sí es racional, π no)
                          </text>
                        )}
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const renderBuilder = (
          idx: 1 | 2,
          titleLabel: string,
          n: number,
          d: number,
          baseY: number,
          color: string,
        ) => {
          const pw = BAR_W / d;
          const handleX = BAR_X + (n / d) * BAR_W;
          const updateN = (nextN: number) =>
            setState((s) =>
              idx === 1
                ? { ...s, n1: Math.max(1, Math.min(s.d1, nextN)), checked: false }
                : { ...s, n2: Math.max(1, Math.min(s.d2, nextN)), checked: false },
            );
          const updateD = (delta: number) =>
            setState((s) => {
              const curD = idx === 1 ? s.d1 : s.d2;
              const curN = idx === 1 ? s.n1 : s.n2;
              const nextD = Math.max(MIN_DEN, Math.min(MAX_DEN, curD + delta));
              const nextN = Math.min(curN, nextD);
              return idx === 1
                ? { ...s, d1: nextD, n1: nextN, checked: false }
                : { ...s, d2: nextD, n2: nextN, checked: false };
            });

          return (
            <g>
              <text x={BAR_X} y={baseY - 14} fontSize={13} fill={C.ink} pointerEvents="none">
                {titleLabel}
              </text>
              {Array.from({ length: d }, (_, k) => {
                const on = k < n;
                return (
                  <rect
                    key={k}
                    x={BAR_X + k * pw}
                    y={baseY}
                    width={pw}
                    height={36}
                    fill={on ? `${color}45` : "#ffffff"}
                    stroke={color}
                    strokeWidth={1.1}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={() => updateN(k + 1)}
                  />
                );
              })}
              <rect x={BAR_X} y={baseY} width={BAR_W} height={36} fill="none" stroke={color} strokeWidth={2} pointerEvents="none" />

              <g
                role="button"
                tabIndex={0}
                aria-label={`Menos partes en barra ${idx}`}
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={() => updateD(-1)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    updateD(-1);
                  }
                }}
              >
                <rect x={BAR_X} y={baseY + 46} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                <text x={BAR_X + 14} y={baseY + 62} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                  −
                </text>
              </g>
              <text x={BAR_X + 78} y={baseY + 62} textAnchor="middle" fontSize={12} fill={C.muted} pointerEvents="none">
                {d} partes
              </text>
              <g
                role="button"
                tabIndex={0}
                aria-label={`Más partes en barra ${idx}`}
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={() => updateD(1)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    updateD(1);
                  }
                }}
              >
                <rect x={BAR_X + 128} y={baseY + 46} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                <text x={BAR_X + 142} y={baseY + 62} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                  +
                </text>
              </g>

              <g pointerEvents="none">
                <FracText x={354} y={baseY + 18} n={n} d={d} size={17} color={color} />
                <text x={420} y={baseY + 23} textAnchor="middle" fontSize={13} fill={C.ink}>
                  = {decimalPreview(n, d)}
                </text>
              </g>

              <DraggablePoint
                x={handleX}
                y={baseY + 18}
                label={`Numerador de la barra ${idx}`}
                color={color}
                step={pw}
                onMove={(mx) => updateN(Math.round(((mx - BAR_X) / BAR_W) * d))}
              />
            </g>
          );
        };

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Fracciones generatrices de periódicos mixtos</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la <strong>fracción generatriz irreducible</strong> de cada periódico mixto partiendo cada barra con <strong>−</strong> y <strong>+</strong>:
                </p>
                <p>
                  1. Periódico mixto: <strong>0,8333…</strong>
                </p>
                <p>
                  2. Con un cero delante del periodo: <strong>0,08333…</strong>
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: fracciones generatrices irreducibles de 0,8333… y 0,08333…"
                >
                  {renderBuilder(1, "1. Mixto 0,8333… (anteperiodo 8, periodo 3)", state.n1, state.d1, 64, solved ? C.tangent : C.point)}
                  {renderBuilder(2, "2. Mixto 0,08333… (cero delante del periodo)", state.n2, state.d2, 200, solved ? C.tangent : C.curve)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
