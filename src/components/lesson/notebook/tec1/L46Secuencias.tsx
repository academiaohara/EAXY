"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Board, Palette, Strip, run, validProgram, type Cmd, type World } from "./robot";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 2. Secuencias ordenadas de instrucciones. */

/** Reto: llevar el robot de la esquina inferior izquierda a la superior derecha esquivando dos muros. */
export const WORLD: World = { w: 6, h: 4, walls: ["2,2", "2,3", "4,0", "4,1"], start: { x: 0, y: 3, dir: 0 }, goal: { x: 5, y: 0 } };
export const MAX = 20;

type State = { program: Cmd[]; checked: boolean };
const INITIAL: State = { program: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { program: validProgram(s.program, MAX) ? s.program : [], checked: s.checked === true };
};

export function checkSequence(program: readonly Cmd[]) {
  const r = run(WORLD, program);
  if (program.length === 0) return { ok: false, message: "El programa está vacío: el robot no se mueve." };
  if (r.crashed) return { ok: false, message: `En el bloque ${r.trace.length - 1} el robot avanza contra un muro. Revisa hacia dónde mira antes de ese paso.` };
  if (!r.atGoal) return { ok: false, message: "El programa termina sin choques, pero el robot no está en la meta." };
  return { ok: true, message: `Conseguido: el robot llega a la meta con ${program.length} instrucciones, ejecutadas una tras otra.` };
}

/** Robot pequeño para las hojas de explicación. */
const DEMO: World = { w: 4, h: 3, walls: [], start: { x: 0, y: 2, dir: 0 }, goal: { x: 1, y: 1 } };

export default function L46Secuencias() {
  const [state, setState] = useNotebookState("tec1-46", INITIAL, validate);
  const result = state.checked ? checkSequence(state.program) : null;
  const solved = result?.ok === true;
  const r = run(WORLD, state.program);

  const pages: NotebookPage[] = [
    {
      title: "Un programa es una secuencia",
      beats: 2,
      tutor: {
        say: ["Un programa es un algoritmo escrito para una máquina. Lo más sencillo: instrucciones una tras otra."],
        doubts: [{ id: "adivina", label: "¿El robot sabe a dónde quiero ir?", message: "No. Solo ejecuta las instrucciones que le das, en el orden en que están." }],
      },
    },
    {
      title: "Girar desde el robot",
      beats: 2,
      tutor: {
        say: ["Izquierda y derecha son las del robot, no las de quien mira la pantalla."],
        doubts: [{ id: "abajo", label: "¿Y si el robot mira hacia abajo?", message: "Entonces su izquierda es la derecha de la pantalla. Ponte en su lugar antes de girar." }],
      },
    },
    {
      title: "Lleva el robot a la meta",
      done: solved,
      tutor: {
        say: ["Añade bloques al programa; el dibujo muestra el recorrido que haría el robot."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero sube por la columna de la izquierda; luego busca un hueco entre los muros." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-46" title="Secuencias ordenadas de instrucciones" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una instrucción tras otra">Un programa es una secuencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El robot entiende tres instrucciones: avanzar una casilla, girar a la izquierda y girar a la derecha. Cada giro es de 90° y no lo mueve de casilla.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las ejecuta una tras otra, en el orden escrito. Avanzar y luego girar no es lo mismo que girar y luego avanzar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mismas instrucciones en distinto orden llevan a casillas distintas">
                    <Board world={DEMO} gx={40} gy={60} s={45} result={run(DEMO, ["A", "L", "A"])} />
                    <Strip program={["A", "L", "A"]} x0={70} y0={230} />
                    {beat >= 1 && <Board world={DEMO} gx={270} gy={60} s={45} result={run(DEMO, ["L", "A", "A"])} color={C.secant} />}
                    {beat >= 1 && <Strip program={["L", "A", "A"]} x0={300} y0={230} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · su izquierda, no la tuya">Girar desde el robot</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el robot mira a la derecha de la pantalla (este) y gira a la izquierda, pasa a mirar hacia arriba (norte). Si gira a la derecha, hacia abajo (sur).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si mira hacia abajo, su izquierda es la derecha de la pantalla.</p>
                    <Note tone="blue">Antes de girar, ponte en el lugar del robot.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Robot que mira al este gira a la izquierda; robot que mira al sur gira a la izquierda">
                    <Board world={DEMO} gx={40} gy={60} s={45} result={run(DEMO, ["L"])} />
                    <text x={130} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>
                      mira al este · ↶ → norte
                    </text>
                    {beat >= 1 && <Board world={{ ...DEMO, start: { x: 1, y: 1, dir: 1 as const } }} gx={270} gy={60} s={45} result={run({ ...DEMO, start: { x: 1, y: 1, dir: 1 as const } }, ["L"])} color={C.secant} />}
                    {beat >= 1 && (
                      <text x={360} y={230} textAnchor="middle" fontSize={12} fill={C.ink}>
                        mira al sur · ↶ → este
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Lleva el robot a la meta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El robot empieza abajo a la izquierda, mirando a la derecha. Escribe un programa con avanzar y girar que lo lleve a la meta sin chocar con los muros.</p>
                <p className="nb-caption">Pulsa los botones para añadir bloques. El recorrido se dibuja según escribes.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: programa de un robot en una cuadrícula con muros">
                  <Board world={WORLD} gx={20} gy={20} s={40} result={r} />
                  <Palette
                    x={300}
                    y={24}
                    full={state.program.length >= MAX}
                    empty={state.program.length === 0}
                    onAdd={(c) => setState((s) => (s.program.length >= MAX ? s : { program: [...s.program, c], checked: false }))}
                    onUndo={() => setState((s) => ({ program: s.program.slice(0, -1), checked: false }))}
                  />
                  <Strip program={state.program} x0={20} y0={200} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
