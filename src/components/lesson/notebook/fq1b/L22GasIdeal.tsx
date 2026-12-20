"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { BalanzaPesasSketch, GloboHelioSketch, JeringaEmboloSketch } from "./tema6-sketches";

/** Física y Química 1.º Bachillerato · 06 Gases y disoluciones · 2. Ecuación de los gases ideales. */

export const R = 0.082;
/** Reto: 0,5 mol de gas a 27 °C (300 K); volumen para que la presión sea 1,23 atm → 10 L. */
export const N_GAS = 0.5;
export const T_K = 300;
export const TARGET_P = 1.23;
export const TARGET_V = 10;
export const V_MIN = 2;
export const V_MAX = 30;
export const V_STEP = 0.5;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v * 2) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** P = nRT / V, en atm. */
export const pressure = (v: number) => (N_GAS * R * T_K) / v;

export function checkPiston(v: number) {
  const p = pressure(v);
  if (v === TARGET_V) return { ok: true, message: "Conseguido: V = nRT / P = 0,5 · 0,082 · 300 / 1,23 = 10 L." };
  return { ok: false, message: `Con ${String(v).replace(".", ",")} L, P = 12,3 / ${String(v).replace(".", ",")} ${plainRelation(p, 2)} atm. ${p > TARGET_P ? "Demasiada presión: deja más sitio al gas." : "Poca presión: comprime el gas."}` };
}

const PX = 240 / V_MAX;

export default function L22GasIdeal() {
  const [state, setState] = useNotebookState("fq1b-22", INITIAL, validate);
  const result = state.checked ? checkPiston(state.v) : null;
  const solved = result?.ok === true;
  const p = pressure(state.v);
  const pistonX = 48 + state.v * PX;
  const exactV = state.v === TARGET_V;

  const pages: NotebookPage[] = [
    {
      title: "PV = nRT",
      beats: 2,
      tutor: {
        say: ["Las tres leyes y la de Avogadro caben en una sola ecuación."],
        doubts: [{ id: "ideal", label: "¿Qué tiene de ideal?", message: "Supone que las moléculas no ocupan sitio y no se atraen. Funciona bien a presiones bajas y temperaturas altas." }],
      },
    },
    {
      title: "Masa y densidad de un gas",
      beats: 3,
      tutor: {
        say: ["Como n = m / M, la misma ecuación da la masa del gas y su densidad."],
        doubts: [{ id: "molar", label: "¿Y para hallar la masa molar?", message: "Se despeja M = dRT / P: midiendo la densidad de un gas desconocido se identifica." }],
      },
    },
    {
      title: "Ajusta el émbolo",
      done: solved,
      tutor: {
        say: ["Hay 0,5 mol de gas a 27 °C. Mueve el émbolo hasta que la presión sea 1,23 atm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Despeja V = nRT / P con T = 300 K y R = 0,082 atm·L/(mol·K)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-22" title="Ecuación de los gases ideales" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la ecuación de estado">PV = nRT</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P\,V = n\,R\,T" />
                    <p>R = 0,082 atm·L/(mol·K) = 8,31 J/(mol·K). P en atm, V en L, T en K.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En condiciones normales (0 °C, 1 atm), 1 mol ocupa 0,082 · 273 ≈ 22,4 L, sea cual sea el gas.</p>
                    <Note tone="blue">Volúmenes iguales de gases, en las mismas condiciones, tienen el mismo número de moles (Avogadro).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de cualquier gas ocupa 22,4 litros en condiciones normales">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <GloboHelioSketch x={64} y={48} w={42} />
                    <BalanzaPesasSketch x={416} y={48} w={44} />
                    <rect x={122} y={28} width={236} height={24} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={240} y={44} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      1 mol de gas · 0 °C y 1 atm
                    </text>

                    {["H₂ · 2 g", "O₂ · 32 g", "CO₂ · 44 g"].map((g, i) => (
                      <g key={g}>
                        <rect x={40 + i * 144} y={90} width={112} height={116} rx={10} fill="#fffef7" stroke={C.curve} strokeWidth={1.6} />
                        <text x={96 + i * 144} y={154} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          {hsub(g)}
                        </text>
                        {beat >= 1 && (
                          <g>
                            <rect x={50 + i * 144} y={222} width={92} height={26} rx={8} fill={`${C.derivative}18`} stroke={C.derivative} />
                            <text x={96 + i * 144} y={239} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                              ≈ 22,4 L
                            </text>
                          </g>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; n = m / M">Masa y densidad de un gas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Oxígeno en un recipiente de 5 L, a 2 atm y 27 °C (300 K).</p>
                  <Reveal at={1} beat={beat}>
                    <p>Moles y masa: n = PV / RT y m = n · M.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="d = \dfrac{P\,M}{R\,T}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Masa y densidad del oxígeno en un recipiente de 5 litros">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={36} y={76} width={132} height={156} rx={12} fill="#fffef7" stroke={C.curve} strokeWidth={1.6} />
                    <text x={102} y={152} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.ink}>
                      {hsub("O₂ · 5 L")}
                    </text>
                    <text x={102} y={254} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      2 atm · 300 K
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={190} y={82} width={250} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                        <text x={315} y={108} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          n = 2 · 5 / (0,082 · 300) ≈ 0,407 mol
                        </text>
                        <rect x={190} y={136} width={250} height={42} rx={9} fill="#fffef7" stroke="#d9d0be" />
                        <text x={315} y={162} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          m ≈ 0,407 · 32 ≈ 13,0 g
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={190} y={190} width={250} height={44} rx={9} fill="#fffef7" stroke={C.derivative} strokeWidth={1.5} />
                        <text x={315} y={217} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.derivative}>
                          d = 2 · 32 / (0,082 · 300) ≈ 2,60 g/L
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el émbolo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un cilindro con émbolo contiene 0,5 mol de gas a 27 °C. ¿Qué volumen debe dejarle el émbolo para que la presión sea 1,23 atm? (R = 0,082 atm·L/(mol·K))</p>
                <p className="nb-caption">Arrastra el punto de la escala de volumen: el émbolo se mueve y la barra de presión cambia. La raya discontinua marca 1,23 atm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen del cilindro para que la presión sea 1,23 atmósferas">
                  <rect x={14} y={10} width={452} height={152} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <JeringaEmboloSketch x={428} y={40} w={38} />
                  <path d="M48,46 L340,46 M48,140 L340,140 M48,46 L48,140" stroke={C.ink} strokeWidth={2.2} fill="none" />
                  <rect x={49} y={47} width={pistonX - 49} height={92} fill={`${solved ? C.tangent : C.curve}2c`} />
                  {Array.from({ length: 6 }, (_, i) => {
                    const span = Math.max(8, pistonX - 58);
                    return <circle key={i} cx={54 + ((i + 0.5) / 6) * span} cy={70 + (i % 3) * 24} r={3.5} fill={solved ? C.tangent : C.curve} />;
                  })}
                  <rect x={pistonX} y={42} width={10} height={100} rx={2} fill={C.ink} />
                  <line x1={pistonX + 10} x2={342} y1={93} y2={93} stroke={C.ink} strokeWidth={4} />
                  <rect x={354} y={76} width={96} height={34} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={402} y={98} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                    {`V = ${String(state.v).replace(".", ",")} L`}
                  </text>

                  <rect x={14} y={170} width={452} height={82} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={96} y={199} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.ink}>
                    presión
                  </text>
                  <rect x={106} y={184} width={220} height={22} rx={5} fill="#fffef7" stroke="#d9d0be" />
                  <rect x={106} y={184} width={Math.min(6.5, p) * (220 / 6.5)} height={22} rx={5} fill={`${solved ? C.tangent : C.derivative}66`} />
                  <line x1={106 + TARGET_P * (220 / 6.5)} x2={106 + TARGET_P * (220 / 6.5)} y1={176} y2={212} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.6} />

                  <rect x={338} y={180} width={114} height={28} rx={8} fill="#fffef7" stroke="#d9d0be" />
                  <text x={395} y={199} textAnchor="middle" fontSize={13} fontWeight={700} fill={solved ? C.tangent : C.derivative}>
                    {`P ${plainRelation(p, 2)} atm`}
                  </text>

                  <text x={240} y={236} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={exactV ? C.tangent : C.muted}>
                    {exactV ? "1,23 atm exactos ✓" : p > TARGET_P ? "demasiada presión: abre el émbolo" : "poca presión: comprime el gas"}
                  </text>

                  <Scale
                    x0={150}
                    y={288}
                    width={224}
                    min={V_MIN}
                    max={V_MAX}
                    step={V_STEP}
                    value={state.v}
                    label="volumen"
                    unit="L"
                    color={C.point}
                    onChange={(v) =>
                      setState((s) => {
                        const r = Math.round(v * 2) / 2;
                        return s.v === r ? s : { v: r, checked: false };
                      })
                    }
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
