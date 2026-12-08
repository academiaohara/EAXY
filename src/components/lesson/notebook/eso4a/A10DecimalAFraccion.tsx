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
const MIN_D1 = 2;
const MAX_D1 = 10;
const MIN_D2 = 2;
const MAX_D2 = 12;

type State = { n1: number; d1: number; n2: number; d2: number; checked: boolean };
const INITIAL: State = { n1: 3, d1: 4, n2: 1, d2: 4, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d1 = Math.round(num(s.d1, INITIAL.d1, MIN_D1, MAX_D1));
  const d2 = Math.round(num(s.d2, INITIAL.d2, MIN_D2, MAX_D2));
  return {
    d1,
    n1: Math.round(num(s.n1, INITIAL.n1, 1, 2 * d1)),
    d2,
    n2: Math.round(num(s.n2, INITIAL.n2, 1, d2)),
    checked: s.checked === true,
  };
};

/**
 * Reto: construir la fracción generatriz irreducible de 1,4 (= 7/5)
 * y la de 0,2727… (= 3/11).
 */
export function checkExactAndPure(n1: number, d1: number, n2: number, d2: number) {
  if (n1 * 5 !== d1 * 7) {
    return {
      ok: false,
      message: `La primera barra marca ${n1}/${d1} (= ${decimalPreview(n1, d1)}). Para 1,4 escribe 14/10 y simplifica hasta 7/5.`,
    };
  }
  if (gcd(n1, d1) !== 1) {
    return {
      ok: false,
      message: `La primera barra vale ${n1}/${d1} = 1,4, pero aún se puede simplificar: divide entre ${gcd(n1, d1)} hasta la irreducible 7/5.`,
    };
  }
  if (n2 * 11 !== d2 * 3) {
    return {
      ok: false,
      message: `La segunda barra marca ${n2}/${d2} (= ${decimalPreview(n2, d2)}). Para 0,2727… (periodo 27 de dos cifras), 100N − N = 27 da 27/99 = 3/11.`,
    };
  }
  if (gcd(n2, d2) !== 1) {
    return {
      ok: false,
      message: `La segunda barra equivale a ${n2}/${d2}, pero falta simplificarla a la irreducible 3/11.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 1,4 = 7/5 (de 14/10) y 0,2727… = 3/11 (de 27/99).",
  };
}

export default function A10DecimalAFraccion() {
  const [state, setState] = useNotebookState("n4a-10", INITIAL, validate);
  const result = state.checked ? checkExactAndPure(state.n1, state.d1, state.n2, state.d2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Decimales exactos: basta leerlos",
      beats: 3,
      tutor: {
        say: ["El numerador lleva todas las cifras sin la coma y el denominador es 1 seguido de tantos ceros como cifras decimales."],
        doubts: [
          {
            id: "ceros-exacto",
            label: "¿Por qué 0,036 lleva 1 000?",
            message: "Porque tiene tres cifras decimales (0, 3 y 6): 0,036 = 36 / 1 000 = 9 / 250.",
          },
        ],
      },
    },
    {
      title: "Periódicos puros: restar para cancelar la cola",
      beats: 3,
      tutor: {
        say: ["Si el periodo tiene p cifras, multiplica por 10ᵖ para correr un periodo completo y resta N para cancelar la cola."],
        doubts: [
          {
            id: "por-que-100",
            label: "¿Por qué en 3,8484… multiplico por 100?",
            message: "El periodo 84 tiene 2 cifras, así que 10² = 100 desplaza la coma un periodo completo y deja la misma cola.",
          },
        ],
      },
    },
    {
      title: "Atajo de los nueves y el caso 0,999…",
      beats: 3,
      tutor: {
        say: ["Cada cifra del periodo aporta un 9 al denominador: 9, 99, 999… y luego se simplifica."],
        doubts: [
          {
            id: "periodo-9",
            label: "¿De verdad 0,999… vale 1?",
            message: "Sí: 10N − N = 9 ⇒ 9N = 9 ⇒ N = 9/9 = 1. Son dos escrituras del mismo número.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba",
      done: solved,
      tutor: {
        say: ["Construye en la primera barra la fracción irreducible de 1,4 (en dos unidades) y en la segunda la de 0,2727…"],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "1,4 = 14/10 = 7/5 (divide cada unidad en 5 partes y marca 7). Para 0,2727…, 27/99 = 3/11.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-10"
      title="De decimal a fracción: exactos y periódicos puros"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · decimales exactos">Decimales exactos: basta leerlos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El numerador son <strong>todas las cifras sin la coma</strong> y el denominador es <strong>1 seguido de tantos ceros como decimales</strong>. Después se simplifica:
                  </p>
                  <Formula tex="1{,}4 = \dfrac{14}{10} = \dfrac{7}{5}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex={`7{,}395 = \\dfrac{${natTex(7395)}}{${natTex(1000)}} = \\dfrac{${natTex(1479)}}{200}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={`0{,}008 = \\dfrac{8}{${natTex(1000)}} = \\dfrac{1}{125} \\qquad 0{,}036 = \\dfrac{36}{${natTex(1000)}} = \\dfrac{9}{250}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla posicional para transformar 7,395 en 7 395 / 1 000 = 1 479 / 200">
                    <text x={50} y={48} fontSize={14} fill={C.muted}>
                      Lectura posicional de 7,395:
                    </text>
                    {["U", "d", "c", "m"].map((col, i) => (
                      <g key={col} pointerEvents="none">
                        <rect x={68 + i * 86} y={66} width={74} height={68} rx={8} fill={i === 0 ? "#f8fafc" : `${C.curve}12`} stroke={i === 0 ? C.muted : C.curve} strokeWidth={1.4} />
                        <text x={105 + i * 86} y={88} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {col}
                        </text>
                        <text x={105 + i * 86} y={118} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.ink}>
                          {["7", "3", "9", "5"][i]}
                        </text>
                      </g>
                    ))}
                    <text x={148} y={120} fontSize={26} fontWeight={700} fill={C.curve}>
                      ,
                    </text>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <path d="M154,144 H400" stroke={C.curve} strokeWidth={1.6} />
                        <text x={277} y={164} textAnchor="middle" fontSize={13} fill={C.curve}>
                          3 cifras decimales → 3 ceros (milésimas)
                        </text>
                        <text x={240} y={206} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.ink}>
                          7,395 = 7 395 / 1 000
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={110} y={228} width={260} height={46} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={240} y={257} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                          Simplificando (÷ 5): 1 479 / 200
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
              <PageHeading eyebrow="Explicar · método algebraico">Periódicos puros: restar para cancelar la cola</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si el periodo tiene <strong>p</strong> cifras, multiplicamos por <strong>10ᵖ</strong> para que la cola decimal coincida exactamente con la de N:
                  </p>
                  <Formula tex="N = 3{,}8484\dots \quad (p = 2 \Rightarrow \text{por } 10^2 = 100)" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="100N = 384{,}8484\dots \qquad N = 3{,}8484\dots" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="99N = 384 - 3 = 381 \;\Rightarrow\; N = \dfrac{381}{99} = \dfrac{127}{33}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta vertical 100N menos N para obtener 99N = 381">
                    <text x={50} y={66} fontSize={14} fill={C.muted}>
                      Resta para eliminar las infinitas cifras:
                    </text>
                    <text x={130} y={118} textAnchor="end" fontSize={18} fill={C.curve}>
                      100N =
                    </text>
                    <text x={200} y={118} textAnchor="end" fontSize={20} fill={C.ink}>
                      384,
                    </text>
                    <text x={205} y={118} fontSize={20} fill={beat >= 2 ? INK.red : C.curve}>
                      8484…
                    </text>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <text x={130} y={158} textAnchor="end" fontSize={18} fill={C.curve}>
                          − N =
                        </text>
                        <text x={200} y={158} textAnchor="end" fontSize={20} fill={C.ink}>
                          3,
                        </text>
                        <text x={205} y={158} fontSize={20} fill={beat >= 2 ? INK.red : C.curve}>
                          8484…
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <line x1={52} y1={174} x2={340} y2={174} stroke={C.ink} strokeWidth={1.8} />
                        <line x1={203} y1={112} x2={278} y2={112} stroke={INK.red} strokeWidth={1.8} />
                        <line x1={203} y1={152} x2={278} y2={152} stroke={INK.red} strokeWidth={1.8} />
                        <text x={130} y={208} textAnchor="end" fontSize={18} fontWeight={600} fill={C.tangent}>
                          99N =
                        </text>
                        <text x={200} y={208} textAnchor="end" fontSize={20} fontWeight={600} fill={C.tangent}>
                          381,
                        </text>
                        <text x={206} y={208} fontSize={20} fill={C.muted}>
                          0000…
                        </text>
                        <text x={240} y={260} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                          N = 381/99 = 127/33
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
              <PageHeading eyebrow="Explicar · atajo de los nueves">Atajo para puros y el caso 0,999…</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un periódico puro sin parte entera es el <strong>periodo sobre tantos nueves como cifras tiene</strong>:
                  </p>
                  <Formula tex="0{,}\overline{27} = \dfrac{27}{99} = \dfrac{3}{11} \qquad 0{,}\overline{123} = \dfrac{123}{999} = \dfrac{41}{333}" />
                  <Reveal at={1} beat={beat}>
                    <p>Con parte entera, se resta esa parte entera al formar el numerador:</p>
                    <Formula tex="5{,}\overline{8} = \dfrac{58 - 5}{9} = \dfrac{53}{9} \qquad 6{,}\overline{78} = \dfrac{678 - 6}{99} = \dfrac{224}{33}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Con periodo 9: <strong>0,999… = 9/9 = 1</strong>. Coincide exactamente con 1.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Relación entre cifras del periodo y nueves en el denominador">
                    <g pointerEvents="none">
                      <rect x={40} y={42} width={400} height={54} rx={8} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.5} />
                      <text x={60} y={74} fontSize={15} fill={C.ink}>
                        1 cifra en periodo → <tspan fontWeight={600} fill={C.curve}>9</tspan> · ej. 5,888… = 53/9
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={40} y={110} width={400} height={54} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.5} />
                        <text x={60} y={142} fontSize={15} fill={C.ink}>
                          2 cifras en periodo → <tspan fontWeight={600} fill={C.point}>99</tspan> · ej. 0,2727… = 27/99 = 3/11
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={40} y={178} width={400} height={54} rx={8} fill={`${C.tangent}16`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={60} y={210} fontSize={15} fill={C.ink}>
                          3 cifras en periodo → <tspan fontWeight={600} fill={C.tangent}>999</tspan> · ej. 0,123123… = 123/999
                        </text>
                        <text x={240} y={272} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          Caso límite: 0,999… = 9/9 = 1 (sin hueco entre ellos)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const unitW = BAR_W / 2;
        const pw1 = unitW / state.d1;
        const handleX1 = BAR_X + (state.n1 / state.d1) * unitW;
        const totalParts1 = 2 * state.d1;

        const pw2 = BAR_W / state.d2;
        const handleX2 = BAR_X + (state.n2 / state.d2) * BAR_W;

        const updateN1 = (next: number) =>
          setState((s) => ({ ...s, n1: Math.max(1, Math.min(2 * s.d1, next)), checked: false }));
        const updateD1 = (delta: number) =>
          setState((s) => {
            const nextD = Math.max(MIN_D1, Math.min(MAX_D1, s.d1 + delta));
            return { ...s, d1: nextD, n1: Math.min(s.n1, 2 * nextD), checked: false };
          });

        const updateN2 = (next: number) =>
          setState((s) => ({ ...s, n2: Math.max(1, Math.min(s.d2, next)), checked: false }));
        const updateD2 = (delta: number) =>
          setState((s) => {
            const nextD = Math.max(MIN_D2, Math.min(MAX_D2, s.d2 + delta));
            return { ...s, d2: nextD, n2: Math.min(s.n2, nextD), checked: false };
          });

        const col1 = solved ? C.tangent : C.point;
        const col2 = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye dos fracciones generatrices</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Construye la <strong>fracción generatriz irreducible</strong> de cada número partiendo las barras con <strong>−</strong> y <strong>+</strong> y arrastrando o pulsando las casillas:
                </p>
                <p>
                  1. Decimal exacto (barra de 2 unidades): <strong>1,4</strong>
                </p>
                <p>
                  2. Periódico puro (barra de 1 unidad): <strong>0,2727…</strong>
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
                  aria-label="Reto: construir fracciones generatrices irreducibles de 1,4 y 0,2727…"
                >
                  {/* Barra 1: 2 unidades para 1,4 = 7/5 */}
                  <text x={BAR_X} y={40} fontSize={13} fill={C.ink} pointerEvents="none">
                    1. Decimal exacto 1,4 (2 unidades: 0 a 2)
                  </text>
                  {Array.from({ length: totalParts1 }, (_, k) => {
                    const on = k < state.n1;
                    return (
                      <rect
                        key={k}
                        x={BAR_X + k * pw1}
                        y={52}
                        width={pw1}
                        height={36}
                        fill={on ? `${col1}45` : "#ffffff"}
                        stroke={col1}
                        strokeWidth={1.1}
                        data-notebook-interactive="true"
                        style={{ cursor: "pointer" }}
                        onClick={() => updateN1(k + 1)}
                      />
                    );
                  })}
                  <rect x={BAR_X} y={52} width={unitW} height={36} fill="none" stroke={col1} strokeWidth={2} pointerEvents="none" />
                  <rect x={BAR_X + unitW} y={52} width={unitW} height={36} fill="none" stroke={col1} strokeWidth={2} pointerEvents="none" />
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Menos partes por unidad en barra 1"
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={() => updateD1(-1)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        updateD1(-1);
                      }
                    }}
                  >
                    <rect x={BAR_X} y={98} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                    <text x={BAR_X + 14} y={114} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                      −
                    </text>
                  </g>
                  <text x={BAR_X + 82} y={114} textAnchor="middle" fontSize={12} fill={C.muted} pointerEvents="none">
                    {state.d1} por unidad
                  </text>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Más partes por unidad en barra 1"
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={() => updateD1(1)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        updateD1(1);
                      }
                    }}
                  >
                    <rect x={BAR_X + 136} y={98} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                    <text x={BAR_X + 150} y={114} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                      +
                    </text>
                  </g>
                  <g pointerEvents="none">
                    <FracText x={354} y={70} n={state.n1} d={state.d1} size={17} color={col1} />
                    <text x={420} y={75} textAnchor="middle" fontSize={13} fill={C.ink}>
                      = {decimalPreview(state.n1, state.d1)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={handleX1}
                    y={70}
                    label="Numerador de la barra 1"
                    color={col1}
                    step={pw1}
                    onMove={(mx) => updateN1(Math.round(((mx - BAR_X) / unitW) * state.d1))}
                  />

                  {/* Barra 2: 1 unidad para 0,2727… = 3/11 */}
                  <text x={BAR_X} y={176} fontSize={13} fill={C.ink} pointerEvents="none">
                    2. Periódico puro 0,2727… (1 unidad: 0 a 1)
                  </text>
                  {Array.from({ length: state.d2 }, (_, k) => {
                    const on = k < state.n2;
                    return (
                      <rect
                        key={k}
                        x={BAR_X + k * pw2}
                        y={188}
                        width={pw2}
                        height={36}
                        fill={on ? `${col2}45` : "#ffffff"}
                        stroke={col2}
                        strokeWidth={1.1}
                        data-notebook-interactive="true"
                        style={{ cursor: "pointer" }}
                        onClick={() => updateN2(k + 1)}
                      />
                    );
                  })}
                  <rect x={BAR_X} y={188} width={BAR_W} height={36} fill="none" stroke={col2} strokeWidth={2} pointerEvents="none" />
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Menos partes en barra 2"
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={() => updateD2(-1)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        updateD2(-1);
                      }
                    }}
                  >
                    <rect x={BAR_X} y={234} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                    <text x={BAR_X + 14} y={250} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                      −
                    </text>
                  </g>
                  <text x={BAR_X + 82} y={250} textAnchor="middle" fontSize={12} fill={C.muted} pointerEvents="none">
                    {state.d2} partes
                  </text>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Más partes en barra 2"
                    data-notebook-interactive="true"
                    style={{ cursor: "pointer" }}
                    onClick={() => updateD2(1)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        updateD2(1);
                      }
                    }}
                  >
                    <rect x={BAR_X + 136} y={234} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                    <text x={BAR_X + 150} y={250} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                      +
                    </text>
                  </g>
                  <g pointerEvents="none">
                    <FracText x={354} y={206} n={state.n2} d={state.d2} size={17} color={col2} />
                    <text x={420} y={211} textAnchor="middle" fontSize={13} fill={C.ink}>
                      = {decimalPreview(state.n2, state.d2)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={handleX2}
                    y={206}
                    label="Numerador de la barra 2"
                    color={col2}
                    step={pw2}
                    onMove={(mx) => updateN2(Math.round(((mx - BAR_X) / BAR_W) * state.d2))}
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
