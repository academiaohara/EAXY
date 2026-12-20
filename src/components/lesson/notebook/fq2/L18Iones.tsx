"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, curvedArrow } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, Piece, shells } from "./atomo";

import { hsub } from "../svg-sub";
/** Física y Química 2.º ESO · 04 Estructura de la materia · 3. Iones e isótopos. */

/** Reto: el magnesio (Z = 12) pierde electrones hasta ser Mg²⁺. */
export const MG = 12;
type State = { e: number; checked: boolean };
const INITIAL: State = { e: 12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { e: typeof s.e === "number" && Number.isInteger(s.e) && s.e >= 0 && s.e <= 14 ? s.e : 12, checked: s.checked === true };
};

const SUP_DIGITS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const ionSymbol = (sym: string, protons: number, electrons: number) => {
  const q = protons - electrons;
  if (q === 0) return sym;
  const mag = Math.abs(q);
  const digits = mag > 1 ? String(mag).replace(/[0-9]/g, (d) => SUP_DIGITS[Number(d)]!) : "";
  return `${sym}${digits}${q > 0 ? "⁺" : "⁻"}`;
};

export const chargeText = (protons: number, electrons: number) => {
  const q = protons - electrons;
  return q === 0 ? "neutro" : `${Math.abs(q)}${q > 0 ? "+" : "−"}`;
};

export function checkIon(e: number) {
  if (e === 10) return { ok: true, message: "Conseguido: 12 protones y 10 electrones, carga 2+. Es el ion Mg²⁺: ha perdido los dos electrones de su última capa." };
  if (e === MG) return { ok: false, message: "Así es un átomo neutro: tantos electrones como protones. Para Mg²⁺ tiene que perder electrones." };
  if (e > MG) return { ok: false, message: `Con ${e} electrones el ion es negativo: ha ganado electrones en vez de perderlos.` };
  return { ok: false, message: `Con ${e} electrones la carga sería ${chargeText(MG, e)}, no 2+.` };
}

export default function L18Iones() {
  const [state, setState] = useNotebookState("fq2-18", INITIAL, validate);
  const result = state.checked ? checkIon(state.e) : null;

  const pages: NotebookPage[] = [
    {
      title: "Los iones",
      beats: 2,
      tutor: {
        say: ["Un ion es un átomo que ha ganado o perdido electrones. Los protones no cambian."],
        doubts: [{ id: "protones", label: "¿Y si cambian los protones?", message: "Entonces sería otro elemento. Los protones no se ganan ni se pierden en una reacción química." }],
      },
    },
    {
      title: "Los isótopos",
      beats: 2,
      tutor: {
        say: ["Los isótopos son átomos del mismo elemento con distinto número de neutrones."],
        doubts: [{ id: "c14", label: "¿Para qué sirve el carbono-14?", message: "Es radiactivo y se desintegra poco a poco: permite saber la edad de restos de seres vivos." }],
      },
    },
    {
      title: "Forma el ion",
      done: result?.ok === true,
      tutor: {
        say: ["Convierte el átomo de magnesio en el ion Mg²⁺."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Carga 2+: dos protones más que electrones. Tiene 12 protones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-18" title="Iones e isótopos" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ganar o perder electrones">Los iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sodio (Z = 11) pierde un electrón: queda con 11 protones y 10 electrones. Es un <strong>catión</strong>, Na⁺.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cloro (Z = 17) gana un electrón: 17 protones y 18 electrones. Es un <strong>anión</strong>, Cl⁻.</p>
                    <Formula tex="\text{carga} = \text{protones} - \text{electrones}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ion sodio y ion cloruro">
                    <text x={116} y={26} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                      Catión (+)
                    </text>
                    <text x={362} y={26} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve} opacity={beat >= 1 ? 1 : 0.2}>
                      Anión (−)
                    </text>

                    <Atom cx={116} cy={146} protons={11} neutrons={12} electrons={10} scale={0.76} />
                    <circle cx={116} cy={146} r={110 * 0.76} fill="none" stroke={C.derivative} strokeWidth={1.1} strokeDasharray="3 5" opacity={0.4} />
                    <circle cx={191} cy={110} r={4.5} fill="#fffef7" stroke={C.derivative} strokeWidth={1.3} strokeDasharray="2 2" />

                    {(() => {
                      const transfer = beat >= 1 ? curvedArrow(196, 106, 245, 72, 294, 94, { size: 8 }) : curvedArrow(196, 106, 218, 86, 238, 86, { size: 8 });
                      return (
                        <g>
                          <path d={transfer.arc} fill="none" stroke={C.curve} strokeWidth={1.6} />
                          <path d={transfer.head} fill={C.curve} />
                          <text x={beat >= 1 ? 245 : 224} y={66} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                            {hsub(beat >= 1 ? "1 e⁻" : "pierde 1 e⁻")}
                          </text>
                        </g>
                      );
                    })()}

                    <text x={116} y={260} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.derivative}>
                      {hsub("Na⁺")}
                    </text>
                    <text x={116} y={280} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      {hsub("11 p⁺ · 10 e⁻")}
                    </text>
                    <text x={116} y={297} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      pierde 1 electrón
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Atom cx={362} cy={146} protons={17} neutrons={18} electrons={18} scale={0.76} />
                      <circle cx={302.9} cy={86.9} r={8} fill="none" stroke={C.tangent} strokeWidth={1.6} />
                      <text x={362} y={260} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.curve}>
                        {hsub("Cl⁻")}
                      </text>
                      <text x={362} y={280} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                        {hsub("17 p⁺ · 18 e⁻")}
                      </text>
                      <text x={362} y={297} textAnchor="middle" fontSize={12} fill={C.curve}>
                        gana 1 electrón
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; mismo elemento, distinta masa">Los isótopos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El carbono-12 y el carbono-14 tienen 6 protones: los dos son carbono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El carbono-12 tiene 6 neutrones y el carbono-14, 8. Por eso sus números másicos son distintos.</p>
                    <Note tone="blue">Los isótopos tienen las mismas propiedades químicas: lo que decide eso son los electrones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carbono-12 y carbono-14">
                    <text x={106} y={30} textAnchor="end" fontSize={13} fontWeight={700} fill={C.secant}>
                      12
                    </text>
                    <text x={106} y={45} textAnchor="end" fontSize={13} fontWeight={700} fill={C.derivative}>
                      6
                    </text>
                    <text x={120} y={43} textAnchor="start" fontSize={26} fontWeight={700} fill={C.ink}>
                      C
                    </text>
                    <Atom cx={122} cy={148} protons={6} neutrons={6} electrons={6} scale={0.86} />
                    <circle cx={122} cy={148} r={23} fill="none" stroke={C.secant} strokeWidth={1.3} strokeDasharray="3 3" opacity={0.6} />
                    <text x={122} y={252} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      Carbono-12
                    </text>
                    <text x={122} y={273} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      {hsub("6 p⁺ · 6 n⁰ · 6 e⁻")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={202} y={118} width={76} height={60} rx={10} fill="#fffef7" stroke={`${C.muted}66`} strokeWidth={1.1} />
                        <text x={240} y={137} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                          {hsub("mismo Z")}
                        </text>
                        <text x={240} y={156} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.secant}>
                          {hsub("+2 n⁰")}
                        </text>
                        <text x={240} y={171} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                          en el núcleo
                        </text>
                      </g>
                    )}

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <text x={342} y={30} textAnchor="end" fontSize={13} fontWeight={700} fill={C.secant}>
                        14
                      </text>
                      <text x={342} y={45} textAnchor="end" fontSize={13} fontWeight={700} fill={C.derivative}>
                        6
                      </text>
                      <text x={356} y={43} textAnchor="start" fontSize={26} fontWeight={700} fill={C.ink}>
                        C
                      </text>
                      <Atom cx={358} cy={148} protons={6} neutrons={8} electrons={6} scale={0.86} />
                      <circle cx={358} cy={148} r={23} fill="none" stroke={C.secant} strokeWidth={1.3} strokeDasharray="3 3" opacity={0.6} />
                      <text x={358} y={252} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                        Carbono-14
                      </text>
                      <text x={358} y={273} textAnchor="middle" fontSize={12.5} fill={C.secant}>
                        {hsub("6 p⁺ · 8 n⁰ · 6 e⁻")}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Forma el ion</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Este átomo de magnesio tiene 12 protones y 12 electrones. Conviértelo en el ion Mg²⁺.</p>
                <p className="nb-caption">Pulsa un electrón de la capa exterior para transferirlo a la reserva. Pulsa la reserva para incorporar un electrón al magnesio.</p>
                <Formula tex={`12 - ${state.e} = ${MG - state.e} \\quad (\\text{${chargeText(MG, state.e)}})`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: quitar electrones al magnesio">
                  <rect x={106} y={10} width={108} height={44} rx={8} fill="#fffef7" stroke={solved ? C.tangent : `${C.muted}66`} strokeWidth={1.2} />
                  <text x={160} y={30} textAnchor="middle" fontSize={17} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(ionSymbol("Mg", MG, state.e))}
                  </text>
                  <text x={160} y={46} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                    {hsub(`12 p⁺ · ${state.e} e⁻`)}
                  </text>
                  <Atom cx={160} cy={166} protons={12} neutrons={12} electrons={state.e} scale={0.85}
                    release={() => setState((s) => ({ e: Math.max(0, s.e - 1), checked: false }))} />
                  <text x={160} y={296} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`carga: ${chargeText(MG, state.e)}`}
                  </text>
                  <g transform="translate(294 80)">
                    <Piece disabled={state.e >= 14} label={`Incorporar un electrón. Quedan ${14 - state.e} en la reserva`}
                      act={() => setState((s) => ({ e: Math.min(14, s.e + 1), checked: false }))}>
                      <rect width={166} height={160} rx={16} fill={`${C.curve}09`} stroke={`${C.curve}55`} />
                      <text x={83} y={27} fontSize={16} textAnchor="middle" fill={C.ink}>Reserva · {14 - state.e}</text>
                      {Array.from({ length: 14 }, (_, i) => (
                        <g key={i} transform={`translate(${23 + i % 5 * 30} ${54 + Math.floor(i / 5) * 36})`}>
                          <circle r={11} fill={i < 14 - state.e ? C.curve : "#fff"} stroke={`${C.curve}44`} />
                          {i < 14 - state.e && <path d="M-5 0 H5" stroke="white" strokeWidth={2} />}
                        </g>
                      ))}
                    </Piece>
                    <text x={83} y={187} textAnchor="middle" fontSize={14} fill={C.muted}>Electrones por capa</text>
                    <text x={83} y={209} textAnchor="middle" fontSize={17} fill={C.curve}>{shells(state.e).join(" · ") || "0"}</text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
