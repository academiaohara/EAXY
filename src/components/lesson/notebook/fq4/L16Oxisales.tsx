"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { FormulaLab } from "./formulacion";
import { checkBench, validBench, type Bench, type Ion } from "./formula";
import { hsub } from "../svg-sub";
/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 6. Oxisales. */

export const CATIONS: Ion[] = [{ sym: "Ca", q: 2, name: "calcio" }];
export const ANIONS: Ion[] = [
  { sym: "PO₃", q: -3, name: "fosfito", poly: true },
  { sym: "PO₄", q: -3, name: "fosfato", poly: true },
];
export const TARGET = { ci: 0, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkOxisalt = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "El calcio es el único catión del banco.",
    anion: "El sufijo -ato viene de un ácido -ico (fosfórico, H₃PO₄); -ito viene de un ácido -oso.",
    ok: "Conseguido: Ca₃(PO₄)₂, fosfato de calcio. 3 · (+2) + 2 · (−3) = 0, y el fosfato va entre paréntesis.",
  });

function Sulfate() {
  return (<g transform="translate(417 45)">
    {[-1,1].flatMap(x=>[-1,1].map(y=><g key={x+","+y}>
      <path d={`M0 0L${x*16} ${y*14}`} stroke={C.ink} strokeWidth={2}/>
      <circle cx={x*16} cy={y*14} r={8} fill="#ffb59d" stroke={C.ink}/>
      <text x={x*16} y={y*14+3.5} fontSize={10} textAnchor="middle" fill={C.ink}>O</text>
    </g>))}
    <circle r={10} fill="#ffdc72" stroke={C.ink}/>
    <text y={4} fontSize={12} fontWeight={700} textAnchor="middle" fill={C.ink}>S</text>
  </g>);
}

export default function L16Oxisales() {
  const [state, setState] = useNotebookState("fq4-16", INITIAL, validate);
  const result = state.checked ? checkOxisalt(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sales de oxoácidos",
      beats: 2,
      tutor: {
        say: ["Una oxisal resulta de sustituir el hidrógeno de un oxoácido por un metal."],
        doubts: [{ id: "d0", label: "¿Qué conserva el oxoanión?", message: "Su carga: lo que queda del ácido al quitarle los hidrógenos. Del H₂SO₄ sale el SO₄²⁻." }],
      },
    },
    {
      title: "Fórmula y nombre",
      beats: 2,
      tutor: {
        say: ["Se intercambian las cargas del metal y del oxoanión, con paréntesis si el oxoanión se repite."],
        doubts: [{ id: "d1", label: "¿Ejemplos de casa?", message: "NaClO, hipoclorito de sodio (lejía); CaCO₃, carbonato de calcio (caliza y mármol)." }],
      },
    },
    {
      title: "Formula el fosfato de calcio",
      done: solved,
      tutor: {
        say: ["Formula el fosfato de calcio con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fosfato viene de ácido fosfórico. Ca²⁺ y el oxoanión 3−: busca el múltiplo común de 2 y 3." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-16" title="Oxisales" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; -ito y -ato">Sales de oxoácidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El nombre del oxoanión cambia el sufijo del ácido: -oso → -ito, -ico → -ato.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ácido sulfúrico → sulfato; ácido nitroso → nitrito; ácido carbónico → carbonato.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Del ácido a la oxisal">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={250} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={153} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      DE OXOÁCIDO A OXISAL
                    </text>
                    <Sulfate />

                    <rect x={28} y={76} width={118} height={74} rx={10} fill="#faf6ec" stroke={C.derivative} />
                    <text x={87} y={110} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                      {hsub("H₂SO₄")}
                    </text>
                    <text x={87} y={134} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                      ácido sulfúrico
                    </text>

                    <line x1={150} x2={176} y1={113} y2={113} stroke={C.muted} strokeWidth={1.6} />
                    <polygon points="180,113 173,109 173,117" fill={C.muted} />
                    <text x={163} y={102} textAnchor="middle" fontSize={10} fill={C.muted}>
                      −2 H⁺
                    </text>

                    <rect x={182} y={76} width={114} height={74} rx={10} fill="#faf6ec" stroke={C.curve} />
                    <text x={239} y={110} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.curve}>
                      {hsub("SO₄²⁻")}
                    </text>
                    <text x={239} y={134} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                      ion sulfato
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <line x1={300} x2={326} y1={113} y2={113} stroke={C.muted} strokeWidth={1.6} />
                      <polygon points="330,113 323,109 323,117" fill={C.muted} />
                      <text x={313} y={102} textAnchor="middle" fontSize={10} fill={C.muted}>
                        +2 Na⁺
                      </text>

                      <rect x={332} y={76} width={120} height={74} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} />
                      <text x={392} y={110} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                        {hsub("Na₂SO₄")}
                      </text>
                      <text x={392} y={134} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.tangent}>
                        sulfato de sodio
                      </text>
                    </g>

                    <rect x={44} y={182} width={186} height={96} rx={10} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={137} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                      ácido -oso → sal -ito
                    </text>
                    <text x={137} y={234} textAnchor="middle" fontSize={11.5} fill={C.ink}>
                      ácido nitroso → nitrito
                    </text>
                    <text x={137} y={258} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {hsub("HNO₂ → NO₂⁻")}
                    </text>

                    <rect x={250} y={182} width={186} height={96} rx={10} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={343} y={208} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                      ácido -ico → sal -ato
                    </text>
                    <text x={343} y={234} textAnchor="middle" fontSize={11.5} fill={C.ink}>
                      ácido carbónico → carbonato
                    </text>
                    <text x={343} y={258} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {hsub("H₂CO₃ → CO₃²⁻")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; paréntesis">Fórmula y nombre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El oxoanión va entre paréntesis si su subíndice es mayor que 1: Fe₂(SO₄)₃.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Nombre: (oxoanión) de (metal), con romanos si el metal tiene varios: sulfato de hierro(III).</p>
                    <Note tone="blue">KNO₃, nitrato de potasio: un abono.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sulfato de hierro(III)">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={260} height={22} rx={11} fill={`${C.derivative}1a`} stroke={`${C.derivative}55`} />
                    <text x={158} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      PARÉNTESIS EN OXOANIONES
                    </text>
                    <Sulfate />

                    {[0, 1].map((i) => (
                      <g key={`fe-${i}`}>
                        <circle cx={68 + i * 52} cy={98} r={20} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={1.5} />
                        <text x={68 + i * 52} y={103} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                          {hsub("Fe³⁺")}
                        </text>
                      </g>
                    ))}
                    <text x={94} y={134} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                      2·(+3) = +6
                    </text>

                    {[0, 1, 2].map((i) => (
                      <g key={`so-${i}`}>
                        <circle cx={198 + i * 54} cy={98} r={23} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.5} />
                        <text x={198 + i * 54} y={103} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                          {hsub("SO₄²⁻")}
                        </text>
                      </g>
                    ))}
                    <text x={252} y={136} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                      3·(−2) = −6
                    </text>

                    <rect x={140} y={156} width={200} height={54} rx={10} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                    <text x={240} y={190} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink}>
                      {hsub("Fe₂(SO₄)₃")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={44} y={226} width={392} height={64} rx={10} fill={`${C.derivative}14`} stroke={C.derivative} />
                        <text x={240} y={252} textAnchor="middle" fontSize={16} fontWeight={700} fill={C.derivative}>
                          sulfato de hierro(III)
                        </text>
                        <text x={240} y={274} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          {hsub("Otros ejemplos: CaCO₃ (caliza/mármol) · KNO₃ (nitrato de potasio)")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el fosfato de calcio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el fosfato de calcio.</p>
                <p className="nb-caption">Pulsa arriba para elegir o añadir iones. Pulsa una pieza repetida para retirarla. Comprueba el número de oxígenos de cada grupo y compensa las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: formular el fosfato de calcio">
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
