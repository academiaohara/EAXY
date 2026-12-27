"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENT_NAMES, ELEMENTS, Piece } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 2. Partículas del átomo y números atómico y másico. */

/** Reto: construir un átomo neutro de carbono-14 (Z = 6, A = 14). */
type State = { p: number; n: number; e: number; checked: boolean };
const INITIAL: State = { p: 3, n: 3, e: 3, checked: false };
const count = (v: unknown, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 10 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: count(s.p, 3), n: count(s.n, 3), e: count(s.e, 3), checked: s.checked === true };
};

export function checkAtom(p: number, n: number, e: number) {
  if (p !== 6) return { ok: false, message: p === 0 ? "Sin protones no hay elemento." : `Con ${p} protones es ${ELEMENT_NAMES[p] ?? "otro elemento"}, no carbono: el carbono tiene Z = 6.` };
  if (p + n !== 14) return { ok: false, message: `Es carbono, pero su número másico es ${p + n}: para el carbono-14 tienen que sumar 14 protones y neutrones.` };
  if (e !== p) return { ok: false, message: `Tiene ${e} electrones y ${p} protones: es un ion de carga ${p - e > 0 ? "+" : "−"}${Math.abs(p - e)}, no un átomo neutro.` };
  return { ok: true, message: "Conseguido: 6 protones, 8 neutrones y 6 electrones. Carbono-14, neutro." };
}

export default function L17Particulas() {
  const [state, setState] = useNotebookState("fq2-17", INITIAL, validate);
  const result = state.checked ? checkAtom(state.p, state.n, state.e) : null;
  const set = (k: "p" | "n" | "e") => (v: number) => setState((s) => (s[k] === v ? s : { ...s, [k]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Protones, neutrones y electrones",
      beats: 2,
      tutor: {
        say: ["El átomo tiene un núcleo con protones y neutrones y, alrededor, los electrones."],
        doubts: [{ id: "masa", label: "¿Pesan lo mismo?", message: "El protón y el neutrón casi igual; el electrón es unas 1 800 veces más ligero." }],
      },
    },
    {
      title: "Número atómico y número másico",
      beats: 2,
      tutor: {
        say: ["Z cuenta protones; A cuenta protones y neutrones."],
        doubts: [{ id: "identifica", label: "¿Qué número dice qué elemento es?", message: "Z, el número de protones. Todos los átomos de carbono tienen 6." }],
      },
    },
    {
      title: "Construye un átomo",
      done: result?.ok === true,
      tutor: {
        say: ["Construye un átomo neutro de carbono-14."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Carbono: Z = 6. Carbono-14: A = 14, así que N = 14 − 6. Neutro: tantos electrones como protones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-17" title="Partículas del átomo y números atómico y másico" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres partículas">Protones, neutrones y electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el núcleo: <strong>protones</strong>, con carga positiva, y <strong>neutrones</strong>, sin carga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Alrededor: los <strong>electrones</strong>, con carga negativa. En un átomo neutro hay tantos electrones como protones.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de litio con sus partículas">
                    <rect x={18} y={64} width={166} height={152} rx={10} fill="#fffef7" stroke={`${C.muted}55`} strokeWidth={1.2} />

                    <circle cx={42} cy={96} r={8.5} fill={C.derivative} stroke="#fffef7" strokeWidth={1} />
                    <circle cx={39.4} cy={93.4} r={1.8} fill="#ffffff" opacity={0.45} />
                    <path d="M38.5,96 H45.5 M42,92.5 V99.5" stroke="#fffef7" strokeWidth={1.5} strokeLinecap="round" />
                    <text x={58} y={94} fontSize={13.5} fontWeight={600} fill={C.derivative}>
                      protón (+)
                    </text>
                    <text x={58} y={108} fontSize={11} fill={C.muted}>
                      en el núcleo
                    </text>

                    <circle cx={42} cy={140} r={8.5} fill={C.muted} stroke="#fffef7" strokeWidth={1} />
                    <circle cx={39.4} cy={137.4} r={1.8} fill="#ffffff" opacity={0.4} />
                    <circle cx={42} cy={140} r={3} fill="none" stroke="#fffef7" strokeWidth={1.4} />
                    <text x={58} y={138} fontSize={13.5} fontWeight={600} fill={C.ink}>
                      neutrón (0)
                    </text>
                    <text x={58} y={152} fontSize={11} fill={C.muted}>
                      en el núcleo
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.25}>
                      <circle cx={42} cy={184} r={8.5} fill={C.curve} stroke="#123a7a" strokeWidth={1} />
                      <circle cx={39.4} cy={181.4} r={1.8} fill="#ffffff" opacity={0.5} />
                      <line x1={38.5} x2={45.5} y1={184} y2={184} stroke="#fffef7" strokeWidth={1.7} strokeLinecap="round" />
                      <text x={58} y={182} fontSize={13.5} fontWeight={600} fill={C.curve}>
                        electrón (−)
                      </text>
                      <text x={58} y={196} fontSize={11} fill={C.muted}>
                        en las capas
                      </text>
                    </g>

                    <Atom cx={302} cy={150} protons={3} neutrons={4} electrons={beat >= 1 ? 3 : 0} scale={1.12} />

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <line x1={404} x2={394} y1={150} y2={150} stroke={C.curve} strokeWidth={1.2} />
                      <path d={arrowHeadPath(404, 150, 389, 150, 6.5)} fill={C.curve} />
                      <text x={410} y={154} fontSize={12.5} fontWeight={600} fill={C.curve}>
                        capas
                      </text>
                    </g>

                    <text x={240} y={286} textAnchor="middle" fontSize={13.5} fill={C.ink}>
                      {hsub(beat >= 1 ? "Litio neutro: 3 p⁺, 4 n⁰ y 3 e⁻ (misma carga + y −)" : "Núcleo del litio: 3 p⁺ (+) y 4 n⁰ (sin carga)")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Z y A">Número atómico y número másico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>número atómico</strong>, Z, es el número de protones. Identifica el elemento.</p>
                    <Formula tex="Z = \text{protones}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>número másico</strong>, A, suma protones y neutrones. Un sodio con 11 protones y 12 neutrones:</p>
                    <Formula tex="A = 11 + 12 = 23 \qquad N = A - Z" />
                    <Note tone="blue">Se escribe con A arriba y Z abajo, a la izquierda del símbolo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Notación del sodio-23">
                    <rect x={166} y={66} width={164} height={138} rx={12} fill="#fffef7" stroke={`${C.muted}66`} strokeWidth={1.4} />
                    <text x={272} y={162} textAnchor="middle" fontSize={62} fontWeight={700} fill={C.ink}>
                      Na
                    </text>
                    <text x={210} y={112} textAnchor="end" fontSize={30} fontWeight={700} fill={C.secant} opacity={beat >= 1 ? 1 : 0.2}>
                      23
                    </text>
                    <text x={210} y={178} textAnchor="end" fontSize={30} fontWeight={700} fill={C.derivative}>
                      11
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <line x1={122} x2={154} y1={102} y2={102} stroke={C.secant} strokeWidth={1.6} />
                      <path d={arrowHeadPath(122, 102, 160, 102, 7.5)} fill={C.secant} />
                      <text x={114} y={101} textAnchor="end" fontSize={15} fontWeight={700} fill={C.secant}>
                        A = 23
                      </text>
                      <text x={114} y={118} textAnchor="end" fontSize={11.5} fill={C.muted}>
                        protones + neutrones
                      </text>
                    </g>

                    <line x1={122} x2={154} y1={168} y2={168} stroke={C.derivative} strokeWidth={1.6} />
                    <path d={arrowHeadPath(122, 168, 160, 168, 7.5)} fill={C.derivative} />
                    <text x={114} y={167} textAnchor="end" fontSize={15} fontWeight={700} fill={C.derivative}>
                      Z = 11
                    </text>
                    <text x={114} y={184} textAnchor="end" fontSize={11.5} fill={C.muted}>
                      protones
                    </text>

                    <line x1={374} x2={342} y1={138} y2={138} stroke={C.ink} strokeWidth={1.5} />
                    <path d={arrowHeadPath(374, 138, 336, 138, 7.5)} fill={C.ink} />
                    <text x={382} y={136} textAnchor="start" fontSize={14} fontWeight={700} fill={C.ink}>
                      símbolo
                    </text>
                    <text x={382} y={153} textAnchor="start" fontSize={12.5} fill={C.muted}>
                      sodio
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={68} y={232} width={344} height={46} rx={10} fill={`${C.secant}10`} stroke={`${C.secant}44`} strokeWidth={1.1} />
                        <circle cx={96} cy={255} r={6} fill={C.derivative} />
                        <text x={109} y={260} fontSize={13.5} fill={C.derivative}>
                          11 protones
                        </text>
                        <text x={197} y={260} textAnchor="middle" fontSize={14} fill={C.muted}>
                          +
                        </text>
                        <circle cx={216} cy={255} r={6} fill={C.muted} />
                        <text x={229} y={260} fontSize={13.5} fill={C.muted}>
                          12 neutrones
                        </text>
                        <text x={326} y={260} textAnchor="middle" fontSize={14} fill={C.muted}>
                          =
                        </text>
                        <text x={340} y={260} fontSize={14.5} fontWeight={700} fill={C.secant}>
                          A = 23
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye un átomo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye un átomo neutro de carbono-14.</p>
                <p className="nb-caption">Pasa partículas de la reserva al átomo pulsando sobre ellas. Para devolverlas, pulsa las del lado del átomo. Observa qué cambia en el símbolo.</p>
                <Formula tex={`Z = ${state.p} \\quad A = ${state.p + state.n} \\quad \\text{carga} = ${state.p - state.e > 0 ? "+" : ""}${state.p - state.e}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir un átomo con una reserva de partículas">
                  <rect x={70} y={14} width={108} height={54} rx={8} fill="#fffef7" stroke={solved ? C.tangent : `${C.muted}66`} strokeWidth={1.3} />
                  <text x={106} y={34} textAnchor="end" fontSize={14} fontWeight={700} fill={C.secant}>
                    {state.p + state.n}
                  </text>
                  <text x={106} y={58} textAnchor="end" fontSize={14} fontWeight={700} fill={C.derivative}>
                    {state.p}
                  </text>
                  <text x={142} y={50} textAnchor="middle" fontSize={25} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {state.p > 0 ? ELEMENTS[state.p] : "?"}
                  </text>
                  <Atom cx={124} cy={176} protons={state.p} neutrons={state.n} electrons={state.e} scale={0.9} />
                  <text x={124} y={300} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {state.p > 0 ? `${ELEMENTS[state.p]} · ${ELEMENT_NAMES[state.p]}` : "sin elemento"}
                  </text>
                  <text x={292} y={38} textAnchor="middle" fill={C.ink} fontSize={15}>En el átomo</text>
                  <text x={412} y={38} textAnchor="middle" fill={C.ink} fontSize={15}>Reserva</text>
                  {(["p", "n", "e"] as const).map((key, row) => {
                    const value = state[key];
                    const color = [C.derivative, C.muted, C.curve][row];
                    const name = ["Protones", "Neutrones", "Electrones"][row];
                    return (
                      <g key={key} transform={`translate(0 ${52 + row * 84})`}>
                        <text x={245} y={13} fontSize={14} fill={color} fontWeight={700}>{name} · {value}</text>
                        {[false, true].map((reserve) => {
                          const count = reserve ? 10 - value : value;
                          return (
                            <g key={String(reserve)} transform={`translate(${reserve ? 361 : 241} 21)`}>
                              <Piece disabled={!count} label={`${reserve ? "Añadir" : "Devolver"} · ${name}. ${value} en el átomo`}
                                act={() => set(key)(value + (reserve ? 1 : -1))}>
                                <rect width={102} height={48} rx={9} stroke={color} strokeOpacity={0.45} fill={reserve ? "#fffef7" : `${color}10`} />
                                {Array.from({ length: 10 }, (_, j) => (
                                  <g key={j} transform={`translate(${15 + j % 5 * 18} ${15 + Math.floor(j / 5) * 18})`}>
                                    <circle r={7} fill={j < count ? color : "none"} stroke={color} strokeOpacity={j < count ? 1 : 0.18} />
                                    {j < count && key !== "n" && <path d={key === "p" ? "M-3 0 H3 M0 -3 V3" : "M-3 0 H3"} stroke="#fff" strokeWidth={1.6} />}
                                  </g>
                                ))}
                              </Piece>
                            </g>
                          );
                        })}
                        <path d="M357 42 h-10 l4 -4 M347 48 h10 l-4 4" stroke={C.muted} fill="none" strokeWidth={1.5} />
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
