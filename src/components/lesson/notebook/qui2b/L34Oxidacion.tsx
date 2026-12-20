"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 8 Reacciones redox · 1. Oxidación, reducción y número de oxidación. */

/** Reto: número de oxidación del Cr en el dicromato, Cr₂O₇²⁻ → +6. */
export const TARGET = 6;

type State = { cr: number; checked: boolean };
const INITIAL: State = { cr: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.cr === "number" && Number.isInteger(s.cr) && s.cr >= -2 && s.cr <= 7;
  return { cr: ok ? (s.cr as number) : 0, checked: s.checked === true };
};

/** Suma de números de oxidación del ion: 2 Cr y 7 O (−2). */
export const ionSum = (cr: number) => 2 * cr - 14;
const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

export function checkDichromate(cr: number) {
  const sum = ionSum(cr);
  if (cr === TARGET) return { ok: true, message: "Conseguido: 2·(+6) + 7·(−2) = −2, la carga del ion. El cromo está en +6; por eso el dicromato es tan oxidante: tiende a bajar a Cr³⁺." };
  return { ok: false, message: `Con Cr = ${sign(cr)}, la suma es ${sign(sum)}, pero debe dar la carga del ion, −2.` };
}

export default function L34Oxidacion() {
  const [state, setState] = useNotebookState("qui2b-34", INITIAL, validate);
  const result = state.checked ? checkDichromate(state.cr) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const sum = ionSum(state.cr);
  const U = 12;

  const pages: NotebookPage[] = [
    {
      title: "Perder y ganar electrones",
      beats: 3,
      tutor: {
        say: ["Oxidarse es perder electrones; reducirse, ganarlos. Siempre van juntas."],
        doubts: [{ id: "oxidante", label: "¿Quién es el oxidante?", message: "El que oxida al otro, es decir, el que le quita electrones: por eso él se reduce. El reductor se oxida." }],
      },
    },
    {
      title: "Números de oxidación",
      beats: 3,
      tutor: {
        say: ["El número de oxidación es la carga que tendría el átomo si todos sus enlaces fueran iónicos."],
        doubts: [{ id: "peroxido", label: "¿El O es siempre −2?", message: "Casi siempre. En los peróxidos, como el H₂O₂, es −1; y en el OF₂, +2. El H es −1 en los hidruros metálicos, como el NaH." }],
      },
    },
    {
      title: "El cromo del dicromato",
      done: solved,
      tutor: {
        say: ["Ajusta el número de oxidación del cromo para que la suma del ion Cr₂O₇²⁻ dé su carga."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Siete oxígenos aportan −14. Dos cromos tienen que llevar la suma hasta −2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-34" title="Número de oxidación" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; cinc en sulfato de cobre">Perder y ganar electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una lámina de cinc en disolución azul de Cu²⁺ se cubre de cobre rojizo, y el azul palidece.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{Zn} \to \text{Zn}^{2+} + 2e^-\quad(\text{oxidación})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{Cu}^{2+} + 2e^- \to \text{Cu}\quad(\text{reducción})" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lámina de cinc que se recubre de cobre">
                    <path d="M140,60 V260 H340 V60" fill="none" stroke={C.ink} strokeWidth={2} />
                    <rect x={142} y={100} width={196} height={158} fill="#3b82f6" opacity={beat >= 2 ? 0.12 : 0.3} />
                    <rect x={225} y={40} width={30} height={190} fill="#cbd5e1" stroke={C.ink} />
                    {beat >= 1 && <rect x={222} y={110} width={36} height={120} fill="none" stroke="#b45309" strokeWidth={5} strokeDasharray="6 3" opacity={0.8} />}
                    <text x={240} y={32} textAnchor="middle" fontSize={12} fill={C.ink}>Zn</text>
                    {beat >= 1 && <text x={300} y={150} fontSize={11} fill="#b45309">Cu</text>}
                    {beat >= 1 && <text x={180} y={200} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub("Zn²⁺")}</text>}
                    {beat >= 2 && <text x={240} y={290} textAnchor="middle" fontSize={12} fill={C.muted}>2 e⁻ del Zn al Cu²⁺</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; reglas de asignación">Números de oxidación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Elementos libres: 0. Iones monoatómicos: su carga. O: −2; H: +1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La suma de todos es 0 en una molécula y la carga en un ion.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Si el número de oxidación sube, el átomo se oxida; si baja, se reduce.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplo: números de oxidación en el ácido sulfúrico">
                    <text x={190} y={100} textAnchor="middle" fontSize={28} fill={C.ink}>{hsub("H₂")}</text>
                    <text x={240} y={100} textAnchor="middle" fontSize={28} fill={C.ink}>S</text>
                    <text x={290} y={100} textAnchor="middle" fontSize={28} fill={C.ink}>{hsub("O₄")}</text>
                    {beat >= 0 && (
                      <g>
                        <text x={190} y={56} textAnchor="middle" fontSize={15} fill={C.secant}>+1</text>
                        <text x={290} y={56} textAnchor="middle" fontSize={15} fill={C.curve}>−2</text>
                      </g>
                    )}
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={56} textAnchor="middle" fontSize={15} fill={C.point}>+6</text>
                        <text x={240} y={170} textAnchor="middle" fontSize={16} fill={C.ink}>2·(+1) + (+6) + 4·(−2) = 0</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El cromo del dicromato</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El dicromato de potasio es un oxidante clásico. Ajusta el número de oxidación del cromo en el ion Cr₂O₇²⁻.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Las barras suman las aportaciones de cada átomo; la línea marca la carga del ion.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número de oxidación del cromo">
                  <text x={240} y={36} textAnchor="middle" fontSize={22} fill={C.ink}>{hsub("Cr₂O₇²⁻")}</text>
                  <line x1={60} y1={130} x2={420} y2={130} stroke={C.muted} />
                  <text x={56} y={134} textAnchor="end" fontSize={10} fill={C.muted}>0</text>
                  <rect x={90} y={state.cr >= 0 ? 130 - 2 * state.cr * U / 2 : 130} width={60} height={Math.abs(state.cr) * U} fill={`${color}88`} />
                  <text x={120} y={256} textAnchor="middle" fontSize={11} fill={C.ink}>{`2 Cr: ${sign(2 * state.cr)}`}</text>
                  <rect x={190} y={130} width={60} height={14 * U / 2} fill={`${C.curve}66`} />
                  <text x={220} y={256} textAnchor="middle" fontSize={11} fill={C.ink}>7 O: −14</text>
                  <rect x={300} y={sum >= 0 ? 130 - (sum * U) / 2 : 130} width={60} height={(Math.abs(sum) * U) / 2} fill={`${C.point}55`} stroke={color} />
                  <text x={330} y={256} textAnchor="middle" fontSize={12} fill={color}>{`suma: ${sign(sum)}`}</text>
                  <line x1={290} y1={130 + U} x2={370} y2={130 + U} stroke={C.ink} strokeWidth={2} strokeDasharray="5 3" />
                  <text x={376} y={134 + U} fontSize={10} fill={C.ink}>carga −2</text>
                  <Scale x0={180} y={296} width={180} min={-2} max={7} step={1} value={state.cr} label="Cr" unit="" color={C.point} onChange={(v) => setState((s) => (s.cr === v ? s : { cr: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
