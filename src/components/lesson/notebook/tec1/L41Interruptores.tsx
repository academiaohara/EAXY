"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Battery, Lamp, Wire } from "../fq3/circuito";
import { Dot, PushButton, Switch } from "./circuitos";

/** Tecnología 1.º ESO · 06 Iniciación a la electricidad · 4. Interruptores, pulsadores y lámparas. */

/** Reto: luz de escalera con dos conmutadores. Los dos cables entre ellos salen de los bornes a1 y a2 del conmutador A
 *  y cada uno puede llegar al borne b1 o b2 de B. Funciona si llegan a bornes distintos. */
type State = { t1: 1 | 2; t2: 1 | 2; a: 1 | 2; b: 1 | 2; checked: boolean };
const INITIAL: State = { t1: 1, t2: 1, a: 1, b: 2, checked: false };
const side = (v: unknown, d: 1 | 2): 1 | 2 => (v === 1 || v === 2 ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t1: side(s.t1, 1), t2: side(s.t2, 1), a: side(s.a, 1), b: side(s.b, 2), checked: s.checked === true };
};

/** ¿Luce la lámpara? El conmutador A elige un cable y el B, un borne de llegada. */
export const lit = (t1: 1 | 2, t2: 1 | 2, a: 1 | 2, b: 1 | 2) => (a === 1 ? t1 : t2) === b;

export function checkStairs(t1: 1 | 2, t2: 1 | 2) {
  if (t1 !== t2) return { ok: true, message: "Conseguido: cada cable llega a un borne distinto de B. Al cambiar cualquiera de los dos conmutadores, la luz cambia: se enciende y se apaga desde los dos pisos." };
  return { ok: false, message: `Los dos cables llegan al borne b${t1}. Si el conmutador de arriba está en b${t1 === 1 ? 2 : 1}, la luz no se enciende nunca desde abajo.` };
}

/** Dibujo del reto. */
const AX = 150;
const BX = 330;
const Y = 160;
const A_OUT = { 1: [AX + 20, Y - 22], 2: [AX + 20, Y + 22] } as const;
const B_IN = { 1: [BX - 20, Y - 22], 2: [BX - 20, Y + 22] } as const;

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

export default function L41Interruptores() {
  const [state, setState] = useNotebookState("tec1-41", INITIAL, validate);
  const result = state.checked ? checkStairs(state.t1, state.t2) : null;
  const solved = result?.ok === true;
  const on = lit(state.t1, state.t2, state.a, state.b);
  const flipA = () => setState((s) => ({ ...s, a: s.a === 1 ? 2 : 1 }));
  const flipB = () => setState((s) => ({ ...s, b: s.b === 1 ? 2 : 1 }));
  const move = (k: 1 | 2) => setState((s) => (k === 1 ? { ...s, t1: s.t1 === 1 ? 2 : 1, checked: false } : { ...s, t2: s.t2 === 1 ? 2 : 1, checked: false }));
  const travellers = [
    { k: 1 as const, from: A_OUT[1], to: B_IN[state.t1] },
    { k: 2 as const, from: A_OUT[2], to: B_IN[state.t2] },
  ];

  const pages: NotebookPage[] = [
    {
      title: "Interruptor, pulsador y conmutador",
      beats: 3,
      tutor: {
        say: ["Los tres abren o cierran el paso de la corriente; cambia cómo se quedan al soltarlos."],
        doubts: [{ id: "nevera", label: "¿Y la luz de la nevera?", message: "Es un pulsador normalmente cerrado: en reposo deja pasar la corriente y al cerrar la puerta lo pulsa y la corta." }],
      },
    },
    {
      title: "Lámparas: luz y calor",
      beats: 2,
      tutor: {
        say: ["Dos lámparas que dan la misma luz pueden gastar energías muy distintas."],
        doubts: [{ id: "led", label: "¿Por qué el LED casi no se calienta?", message: "Emite luz directamente en el diodo, sin calentar un filamento al rojo blanco." }],
      },
    },
    {
      title: "Luz de escalera",
      done: solved,
      tutor: {
        say: ["Conecta los dos cables que van de un conmutador al otro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba los cuatro casos: cada vez que cambies un conmutador, la luz tiene que cambiar." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-41" title="Interruptores, pulsadores y lámparas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · se queda, vuelve o elige camino">Interruptor, pulsador y conmutador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Interruptor: abre o cierra el circuito y se queda en esa posición. La luz de una habitación.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsador: cierra el circuito solo mientras se mantiene pulsado. El timbre o el botón del ascensor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Conmutador: tiene dos salidas y manda la corriente por una de ellas. Con dos se controla una luz desde dos sitios.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Símbolos de interruptor, pulsador y conmutador">
                    <line x1={150} x2={196} y1={70} y2={70} stroke={C.ink} strokeWidth={2} />
                    <line x1={224} x2={270} y1={70} y2={70} stroke={C.ink} strokeWidth={2} />
                    <Switch x={210} y={70} closed={false} />
                    <text x={300} y={74} fontSize={12} fill={C.curve}>
                      interruptor
                    </text>
                    {beat >= 1 && <line x1={150} x2={196} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 1 && <line x1={224} x2={270} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 1 && <PushButton x={210} y={160} />}
                    {beat >= 1 && (
                      <text x={300} y={164} fontSize={12} fill={C.secant}>
                        pulsador
                      </text>
                    )}
                    {beat >= 2 && <line x1={150} x2={192} y1={250} y2={250} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && <Dot x={192} y={250} />}
                    {beat >= 2 && <line x1={192} y1={250} x2={226} y2={232} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && <Dot x={228} y={230} />}
                    {beat >= 2 && <Dot x={228} y={270} />}
                    {beat >= 2 && <line x1={228} x2={270} y1={230} y2={230} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && <line x1={228} x2={270} y1={270} y2={270} stroke={C.ink} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={300} y={254} fontSize={12} fill={C.tangent}>
                        conmutador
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
              <PageHeading eyebrow="Explicar · incandescente frente a LED">Lámparas: luz y calor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Incandescente: un filamento se calienta hasta brillar. La mayor parte de la energía se pierde en calor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>LED: un diodo emite luz directamente. Una LED de 8 W da una luz parecida a una incandescente de 60 W.</p>
                    <Note tone="blue">60 ÷ 8 = 7,5: la LED gasta unas siete veces y media menos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencia de una lámpara incandescente de 60 W y de una LED de 8 W">
                    <line x1={60} x2={420} y1={260} y2={260} stroke={C.ink} />
                    <rect x={120} y={260 - 60 * 3} width={70} height={60 * 3} fill={`${C.derivative}44`} stroke={C.derivative} />
                    <rect x={120} y={260 - 8 * 3} width={70} height={8 * 3} fill={`${C.secant}aa`} />
                    <text x={155} y={64} textAnchor="middle" fontSize={12} fill={C.derivative}>
                      60 W
                    </text>
                    <text x={155} y={284} textAnchor="middle" fontSize={12} fill={C.ink}>
                      incandescente
                    </text>
                    <text x={200} y={160} fontSize={11} fill={C.derivative}>
                      calor
                    </text>
                    <text x={200} y={252} fontSize={11} fill={C.secant}>
                      luz
                    </text>
                    {beat >= 1 && <rect x={290} y={260 - 8 * 3} width={70} height={8 * 3} fill={`${C.secant}aa`} stroke={C.secant} />}
                    {beat >= 1 && (
                      <text x={325} y={226} textAnchor="middle" fontSize={12} fill={C.secant}>
                        8 W
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={325} y={284} textAnchor="middle" fontSize={12} fill={C.ink}>
                        LED
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Luz de escalera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La luz de una escalera tiene un conmutador abajo (A) y otro arriba (B). Conecta los dos cables que van de A a B para que la luz se pueda encender y apagar desde cualquiera de los dos.</p>
                <p className="nb-caption">Pulsa un cable para cambiar el borne al que llega. Pulsa un conmutador para probarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: dos conmutadores que controlan una lámpara">
                  <Wire points={[[60, 220], [60, Y], [AX - 20, Y]]} />
                  <Wire points={[[BX + 20, Y], [420, Y], [420, 207]]} />
                  <Wire points={[[420, 233], [420, 280], [60, 280], [60, 220]]} />
                  <Battery x={60} y={220} />
                  <Lamp x={420} y={220} glow={on ? 0.9 : 0} />
                  {travellers.map(({ k, from, to }) => (
                    <g
                      key={k}
                      role="button"
                      tabIndex={0}
                      aria-label={`cable desde a${k}: llega a b${k === 1 ? state.t1 : state.t2}`}
                      onClick={() => move(k)}
                      onKeyDown={onKey(() => move(k))}
                      style={{ cursor: "pointer" }}
                    >
                      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke="transparent" strokeWidth={14} />
                      <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={solved ? C.tangent : k === 1 ? C.curve : C.secant} strokeWidth={2.4} />
                    </g>
                  ))}
                  {[
                    { name: "A", x: AX, pos: state.a, flip: flipA, dir: 1 },
                    { name: "B", x: BX, pos: state.b, flip: flipB, dir: -1 },
                  ].map(({ name, x, pos, flip, dir }) => {
                    const common = [x - 20 * dir, Y];
                    const out = [x + 20 * dir, pos === 1 ? Y - 22 : Y + 22];
                    return (
                      <g key={name} role="button" tabIndex={0} aria-label={`conmutador ${name}: en el borne ${name.toLowerCase()}${pos}`} onClick={flip} onKeyDown={onKey(flip)} style={{ cursor: "pointer" }}>
                        <rect x={x - 28} y={Y - 34} width={56} height={68} rx={6} fill="transparent" stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={common[0]} y1={common[1]} x2={out[0] - 3 * dir} y2={out[1]} stroke={C.ink} strokeWidth={2.4} />
                        <Dot x={common[0]} y={common[1]} />
                        <Dot x={x + 20 * dir} y={Y - 22} />
                        <Dot x={x + 20 * dir} y={Y + 22} />
                        <text x={x} y={Y + 52} textAnchor="middle" fontSize={12} fill={C.ink}>
                          {name === "A" ? "A · abajo" : "B · arriba"}
                        </text>
                      </g>
                    );
                  })}
                  <text x={AX + 26} y={Y - 26} fontSize={10} fill={C.muted}>
                    a1
                  </text>
                  <text x={AX + 26} y={Y + 34} fontSize={10} fill={C.muted}>
                    a2
                  </text>
                  <text x={BX - 26} y={Y - 26} textAnchor="end" fontSize={10} fill={C.muted}>
                    b1
                  </text>
                  <text x={BX - 26} y={Y + 34} textAnchor="end" fontSize={10} fill={C.muted}>
                    b2
                  </text>
                  <text x={420} y={302} textAnchor="middle" fontSize={12} fill={on ? C.secant : C.muted}>
                    {on ? "luce" : "apagada"}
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
