"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 8 Reacciones redox · 4. Electrólisis y leyes de Faraday. */

export const F = 96485;
export const T = 965; // s
/** Masa depositada (g) con corriente I (A) durante T segundos. */
export const deposit = (i: number, molar: number, n: number) => (i * T * molar) / (n * F);
export const massAg = (i: number) => deposit(i, 107.87, 1);
export const massCu = (i: number) => deposit(i, 63.55, 2);
/** Reto: 2,16 g de plata en 965 s → I = 2 A. */
export const TARGET = 2;

type State = { i: number; checked: boolean };
const INITIAL: State = { i: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.i === "number" && s.i >= 0.5 && s.i <= 5;
  return { i: ok ? Math.round((s.i as number) * 2) / 2 : 0.5, checked: s.checked === true };
};

export function checkCurrent(i: number) {
  if (Math.abs(i - TARGET) < 1e-9)
    return { ok: true, message: "Conseguido: Q = 2 A · 965 s = 1930 C = 0,02 mol de e⁻. Dan 0,02 mol de Ag (2,16 g) y, en la otra cuba, 0,01 mol de Cu (0,64 g): la misma carga, pero el Cu²⁺ necesita dos electrones." };
  return { ok: false, message: `Con ${num(i, 1)} A se depositan ${num(massAg(i), 2)} g de plata. Hacen falta 2,16 g.` };
}

function Cell({ x, label, mass, color, ion }: { x: number; label: string; mass: number; color: string; ion: string }) {
  const h = Math.min(60, mass * 22);
  return (
    <g>
      <path d={`M${x - 70},100 V250 H${x + 70} V100`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x - 68} y={140} width={136} height={108} fill="#3b82f6" opacity={0.1} />
      <rect x={x - 50} y={80} width={14} height={150} fill="#e5e7eb" stroke={C.ink} />
      <rect x={x + 36} y={80} width={14} height={150} fill="#e5e7eb" stroke={C.ink} />
      <rect x={x - 54} y={230 - h} width={22} height={h} fill={color} opacity={0.85} />
      <text x={x - 43} y={74} textAnchor="middle" fontSize={11} fill={C.ink}>−</text>
      <text x={x + 43} y={74} textAnchor="middle" fontSize={11} fill={C.ink}>+</text>
      <text x={x + 4} y={200} textAnchor="middle" fontSize={11} fill={C.ink}>{hsub(ion)}</text>
      <text x={x} y={272} textAnchor="middle" fontSize={12} fill={color}>{`${label}: ${num(mass, 2)} g`}</text>
    </g>
  );
}

export default function L37Electrolisis() {
  const [state, setState] = useNotebookState("qui2b-37", INITIAL, validate);
  const result = state.checked ? checkCurrent(state.i) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Forzar una reacción",
      beats: 3,
      tutor: {
        say: ["En la electrólisis, una fuente obliga a ocurrir una redox que no es espontánea."],
        doubts: [{ id: "signos", label: "¿Por qué cambian los signos de los electrodos?", message: "El ánodo sigue siendo donde hay oxidación y el cátodo donde hay reducción. Lo que cambia es quién empuja: en la electrólisis, el cátodo está unido al polo negativo de la fuente." }],
      },
    },
    {
      title: "Las leyes de Faraday",
      beats: 3,
      tutor: {
        say: ["La masa depositada es proporcional a la carga que pasa: cada mol de electrones son 96 485 C."],
        doubts: [{ id: "n", label: "¿Qué es n?", message: "Los electrones que necesita cada ion para depositarse: 1 para Ag⁺, 2 para Cu²⁺, 3 para Al³⁺." }],
      },
    },
    {
      title: "Plata y cobre en serie",
      done: solved,
      tutor: {
        say: ["Dos cubas en serie reciben la misma carga. Ajusta la corriente para depositar 2,16 g de plata en 965 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "2,16 g de Ag son 0,02 mol, y cada uno pide un electrón: Q = 0,02 · 96 485 C. Divide entre 965 s." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-37" title="Electrólisis y Faraday" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; electrólisis del cloruro de sodio fundido">Forzar una reacción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Na⁺ + Cl⁻ → Na + ½ Cl₂ tiene E° = −4,07 V: no ocurre sola.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una fuente de más de 4,07 V la fuerza. En el <strong>cátodo</strong> (−) el Na⁺ se reduce; en el <strong>ánodo</strong> (+) el Cl⁻ se oxida.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Así se obtienen el sodio, el aluminio y el cloro en la industria.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuba de electrólisis del cloruro de sodio fundido">
                    <path d="M130,110 V270 H350 V110" fill="none" stroke={C.ink} strokeWidth={2} />
                    <rect x={132} y={140} width={216} height={128} fill="#f59e0b" opacity={0.15} />
                    <rect x={170} y={90} width={16} height={150} fill="#e5e7eb" stroke={C.ink} />
                    <rect x={294} y={90} width={16} height={150} fill="#e5e7eb" stroke={C.ink} />
                    <path d="M178,90 V50 H302 V90" fill="none" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={222} y={38} width={36} height={24} fill="#fff" stroke={C.ink} />
                    <text x={212} y={55} textAnchor="end" fontSize={12} fill={C.ink}>−</text>
                    <text x={268} y={55} fontSize={12} fill={C.ink}>+</text>
                    {beat >= 1 && (
                      <g>
                        <text x={178} y={296} textAnchor="middle" fontSize={11} fill={C.secant}>{hsub("Na⁺ + e⁻ → Na")}</text>
                        <text x={302} y={296} textAnchor="middle" fontSize={11} fill={C.curve}>{hsub("2 Cl⁻ → Cl₂ + 2 e⁻")}</text>
                        {[0, 1, 2].map((k) => (
                          <circle key={k} cx={318 + (k % 2) * 6} cy={200 - k * 22} r={4} fill="none" stroke="#65a30d" />
                        ))}
                      </g>
                    )}
                    {beat >= 1 && <text x={240} y={130} textAnchor="middle" fontSize={11} fill={C.muted}>NaCl fundido</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; carga y masa">Las leyes de Faraday</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="Q = I\,t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="m = \dfrac{Q\,M}{n\,F},\quad F = 96\,485\ \text{C/mol}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con la misma carga, se deposita el doble de moles de un ion +1 que de uno +2.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de cálculo de Faraday">
                    {["I · t", "Q (C)", "mol e⁻", "mol metal", "masa (g)"].map((t, k) => (
                      <g key={t} opacity={k <= beat + 2 ? 1 : 0.2}>
                        <rect x={40 + k * 88} y={130} width={72} height={40} rx={8} fill="#fff" stroke={C.point} />
                        <text x={76 + k * 88} y={155} textAnchor="middle" fontSize={12} fill={C.ink}>{t}</text>
                        {k < 4 && <text x={124 + k * 88} y={155} textAnchor="middle" fontSize={14} fill={C.muted}>→</text>}
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <text x={212} y={190} textAnchor="middle" fontSize={12} fill={C.muted}>÷ F</text>
                        <text x={300} y={190} textAnchor="middle" fontSize={12} fill={C.muted}>÷ n</text>
                        <text x={388} y={190} textAnchor="middle" fontSize={12} fill={C.muted}>× M</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Plata y cobre en serie</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una cuba de AgNO₃ y otra de CuSO₄ están en serie durante 965 s. Ajusta la corriente para que se depositen 2,16 g de plata.</p>
                <p className="nb-caption">Arrastra el punto de la escala de corriente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos cubas de electrólisis en serie">
                  <Cell x={130} label="Ag" mass={massAg(state.i)} color={solved ? C.tangent : "#64748b"} ion="Ag⁺" />
                  <Cell x={350} label="Cu" mass={massCu(state.i)} color="#b45309" ion="Cu²⁺" />
                  <path d="M87,80 V40 H210 M270,40 H393 V80 M173,80 V60 H307 V80" fill="none" stroke={C.ink} strokeWidth={1.4} />
                  <rect x={210} y={28} width={60} height={24} rx={4} fill="#fff" stroke={color} />
                  <text x={240} y={45} textAnchor="middle" fontSize={12} fill={color}>{`${num(state.i, 1)} A`}</text>
                  <text x={240} y={90} textAnchor="middle" fontSize={11} fill={C.muted}>{`Q = ${num(state.i * T, 0)} C`}</text>
                  <Scale x0={170} y={302} width={180} min={0.5} max={5} step={0.5} value={state.i} label="corriente" unit="A" color={C.point} onChange={(v) => setState((s) => { const i = Math.round(v * 2) / 2; return s.i === i ? s : { i, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
