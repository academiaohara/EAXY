"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Card, Link } from "./piezas";
import { FlowShape } from "./L47Diagramas";
import { Board, SvgButton, runConditional, type World } from "./robot";

/** Tecnología 1.º ESO · 07 Pensamiento computacional · 5. Condiciones y decisiones. */

/** Reto: «repetir n veces: si hay muro delante, girar; si no, avanzar». Con giro a la izquierda llega en 6 repeticiones. */
export const WORLD: World = { w: 6, h: 4, walls: ["3,3"], start: { x: 0, y: 3, dir: 0 }, goal: { x: 2, y: 0 } };
export const MAX_N = 16;
const SIDE_NAME = { L: "izquierda", R: "derecha" } as const;

type State = { n: number; side: "L" | "R"; checked: boolean };
const INITIAL: State = { n: 1, side: "R", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 1 && s.n <= MAX_N ? s.n : INITIAL.n;
  return { n, side: s.side === "L" ? "L" : "R", checked: s.checked === true };
};

export function checkDecision(n: number, side: "L" | "R") {
  const r = runConditional(WORLD, n, side);
  if (!r.atGoal) return { ok: false, message: `Tras ${n} repeticiones girando a la ${SIDE_NAME[side]}, el robot no está en la meta. Sigue el recorrido y mira dónde decide girar.` };
  return { ok: true, message: `Conseguido: con ${n} repeticiones girando a la ${SIDE_NAME[side]}, el robot decide en cada paso y acaba en la meta.` };
}

export default function L49Condiciones() {
  const [state, setState] = useNotebookState("tec1-49", INITIAL, validate);
  const result = state.checked ? checkDecision(state.n, state.side) : null;
  const solved = result?.ok === true;
  const r = runConditional(WORLD, state.n, state.side);

  const pages: NotebookPage[] = [
    {
      title: "Si…, entonces…, si no…",
      beats: 2,
      tutor: {
        say: ["Una condición es una pregunta de sí o no. Según la respuesta, el programa sigue un camino u otro."],
        doubts: [{ id: "sinno", label: "¿El «si no» es obligatorio?", message: "No. Sin «si no», cuando la condición es falsa el programa simplemente sigue con lo siguiente." }],
      },
    },
    {
      title: "La primera que se cumple",
      beats: 2,
      tutor: {
        say: ["Con varias condiciones encadenadas, se ejecuta solo la rama de la primera que es verdadera."],
        doubts: [{ id: "orden", label: "¿Importa el orden de las condiciones?", message: "Sí: si dos se cumplen a la vez, gana la que está antes." }],
      },
    },
    {
      title: "El robot que decide",
      done: solved,
      tutor: {
        say: ["El mismo programa sirve en cualquier casilla: el robot mira delante y decide."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Al llegar al muro, ¿hacia qué lado queda la meta para el robot?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-49" title="Condiciones y decisiones" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una pregunta, dos caminos">Si…, entonces…, si no…</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>«Si hay muro delante, girar» solo gira cuando la condición es verdadera.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con «si no» se añade lo que hay que hacer cuando es falsa: «si no, avanzar». Siempre se ejecuta una de las dos ramas, nunca las dos.</p>
                    <Note tone="blue">Las condiciones permiten que un programa reaccione a lo que encuentra.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Decisión: si hay muro delante girar, si no avanzar">
                    <defs>
                      <marker id="cond-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                        <path d="M0,0 L10,5 L0,10 z" fill={C.muted} />
                      </marker>
                    </defs>
                    <FlowShape shape={2} x={240} y={90} w={200} color={C.secant} text="¿hay muro delante?" />
                    <path d="M140,90 L110,90 L110,180" fill="none" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#cond-arrow)" />
                    <text x={118} y={84} fontSize={11} fill={C.tangent}>
                      sí
                    </text>
                    <FlowShape shape={1} x={110} y={200} w={140} color={C.curve} text="girar" />
                    {beat >= 1 && <path d="M340,90 L370,90 L370,180" fill="none" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#cond-arrow)" />}
                    {beat >= 1 && (
                      <text x={346} y={84} fontSize={11} fill={C.derivative}>
                        no
                      </text>
                    )}
                    {beat >= 1 && <FlowShape shape={1} x={370} y={200} w={140} color={C.curve} text="avanzar" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · condiciones encadenadas">La primera que se cumple</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si llueve, coger el paraguas; si no, si hace más de 25 °C, coger la gorra; si no, no coger nada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un día con lluvia y 30 °C se cumplen las dos condiciones, pero el programa coge solo el paraguas: la primera que es verdadera decide y el resto ni se mira.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condiciones encadenadas: lluvia, calor y ninguna">
                    <Card x={150} y={60} w={180} h={44} label="¿llueve?" color={beat >= 1 ? C.derivative : C.secant} />
                    <Link x1={240} y1={60} x2={318} y2={60} />
                    <Card x={390} y={60} w={130} h={44} label="paraguas" color={beat >= 1 ? C.derivative : C.curve} />
                    <Link x1={150} y1={82} x2={150} y2={128} />
                    <Card x={150} y={150} w={180} h={44} label="¿más de 25 °C?" color={C.secant} />
                    <Link x1={240} y1={150} x2={318} y2={150} />
                    <Card x={390} y={150} w={130} h={44} label="gorra" color={C.curve} />
                    <Link x1={150} y1={172} x2={150} y2={218} />
                    <Card x={150} y={240} w={180} h={44} label="nada" color={C.muted} />
                    {beat >= 1 && (
                      <text x={240} y={305} textAnchor="middle" fontSize={12} fill={C.derivative}>
                        lluvia y 30 °C: decide la primera
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El robot que decide</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El robot repite «si hay muro delante, girar; si no, avanzar». Elige hacia qué lado gira y cuántas veces se repite para que termine en la meta.</p>
                <p className="nb-caption">Pulsa el giro para cambiar de lado y mueve la escala de repeticiones. El recorrido se dibuja al momento.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: robot con una condición repetida">
                  <Board world={WORLD} gx={20} gy={20} s={40} result={r} color={solved ? C.tangent : C.curve} />
                  <text x={285} y={36} fontSize={13} fill={C.ink}>
                    {`repetir ${state.n} veces:`}
                  </text>
                  <text x={300} y={64} fontSize={13} fill={C.secant}>
                    si hay muro delante:
                  </text>
                  <SvgButton x={315} y={74} w={150} label={`girar a la ${SIDE_NAME[state.side]}`} aria={`giro: ${SIDE_NAME[state.side]}`} onPress={() => setState((s) => ({ ...s, side: s.side === "L" ? "R" : "L", checked: false }))} color={C.secant} />
                  <text x={300} y={128} fontSize={13} fill={C.secant}>
                    si no:
                  </text>
                  <text x={315} y={152} fontSize={13} fill={C.curve}>
                    avanzar
                  </text>
                  <Scale x0={130} y={270} width={260} min={1} max={MAX_N} step={1} value={state.n} label="repeticiones" unit="" color={C.point} onChange={(n) => setState((s) => (s.n === n ? s : { ...s, n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
