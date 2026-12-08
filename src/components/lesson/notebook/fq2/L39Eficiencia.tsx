"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "./movimiento";

/** Física y Química 2.º ESO · 08 La energía · 5. Fuentes de energía, consumo y eficiencia. */

/** Reto: una máquina consume 500 J; repartirlos para que su rendimiento sea del 30 %. */
export const TOTAL = 500;
export const TARGET_EFF = 30;

type State = { useful: number; checked: boolean };
const INITIAL: State = { useful: 400, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.useful === "number" && Number.isInteger(s.useful / 25) && s.useful >= 0 && s.useful <= TOTAL;
  return { useful: ok ? (s.useful as number) : 400, checked: s.checked === true };
};

/** Rendimiento en porcentaje. */
export const efficiency = (useful: number, total: number) => (useful / total) * 100;

export function checkMachine(useful: number) {
  const eff = efficiency(useful, TOTAL);
  if (eff === TARGET_EFF) return { ok: true, message: "Conseguido: 150 J útiles de 500 J dan un rendimiento de 150 / 500 · 100 = 30 %. Los otros 350 J se disipan como calor." };
  return { ok: false, message: `Con ${useful} J útiles el rendimiento es ${useful} / 500 · 100 = ${num(eff)} %; tiene que ser del 30 %.` };
}

/**
 * Diagrama de flujo de energía: entra `total`, sale `useful` hacia la derecha
 * y el resto baja como calor. Escala: `k` píxeles por julio.
 */
function Sankey({ total, useful, k, usefulLabel, color }: { total: number; useful: number; k: number; usefulLabel: string; color: string }) {
  const top = 70;
  const wIn = total * k;
  const wU = useful * k;
  const wL = wIn - wU;
  const y1 = top + wU;
  return (
    <g>
      <rect x={40} y={top} width={150} height={wIn} fill={`${C.ink}18`} stroke={C.ink} />
      <text x={115} y={top - 10} textAnchor="middle" fontSize={13} fill={C.ink}>
        {`entra ${num(total)} J`}
      </text>
      {wU > 0 && (
        <>
          <path d={`M190,${top} H380 L${380 + Math.min(18, wU / 2)},${top + wU / 2} L380,${y1} H190 z`} fill={`${color}55`} stroke={color} />
          <text x={410} y={top + wU / 2 + 5} fontSize={13} fill={color}>
            {`${usefulLabel} ${num(useful)} J`}
          </text>
        </>
      )}
      {wL > 0 && (
        <>
          <path d={`M190,${y1} H${230 + wL} V250 L${230 + wL / 2},${250 + Math.min(18, wL / 2)} L230,250 V${top + wIn} H190 z`} fill={`${C.derivative}44`} stroke={C.derivative} />
          <text x={240 + wL} y={240} fontSize={13} fill={C.derivative}>
            {`calor ${num(total - useful)} J`}
          </text>
        </>
      )}
    </g>
  );
}

export default function L39Eficiencia() {
  const [state, setState] = useNotebookState("fq2-39", INITIAL, validate);
  const result = state.checked ? checkMachine(state.useful) : null;

  const pages: NotebookPage[] = [
    {
      title: "Renovables y no renovables",
      beats: 2,
      tutor: {
        say: ["Las fuentes de energía son los recursos de los que sacamos energía útil."],
        doubts: [{ id: "nuclear", label: "¿Y la nuclear?", message: "No es renovable (el uranio se agota) y no emite CO₂, pero deja residuos radiactivos de larga duración." }],
      },
    },
    {
      title: "El rendimiento",
      beats: 2,
      tutor: {
        say: ["Ninguna máquina real aprovecha toda la energía: parte se disipa como calor."],
        doubts: [{ id: "ahorro", label: "¿Ser eficiente es gastar menos?", message: "Es hacer lo mismo con menos energía: misma luz con una LED que con una incandescente, pero consumiendo mucho menos." }],
      },
    },
    {
      title: "Reparte la energía de la máquina",
      done: result?.ok === true,
      tutor: {
        say: ["Una máquina consume 500 J y tiene un rendimiento del 30 %. Ajusta el diagrama para que lo muestre."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El 30 % de 500 J es la energía útil: 0,3 · 500." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-39" title="Fuentes de energía, consumo y eficiencia" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · de dónde sale la energía">Renovables y no renovables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las <strong>renovables</strong> se regeneran de forma natural y apenas emiten CO₂, pero dependen del clima y ocupan espacio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las <strong>no renovables</strong> tienen reservas limitadas. Los combustibles fósiles emiten CO₂ y contaminan.</p>
                    <Note tone="blue">Hoy la mayor parte de la energía todavía sale de combustibles fósiles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuentes renovables y no renovables">
                    <text x={130} y={50} textAnchor="middle" fontSize={15} fill={C.tangent}>
                      renovables
                    </text>
                    {["solar", "eólica", "hidráulica", "biomasa", "geotérmica"].map((f, i) => (
                      <g key={f}>
                        <rect x={70} y={70 + i * 42} width={120} height={30} rx={15} fill={`${C.tangent}18`} stroke={C.tangent} />
                        <text x={130} y={90 + i * 42} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {f}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <g>
                        <text x={350} y={50} textAnchor="middle" fontSize={15} fill={C.derivative}>
                          no renovables
                        </text>
                        {["carbón", "petróleo", "gas natural", "uranio"].map((f, i) => (
                          <g key={f}>
                            <rect x={290} y={70 + i * 42} width={120} height={30} rx={15} fill={`${C.derivative}18`} stroke={C.derivative} />
                            <text x={350} y={90 + i * 42} textAnchor="middle" fontSize={13} fill={C.ink}>
                              {f}
                            </text>
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar · energía útil y energía total">El rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{rendimiento} = \dfrac{E_{\text{útil}}}{E_{\text{total}}} \cdot 100\ \%" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una bombilla incandescente que recibe 100 J da solo 5 J de luz: rendimiento del 5 %. Los otros 95 J son calor.</p>
                    <Note tone="green">Una LED da la misma luz con mucha menos energía: es más eficiente.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de energía de una bombilla incandescente">
                    {beat >= 1 ? (
                      <Sankey total={100} useful={5} k={1.4} usefulLabel="luz" color={C.secant} />
                    ) : (
                      <Sankey total={100} useful={100} k={1.4} usefulLabel="útil" color={C.curve} />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reparte la energía de la máquina</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una máquina consume 500 J y tiene un rendimiento del 30 %. ¿Cuánta energía útil produce y cuánta se pierde como calor?</p>
                <p className="nb-caption">Arrastra el punto de la escala de energía útil. El diagrama reparte los 500 J.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: energía útil de una máquina con rendimiento del 30 por ciento">
                  <Sankey total={TOTAL} useful={state.useful} k={0.28} usefulLabel="útil" color={solved ? C.tangent : C.curve} />
                  <Scale x0={110} y={300} width={240} min={0} max={TOTAL} step={25} value={state.useful} label="útil" unit="J" color={C.curve} onChange={(useful) => setState((s) => (s.useful === useful ? s : { useful, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
