"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, gcd } from "../naturales-1eso/shared";
import { FracText } from "../eso2/frac";

const CALC_SRC = "/lesson/notebook/decimales-1-4esoa/calculadora.png";

function CalculadoraFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 24} width={36} height={48} rx={4} fill="#ecebfc" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 13} y={y - 19} width={26} height={11} rx={2} fill="#dbeafe" stroke={C.curve} strokeWidth={1.2} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={x - 12 + c * 9}
            y={y - 3 + r * 8}
            width={6}
            height={5}
            rx={1}
            fill="#ffffff"
            stroke={C.ink}
            strokeWidth={1}
          />
        )),
      )}
    </g>
  );
}

/** Factorización prima breve de d ≥ 2 para mostrar qué factores aparecen en el denominador. */
function primeFactorsLabel(d: number): string {
  const factors: number[] = [];
  let rem = d;
  for (let p = 2; p * p <= rem; p += 1) {
    while (rem % p === 0) {
      factors.push(p);
      rem /= p;
    }
  }
  if (rem > 1) factors.push(rem);
  return factors.join(" · ");
}

/** Clasificación del decimal de n/d tras simplificar. */
function decimalKind(n: number, d: number): "exacto" | "puro" | "mixto" {
  const g = gcd(n, d);
  let den = d / g;
  let has2or5 = false;
  while (den % 2 === 0) {
    has2or5 = true;
    den /= 2;
  }
  while (den % 5 === 0) {
    has2or5 = true;
    den /= 5;
  }
  if (den === 1) return "exacto";
  return has2or5 ? "mixto" : "puro";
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

const BAR_X = 48;
const BAR_W = 264;
const MIN_DEN = 2;
const MAX_DEN = 15;

const LINE_LEFT = 56;
const LINE_RIGHT = 424;
const LINE_MIN = 0;
const LINE_MAX = 0.5;
const LINE_STEP = 0.025;
const xAt = (v: number) => LINE_LEFT + ((v - LINE_MIN) / (LINE_MAX - LINE_MIN)) * (LINE_RIGHT - LINE_LEFT);

type State = { n: number; d: number; a: number; b: number; checked: boolean };
const INITIAL: State = { n: 2, d: 6, a: 0.1, b: 0.4, checked: false };

const snapLine = (v: number) =>
  Math.round(Math.max(LINE_MIN, Math.min(LINE_MAX, v)) / LINE_STEP) * LINE_STEP;

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d = Math.round(num(s.d, INITIAL.d, MIN_DEN, MAX_DEN));
  return {
    d,
    n: Math.round(num(s.n, INITIAL.n, 1, d)),
    a: Number(snapLine(num(s.a, INITIAL.a, LINE_MIN, LINE_MAX)).toFixed(3)),
    b: Number(snapLine(num(s.b, INITIAL.b, LINE_MIN, LINE_MAX)).toFixed(3)),
    checked: s.checked === true,
  };
};

/**
 * Reto: simplificar 27/90 hasta su irreducible (3/10, exacto porque 10 = 2 · 5)
 * y situar A = 9/40 (0,225) y B = 13/40 (0,325) en la recta [0 ; 0,5].
 */
export function checkFractionToDecimal(n: number, d: number, a: number, b: number) {
  if (n * 90 !== d * 27) {
    return {
      ok: false,
      message: `La barra marca ${n}/${d} (= ${decimalPreview(n, d)}), pero 27/90 vale 0,3. Ajusta las partes hasta representar 3/10.`,
    };
  }
  if (gcd(n, d) !== 1) {
    return {
      ok: false,
      message: `La barra vale ${n}/${d} = 0,3, pero aún no es irreducible: divide entre ${gcd(n, d)} para llegar a 3/10.`,
    };
  }
  if (Math.abs(a - 0.225) > 1e-6) {
    return {
      ok: false,
      message: `Has colocado A en ${dec(a, 3)}. Al dividir 9 : 40 se obtiene 0,225 (exacto, porque 40 = 2³ · 5).`,
    };
  }
  if (Math.abs(b - 0.325) > 1e-6) {
    return {
      ok: false,
      message: `Has colocado B en ${dec(b, 3)}. Al dividir 13 : 40 se obtiene 0,325.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 27/90 = 3/10 = 0,3 (exacto, denominador 2 · 5), 9/40 = 0,225 y 13/40 = 0,325.",
  };
}

export default function A09FraccionADecimal() {
  const [state, setState] = useNotebookState("n4a-09", INITIAL, validate);
  const result = state.checked ? checkFractionToDecimal(state.n, state.d, state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una fracción es una división indicada",
      beats: 3,
      tutor: {
        say: ["Al dividir numerador entre denominador aparecen decimales exactos, periódicos puros o periódicos mixtos."],
        doubts: [
          {
            id: "diferencia-puro-mixto",
            label: "¿En qué se distinguen puro y mixto?",
            message: "En el periódico puro el periodo empieza justo detrás de la coma (1,2424…); en el mixto hay cifras antes del periodo (2,1333…).",
          },
        ],
      },
    },
    {
      title: "Por qué siempre acaba o se repite",
      beats: 3,
      tutor: {
        say: ["En cada paso el resto es menor que el divisor d: solo hay d restos posibles, así que o llega a 0 o un resto se repite."],
        doubts: [
          {
            id: "max-cifras",
            label: "¿Cuántas cifras puede tener el periodo como máximo?",
            message: "Como mucho d − 1 cifras, porque el resto 0 terminaría la división. Por ejemplo, 3/7 = 0,428571… tiene 6 cifras.",
          },
        ],
      },
    },
    {
      title: "¿Cuándo es exacto sin dividir?",
      beats: 3,
      tutor: {
        say: ["Simplifica primero la fracción: si el denominador solo tiene factores 2 y 5 es exacto; con otro primo es periódico."],
        doubts: [
          {
            id: "simplificar-antes",
            label: "¿Por qué 27/90 es exacto si 90 tiene un 3?",
            message: "Porque no es irreducible: 27/90 = 3/10, y 10 = 2 · 5 solo tiene factores 2 y 5.",
          },
        ],
      },
    },
    {
      title: "Construye y comprueba",
      done: solved,
      tutor: {
        say: ["Simplifica 27/90 en la barra superior hasta su irreducible y sitúa 9/40 y 13/40 en la recta."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "27/90 = 3/10 = 0,3. Divide 9 : 40 = 0,225 y 13 : 40 = 0,325 para colocar A y B.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n4a-09"
      title="De fracción a decimal: exactos y periódicos"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · división indicada">Una fracción es una división indicada</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para pasar de fracción a decimal basta <strong>dividir el numerador entre el denominador</strong>. Según cómo acabe la división, surgen tres casos:
                  </p>
                  <Formula tex="\dfrac{13}{40} = 0{,}325 \quad (\text{exacto})" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{41}{33} = 1{,}\overline{24} \quad (\text{periódico puro})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{32}{15} = 2{,}1\overline{3} \quad (\text{periódico mixto})" />
                    <Note tone="blue">
                      El periodo se indica con un arco o barra encima: en el mixto hay cifras decimales que no se repiten antes del periodo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres tipos de decimal al dividir numerador entre denominador">
                    <Sketch
                      src={CALC_SRC}
                      x={424}
                      y={42}
                      w={44}
                      h={52}
                      fallback={<CalculadoraFallback x={424} y={42} />}
                    />
                    <g pointerEvents="none">
                      <rect x={34} y={64} width={352} height={62} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                      <text x={52} y={90} fontSize={15} fontWeight={600} fill={C.tangent}>
                        13 : 40 = 0,325 (exacto)
                      </text>
                      <text x={52} y={112} fontSize={13} fill={C.ink}>
                        La división termina con resto 0 en las milésimas
                      </text>
                    </g>
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={34} y={142} width={408} height={62} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={52} y={168} fontSize={15} fontWeight={600} fill={C.curve}>
                          41 : 33 = 1,242424… (periódico puro)
                        </text>
                        <text x={52} y={190} fontSize={13} fill={C.ink}>
                          El periodo 24 empieza justo después de la coma
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={34} y={220} width={408} height={62} rx={8} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={52} y={246} fontSize={15} fontWeight={600} fill={C.point}>
                          32 : 15 = 2,1333… (periódico mixto)
                        </text>
                        <text x={52} y={268} fontSize={13} fill={C.ink}>
                          Anteperiodo 1 (no se repite) seguido del periodo 3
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
              <PageHeading eyebrow="Explicar · ciclo de restos">Por qué siempre acaba o se repite</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al dividir entre <strong>d</strong>, cada resto es menor que el divisor: solo hay <strong>d</strong> restos posibles (0, 1, …, d − 1).
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="purple">
                      O llegamos a resto <strong>0</strong> (decimal exacto), o <strong>un resto se repite</strong> y todo lo que sigue es una copia exacta.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si el ciclo vuelve al resto inicial tras la coma es <strong>puro</strong>; si vuelve a un resto posterior, es <strong>mixto</strong>.
                    </p>
                    <Formula tex="\dfrac{3}{7} = 0{,}\overline{428571} \quad (\text{máximo } 7 - 1 = 6\text{ cifras})" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclos de restos en 41 entre 33 y 32 entre 15">
                    <text x={44} y={46} fontSize={13} fill={C.muted}>
                      Restos posibles al dividir entre d: {"{0, 1, 2, …, d − 1}"}
                    </text>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <text x={44} y={84} fontSize={14} fontWeight={600} fill={C.curve}>
                          41 : 33 → cociente 1, restos tras la coma:
                        </text>
                        <rect x={56} y={100} width={88} height={36} rx={6} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={100} y={123} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          resto 8 → 2
                        </text>
                        <path d="M148,118 H186" stroke={C.curve} strokeWidth={1.8} />
                        <path d="M188,118 l-7,-4 v8 z" fill={C.curve} />
                        <rect x={192} y={100} width={96} height={36} rx={6} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={240} y={123} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          resto 14 → 4
                        </text>
                        <path d="M292,118 H330" stroke={C.curve} strokeWidth={1.8} />
                        <path d="M332,118 l-7,-4 v8 z" fill={C.curve} />
                        <rect x={336} y={100} width={92} height={36} rx={6} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.5} strokeDasharray="4 3" />
                        <text x={382} y={123} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          vuelve a 8
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <text x={44} y={192} fontSize={14} fontWeight={600} fill={C.point}>
                          32 : 15 → cociente 2, un resto queda fuera del ciclo:
                        </text>
                        <rect x={56} y={208} width={88} height={36} rx={6} fill="#f1f5f9" stroke={C.muted} strokeWidth={1.5} />
                        <text x={100} y={231} textAnchor="middle" fontSize={14} fill={C.ink}>
                          resto 2 → 1
                        </text>
                        <path d="M148,226 H186" stroke={C.point} strokeWidth={1.8} />
                        <path d="M188,226 l-7,-4 v8 z" fill={C.point} />
                        <rect x={192} y={208} width={96} height={36} rx={6} fill={`${C.point}18`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={231} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.point}>
                          resto 5 → 3
                        </text>
                        <path d="M292,226 H330" stroke={C.point} strokeWidth={1.8} />
                        <path d="M332,226 l-7,-4 v8 z" fill={C.point} />
                        <rect x={336} y={208} width={92} height={36} rx={6} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.5} strokeDasharray="4 3" />
                        <text x={382} y={231} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          vuelve a 5
                        </text>
                        <text x={240} y={276} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Periodo máximo de d: d − 1 cifras (como en 3/7 = 0,428571…)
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
              <PageHeading eyebrow="Explicar · factores del denominador">¿Cuándo es exacto sin dividir?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con la fracción ya <strong>simplificada (irreducible)</strong>, mira los factores primos del denominador:
                  </p>
                  <Formula tex="\dfrac{9}{40} = \dfrac{9}{2^3 \cdot 5} = 0{,}225 \quad (\text{exacto})" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">
                      Cuidado: simplifica antes de decidir. <br />
                      27/90 tiene un 3 en 90, pero <strong>27/90 = 3/10 = 0,3</strong> (exacto).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{7}{30} = \dfrac{7}{2 \cdot 3 \cdot 5} = 0{,}2\overline{3} \quad (\text{periódico mixto})" />
                    <Note tone="red">
                      Si tras simplificar aparece algún factor distinto de 2 y 5 (como 3, 7, 11…), el decimal es periódico.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factores primos del denominador tras simplificar la fracción">
                    <g pointerEvents="none">
                      <rect x={36} y={44} width={408} height={66} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                      <text x={54} y={70} fontSize={15} fontWeight={600} fill={C.tangent}>
                        9/40 = 0,225 → exacto
                      </text>
                      <text x={54} y={93} fontSize={13} fill={C.ink}>
                        Irreducible: 40 = 2 · 2 · 2 · 5 (solo factores 2 y 5)
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={36} y={128} width={408} height={66} rx={8} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={1.6} />
                        <text x={54} y={154} fontSize={15} fontWeight={600} fill={C.curve}>
                          27/90 → primero simplifica: 3/10 = 0,3
                        </text>
                        <text x={54} y={177} fontSize={13} fill={C.ink}>
                          El factor 3 se cancela; queda 10 = 2 · 5 → exacto
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={36} y={212} width={408} height={66} rx={8} fill={`${INK.red}14`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={54} y={238} fontSize={15} fontWeight={600} fill={INK.red}>
                          7/30 = 0,2333… → periódico mixto
                        </text>
                        <text x={54} y={261} fontSize={13} fill={C.ink}>
                          Irreducible: 30 = 2 · 3 · 5 (sobra el factor 3)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const pw = BAR_W / state.d;
        const handleX = BAR_X + (state.n / state.d) * BAR_W;
        const kind = decimalKind(state.n, state.d);
        const colBar = solved ? C.tangent : C.point;
        const colLine = solved ? C.tangent : C.curve;

        const updateN = (nextN: number) =>
          setState((s) => ({
            ...s,
            n: Math.max(1, Math.min(s.d, nextN)),
            checked: false,
          }));

        const updateD = (delta: number) =>
          setState((s) => {
            const nextD = Math.max(MIN_DEN, Math.min(MAX_DEN, s.d + delta));
            return {
              ...s,
              d: nextD,
              n: Math.min(s.n, nextD),
              checked: false,
            };
          });

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Simplifica y sitúa en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  1. Parte la barra y ajusta las casillas para obtener la <strong>fracción irreducible de 27/90</strong>.
                </p>
                <p>
                  2. Divide y arrastra los puntos en la recta: <strong>A = 9/40</strong> y <strong>B = 13/40</strong>.
                </p>
                <Note tone="blue">Cada marca de la recta inferior avanza 0,025.</Note>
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
                  aria-label="Reto: fracción irreducible de 27/90 y posición decimal de 9/40 y 13/40"
                >
                  <text x={BAR_X} y={32} fontSize={13} fill={C.ink} pointerEvents="none">
                    1. Fracción irreducible equivalente a 27/90
                  </text>

                  {Array.from({ length: state.d }, (_, k) => {
                    const on = k < state.n;
                    return (
                      <rect
                        key={k}
                        x={BAR_X + k * pw}
                        y={44}
                        width={pw}
                        height={34}
                        fill={on ? `${colBar}45` : "#ffffff"}
                        stroke={colBar}
                        strokeWidth={1.1}
                        data-notebook-interactive="true"
                        style={{ cursor: "pointer" }}
                        onClick={() => updateN(k + 1)}
                      />
                    );
                  })}
                  <rect x={BAR_X} y={44} width={BAR_W} height={34} fill="none" stroke={colBar} strokeWidth={2} pointerEvents="none" />

                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Menos partes en la barra"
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
                    <rect x={BAR_X} y={88} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                    <text x={BAR_X + 14} y={104} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                      −
                    </text>
                  </g>
                  <text x={BAR_X + 78} y={104} textAnchor="middle" fontSize={12} fill={C.muted} pointerEvents="none">
                    {state.d} partes
                  </text>
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Más partes en la barra"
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
                    <rect x={BAR_X + 128} y={88} width={28} height={22} rx={4} fill="#f1f5f9" stroke={C.ink} strokeWidth={1.2} />
                    <text x={BAR_X + 142} y={104} textAnchor="middle" fontSize={15} fill={C.ink} pointerEvents="none">
                      +
                    </text>
                  </g>

                  <g pointerEvents="none">
                    <text x={BAR_X + 170} y={104} fontSize={12} fill={C.muted}>
                      {state.d} = {primeFactorsLabel(state.d)} ({kind})
                    </text>
                    <FracText x={356} y={61} n={state.n} d={state.d} size={17} color={colBar} />
                    <text x={420} y={66} textAnchor="middle" fontSize={13} fill={C.ink}>
                      = {decimalPreview(state.n, state.d)}
                    </text>
                  </g>

                  <DraggablePoint
                    x={handleX}
                    y={61}
                    label="Numerador de la barra"
                    color={colBar}
                    step={pw}
                    onMove={(mx) => updateN(Math.round(((mx - BAR_X) / BAR_W) * state.d))}
                  />

                  {/* Recta numérica fija [0 ; 0,5] */}
                  <text x={LINE_LEFT} y={168} fontSize={13} fill={C.ink} pointerEvents="none">
                    2. Sitúa A = 9/40 y B = 13/40 en la recta
                  </text>
                  <line x1={LINE_LEFT} y1={240} x2={LINE_RIGHT} y2={240} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {Array.from({ length: 21 }, (_, i) => {
                    const v = i * LINE_STEP;
                    const px = xAt(v);
                    const major = i % 4 === 0;
                    return (
                      <g key={i} pointerEvents="none">
                        <line x1={px} y1={major ? 231 : 235} x2={px} y2={major ? 249 : 245} stroke={C.ink} strokeWidth={major ? 1.4 : 0.9} />
                        {major && (
                          <text x={px} y={268} textAnchor="middle" fontSize={12} fill={C.muted}>
                            {dec(v, 1)}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  <text x={xAt(state.a)} y={214} textAnchor="middle" fontSize={12} fontWeight={600} fill={colLine} pointerEvents="none">
                    A ({dec(state.a, 3)})
                  </text>
                  <DraggablePoint
                    x={xAt(state.a)}
                    y={240}
                    label="Punto A para 9/40"
                    color={colLine}
                    step={(LINE_RIGHT - LINE_LEFT) / 20}
                    onMove={(mx) => {
                      const raw = LINE_MIN + ((mx - LINE_LEFT) / (LINE_RIGHT - LINE_LEFT)) * (LINE_MAX - LINE_MIN);
                      setState((s) => ({ ...s, a: Number(snapLine(raw).toFixed(3)), checked: false }));
                    }}
                  />

                  <text x={xAt(state.b)} y={294} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.secant} pointerEvents="none">
                    B ({dec(state.b, 3)})
                  </text>
                  <DraggablePoint
                    x={xAt(state.b)}
                    y={240}
                    label="Punto B para 13/40"
                    color={solved ? C.tangent : C.secant}
                    step={(LINE_RIGHT - LINE_LEFT) / 20}
                    onMove={(mx) => {
                      const raw = LINE_MIN + ((mx - LINE_LEFT) / (LINE_RIGHT - LINE_LEFT)) * (LINE_MAX - LINE_MIN);
                      setState((s) => ({ ...s, b: Number(snapLine(raw).toFixed(3)), checked: false }));
                    }}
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
