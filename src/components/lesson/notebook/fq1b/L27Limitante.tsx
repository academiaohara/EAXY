"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 07 Reacciones químicas · 2. Reactivo limitante y rendimiento. */

/** N₂ + 3 H₂ → 2 NH₃. Hay 14 g de N₂ (0,5 mol) y el rendimiento es del 80 %. */
export const N2_MOL = 0.5;
export const YIELD = 0.8;
export const M_NH3 = 17;
export const M_H2 = 2;
/** Reto: mínima masa de H₂ para obtener 13,6 g reales de NH₃ → 3 g. */
export const TARGET_NH3 = 13.6;
export const TARGET_H2 = 3;
export const H_MAX = 8;
export const H_STEP = 0.5;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h * 2) && s.h >= 0 && s.h <= H_MAX;
  return { h: ok ? (s.h as number) : 0, checked: s.checked === true };
};

/** Avance de la reacción: lo que permite el reactivo que se agota antes. */
export const extent = (h: number) => Math.min(N2_MOL, h / M_H2 / 3);
export const limiting = (h: number) => (h / M_H2 / 3 < N2_MOL ? "H₂" : h / M_H2 / 3 > N2_MOL ? "N₂" : "ninguno");
export const realNH3 = (h: number) => 2 * extent(h) * M_NH3 * YIELD;

export function checkAmmonia(h: number) {
  const m = realNH3(h);
  if (h === TARGET_H2) return { ok: true, message: "Conseguido: 13,6 / 0,8 = 17 g teóricos = 1 mol de NH₃, que pide 0,5 mol de N₂ (todo) y 1,5 mol de H₂, es decir, 3 g. Con más H₂ no sale más amoníaco." };
  if (h > TARGET_H2) return { ok: false, message: `Se obtienen ${plainRelation(m, 1)} g de NH₃, pero el limitante ya es el N₂ y sobran ${plainRelation(h - TARGET_H2, 1)} g de H₂. Busca la masa mínima.` };
  return { ok: false, message: `El H₂ es el limitante: salen ${plainRelation(m, 2)} g reales de NH₃ y hacen falta 13,6 g.` };
}

export default function L27Limitante() {
  const [state, setState] = useNotebookState("fq1b-27", INITIAL, validate);
  const result = state.checked ? checkAmmonia(state.h) : null;
  const solved = result?.ok === true;
  const h = state.h;
  const nh3 = realNH3(h);
  const lim = limiting(h);

  const pages: NotebookPage[] = [
    {
      title: "El reactivo que se agota",
      beats: 3,
      tutor: {
        say: ["Si los reactivos no están en la proporción de la ecuación, uno se acaba antes y detiene la reacción."],
        doubts: [{ id: "masa", label: "¿Es el que tiene menos masa?", message: "No necesariamente: se comparan moles divididos entre su coeficiente, no gramos." }],
      },
    },
    {
      title: "Rendimiento",
      beats: 2,
      tutor: {
        say: ["En la práctica se obtiene menos producto del que predice la estequiometría."],
        doubts: [{ id: "porque", label: "¿Por qué se pierde producto?", message: "Reacciones incompletas o en equilibrio, reacciones secundarias y pérdidas al separar y purificar." }],
      },
    },
    {
      title: "Hidrógeno justo para el amoníaco",
      done: solved,
      tutor: {
        say: ["Hay 14 g de N₂ y el rendimiento es del 80 %. Añade la mínima masa de H₂ con la que salen 13,6 g de amoníaco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pasa los 13,6 g reales a teóricos dividiendo entre 0,8. Después, moles de NH₃ y la proporción 3 H₂ : 2 NH₃." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-27" title="Reactivo limitante y rendimiento" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · moles entre coeficiente">El reactivo que se agota</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>32 g de CH₄ (2 mol) y 100 g de O₂ (3,125 mol): CH₄ + 2 O₂ → CO₂ + 2 H₂O.</p>
                  <Reveal at={1} beat={beat}>
                    <p>Se divide cada cantidad de moles entre su coeficiente. El menor cociente marca el limitante: el O₂.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se forman 1,5625 mol de CO₂ (68,75 g) y sobran 2 − 1,5625 ≈ 0,44 mol de CH₄.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de los cocientes del metano y del oxígeno">
                    {[
                      { f: "CH₄", v: 2, txt: "2 / 1 = 2" },
                      { f: "O₂", v: 1.5625, txt: "3,125 / 2 ≈ 1,56" },
                    ].map((r, i) => (
                      <g key={r.f}>
                        <text x={90} y={115 + i * 70} textAnchor="end" fontSize={16} fill={C.ink}>
                          {r.f}
                        </text>
                        <rect x={100} y={96 + i * 70} width={beat >= 1 ? r.v * 120 : 0} height={28} fill={`${i === 1 && beat >= 1 ? C.derivative : C.curve}55`} stroke={i === 1 && beat >= 1 ? C.derivative : C.curve} />
                        {beat >= 1 && (
                          <text x={110 + r.v * 120} y={115 + i * 70} fontSize={13} fill={C.ink}>
                            {r.txt}
                          </text>
                        )}
                      </g>
                    ))}
                    {beat >= 2 && (
                      <text x={240} y={260} textAnchor="middle" fontSize={14} fill={C.derivative}>
                        limitante: O₂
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
              <PageHeading eyebrow="Explicar · lo real frente a lo teórico">Rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\eta = \dfrac{m_{\text{real}}}{m_{\text{teórica}}} \cdot 100" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si en el ejemplo se recogen 55 g de CO₂ en vez de 68,75 g, el rendimiento es del 80 %.</p>
                    <Note tone="blue">Para saber cuánto hay que poner, se divide la cantidad deseada entre el rendimiento.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Masa teórica y masa real de dióxido de carbono">
                    <rect x={120} y={80} width={80} height={180} fill={`${C.muted}33`} stroke={C.muted} />
                    <text x={160} y={282} textAnchor="middle" fontSize={13} fill={C.ink}>
                      teórica
                    </text>
                    <text x={160} y={72} textAnchor="middle" fontSize={12} fill={C.muted}>
                      68,75 g
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={280} y={116} width={80} height={144} fill={`${C.derivative}55`} stroke={C.derivative} />
                        <text x={320} y={282} textAnchor="middle" fontSize={13} fill={C.ink}>
                          real
                        </text>
                        <text x={320} y={108} textAnchor="middle" fontSize={12} fill={C.derivative}>
                          55 g · 80 %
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Hidrógeno justo para el amoníaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">N₂ + 3 H₂ → 2 NH₃. Hay 14 g de N₂ y el rendimiento es del 80 %. ¿Cuál es la mínima masa de H₂ con la que se obtienen 13,6 g de NH₃? (N = 14, H = 1)</p>
                <p className="nb-caption">Arrastra el punto de la escala de H₂. Las barras muestran qué reactivo se agota y cuánto amoníaco sale de verdad.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: masa mínima de hidrógeno para obtener 13,6 gramos de amoníaco">
                  {[
                    { f: "N₂", v: N2_MOL, used: extent(h) },
                    { f: "H₂ ÷ 3", v: h / M_H2 / 3, used: extent(h) },
                  ].map((r, i) => (
                    <g key={r.f}>
                      <text x={110} y={66 + i * 46} textAnchor="end" fontSize={13} fill={C.ink}>
                        {r.f}
                      </text>
                      <rect x={120} y={50 + i * 46} width={Math.min(1.4, r.v) * 200} height={22} fill="#fffef7" stroke={C.muted} />
                      <rect x={120} y={50 + i * 46} width={Math.min(1.4, r.used) * 200} height={22} fill={`${C.curve}55`} />
                      <text x={130 + Math.min(1.4, r.v) * 200} y={66 + i * 46} fontSize={11} fill={C.muted}>
                        {`${plainRelation(r.v, 2)} mol`}
                      </text>
                    </g>
                  ))}
                  <text x={240} y={160} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`limitante: ${lim}`}
                  </text>
                  <text x={240} y={196} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.derivative}>
                    {`NH₃ real ${plainRelation(nh3, 2)} g`}
                  </text>
                  <text x={240} y={218} textAnchor="middle" fontSize={11} fill={C.muted}>
                    objetivo: 13,6 g
                  </text>
                  <Scale x0={150} y={276} width={224} min={0} max={H_MAX} step={H_STEP} value={h} label="H₂" unit="g" color={C.point} onChange={(v) => setState((s) => { const r = Math.round(v * 2) / 2; return s.h === r ? s : { h: r, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
