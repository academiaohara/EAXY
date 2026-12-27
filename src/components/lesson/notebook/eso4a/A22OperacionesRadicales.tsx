"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { decimalNumber } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { PrimeChips } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
const LEFT = 78;
const RIGHT = 440;

const xPos = (v: number, min: number, max: number) => LEFT + ((v - min) / (max - min)) * (RIGHT - LEFT);
const snapInt = (px: number, min: number, max: number) => {
  const raw = min + ((px - LEFT) / (RIGHT - LEFT)) * (max - min);
  return Math.round(Math.max(min, Math.min(max, raw)));
};

export type RadicalOpsState = {
  a: number;
  b: number;
  c: number;
  k: number;
  checked: boolean;
};

export const INITIAL_RADICAL_OPS: RadicalOpsState = {
  a: 1,
  b: -5,
  c: 1,
  k: 0,
  checked: false,
};

const validate = (raw: unknown): RadicalOpsState => {
  const s = (raw ?? {}) as Partial<RadicalOpsState>;
  return {
    a: Math.round(num(s.a, INITIAL_RADICAL_OPS.a, 1, 8)),
    b: Math.round(num(s.b, INITIAL_RADICAL_OPS.b, -12, 0)),
    c: Math.round(num(s.c, INITIAL_RADICAL_OPS.c, 1, 8)),
    k: Math.round(num(s.k, INITIAL_RADICAL_OPS.k, -10, 6)),
    checked: s.checked === true,
  };
};

/**
 * Reto: reducir √63 − 5√28 + √112 a múltiplos de √7 y sumar sus coeficientes:
 * 3√7 − 10√7 + 4√7 = −3√7.
 */
export function checkRadicalSum(a: number, b: number, c: number, k: number) {
  if (a !== 3) {
    return {
      ok: false,
      message: `En el primer término pusiste ${es(a)}√7 = √${7 * a * a}. Como 63 = 9 · 7 = 3² · 7, sale un 3: √63 = 3√7.`,
    };
  }
  if (b !== -10) {
    return {
      ok: false,
      message: `En −5√28 pusiste ${es(b)}√7. Como √28 = √(4 · 7) = 2√7, al multiplicar por −5 queda −10√7.`,
    };
  }
  if (c !== 4) {
    return {
      ok: false,
      message: `En √112 pusiste ${es(c)}√7 = √${7 * c * c}. Como 112 = 16 · 7 = 4² · 7, √112 = 4√7.`,
    };
  }
  if (k !== -3) {
    return {
      ok: false,
      message: `Ya tienes 3√7 − 10√7 + 4√7, pero marcaste k = ${es(k)}. Suma los coeficientes: 3 − 10 + 4 = −3.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: √63 − 5√28 + √112 = 3√7 − 10√7 + 4√7 = −3√7.",
  };
}

export default function A22OperacionesRadicales() {
  const [state, setState] = useNotebookState("n4a-22", INITIAL_RADICAL_OPS, validate);
  const result = state.checked ? checkRadicalSum(state.a, state.b, state.c, state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Producto y potencia de radicales",
      beats: 3,
      tutor: {
        say: ["Para multiplicar radicales del mismo índice se multiplican sus radicandos y después se simplifica."],
        doubts: [
          {
            id: "potencia-radical",
            label: "¿Cómo entra un exponente en una raíz?",
            message: "(ⁿ√a)^k = ⁿ√(a^k). Por ejemplo, (∛(2³))⁴ = ∛(2¹²) = 2^(12/3) = 2⁴ = 16.",
          },
        ],
      },
    },
    {
      title: "Raíz de una raíz",
      beats: 3,
      tutor: {
        say: ["Al encadenar dos raíces se multiplican sus índices."],
        doubts: [
          {
            id: "no-se-suman",
            label: "¿Por qué ∛(√7) es ⁶√7 y no ⁵√7?",
            message: "En exponentes fraccionarios es (7^(1/2))^(1/3) = 7^((1/2)·(1/3)) = 7^(1/6) = ⁶√7: se multiplican.",
          },
        ],
      },
    },
    {
      title: "Sumar y restar: radicales idénticos",
      beats: 3,
      tutor: {
        say: ["Solo se suman o restan radicales con igual índice e igual radicando, sumando sus coeficientes."],
        doubts: [
          {
            id: "raiz-suma",
            label: "¿Por qué √2 + √3 no es √5?",
            message: "√2 + √3 ≈ 1,414 + 1,732 = 3,146, mientras que √5 ≈ 2,236. Nunca se suman radicandos.",
          },
        ],
      },
    },
    {
      title: "Reto: suma oculta con radicales",
      done: solved,
      tutor: {
        say: ["Extrae factores en cada término hasta dejarlos como múltiplos de √7 y luego ajusta el total k√7."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "63 = 9 · 7, 28 = 4 · 7 y 112 = 16 · 7. Recuerda multiplicar por −5 el 2 que sale de √28.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "a" as const, val: state.a, min: 1, max: 8, y: 66, tag: "√63 =", targetTex: (v: number) => `${es(v)}√7 = √${7 * v * v}`, color: C.curve },
    { key: "b" as const, val: state.b, min: -12, max: 0, y: 128, tag: "−5√28 =", targetTex: (v: number) => `${es(v)}√7`, color: C.secant },
    { key: "c" as const, val: state.c, min: 1, max: 8, y: 190, tag: "+√112 =", targetTex: (v: number) => `${es(v)}√7 = √${7 * v * v}`, color: C.curve },
    { key: "k" as const, val: state.k, min: -10, max: 6, y: 262, tag: "Total k =", targetTex: (v: number) => `${es(v)}√7`, color: solved ? C.tangent : C.point },
  ];

  return (
    <Notebook
      lessonId="n4a-22"
      title="Operaciones con radicales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL_RADICAL_OPS)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar y elevar">Producto y potencia de radicales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los radicales con el <strong>mismo índice</strong> se multiplican juntando sus radicandos:
                    </p>
                    <Formula tex="\sqrt[n]{a} \cdot \sqrt[n]{b} = \sqrt[n]{a \cdot b}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después de multiplicar, descompón y extrae factores:</p>
                    <Formula tex="\sqrt{15} \cdot \sqrt{20} = \sqrt{300} = \sqrt{10^2 \cdot 3} = 10\sqrt{3}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y en la potencia de un radical el exponente pasa al radicando:</p>
                    <Formula tex="(\sqrt[n]{a})^k = \sqrt[n]{a^k} \qquad (\sqrt[3]{2^3})^4 = \sqrt[3]{2^{12}} = 2^4 = 16" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Producto de √15 por √20 simplificado a 10√3">
                    <text x={40} y={36} fontSize={13} fill={C.muted}>
                      Mismo índice 2 → se juntan en un único radical
                    </text>

                    <rect x={44} y={56} width={150} height={58} rx={10} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={119} y={82} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.curve}>
                      √15
                    </text>
                    <text x={119} y={102} textAnchor="middle" fontSize={12} fill={C.muted}>
                      3 · 5
                    </text>

                    <text x={210} y={90} textAnchor="middle" fontSize={20} fill={C.ink}>
                      ·
                    </text>

                    <rect x={226} y={56} width={150} height={58} rx={10} fill={`${C.secant}14`} stroke={C.secant} strokeWidth={1.6} />
                    <text x={301} y={82} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                      √20
                    </text>
                    <text x={301} y={102} textAnchor="middle" fontSize={12} fill={C.muted}>
                      {hsub("2² · 5")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M210,122 V146" stroke={C.ink} strokeWidth={1.8} />
                        <path d="M210,150 l-5,-8 h10 z" fill={C.ink} />
                        <rect x={76} y={158} width={328} height={60} rx={10} fill={`${C.point}14`} stroke={C.point} strokeWidth={1.6} />
                        <text x={240} y={182} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.point}>
                          {hsub("√300 = √(2² · 5² · 3)")}
                        </text>
                        <g transform="translate(108, 200)">
                          <PrimeChips x={0} y={0} primes={[2, 2, 5, 5, 3]} dim={beat >= 2 ? [0, 1, 2, 3] : []} r={12} />
                        </g>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={272} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                        Salen 2 y 5 → 10√3 (y √5 · √20 = √100 = 10)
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
              <PageHeading eyebrow="Explicar; multiplicar índices">Raíz de una raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Al calcular la raíz de otra raíz, se conserva el radicando y se <strong>multiplican los índices</strong>:
                    </p>
                    <Formula tex="\sqrt[m]{\sqrt[n]{a}} = \sqrt[m \cdot n]{a}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se entiende al pasar a potencias fraccionarias y multiplicar los exponentes:</p>
                    <Formula tex="\sqrt[3]{\sqrt{7}} = \left(7^{1/2}\right)^{1/3} = 7^{\frac{1}{2}\cdot\frac{1}{3}} = 7^{1/6} = \sqrt[6]{7}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Error frecuente: los índices <strong>se multiplican</strong>, no se suman. {" "}
                      <span style={{ color: INK.red }}>{"∛(√7) ≠ ⁵√7"}</span>. Recuerda que √7 lleva índice 2.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Raíz cúbica de raíz cuadrada igual a raíz sexta multiplicando 3 por 2">
                    <rect x={44} y={48} width={392} height={82} rx={12} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={240} y={82} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.curve}>
                      {hsub("³√(²√7)")}
                    </text>
                    <text x={240} y={112} textAnchor="middle" fontSize={14} fill={C.muted}>
                      índice exterior 3 · índice interior 2
                    </text>

                    {beat >= 1 && (
                      <g>
                        <path d="M240,136 V160" stroke={C.ink} strokeWidth={1.8} />
                        <path d="M240,164 l-5,-8 h10 z" fill={C.ink} />
                        <rect x={76} y={172} width={328} height={64} rx={10} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.8} />
                        <text x={240} y={200} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.tangent}>
                          {hsub("(7^(1/2))^(1/3) = 7^(1/(2·3)) = ⁶√7")}
                        </text>
                        <text x={240} y={222} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {hsub("3 · 2 = 6 (también √(√5) = ⁴√5)")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={110} y={256} width={260} height={38} rx={8} fill={`${INK.red}12`} stroke={INK.red} strokeWidth={1.4} />
                        <text x={240} y={280} textAnchor="middle" fontSize={15} fontWeight={600} fill={INK.red}>
                          ¡No se suman! 3 + 2 = 5 es incorrecto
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
              <PageHeading eyebrow="Explicar; términos semejantes">Sumar y restar: solo radicales idénticos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Solo puedes sumar y restar radicales <strong>idénticos</strong> (mismo índice y mismo radicando), como monomios semejantes:
                    </p>
                    <Formula tex="7\sqrt{5} + 11\sqrt{5} - \sqrt{5} = 17\sqrt{5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Antes de rendirte, extrae factores de cada radical: la semejanza suele estar oculta:</p>
                    <Formula tex="\sqrt{32} + \sqrt{18} - \sqrt{50} = 4\sqrt{2} + 3\sqrt{2} - 5\sqrt{2} = 2\sqrt{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>{"√2 + √3 ≠ √5"}</span>. Si no son semejantes, la suma se deja indicada.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de longitudes √2 + √3 frente a √5 y suma de radicales semejantes">
                    <text x={40} y={34} fontSize={13} fill={C.muted}>
                      1. Semejanza oculta: todo a múltiplos de √2
                    </text>

                    <rect x={44} y={50} width={116} height={34} rx={7} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={102} y={72} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      √32 = 4√2
                    </text>
                    <text x={172} y={72} textAnchor="middle" fontSize={16} fill={C.ink}>
                      +
                    </text>
                    <rect x={184} y={50} width={116} height={34} rx={7} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={242} y={72} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                      √18 = 3√2
                    </text>
                    <text x={312} y={72} textAnchor="middle" fontSize={16} fill={C.ink}>
                      −
                    </text>
                    <rect x={324} y={50} width={116} height={34} rx={7} fill={`${C.secant}22`} stroke={C.secant} />
                    <text x={382} y={72} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                      √50 = 5√2
                    </text>

                    {beat >= 1 && (
                      <text x={240} y={114} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.tangent}>
                        (4 + 3 − 5)√2 = 2√2
                      </text>
                    )}

                    {beat >= 2 && (
                      <g>
                        <text x={40} y={156} fontSize={13} fill={INK.red}>
                          2. Comprobación en longitudes: √2 + √3 frente a √5
                        </text>
                        <rect x={44} y={172} width={120} height={28} rx={4} fill={`${C.curve}30`} stroke={C.curve} />
                        <text x={104} y={191} textAnchor="middle" fontSize={13} fill={C.curve}>
                          √2 ≈ {decimalNumber(Math.SQRT2, 2).plain}
                        </text>
                        <rect x={164} y={172} width={147} height={28} rx={4} fill={`${C.point}30`} stroke={C.point} />
                        <text x={237} y={191} textAnchor="middle" fontSize={13} fill={C.point}>
                          √3 ≈ {decimalNumber(Math.sqrt(3), 2).plain}
                        </text>
                        <text x={324} y={191} fontSize={13} fontWeight={600} fill={C.ink}>
                          ≈ {decimalNumber(Math.SQRT2 + Math.sqrt(3), 2).plain}
                        </text>

                        <rect x={44} y={220} width={190} height={28} rx={4} fill={`${INK.red}24`} stroke={INK.red} />
                        <text x={139} y={239} textAnchor="middle" fontSize={13} fill={INK.red}>
                          √5 ≈ {decimalNumber(Math.sqrt(5), 2).plain}
                        </text>
                        <text x={248} y={239} fontSize={13} fontWeight={600} fill={INK.red}>
                          ≠ √2 + √3
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const nowSum = state.a + state.b + state.c;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Suma oculta con radicales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Extrae factores para escribir cada término como múltiplo de √7 y coloca el resultado total <strong>k</strong>:
                </p>
                <Formula tex="\sqrt{63} - 5\sqrt{28} + \sqrt{112} = k\sqrt{7}" />
                <Note tone="blue">
                  Tu construcción: {es(state.a)}√7 {state.b < 0 ? `− ${es(-state.b)}` : `+ ${es(state.b)}`}√7 + {es(state.c)}√7 (suma {es(nowSum)}√7), y marcaste k = {es(state.k)}.
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: reducir √63 − 5√28 + √112 a k√7">
                  {tracks.map((tr) => {
                    const cx = xPos(tr.val, tr.min, tr.max);
                    const totalTicks = tr.max - tr.min;
                    return (
                      <g key={tr.key}>
                        {tr.key === "k" && (
                          <line x1={32} y1={222} x2={454} y2={222} stroke="#cbd5e6" strokeWidth={1.4} pointerEvents="none" />
                        )}
                        <text x={20} y={tr.y + 4} fontSize={12.5} fontWeight={600} fill={C.ink} pointerEvents="none">
                          {tr.tag}
                        </text>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke="#cbd5e6" strokeWidth={2} pointerEvents="none" />
                        {Array.from({ length: totalTicks + 1 }, (_, i) => {
                          const v = tr.min + i;
                          const px = xPos(v, tr.min, tr.max);
                          const showTickLabel = v === tr.min || v === tr.max || v === 0 || (totalTicks <= 8 ? i % 2 === 0 : i % 4 === 0);
                          return (
                            <g key={v} pointerEvents="none">
                              <line x1={px} y1={tr.y - 4} x2={px} y2={tr.y + 4} stroke={C.muted} strokeWidth={1} />
                              {showTickLabel && (
                                <text x={px} y={tr.y + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
                                  {es(v)}
                                </text>
                              )}
                            </g>
                          );
                        })}
                        <text x={cx} y={tr.y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={tr.color} pointerEvents="none">
                          {tr.targetTex(tr.val)}
                        </text>
                        <DraggablePoint
                          x={cx}
                          y={tr.y}
                          label={`Ajustar ${tr.tag}`}
                          color={tr.color}
                          step={(RIGHT - LEFT) / totalTicks}
                          onMove={(px) =>
                            setState((s) => ({
                              ...s,
                              [tr.key]: snapInt(px, tr.min, tr.max),
                              checked: false,
                            }))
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
