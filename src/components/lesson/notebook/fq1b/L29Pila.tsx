"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { PilaDaniellSketch } from "./tema7-sketches";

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
      <path d={`M${x - 56},92 L${x - 56},196 Q${x - 56},206 ${x - 46},206 L${x + 46},206 Q${x + 56},206 ${x + 56},196 L${x + 56},92`} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <rect x={x - 54} y={130} width={108} height={74} fill={`${color}22`} />
      <rect x={x - 10} y={70} width={20} height={110} rx={3} fill={`${color}88`} stroke={done ? C.tangent : color} strokeWidth={1.6} />
      <text x={x} y={226} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
        {hsub(`${metal.sym} | ${metal.ion}`)}
      </text>
      <text x={x} y={244} textAnchor="middle" fontSize={11} fill={C.muted}>
        {`${title}; E° = ${volts(metal.e0)}`}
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
    <Notebook lessonId="fq1b-29" title="Oxidación-reducción y pilas" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; electrones que pasan">Oxidación y reducción</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={220} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={142} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Transferencia electrónica redox
                    </text>

                    <circle cx={126} cy={156} r={36} fill={`${C.curve}38`} stroke={C.curve} strokeWidth={2} />
                    <text x={126} y={162} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                      Zn
                    </text>
                    <circle cx={354} cy={156} r={36} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={2} />
                    <text x={354} y={162} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.ink}>
                      {hsub("Cu²⁺")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={168} y1={148} x2={312} y2={148} color={C.secant} />
                        <rect x={208} y={114} width={64} height={22} rx={8} fill="#fffef7" stroke={C.secant} />
                        <text x={240} y={129} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.secant}>
                          {hsub("2 e⁻")}
                        </text>
                        <rect x={54} y={214} width={144} height={32} rx={9} fill="#fffef7" stroke={C.curve} />
                        <text x={126} y={234} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.curve}>
                          {hsub("se oxida → Zn²⁺")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={282} y={214} width={144} height={32} rx={9} fill="#fffef7" stroke={C.derivative} />
                        <text x={354} y={234} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.derivative}>
                          se reduce → Cu
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos vasos y un cable">La pila Daniell</PageHeading>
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
                    <rect x={12} y={12} width={456} height={296} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <HalfCell x={120} metal={METALS[1]} color={C.curve} title="ánodo (−)" done={false} />
                    <HalfCell x={360} metal={METALS[3]} color={C.derivative} title="cátodo (+)" done={false} />
                    <path d="M120,70 L120,40 L360,40 L360,70" fill="none" stroke={C.ink} strokeWidth={1.8} />
                    <Arrow x1={180} y1={40} x2={300} y2={40} color={C.secant} label="e⁻" />
                    <path d="M170,150 L170,110 L310,110 L310,150" fill="none" stroke={C.muted} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
                    <text x={240} y={96} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                      puente salino
                    </text>
                    <PilaDaniellSketch x={422} y={272} w={46} />
                    {beat >= 2 && (
                      <g>
                        <rect x={176} y={266} width={128} height={30} rx={9} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                        <text x={240} y={286} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.derivative}>
                          ε° = 1,10 V
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta la pila de 1,56 V</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con los metales Mg, Zn, Fe, Cu y Ag y sus iones, monta la pila que da una f.e.m. de 1,56 V.</p>
                <p className="nb-caption">Pulsa el electrodo de cada vaso para cambiar de metal. El voltímetro marca E°(cátodo) − E°(ánodo).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: pila de 1,56 voltios">
                  <rect x={12} y={10} width={456} height={300} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} pointerEvents="none" />
                  <g {...press(next("a"))} aria-label={`ánodo: ${METALS[state.a].sym}. Pulsa para cambiarlo`}>
                    <rect x={50} y={62} width={140} height={194} rx={10} fill="transparent" stroke="#d9d0be" strokeDasharray="3 3" />
                    <HalfCell x={120} metal={METALS[state.a]} color={C.curve} title="ánodo (−)" done={solved} />
                    <text x={120} y={260} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.curve}>
                      pulsa para cambiar ⇄
                    </text>
                  </g>
                  <g {...press(next("c"))} aria-label={`cátodo: ${METALS[state.c].sym}. Pulsa para cambiarlo`}>
                    <rect x={290} y={62} width={140} height={194} rx={10} fill="transparent" stroke="#d9d0be" strokeDasharray="3 3" />
                    <HalfCell x={360} metal={METALS[state.c]} color={C.derivative} title="cátodo (+)" done={solved} />
                    <text x={360} y={260} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.derivative}>
                      pulsa para cambiar ⇄
                    </text>
                  </g>

                  <path d="M120,70 L120,40 L196,40 M284,40 L360,40 L360,70" fill="none" stroke={C.ink} strokeWidth={1.8} pointerEvents="none" />
                  {e > 0 && <Arrow x1={134} y1={40} x2={188} y2={40} color={C.secant} />}
                  <rect x={196} y={20} width={88} height={38} rx={9} fill="#fffef7" stroke={solved ? C.tangent : C.ink} strokeWidth={1.5} pointerEvents="none" />
                  <text x={240} y={45} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : e < 0 ? C.curve : C.ink} pointerEvents="none">
                    {volts(e)}
                  </text>

                  <rect x={192} y={64} width={96} height={20} rx={8} fill={e > 0 ? `${C.tangent}18` : "#fffef7"} stroke={e > 0 ? C.tangent : "#d9d0be"} pointerEvents="none" />
                  <text x={240} y={78} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={e > 0 ? C.tangent : e < 0 ? C.curve : C.muted} pointerEvents="none">
                    {e > 0 ? "espontánea ✓" : e === 0 ? "0 V · iguales" : "no espontánea"}
                  </text>

                  <path d="M170,150 L170,110 L310,110 L310,150" fill="none" stroke={C.muted} strokeWidth={8} strokeLinecap="round" opacity={0.5} pointerEvents="none" />
                  <rect x={150} y={272} width={180} height={26} rx={9} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} pointerEvents="none" />
                  <text x={240} y={289} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.muted} pointerEvents="none">
                    {solved ? "1,56 V exactos ✓" : "objetivo: 1,56 V"}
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
