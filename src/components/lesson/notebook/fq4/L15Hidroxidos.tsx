"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { FormulaLab, Hydroxides } from "./formulacion";
import { checkBench, validBench, type Bench, type Ion } from "./formula";
import { hsub } from "../svg-sub";
/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 5. Hidróxidos y oxoácidos. */

export const CATIONS: Ion[] = [
  { sym: "Fe", q: 2, name: "hierro(II)" },
  { sym: "Fe", q: 3, name: "hierro(III)" },
];
export const ANIONS: Ion[] = [
  { sym: "O", q: -2, name: "óxido" },
  { sym: "OH", q: -1, name: "hidróxido", poly: true },
];
export const TARGET = { ci: 1, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkHydroxide = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "Fíjate en el número romano: es el número de oxidación del hierro.",
    anion: "Un hidróxido lleva el ion hidróxido, OH⁻.",
    ok: "Conseguido: Fe(OH)₃, hidróxido de hierro(III). El OH va entre paréntesis porque hay más de uno.",
  });

export default function L15Hidroxidos() {
  const [state, setState] = useNotebookState("fq4-15", INITIAL, validate);
  const result = state.checked ? checkHydroxide(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Hidróxidos",
      beats: 2,
      tutor: {
        say: ["Un hidróxido une un metal con el ion hidróxido, OH⁻."],
        doubts: [{ id: "d0", label: "¿Por qué son bases?", message: "En agua liberan iones OH⁻, y la disolución queda con pH mayor que 7." }],
      },
    },
    {
      title: "Oxoácidos",
      beats: 2,
      tutor: {
        say: ["Un oxoácido tiene hidrógeno, un no metal y oxígeno."],
        doubts: [{ id: "d1", label: "¿De dónde salen?", message: "De sumar agua a un óxido ácido: SO₃ + H₂O → H₂SO₄." }],
      },
    },
    {
      title: "Formula el hidróxido de hierro(III)",
      done: solved,
      tutor: {
        say: ["Formula el hidróxido de hierro(III) con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fe³⁺ necesita tantos OH⁻ como su carga." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-15" title="Hidróxidos y oxoácidos" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; M(OH)ₙ">Hidróxidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La fórmula es M(OH)ₙ, con n el número de oxidación del metal: NaOH, Ca(OH)₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si hay más de un OH, va entre paréntesis. Se nombran hidróxido de (metal): hidróxido de calcio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hidróxidos de sodio y de calcio">
                    <Hydroxides show={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; -oso, -ico">Oxoácidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En agua ceden protones a las moléculas de H₂O y forman iones H₃O⁺.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Nombres tradicionales según el número de oxidación del no metal: hipo…oso, -oso, -ico, per…ico.</p>
                    <Note tone="blue">H₂SO₄: sulfúrico; HNO₃: nítrico; H₂CO₃: carbónico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Oxoácidos del cloro">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={270} height={22} rx={11} fill={`${C.derivative}1a`} stroke={`${C.derivative}55`} />
                    <text x={163} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      OXOÁCIDOS DEL CLORO · cada punto es un O
                    </text>

                    {[
                      { ox: "+1", f: "HClO", n: "ácido hipocloroso", tag: "hipo…oso", col: C.muted },
                      { ox: "+3", f: "HClO₂", n: "ácido cloroso", tag: "…oso", col: C.curve },
                      { ox: "+5", f: "HClO₃", n: "ácido clórico", tag: "…ico", col: C.secant },
                      { ox: "+7", f: "HClO₄", n: "ácido perclórico", tag: "per…ico", col: C.derivative },
                    ].map((row, i) => {
                      const y = 58 + i * 60;
                      return (
                        <g key={row.f}>
                          <rect x={24} y={y} width={432} height={50} rx={9} fill="#faf6ec" stroke={`${row.col}55`} strokeWidth={1.2} />
                          <rect x={34} y={y + 11} width={42} height={28} rx={7} fill={`${row.col}22`} stroke={row.col} />
                          <text x={55} y={y + 30} textAnchor="middle" fontSize={13} fontWeight={700} fill={row.col}>
                            {row.ox}
                          </text>
                          <text x={118} y={y + 32} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                            {hsub(row.f)}
                          </text>
                          {Array.from({ length: i + 1 }, (_, j) => <circle key={j} cx={168+j*12} cy={y+25} r={5} fill="#dc6445" />)}
                          <text x={294} y={y + 30} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={beat >= 1 ? row.col : C.muted} opacity={beat >= 1 ? 1 : 0.2}>
                            {row.n}
                          </text>
                          <text x={442} y={y + 30} textAnchor="end" fontSize={11} fontWeight={600} fill={C.muted} opacity={beat >= 1 ? 1 : 0.2}>
                            {row.tag}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el hidróxido de hierro(III)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el hidróxido de hierro(III).</p>
                <p className="nb-caption">Cada grupo OH se coloca entero. Fíjate en cuándo aparecen los paréntesis. Pulsa arriba para elegir o añadir una pieza. Pulsa una repetida para retirarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: formular el hidróxido de hierro(III)">
                  <FormulaLab mode="hydroxide" cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
