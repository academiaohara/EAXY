"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 4 Termodinámica química · 1. Entalpía de reacción y calorimetría. */

/** HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l); ΔH = −57,1 kJ/mol. Ambos 1 M y 100 mL en total; disolución con c = 4,18 J/(g·°C) y 1 g/mL. */
export const DH_NEUT = -57.1;
export const TOTAL_ML = 100;
export const C_WATER = 4.18;

/** Reto: el reparto de volúmenes que da la mayor subida de temperatura → 50 mL de cada (ΔT ≈ 6,8 °C). */
export const TARGET = 50;

type State = { acid: number; checked: boolean };
const INITIAL: State = { acid: 20, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.acid === "number" && Number.isInteger(s.acid) && s.acid >= 10 && s.acid <= 90 && s.acid % 10 === 0;
  return { acid: ok ? (s.acid as number) : 20, checked: s.checked === true };
};

/** Moles de agua formados (limitante) y subida de temperatura en °C. */
export const molesReacted = (acid: number) => Math.min(acid, TOTAL_ML - acid) / 1000;
export const deltaT = (acid: number) => (molesReacted(acid) * -DH_NEUT * 1000) / (TOTAL_ML * C_WATER);

export function checkMix(acid: number) {
  const base = TOTAL_ML - acid;
  if (acid === TARGET)
    return { ok: true, message: `Conseguido: 50 mL de cada. Reaccionan 0,050 mol, se desprenden ${num(0.05 * -DH_NEUT, 2)} kJ y la mezcla sube ${num(deltaT(acid), 1)} °C. Con cualquier otro reparto sobra parte de un reactivo sin reaccionar: menos moles de agua formados y menos calor para la misma masa de disolución.` };
  return { ok: false, message: `Con ${acid} mL de ácido y ${base} mL de base, reaccionan solo ${num(molesReacted(acid), 3)} mol: el ${acid < base ? "ácido" : "hidróxido"} se acaba y la temperatura sube ${num(deltaT(acid), 1)} °C.` };
}

/** Vaso calorímetro con termómetro. */
function Calorimeter({ x, y, rise, color }: { x: number; y: number; rise: number; color: string }) {
  const h = 30 + rise * 14;
  return (
    <g>
      <rect x={x - 70} y={y - 110} width={140} height={150} rx={10} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <rect x={x - 60} y={y - 60} width={120} height={92} fill={`${C.secant}22`} />
      <rect x={x + 26} y={y - 150} width={14} height={170} rx={7} fill="#fff" stroke={C.ink} />
      <circle cx={x + 33} cy={y + 24} r={11} fill={color} stroke={C.ink} />
      <rect x={x + 30} y={y + 18 - h} width={6} height={h} fill={color} />
      <text x={x - 70} y={y + 60} fontSize={11} fill={C.muted}>vaso aislado</text>
    </g>
  );
}

export default function L15Calorimetria() {
  const [state, setState] = useNotebookState("qui2b-15", INITIAL, validate);
  const result = state.checked ? checkMix(state.acid) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.curve;
  const dT = deltaT(state.acid);

  const pages: NotebookPage[] = [
    {
      title: "Calor a presión constante",
      beats: 3,
      tutor: {
        say: ["La entalpía de reacción es el calor que se intercambia con el entorno cuando la reacción ocurre a presión constante."],
        doubts: [{ id: "signo", label: "¿Por qué negativa si desprende calor?", message: "El signo es desde el punto de vista del sistema: si los productos tienen menos entalpía que los reactivos, el sistema pierde energía y ΔH < 0." }],
      },
    },
    {
      title: "El calorímetro",
      beats: 3,
      tutor: {
        say: ["En un calorímetro, el calor de la reacción se queda dentro y calienta la propia disolución."],
        doubts: [{ id: "agua", label: "¿Por qué se usa la c del agua?", message: "En disoluciones diluidas casi toda la masa es agua; tomar su calor específico y densidad es una aproximación muy buena." }],
      },
    },
    {
      title: "La mayor subida",
      done: solved,
      tutor: {
        say: ["Reparte los 100 mL entre HCl 1 M y NaOH 1 M para que la temperatura suba lo máximo posible."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El calor depende de los moles que reaccionan, y los limita el reactivo que se acaba antes." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-15" title="Entalpía de reacción y calorimetría" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; exotérmica y endotérmica">Calor a presión constante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta H = H_{\text{productos}} - H_{\text{reactivos}} = Q_p" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Exotérmica</strong> (ΔH &lt; 0): los productos quedan más abajo y sobra energía, que sale como calor. Una combustión.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Endotérmica</strong> (ΔH &gt; 0): hay que aportar calor. Disolver nitrato de amonio enfría el agua: las bolsas de frío instantáneo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagramas de entalpía de una reacción exotérmica y otra endotérmica">
                    {[0, 1].map((k) =>
                      (k === 0 ? beat >= 1 : beat >= 2) ? (
                        <g key={k}>
                          <line x1={40 + k * 230} y1={k ? 200 : 100} x2={130 + k * 230} y2={k ? 200 : 100} stroke={C.ink} strokeWidth={2} />
                          <line x1={130 + k * 230} y1={k ? 110 : 210} x2={210 + k * 230} y2={k ? 110 : 210} stroke={C.ink} strokeWidth={2} />
                          <path d={`M${170 + k * 230},${k ? 200 : 100} V${k ? 116 : 204} m-5,${k ? 8 : -8} l5,${k ? -8 : 8} l5,${k ? 8 : -8}`} fill="none" stroke={k ? C.secant : C.curve} strokeWidth={2} />
                          <text x={85 + k * 230} y={k ? 220 : 90} textAnchor="middle" fontSize={11} fill={C.ink}>reactivos</text>
                          <text x={170 + k * 230} y={k ? 100 : 230} textAnchor="middle" fontSize={11} fill={C.ink}>productos</text>
                          <text x={125 + k * 230} y={280} textAnchor="middle" fontSize={12} fill={k ? C.secant : C.curve}>{k ? "endotérmica; ΔH > 0" : "exotérmica; ΔH < 0"}</text>
                        </g>
                      ) : null,
                    )}
                    {beat === 0 && <text x={240} y={160} textAnchor="middle" fontSize={13} fill={C.muted}>H (entalpía) ↑</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; medir ΔH">El calorímetro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se mide cuánto sube la temperatura de una masa conocida de disolución.</p>
                    <Formula tex="Q = m\,c\,\Delta T" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El calor que gana la disolución es el que pierde la reacción. Dividido entre los moles que reaccionan:</p>
                    <Formula tex="\Delta H = -\dfrac{m\,c\,\Delta T}{n}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Para un ácido fuerte con una base fuerte, ΔH ≈ −57 kJ por mol de agua formada, sea cual sea el ácido: siempre es H₃O⁺ + OH⁻ → 2 H₂O.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calorímetro con termómetro">
                    <Calorimeter x={220} y={200} rise={beat >= 1 ? 6.8 : 0} color={C.curve} />
                    {beat >= 1 && <text x={330} y={80} fontSize={13} fill={C.curve}>ΔT = 6,8 °C</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">La mayor subida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En el calorímetro caben 100 mL. Reparte ese volumen entre HCl 1 M y NaOH 1 M, ambos a 20 °C, para que la temperatura suba lo máximo posible.</p>
                <p className="nb-caption">Arrastra el punto de la escala del ácido; el resto hasta 100 mL es base.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reparto de ácido y base en el calorímetro">
                  <Calorimeter x={150} y={200} rise={dT} color={color} />
                  <text x={330} y={70} fontSize={14} fill={color}>{`ΔT = ${num(dT, 1)} °C`}</text>
                  <text x={330} y={100} fontSize={12} fill={C.ink}>{`HCl: ${state.acid} mL`}</text>
                  <text x={330} y={120} fontSize={12} fill={C.ink}>{`NaOH: ${TOTAL_ML - state.acid} mL`}</text>
                  <text x={330} y={150} fontSize={12} fill={C.ink}>{hsub(`reaccionan ${num(molesReacted(state.acid), 3)} mol`)}</text>
                  <Scale x0={200} y={296} width={160} min={10} max={90} step={10} value={state.acid} label="HCl" unit="mL" color={C.point} onChange={(acid) => setState((s) => (s.acid === acid ? s : { acid, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
