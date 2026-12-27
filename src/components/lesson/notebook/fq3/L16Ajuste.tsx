"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { MOL, ReactionBench, balanceStatus, equation, validCounts, type Counts, type Species } from "../interactivos/Reaccion";
import { BalanzaPesas } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 04 La reacción química · 1. Ecuaciones químicas y ajuste. */

/** Reto: ajustar la combustión del metano, CH₄ + O₂ → CO₂ + H₂O. */
export const METHANE: Species[] = [
  { key: "CH4", side: "R", label: "CH₄", mol: MOL.CH4 },
  { key: "O2", side: "R", label: "O₂", mol: MOL.O2 },
  { key: "CO2", side: "P", label: "CO₂", mol: MOL.CO2 },
  { key: "H2O", side: "P", label: "H₂O", mol: MOL.H2O },
];
const WATER: Species[] = [
  { key: "H2", side: "R", label: "H₂", mol: MOL.H2 },
  { key: "O2", side: "R", label: "O₂", mol: MOL.O2 },
  { key: "H2O", side: "P", label: "H₂O", mol: MOL.H2O },
];
const KEYS = METHANE.map((s) => s.key);

type State = { counts: Counts; checked: boolean };
const INITIAL: State = { counts: { CH4: 1, O2: 1, CO2: 1, H2O: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validCounts(s.counts, KEYS) ? { counts: s.counts, checked: s.checked === true } : INITIAL;
};

export function checkMethane(counts: Counts) {
  const st = balanceStatus(METHANE, counts);
  if (st.empty) return { ok: false, message: "Cada sustancia necesita al menos una molécula." };
  if (!st.balanced)
    return {
      ok: false,
      message: st.rows
        .filter((r) => r.left !== r.right)
        .map((r) => `Hay ${r.left} ${r.el} a la izquierda y ${r.right} a la derecha.`)
        .join(" "),
    };
  if (!st.minimal) return { ok: false, message: `${equation(METHANE, counts)} está ajustada, pero sus coeficientes se pueden simplificar: usa los enteros más pequeños.` };
  return { ok: true, message: "Conseguido: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Hay 1 C, 4 H y 4 O a cada lado." };
}

export default function L16Ajuste() {
  const [state, setState] = useNotebookState("fq3-16", INITIAL, validate);
  const result = state.checked ? checkMethane(state.counts) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Escribir una reacción",
      beats: 2,
      tutor: {
        say: ["En una reacción, los reactivos se transforman en productos: se rompen enlaces y se forman otros nuevos."],
        doubts: [{ id: "subindice", label: "¿Puedo cambiar un subíndice?", message: "No: el subíndice decide la sustancia. H₂O₂ ya no es agua, es agua oxigenada. Solo se cambian los coeficientes." }],
      },
    },
    {
      title: "Ajustar y leer la ecuación",
      beats: 2,
      tutor: {
        say: ["Los átomos no se crean ni se destruyen: a cada lado tiene que haber los mismos átomos de cada elemento."],
        doubts: [{ id: "orden", label: "¿Por dónde empiezo?", message: "Por el elemento que aparece en una sola fórmula de cada lado. El O y el H, que suelen estar en varias, al final." }],
      },
    },
    {
      title: "Ajusta la combustión del metano",
      done: solved,
      tutor: {
        say: ["Ajusta la combustión del metano añadiendo o quitando moléculas a cada lado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El C ya cuadra. Iguala después los H con el agua y, al final, los O con el oxígeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-16" title="Ecuaciones químicas y ajuste" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; reactivos y productos">Escribir una reacción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El hidrógeno y el oxígeno reaccionan y forman agua: H₂ + O₂ → H₂O. Pero así, a la izquierda hay 2 O y a la derecha solo 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con los <strong>coeficientes</strong> se indica cuántas moléculas intervienen: 2 H₂ + O₂ → 2 H₂O. Ahora hay 4 H y 2 O a cada lado: la ecuación está <strong>ajustada</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Formación del agua, sin ajustar y ajustada">
                    <ReactionBench species={WATER} counts={beat >= 1 ? { H2: 2, O2: 1, H2O: 2 } : { H2: 1, O2: 1, H2O: 1 }} interactive={false} done={beat >= 1} />
                    <g pointerEvents="none">
                      <rect
                        x={24}
                        y={242}
                        width={432}
                        height={32}
                        rx={16}
                        fill={beat >= 1 ? `${C.tangent}18` : `${C.derivative}14`}
                        stroke={beat >= 1 ? C.tangent : C.derivative}
                        strokeOpacity={0.5}
                      />
                      <text x={240} y={263} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={beat >= 1 ? C.tangent : C.derivative}>
                        {hsub(beat >= 1 ? "Ajustada: 2 H₂ + O₂ → 2 H₂O · mismos átomos a cada lado ✓" : "Sin ajustar: falta oxígeno a la derecha (2 ≠ 1)")}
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
              <PageHeading eyebrow="Explicar; contar átomos">Ajustar y leer la ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se cuentan los átomos de cada elemento y se cambian solo coeficientes, uno a uno, hasta que cuadran. Al final, los coeficientes tienen que ser los enteros más pequeños.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2 H₂ + O₂ → 2 H₂O se lee: 2 moléculas (o moles) de hidrógeno y 1 de oxígeno dan 2 de agua.</p>
                    <Note tone="blue">En masa: 4 g de H₂ + 32 g de O₂ → 36 g de H₂O.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lectura de la ecuación del agua en moléculas y en gramos">
                    <ReactionBench species={WATER} counts={{ H2: 2, O2: 1, H2O: 2 }} interactive={false} done />
                    <g pointerEvents="none">
                      {beat === 0 ? (
                        <>
                          <rect x={24} y={242} width={432} height={32} rx={16} fill={`${C.curve}14`} stroke={C.curve} strokeOpacity={0.45} />
                          <text x={240} y={263} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.curve}>
                            {hsub("En moles: 2 mol H₂ + 1 mol O₂ → 2 mol H₂O")}
                          </text>
                        </>
                      ) : (
                        <>
                          <rect x={24} y={240} width={432} height={36} rx={18} fill={`${C.tangent}16`} stroke={C.tangent} strokeOpacity={0.5} />
                          <BalanzaPesas x={56} y={258} w={34} h={28} />
                          <text x={256} y={263} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                            En masa: 4 g + 32 g = 36 g (conservada ✓)
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la combustión del metano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El metano arde con oxígeno y da dióxido de carbono y agua. Ajusta la ecuación.</p>
                <p className="nb-caption">Pulsa «+» bajo una sustancia para añadir una molécula y pulsa una molécula para quitarla. Abajo se cuentan los átomos de cada lado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar la combustión del metano">
                  <ReactionBench species={METHANE} counts={state.counts} onChange={(counts) => setState({ counts, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
