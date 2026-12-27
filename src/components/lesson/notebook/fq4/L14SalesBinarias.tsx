"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { FormulaLab } from "./formulacion";
import { checkBench, validBench, type Bench, type Ion } from "./formula";
import { hsub } from "../svg-sub";
import { Scales, Salt } from "./laboratorio";
/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 4. Sales binarias. */

export const CATIONS: Ion[] = [{ sym: "Mg", q: 2, name: "magnesio" }];
export const ANIONS: Ion[] = [
  { sym: "NO₃", q: -1, name: "nitrato", poly: true },
  { sym: "N", q: -3, name: "nitruro" },
];
export const TARGET = { ci: 0, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkSalt = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "El magnesio es el único catión del banco.",
    anion: "«Nitruro» es el anión de un solo átomo de nitrógeno, N³⁻; el nitrato es un ion poliatómico.",
    ok: "Conseguido: Mg₃N₂, nitruro de magnesio. 3 · (+2) = 2 · (+3): seis cargas a cada lado.",
  });

export default function L14SalesBinarias() {
  const [state, setState] = useNotebookState("fq4-14", INITIAL, validate);
  const result = state.checked ? checkSalt(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Metal y no metal",
      beats: 2,
      tutor: {
        say: ["Una sal binaria une un metal y un no metal, que actúa con su número de oxidación negativo."],
        doubts: [{ id: "d0", label: "¿Qué números negativos usan?", message: "F, Cl, Br, I: −1. S, Se: −2. N, P: −3." }],
      },
    },
    {
      title: "Nomenclatura de las sales",
      beats: 2,
      tutor: {
        say: ["El no metal termina en -uro y después va «de» y el metal."],
        doubts: [{ id: "d1", label: "¿Y si el metal tiene varios?", message: "Se añade en romanos: cloruro de hierro(III), sulfuro de cobre(I)." }],
      },
    },
    {
      title: "Formula el nitruro de magnesio",
      done: solved,
      tutor: {
        say: ["Formula el nitruro de magnesio con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mg²⁺ y N³⁻: busca el múltiplo común más pequeño de 2 y 3." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-14" title="Sales binarias" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; intercambiar cargas">Metal y no metal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe primero el metal y después el no metal, y se intercambian las cargas, simplificando.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Na⁺ y Cl⁻ dan NaCl; Al³⁺ y S²⁻ dan Al₂S₃.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sales binarias">
                    <rect x={16} y={12} width={448} height={116} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={220} height={20} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={138} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      PROPORCIÓN 1 : 1 · NaCl
                    </text>
                    <Salt x={422} y={70} w={42} h={42} />

                    <circle cx={116} cy={82} r={22} fill={`${C.derivative}24`} stroke={C.derivative} strokeWidth={1.6} />
                    <text x={116} y={88} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.derivative}>
                      {hsub("Na⁺")}
                    </text>
                    <text x={156} y={87} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.muted}>
                      +
                    </text>
                    <circle cx={196} cy={82} r={22} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={196} y={88} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.curve}>
                      {hsub("Cl⁻")}
                    </text>
                    <text x={242} y={87} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.muted}>
                      →
                    </text>
                    <rect x={270} y={62} width={104} height={40} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={322} y={89} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.ink}>
                      NaCl
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={16} y={140} width={448} height={166} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={28} y={150} width={250} height={20} rx={10} fill={`${C.derivative}1c`} stroke={`${C.derivative}55`} />
                        <text x={153} y={164} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                          {hsub("EQUILIBRAR CARGAS · Al₂S₃")}
                        </text>
                        <Scales x={422} y={182} w={42} h={42} />

                        {[0, 1].map((i) => (
                          <g key={`al-${i}`}>
                            <circle cx={68 + i * 52} cy={208} r={20} fill={`${C.derivative}24`} stroke={C.derivative} strokeWidth={1.5} />
                            <text x={68 + i * 52} y={213} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                              {hsub("Al³⁺")}
                            </text>
                          </g>
                        ))}
                        <text x={94} y={244} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          +6
                        </text>

                        {[0, 1, 2].map((i) => (
                          <g key={`s-${i}`}>
                            <circle cx={200 + i * 48} cy={208} r={20} fill={`${C.curve}24`} stroke={C.curve} strokeWidth={1.5} />
                            <text x={200 + i * 48} y={213} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                              {hsub("S²⁻")}
                            </text>
                          </g>
                        ))}
                        <text x={248} y={244} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                          −6
                        </text>

                        <rect x={68} y={258} width={344} height={34} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} />
                        <text x={240} y={280} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          {hsub("2·(+3) + 3·(−2) = 0  →  Al₂S₃")}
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
              <PageHeading eyebrow="Explicar; terminación -uro">Nomenclatura de las sales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cloruro, bromuro, yoduro, fluoruro, sulfuro, nitruro, fosfuro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Stock: cloruro de hierro(III). Sistemática: tricloruro de hierro.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombres de una sal binaria">
                    <rect x={14} y={12} width={452} height={92} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={28} y={34} fontSize={10.5} fontWeight={700} fill={C.curve}>
                      ANIONES -URO (no metal con carga negativa)
                    </text>
                    {[
                      { ion: "Cl⁻", n: "cloruro" },
                      { ion: "Br⁻", n: "bromuro" },
                      { ion: "S²⁻", n: "sulfuro" },
                      { ion: "N³⁻", n: "nitruro" },
                      { ion: "P³⁻", n: "fosfuro" },
                    ].map((a, i) => (
                      <g key={a.ion}>
                        <rect x={24 + i * 87} y={44} width={81} height={48} rx={8} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={64.5 + i * 87} y={64} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                          {hsub(a.ion)}
                        </text>
                        <text x={64.5 + i * 87} y={82} textAnchor="middle" fontSize={10.5} fill={C.ink}>
                          {a.n}
                        </text>
                      </g>
                    ))}

                    <rect x={14} y={114} width={452} height={194} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={170} y={128} width={140} height={54} rx={10} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={240} y={162} textAnchor="middle" fontSize={27} fontWeight={700} fill={C.ink}>
                      {hsub("FeCl₃")}
                    </text>

                    <rect x={28} y={200} width={202} height={88} rx={10} fill={`${C.derivative}14`} stroke={C.derivative} />
                    <text x={129} y={224} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                      STOCK (romanos)
                    </text>
                    <text x={129} y={250} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                      cloruro de hierro(III)
                    </text>
                    <text x={129} y={272} textAnchor="middle" fontSize={11} fill={C.muted}>
                      Fe actúa con +3
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={250} y={200} width={202} height={88} rx={10} fill={`${C.curve}14`} stroke={C.curve} />
                        <text x={351} y={224} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                          SISTEMÁTICA (prefijos)
                        </text>
                        <text x={351} y={250} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
                          tricloruro de hierro
                        </text>
                        <text x={351} y={272} textAnchor="middle" fontSize={11} fill={C.muted}>
                          3 átomos de cloro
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el nitruro de magnesio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el nitruro de magnesio.</p>
                <p className="nb-caption">Iguala las cargas de las dos filas con el menor número de piezas. Pulsa arriba para elegir o añadir una pieza. Pulsa una repetida para retirarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: formular el nitruro de magnesio">
                  <FormulaLab mode="salt" cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
