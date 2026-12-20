"use client";

import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useLiveClock, useTecId } from "./dibujo-tec";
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

function L46Body({
  page,
  beat,
  state,
  setState,
}: {
  page: number;
  beat: number;
  state: State;
  setState: Dispatch<SetStateAction<State>>;
}) {
  const id = useTecId();
  const [southTurn, setSouthTurn] = useState<"L" | "R">("L");
  const t = useLiveClock(true, 1.2);

  if (page === 0) {
    return (
      <>
        <PageHeading eyebrow="Explicar; una instrucción tras otra">Un programa es una secuencia</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="EL ORDEN DE LAS INSTRUCCIONES IMPORTA" />

              <rect x={22} y={42} width={212} height={252} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Board world={DEMO} gx={38} gy={58} s={45} result={run(DEMO, ["A", "L", "A"])} color={TPAL.ok} pulse={t} />
              <Strip program={["A", "L", "A"]} x0={72} y0={214} />
              <Badge x={128} y={266} text="↑ ↶ ↑ → llega a meta" tone="ok" w={146} />

              {beat >= 1 && (
                <g>
                  <rect x={246} y={42} width={212} height={252} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <Board world={DEMO} gx={262} gy={58} s={45} result={run(DEMO, ["L", "A", "A"])} color={TPAL.accent} pulse={t} />
                  <Strip program={["L", "A", "A"]} x0={296} y0={214} />
                  <Badge x={352} y={266} text="↶ ↑ ↑ → acaba lejos" tone="accent" w={146} />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  if (page === 1) {
    const southWorld: World = { ...DEMO, start: { x: 1, y: 1, dir: 1 } };
    return (
      <>
        <PageHeading eyebrow="Explicar; su izquierda, no la tuya">Girar desde el robot</PageHeading>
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
              <TecDefs id={id} />
              <CadBackdrop id={id} title="ORIENTACIÓN RELATIVA DESDE EL ROBOT" />

              <rect x={22} y={46} width={212} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
              <Board world={DEMO} gx={38} gy={62} s={45} result={run(DEMO, ["L"])} color={TPAL.blueprint} />
              <Badge x={128} y={232} text="mira al este; ↶ → norte" tone="blue" w={162} />

              {beat >= 1 && (
                <g>
                  <rect x={246} y={46} width={212} height={246} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
                  <ToggleChip
                    x={260}
                    y={246}
                    w={184}
                    h={24}
                    label={southTurn === "L" ? "Probar giro derecha ↷" : "Probar giro izquierda ↶"}
                    ariaLabel="Girar a la izquierda o a la derecha desde el sur"
                    active={southTurn === "R"}
                    color={TPAL.accent}
                    onClick={() => setSouthTurn((s) => (s === "L" ? "R" : "L"))}
                  />
                  <Board world={southWorld} gx={262} gy={62} s={45} result={run(southWorld, [southTurn])} color={TPAL.accent} />
                  <Badge
                    x={352}
                    y={222}
                    text={southTurn === "L" ? "mira al sur; ↶ → este" : "mira al sur; ↷ → oeste"}
                    tone="accent"
                    w={162}
                  />
                </g>
              )}
            </svg>
          </div>
        </div>
      </>
    );
  }

  const result = state.checked ? checkSequence(state.program) : null;
  const solved = result?.ok === true;
  const r = run(WORLD, state.program);

  return (
    <>
      <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lleva el robot a la meta</PageHeading>
      <div className="nb-columns">
        <div>
          <p className="nb-lead">El robot empieza abajo a la izquierda, mirando a la derecha. Escribe un programa con avanzar y girar que lo lleve a la meta sin chocar con los muros.</p>
          <p className="nb-caption">Pulsa los botones para añadir bloques. El recorrido se dibuja según escribes.</p>
          <div className="nb-controls" data-notebook-interactive>
            <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
          </div>
          <Feedback result={result} />
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: programa de un robot en una cuadrícula con muros">
            <TecDefs id={id} />
            <CadBackdrop id={id} title="LABERINTO DE SECUENCIAS · HASTA 20 BLOQUES" />

            <Board world={WORLD} gx={22} gy={40} s={38} result={r} color={solved ? TPAL.ok : TPAL.blueprint} pulse={t} />
            <Palette
              x={304}
              y={42}
              full={state.program.length >= MAX}
              empty={state.program.length === 0}
              onAdd={(c) => setState((s) => (s.program.length >= MAX ? s : { program: [...s.program, c], checked: false }))}
              onUndo={() => setState((s) => ({ program: s.program.slice(0, -1), checked: false }))}
            />
            <Badge x={379} y={182} text={`bloques: ${state.program.length}/${MAX}`} tone={state.program.length >= MAX ? "warn" : "neutral"} w={132} />
            <rect x={18} y={200} width={444} height={102} rx={7} fill="#ffffff" stroke={TPAL.panelBorder} />
            <Strip program={state.program} x0={28} y0={210} perRow={11} />
          </svg>
        </div>
      </div>
    </>
  );
}

export default function L46Secuencias() {
  const [state, setState] = useNotebookState("tec1-46", INITIAL, validate);
  const solved = state.checked && checkSequence(state.program).ok;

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
    <Notebook lessonId="tec1-46" title="Secuencias ordenadas de instrucciones" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => <L46Body page={page} beat={beat} state={state} setState={setState} />}
    </Notebook>
  );
}
