"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, Rail } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 3. Iones e isótopos. */

/** Reto: el magnesio (Z = 12) pierde electrones hasta ser Mg²⁺. */
export const MG = 12;
type State = { e: number; checked: boolean };
const INITIAL: State = { e: 12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { e: typeof s.e === "number" && Number.isInteger(s.e) && s.e >= 0 && s.e <= 14 ? s.e : 12, checked: s.checked === true };
};

export const chargeText = (protons: number, electrons: number) => {
  const q = protons - electrons;
  return q === 0 ? "neutro" : `${Math.abs(q)}${q > 0 ? "+" : "−"}`;
};

export function checkIon(e: number) {
  if (e === 10) return { ok: true, message: "Conseguido: 12 protones y 10 electrones, carga 2+. Es el ion Mg²⁺: ha perdido los dos electrones de su última capa." };
  if (e === MG) return { ok: false, message: "Así es un átomo neutro: tantos electrones como protones. Para Mg²⁺ tiene que perder electrones." };
  if (e > MG) return { ok: false, message: `Con ${e} electrones el ion es negativo: ha ganado electrones en vez de perderlos.` };
  return { ok: false, message: `Con ${e} electrones la carga sería ${chargeText(MG, e)}, no 2+.` };
}

export default function L18Iones() {
  const [state, setState] = useNotebookState("fq2-18", INITIAL, validate);
  const result = state.checked ? checkIon(state.e) : null;

  const pages: NotebookPage[] = [
    {
      title: "Los iones",
      beats: 2,
      tutor: {
        say: ["Un ion es un átomo que ha ganado o perdido electrones. Los protones no cambian."],
        doubts: [{ id: "protones", label: "¿Y si cambian los protones?", message: "Entonces sería otro elemento. Los protones no se ganan ni se pierden en una reacción química." }],
      },
    },
    {
      title: "Los isótopos",
      beats: 2,
      tutor: {
        say: ["Los isótopos son átomos del mismo elemento con distinto número de neutrones."],
        doubts: [{ id: "c14", label: "¿Para qué sirve el carbono-14?", message: "Es radiactivo y se desintegra poco a poco: permite saber la edad de restos de seres vivos." }],
      },
    },
    {
      title: "Forma el ion",
      done: result?.ok === true,
      tutor: {
        say: ["Convierte el átomo de magnesio en el ion Mg²⁺."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Carga 2+: dos protones más que electrones. Tiene 12 protones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-18" title="Iones e isótopos" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ganar o perder electrones">Los iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sodio (Z = 11) pierde un electrón: queda con 11 protones y 10 electrones. Es un <strong>catión</strong>, Na⁺.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cloro (Z = 17) gana un electrón: 17 protones y 18 electrones. Es un <strong>anión</strong>, Cl⁻.</p>
                    <Formula tex="\text{carga} = \text{protones} - \text{electrones}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ion sodio y ion cloruro">
                    <Atom cx={120} cy={150} protons={11} neutrons={12} electrons={10} scale={0.85} />
                    <text x={120} y={290} textAnchor="middle" fontSize={16} fill={C.derivative}>
                      Na⁺ · 10 e⁻
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Atom cx={350} cy={150} protons={17} neutrons={18} electrons={18} scale={0.85} />
                      <text x={350} y={290} textAnchor="middle" fontSize={16} fill={C.curve}>
                        Cl⁻ · 18 e⁻
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · mismo elemento, distinta masa">Los isótopos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El carbono-12 y el carbono-14 tienen 6 protones: los dos son carbono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El carbono-12 tiene 6 neutrones y el carbono-14, 8. Por eso sus números másicos son distintos.</p>
                    <Note tone="blue">Los isótopos tienen las mismas propiedades químicas: lo que decide eso son los electrones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carbono-12 y carbono-14">
                    <Atom cx={120} cy={150} protons={6} neutrons={6} electrons={6} />
                    <text x={120} y={280} textAnchor="middle" fontSize={15} fill={C.ink}>
                      carbono-12
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Atom cx={350} cy={150} protons={6} neutrons={8} electrons={6} />
                      <text x={350} y={280} textAnchor="middle" fontSize={15} fill={C.ink}>
                        carbono-14
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Forma el ion</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Este átomo de magnesio tiene 12 protones y 12 electrones. Conviértelo en el ion Mg²⁺.</p>
                <p className="nb-caption">Arrastra el punto del carril para quitar o añadir electrones.</p>
                <Formula tex={`12 - ${state.e} = ${MG - state.e} \\quad (\\text{${chargeText(MG, state.e)}})`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: quitar electrones al magnesio">
                  <Atom cx={160} cy={150} protons={12} neutrons={12} electrons={state.e} scale={0.95} />
                  <text x={160} y={296} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`carga: ${chargeText(MG, state.e)}`}
                  </text>
                  <Rail x0={340} y={150} width={100} value={state.e} max={14} label="e⁻" color={C.curve} onChange={(v) => setState((s) => (s.e === v ? s : { e: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
