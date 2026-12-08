"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { Arrow } from "../fq2/fuerzas";
import { AtomBall, formula } from "./ciencia";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 2. El enlace iónico. */

/** Reto: juntar iones Al³⁺ y O²⁻ en la proporción mínima que deja el compuesto neutro (Al₂O₃). */
export const Q_AL = 3;
export const Q_O = -2;
const MAX = 6;

type State = { al: number; o: number; checked: boolean };
const INITIAL: State = { al: 1, o: 1, checked: false };
const ok = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { al: ok(s.al) ? s.al : 1, o: ok(s.o) ? s.o : 1, checked: s.checked === true };
};

/** Carga total de `al` iones Al³⁺ y `o` iones O²⁻. */
export const totalCharge = (al: number, o: number) => Q_AL * al + Q_O * o;
const signed = (q: number) => (q === 0 ? "0" : q > 0 ? `+${q}` : `−${-q}`);

export function checkNeutral(al: number, o: number) {
  if (al === 0 || o === 0) return { ok: false, message: "Hace falta al menos un ion de cada tipo: el aluminio cede electrones y el oxígeno los gana." };
  const q = totalCharge(al, o);
  if (q !== 0) return { ok: false, message: `Carga total: 3 · ${al} − 2 · ${o} = ${signed(q)}. El compuesto tiene que ser neutro.` };
  if (al !== 2) return { ok: false, message: `${al} Al³⁺ y ${o} O²⁻ dan un conjunto neutro, pero la fórmula usa la proporción mínima: simplifica ${al} : ${o}.` };
  return { ok: true, message: "Conseguido: 2 · (+3) + 3 · (−2) = 0. La unidad fórmula es Al₂O₃, el óxido de aluminio." };
}

export default function L11Ionico() {
  const [state, setState] = useNotebookState("fq3-11", INITIAL, validate);
  const result = state.checked ? checkNeutral(state.al, state.o) : null;
  const solved = result?.ok === true;
  const q = totalCharge(state.al, state.o);

  const pages: NotebookPage[] = [
    {
      title: "Ceder y ganar",
      beats: 2,
      tutor: {
        say: ["En el enlace iónico, un metal cede electrones a un no metal. Los iones de carga opuesta se atraen."],
        doubts: [{ id: "red", label: "¿Forman moléculas?", message: "No: los iones se ordenan en una red cristalina enorme. La fórmula da solo la proporción." }],
      },
    },
    {
      title: "Cómo sale la fórmula",
      beats: 2,
      tutor: {
        say: ["El compuesto es neutro: las cargas positivas y negativas tienen que sumar cero."],
        doubts: [{ id: "cruzar", label: "¿Hay un truco?", message: "Cruzar las cargas: la carga de un ion da el subíndice del otro. Luego se simplifica si se puede." }],
      },
    },
    {
      title: "Neutraliza el óxido de aluminio",
      done: solved,
      tutor: {
        say: ["Junta iones Al³⁺ y O²⁻ hasta formar la unidad fórmula del óxido de aluminio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca el número más pequeño que sea a la vez múltiplo de 3 y de 2: esa es la carga que se compensa." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-11" title="El enlace iónico" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un electrón que cambia de átomo">Ceder y ganar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sodio (2 – 8 – 1) cede su electrón de valencia al cloro (2 – 8 – 7). Los dos quedan con la última capa completa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se forman un catión Na⁺ y un anión Cl⁻, que se atraen con fuerza: es el <strong>enlace iónico</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El sodio cede un electrón al cloro">
                    <AtomBall x={140} y={160} el="Na" r={beat >= 1 ? 30 : 40} label={beat >= 1 ? "Na⁺" : "Na"} />
                    <AtomBall x={340} y={160} el="Cl" r={beat >= 1 ? 42 : 34} label={beat >= 1 ? "Cl⁻" : "Cl"} />
                    {beat === 0 ? (
                      <>
                        <circle cx={200} cy={120} r={6} fill={C.curve} />
                        <Arrow x1={210} y1={120} x2={290} y2={130} color={C.curve} label="e⁻" />
                      </>
                    ) : (
                      <>
                        <Arrow x1={180} y1={230} x2={300} y2={230} color={C.ink} />
                        <Arrow x1={300} y1={230} x2={180} y2={230} color={C.ink} />
                        <text x={240} y={262} textAnchor="middle" fontSize={13} fill={C.ink}>
                          se atraen
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · suma de cargas cero">Cómo sale la fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un Mg²⁺ necesita dos Cl⁻ para quedar neutro:</p>
                    <Formula tex="(+2) + 2 \cdot (-1) = 0 \;\Rightarrow\; \text{MgCl}_2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La fórmula expresa la proporción mínima de iones: es la <strong>unidad fórmula</strong>.</p>
                    <Note tone="blue">Na⁺ y O²⁻ forman Na₂O: dos sodios por cada oxígeno.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un ion magnesio y dos iones cloruro">
                    <AtomBall x={240} y={140} el="Mg" r={26} label="Mg²⁺" />
                    <AtomBall x={170} y={140} el="Cl" r={26} label="Cl⁻" />
                    <AtomBall x={310} y={140} el="Cl" r={26} label="Cl⁻" />
                    {beat >= 1 && (
                      <text x={240} y={230} textAnchor="middle" fontSize={30} fill={C.tangent}>
                        MgCl₂
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Neutraliza el óxido de aluminio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El aluminio forma iones Al³⁺ y el oxígeno, iones O²⁻. Junta los iones justos para la unidad fórmula del óxido de aluminio.</p>
                <p className="nb-caption">Arrastra los puntos de los dos carriles. La barra de abajo suma las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: iones aluminio y óxido hasta carga total cero">
                  {Array.from({ length: state.al }, (_, i) => (
                    <AtomBall key={`a${i}`} x={60 + i * 44} y={45} el="Al" r={18} label="Al³⁺" />
                  ))}
                  {Array.from({ length: state.o }, (_, i) => (
                    <AtomBall key={`o${i}`} x={60 + i * 44} y={95} el="O" r={18} label="O²⁻" />
                  ))}
                  <line x1={240} x2={240} y1={140} y2={200} stroke={C.ink} />
                  <rect x={240} y={150} width={state.al * 3 * 10} height={16} fill={`${C.point}55`} stroke={C.point} />
                  <rect x={240 - state.o * 2 * 10} y={174} width={state.o * 2 * 10} height={16} fill={`${C.derivative}55`} stroke={C.derivative} />
                  <text x={240} y={222} textAnchor="middle" fontSize={15} fill={q === 0 ? C.tangent : C.ink}>
                    {`carga total: ${signed(q)}`}
                  </text>
                  {state.al > 0 && state.o > 0 && q === 0 && (
                    <text x={400} y={80} textAnchor="middle" fontSize={26} fill={solved ? C.tangent : C.ink}>
                      {formula([["Al", state.al], ["O", state.o]])}
                    </text>
                  )}
                  <Rail x0={130} y={272} width={240} value={state.al} max={MAX} label="Al³⁺" color={C.point} onChange={(al) => setState((s) => (s.al === al ? s : { ...s, al, checked: false }))} />
                  <Rail x0={130} y={299} width={240} value={state.o} max={MAX} label="O²⁻" color={C.derivative} onChange={(o) => setState((s) => (s.o === o ? s : { ...s, o, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
