"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { PrimeChips } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
const CAJA_CUBOS_SRC = "/lesson/notebook/reales-2-4esoa/caja-cubos.png";

function CajaCubosFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 24},${y - 2} ${x + 24},${y - 2} ${x + 18},${y + 20} ${x - 18},${y + 20}`}
        fill="#fef3c7"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <rect x={x - 14} y={y - 14} width={12} height={12} rx={2} fill="#dbeafe" stroke={C.curve} strokeWidth={1.4} />
      <rect x={x + 2} y={y - 14} width={12} height={12} rx={2} fill="#dbeafe" stroke={C.curve} strokeWidth={1.4} />
      <rect x={x - 6} y={y - 24} width={12} height={12} rx={2} fill="#ede9fe" stroke={C.point} strokeWidth={1.4} />
    </g>
  );
}

export type RadFactorChip = { b: number; gone: boolean };
export type ExtractFactorsState = {
  inside: RadFactorChip[];
  outside: number[];
  sel: number | null;
  checked: boolean;
};

const SPLIT_MAP: Record<number, number[]> = {
  16: [2, 2, 2, 2],
  9: [3, 3],
};

export const INITIAL_EXTRACT_STATE: ExtractFactorsState = {
  inside: [
    { b: 16, gone: false },
    { b: 9, gone: false },
    { b: 5, gone: false },
  ],
  outside: [],
  sel: null,
  checked: false,
};

const VALID_INSIDE = new Set([2, 3, 5, 9, 16]);
const VALID_OUTSIDE = new Set([2, 3]);

const validate = (raw: unknown): ExtractFactorsState => {
  const s = (raw ?? {}) as Partial<ExtractFactorsState>;
  if (!Array.isArray(s.inside) || s.inside.length > 8) return INITIAL_EXTRACT_STATE;
  const inside: RadFactorChip[] = [];
  for (const item of s.inside) {
    if (!item || typeof item !== "object") return INITIAL_EXTRACT_STATE;
    const b = (item as { b?: unknown }).b;
    const gone = (item as { gone?: unknown }).gone;
    if (typeof b !== "number" || !VALID_INSIDE.has(b)) return INITIAL_EXTRACT_STATE;
    inside.push({ b, gone: gone === true });
  }
  if (!Array.isArray(s.outside) || s.outside.length > 4) return INITIAL_EXTRACT_STATE;
  const outside = s.outside.filter((n): n is number => typeof n === "number" && VALID_OUTSIDE.has(n));
  if (outside.length !== s.outside.length) return INITIAL_EXTRACT_STATE;
  const sel =
    typeof s.sel === "number" &&
    Number.isInteger(s.sel) &&
    s.sel >= 0 &&
    s.sel < inside.length &&
    !inside[s.sel]?.gone
      ? s.sel
      : null;
  return { inside, outside, sel, checked: s.checked === true };
};

/**
 * Pulsa una ficha dentro de √720:
 * - si es compuesta (16 o 9), la descompone en primos (2⁴ o 3²);
 * - si es prima y coincide con otra prima seleccionada, extrae la pareja como un factor fuera.
 */
export function pickInsideFactor(s: ExtractFactorsState, idx: number): ExtractFactorsState {
  const chip = s.inside[idx];
  if (!chip || chip.gone) return s;

  const split = SPLIT_MAP[chip.b];
  if (split) {
    const nextInside = [
      ...s.inside.slice(0, idx),
      ...split.map((b) => ({ b, gone: false })),
      ...s.inside.slice(idx + 1),
    ];
    return { ...s, inside: nextInside, sel: null, checked: false };
  }

  if (s.sel === null) {
    return { ...s, sel: idx, checked: false };
  }
  if (s.sel === idx) {
    return { ...s, sel: null, checked: false };
  }

  const prev = s.inside[s.sel];
  if (!prev || prev.gone || prev.b !== chip.b) {
    return { ...s, sel: idx, checked: false };
  }

  const firstIdx = s.sel;
  return {
    inside: s.inside.map((c, k) => (k === idx || k === firstIdx ? { ...c, gone: true } : c)),
    outside: [...s.outside, chip.b],
    sel: null,
    checked: false,
  };
}

/** Devuelve un factor extraído fuera a la raíz reactivando una de sus parejas tachadas. */
export function returnOutsideFactor(s: ExtractFactorsState, outIdx: number): ExtractFactorsState {
  const factor = s.outside[outIdx];
  if (factor === undefined) return s;
  let restored = 0;
  const nextInside = s.inside.map((c) => {
    if (c.gone && c.b === factor && restored < 2) {
      restored += 1;
      return { ...c, gone: false };
    }
    return c;
  });
  return {
    inside: nextInside,
    outside: s.outside.filter((_, i) => i !== outIdx),
    sel: null,
    checked: false,
  };
}

/** Reto: simplificar √720 = √(2⁴ · 3² · 5) = 12√5 extrayendo todas las parejas posibles. */
export function checkExtractFactors(s: ExtractFactorsState) {
  const active = s.inside.filter((c) => !c.gone);
  const comp = active.find((c) => c.b in SPLIT_MAP);
  if (comp) {
    return {
      ok: false,
      message: `Descompón primero la ficha ${comp.b} en factores primos pulsando sobre ella.`,
    };
  }

  const counts = new Map<number, number>();
  for (const c of active) counts.set(c.b, (counts.get(c.b) ?? 0) + 1);

  for (const p of [2, 3, 5]) {
    if ((counts.get(p) ?? 0) >= 2) {
      return {
        ok: false,
        message: `Todavía queda al menos una pareja de ${p} dentro de la raíz. Selecciona dos fichas ${p} para sacar un ${p} fuera.`,
      };
    }
  }

  const outProd = s.outside.reduce((acc, v) => acc * v, 1);
  const inProd = active.reduce((acc, c) => acc * c.b, 1);
  if (outProd !== 12 || inProd !== 5) {
    return {
      ok: false,
      message: `Has obtenido ${outProd === 1 ? "" : outProd}√${inProd}. Revisa la factorización de 720 = 2⁴ · 3² · 5.`,
    };
  }

  return {
    ok: true,
    message: "Conseguido: 720 = 2⁴ · 3² · 5. Salen dos doses y un tres (2² · 3 = 12) y queda 5 dentro: √720 = 12√5.",
  };
}

function chipColor(b: number) {
  if (b === 2 || b === 16) return C.curve;
  if (b === 3 || b === 9) return C.secant;
  return C.tangent;
}

export default function A21ExtraerFactores() {
  const [state, setState] = useNotebookState("n4a-21", INITIAL_EXTRACT_STATE, validate);
  const result = state.checked ? checkExtractFactors(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Simplificar el índice y el exponente",
      beats: 3,
      tutor: {
        say: ["Un radical equivale a una potencia de exponente fraccionario: si simplificas la fracción, simplificas el radical."],
        doubts: [
          {
            id: "cuando-no",
            label: "¿Cuándo no se puede simplificar así?",
            message: "Cuando la fracción m/n del exponente ya es irreducible, como en √(2³) = 2^(3/2); entonces toca extraer factores.",
          },
        ],
      },
    },
    {
      title: "Extraer factores de la raíz",
      beats: 3,
      tutor: {
        say: ["En una raíz cuadrada salen fuera los factores que forman pareja (potencias al cuadrado)."],
        doubts: [
          {
            id: "sale-raiz",
            label: "¿Sale 5 o sale 25 de √(5² · 7)?",
            message: "Sale la raíz de 5², es decir, 5 (no 25): √175 = √(5² · 7) = 5√7.",
          },
        ],
      },
    },
    {
      title: "Con índice 3: grupos de tres",
      beats: 3,
      tutor: {
        say: ["Si el índice es n, los factores salen agrupados de n en n; lo que sobra permanece dentro."],
        doubts: [
          {
            id: "indice-cubico",
            label: "¿Cambia el índice al extraer?",
            message: "No: al sacar un 2 de ∛16 = ∛(2³ · 2), el radical que queda sigue siendo raíz cúbica: 2∛2.",
          },
        ],
      },
    },
    {
      title: "Reto: extrae factores de √720",
      done: solved,
      tutor: {
        say: ["Descompón 16 y 9 en primos y extrae parejas de factores iguales fuera de la raíz."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Pulsa 16 (pasa a cuatro doses) y 9 (pasa a dos treses). Luego empareja dos 2, otros dos 2 y los dos 3.",
          },
        ],
      },
    },
  ];

  const outProd = state.outside.reduce((acc, v) => acc * v, 1);
  const inProd = state.inside.filter((c) => !c.gone).reduce((acc, c) => acc * c.b, 1);
  const currentTex =
    state.outside.length === 0
      ? String.raw`\sqrt{${inProd}}`
      : `${state.outside.join(String.raw` \cdot `)} \\sqrt{${inProd}} = ${outProd}\\sqrt{${inProd}}`;

  return (
    <Notebook
      lessonId="n4a-21"
      title="Simplificar radicales y extraer factores"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_EXTRACT_STATE)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; exponente fraccionario">Simplificar el índice y el exponente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si el índice y el exponente del radicando tienen divisores comunes, escribe el radical como potencia fraccionaria:
                    </p>
                    <Formula tex="\sqrt[6]{8} = \sqrt[6]{2^3} = 2^{3/6}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Simplifica la fracción del exponente dividiendo numerador y denominador por su m.c.d. (3):</p>
                    <Formula tex="2^{3/6} = 2^{1/2} = \sqrt{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Hay que dividir <strong>índice y exponente a la vez</strong>:{" "}
                      <span style={{ color: INK.red }}>{"∜(5²) ≠ ∜5"}</span>. Lo correcto es {"∜(5²) = 5^(2/4) = 5^(1/2) = √5"}.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simplificación de ⁶√(2³) a 2^(3/6) = 2^(1/2) = √2">
                    <text x={44} y={42} fontSize={14} fill={C.muted}>
                      Paso a exponente fraccionario: índice → denominador
                    </text>

                    <rect x={48} y={64} width={384} height={44} rx={8} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.6} />
                    {Array.from({ length: 6 }, (_, i) => (
                      <g key={i}>
                        <rect
                          x={48 + i * 64}
                          y={64}
                          width={64}
                          height={44}
                          fill={i < 3 ? `${C.curve}36` : "transparent"}
                          stroke={C.curve}
                          strokeWidth={1.2}
                        />
                        <text x={80 + i * 64} y={91} textAnchor="middle" fontSize={13} fill={C.ink}>
                          1/6
                        </text>
                      </g>
                    ))}
                    <text x={240} y={130} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      {hsub("⁶√(2³) = 2^(3/6)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M240,142 V164" stroke={C.ink} strokeWidth={1.8} />
                        <path d="M240,168 l-5,-8 h10 z" fill={C.ink} />
                        <rect x={48} y={178} width={192} height={44} rx={6} fill={`${C.tangent}36`} stroke={C.tangent} strokeWidth={1.8} />
                        <rect x={240} y={178} width={192} height={44} rx={6} fill="transparent" stroke={C.tangent} strokeWidth={1.4} />
                        <text x={144} y={205} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          1/2
                        </text>
                        <text x={336} y={205} textAnchor="middle" fontSize={14} fill={C.muted}>
                          1/2
                        </text>
                        <text x={240} y={244} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          = 2^(1/2) = √2
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={292} textAnchor="middle" fontSize={14} fill={INK.red}>
                        Si la fracción m/n es irreducible, no se simplifica más el índice
                      </text>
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
              <PageHeading eyebrow="Explicar; parejas en raíz cuadrada">Extraer factores de la raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Al descomponer el radicando en primos, cada potencia con exponente igual o mayor que el índice puede salir:
                    </p>
                    <Formula tex="\sqrt{18} = \sqrt{3^2 \cdot 2} = 3\sqrt{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada pareja de factores iguales sale como un único factor:</p>
                    <Formula tex="\sqrt{720} = \sqrt{2^4 \cdot 3^2 \cdot 5} = 2^2 \cdot 3\sqrt{5} = 12\sqrt{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Para <strong>√175 = √(5² · 7)</strong> sale el 5 (la raíz de 5²), nunca el 25: queda <strong>5√7</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Extracción de parejas en √720 hasta 12√5">
                    <text x={40} y={36} fontSize={13} fill={C.muted}>
                      {hsub(beat === 0 ? "1. Factorizamos 720 = 2⁴ · 3² · 5" : beat === 1 ? "2. Formamos parejas dentro de la raíz" : "3. Cada pareja sale como un solo factor")}
                    </text>

                    {/* Signo radical */}
                    <path
                      d={beat >= 2 ? "M162,138 L178,138 L190,188 L208,92 L434,92" : "M48,138 L64,138 L76,188 L94,92 L434,92"}
                      fill="none"
                      stroke={C.ink}
                      strokeWidth={2.4}
                    />

                    {beat === 0 && <PrimeChips x={106} y={142} primes={[2, 2, 2, 2, 3, 3, 5]} r={16} />}

                    {beat === 1 && (
                      <g>
                        <rect x={100} y={114} width={86} height={54} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeDasharray="4 3" />
                        <PrimeChips x={106} y={141} primes={[2, 2]} r={15} />
                        <rect x={194} y={114} width={86} height={54} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeDasharray="4 3" />
                        <PrimeChips x={200} y={141} primes={[2, 2]} r={15} />
                        <rect x={288} y={114} width={86} height={54} rx={10} fill={`${C.secant}12`} stroke={C.secant} strokeDasharray="4 3" />
                        <PrimeChips x={294} y={141} primes={[3, 3]} r={15} />
                        <PrimeChips x={386} y={141} primes={[5]} r={15} />
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <PrimeChips x={40} y={141} primes={[2, 2, 3]} r={16} />
                        <PrimeChips x={236} y={141} primes={[5]} r={16} />
                        <text x={240} y={248} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          2 · 2 · 3√5 = 12√5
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
              <PageHeading eyebrow="Explicar; índice 3 o superior">Con índice 3: grupos de tres</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En una raíz cúbica los factores salen <strong>de tres en tres</strong>. Lo que no completa un trío se queda dentro:
                    </p>
                    <Formula tex="\sqrt[3]{81} = \sqrt[3]{3^4} = \sqrt[3]{3^3 \cdot 3} = 3\sqrt[3]{3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Otro ejemplo con base 2:</p>
                    <Formula tex="\sqrt[3]{16} = \sqrt[3]{2^4} = \sqrt[3]{2^3 \cdot 2} = 2\sqrt[3]{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      En general, al dividir el exponente entre el índice: el <strong>cociente</strong> es el exponente que sale y el <strong>resto</strong> queda dentro.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Raíz cúbica de 81 formando un grupo de tres treses que sale fuera">
                    <Sketch
                      src={CAJA_CUBOS_SRC}
                      x={74}
                      y={62}
                      w={64}
                      fallback={<CajaCubosFallback x={74} y={62} />}
                    />
                    <text x={120} y={58} fontSize={14} fill={C.muted}>
                      Embalar en cajas de 3 factores iguales:
                    </text>
                    <text x={120} y={78} fontSize={14} fontWeight={600} fill={C.secant}>
                      {hsub("∛81 = ∛(3⁴)")}
                    </text>

                    <path
                      d={beat >= 1 ? "M162,158 L178,158 L190,206 L208,118 L406,118" : "M84,158 L100,158 L112,206 L130,118 L406,118"}
                      fill="none"
                      stroke={C.ink}
                      strokeWidth={2.4}
                    />
                    <text x={beat >= 1 ? 186 : 108} y={134} fontSize={14} fontWeight={700} fill={C.ink}>
                      3
                    </text>

                    {beat === 0 && (
                      <g>
                        <rect x={144} y={136} width={132} height={54} rx={10} fill={`${C.secant}18`} stroke={C.secant} strokeDasharray="4 3" />
                        <PrimeChips x={152} y={163} primes={[3, 3, 3]} r={15} />
                        <PrimeChips x={294} y={163} primes={[3]} r={15} />
                      </g>
                    )}

                    {beat >= 1 && (
                      <g>
                        <PrimeChips x={110} y={163} primes={[3]} r={18} />
                        <PrimeChips x={236} y={163} primes={[3]} r={18} />
                        <text x={240} y={248} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          Sale un 3 y sobra un 3: 3∛3
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14} fill={C.curve}>
                        {hsub("4 : 3 → cociente 1 (sale 3¹) y resto 1 (queda 3¹)")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const gapIn = 46;
        const xIn = (n: number, idx: number) => 240 - ((n - 1) * gapIn) / 2 + idx * gapIn;
        const gapOut = 48;
        const xOut = (n: number, idx: number) => 240 - ((n - 1) * gapOut) / 2 + idx * gapOut;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Extrae factores de √720</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Descompón las fichas compuestas y saca todas las parejas de factores primos iguales fuera de la raíz:
                </p>
                <Formula tex={`\\sqrt{720} = ${currentTex}`} />
                <Note tone="blue">
                  Pulsa 16 o 9 para dividirlos en primos. Luego pulsa dos fichas iguales dentro de la raíz para sacar un factor fuera (pulsa fuera para devolverlo).
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: extraer factores de √720">
                  <text x={240} y={36} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Factores extraídos fuera de la raíz
                  </text>
                  <rect
                    x={74}
                    y={48}
                    width={332}
                    height={66}
                    rx={12}
                    fill={solved ? `${C.tangent}14` : `${C.point}10`}
                    stroke={solved ? C.tangent : C.point}
                    strokeWidth={1.6}
                    strokeDasharray="5 4"
                    pointerEvents="none"
                  />
                  {state.outside.length === 0 ? (
                    <text x={240} y={86} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                      (todavía no ha salido ningún factor)
                    </text>
                  ) : (
                    <g data-notebook-interactive="true">
                      {state.outside.map((f, idx) => {
                        const cx = xOut(state.outside.length, idx);
                        const cy = 81;
                        const col = chipColor(f);
                        return (
                          <g
                            key={`out-${idx}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`Devolver factor extraído ${f}`}
                            style={{ cursor: "pointer" }}
                            onClick={() => setState((s) => returnOutsideFactor(s, idx))}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setState((s) => returnOutsideFactor(s, idx));
                              }
                            }}
                          >
                            <circle cx={cx} cy={cy} r={18} fill={`${col}28`} stroke={col} strokeWidth={2} />
                            <text x={cx} y={cy + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.ink} pointerEvents="none">
                              {f}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {/* Signo radical en la zona inferior */}
                  <path d="M36,204 L52,204 L64,254 L82,150 L444,150" fill="none" stroke={C.ink} strokeWidth={2.4} pointerEvents="none" />
                  <text x={260} y={142} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Dentro del radical (pulsa 16 o 9 para partir, y parejas iguales para sacar)
                  </text>

                  <g data-notebook-interactive="true">
                    {state.inside.map((c, idx) => {
                      const cx = xIn(state.inside.length, idx);
                      const cy = 204;
                      const sel = state.sel === idx;
                      const col = chipColor(c.b);
                      const isComp = c.b in SPLIT_MAP;
                      return (
                        <g
                          key={`in-${idx}`}
                          role="button"
                          tabIndex={c.gone ? -1 : 0}
                          aria-label={`Ficha interior ${c.b}`}
                          aria-pressed={sel}
                          style={{ cursor: c.gone ? "default" : "pointer" }}
                          opacity={c.gone ? 0.22 : 1}
                          onClick={() => setState((s) => pickInsideFactor(s, idx))}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setState((s) => pickInsideFactor(s, idx));
                            }
                          }}
                        >
                          <circle
                            cx={cx}
                            cy={cy}
                            r={18}
                            fill={sel ? `${col}88` : `${col}26`}
                            stroke={col}
                            strokeWidth={sel ? 3 : isComp ? 2.2 : 1.6}
                            strokeDasharray={isComp ? "4 2" : undefined}
                          />
                          <text x={cx} y={cy + 6} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink} pointerEvents="none">
                            {c.b}
                          </text>
                          {c.gone && <line x1={cx - 18} y1={cy + 18} x2={cx + 18} y2={cy - 18} stroke={C.ink} strokeWidth={2} pointerEvents="none" />}
                        </g>
                      );
                    })}
                  </g>

                  {solved && (
                    <text x={240} y={292} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent} pointerEvents="none">
                      √720 = 12√5
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
