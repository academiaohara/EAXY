"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 06 Gases y disoluciones · 5. Dilución y propiedades coligativas. */

/** Constante crioscópica del agua, °C·kg/mol. */
export const KF = 1.86;
export const M_GLUCOSE = 180;
/** Reto: glucosa en 1 kg de agua para que congele a −3,72 °C → 2 mol/kg → 360 g. */
export const TARGET_T = -3.72;
export const G_MAX = 600;
export const G_STEP = 20;

type State = { g: number; checked: boolean };
const INITIAL: State = { g: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.g === "number" && Number.isInteger(s.g) && s.g % G_STEP === 0 && s.g >= 0 && s.g <= G_MAX;
  return { g: ok ? (s.g as number) : 0, checked: s.checked === true };
};

export const molality = (g: number) => g / M_GLUCOSE;
/** Temperatura de congelación de la disolución (1 kg de agua). */
export const freezingPoint = (g: number) => -KF * molality(g);

/** «−3,72» con signo menos tipográfico. */
const signedC = (t: number) => plainRelation(t, 2).replace("-", "−");

export function checkFreezing(g: number) {
  const t = freezingPoint(g);
  if (g === 0) return { ok: false, message: "El agua pura congela a 0 °C. Disuelve glucosa." };
  if (Math.abs(t - TARGET_T) < 1e-9) return { ok: true, message: "Conseguido: ΔT = 3,72 °C, así que m = 3,72 / 1,86 = 2 mol/kg; en 1 kg de agua, 2 · 180 = 360 g de glucosa." };
  return { ok: false, message: `${g} g son ${plainRelation(molality(g), 2)} mol/kg y la disolución congela a ${signedC(t)} °C. ${t > TARGET_T ? "Aún congela demasiado pronto." : "Baja de más."}` };
}

/** Termómetro vertical de +2 °C a −6 °C. */
function Thermometer({ x, t, target, color }: { x: number; t: number; target: number; color: string }) {
  const Y = (v: number) => 60 + ((2 - v) / 8) * 180;
  return (
    <g>
      <rect x={x - 9} y={50} width={18} height={200} rx={9} fill="#fffef7" stroke={C.ink} />
      <circle cx={x} cy={262} r={16} fill={color} />
      <rect x={x - 5} y={Y(t)} width={10} height={262 - Y(t)} fill={color} />
      {[2, 0, -2, -4, -6].map((v) => (
        <g key={v}>
          <line x1={x + 10} x2={x + 18} y1={Y(v)} y2={Y(v)} stroke={C.muted} />
          <text x={x + 22} y={Y(v) + 4} fontSize={10} fill={C.muted}>
            {`${String(v).replace("-", "−")} °C`}
          </text>
        </g>
      ))}
      <line x1={x - 30} x2={x + 10} y1={Y(target)} y2={Y(target)} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.5} />
    </g>
  );
}

export default function L25Coligativas() {
  const [state, setState] = useNotebookState("fq1b-25", INITIAL, validate);
  const result = state.checked ? checkFreezing(state.g) : null;
  const solved = result?.ok === true;
  const g = state.g;
  const t = freezingPoint(g);

  const pages: NotebookPage[] = [
    {
      title: "Diluir una disolución",
      beats: 2,
      tutor: {
        say: ["Al añadir disolvente, los moles de soluto no cambian: solo se reparten en más volumen."],
        doubts: [{ id: "acido", label: "¿Agua sobre ácido o ácido sobre agua?", message: "Siempre el ácido sobre el agua, poco a poco: la dilución desprende calor y así no salpica." }],
      },
    },
    {
      title: "Propiedades coligativas",
      beats: 3,
      tutor: {
        say: ["Hay propiedades que solo dependen de cuántas partículas de soluto hay, no de cuáles son."],
        doubts: [{ id: "sal", label: "¿Por qué la sal funciona mejor?", message: "El NaCl se disocia en Na⁺ y Cl⁻: cada mol da 2 mol de partículas y baja el doble el punto de congelación." }],
      },
    },
    {
      title: "Baja el punto de congelación",
      done: solved,
      tutor: {
        say: ["Disuelve glucosa en 1 kg de agua hasta que la disolución congele a −3,72 °C."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "ΔT = 1,86 · m, donde 1,86 °C·kg/mol es la constante crioscópica del agua. Halla la molalidad y pásala a gramos con M = 180 g/mol." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-25" title="Dilución y propiedades coligativas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · los moles se conservan">Diluir una disolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="M_1 \cdot V_1 = M_2 \cdot V_2" />
                    <p>A los dos lados están los mismos moles de soluto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para 250 mL de HCl 0,6 M a partir de HCl 12 M: V₁ = 0,6 · 250 / 12 = 12,5 mL, y se enrasa con agua.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dilución: los mismos moles en un volumen mayor">
                    <rect x={70} y={170} width={60} height={60} fill={`${C.derivative}66`} stroke={C.ink} />
                    <text x={100} y={255} textAnchor="middle" fontSize={13} fill={C.ink}>
                      12,5 mL · 12 M
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={150} x2={230} y1={200} y2={200} stroke={C.muted} strokeWidth={2} />
                        <rect x={270} y={80} width={130} height={150} fill={`${C.derivative}22`} stroke={C.ink} />
                        <text x={335} y={255} textAnchor="middle" fontSize={13} fill={C.ink}>
                          250 mL · 0,6 M
                        </text>
                      </g>
                    )}
                    <text x={240} y={50} textAnchor="middle" fontSize={13} fill={C.muted}>
                      0,15 mol de HCl en los dos
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuántas partículas">Propiedades coligativas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un soluto no volátil hace que la disolución congele a menor temperatura (descenso crioscópico)…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>…y que hierva a mayor temperatura (ascenso ebulloscópico).</p>
                    <Formula tex="\Delta T = K \cdot m" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Agua: K<sub>f</sub> = 1,86 y K<sub>e</sub> = 0,52 °C·kg/mol. También la presión osmótica depende solo del número de partículas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El soluto separa los puntos de congelación y de ebullición">
                    <text x={100} y={104} textAnchor="end" fontSize={13} fill={C.ink}>
                      agua pura
                    </text>
                    <rect x={150} y={88} width={180} height={24} fill={`${C.curve}44`} stroke={C.curve} />
                    <text x={150} y={80} textAnchor="middle" fontSize={12} fill={C.ink}>
                      0 °C
                    </text>
                    <text x={330} y={80} textAnchor="middle" fontSize={12} fill={C.ink}>
                      100 °C
                    </text>
                    <text x={100} y={194} textAnchor="end" fontSize={13} fill={C.ink}>
                      disolución
                    </text>
                    <rect x={110} y={178} width={(beat >= 1 ? 370 : 330) - 110} height={24} fill={`${C.derivative}44`} stroke={C.derivative} />
                    <line x1={150} x2={150} y1={112} y2={178} stroke={C.muted} strokeDasharray="3 3" />
                    <line x1={330} x2={330} y1={112} y2={178} stroke={C.muted} strokeDasharray="3 3" />
                    <text x={110} y={222} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      congela más abajo
                    </text>
                    {beat >= 1 && (
                      <text x={370} y={222} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        hierve más arriba
                      </text>
                    )}
                    <text x={240} y={44} textAnchor="middle" fontSize={13} fill={C.muted}>
                      intervalo en que es líquido
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Baja el punto de congelación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">¿Cuánta glucosa (C₆H₁₂O₆, M = 180 g/mol) hay que disolver en 1 kg de agua para que la disolución congele a −3,72 °C? (K<sub>f</sub> = 1,86 °C·kg/mol)</p>
                <p className="nb-caption">Arrastra el punto de la escala. El termómetro marca dónde congela la disolución; la raya discontinua, −3,72 °C.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: glucosa para que el agua congele a menos 3,72 grados">
                  <Thermometer x={110} t={t} target={TARGET_T} color={solved ? C.tangent : C.curve} />
                  <text x={320} y={110} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`m ${plainRelation(molality(g), 2)} mol/kg`}
                  </text>
                  <text x={320} y={140} textAnchor="middle" fontSize={13} fill={C.ink}>
                    {`ΔT = 1,86 · m ${plainRelation(-t, 2)} °C`}
                  </text>
                  <text x={320} y={180} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.derivative}>
                    {`congela: T ${g === 0 ? "= 0" : signedC(t)} °C`}
                  </text>
                  <Scale x0={180} y={290} width={210} min={0} max={G_MAX} step={G_STEP} value={g} label="glucosa" unit="g" color={C.point} onChange={(v) => setState((s) => (s.g === v ? s : { g: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
