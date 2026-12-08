"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, FractionBar, LinePoint, Mark, NumberLine } from "./shared";

/** Posiciones en centésimas (0…100), de 5 en 5. */
type State = { p: number; q: number; checked: boolean };
const INITIAL: State = { p: 10, q: 90, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const snap = (v: unknown, f: number) => Math.round(num(v, f, 0, 100) / 5) * 5;
  return { p: snap(s.p, 10), q: snap(s.q, 90), checked: s.checked === true };
};

const cent = (v: number) => dec(v / 100, v % 10 === 0 ? 1 : 2);

/** Reto: P en 2/5 y Q en 3/4. */
export function checkPlaces(p: number, q: number) {
  const okP = p === 40,
    okQ = q === 75;
  if (okP && okQ) return { ok: true, message: "Conseguido: 2/5 = 2 : 5 = 0,4 y 3/4 = 3 : 4 = 0,75." };
  if (!okP && !okQ)
    return { ok: false, message: `P está en ${cent(p)} y Q en ${cent(q)}. Divide numerador entre denominador para saber dónde va cada uno.` };
  if (!okP) return { ok: false, message: `Q está bien. P está en ${cent(p)}: 2/5 = 2 : 5.` };
  return { ok: false, message: `P está bien. Q está en ${cent(q)}: 3/4 = 3 : 4.` };
}

export default function N26FraccionDecimal() {
  const [state, setState] = useNotebookState("n1e-26", INITIAL, validate);
  const result = state.checked ? checkPlaces(state.p, state.q) : null;

  const pages: NotebookPage[] = [
    {
      title: "Una fracción es una división",
      beats: 3,
      tutor: {
        say: ["Toda fracción es el cociente de su numerador entre su denominador."],
        doubts: [
          {
            id: "decimas",
            label: "¿Hay otra forma?",
            message: "Ampliar a décimas o centésimas: 2/5 = 4/10 = 0,4.",
          },
        ],
      },
    },
    {
      title: "Cuando la división no termina",
      beats: 2,
      tutor: {
        say: ["1 : 3 no termina nunca: el resto 1 vuelve una y otra vez. Es un decimal periódico."],
        doubts: [
          {
            id: "exacto",
            label: "¿Cuál es el valor exacto?",
            message: "La fracción, 1/3. El decimal 0,33 es solo una aproximación.",
          },
        ],
      },
    },
    {
      title: "Fracciones de euro",
      beats: 2,
      tutor: {
        say: ["Con el dinero se ve enseguida: medio euro son 50 céntimos, un cuarto son 25."],
        doubts: [
          {
            id: "tercio",
            label: "¿Y un tercio de euro?",
            message: "1 : 3 = 0,333… €: no se puede pagar exacto. Se redondea a 0,33 €.",
          },
        ],
      },
    },
    {
      title: "Reto: fracciones en la recta",
      done: result?.ok === true,
      tutor: {
        say: ["Lleva P a 2/5 y Q a 3/4."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Divide: 2 : 5 = 0,4 y 3 : 4 = 0,75.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-26"
      title="Fracciones y números decimales"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · numerador entre denominador">Una fracción es una división</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Qué decimal es 2/5?</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{2}{5} = 2 : 5 = 0{,}4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Partiendo cada quinto en dos, salen décimas:</p>
                    <Formula tex="\frac{2}{5} = \frac{4}{10} = 0{,}4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Las dos barras tienen coloreado lo mismo: 2/5 y 0,4 son el mismo número.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos quintos y cuatro décimas">
                    <FractionBar x={50} y={50} w={380} h={44} d={5} n={2} />
                    <text x={440} y={78} fontSize={15} fill={C.curve}>
                      2/5
                    </text>
                    {beat >= 1 && (
                      <>
                        <FractionBar x={50} y={140} w={380} h={44} d={10} n={4} color={C.secant} />
                        <text x={440} y={168} fontSize={15} fill={C.secant}>
                          0,4
                        </text>
                      </>
                    )}
                    {beat >= 2 && <line x1={50 + 152} x2={50 + 152} y1={40} y2={200} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · decimales periódicos">Cuando la división no termina</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{1}{3} = 1 : 3 = 0{,}333\ldots = 0{,}\overline{3}" />
                    <p>El resto siempre es 1: la división no acaba.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\frac{1}{3} \approx 0{,}33" />
                    <Note tone="red">0,33 no es 1/3: se le parece. El valor exacto es la fracción.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="1/3 y 0,33 en la recta" min={0.3} max={0.36} tick={0.005} every={2} fmt={(v) => dec(v, 2)}>
                    {(line) => (
                      <>
                        <Mark line={line} at={1 / 3} label="1/3" color={C.curve} />
                        {beat >= 1 && <Mark line={line} at={0.33} label="0,33" color={C.derivative} above={false} />}
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Ampliado: 0,33 queda un poco antes de 1/3.</p>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const rows: [string, string][] = [
            ["1/2 €", "0,50 €"],
            ["1/4 €", "0,25 €"],
            ["3/4 €", "0,75 €"],
            ["1/5 €", "0,20 €"],
            ["1/10 €", "0,10 €"],
          ];
          return (
            <>
              <PageHeading eyebrow="Aplicar · el dinero">Fracciones de euro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un euro son 100 céntimos. 1/4 de euro: 100 : 4 = 25 céntimos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>fracción</th>
                          <th>decimal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map(([f, d]) => (
                          <tr key={f}>
                            <td>{f}</td>
                            <td>{d}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un euro partido en cuartos">
                    <FractionBar x={50} y={100} w={380} h={60} d={4} n={1} color={C.secant} />
                    {[0, 1, 2, 3].map((k) => (
                      <text key={k} x={50 + 47.5 + k * 95} y={136} textAnchor="middle" fontSize={16} fill={C.ink}>
                        25 c
                      </text>
                    ))}
                    <text x={240} y={80} textAnchor="middle" fontSize={16} fill={C.muted}>
                      1 € = 100 céntimos
                    </text>
                    {beat >= 1 && (
                      <text x={97} y={200} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.secant}>
                        1/4 € = 0,25 €
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Fracciones en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lleva P a 2/5 y Q a 3/4.</p>
                <p className="nb-caption">Las marcas van de 0,05 en 0,05.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine label="Reto: recta de 0 a 1" min={0} max={100} tick={5} every={2} fmt={(v) => (v === 0 ? "0" : v === 100 ? "1" : dec(v / 100, 1))}>
                  {(line) => (
                    <>
                      <text x={line.x(state.p)} y={line.y - 22} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.point}>
                        P
                      </text>
                      <text x={line.x(state.q)} y={state.p === state.q ? line.y - 42 : line.y - 22} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.secant}>
                        Q
                      </text>
                      <LinePoint line={line} at={state.p} name="P" step={5} color={solved ? C.tangent : C.point} onMove={(v) => setState((s) => ({ ...s, p: v, checked: false }))} />
                      <LinePoint line={line} at={state.q} name="Q" step={5} color={solved ? C.tangent : C.secant} onMove={(v) => setState((s) => ({ ...s, q: v, checked: false }))} />
                    </>
                  )}
                </NumberLine>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
