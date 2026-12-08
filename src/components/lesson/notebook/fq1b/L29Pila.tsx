"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 1.º Bachillerato · 07 Reacciones químicas · 4. Oxidación-reducción y pilas. */

/** Potenciales estándar de reducción (V) de los pares Mⁿ⁺/M. */
export const METALS = [
  { sym: "Mg", ion: "Mg²⁺", e0: -2.37 },
  { sym: "Zn", ion: "Zn²⁺", e0: -0.76 },
  { sym: "Fe", ion: "Fe²⁺", e0: -0.44 },
  { sym: "Cu", ion: "Cu²⁺", e0: 0.34 },
  { sym: "Ag", ion: "Ag⁺", e0: 0.8 },
];
/** Reto: pila de 1,56 V → ánodo Zn, cátodo Ag. */
export const TARGET_EMF = 1.56;

type State = { a: number; c: number; checked: boolean };
const INITIAL: State = { a: 3, c: 3, checked: false };
const idx = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < METALS.length;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return idx(s.a) && idx(s.c) ? { a: s.a as number, c: s.c as number, checked: s.checked === true } : INITIAL;
};

/** f.e.m. = E°(cátodo) − E°(ánodo), redondeada a centésimas. */
export const emf = (a: number, c: number) => Math.round((METALS[c].e0 - METALS[a].e0) * 100) / 100;
const volts = (x: number) => `${x < 0 ? "−" : ""}${Math.abs(x).toFixed(2).replace(".", ",")} V`;

export function checkCell(a: number, c: number) {
  const e = emf(a, c);
  if (a === c) return { ok: false, message: "Con el mismo metal en los dos lados no hay diferencia de potencial: 0 V." };
  if (e < 0) return { ok: false, message: `Así la f.e.m. sale ${volts(e)}: no es espontánea. El ánodo tiene que ser el metal de potencial más bajo.` };
  if (e !== TARGET_EMF) return { ok: false, message: `Esta pila da ${volts(e)}. Busca la pareja que da 1,56 V.` };
  return { ok: true, message: "Conseguido: 0,80 − (−0,76) = 1,56 V. El Zn se oxida a Zn²⁺ en el ánodo y el Ag⁺ se reduce a Ag en el cátodo; por cada Zn se intercambian 2 electrones." };
}

const press = (fn: () => void) => ({
  role: "button" as const,
  tabIndex: 0,
  style: { cursor: "pointer" },
  onClick: fn,
  onKeyDown: (ev: KeyboardEvent) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      fn();
    }
  },
});

/** Vaso con electrodo y rótulo del metal. */
function HalfCell({ x, metal, color, title, done }: { x: number; metal: (typeof METALS)[number]; color: string; title: string; done: boolean }) {
  return (
    <g>
      <path d={`M${x - 60},90 L${x - 60},200 Q${x - 60},210 ${x - 50},210 L${x + 50},210 Q${x + 60},210 ${x + 60},200 L${x + 60},90`} fill="none" stroke={C.ink} strokeWidth={2} />
      <rect x={x - 58} y={130} width={116} height={78} fill={`${color}22`} />
      <rect x={x - 10} y={70} width={20} height={110} fill={`${color}88`} stroke={done ? C.tangent : color} />
      <text x={x} y={232} textAnchor="middle" fontSize={13} fill={C.ink}>
        {`${metal.sym} | ${metal.ion}`}
      </text>
      <text x={x} y={250} textAnchor="middle" fontSize={11} fill={C.muted}>
        {`${title} · E° = ${volts(metal.e0)}`}
      </text>
    </g>
  );
}

export default function L29Pila() {
  const [state, setState] = useNotebookState("fq1b-29", INITIAL, validate);
  const result = state.checked ? checkCell(state.a, state.c) : null;
  const solved = result?.ok === true;
  const e = emf(state.a, state.c);
  const next = (key: "a" | "c") => () => setState((s) => ({ ...s, [key]: (s[key] + 1) % METALS.length, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Oxidación y reducción",
      beats: 3,
      tutor: {
        say: ["En una redox, una especie pierde electrones (se oxida) y otra los gana (se reduce), a la vez."],
        doubts: [{ id: "oxidante", label: "¿Quién es el oxidante?", message: "El que se reduce: oxida al otro quitándole electrones. El reductor es el que se oxida." }],
      },
    },
    {
      title: "La pila Daniell",
      beats: 3,
      tutor: {
        say: ["Una pila separa las dos semirreacciones para que los electrones pasen por un cable."],
        doubts: [{ id: "puente", label: "¿Para qué sirve el puente salino?", message: "Cierra el circuito con iones y mantiene neutros los dos vasos. Sin él, la corriente se para enseguida." }],
      },
    },
    {
      title: "Monta la pila de 1,56 V",
      done: solved,
      tutor: {
        say: ["Elige el metal del ánodo y el del cátodo para que la pila dé 1,56 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "f.e.m. = E°(cátodo) − E°(ánodo). El ánodo es el que se oxida: el de potencial más bajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-29" title="Oxidación-reducción y pilas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · electrones que pasan">Oxidación y reducción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una lámina de cinc en una disolución de Cu²⁺ se recubre de cobre.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Oxidación: Zn → Zn²⁺ + 2 e⁻. El número de oxidación del Zn sube de 0 a +2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Reducción: Cu²⁺ + 2 e⁻ → Cu. El del cobre baja de +2 a 0.</p>
                    <Note tone="blue">Los electrones que cede el reductor son los que gana el oxidante.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El cinc cede dos electrones al ion cobre">
                    <circle cx={130} cy={160} r={34} fill={`${C.curve}44`} stroke={C.curve} />
                    <text x={130} y={166} textAnchor="middle" fontSize={18} fill={C.ink}>
                      Zn
                    </text>
                    <circle cx={350} cy={160} r={34} fill={`${C.derivative}44`} stroke={C.derivative} />
                    <text x={350} y={166} textAnchor="middle" fontSize={18} fill={C.ink}>
                      Cu²⁺
                    </text>
                    {beat >= 1 && <Arrow x1={170} y1={150} x2={310} y2={150} color={C.secant} label="2 e⁻" />}
                    {beat >= 1 && (
                      <text x={130} y={226} textAnchor="middle" fontSize={13} fill={C.curve}>
                        se oxida → Zn²⁺
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={350} y={226} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        se reduce → Cu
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
              <PageHeading eyebrow="Explicar · dos vasos y un cable">La pila Daniell</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ánodo (−): el Zn se oxida. Cátodo (+): el Cu²⁺ se reduce. Los electrones van por el cable del ánodo al cátodo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\varepsilon^\circ = E^\circ_{\text{cátodo}} - E^\circ_{\text{ánodo}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Daniell: 0,34 − (−0,76) = 1,10 V. Si la f.e.m. sale positiva, la reacción es espontánea.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pila Daniell con el cinc como ánodo y el cobre como cátodo">
                    <HalfCell x={120} metal={METALS[1]} color={C.curve} title="ánodo (−)" done={false} />
                    <HalfCell x={360} metal={METALS[3]} color={C.derivative} title="cátodo (+)" done={false} />
                    <path d="M120,70 L120,40 L360,40 L360,70" fill="none" stroke={C.ink} strokeWidth={1.5} />
                    <Arrow x1={180} y1={40} x2={300} y2={40} color={C.secant} label="e⁻" />
                    <path d="M170,150 L170,110 L310,110 L310,150" fill="none" stroke={C.muted} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
                    <text x={240} y={96} textAnchor="middle" fontSize={11} fill={C.muted}>
                      puente salino
                    </text>
                    {beat >= 2 && (
                      <text x={240} y={290} textAnchor="middle" fontSize={16} fill={C.derivative}>
                        ε° = 1,10 V
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Monta la pila de 1,56 V</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con los metales Mg, Zn, Fe, Cu y Ag y sus iones, monta la pila que da una f.e.m. de 1,56 V.</p>
                <p className="nb-caption">Pulsa el electrodo de cada vaso para cambiar de metal. El voltímetro marca E°(cátodo) − E°(ánodo).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pila de 1,56 voltios">
                  <g {...press(next("a"))} aria-label={`ánodo: ${METALS[state.a].sym}. Pulsa para cambiarlo`}>
                    <rect x={50} y={60} width={140} height={200} fill="transparent" />
                    <HalfCell x={120} metal={METALS[state.a]} color={C.curve} title="ánodo (−)" done={solved} />
                  </g>
                  <g {...press(next("c"))} aria-label={`cátodo: ${METALS[state.c].sym}. Pulsa para cambiarlo`}>
                    <rect x={290} y={60} width={140} height={200} fill="transparent" />
                    <HalfCell x={360} metal={METALS[state.c]} color={C.derivative} title="cátodo (+)" done={solved} />
                  </g>
                  <path d="M120,70 L120,40 L205,40 M275,40 L360,40 L360,70" fill="none" stroke={C.ink} strokeWidth={1.5} />
                  <rect x={205} y={22} width={70} height={36} rx={8} fill="#fffef7" stroke={C.ink} />
                  <text x={240} y={46} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : e < 0 ? C.curve : C.ink}>
                    {volts(e)}
                  </text>
                  <path d="M170,150 L170,110 L310,110 L310,150" fill="none" stroke={C.muted} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
                  <text x={240} y={290} textAnchor="middle" fontSize={12} fill={C.muted}>
                    objetivo: 1,56 V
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
