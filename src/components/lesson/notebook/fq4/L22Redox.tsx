"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";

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
      <circle cx={x} cy={y} r={18} fill={`${color}33`} stroke={color} strokeWidth={1.6} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

export default function L22Redox() {
  const [state, setState] = useNotebookState("fq4-22", INITIAL, validate);
  const result = state.checked ? checkSilver(state.n) : null;
  const solved = result?.ok === true;
  const ch = charges(state.n);
  const zn = C.muted;
  const ag = C.curve;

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
    <Notebook lessonId="fq4-22" title="Reacciones de oxidación-reducción" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · oxidación y reducción">Ceder y captar electrones</PageHeading>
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
                    <Particle x={150} y={160} label="Cu" color={C.derivative} />
                    <Particle x={330} y={160} label="O" color={C.secant} />
                    <path d="M172,150 Q240,100 308,150" fill="none" stroke={C.point} strokeWidth={1.8} strokeDasharray={beat >= 1 ? undefined : "4 4"} />
                    <text x={240} y={110} textAnchor="middle" fontSize={14} fill={C.point}>
                      2 e⁻
                    </text>
                    <text x={150} y={210} textAnchor="middle" fontSize={13} fill={C.ink}>
                      0 → +2 · se oxida
                    </text>
                    {beat >= 1 && (
                      <text x={330} y={210} textAnchor="middle" fontSize={13} fill={C.ink}>
                        0 → −2 · se reduce
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · semirreacciones">Oxidante y reductor</PageHeading>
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
                    <path d="M140,90 V270 H340 V90" fill="none" stroke={C.ink} strokeWidth={1.8} />
                    <rect x={141} y={130} width={198} height={139} fill={beat >= 1 ? `${C.curve}18` : `${C.curve}44`} />
                    <rect x={228} y={60} width={24} height={180} fill={`${C.muted}88`} stroke={C.ink} />
                    {beat >= 1 && <rect x={226} y={140} width={28} height={100} fill="none" stroke={C.derivative} strokeWidth={4} />}
                    <text x={240} y={50} textAnchor="middle" fontSize={13} fill={C.ink}>
                      Fe
                    </text>
                    {beat >= 1 && (
                      <text x={300} y={200} fontSize={13} fill={C.derivative}>
                        Cu
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Equilibra los electrones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Zn + Ag⁺ → Zn²⁺ + Ag. ¿Cuántos iones plata hacen falta por cada átomo de cinc?</p>
                <p className="nb-caption">Arrastra el punto del carril de Ag⁺. Cada línea es un electrón que cede el cinc.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: iones plata que captan los electrones de un átomo de cinc">
                  <Particle x={100} y={130} label="Zn" color={zn} />
                  {Array.from({ length: state.n }, (_, i) => {
                    const y = 70 + i * 40;
                    const gets = i < ZN_E;
                    return (
                      <g key={i}>
                        <Particle x={340} y={y} label="Ag⁺" color={ag} faded={!gets} />
                        {gets && <path d={`M120,${130 + (i - 0.5) * 10} Q230,${(130 + y) / 2 - 10} 318,${y}`} fill="none" stroke={C.point} strokeWidth={1.6} />}
                        {gets && (
                          <text x={230} y={(130 + y) / 2 - 12} textAnchor="middle" fontSize={12} fill={C.point}>
                            e⁻
                          </text>
                        )}
                      </g>
                    );
                  })}
                  {state.n < ZN_E && (
                    <text x={230} y={210} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      {`${ZN_E - state.n} e⁻ sin captar`}
                    </text>
                  )}
                  <text x={240} y={240} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`carga: +${ch.left} → +${ch.right}`}
                  </text>
                  <Rail x0={140} y={285} width={200} value={state.n} max={4} label="Ag⁺" color={solved ? C.tangent : ag} onChange={(n) => setState((s) => (s.n === n ? s : { n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
