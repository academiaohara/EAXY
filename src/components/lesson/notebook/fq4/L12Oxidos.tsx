"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { FormulaLab } from "./formulacion";
import { checkBench, validBench, type Bench, type Ion } from "./formula";
import { hsub } from "../svg-sub";
import { Atom } from "./laboratorio";
/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 2. Óxidos. */

export const CATIONS: Ion[] = [
  { sym: "Fe", q: 2, name: "hierro(II)" },
  { sym: "Fe", q: 3, name: "hierro(III)" },
];
export const ANIONS: Ion[] = [{ sym: "O", q: -2, name: "óxido" }];
/** Reto: óxido de hierro(III), Fe₂O₃. */
export const TARGET = { ci: 1, ai: 0 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkOxide = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "Fíjate en el número romano del nombre: es el número de oxidación con que actúa el hierro.",
    anion: "Un óxido lleva oxígeno con −2.",
    ok: "Conseguido: Fe₂O₃. Con Stock, óxido de hierro(III); con prefijos, trióxido de dihierro.",
  });

export default function L12Oxidos() {
  const [state, setState] = useNotebookState("fq4-12", INITIAL, validate);
  const result = state.checked ? checkOxide(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combinaciones con oxígeno",
      beats: 2,
      tutor: {
        say: ["Un óxido es un compuesto binario de un elemento con oxígeno, que actúa con −2."],
        doubts: [{ id: "tipos", label: "¿Óxidos básicos o ácidos?", message: "Los de metales son básicos; los de no metales, ácidos: con agua dan bases o ácidos." }],
      },
    },
    {
      title: "Cómo se nombran",
      beats: 2,
      tutor: {
        say: ["Hay dos formas de nombrarlos: con prefijos (sistemática) o con el número de oxidación en romanos (Stock)."],
        doubts: [{ id: "romanos", label: "¿Siempre se ponen los romanos?", message: "Solo si el elemento tiene más de un número de oxidación: óxido de sodio, pero óxido de hierro(III)." }],
      },
    },
    {
      title: "Formula el óxido de hierro(III)",
      done: solved,
      tutor: {
        say: ["Formula el óxido de hierro(III) con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fe³⁺ y O²⁻: busca el número más pequeño que sea múltiplo de 3 y de 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-12" title="Óxidos" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; intercambiar los números">Combinaciones con oxígeno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe el elemento y el oxígeno, y se intercambian sus números de oxidación como subíndices.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se puede, se simplifica: C (+4) y O (−2) dan C₂O₄ → CO₂.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intercambio de números de oxidación">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={276} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={166} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      INTERCAMBIAR NÚMEROS Y SIMPLIFICAR
                    </text>
                    <Atom x={428} y={44} w={36} h={36} />

                    <rect x={144} y={64} width={60} height={30} rx={8} fill={`${C.derivative}1c`} stroke={C.derivative} />
                    <text x={174} y={84} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.derivative}>
                      +4
                    </text>
                    <circle cx={174} cy={136} r={28} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={174} y={146} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.ink}>
                      C
                    </text>

                    <rect x={276} y={64} width={60} height={30} rx={8} fill={`${C.curve}1c`} stroke={C.curve} />
                    <text x={306} y={84} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.curve}>
                      −2
                    </text>
                    <circle cx={306} cy={136} r={28} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={306} y={146} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.ink}>
                      O
                    </text>

                    <path d="M188,96 C214,132 252,158 294,174" fill="none" stroke={C.derivative} strokeWidth={1.8} strokeDasharray="4 3" />
                    <polygon points="300,176 290,177 293,169" fill={C.derivative} />
                    <path d="M292,96 C266,132 228,158 186,174" fill="none" stroke={C.curve} strokeWidth={1.8} strokeDasharray="4 3" />
                    <polygon points="180,176 187,169 190,177" fill={C.curve} />

                    <text x={174} y={196} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                      subíndice 2
                    </text>
                    <text x={306} y={196} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                      subíndice 4
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={54} y={222} width={372} height={64} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} />
                        <text x={240} y={252} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.tangent}>
                          {hsub("C₂O₄  →  ÷2  →  CO₂")}
                        </text>
                        <text x={240} y={274} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                          si ambos subíndices tienen divisor común, se simplifican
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
              <PageHeading eyebrow="Explicar; sistemática y Stock">Cómo se nombran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Sistemática</strong>: prefijos mono-, di-, tri-… para cada elemento. CO₂: dióxido de carbono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Stock</strong>: óxido de (elemento), con su número de oxidación en romanos si tiene varios.</p>
                    <Formula tex="\text{CuO: óxido de cobre(II)}" />
                    <Note tone="blue">En Cu₂O, los dos átomos de cobre compensan el −2 del oxígeno. Cada cobre actúa con +1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombres sistemático y de Stock">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={220} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={138} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      DOS FORMAS DE NOMBRAR
                    </text>
                    <g transform="translate(423 47) rotate(44)" stroke={C.ink} strokeWidth={1.4}>
                      <path d="M-5-21H5V16L0 29-5 16Z" fill="#a8bdca" />
                      <path d="M-5-14L5-10V1L-5 6ZM-5 12L5 7V16L0 28Z" fill="#bf582d" stroke="none"/>
                      <rect x={-14} y={-25} width={28} height={8} rx={2} fill="#df874c"/>
                    </g>

                    <rect x={160} y={62} width={160} height={58} rx={11} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={240} y={96} textAnchor="middle" fontSize={28} fontWeight={700} fill={C.ink}>
                      {hsub("Cu₂O")}
                    </text>
                    <text x={240} y={113} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                      Cu actúa con +1 · O con −2
                    </text>

                    <rect x={28} y={144} width={202} height={92} rx={10} fill={`${C.curve}14`} stroke={C.curve} />
                    <text x={129} y={168} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                      SISTEMÁTICA (prefijos)
                    </text>
                    <text x={129} y={196} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      monóxido de dicobre
                    </text>
                    <text x={129} y={220} textAnchor="middle" fontSize={11} fill={C.muted}>
                      mono- (1 O) · di- (2 Cu)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={250} y={144} width={202} height={92} rx={10} fill={`${C.derivative}14`} stroke={C.derivative} />
                        <text x={351} y={168} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                          STOCK (romanos)
                        </text>
                        <text x={351} y={196} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                          óxido de cobre(I)
                        </text>
                        <text x={351} y={220} textAnchor="middle" fontSize={11} fill={C.muted}>
                          indica el +1 del cobre
                        </text>

                        <rect x={44} y={252} width={392} height={38} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={240} y={276} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                          {hsub("Si el elemento solo tiene un estado (Na₂O), no se ponen romanos.")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el óxido de hierro(III)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el óxido de hierro(III).</p>
                <p className="nb-caption">Empareja cada carga positiva con una negativa. Pulsa arriba para elegir o añadir una pieza. Pulsa una repetida para retirarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: formular el óxido de hierro(III)">
                  <FormulaLab mode="oxide" cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
