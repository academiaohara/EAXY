"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { FINALISTAS, checkPoda } from "./comb";

export { checkPoda };

type State = { pruned: string[]; checked: boolean };
const INITIAL: State = { pruned: [], checked: false };
const BRANCHES = FINALISTAS.flatMap((a) => FINALISTAS.map((b) => `${a}-${b}`));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const pruned = Array.isArray(s.pruned) ? s.pruned.filter((b): b is string => typeof b === "string" && BRANCHES.includes(b)) : [];
  return { pruned: [...new Set(pruned)], checked: s.checked === true };
};

/**
 * Árbol de dos niveles: `first` opciones en el primer paso y, de cada una,
 * las ramas `second(a)`. Las ramas de `cut` se dibujan podadas.
 */
function Tree({
  first,
  second,
  cut = [],
  x = [40, 170, 330],
  height = 300,
  onTap,
  showLeaves = true,
}: {
  first: string[];
  second: (a: string) => string[];
  cut?: string[];
  x?: [number, number, number] | number[];
  height?: number;
  onTap?: (branch: string) => void;
  showLeaves?: boolean;
}) {
  const band = height / first.length;
  const y1 = (i: number) => 10 + band * (i + 0.5);
  return (
    <g>
      {first.map((a, i) => {
        const leaves = second(a);
        const gap = Math.min(22, (band - 20) / Math.max(1, leaves.length - 1));
        return (
          <g key={a}>
            <line x1={x[0]} y1={10 + height / 2} x2={x[1]} y2={y1(i)} stroke={C.curve} strokeWidth={1.6} pointerEvents="none" />
            <circle cx={x[1]} cy={y1(i)} r={12} fill="#fff" stroke={C.curve} strokeWidth={1.6} pointerEvents="none" />
            <text x={x[1]} y={y1(i) + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve} pointerEvents="none">
              {a}
            </text>
            {showLeaves &&
              leaves.map((b, k) => {
                const id = `${a}-${b}`;
                const y = y1(i) + (k - (leaves.length - 1) / 2) * gap;
                const off = cut.includes(id);
                const body = (
                  <>
                    <line x1={x[1] + 12} y1={y1(i)} x2={x[2] - 10} y2={y} stroke={off ? "#bbb" : C.point} strokeWidth={off ? 1 : 1.6} strokeDasharray={off ? "4 3" : undefined} />
                    <rect x={x[2] - 10} y={y - 8} width={44} height={16} rx={4} fill={off ? "#f3f3f3" : `${C.point}18`} stroke={off ? "#ccc" : C.point} />
                    <text x={x[2] + 12} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={off ? "#aaa" : C.ink}>
                      {off ? "✕" : `${a}${b}`}
                    </text>
                  </>
                );
                return onTap ? (
                  <Tap key={id} label={`Rama ${a} campeón, ${b} subcampeón`} pressed={off} onTap={() => onTap(id)}>
                    {body}
                  </Tap>
                ) : (
                  <g key={id} pointerEvents="none">
                    {body}
                  </g>
                );
              })}
          </g>
        );
      })}
      <circle cx={x[0]} cy={10 + height / 2} r={5} fill={C.ink} pointerEvents="none" />
    </g>
  );
}

export default function B24CombArbol() {
  const [state, setState] = useNotebookState("n4b-24", INITIAL, validate);
  const result = state.checked ? checkPoda(state.pruned) : null;
  const solved = result?.ok === true;
  const signs = ["1", "X", "2"];

  const pages: NotebookPage[] = [
    {
      title: "Dos partidos, una quiniela",
      beats: 3,
      tutor: {
        say: ["El diagrama en árbol dibuja cada paso como una ramificación. Las hojas del final son los resultados."],
        doubts: [{ id: "grande", label: "¿Y si hay muchos pasos?", message: "No hace falta dibujarlo entero: basta ver cuántas ramas salen en cada nivel y multiplicar." }],
      },
    },
    {
      title: "Cuando las opciones disminuyen",
      beats: 3,
      tutor: {
        say: ["Si lo elegido en un paso ya no puede volver a elegirse, cada nivel tiene una rama menos."],
        doubts: [{ id: "por-que", label: "¿Por qué una menos?", message: "Quien ha ganado la copa no puede llevarse también la placa." }],
      },
    },
    {
      title: "Contar sin dibujar",
      beats: 3,
      tutor: {
        say: ["Con 12 corredoras y 3 medallas, el árbol tendría 1320 hojas: se cuenta multiplicando las ramas de cada nivel."],
        doubts: [{ id: "repetir", label: "¿Cómo sé si se repite?", message: "Pregúntate si lo elegido en un paso sigue disponible en el siguiente." }],
      },
    },
    {
      title: "Reto: poda el árbol",
      done: solved,
      tutor: {
        say: ["El árbol tiene todas las ramas posibles e imposibles. Toca las que no pueden darse para podarlas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Puede alguien ser a la vez campeón y subcampeón?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-24" title="El diagrama en árbol" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ramas que se multiplican">Dos partidos, una quiniela</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En cada partido se puede poner 1, X o 2.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Primer partido: 3 ramas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De cada una salen 3 ramas para el segundo partido.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="3 \cdot 3 = 9 \text{ quinielas}" />
                    <Note tone="blue">Con 4 partidos: 3 · 3 · 3 · 3 = 81.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de la quiniela de dos partidos">
                    <Tree first={signs} second={() => signs} x={[50, 190, 340]} showLeaves={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · sin repetir">Cuando las opciones disminuyen</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Antonio, Beatriz y Carmen juegan una final a tres. Hay copa para el campeón y placa para el subcampeón.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Campeón: 3 posibilidades.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Subcampeón: solo los 2 que quedan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="3 \cdot 2 = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de campeón y subcampeón entre tres">
                    <Tree first={["A", "B", "C"]} second={(a) => ["A", "B", "C"].filter((b) => b !== a)} x={[50, 190, 340]} showLeaves={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el árbol imaginado">Contar sin dibujar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Oro, plata y bronce entre 12 corredoras.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="12 \cdot 11 \cdot 10 = 1320" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tres amigos eligen por turno un libro de 10, sin coincidir:</p>
                    <Formula tex="10 \cdot 9 \cdot 8 = 720" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Si se puede repetir, las ramas no disminuyen: con la quiniela, 3 en cada nivel.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Niveles del árbol de las medallas">
                    {[
                      ["Oro", 12],
                      ["Plata", 11],
                      ["Bronce", 10],
                    ].map(([name, n], i) => (
                      <g key={name}>
                        <text x={100 + i * 140} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                          {name}
                        </text>
                        <text x={100 + i * 140} y={130} textAnchor="middle" fontSize={40} fontWeight={700} fill={[C.secant, C.muted, C.point][i]}>
                          {n}
                        </text>
                        <text x={100 + i * 140} y={160} textAnchor="middle" fontSize={12} fill={C.muted}>
                          ramas por nudo
                        </text>
                        {i < 2 && (
                          <text x={170 + i * 140} y={125} textAnchor="middle" fontSize={28} fill={C.muted}>
                            ·
                          </text>
                        )}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const left = BRANCHES.length - state.pruned.length;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Poda el árbol</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Final entre <strong>A, B, C y D</strong>: copa para el campeón y placa para el subcampeón. Toca las ramas imposibles para <strong>podarlas</strong>.
                </p>
                <p>
                  Primer nivel: campeón. Segundo nivel: subcampeón. Quedan {left} ramas.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: poda del árbol de campeón y subcampeón" data-notebook-interactive="true">
                  <Tree
                    first={[...FINALISTAS]}
                    second={() => [...FINALISTAS]}
                    cut={state.pruned}
                    x={[40, 170, 330]}
                    height={300}
                    onTap={(id) => setState((s) => ({ pruned: toggle(s.pruned, id), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
