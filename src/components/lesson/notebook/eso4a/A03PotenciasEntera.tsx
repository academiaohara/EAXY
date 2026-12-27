"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { PrimeChips } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
/**
 * Reto: simplificar (−6)² · (−5)³ / [(−3)² · 5²]
 *  - Signo global: (−6)² (+) · (−5)³ (−) / [(−3)² (+) · 5² (+)] → −
 *  - Fichas arriba: [6, 6, 5, 5, 5] (cada 6 se parte en 2 · 3)
 *  - Fichas abajo:  [3, 3, 5, 5]
 *  - Tras tachar dos 3 y dos 5 quedan arriba [2, 2, 5] con signo − → −20.
 */
export type PowerFactorChip = { b: number; gone: boolean };

export type IntPowerState = {
  sign: 1 | -1;
  num: PowerFactorChip[];
  den: PowerFactorChip[];
  sel: { side: "num" | "den"; idx: number } | null;
  checked: boolean;
};

export const INITIAL_INT_POWER: IntPowerState = {
  sign: 1,
  num: [6, 6, 5, 5, 5].map((b) => ({ b, gone: false })),
  den: [3, 3, 5, 5].map((b) => ({ b, gone: false })),
  sel: null,
  checked: false,
};

const validList = (v: unknown, max: number): PowerFactorChip[] | null =>
  Array.isArray(v) && v.length <= max && v.every((c) => c && [2, 3, 5, 6].includes((c as PowerFactorChip).b))
    ? v.map((c) => ({ b: (c as PowerFactorChip).b, gone: (c as PowerFactorChip).gone === true }))
    : null;

const validate = (raw: unknown): IntPowerState => {
  const s = (raw ?? {}) as Partial<IntPowerState>;
  const num = validList(s.num, 8);
  const den = validList(s.den, 6);
  if (!num || !den) return INITIAL_INT_POWER;
  const sel =
    s.sel &&
    (s.sel.side === "num" || s.sel.side === "den") &&
    typeof s.sel.idx === "number" &&
    s.sel.idx >= 0 &&
    s.sel.idx < (s.sel.side === "num" ? num.length : den.length) &&
    !(s.sel.side === "num" ? num[s.sel.idx] : den[s.sel.idx])?.gone
      ? s.sel
      : null;
  return {
    sign: s.sign === -1 ? -1 : 1,
    num,
    den,
    sel,
    checked: s.checked === true,
  };
};

export function toggleIntPowerSign(s: IntPowerState): IntPowerState {
  return { ...s, sign: s.sign === 1 ? -1 : 1, checked: false };
}

/** Pulsa una ficha: si es 6 se descompone en 2 · 3; si es prima (2, 3 o 5), selecciona o tacha pareja arriba/abajo. */
export function pickIntPowerChip(s: IntPowerState, side: "num" | "den", idx: number): IntPowerState {
  const list = side === "num" ? s.num : s.den;
  const chip = list[idx];
  if (!chip || chip.gone) return s;

  if (chip.b === 6) {
    const nextList = [
      ...list.slice(0, idx),
      { b: 2, gone: false },
      { b: 3, gone: false },
      ...list.slice(idx + 1),
    ];
    return { ...s, [side]: nextList, sel: null, checked: false };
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
    ...s,
    num: s.num.map((c, k) => (k === numIdx ? { ...c, gone: true } : c)),
    den: s.den.map((c, k) => (k === denIdx ? { ...c, gone: true } : c)),
    sel: null,
    checked: false,
  };
}

/** Validador puro: signo − y factores primos restantes 2, 2, 5 (−20). */
export function checkIntPowerSimplify(s: IntPowerState) {
  if (s.sign !== -1) {
    return {
      ok: false,
      message: "Revisa el signo global: (−6)² y (−3)² tienen exponente par (+), pero (−5)³ tiene exponente impar (−).",
    };
  }
  const denLeft = s.den.filter((c) => !c.gone);
  if (denLeft.length > 0) {
    const hasSix = s.num.some((c) => !c.gone && c.b === 6);
    return {
      ok: false,
      message: hasSix
        ? `Quedan ${denLeft.length} fichas sin tachar en el denominador. Pulsa cada 6 de arriba para partirlo en 2 · 3 y tacha las parejas.`
        : `Quedan ${denLeft.length} fichas sin tachar en el denominador. Empareja los primos iguales arriba y abajo.`,
    };
  }
  const numLeft = s.num.filter((c) => !c.gone);
  if (numLeft.some((c) => c.b === 6)) {
    return {
      ok: false,
      message: "Parte todas las fichas 6 del numerador en 2 · 3 antes de terminar.",
    };
  }
  const sorted = numLeft.map((c) => c.b).sort((a, b) => a - b);
  if (sorted.length !== 3 || sorted[0] !== 2 || sorted[1] !== 2 || sorted[2] !== 5) {
    return {
      ok: false,
      message: "Revisa los factores que quedan en el numerador: deben quedar dos 2 y un 5 (2² · 5).",
    };
  }
  return {
    ok: true,
    message: "Conseguido: signo − por (−5)³ y factores restantes −(2² · 5) = −20.",
  };
}

export default function A03PotenciasEntera() {
  const [state, setState] = useNotebookState("n4a-03", INITIAL_INT_POWER, validate);
  const result = state.checked ? checkIntPowerSimplify(state) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Signo de la potencia y el paréntesis",
      beats: 3,
      tutor: {
        say: ["Con base negativa, exponente par da resultado positivo e impar negativo; sin paréntesis, el signo menos queda fuera."],
        doubts: [
          {
            id: "parentesis",
            label: "¿Por qué −3² = −9 y (−3)² = 9?",
            message: "En −3² la base es solo 3 y el menos espera fuera: −(3·3) = −9. En (−3)² el menos forma parte de la base.",
          },
        ],
      },
    },
    {
      title: "Misma base y potencia de potencia",
      beats: 3,
      tutor: {
        say: ["Al multiplicar potencias de igual base se suman exponentes; al dividir se restan; en potencia de potencia se multiplican."],
        doubts: [
          {
            id: "confundir",
            label: "¿Cómo simplificar (2³)⁴ · 2⁵?",
            message: "Primero (2³)⁴ = 2¹² (multiplicas); después 2¹² · 2⁵ = 2¹⁷ (sumas). Nunca sale 2⁶⁰ ni 4¹⁷.",
          },
        ],
      },
    },
    {
      title: "Potencia de un producto y combinadas",
      beats: 3,
      tutor: {
        say: ["La potencia se reparte en productos, nunca en sumas. En combinadas, paréntesis primero y potencias antes que productos."],
        doubts: [
          {
            id: "suma",
            label: "¿Por qué (2 + 3)² ≠ 2² + 3²?",
            message: "Porque (2 + 3)² = 25 y 2² + 3² = 13: faltan los dos rectángulos de 2 · 3.",
          },
        ],
      },
    },
    {
      title: "Reto: simplifica signo y factores",
      done: solved,
      tutor: {
        say: ["Fija primero el signo global de la fracción, parte cada 6 en 2 · 3 y tacha parejas iguales arriba y abajo."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "(−5)³ deja un signo menos, así que el resultado es negativo. Parte los dos 6 en 2 · 3 y tacha dos 3 y dos 5.",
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
      lessonId="n4a-03"
      title="Potencias de base entera y exponente natural"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_INT_POWER)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; base negativa y paréntesis">El signo y el paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En <strong>aⁿ</strong>, <em>a</em> es la base y <em>n</em> indica cuántos factores iguales se multiplican. Con base negativa, cada par de signos menos da <strong>+</strong>:
                  </p>
                  <Formula tex="(-2)^4 = +16 \qquad (-2)^5 = -32" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Sin paréntesis el menos queda fuera: <strong>−3² = −(3 · 3) = −9</strong>, distinto de{" "}
                      <strong>(−3)² = 9</strong>. Del mismo modo, <strong>−2⁴ = −16</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con un menos delante del paréntesis se calcula primero la potencia y luego el opuesto:{" "}
                      <strong>−(−10)⁵ = −(−100 000) = 100 000</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alternancia de signos en potencias de −2 y diferencia entre −3² y (−3)²">
                    <text x={36} y={36} fontSize={13.5} fontWeight={600} fill={C.muted}>
                      Cada factor (−2) cambia el signo:
                    </text>
                    {[
                      { exp: "¹", val: "−2", sign: "impar → −", col: INK.red },
                      { exp: "²", val: "+4", sign: "par → +", col: C.curve },
                      { exp: "³", val: "−8", sign: "impar → −", col: INK.red },
                      { exp: "⁴", val: "+16", sign: "par → +", col: C.curve },
                    ].map((item, i) => {
                      const x = 40 + i * 104;
                      return (
                        <g key={item.exp}>
                          <rect x={x} y={50} width={92} height={76} rx={8} fill={`${item.col}16`} stroke={item.col} strokeWidth={1.6} />
                          <text x={x + 46} y={76} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                            (−2){item.exp}
                          </text>
                          <text x={x + 46} y={100} textAnchor="middle" fontSize={17} fontWeight={700} fill={item.col}>
                            {item.val}
                          </text>
                          <text x={x + 46} y={118} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {item.sign}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={36} y={160} width={196} height={92} rx={10} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.6} />
                        <text x={134} y={190} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK.red}>
                          {hsub("−3² = −(3 · 3) = −9")}
                        </text>
                        <text x={134} y={222} textAnchor="middle" fontSize={13} fill={C.muted}>
                          La base es 3; el «−» espera fuera
                        </text>

                        <rect x={248} y={160} width={196} height={92} rx={10} fill={`${C.tangent}12`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={346} y={190} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          {hsub("(−3)² = (−3)(−3) = 9")}
                        </text>
                        <text x={346} y={222} textAnchor="middle" fontSize={13} fill={C.muted}>
                          El paréntesis incluye al «−»
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={288} textAnchor="middle" fontSize={14.5} fontWeight={600} fill={C.point}>
                        {hsub("−(−10)⁵ = −(−100 000) = +100 000")}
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
              <PageHeading eyebrow="Explicar; exponentes con misma base">Misma base y potencia de potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al multiplicar potencias de igual base se <strong>suman</strong> exponentes:
                  </p>
                  <Formula tex="a^m \cdot a^n = a^{m+n} \qquad (-2)^3 \cdot (-2)^5 = (-2)^8" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al dividir se <strong>restan</strong> porque cada factor de abajo tacha uno de arriba:
                    </p>
                    <Formula tex="\dfrac{a^m}{a^n} = a^{m-n} \qquad \dfrac{10^7}{10^4} = 10^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      En <strong>potencia de potencia</strong> se multiplican los exponentes: <strong>(aᵐ)ⁿ = aᵐ·ⁿ</strong>. Así,{" "}
                      <strong>(2³)⁴ · 2⁵ = 2¹² · 2⁵ = 2¹⁷</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma, resta y multiplicación de exponentes mediante fichas de factores">
                    <text x={44} y={36} fontSize={13.5} fontWeight={600} fill={C.curve}>
                      Producto: 3 factores + 5 factores = 8 factores
                    </text>
                    <PrimeChips x={44} y={66} primes={[2, 2, 2]} r={12} />
                    <text x={144} y={71} fontSize={18} fill={C.ink}>
                      ·
                    </text>
                    <PrimeChips x={158} y={66} primes={[2, 2, 2, 2, 2]} r={12} />
                    <text x={324} y={71} fontSize={15} fontWeight={600} fill={C.curve}>
                      {hsub("= (−2)⁸")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={120} fontSize={13.5} fontWeight={600} fill={C.secant}>
                          {hsub("Cociente 10⁷ : 10⁴ = 10³ (se tachan 4 parejas)")}
                        </text>
                        <PrimeChips x={44} y={148} primes={[10, 10, 10, 10, 10, 10, 10]} dim={[0, 1, 2, 3]} r={13} />
                        <line x1={44} y1={170} x2={300} y2={170} stroke={C.ink} strokeWidth={1.6} />
                        <PrimeChips x={44} y={192} primes={[10, 10, 10, 10]} dim={[0, 1, 2, 3]} r={13} />
                        <text x={324} y={175} fontSize={15} fontWeight={600} fill={C.secant}>
                          {hsub("= 10³")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={44} y={240} fontSize={13.5} fontWeight={600} fill={C.point}>
                          {hsub("(2³)⁴ · 2⁵ = 4 grupos de 3 doses más 5 = 2¹⁷")}
                        </text>
                        {[0, 1, 2, 3].map((g) => (
                          <g key={g}>
                            <rect
                              x={44 + g * 98}
                              y={252}
                              width={88}
                              height={36}
                              rx={7}
                              fill={`${C.point}14`}
                              stroke={C.point}
                              strokeDasharray="4 3"
                            />
                            <PrimeChips x={49 + g * 98} y={270} primes={[2, 2, 2]} r={10} />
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

        if (page === 2) {
          const u = 26;
          const x0 = 46;
          const y0 = 42;
          return (
            <>
              <PageHeading eyebrow="Explicar; repartir en productos y combinadas">Potencia de un producto y combinadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La potencia se reparte en productos en los dos sentidos: <strong>(a · b)ᵐ = aᵐ · bᵐ</strong>. Así se simplifica{" "}
                    <span style={{ whiteSpace: "nowrap" }}>3⁵ · 2⁵ = 6⁵</span> o:
                  </p>
                  <Formula tex="\dfrac{(-3)^5 \cdot (-3)^8 \cdot 5^4}{[(-3)^3]^3} = (-3)^4 \cdot 5^4 = 15^4 = 50\,625" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Con sumas <strong>no</strong> funciona: <strong>(2 + 3)² = 25</strong>, pero{" "}
                      <strong>2² + 3² = 13</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      En combinadas, las potencias van después de los paréntesis y antes de multiplicar:{" "}
                      <strong>(−3+1)³ + (5−8)⁴·(−1)⁹ − (−5)²·(−1)⁴ = −8 − 81 − 25 = −114</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de (2+3)² frente a 2²+3² y ejemplo de combinada con potencias">
                    <text x={x0} y={28} fontSize={13} fontWeight={600} fill={C.muted}>
                      {hsub("Por qué (2 + 3)² ≠ 2² + 3²")}
                    </text>
                    <rect x={x0} y={y0} width={2 * u} height={2 * u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={x0 + u} y={y0 + u + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                      {hsub("2² = 4")}
                    </text>
                    <rect x={x0 + 2 * u} y={y0 + 2 * u} width={3 * u} height={3 * u} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.6} />
                    <text x={x0 + 3.5 * u} y={y0 + 3.5 * u + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                      {hsub("3² = 9")}
                    </text>

                    <rect
                      x={x0 + 2 * u}
                      y={y0}
                      width={3 * u}
                      height={2 * u}
                      fill={beat >= 1 ? `${INK.red}3b` : "#fffef7"}
                      stroke={beat >= 1 ? INK.red : C.muted}
                      strokeDasharray={beat >= 1 ? undefined : "4 3"}
                      strokeWidth={1.5}
                    />
                    <rect
                      x={x0}
                      y={y0 + 2 * u}
                      width={2 * u}
                      height={3 * u}
                      fill={beat >= 1 ? `${INK.red}3b` : "#fffef7"}
                      stroke={beat >= 1 ? INK.red : C.muted}
                      strokeDasharray={beat >= 1 ? undefined : "4 3"}
                      strokeWidth={1.5}
                    />
                    {beat >= 1 && (
                      <g>
                        <text x={x0 + 3.5 * u} y={y0 + u + 5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={INK.red}>
                          2·3 = 6
                        </text>
                        <text x={x0 + u} y={y0 + 3.5 * u + 5} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={INK.red}>
                          2·3 = 6
                        </text>
                        <text x={x0 + 2.5 * u} y={y0 + 5 * u + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK.red}>
                          4 + 9 + 12 = 25 ≠ 13
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={210} y={42} width={246} height={240} rx={10} fill={`${C.point}10`} stroke={C.point} strokeWidth={1.5} />
                        <text x={333} y={72} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.point}>
                          {hsub("Jerarquía con (−1)ⁿ")}
                        </text>
                        <text x={333} y={108} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {hsub("1. (−3+1)³ + (5−8)⁴·(−1)⁹ − (−5)²·(−1)⁴")}
                        </text>
                        <text x={333} y={144} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {hsub("2. (−2)³ + (−3)⁴·(−1)⁹ − (−5)²·(−1)⁴")}
                        </text>
                        <text x={333} y={180} textAnchor="middle" fontSize={13} fill={C.ink}>
                          3. −8 + 81·(−1) − 25·1
                        </text>
                        <text x={333} y={216} textAnchor="middle" fontSize={13} fill={C.ink}>
                          4. −8 − 81 − 25
                        </text>
                        <text x={333} y={254} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          = −114
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const r = 17;
        const gap = 42;
        const xStart = (n: number) => 262 - ((n - 1) * gap) / 2;
        const renderChip = (c: PowerFactorChip, side: "num" | "den", idx: number, total: number) => {
          const cx = xStart(total) + idx * gap;
          const cy = side === "num" ? 106 : 214;
          const sel = state.sel?.side === side && state.sel?.idx === idx;
          const color = chipColor(c.b);
          const isComp = c.b === 6;
          return (
            <g
              key={`${side}-${idx}`}
              role="button"
              tabIndex={c.gone ? -1 : 0}
              aria-label={`${side === "num" ? "Numerador" : "Denominador"} ${c.b}`}
              aria-pressed={sel}
              style={{ cursor: c.gone ? "default" : "pointer" }}
              opacity={c.gone ? 0.24 : 1}
              onClick={() => setState((s) => pickIntPowerChip(s, side, idx))}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setState((s) => pickIntPowerChip(s, side, idx));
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Simplifica signo y factores</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Decide el signo final de la fracción, descompón las bases compuestas y tacha parejas iguales arriba y abajo:
                </p>
                <Formula tex="\dfrac{(-6)^2 \cdot (-5)^3}{(-3)^2 \cdot 5^2}" />
                <Note tone="blue">
                  Pulsa el botón del signo para alternar <strong>+</strong> / <strong>−</strong>. Pulsa cada <strong>6</strong> para partirlo en{" "}
                  <strong>2 · 3</strong> y luego empareja primos iguales arriba y abajo.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: simplificar (−6)² · (−5)³ / [(−3)² · 5²]">
                  <text x={262} y={54} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    {hsub("Numerador: (−6)² · (−5)³ → pulsa 6 para partir")}
                  </text>
                  <line x1={116} y1={160} x2={436} y2={160} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  <text x={262} y={272} textAnchor="middle" fontSize={13} fill={C.muted} pointerEvents="none">
                    {hsub("Denominador: (−3)² · 5²")}
                  </text>

                  <g data-notebook-interactive="true">
                    <g
                      role="button"
                      tabIndex={0}
                      aria-label={`Signo del resultado: ${state.sign > 0 ? "+" : "−"}`}
                      aria-pressed={state.sign < 0}
                      style={{ cursor: "pointer" }}
                      onClick={() => setState((s) => toggleIntPowerSign(s))}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setState((s) => toggleIntPowerSign(s));
                        }
                      }}
                    >
                      <rect
                        x={40}
                        y={136}
                        width={52}
                        height={48}
                        rx={10}
                        fill={state.sign < 0 ? `${INK.red}24` : `${C.curve}20`}
                        stroke={state.sign < 0 ? INK.red : C.curve}
                        strokeWidth={2.2}
                      />
                      <text
                        x={66}
                        y={169}
                        textAnchor="middle"
                        fontSize={28}
                        fontWeight={700}
                        fill={state.sign < 0 ? INK.red : C.curve}
                        pointerEvents="none"
                      >
                        {state.sign < 0 ? "−" : "+"}
                      </text>
                    </g>

                    {state.num.map((c, i) => renderChip(c, "num", i, state.num.length))}
                    {state.den.map((c, j) => renderChip(c, "den", j, state.den.length))}
                  </g>

                  {solved && (
                    <text x={262} y={146} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent} pointerEvents="none">
                      {hsub("= −(2² · 5) = −20")}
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
