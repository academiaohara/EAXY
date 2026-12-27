"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { SalCristalSketch, TazaCafeSketch } from "./tema6-sketches";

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
  const Y = (v: number) => 42 + ((2 - v) / 8) * 154;
  return (
    <g>
      <rect x={x - 9} y={32} width={18} height={176} rx={9} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x} cy={220} r={15} fill={color} stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 5} y={Y(t)} width={10} height={220 - Y(t)} fill={color} />
      {[2, 0, -2, -4, -6].map((v) => (
        <g key={v}>
          <line x1={x + 10} x2={x + 18} y1={Y(v)} y2={Y(v)} stroke={C.muted} />
          <text x={x + 22} y={Y(v) + 4} fontSize={10} fontWeight={600} fill={C.muted}>
            {`${String(v).replace("-", "−")} °C`}
          </text>
        </g>
      ))}
      <line x1={x - 28} x2={x + 10} y1={Y(target)} y2={Y(target)} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.6} />
    </g>
  );
}

export default function L25Coligativas() {
  const [state, setState] = useNotebookState("fq1b-25", INITIAL, validate);
  const result = state.checked ? checkFreezing(state.g) : null;
  const solved = result?.ok === true;
  const g = state.g;
  const t = freezingPoint(g);
  const exactT = Math.abs(t - TARGET_T) < 1e-9;
  const ratio = Math.min(1, Math.abs(t) / Math.abs(TARGET_T));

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
    <Notebook lessonId="fq1b-25" title="Dilución y propiedades coligativas" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los moles se conservan">Diluir una disolución</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={112} y={28} width={256} height={26} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={240} y={45} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      0,15 mol de HCl en ambos recipientes
                    </text>

                    <rect x={70} y={156} width={66} height={74} rx={6} fill={`${C.derivative}55`} stroke={C.ink} strokeWidth={1.6} />
                    {[
                      [88, 174],
                      [116, 178],
                      [94, 198],
                      [120, 206],
                      [102, 218],
                    ].map(([dx, dy], i) => (
                      <circle key={i} cx={dx} cy={dy} r={3.5} fill={C.derivative} />
                    ))}
                    <text x={103} y={256} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                      12,5 mL · 12 M
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={154} y1={194} x2={234} y2={194} color={C.derivative} />
                        <text x={194} y={180} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                          + agua
                        </text>
                        <rect x={256} y={84} width={144} height={146} rx={8} fill={`${C.derivative}22`} stroke={C.ink} strokeWidth={1.6} />
                        {[
                          [282, 108],
                          [362, 120],
                          [318, 148],
                          [286, 196],
                          [372, 204],
                        ].map(([dx, dy], i) => (
                          <circle key={i} cx={dx} cy={dy} r={3.5} fill={C.derivative} />
                        ))}
                        <text x={328} y={256} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                          250 mL · 0,6 M
                        </text>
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
              <PageHeading eyebrow="Explicar; cuántas partículas">Propiedades coligativas</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={122} y={26} width={236} height={24} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={240} y={42} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Intervalo en estado líquido
                    </text>

                    <text x={118} y={108} textAnchor="end" fontSize={13} fontWeight={600} fill={C.ink}>
                      agua pura
                    </text>
                    <rect x={150} y={90} width={180} height={26} rx={4} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.5} />
                    <text x={150} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                      0 °C
                    </text>
                    <text x={330} y={82} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                      100 °C
                    </text>

                    <text x={118} y={196} textAnchor="end" fontSize={13} fontWeight={600} fill={C.ink}>
                      disolución
                    </text>
                    <rect x={110} y={178} width={(beat >= 1 ? 374 : 330) - 110} height={26} rx={4} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={1.5} />
                    <line x1={150} x2={150} y1={116} y2={178} stroke={C.muted} strokeDasharray="3 3" />
                    <line x1={330} x2={330} y1={116} y2={178} stroke={C.muted} strokeDasharray="3 3" />

                    <text x={114} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                      congela más abajo
                    </text>
                    <SalCristalSketch x={64} y={264} w={42} />

                    {beat >= 1 && (
                      <g>
                        <text x={374} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          hierve más arriba
                        </text>
                        <TazaCafeSketch x={416} y={264} w={44} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Baja el punto de congelación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">¿Cuánta glucosa (C₆H₁₂O₆, M = 180 g/mol) hay que disolver en 1 kg de agua para que la disolución congele a −3,72 °C? (K<sub>f</sub> = 1,86 °C·kg/mol)</p>
                <p className="nb-caption">Arrastra el punto de la escala. El termómetro marca dónde congela la disolución; la raya discontinua, −3,72 °C.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: glucosa para que el agua congele a menos 3,72 grados">
                  <rect x={14} y={10} width={174} height={244} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <Thermometer x={84} t={t} target={TARGET_T} color={solved ? C.tangent : C.curve} />

                  <rect x={196} y={10} width={270} height={244} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <SalCristalSketch x={432} y={40} w={36} />
                  <text x={210} y={32} fontSize={11.5} fontWeight={600} fill={C.muted}>
                    Disolución en 1 kg de agua
                  </text>

                  {[
                    { y: 44, label: "Molalidad (÷ 180)", val: `m ${plainRelation(molality(g), 2)} mol/kg`, col: C.ink },
                    { y: 94, label: "Descenso ΔT = 1,86 · m", val: `${plainRelation(-t, 2)} °C`, col: C.secant },
                    { y: 144, label: "Punto de congelación", val: `T ${g === 0 ? "= 0" : signedC(t)} °C`, col: solved ? C.tangent : C.derivative },
                  ].map((row) => (
                    <g key={row.label}>
                      <rect x={208} y={row.y} width={246} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                      <text x={220} y={row.y + 16} fontSize={10.5} fill={C.muted}>
                        {row.label}
                      </text>
                      <text x={220} y={row.y + 34} fontSize={13} fontWeight={700} fill={row.col}>
                        {row.val}
                      </text>
                    </g>
                  ))}

                  <rect x={208} y={196} width={246} height={14} rx={7} fill="#fffef7" stroke="#d9d0be" />
                  {ratio > 0 && (
                    <rect x={208} y={196} width={ratio * 246} height={14} rx={7} fill={exactT ? C.tangent : t < TARGET_T ? C.curve : C.derivative} />
                  )}
                  <text x={331} y={232} textAnchor="middle" fontSize={11} fontWeight={600} fill={exactT ? C.tangent : C.muted}>
                    {exactT ? "−3,72 °C exactos ✓" : "objetivo: −3,72 °C"}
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
