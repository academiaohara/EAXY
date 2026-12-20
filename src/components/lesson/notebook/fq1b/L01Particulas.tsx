"use client";

import { Control } from "../fq4/laboratorio";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENTS, ELEMENT_NAMES } from "../fq2/atomo";
import { AtomoSketch, FosilDatacionSketch, LaminaOroSketch, SalCristalSketch } from "./tema1-sketches";

/** Física y Química 1.º Bachillerato · 01 Estructura atómica · 1. Modelos atómicos y partículas subatómicas. */

/** Reto: construir el ion ³⁵Cl⁻ → 17 protones, 18 neutrones y 18 electrones. */
export const TARGET = { p: 17, n: 18, e: 18 } as const;
export const MAX_P = 18;
export const MAX_NE = 20;

type State = { p: number; n: number; e: number; checked: boolean };
const INITIAL: State = { p: 1, n: 0, e: 1, checked: false };
const inRange = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!inRange(s.p, MAX_P) || !inRange(s.n, MAX_NE) || !inRange(s.e, MAX_NE)) return INITIAL;
  return { p: s.p as number, n: s.n as number, e: s.e as number, checked: s.checked === true };
};

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) =>
  String(n)
    .split("")
    .map((c) => SUP[c])
    .join("");

/** Carga escrita como superíndice: 0 → «», −1 → «⁻», +2 → «²⁺». */
export function chargeSup(q: number) {
  if (q === 0) return "";
  const mag = Math.abs(q) === 1 ? "" : sup(Math.abs(q));
  return `${mag}${q > 0 ? "⁺" : "⁻"}`;
}
/** Notación de la especie construida, p. ej. «³⁵Cl⁻». */
export function notation(p: number, n: number, e: number) {
  if (p === 0) return "—";
  return `${sup(p + n)}${ELEMENTS[p]}${chargeSup(p - e)}`;
}
const signed = (q: number) => (q > 0 ? `+${q}` : q < 0 ? `−${-q}` : "0");

export function checkChloride(p: number, n: number, e: number) {
  if (p !== TARGET.p) {
    if (p === 0) return { ok: false, message: "Sin protones no hay elemento: el número atómico Z cuenta los protones." };
    return { ok: false, message: `Con ${p} protones el núcleo es de ${ELEMENT_NAMES[p]}: Z define el elemento. El cloro tiene Z = 17.` };
  }
  if (p + n !== 35) return { ok: false, message: `A = ${p} + ${n} = ${p + n}. El número másico cuenta protones y neutrones, y tiene que ser 35.` };
  if (e !== TARGET.e)
    return {
      ok: false,
      message: `Carga = ${p} − ${e} = ${signed(p - e)}. El ion cloruro tiene carga 1−: le sobra un electrón respecto a los protones.`,
    };
  return { ok: true, message: "Conseguido: 17 protones, 35 − 17 = 18 neutrones y 18 electrones. Un electrón más que protones: carga 1−." };
}

export default function L01Particulas() {
  const [state, setState] = useNotebookState("fq1b-01", INITIAL, validate);
  const result = state.checked ? checkChloride(state.p, state.n, state.e) : null;
  const solved = result?.ok === true;
  const set = (key: "p" | "n" | "e") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));

  const zMatch = state.p === TARGET.p;
  const aMatch = state.p + state.n === 35;
  const qMatch = state.p - state.e === -1;

  const pages: NotebookPage[] = [
    {
      title: "De Thomson a Rutherford",
      beats: 2,
      tutor: {
        say: ["Cada modelo atómico nació de un experimento que el anterior no podía explicar."],
        doubts: [
          {
            id: "oro",
            label: "¿Por qué casi todas las partículas α atravesaban el oro?",
            message: "Porque el átomo es casi vacío: el núcleo mide unos 10⁻¹⁵ m y el átomo unos 10⁻¹⁰ m.",
          },
        ],
      },
    },
    {
      title: "Número atómico y número másico",
      beats: 2,
      tutor: {
        say: ["Z cuenta los protones y decide el elemento; A suma protones y neutrones."],
        doubts: [
          {
            id: "isotopo",
            label: "¿Qué tienen en común dos isótopos?",
            message: "El mismo Z, luego son el mismo elemento, con distinto número de neutrones y por tanto distinto A.",
          },
        ],
      },
    },
    {
      title: "Construye el ion ³⁵Cl⁻",
      done: solved,
      tutor: {
        say: ["Monta el ion cloruro-35 eligiendo cuántos protones, neutrones y electrones tiene."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El cloro tiene Z = 17. Neutrones = A − Z. Carga = protones − electrones." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-01"
      title="Modelos atómicos y partículas subatómicas"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; del pudín al núcleo">De Thomson a Rutherford</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Thomson (1897) descubre el electrón y propone una esfera de carga positiva con los electrones incrustados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Rutherford (1911) lanza partículas α contra una lámina de oro: casi todas pasan, pero unas pocas rebotan. Hay un núcleo pequeño,
                      denso y positivo.
                    </p>
                    <Note tone="blue">Su modelo no explica por qué el electrón no cae al núcleo ni los espectros de rayas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Modelo de Thomson y experimento de Rutherford">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    {beat === 0 && (
                      <g>
                        <rect x={34} y={28} width={174} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                        <text x={121} y={44} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          Modelo de Thomson (1904)
                        </text>
                        <AtomoSketch x={418} y={56} w={50} opacity={0.9} />
                        <circle cx={228} cy={166} r={86} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2.2} />
                        <text x={228} y={102} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          + + + esfera positiva + + +
                        </text>
                        {[
                          [186, 130],
                          [266, 124],
                          [220, 166],
                          [278, 178],
                          [178, 198],
                          [244, 220],
                        ].map(([x, y], i) => (
                          <g key={i}>
                            <circle cx={x} cy={y} r={9} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} />
                            <text x={x} y={y + 3.5} textAnchor="middle" fontSize={11} fontWeight={700} fill="#fffef7">
                              −
                            </text>
                          </g>
                        ))}
                        <rect x={126} y={266} width={204} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                        <text x={228} y={282} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          electrones (−) incrustados en masa (+)
                        </text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <rect x={34} y={28} width={214} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                        <text x={141} y={44} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          Experimento de Rutherford (1911)
                        </text>
                        <path d="M 358,56 A 110,110 0 0,1 358,274" fill="none" stroke={C.muted} strokeWidth={3} strokeDasharray="6 4" />
                        <rect x={264} y={62} width={10} height={206} rx={2} fill="#e3c35a" stroke={C.ink} strokeWidth={1.6} />
                        {[94, 130, 194, 230].map((y) => (
                          <path key={y} d={`M54 ${y}H410l-9 -4m9 4l-9 4`} stroke={C.secant} strokeWidth="2" fill="none" />
                        ))}
                        <path d="M54,162 H264 L112,102l7,8m-7,-8l11,-1" fill="none" stroke={C.derivative} strokeWidth={2.4} />
                        <path d="M54,148 L264,154 L394,104l-10,-1m10,1l-7,8" fill="none" stroke={C.curve} strokeWidth={1.8} strokeDasharray="4 3" />
                        <circle cx={269} cy={162} r={5} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                        <rect x={286} y={32} width={116} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                        <text x={344} y={47} textAnchor="middle" fontSize={11} fill={C.muted}>
                          lámina de oro
                        </text>
                        <rect x={284} y={149} width={76} height={22} rx={11} fill="#fffef7" stroke={C.derivative} />
                        <text x={322} y={164} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                          núcleo (+)
                        </text>
                        <LaminaOroSketch x={86} y={252} w={64} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Z, A y carga">Número atómico y número másico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Protón: carga +e, masa ≈ 1 u. Neutrón: sin carga, ≈ 1 u. Electrón: carga −e, unas 1836 veces más ligero.</p>
                    <Formula tex="{}^{A}_{Z}\mathrm{X}^{q}\qquad A = Z + N" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el átomo pierde electrones queda un catión (+); si los gana, un anión (−). La carga es protones menos electrones.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Notación de un núcleo con Z, A y carga">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={34} y={28} width={174} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                    <text x={121} y={44} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Notación del átomo o ion
                    </text>

                    <rect x={180} y={84} width={120} height={116} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.5} />
                    <text x={240} y={170} textAnchor="middle" fontSize={78} fontWeight={700} fill={C.ink}>
                      C
                    </text>
                    <text x={198} y={114} textAnchor="end" fontSize={26} fontWeight={700} fill={C.secant}>
                      12
                    </text>
                    <text x={198} y={182} textAnchor="end" fontSize={26} fontWeight={700} fill={C.derivative}>
                      6
                    </text>

                    <line x1={124} y1={104} x2={160} y2={104} stroke={C.secant} strokeWidth={2} />
                    <rect x={30} y={90} width={96} height={26} rx={10} fill="#fffef7" stroke={C.secant} />
                    <text x={78} y={107} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                      A = p + n
                    </text>

                    <line x1={124} y1={174} x2={168} y2={174} stroke={C.derivative} strokeWidth={2} />
                    <rect x={30} y={160} width={96} height={26} rx={10} fill="#fffef7" stroke={C.derivative} />
                    <text x={78} y={177} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                      Z = p
                    </text>

                    <FosilDatacionSketch x={402} y={248} w={54} />
                    <rect x={282} y={266} width={166} height={24} rx={10} fill="#fffef7" stroke="#d9d0be" />
                    <text x={365} y={282} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {hsub("isótopos: ¹²C y ¹⁴C (Z = 6)")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={284} y={114} fontSize={26} fontWeight={700} fill={C.curve}>
                          2+
                        </text>
                        <line x1={314} y1={104} x2={336} y2={104} stroke={C.curve} strokeWidth={2} />
                        <rect x={336} y={90} width={110} height={26} rx={10} fill="#fffef7" stroke={C.curve} />
                        <text x={391} y={107} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                          carga = p − e
                        </text>
                        <rect x={34} y={224} width={230} height={28} rx={12} fill="#fffef7" stroke="#d9d0be" />
                        <text x={149} y={242} textAnchor="middle" fontSize={12} fill={C.ink}>
                          6 protones · 6 neutrones · 4 electrones
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el ion ³⁵Cl⁻</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Monta el ion ³⁵Cl⁻ (cloruro-35): elige cuántos protones, neutrones y electrones tiene.</p>
                <p className="nb-caption">
                  Añade partículas de una en una o en grupos de cinco. Retira una con el signo −. Fíjate en qué cambia la masa y qué cambia la carga.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: protones, neutrones y electrones del ion cloruro">
                  <rect x={14} y={10} width={250} height={198} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <Atom cx={139} cy={108} protons={state.p} neutrons={state.n} electrons={state.e} scale={0.74} />

                  <rect x={274} y={10} width={192} height={198} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={290} y={32} fontSize={11.5} fontWeight={600} fill={C.muted}>
                    Especie construida
                  </text>
                  <SalCristalSketch x={436} y={29} w={32} opacity={0.92} />

                  <rect x={290} y={48} width={160} height={60} rx={10} fill="#fffef7" stroke="#d9d0be" />
                  <text
                    style={{ fontFamily: "system-ui, sans-serif" }}
                    x={370}
                    y={84}
                    textAnchor="middle"
                    fontSize={30}
                    fontWeight={700}
                    fill={solved ? C.tangent : C.ink}
                  >
                    {notation(state.p, state.n, state.e)}
                  </text>
                  <text x={370} y={102} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    {state.p > 0 ? ELEMENT_NAMES[state.p] : "sin núcleo"}
                  </text>

                  {[
                    { y: 118, ok: zMatch, text: `Z = ${state.p} (protones)`, color: C.derivative },
                    { y: 146, ok: aMatch, text: `A = ${state.p + state.n} (p + n)`, color: C.secant },
                    { y: 174, ok: qMatch, text: `carga = ${signed(state.p - state.e)}`, color: C.curve },
                  ].map((pill) => (
                    <g key={pill.y}>
                      <rect
                        x={290}
                        y={pill.y}
                        width={160}
                        height={22}
                        rx={8}
                        fill={pill.ok ? `${C.tangent}18` : "#fffef7"}
                        stroke={pill.ok ? C.tangent : "#d9d0be"}
                      />
                      <text
                        x={370}
                        y={pill.y + 15}
                        textAnchor="middle"
                        fontSize={11.5}
                        fontWeight={pill.ok ? 700 : 500}
                        fill={pill.ok ? C.tangent : C.ink}
                      >
                        {pill.text}
                      </text>
                    </g>
                  ))}

                  {(["p", "n", "e"] as const).map((key, i) => {
                    const color = [C.derivative, C.muted, C.curve][i];
                    const name = ["Protones", "Neutrones", "Electrones"][i];
                    return (
                      <g key={key} transform={`translate(${14 + 153 * i} 219)`}>
                        <rect width="146" height="93" rx="12" stroke={color} fill="#f7fafb" />
                        <circle cx="21" cy="23" r="13" fill={color} />
                        <text x="21" y="28" textAnchor="middle" fill="white" fontSize="16">
                          {["+", "0", "−"][i]}
                        </text>
                        <text x="40" y="28" fill={C.ink} fontSize="14">
                          {name} · {state[key]}
                        </text>
                        {[-1, 1, 5].map((delta, j) => (
                          <Control
                            key={delta}
                            label={`${name} ${delta < 0 ? "menos" : "más"} ${Math.abs(delta)}`}
                            disabled={state[key] + delta < 0 || state[key] + delta > (key === "p" ? MAX_P : MAX_NE)}
                            act={() => set(key)(state[key] + delta)}
                          >
                            <rect x={7 + j * 45} y="45" width="41" height="38" rx="9" stroke={color} fill={delta === 5 ? color : "white"} />
                            <text x={27 + j * 45} y="70" textAnchor="middle" fontSize="17" fill={delta === 5 ? "white" : C.ink}>
                              {delta === -1 ? "−1" : `+${delta}`}
                            </text>
                          </Control>
                        ))}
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
