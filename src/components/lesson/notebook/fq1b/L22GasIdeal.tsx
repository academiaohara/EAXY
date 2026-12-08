"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";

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

const PX = 300 / V_MAX;

export default function L22GasIdeal() {
  const [state, setState] = useNotebookState("fq1b-22", INITIAL, validate);
  const result = state.checked ? checkPiston(state.v) : null;
  const solved = result?.ok === true;
  const p = pressure(state.v);
  const pistonX = 80 + state.v * PX;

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
    <Notebook lessonId="fq1b-22" title="Ecuación de los gases ideales" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la ecuación de estado">PV = nRT</PageHeading>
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
                    {["H₂ · 2 g", "O₂ · 32 g", "CO₂ · 44 g"].map((g, i) => (
                      <g key={g}>
                        <rect x={40 + i * 145} y={90} width={110} height={110} rx={8} fill={`${C.curve}22`} stroke={C.curve} />
                        <text x={95 + i * 145} y={150} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {g}
                        </text>
                        {beat >= 1 && (
                          <text x={95 + i * 145} y={225} textAnchor="middle" fontSize={13} fill={C.derivative}>
                            ≈ 22,4 L
                          </text>
                        )}
                      </g>
                    ))}
                    <text x={240} y={70} textAnchor="middle" fontSize={13} fill={C.muted}>
                      1 mol de cada gas, 0 °C y 1 atm
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · n = m / M">Masa y densidad de un gas</PageHeading>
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
                    <rect x={40} y={80} width={140} height={150} rx={10} fill={`${C.curve}22`} stroke={C.curve} />
                    <text x={110} y={160} textAnchor="middle" fontSize={16} fill={C.ink}>
                      O₂ · 5 L
                    </text>
                    <text x={110} y={250} textAnchor="middle" fontSize={12} fill={C.muted}>
                      2 atm · 300 K
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={210} y={120} fontSize={14} fill={C.ink}>
                          n = 2 · 5 / (0,082 · 300) ≈ 0,407 mol
                        </text>
                        <text x={210} y={150} fontSize={14} fill={C.ink}>
                          m ≈ 0,407 · 32 ≈ 13,0 g
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <text x={210} y={200} fontSize={14} fill={C.derivative}>
                        d = 2 · 32 / (0,082 · 300) ≈ 2,60 g/L
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el émbolo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un cilindro con émbolo contiene 0,5 mol de gas a 27 °C. ¿Qué volumen debe dejarle el émbolo para que la presión sea 1,23 atm? (R = 0,082 atm·L/(mol·K))</p>
                <p className="nb-caption">Arrastra el punto de la escala de volumen: el émbolo se mueve y la barra de presión cambia. La raya discontinua marca 1,23 atm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen del cilindro para que la presión sea 1,23 atmósferas">
                  <path d="M80,50 L400,50 M80,150 L400,150 M80,50 L80,150" stroke={C.ink} strokeWidth={2} fill="none" />
                  <rect x={81} y={51} width={pistonX - 81} height={98} fill={`${solved ? C.tangent : C.curve}33`} />
                  <rect x={pistonX} y={46} width={10} height={108} fill={C.ink} />
                  <line x1={pistonX + 10} x2={pistonX + 50} y1={100} y2={100} stroke={C.ink} strokeWidth={4} />
                  <text x={240} y={186} textAnchor="end" fontSize={13} fill={C.ink}>
                    presión
                  </text>
                  <rect x={250} y={174} width={180} height={18} fill="#fffef7" stroke={C.muted} />
                  <rect x={250} y={174} width={Math.min(6.5, p) * (180 / 6.5)} height={18} fill={`${solved ? C.tangent : C.derivative}66`} />
                  <line x1={250 + TARGET_P * (180 / 6.5)} x2={250 + TARGET_P * (180 / 6.5)} y1={166} y2={200} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.5} />
                  <text x={340} y={222} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.derivative}>
                    {`P ${plainRelation(p, 2)} atm`}
                  </text>
                  <Scale x0={150} y={280} width={224} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="volumen" unit="L" color={C.point} onChange={(v) => setState((s) => { const r = Math.round(v * 2) / 2; return s.v === r ? s : { v: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
