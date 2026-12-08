"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENT_NAMES, ELEMENTS, Rail } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 2. Partículas del átomo y números atómico y másico. */

/** Reto: construir un átomo neutro de carbono-14 (Z = 6, A = 14). */
type State = { p: number; n: number; e: number; checked: boolean };
const INITIAL: State = { p: 3, n: 3, e: 3, checked: false };
const count = (v: unknown, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 10 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: count(s.p, 3), n: count(s.n, 3), e: count(s.e, 3), checked: s.checked === true };
};

export function checkAtom(p: number, n: number, e: number) {
  if (p !== 6) return { ok: false, message: p === 0 ? "Sin protones no hay elemento." : `Con ${p} protones es ${ELEMENT_NAMES[p] ?? "otro elemento"}, no carbono: el carbono tiene Z = 6.` };
  if (p + n !== 14) return { ok: false, message: `Es carbono, pero su número másico es ${p + n}: para el carbono-14 tienen que sumar 14 protones y neutrones.` };
  if (e !== p) return { ok: false, message: `Tiene ${e} electrones y ${p} protones: es un ion de carga ${p - e > 0 ? "+" : "−"}${Math.abs(p - e)}, no un átomo neutro.` };
  return { ok: true, message: "Conseguido: 6 protones, 8 neutrones y 6 electrones. Carbono-14, neutro." };
}

export default function L17Particulas() {
  const [state, setState] = useNotebookState("fq2-17", INITIAL, validate);
  const result = state.checked ? checkAtom(state.p, state.n, state.e) : null;
  const set = (k: "p" | "n" | "e") => (v: number) => setState((s) => (s[k] === v ? s : { ...s, [k]: v, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Protones, neutrones y electrones",
      beats: 2,
      tutor: {
        say: ["El átomo tiene un núcleo con protones y neutrones y, alrededor, los electrones."],
        doubts: [{ id: "masa", label: "¿Pesan lo mismo?", message: "El protón y el neutrón casi igual; el electrón es unas 1 800 veces más ligero." }],
      },
    },
    {
      title: "Número atómico y número másico",
      beats: 2,
      tutor: {
        say: ["Z cuenta protones; A cuenta protones y neutrones."],
        doubts: [{ id: "identifica", label: "¿Qué número dice qué elemento es?", message: "Z, el número de protones. Todos los átomos de carbono tienen 6." }],
      },
    },
    {
      title: "Construye un átomo",
      done: result?.ok === true,
      tutor: {
        say: ["Construye un átomo neutro de carbono-14."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Carbono: Z = 6. Carbono-14: A = 14, así que N = 14 − 6. Neutro: tantos electrones como protones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-17" title="Partículas del átomo y números atómico y másico" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres partículas">Protones, neutrones y electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el núcleo: <strong>protones</strong>, con carga positiva, y <strong>neutrones</strong>, sin carga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Alrededor: los <strong>electrones</strong>, con carga negativa. En un átomo neutro hay tantos electrones como protones.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de litio con sus partículas">
                    <Atom cx={240} cy={160} protons={3} neutrons={4} electrons={beat >= 1 ? 3 : 0} scale={1.3} />
                    <circle cx={60} cy={60} r={7} fill={C.derivative} />
                    <text x={74} y={65} fontSize={13} fill={C.derivative}>
                      protón (+)
                    </text>
                    <circle cx={60} cy={86} r={7} fill={C.muted} />
                    <text x={74} y={91} fontSize={13} fill={C.muted}>
                      neutrón
                    </text>
                    <circle cx={60} cy={112} r={7} fill={C.curve} opacity={beat >= 1 ? 1 : 0.2} />
                    <text x={74} y={117} fontSize={13} fill={C.curve} opacity={beat >= 1 ? 1 : 0.2}>
                      electrón (−)
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Z y A">Número atómico y número másico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>número atómico</strong>, Z, es el número de protones. Identifica el elemento.</p>
                    <Formula tex="Z = \text{protones}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>número másico</strong>, A, suma protones y neutrones. Un sodio con 11 protones y 12 neutrones:</p>
                    <Formula tex="A = 11 + 12 = 23 \qquad N = A - Z" />
                    <Note tone="blue">Se escribe con A arriba y Z abajo, a la izquierda del símbolo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Notación del sodio-23">
                    <text x={240} y={190} textAnchor="middle" fontSize={90} fill={C.ink}>
                      Na
                    </text>
                    <text x={168} y={120} textAnchor="end" fontSize={34} fill={C.secant} opacity={beat >= 1 ? 1 : 0.2}>
                      23
                    </text>
                    <text x={168} y={196} textAnchor="end" fontSize={34} fill={C.derivative}>
                      11
                    </text>
                    <text x={100} y={120} textAnchor="end" fontSize={14} fill={C.secant} opacity={beat >= 1 ? 1 : 0.2}>
                      A
                    </text>
                    <text x={100} y={196} textAnchor="end" fontSize={14} fill={C.derivative}>
                      Z
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye un átomo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye un átomo neutro de carbono-14.</p>
                <p className="nb-caption">Arrastra el punto de cada carril para poner más o menos partículas.</p>
                <Formula tex={`Z = ${state.p} \\quad A = ${state.p + state.n} \\quad \\text{carga} = ${state.p - state.e > 0 ? "+" : ""}${state.p - state.e}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir un átomo con tres carriles de partículas">
                  <Atom cx={120} cy={170} protons={state.p} neutrons={state.n} electrons={state.e} scale={0.95} />
                  <text x={120} y={300} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {state.p > 0 ? `${ELEMENTS[state.p]} · ${ELEMENT_NAMES[state.p]}` : "sin elemento"}
                  </text>
                  <Rail x0={300} y={110} width={140} value={state.p} max={10} label="protones" color={C.derivative} onChange={set("p")} />
                  <Rail x0={300} y={170} width={140} value={state.n} max={10} label="neutrones" color={C.muted} onChange={set("n")} />
                  <Rail x0={300} y={230} width={140} value={state.e} max={10} label="electrones" color={C.curve} onChange={set("e")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
