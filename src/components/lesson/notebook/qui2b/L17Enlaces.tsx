"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 4 Termodinámica química · 3. Entalpías de enlace. */

/** Entalpías medias de enlace (kJ/mol). */
export const BOND = { "N≡N": 945, "H–H": 436, "N–H": 391 } as const;

/** Reto: N₂ + 3 H₂ → 2 NH₃. Romper 1 N≡N y 3 H–H; formar 6 N–H. ΔH ≈ 2253 − 2346 = −93 kJ. */
export const TARGET = { hh: 3, nh: 6 };

type State = { hh: number; nh: number; checked: boolean };
const INITIAL: State = { hh: 1, nh: 0, checked: false };
const intIn = (x: unknown, a: number, z: number) => typeof x === "number" && Number.isInteger(x) && x >= a && x <= z;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { hh: intIn(s.hh, 1, 4) ? (s.hh as number) : 1, nh: intIn(s.nh, 0, 8) ? (s.nh as number) : 0, checked: s.checked === true };
};

export const broken = (hh: number) => BOND["N≡N"] + hh * BOND["H–H"];
export const formed = (nh: number) => nh * BOND["N–H"];
export const deltaH = (hh: number, nh: number) => broken(hh) - formed(nh);

export function checkAmmonia(hh: number, nh: number) {
  if (nh !== 2 * hh) return { ok: false, message: `Rompes ${hh} H–H (${2 * hh} átomos de H) y formas ${nh} N–H: los hidrógenos no cuadran.` };
  if (hh !== TARGET.hh) return { ok: false, message: `Los átomos de H cuadran, pero con ${hh} H₂ por cada N₂ no salen moléculas de NH₃: cada uno de los dos N necesita exactamente tres H.` };
  return { ok: true, message: `Conseguido: se rompen 1 N≡N y 3 H–H (${broken(hh)} kJ) y se forman 6 N–H (${formed(nh)} kJ). ΔH ≈ ${deltaH(hh, nh)} kJ por cada 2 mol de NH₃, muy cerca del valor medido (−92 kJ).` };
}

export default function L17Enlaces() {
  const [state, setState] = useNotebookState("qui2b-17", INITIAL, validate);
  const result = state.checked ? checkAmmonia(state.hh, state.nh) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const b = broken(state.hh);
  const f = formed(state.nh);
  const SC = 0.065;

  const pages: NotebookPage[] = [
    {
      title: "Romper cuesta, formar libera",
      beats: 3,
      tutor: {
        say: ["Una reacción química es, por dentro, romper unos enlaces y formar otros."],
        doubts: [{ id: "media", label: "¿Por qué «media»?", message: "La energía de un enlace C–H no es igual en el metano que en el etanol. Las tablas dan un promedio, así que el resultado es una estimación." }],
      },
    },
    {
      title: "Estimar ΔH",
      beats: 3,
      tutor: {
        say: ["Si los enlaces formados son más fuertes que los rotos, la reacción es exotérmica."],
        doubts: [{ id: "gases", label: "¿Vale para cualquier reacción?", message: "Solo con todas las sustancias gaseosas: si hay líquidos o sólidos, faltaría la energía de las fuerzas intermoleculares." }],
      },
    },
    {
      title: "Síntesis del amoniaco",
      done: solved,
      tutor: {
        say: ["Ajusta cuántos enlaces H–H se rompen y cuántos N–H se forman en N₂ + 3 H₂ → 2 NH₃."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada H₂ aporta dos átomos de H, y cada NH₃ tiene tres enlaces N–H." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-17" title="Entalpías de enlace" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; el enlace H–H">Romper cuesta, formar libera</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>entalpía de enlace</strong> es la energía necesaria para romper un mol de ese enlace en estado gaseoso.</p>
                    <Formula tex="\text{H}_2(g) \to 2\,\text{H}(g);\quad \Delta H = +436\ \text{kJ}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Formar el enlace desprende exactamente la misma energía.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los enlaces múltiples son más fuertes: C–C 348, C=C 614, C≡C 839 kJ/mol.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía de una molécula de hidrógeno al separar sus átomos">
                    <line x1={60} y1={40} x2={60} y2={270} stroke={C.muted} />
                    <line x1={60} y1={150} x2={440} y2={150} stroke={C.muted} strokeDasharray="3 4" />
                    <path d="M80,40 Q110,250 150,255 Q200,258 250,190 Q330,152 440,150" fill="none" stroke={C.point} strokeWidth={2.4} />
                    <text x={66} y={36} fontSize={10} fill={C.muted}>energía</text>
                    <text x={436} y={170} textAnchor="end" fontSize={10} fill={C.muted}>distancia H–H</text>
                    {beat >= 1 && (
                      <g>
                        <path d="M150,252 V156 m-5,8 l5,-8 l5,8" fill="none" stroke={C.curve} strokeWidth={2} />
                        <text x={160} y={210} fontSize={12} fill={C.curve}>436 kJ/mol</text>
                      </g>
                    )}
                    {beat >= 2 && <text x={300} y={110} fontSize={12} fill={C.ink}>átomos separados</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; balance de enlaces">Estimar ΔH</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta H \approx \sum E(\text{rotos}) - \sum E(\text{formados})" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hidrogenación del eteno, C₂H₄ + H₂ → C₂H₆: se rompen C=C y H–H (1050 kJ) y se forman C–C y dos C–H (1174 kJ).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">ΔH ≈ 1050 − 1174 = −124 kJ. El valor medido es −137 kJ: las entalpías medias dan una buena estimación.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de energía de los enlaces rotos y formados en la hidrogenación del eteno">
                    <line x1={60} y1={270} x2={420} y2={270} stroke={C.muted} />
                    <rect x={120} y={270 - 1050 * 0.2} width={80} height={1050 * 0.2} fill={`${C.curve}aa`} />
                    <text x={160} y={290} textAnchor="middle" fontSize={11} fill={C.ink}>rotos; 1050</text>
                    {beat >= 1 && (
                      <g>
                        <rect x={260} y={270 - 1174 * 0.2} width={80} height={1174 * 0.2} fill={`${C.secant}aa`} />
                        <text x={300} y={290} textAnchor="middle" fontSize={11} fill={C.ink}>formados; 1174</text>
                      </g>
                    )}
                    {beat >= 2 && <text x={240} y={20} textAnchor="middle" fontSize={13} fill={C.secant}>ΔH ≈ −124 kJ</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Síntesis del amoniaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En la reacción N₂ + 3 H₂ → 2 NH₃ se rompe un enlace N≡N. Ajusta cuántos enlaces H–H se rompen y cuántos N–H se forman.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas. Energías: N≡N 945; H–H 436; N–H 391 kJ/mol.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: enlaces rotos y formados en la síntesis del amoniaco">
                  <line x1={60} y1={230} x2={420} y2={230} stroke={C.muted} />
                  <rect x={110} y={230 - BOND["N≡N"] * SC} width={80} height={BOND["N≡N"] * SC} fill={`${C.curve}cc`} />
                  <rect x={110} y={230 - b * SC} width={80} height={(b - BOND["N≡N"]) * SC} fill={`${C.curve}66`} />
                  <text x={150} y={224 - b * SC} textAnchor="middle" fontSize={11} fill={C.ink}>{`rotos; ${b}`}</text>
                  <rect x={270} y={230 - f * SC} width={80} height={f * SC} fill={`${C.secant}99`} />
                  <text x={310} y={224 - f * SC} textAnchor="middle" fontSize={11} fill={C.ink}>{`formados; ${f}`}</text>
                  <text x={150} y={248} textAnchor="middle" fontSize={11} fill={C.muted}>{hsub(`N≡N + ${state.hh} H–H`)}</text>
                  <text x={310} y={248} textAnchor="middle" fontSize={11} fill={C.muted}>{`${state.nh} N–H`}</text>
                  <text x={440} y={40} textAnchor="end" fontSize={14} fill={color}>{`ΔH ≈ ${deltaH(state.hh, state.nh) > 0 ? "+" : ""}${deltaH(state.hh, state.nh)} kJ`}</text>
                  <Scale x0={200} y={272} width={140} min={1} max={4} step={1} value={state.hh} label="H–H rotos" unit="" color={C.curve} onChange={(v) => setState((s) => (s.hh === v ? s : { ...s, hh: v, checked: false }))} />
                  <Scale x0={200} y={306} width={140} min={0} max={8} step={1} value={state.nh} label="N–H formados" unit="" color={C.secant} onChange={(v) => setState((s) => (s.nh === v ? s : { ...s, nh: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
