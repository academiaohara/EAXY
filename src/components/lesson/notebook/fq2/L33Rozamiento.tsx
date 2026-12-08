"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "./movimiento";
import { Arrow, Block } from "./fuerzas";

/** Física y Química 2.º ESO · 07 Las fuerzas · 4. El rozamiento. */

/** Rozamiento máximo del bloque sobre la mesa de madera. */
export const MAX_FRICTION = 30;
export const TARGET_NET = 15;
const PXN = 3;

type State = { push: number; checked: boolean };
const INITIAL: State = { push: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.push === "number" && Number.isInteger(s.push / 5) && s.push >= 0 && s.push <= 60;
  return { push: ok ? (s.push as number) : 10, checked: s.checked === true };
};

/** Rozamiento que actúa y fuerza resultante al empujar con `push` newtons. */
export function forces(push: number, max = MAX_FRICTION) {
  const friction = Math.min(push, max);
  return { friction, net: push - friction };
}

export function checkPush(push: number) {
  const f = forces(push);
  if (f.net === TARGET_NET) return { ok: true, message: "Conseguido: empujas con 45 N, el rozamiento quita 30 N y quedan 15 N que aceleran el bloque." };
  if (f.net === 0) return { ok: false, message: `Con ${push} N el rozamiento iguala tu empuje y el bloque no se mueve: la resultante es 0.` };
  return { ok: false, message: `Con ${push} N la resultante es ${push} − 30 = ${f.net} N; tiene que ser 15 N.` };
}

function Scene({ push, max = MAX_FRICTION, color }: { push: number; max?: number; color?: string }) {
  const f = forces(push, max);
  const bx = 250;
  return (
    <g>
      <rect x={40} y={200} width={400} height={14} fill={`${C.secant}33`} stroke={C.ink} />
      <Block x={bx} y={200} />
      {push > 0 && <Arrow x1={bx - 40 - push * PXN} y1={172} x2={bx - 40} y2={172} color={C.curve} label={`${push} N`} />}
      {f.friction > 0 && <Arrow x1={bx} y1={206} x2={bx - f.friction * PXN} y2={206} color={C.derivative} label={`${f.friction} N`} />}
      {f.net > 0 && <Arrow x1={bx} y1={110} x2={bx + f.net * PXN} y2={110} color={color ?? C.tangent} label={`resultante ${f.net} N`} />}
      <text x={240} y={250} textAnchor="middle" fontSize={14} fill={f.net > 0 ? C.tangent : C.muted}>
        {f.net > 0 ? "el bloque se mueve" : "el bloque sigue quieto"}
      </text>
    </g>
  );
}

export default function L33Rozamiento() {
  const [state, setState] = useNotebookState("fq2-33", INITIAL, validate);
  const result = state.checked ? checkPush(state.push) : null;

  const pages: NotebookPage[] = [
    {
      title: "Qué es el rozamiento",
      beats: 2,
      tutor: {
        say: ["El rozamiento es una fuerza que aparece entre dos superficies en contacto y se opone al deslizamiento."],
        doubts: [{ id: "bueno", label: "¿El rozamiento es malo?", message: "Depende: gasta energía en las máquinas, pero sin él no podrías andar ni frenar un coche." }],
      },
    },
    {
      title: "Empujar sin que se mueva",
      beats: 2,
      tutor: {
        say: ["El rozamiento crece con tu empuje hasta un máximo. Mientras no lo superes, el bloque no se mueve."],
        doubts: [{ id: "superficie", label: "¿De qué depende el máximo?", message: "De las superficies (madera, hielo, goma) y de lo que el cuerpo apriete contra el suelo." }],
      },
    },
    {
      title: "Empuja el bloque",
      done: result?.ok === true,
      tutor: {
        say: ["Sobre esta mesa el rozamiento máximo es de 30 N. Empuja de forma que la resultante sea de 15 N."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Una vez en movimiento, el rozamiento resta 30 N a tu empuje. ¿Cuánto tienes que empujar para que sobren 15 N?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-33" title="El rozamiento" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · superficies que se enganchan">Qué es el rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Vistas de muy cerca, todas las superficies tienen rugosidades que se enganchan unas con otras.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso, al empujar un cuerpo, aparece una fuerza de <strong>rozamiento</strong> en sentido contrario al movimiento.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rugosidades de dos superficies en contacto">
                    <path d={`M60,150 ${Array.from({ length: 18 }, (_, i) => `L${70 + i * 20},${i % 2 ? 140 : 158}`).join(" ")} L420,150 V80 H60 z`} fill={`${C.secant}22`} stroke={C.ink} />
                    <path d={`M60,170 ${Array.from({ length: 18 }, (_, i) => `L${70 + i * 20},${i % 2 ? 160 : 176}`).join(" ")} L420,170 V240 H60 z`} fill={`${C.muted}22`} stroke={C.ink} />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={240} y1={60} x2={330} y2={60} color={C.curve} label="movimiento" />
                        <Arrow x1={240} y1={270} x2={150} y2={270} color={C.derivative} label="rozamiento" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · un máximo">Empujar sin que se mueva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rozamiento máximo es 30 N. Si empujas con 20 N, el rozamiento también vale 20 N: se anulan y el bloque no se mueve.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si empujas con 40 N, el rozamiento no pasa de 30 N. Sobran 10 N: el bloque arranca.</p>
                    <Note tone="blue">Sobre hielo el máximo es mucho menor: por eso resbala.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Bloque empujado con 20 y con 40 newtons">
                    <Scene push={beat >= 1 ? 40 : 20} />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Empuja el bloque</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El rozamiento máximo entre el bloque y la mesa es de 30 N. Empuja para que la fuerza resultante sea de 15 N.</p>
                <p className="nb-caption">Arrastra el punto de la escala de empuje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: empujar un bloque con rozamiento">
                  <Scene push={state.push} color={solved ? C.tangent : C.secant} />
                  <Scale x0={110} y={295} width={240} min={0} max={60} step={5} value={state.push} label="empuje" unit="N" color={C.curve} onChange={(push) => setState((s) => (s.push === push ? s : { push, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
