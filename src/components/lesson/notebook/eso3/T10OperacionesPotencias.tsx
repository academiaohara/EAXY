"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { PrimeChips } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
export type PowerChip = { b: number; gone: boolean };
export type PowerSimplifyState = {
  num: PowerChip[];
  den: PowerChip[];
  sel: { side: "num" | "den"; idx: number } | null;
  checked: boolean;
};

export const INITIAL_POWER_SIMPLIFY: PowerSimplifyState = {
  num: [10, 10, 6, 6].map((b) => ({ b, gone: false })),
  den: [2, 2, 15, 15].map((b) => ({ b, gone: false })),
  sel: null,
  checked: false,
};

const SPLIT_MAP: Record<number, [number, number]> = {
  6: [2, 3],
  10: [2, 5],
  15: [3, 5],
};

const validList = (v: unknown, max: number): PowerChip[] | null =>
  Array.isArray(v) && v.length <= max && v.every((c) => c && [2, 3, 5, 6, 10, 15].includes((c as PowerChip).b))
    ? v.map((c) => ({ b: (c as PowerChip).b, gone: (c as PowerChip).gone === true }))
    : null;

const validate = (raw: unknown): PowerSimplifyState => {
  const s = (raw ?? {}) as Partial<PowerSimplifyState>;
  const num = validList(s.num, 10);
  const den = validList(s.den, 8);
  if (!num || !den) return INITIAL_POWER_SIMPLIFY;
  const sel =
    s.sel &&
    (s.sel.side === "num" || s.sel.side === "den") &&
    typeof s.sel.idx === "number" &&
    s.sel.idx >= 0 &&
    s.sel.idx < (s.sel.side === "num" ? num.length : den.length) &&
    !(s.sel.side === "num" ? num[s.sel.idx] : den[s.sel.idx])?.gone
      ? s.sel
      : null;
  return { num, den, sel, checked: s.checked === true };
};

/** Pulsa una ficha: si es compuesta (6, 10, 15) se parte en sus dos primos; si es prima, se selecciona o tacha con su pareja en el otro término. */
export function pickPowerChip(s: PowerSimplifyState, side: "num" | "den", idx: number): PowerSimplifyState {
  const list = side === "num" ? s.num : s.den;
  const chip = list[idx];
  if (!chip || chip.gone) return s;

  const pair = SPLIT_MAP[chip.b];
  if (pair) {
    const nextList = [
      ...list.slice(0, idx),
      { b: pair[0], gone: false },
      { b: pair[1], gone: false },
      ...list.slice(idx + 1),
    ];
    return {
      ...s,
      [side]: nextList,
      sel: null,
      checked: false,
    };
  }

  if (!s.sel) {
    return { ...s, sel: { side, idx }, checked: false };
  }
  if (s.sel.side === side && s.sel.idx === idx) {
    return { ...s, sel: null, checked: false };
  }
  if (s.sel.side === side) {
    return { ...s, sel: { side, idx }, checked: false };
  }

  const otherList = s.sel.side === "num" ? s.num : s.den;
  const other = otherList[s.sel.idx];
  if (!other || other.gone || other.b !== chip.b) {
    return { ...s, sel: { side, idx }, checked: false };
  }

  const numIdx = side === "num" ? idx : s.sel.idx;
  const denIdx = side === "den" ? idx : s.sel.idx;
  return {
    num: s.num.map((c, k) => (k === numIdx ? { ...c, gone: true } : c)),
    den: s.den.map((c, k) => (k === denIdx ? { ...c, gone: true } : c)),
    sel: null,
    checked: false,
  };
}

/** Reto: simplificar (10² · 6²) / (2² · 15²). */
export function checkPowersSimplify(s: PowerSimplifyState) {
  const denLeft = s.den.filter((c) => !c.gone);
  const numLeft = s.num.filter((c) => !c.gone);
  if (denLeft.length > 0) {
    const fichas = denLeft.length === 1 ? "Queda 1 ficha" : `Quedan ${denLeft.length} fichas`;
    let message: string;
    if (denLeft.some((c) => c.b in SPLIT_MAP)) {
      message = `${fichas} sin tachar en el denominador. Un 15 no tiene pareja arriba: pártelo en 3 · 5.`;
    } else if (numLeft.some((c) => c.b in SPLIT_MAP)) {
      message = `${fichas} sin tachar en el denominador. Arriba aún hay 10 o 6 sin partir: sus primos son las parejas que faltan.`;
    } else {
      message = `${fichas} sin tachar en el denominador. Cada primo de abajo se tacha con uno igual de arriba.`;
    }
    return { ok: false, message };
  }
  if (numLeft.some((c) => c.b in SPLIT_MAP)) {
    return {
      ok: false,
      message: "Parte todas las fichas compuestas del numerador en factores primos antes de terminar.",
    };
  }
  if (numLeft.length !== 2 || numLeft.some((c) => c.b !== 2)) {
    return {
      ok: false,
      message: "Revisa los factores que quedan en el numerador: deberían quedar solo dos doses (2² = 4).",
    };
  }
  return {
    ok: true,
    message: "Conseguido: 10² · 6² = 2⁴ · 3² · 5² y 2² · 15² = 2² · 3² · 5². Al tachar los factores comunes queda 2² = 4.",
  };
}

export default function T10OperacionesPotencias() {
  const [state, setState] = useNotebookState("n3e-10", INITIAL_POWER_SIMPLIFY, validate);
  const result = state.checked ? checkPowersSimplify(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Potencias de la misma base",
      beats: 3,
      tutor: {
        say: ["Al multiplicar o dividir potencias de igual base se suman o restan los exponentes; en la potencia de una potencia se multiplican."],
        doubts: [
          {
            id: "potencia-de-potencia",
            label: "¿Por qué en (aᵐ)ⁿ se multiplican?",
            message: "(2⁴)³ son 3 grupos de 4 doses: 4 + 4 + 4 = 12 factores, es decir, 2⁴·³ = 2¹².",
          },
        ],
      },
    },
    {
      title: "Potencias con el mismo exponente",
      beats: 2,
      tutor: {
        say: ["Si el exponente coincide, puedes agrupar las bases en producto o cociente, pero nunca en suma."],
        doubts: [
          {
            id: "suma",
            label: "¿Por qué no vale (2 + 3)² = 2² + 3²?",
            message: "Un cuadrado de lado 5 tiene área 25, que contiene 2² + 3² = 13 más dos rectángulos de 2 × 3.",
          },
        ],
      },
    },
    {
      title: "Reducir a factores primos",
      beats: 3,
      tutor: {
        say: ["Cuando las bases son distintas, descomponlas en primos para juntar y tachar factores iguales."],
        doubts: [
          {
            id: "bases-compuestas",
            label: "¿Cómo paso 12³ a primos?",
            message: "Como 12 = 2² · 3, entonces 12³ = (2² · 3)³ = 2⁶ · 3³.",
          },
        ],
      },
    },
    {
      title: "Simplifica la fracción",
      done: solved,
      tutor: {
        say: ["Parte cada ficha compuesta (10, 6 y 15) en primos y tacha parejas iguales arriba y abajo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "10 = 2 · 5, 6 = 2 · 3 y 15 = 3 · 5. Pulsa cada una para partirla y luego empareja primos iguales.",
          },
        ],
      },
    },
  ];

  const chipColor = (b: number) => {
    if (b === 2) return C.curve;
    if (b === 3) return C.secant;
    if (b === 5) return C.tangent;
    return C.point;
  };

  return (
    <Notebook
      lessonId="n3e-10"
      title="Operaciones con potencias"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL_POWER_SIMPLIFY)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; misma base">Potencias de la misma base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una potencia abrevia un producto de factores iguales. Al multiplicar potencias de igual base se <strong>suman</strong> los exponentes:
                    </p>
                    <Formula tex="a^m \cdot a^n = a^{m+n} \qquad 2^3 \cdot 2^2 = 2^5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al dividir potencias de la misma base, cada factor del divisor cancela uno del dividendo: se <strong>restan</strong> los exponentes:
                    </p>
                    <Formula tex="a^m : a^n = a^{m-n} \qquad 3^5 : 3^2 = 3^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      En una <strong>potencia de potencia</strong> se repiten grupos iguales: se <strong>multiplican</strong> los exponentes:
                    </p>
                    <Formula tex="(a^m)^n = a^{m \cdot n} \qquad (2^4)^3 = 2^{12}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Producto, cociente y potencia de una potencia con fichas">
                    <text x={88} y={32} fontSize={13} fill={C.muted}>
                      {hsub("2³ · 2²: se juntan 3 + 2 factores")}
                    </text>
                    <PrimeChips x={88} y={62} primes={[2, 2, 2]} r={14} />
                    <text x={200} y={67} fontSize={18} fill={C.ink}>
                      ·
                    </text>
                    <PrimeChips x={214} y={62} primes={[2, 2]} r={14} />
                    <text x={296} y={67} fontSize={15} fill={C.curve}>
                      {hsub("= 2⁵")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={88} y={116} fontSize={13} fill={C.muted}>
                          {hsub("3⁵ : 3²: cada 3 de abajo tacha uno de arriba")}
                        </text>
                        <PrimeChips x={88} y={142} primes={[3, 3, 3, 3, 3]} dim={[0, 1]} r={14} />
                        <line x1={88} y1={164} x2={266} y2={164} stroke={C.ink} strokeWidth={1.6} />
                        <PrimeChips x={88} y={186} primes={[3, 3]} dim={[0, 1]} r={14} />
                        <text x={286} y={169} fontSize={15} fill={C.secant}>
                          {hsub("= 3³")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={236} fontSize={13} fill={C.muted}>
                          {hsub("(2⁴)³: 3 grupos de 4 doses = 2¹²")}
                        </text>
                        {[0, 1, 2].map((g) => (
                          <g key={g}>
                            <rect
                              x={44 + g * 138}
                              y={248}
                              width={126}
                              height={42}
                              rx={8}
                              fill="none"
                              stroke={C.point}
                              strokeDasharray="4 4"
                            />
                            <PrimeChips x={52 + g * 138} y={269} primes={[2, 2, 2, 2]} r={11} />
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar; agrupar bases">Potencias con el mismo exponente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si dos potencias comparten exponente, puedes agrupar sus bases en un producto o cociente:
                    </p>
                    <Formula tex="(a \cdot b)^n = a^n \cdot b^n \qquad 2^5 \cdot 5^5 = 10^5" />
                    <Formula tex="\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n} \qquad \dfrac{14^3}{7^3} = 2^3 = 8" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Con sumas o restas no se cumple: (2 + 3)² = 25, mientras que 2² + 3² = 4 + 9 = 13.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Agrupación de 2 y 5 en decenas y contraste con la suma al cuadrado">
                    <text x={36} y={36} fontSize={13} fill={C.muted}>
                      {hsub("5 parejas de (2 · 5) forman 10⁵")}
                    </text>
                    {[0, 1, 2, 3, 4].map((g) => (
                      <g key={g}>
                        <rect x={36 + g * 82} y={48} width={72} height={42} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.4} />
                        <PrimeChips x={42 + g * 82} y={69} primes={[2, 5]} r={12} />
                      </g>
                    ))}
                    <text x={240} y={114} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      {hsub("2⁵ · 5⁵ = (2 · 5)⁵ = 10⁵ = 100 000")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={36} y={150} fontSize={14} fill={INK.red}>
                          Con suma no vale:
                        </text>
                        <text x={36} y={172} fontSize={14} fill={INK.red}>
                          {hsub("(2 + 3)² ≠ 2² + 3²")}
                        </text>
                        <g transform="translate(250, 158)">
                          <text x={30} y={-8} textAnchor="middle" fontSize={13} fill={C.ink}>
                            2
                          </text>
                          <text x={105} y={-8} textAnchor="middle" fontSize={13} fill={C.ink}>
                            3
                          </text>
                          <text x={-8} y={35} textAnchor="end" fontSize={13} fill={C.ink}>
                            2
                          </text>
                          <text x={-8} y={110} textAnchor="end" fontSize={13} fill={C.ink}>
                            3
                          </text>
                          <rect x={0} y={0} width={60} height={60} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
                          <rect x={60} y={60} width={90} height={90} fill={`${C.secant}33`} stroke={C.secant} strokeWidth={1.6} />
                          <rect x={60} y={0} width={90} height={60} fill={`${INK.red}33`} stroke={INK.red} strokeWidth={1.5} strokeDasharray="4 3" />
                          <rect x={0} y={60} width={60} height={90} fill={`${INK.red}33`} stroke={INK.red} strokeWidth={1.5} strokeDasharray="4 3" />
                          <text x={30} y={35} textAnchor="middle" fontSize={14} fill={C.curve}>
                            {hsub("2² = 4")}
                          </text>
                          <text x={105} y={110} textAnchor="middle" fontSize={14} fill={C.secant}>
                            {hsub("3² = 9")}
                          </text>
                          <text x={105} y={35} textAnchor="middle" fontSize={13} fill={INK.red}>
                            2·3
                          </text>
                          <text x={30} y={110} textAnchor="middle" fontSize={13} fill={INK.red}>
                            2·3
                          </text>
                        </g>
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
              <PageHeading eyebrow="Ejemplo desarrollado; descomponer bases">Reducir a factores primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para simplificar una fracción con bases distintas, factoriza cada base en números primos:</p>
                    <Formula tex="\dfrac{12^3 \cdot 5^2}{6^3 \cdot 25}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sustituye 12 = 2² · 3, 6 = 2 · 3 y 25 = 5² y reparte los exponentes:</p>
                    <Formula tex="= \dfrac{(2^2 \cdot 3)^3 \cdot 5^2}{(2 \cdot 3)^3 \cdot 5^2} = \dfrac{2^6 \cdot 3^3 \cdot 5^2}{2^3 \cdot 3^3 \cdot 5^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Tacha los factores iguales arriba y abajo y resta los exponentes de la base 2:</p>
                    <Formula tex="= 2^{6-3} = 2^3 = 8" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simplificación de (12³ · 5²) / (6³ · 25) descomponiendo en primos">
                    <text x={40} y={40} fontSize={13} fill={C.muted}>
                      {beat === 0 ? "1. Bases compuestas" : beat === 1 ? "2. Todo en factores primos" : "3. Tachamos factores comunes"}
                    </text>
                    {beat === 0 ? (
                      <>
                        <PrimeChips x={60} y={96} primes={[12, 12, 12, 5, 5]} r={18} />
                        <line x1={48} y1={146} x2={412} y2={146} stroke={C.ink} strokeWidth={2} />
                        <PrimeChips x={60} y={196} primes={[6, 6, 6, 25]} r={18} />
                      </>
                    ) : (
                      <>
                        <PrimeChips
                          x={36}
                          y={104}
                          primes={[2, 2, 2, 2, 2, 2, 3, 3, 3, 5, 5]}
                          dim={beat >= 2 ? [3, 4, 5, 6, 7, 8, 9, 10] : []}
                          r={14}
                        />
                        <line x1={36} y1={154} x2={444} y2={154} stroke={C.ink} strokeWidth={2} />
                        <PrimeChips
                          x={36}
                          y={204}
                          primes={[2, 2, 2, 3, 3, 3, 5, 5]}
                          dim={beat >= 2 ? [0, 1, 2, 3, 4, 5, 6, 7] : []}
                          r={14}
                        />
                        {beat >= 2 && (
                          <text x={240} y={276} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                            {hsub("Quedan 2 · 2 · 2 = 2³ = 8")}
                          </text>
                        )}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const r = 17;
        const gap = 42;
        const x0 = (n: number) => 240 - ((n - 1) * gap) / 2;
        const renderChip = (c: PowerChip, side: "num" | "den", idx: number, total: number) => {
          const cx = x0(total) + idx * gap;
          const cy = side === "num" ? 104 : 216;
          const sel = state.sel?.side === side && state.sel?.idx === idx;
          const color = chipColor(c.b);
          const isComp = c.b in SPLIT_MAP;
          return (
            <g
              key={`${side}-${idx}`}
              role="button"
              tabIndex={c.gone ? -1 : 0}
              aria-label={`${side === "num" ? "Numerador" : "Denominador"} ${c.b}`}
              aria-pressed={sel}
              style={{ cursor: c.gone ? "default" : "pointer" }}
              opacity={c.gone ? 0.24 : 1}
              onClick={() => setState((s) => pickPowerChip(s, side, idx))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setState((s) => pickPowerChip(s, side, idx));
                }
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill={sel ? `${color}88` : `${color}26`}
                stroke={color}
                strokeWidth={sel ? 3 : isComp ? 2.2 : 1.6}
                strokeDasharray={isComp ? "4 2" : undefined}
              />
              <text x={cx} y={cy + 6} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink} pointerEvents="none">
                {c.b}
              </text>
              {c.gone && <line x1={cx - r} y1={cy + r} x2={cx + r} y2={cy - r} stroke={C.ink} strokeWidth={2} pointerEvents="none" />}
            </g>
          );
        };

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Simplifica la fracción</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Descompón las fichas compuestas y tacha factores iguales arriba y abajo hasta dejar el resultado irreducible:</p>
                <Formula tex="\dfrac{10^2 \cdot 6^2}{2^2 \cdot 15^2}" />
                <Note tone="blue">
                  Pulsa una ficha con borde discontinuo (10, 6 o 15) para partirla en primos. Pulsa un primo de arriba y otro igual de abajo para tacharlos.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: simplificar (10² · 6²) / (2² · 15²)">
                  <text x={240} y={54} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Numerador: pulsa 10 o 6 para partir
                  </text>
                  <line x1={48} y1={160} x2={432} y2={160} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  <text x={240} y={272} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    Denominador: pulsa 15 para partir
                  </text>
                  <g data-notebook-interactive="true">
                    {state.num.map((c, i) => renderChip(c, "num", i, state.num.length))}
                    {state.den.map((c, j) => renderChip(c, "den", j, state.den.length))}
                  </g>
                  {solved && (
                    <text x={240} y={146} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent} pointerEvents="none">
                      {hsub("= 2² = 4")}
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
