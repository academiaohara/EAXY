"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { FractionBar } from "./shared";

const MARBLES = 15;

type State = { marked: boolean[]; checked: boolean };
const INITIAL: State = { marked: Array.from({ length: MARBLES }, () => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const marked =
    Array.isArray(s.marked) && s.marked.length === MARBLES ? s.marked.map((v) => v === true) : INITIAL.marked;
  return { marked, checked: s.checked === true };
};

/** Reto: marcar 3/5 de 15 canicas (9). */
export function checkMarbles(marked: boolean[]) {
  const k = marked.filter(Boolean).length;
  if (k === 9) return { ok: true, message: "Conseguido: 15 : 5 = 3 canicas por quinto; 3 quintos son 3 · 3 = 9." };
  if (k === 3) return { ok: false, message: "Has marcado 3: eso es 1/5. Te piden 3 quintos." };
  if (k === 5) return { ok: false, message: "Has marcado 5: has dividido entre el numerador. Primero se divide entre el denominador." };
  return { ok: false, message: `Has marcado ${k}. Divide las 15 en 5 grupos iguales y coge 3 grupos.` };
}

/** Puntos en filas de `cols`; `lit` marca los primeros. */
function Dots({ x, y, count, cols, lit, gap = 30, r = 10, groupEvery = 0 }: { x: number; y: number; count: number; cols: number; lit: number; gap?: number; r?: number; groupEvery?: number }) {
  return (
    <g>
      {Array.from({ length: count }, (_, k) => {
        const col = k % cols;
        const extra = groupEvery ? Math.floor(col / groupEvery) * 14 : 0;
        return <circle key={k} cx={x + col * gap + extra} cy={y + Math.floor(k / cols) * gap} r={r} fill={k < lit ? C.secant : `${C.curve}55`} />;
      })}
    </g>
  );
}

export default function N25FraccionOperador() {
  const [state, setState] = useNotebookState("n1e-25", INITIAL, validate);
  const result = state.checked ? checkMarbles(state.marked) : null;

  const pages: NotebookPage[] = [
    {
      title: "Fracción de una cantidad",
      beats: 3,
      tutor: {
        say: ["Para calcular una fracción de una cantidad: se divide entre el denominador y se multiplica por el numerador."],
        doubts: [
          {
            id: "error",
            label: "¿Puedo dividir entre el numerador?",
            message: "No: es el error más típico. El denominador dice en cuántas partes se reparte.",
          },
        ],
      },
    },
    {
      title: "Primero una parte",
      beats: 2,
      tutor: {
        say: ["Si sabes cuánto vale una parte, las demás salen multiplicando."],
        doubts: [
          {
            id: "mental",
            label: "¿Sirve para calcular de cabeza?",
            message: "Sí: 1/6 de 24 es 4; entonces 5/6 son 5 · 4 = 20.",
          },
        ],
      },
    },
    {
      title: "Lo que queda",
      beats: 2,
      tutor: {
        say: ["Si se toma 1/6, queda lo que falta para completar la unidad: 5/6."],
        doubts: [
          {
            id: "complementaria",
            label: "¿Cómo se llama?",
            message: "Fracción complementaria: lo que le falta a una fracción para llegar a 1.",
          },
        ],
      },
    },
    {
      title: "Reto: 3/5 de las canicas",
      done: result?.ok === true,
      tutor: {
        say: ["Hay 15 canicas. Pulsa las que forman 3/5 del total."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Un quinto de 15 son 15 : 5 = 3 canicas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-25"
      title="La fracción como operador"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir y multiplicar">Fracción de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un bidón tiene 20 litros. Saca 2/5.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se reparten los 20 litros en 5 partes iguales: 20 : 5 = 4 litros cada una.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se cogen 2 partes: 2 · 4 = 8 litros.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\frac{2}{5}\ \text{de}\ 20 = (20 : 5) \cdot 2 = 8" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="20 litros en 5 grupos de 4">
                    <Dots x={50} y={90} count={20} cols={20} lit={beat >= 1 ? 8 : 0} gap={17} r={7} groupEvery={4} />
                    {beat >= 0 &&
                      Array.from({ length: 5 }, (_, g) => (
                        <text key={g} x={50 + g * (4 * 17 + 14) + 25} y={130} textAnchor="middle" fontSize={14} fill={C.muted}>
                          4 l
                        </text>
                      ))}
                    <FractionBar x={50} y={190} w={380} h={40} d={5} n={beat >= 1 ? 2 : 0} color={C.secant} />
                    {beat >= 2 && (
                      <text x={240} y={280} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.secant}>
                        8 litros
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
              <PageHeading eyebrow="Explicar · la unidad fraccionaria">Primero una parte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">5/6 de 24</p>
                  <Reveal at={0} beat={beat}>
                    <p>Una sexta parte de 24: 24 : 6 = 4.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cinco sextas partes: 5 · 4 = 20.</p>
                    <Formula tex="\frac{5}{6}\ \text{de}\ 24 = 20" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="24 en seis grupos de 4">
                    <Dots x={156} y={36} count={24} cols={4} lit={beat === 0 ? 4 : 20} gap={44} r={12} />
                    <text x={240} y={300} textAnchor="middle" fontSize={15} fill={C.muted}>
                      cada fila es 1/6: 4 de 24
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · la fracción complementaria">Lo que queda</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De una caja de 24 bombones se come 1/6.</p>
                  <Reveal at={0} beat={beat}>
                    <p>1/6 de 24 = 4 bombones comidos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Queda 1 − 1/6 = 5/6 de la caja:</p>
                    <Formula tex="\frac{5}{6}\ \text{de}\ 24 = 20" />
                    <Note tone="green">Si se toma n/d, queda (d − n)/d.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra en sextos con una parte comida">
                    <FractionBar x={50} y={110} w={380} h={60} d={6} n={beat >= 1 ? 6 : 1} color={beat >= 1 ? C.tangent : C.secant} />
                    {beat >= 1 && <rect x={50} y={110} width={380 / 6} height={60} fill="#fffef7" stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />}
                    <text x={50 + 380 / 12} y={200} textAnchor="middle" fontSize={14} fill={C.secant}>
                      1/6
                    </text>
                    {beat >= 1 && (
                      <text x={50 + 380 / 6 + (380 * 5) / 12} y={200} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        quedan 5/6
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">3/5 de las canicas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay 15 canicas. Pulsa las canicas que forman 3/5 del total.</p>
                <p className="nb-caption">Pulsar una canica la marca o la desmarca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: quince canicas">
                  <g data-notebook-interactive>
                    {state.marked.map((m, k) => (
                      <circle
                        key={k}
                        role="button"
                        aria-label={`Canica ${k + 1}`}
                        aria-pressed={m}
                        tabIndex={0}
                        cx={90 + (k % 5) * 75}
                        cy={70 + Math.floor(k / 5) * 75}
                        r={24}
                        fill={m ? (solved ? C.tangent : C.secant) : `${C.curve}33`}
                        stroke={m ? "none" : C.curve}
                        style={{ cursor: "pointer" }}
                        onClick={() => setState((s) => ({ marked: s.marked.map((v, j) => (j === k ? !v : v)), checked: false }))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setState((s) => ({ marked: s.marked.map((v, j) => (j === k ? !v : v)), checked: false }));
                          }
                        }}
                      />
                    ))}
                  </g>
                  <text x={240} y={300} textAnchor="middle" fontSize={15} fill={C.muted}>
                    marcadas: {state.marked.filter(Boolean).length}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
