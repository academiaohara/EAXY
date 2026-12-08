"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { gcd, natTex } from "../naturales-1eso/shared";
import { FracText } from "../eso2/frac";

const CINTA_SRC = "/lesson/notebook/decimales-porcentajes-3eso/cinta-metrica.png";

function CintaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 32} y={y - 10} width={64} height={20} rx={3} fill="#fef3c7" stroke={C.ink} strokeWidth={1.6} />
      {[-22, -14, -6, 2, 10, 18, 26].map((dx, i) => (
        <line key={i} x1={x + dx} y1={y - 10} x2={x + dx} y2={i % 2 === 0 ? y - 1 : y - 4} stroke={C.ink} strokeWidth={1.2} />
      ))}
    </g>
  );
}

/** Formato decimal español breve de n/d (exacto o con puntos suspensivos si es periódico). */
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

const BAR_X = 52;
const BAR_W = 280;
const MIN_DEN = 2;
const MAX_DEN = 12;

type State = { n1: number; d1: number; n2: number; d2: number; checked: boolean };
const INITIAL: State = { n1: 3, d1: 5, n2: 1, d2: 5, checked: false };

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

export function checkGeneratingFractions(n1: number, d1: number, n2: number, d2: number) {
  if (n1 * 3 !== d1 * 2) {
    return {
      ok: false,
      message: `La primera barra marca ${n1}/${d1} (= ${decimalPreview(n1, d1)}). Para 0,666… (periodo 6), 10x − x = 6 da 6/9 = 2/3.`,
    };
  }
  if (gcd(n1, d1) !== 1) {
    return {
      ok: false,
      message: `La primera barra representa ${n1}/${d1} = 0,666…, pero aún se puede simplificar: divide entre ${gcd(n1, d1)} hasta la irreducible 2/3.`,
    };
  }
  if (n2 * 6 !== d2 * 1) {
    return {
      ok: false,
      message: `La segunda barra marca ${n2}/${d2} (= ${decimalPreview(n2, d2)}). Para 0,1666… (anteperiodo 1, periodo 6), 100x − 10x = 16 − 1 = 15 → 15/90 = 1/6.`,
    };
  }
  if (gcd(n2, d2) !== 1) {
    return {
      ok: false,
      message: `La segunda barra vale ${n2}/${d2} = 0,1666…, pero falta simplificarla a la fracción irreducible 1/6.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: las fracciones generatrices irreducibles son 2/3 (= 0,666…) y 1/6 (= 0,1666…).",
  };
}

export default function T07NumerosDecimales() {
  const [state, setState] = useNotebookState("n3e-07", INITIAL, validate);
  const result = state.checked
    ? checkGeneratingFractions(state.n1, state.d1, state.n2, state.d2)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tipos de decimales y denominador",
      beats: 3,
      tutor: {
        say: ["Al dividir numerador entre denominador aparece un decimal exacto, periódico puro o periódico mixto."],
        doubts: [
          {
            id: "exacto",
            label: "¿Cómo sé si da exacto sin dividir?",
            message: "Simplifica la fracción: si el denominador solo tiene factores 2 y 5 es exacto; si aparece otro primo (3, 7…), es periódico.",
          },
        ],
      },
    },
    {
      title: "Generatriz: exactos y periódicos puros",
      beats: 3,
      tutor: {
        say: ["Multiplica por una potencia de 10 para desplazar un periodo entero y resta para cancelar las infinitas cifras."],
        doubts: [
          {
            id: "nueves",
            label: "¿Por qué salen nueves en el denominador?",
            message: "Al restar 10x − x queda 9x; si el periodo tuviera dos cifras sería 100x − x = 99x.",
          },
        ],
      },
    },
    {
      title: "Generatriz: periódicos mixtos",
      beats: 3,
      tutor: {
        say: ["Multiplica dos veces: primero hasta pasar un periodo y luego hasta dejar la coma justo antes del periodo."],
        doubts: [
          {
            id: "ceros",
            label: "¿De dónde sale el 90 en 0,2333…?",
            message: "100x − 10x = 90x: un 9 por la cifra periódica y un 0 por la cifra del anteperiodo.",
          },
        ],
      },
    },
    {
      title: "Reto: construye dos fracciones generatrices",
      done: solved,
      tutor: {
        say: ["Parte cada barra en los trozos del denominador y ajusta las partes coloreadas hasta obtener la fracción irreducible."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "0,666… = 6/9 → simplifica entre 3 (2/3). Para 0,1666…, 90x = 16 − 1 = 15 → simplifica entre 15.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-07"
      title="Números decimales y fracción generatriz"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · clasificación racional">Tipos de decimales y denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al dividir el numerador entre el denominador de una <strong>fracción irreducible</strong> surgen tres casos racionales:
                  </p>
                  <Formula tex="\dfrac{3}{8} = 0{,}375 \quad (\text{exacto})" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{11}{3} = 3{,}666\dots = 3{,}\widehat{6} \quad (\text{periódico puro})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{7}{30} = 0{,}2333\dots = 0{,}2\widehat{3} \quad (\text{periódico mixto})" />
                    <Note tone="blue">
                      Denominador solo con factores <strong>2 y 5</strong> → exacto. Otro factor → periódico. (√2 y π no tienen periodo: no son racionales.)
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factores primos del denominador en exactos, periódicos puros y mixtos">
                    <Sketch
                      src={CINTA_SRC}
                      x={414}
                      y={42}
                      w={68}
                      h={26}
                      fallback={<CintaFallback x={414} y={42} />}
                    />
                    <g>
                      <rect x={36} y={64} width={408} height={60} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                      <text x={54} y={90} fontSize={15} fontWeight={600} fill={C.tangent}>
                        3/8 = 0,375 (exacto)
                      </text>
                      <text x={54} y={112} fontSize={13} fill={C.ink}>
                        Denominador 8 = 2 · 2 · 2 (solo 2 y 5)
                      </text>
                    </g>
                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={142} width={408} height={60} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={54} y={168} fontSize={15} fontWeight={600} fill={C.curve}>
                          11/3 = 3,666… (periódico puro)
                        </text>
                        <text x={54} y={190} fontSize={13} fill={C.ink}>
                          Denominador 3 (sin factores 2 ni 5)
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={36} y={220} width={408} height={60} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={54} y={246} fontSize={15} fontWeight={600} fill={C.point}>
                          7/30 = 0,2333… (periódico mixto)
                        </text>
                        <text x={54} y={268} fontSize={13} fill={C.ink}>
                          Denominador 30 = 2 · 3 · 5 (mezcla 2, 5 y otro factor)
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
              <PageHeading eyebrow="Explicar · de decimal a fracción">Generatriz: exactos y periódicos puros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si el decimal es <strong>exacto</strong>, ponemos el número sin coma partido por 1 seguido de tantos ceros como decimales:
                  </p>
                  <Formula tex={`0{,}375 = \\dfrac{375}{${natTex(1000)}} = \\dfrac{3}{8}`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si es <strong>periódico puro</strong> (x = 1,666…), multiplicamos por 10 para correr el periodo:
                    </p>
                    <Formula tex="10x = 16{,}666\dots \quad\text{y}\quad x = 1{,}666\dots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="10x - x = 15 \;\Rightarrow\; 9x = 15 \;\Rightarrow\; x = \dfrac{15}{9} = \dfrac{5}{3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta vertical 10x menos x para cancelar la cola periódica">
                    <text x={50} y={70} fontSize={14} fill={C.muted}>
                      Resta para eliminar la cola infinita:
                    </text>
                    <text x={110} y={120} textAnchor="end" fontSize={18} fill={C.curve}>
                      10x =
                    </text>
                    <text x={175} y={120} textAnchor="end" fontSize={20} fill={C.ink}>
                      16,
                    </text>
                    <text x={180} y={120} fontSize={20} fill={beat >= 2 ? INK.red : C.curve}>
                      6666…
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={110} y={158} textAnchor="end" fontSize={18} fill={C.curve}>
                          − x =
                        </text>
                        <text x={175} y={158} textAnchor="end" fontSize={20} fill={C.ink}>
                          1,
                        </text>
                        <text x={180} y={158} fontSize={20} fill={beat >= 2 ? INK.red : C.curve}>
                          6666…
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={52} y1={174} x2={340} y2={174} stroke={C.ink} strokeWidth={1.8} />
                        <line x1={178} y1={114} x2={256} y2={114} stroke={INK.red} strokeWidth={1.8} />
                        <line x1={178} y1={152} x2={256} y2={152} stroke={INK.red} strokeWidth={1.8} />
                        <text x={110} y={208} textAnchor="end" fontSize={18} fontWeight={600} fill={C.tangent}>
                          9x =
                        </text>
                        <text x={175} y={208} textAnchor="end" fontSize={20} fontWeight={600} fill={C.tangent}>
                          15,
                        </text>
                        <text x={182} y={208} fontSize={20} fill={C.muted}>
                          0000…
                        </text>
                        <text x={240} y={260} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                          x = 15/9 = 5/3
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
              <PageHeading eyebrow="Explicar · anteperiodo + periodo">Generatriz: periódicos mixtos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>x = 0,2333…</strong> hay <strong>1 cifra</strong> en el anteperiodo (2) y <strong>1 cifra</strong> en el periodo (3).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>Multiplicamos por 100 (pasa el primer periodo) y por 10 (deja la coma antes del periodo):</p>
                    <Formula tex="100x = 23{,}333\dots \qquad 10x = 2{,}333\dots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="90x = 23 - 2 = 21 \;\Rightarrow\; x = \dfrac{21}{90} = \dfrac{7}{30}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta vertical 100x menos 10x para hallar 21/90 = 7/30">
                    <text x={50} y={66} fontSize={14} fill={C.muted}>
                      Alinear el periodo detrás de la coma:
                    </text>
                    <text x={122} y={118} textAnchor="end" fontSize={18} fill={C.point}>
                      100x =
                    </text>
                    <text x={188} y={118} textAnchor="end" fontSize={20} fill={C.ink}>
                      23,
                    </text>
                    <text x={193} y={118} fontSize={20} fill={beat >= 2 ? INK.red : C.point}>
                      3333…
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={122} y={156} textAnchor="end" fontSize={18} fill={C.point}>
                          − 10x =
                        </text>
                        <text x={188} y={156} textAnchor="end" fontSize={20} fill={C.ink}>
                          2,
                        </text>
                        <text x={193} y={156} fontSize={20} fill={beat >= 2 ? INK.red : C.point}>
                          3333…
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={52} y1={172} x2={346} y2={172} stroke={C.ink} strokeWidth={1.8} />
                        <line x1={191} y1={112} x2={266} y2={112} stroke={INK.red} strokeWidth={1.8} />
                        <line x1={191} y1={150} x2={266} y2={150} stroke={INK.red} strokeWidth={1.8} />
                        <text x={122} y={206} textAnchor="end" fontSize={18} fontWeight={600} fill={C.tangent}>
                          90x =
                        </text>
                        <text x={188} y={206} textAnchor="end" fontSize={20} fontWeight={600} fill={C.tangent}>
                          21,
                        </text>
                        <text x={195} y={206} fontSize={20} fill={C.muted}>
                          0000…
                        </text>
                        <text x={240} y={258} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                          x = 21/90 = 7/30
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const renderFractionBuilder = (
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

              {/* Partes pulsables de la barra */}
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
                    strokeWidth={1.2}
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={() => updateN(k + 1)}
                  />
                );
              })}
              <rect x={BAR_X} y={baseY} width={BAR_W} height={36} fill="none" stroke={color} strokeWidth={2} pointerEvents="none" />

              {/* Controles de partición (− / +) sobre el dibujo */}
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

              {/* Lectura viva de la fracción y su decimal */}
              <g pointerEvents="none">
                <FracText x={368} y={baseY + 18} n={n} d={d} size={17} color={color} />
                <text x={426} y={baseY + 23} textAnchor="middle" fontSize={13} fill={C.ink}>
                  = {decimalPreview(n, d)}
                </text>
              </g>

              {/* Asa arrastrable en la barra */}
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

        const col = solved ? C.tangent : C.point;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye dos fracciones generatrices</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la <strong>fracción generatriz irreducible</strong> de cada decimal partiendo la barra (con <strong>−</strong> y <strong>+</strong>) y pulsando o arrastrando las partes:
                </p>
                <p>
                  1. Decimal periódico puro: <strong>0,666…</strong>
                </p>
                <p>
                  2. Decimal periódico mixto: <strong>0,1666…</strong>
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir fracciones generatrices irreducibles de 0,666… y 0,1666…">
                  {renderFractionBuilder(1, "1. Decimal 0,666… (periódico puro)", state.n1, state.d1, 64, col)}
                  {renderFractionBuilder(2, "2. Decimal 0,1666… (periódico mixto)", state.n2, state.d2, 200, solved ? C.tangent : C.curve)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
