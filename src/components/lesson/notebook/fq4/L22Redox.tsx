"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Transfer } from "./organica";
import { hsub } from "../svg-sub";
/** Física y Química 4.º ESO · 05 Reacciones químicas · 6. Reacciones de oxidación-reducción. */

/** Reto: Zn + n Ag⁺ → Zn²⁺ + n Ag. Cada Zn cede 2 electrones y cada Ag⁺ capta 1: n = 2. */
export const ZN_E = 2;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 0 && s.n <= 4;
  return { n: ok ? (s.n as number) : 1, checked: s.checked === true };
};

/** Carga total a cada lado de Zn + n Ag⁺ → Zn²⁺ + n Ag. */
export const charges = (n: number) => ({ left: n, right: ZN_E });

export function checkSilver(n: number) {
  if (n === ZN_E) return { ok: true, message: "Conseguido: Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag. El cinc cede 2 electrones y los captan 2 iones plata; la carga es +2 a cada lado." };
  if (n === 0) return { ok: false, message: "Sin iones plata nadie capta los electrones del cinc." };
  if (n < ZN_E) return { ok: false, message: `El cinc cede 2 electrones y ${n} Ag⁺ solo capta ${n}: queda un electrón sin dueño. Carga: +${n} a la izquierda y +2 a la derecha.` };
  return { ok: false, message: `${n} Ag⁺ necesitan ${n} electrones y un Zn solo cede 2. Carga: +${n} a la izquierda y +2 a la derecha.` };
}

/** Un ion o átomo metálico dibujado como bola con su rótulo. */
function Particle({ x, y, label, color, faded }: { x: number; y: number; label: string; color: string; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.35 : 1}>
      <circle cx={x} cy={y} r={19} fill="#fffef7" />
      <circle cx={x} cy={y} r={19} fill={`${color}2c`} stroke={color} strokeWidth={1.7} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}

export default function L22Redox() {
  const [state, setState] = useNotebookState("fq4-22", INITIAL, validate);
  const result = state.checked ? checkSilver(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ceder y captar electrones",
      beats: 2,
      tutor: {
        say: ["En una reacción redox, una sustancia cede electrones y otra los capta."],
        doubts: [{ id: "regla", label: "¿Cómo lo recuerdo?", message: "Oxidarse es perder electrones; reducirse es ganarlos. Las dos cosas ocurren a la vez." }],
      },
    },
    {
      title: "Oxidante y reductor",
      beats: 2,
      tutor: {
        say: ["El reductor es el que cede electrones (se oxida); el oxidante, el que los capta (se reduce)."],
        doubts: [{ id: "pilas", label: "¿Dónde se usan?", message: "En las pilas, en la corrosión de los metales, en la respiración y en la obtención de metales a partir de sus minerales." }],
      },
    },
    {
      title: "Equilibra los electrones",
      done: solved,
      tutor: {
        say: ["Una lámina de cinc en una disolución de nitrato de plata se cubre de plata. Pon los iones plata que reciben los electrones de un átomo de cinc."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Zn → Zn²⁺ + 2 e⁻. Cada Ag⁺ + 1 e⁻ → Ag." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-22" title="Reacciones de oxidación-reducción" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; oxidación y reducción">Ceder y captar electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuando el cobre se calienta al aire: 2 Cu + O₂ → 2 CuO.</p>
                    <p>El cobre pasa de 0 a +2: cede electrones, se <strong>oxida</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El oxígeno pasa de 0 a −2: capta electrones, se <strong>reduce</strong>.</p>
                    <Note tone="blue">Los electrones que cede uno son los que capta el otro.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El cobre cede electrones al oxígeno">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={296} height={22} rx={11} fill={`${C.derivative}1a`} stroke={`${C.derivative}55`} />
                    <text x={176} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      {hsub("TRANSFERENCIA DE ELECTRONES · 2 Cu + O₂ → 2 CuO")}
                    </text>
                    <g transform="translate(426 48)" stroke={C.ink} strokeWidth={1.6}>
                      <rect x={-6} y={-23} width={12} height={7} rx={2} fill={C.ink}/>
                      <rect x={-15} y={-17} width={30} height={40} rx={5} fill="#b3dccf"/>
                      <path d="M-15-5H15" strokeWidth={2}/>
                      <path d="M-5-11H5M0-15V-7M-5 15H5"/>
                    </g>

                    <Particle x={146} y={136} label="Cu" color={C.derivative} />
                    <Particle x={334} y={136} label="O" color={C.secant} />
                    <path d="M172,118 Q240,74 306,116" fill="none" stroke={C.point} strokeWidth={2} strokeDasharray={beat >= 1 ? undefined : "4 4"} />
                    <polygon points="312,120 301,119 306,111" fill={C.point} />
                    <rect x={212} y={76} width={56} height={22} rx={8} fill={`${C.point}1c`} stroke={C.point} />
                    <text x={240} y={91} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.point}>
                      {hsub("2 e⁻")}
                    </text>

                    <rect x={36} y={196} width={196} height={88} rx={10} fill="#faf6ec" stroke={C.derivative} />
                    <text x={134} y={220} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                      OXIDACIÓN (reductor)
                    </text>
                    <text x={134} y={244} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      0 → +2 · cede e⁻
                    </text>
                    <text x={134} y={268} textAnchor="middle" fontSize={11} fill={C.muted}>
                      pierde electrones
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={248} y={196} width={196} height={88} rx={10} fill="#faf6ec" stroke={C.secant} />
                      <text x={346} y={220} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.secant}>
                        REDUCCIÓN (oxidante)
                      </text>
                      <text x={346} y={244} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                        0 → −2 · capta e⁻
                      </text>
                      <text x={346} y={268} textAnchor="middle" fontSize={11} fill={C.muted}>
                        gana electrones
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
              <PageHeading eyebrow="Explicar; semirreacciones">Oxidante y reductor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una lámina de hierro en una disolución azul de sulfato de cobre se cubre de cobre:</p>
                    <Formula tex="\text{Fe} \rightarrow \text{Fe}^{2+} + 2e^- \qquad \text{Cu}^{2+} + 2e^- \rightarrow \text{Cu}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El hierro es el reductor; el ion Cu²⁺, el oxidante. Sumando: Fe + Cu²⁺ → Fe²⁺ + Cu.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lámina de hierro en sulfato de cobre">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={250} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={153} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      {hsub("Fe EN DISOLUCIÓN DE CuSO₄")}
                    </text>

                    <rect x={144} y={120} width={192} height={134} fill={beat >= 1 ? `${C.curve}18` : `${C.curve}44`} />
                    <path d="M144,82 V254 H336 V82" fill="none" stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
                    <rect x={228} y={54} width={24} height={176} rx={3} fill={`${C.muted}88`} stroke={C.ink} strokeWidth={1.4} />
                    {beat >= 1 && <rect x={225} y={122} width={30} height={108} rx={3} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={3.5} />}
                    <text x={240} y={46} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                      Fe
                    </text>

                    <rect x={26} y={118} width={104} height={58} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={78} y={142} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Fe → reductor
                    </text>
                    <text x={78} y={162} textAnchor="middle" fontSize={11} fill={C.muted}>
                      se oxida
                    </text>

                    <rect x={350} y={118} width={104} height={58} rx={9} fill="#faf6ec" stroke={beat >= 1 ? C.derivative : C.curve} />
                    <text x={402} y={142} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={beat >= 1 ? C.derivative : C.curve}>
                      {hsub(beat >= 1 ? "depósito de Cu" : "Cu²⁺ oxidante")}
                    </text>
                    <text x={402} y={162} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {beat >= 1 ? "se reduce" : "color azul"}
                    </text>

                    <rect x={70} y={266} width={340} height={32} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={240} y={287} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      {hsub("Fe + Cu²⁺ → Fe²⁺ + Cu")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra los electrones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Zn + Ag⁺ → Zn²⁺ + Ag. ¿Cuántos iones plata hacen falta por cada átomo de cinc?</p>
                <p className="nb-caption">Pulsa + para añadir un ion plata o pulsa uno ya colocado para retirarlo. Sigue los dos electrones que puede ceder el cinc.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: iones plata que captan los electrones de un átomo de cinc">
                  <Transfer n={state.n} change={(n) => setState({n,checked:false})}/>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
