"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Ball } from "../naturales-1eso/azar";
import { Tap, toggle } from "./probabilidad-dibujo";
import { checkRamas, HOJAS } from "./probabilidad";

export { checkRamas };

type State = { marked: string[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is string => (HOJAS as readonly string[]).includes(v as string)) : [];
  return { marked: [...new Set(m)], checked: s.checked === true };
};

const GREEN = C.tangent;
const RED = C.derivative;
const col = (c: string) => (c === "V" ? GREEN : RED);

const P1: Record<string, string> = { V: "3/5", R: "2/5" };
const P2: Record<string, string> = { VV: "2/4", VR: "2/4", RV: "3/4", RR: "1/4" };
const LEAF: Record<string, string> = { VV: "3/10", VR: "3/10", RV: "3/10", RR: "1/10" };

/** Árbol de dos extracciones de la urna 3V-2R sin reemplazamiento. */
function Tree({ on, show = 2, showLeaf = true, onTap }: { on: string[]; show?: 1 | 2; showLeaf?: boolean; onTap?: (leaf: string) => void }) {
  const root = { x: 40, y: 160 };
  const mid = { V: { x: 180, y: 90 }, R: { x: 180, y: 230 } } as const;
  const leafY: Record<string, number> = { VV: 50, VR: 125, RV: 195, RR: 270 };
  return (
    <g>
      <circle cx={root.x} cy={root.y} r={5} fill={C.ink} />
      {(["V", "R"] as const).map((a) => (
        <g key={a} pointerEvents="none">
          <line x1={root.x} y1={root.y} x2={mid[a].x - 14} y2={mid[a].y} stroke={col(a)} strokeWidth={2.4} />
          <text x={(root.x + mid[a].x) / 2 - 6} y={(root.y + mid[a].y) / 2 + (a === "V" ? -8 : 18)} fontSize={13} fontWeight={700} fill={col(a)} textAnchor="middle">
            {P1[a]}
          </text>
          <Ball x={mid[a].x} y={mid[a].y} r={13} color={col(a)} />
        </g>
      ))}
      {show >= 2 &&
        HOJAS.map((leaf) => {
          const a = leaf[0] as "V" | "R";
          const b = leaf[1]!;
          const lit = on.includes(leaf);
          const y = leafY[leaf]!;
          const body = (
            <g>
              <line x1={mid[a].x + 14} y1={mid[a].y} x2={316} y2={y} stroke={col(b)} strokeWidth={lit ? 4 : 2} />
              <text x={(mid[a].x + 330) / 2} y={(mid[a].y + y) / 2 - 6} fontSize={12} fontWeight={700} fill={col(b)} textAnchor="middle">
                {P2[leaf]}
              </text>
              <rect x={318} y={y - 18} width={140} height={36} rx={8} fill={lit ? `${C.point}2a` : "#fffef7"} stroke={lit ? C.point : "#c9d3e0"} strokeWidth={lit ? 2 : 1} />
              <Ball x={338} y={y} r={10} color={col(a)} />
              <Ball x={362} y={y} r={10} color={col(b)} />
              {showLeaf && (
                <text x={448} y={y + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={C.ink}>
                  {LEAF[leaf]}
                </text>
              )}
            </g>
          );
          return onTap ? (
            <Tap key={leaf} label={`Camino ${leaf}`} pressed={lit} onTap={() => onTap(leaf)}>
              {body}
            </Tap>
          ) : (
            <g key={leaf} pointerEvents="none">
              {body}
            </g>
          );
        })}
    </g>
  );
}

export default function A111ProbArbol() {
  const [state, setState] = useNotebookState("n4a-111", INITIAL, validate);
  const result = state.checked ? checkRamas(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Describir la experiencia con un árbol",
      beats: 3,
      tutor: {
        say: ["Cada nivel del árbol es una extracción. En cada rama se escribe su probabilidad, sabiendo lo que pasó antes."],
        doubts: [{ id: "suma", label: "¿Cuánto suman las ramas de un nudo?", message: "1: desde cada nudo sale todo lo que puede pasar." }],
      },
    },
    {
      title: "Sumar caminos",
      beats: 3,
      tutor: {
        say: ["Un camino se calcula multiplicando sus ramas. Si un suceso tiene varios caminos, se suman."],
        doubts: [{ id: "multiplicar", label: "¿Cuándo multiplico y cuándo sumo?", message: "Se multiplica a lo largo de un camino («y luego») y se suman caminos distintos («o»)." }],
      },
    },
    {
      title: "Algún as: el contrario",
      beats: 3,
      tutor: {
        say: ["Para «algún» es más corto calcular «ninguno» y restarlo de 1."],
        doubts: [{ id: "ramas", label: "¿Por qué no hago todo el árbol?", message: "Con tres cartas tendría 8 caminos. «Ningún as» es un solo camino." }],
      },
    },
    {
      title: "Reto: la segunda bola es verde",
      done: solved,
      tutor: {
        say: ["Pulsa los caminos del árbol que forman el suceso «la segunda bola es verde»."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira solo la segunda bola de cada camino." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-111" title="Diagramas en árbol" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · árbol">Describir la experiencia con un árbol</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Urna con 3 verdes y 2 rojas; se sacan dos bolas sin reemplazamiento.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Primer nivel: la 1.ª bola. Verde 3/5, roja 2/5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Segundo nivel: la 2.ª bola, con lo que queda en la urna.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al final de cada camino, el producto de sus ramas:</p>
                    <Formula tex="P[\text{VV}] = \tfrac{3}{5} \cdot \tfrac{2}{4} = \tfrac{3}{10}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de dos extracciones">
                    <Tree on={[]} show={beat >= 1 ? 2 : 1} showLeaf={beat >= 2} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · varios caminos">Sumar caminos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">«Una bola de cada color».</p>
                  <Reveal at={0} beat={beat}>
                    <p>Tiene dos caminos: VR y RV.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P = \tfrac{3}{5} \cdot \tfrac{2}{4} + \tfrac{2}{5} \cdot \tfrac{3}{4} = \tfrac{3}{10} + \tfrac{3}{10} = \tfrac{3}{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Los cuatro caminos suman 1: 3/10 + 3/10 + 3/10 + 1/10.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caminos VR y RV del árbol">
                    <Tree on={beat >= 0 ? ["VR", "RV"] : []} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · al menos uno">Algún as: el contrario</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se sacan tres cartas de una baraja de 40 (4 ases), sin devolver.</p>
                  <Reveal at={0} beat={beat}>
                    <p>«Ningún as» es un solo camino: no as, no as, no as.</p>
                    <Formula tex="P[\text{ningún as}] = \tfrac{36}{40} \cdot \tfrac{35}{39} \cdot \tfrac{34}{38} = \tfrac{357}{494} \approx 0{,}7227" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P[\text{algún as}] = 1 - \tfrac{357}{494} = \tfrac{137}{494} \approx 0{,}2773" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cada factor tiene una carta menos abajo y, si no ha salido as, una carta no-as menos arriba.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Camino de ningún as en tres cartas">
                    {["36/40", "35/39", "34/38"].map((t, i) => (
                      <g key={t}>
                        <line x1={50 + i * 130} y1={160} x2={160 + i * 130} y2={160} stroke={C.curve} strokeWidth={3} />
                        <text x={105 + i * 130} y={148} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                          {t}
                        </text>
                        <rect x={160 + i * 130} y={128} width={44} height={64} rx={6} fill="#fffef7" stroke={C.ink} />
                        <text x={182 + i * 130} y={166} textAnchor="middle" fontSize={12} fill={C.muted}>
                          no as
                        </text>
                      </g>
                    ))}
                    <circle cx={50} cy={160} r={5} fill={C.ink} />
                    {beat >= 1 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
                        algún as = 1 − ningún as
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La segunda bola es verde</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa los caminos del árbol que forman el suceso <strong>«la segunda bola es verde»</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar los caminos de la segunda bola verde" data-notebook-interactive="true">
                  <Tree on={state.marked} onTap={(leaf) => setState((s) => ({ marked: toggle(s.marked, leaf), checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
