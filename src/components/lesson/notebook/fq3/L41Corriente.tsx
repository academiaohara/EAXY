"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Battery, Lamp, Meter, Wire } from "./circuito";

/** Física y Química 3.º ESO · 09 Electricidad · 2. Corriente eléctrica, intensidad y tensión. */

/** Reto: colocar el amperímetro y el voltímetro en su sitio (serie o paralelo con la bombilla). */
export type Place = "serie" | "paralelo";
type State = { amp: Place; volt: Place; checked: boolean };
const INITIAL: State = { amp: "paralelo", volt: "serie", checked: false };
const isPlace = (v: unknown): v is Place => v === "serie" || v === "paralelo";
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return isPlace(s.amp) && isPlace(s.volt) ? { amp: s.amp, volt: s.volt, checked: s.checked === true } : INITIAL;
};

/** Intensidad (A) y tensión (V) a partir de carga, tiempo y energía. */
export const intensity = (Q: number, t: number) => Q / t;
export const voltage = (E: number, Q: number) => E / Q;

export function checkMeters(amp: Place, volt: Place) {
  if (amp === "serie" && volt === "paralelo") return { ok: true, message: "Conseguido: el amperímetro en serie lo atraviesa toda la corriente; el voltímetro en paralelo compara la energía de las cargas antes y después de la bombilla." };
  const notes = [
    amp === "paralelo" && "El amperímetro tiene que estar en serie: toda la corriente debe pasar por él. En paralelo, casi toda se iría por él y no por la bombilla.",
    volt === "serie" && "El voltímetro va en paralelo, entre los dos extremos de la bombilla. En serie cortaría la corriente: la bombilla se apaga.",
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

/** Circuito: pila a la izquierda, bombilla a la derecha; los aparatos se colocan según `amp` y `volt`. */
function Circuit({ amp, volt, interactive, onAmp, onVolt, done }: { amp: Place; volt: Place; interactive: boolean; onAmp?: () => void; onVolt?: () => void; done?: boolean }) {
  const ok = amp === "serie" && volt === "paralelo";
  const lit = volt === "paralelo" && amp === "serie";
  const press = (fn?: () => void) =>
    interactive && fn
      ? {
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
        }
      : {};
  const wire = done ? C.tangent : C.ink;
  return (
    <g>
      <Wire points={[[90, 150], [90, 60], [380, 60], [380, 130]]} color={wire} />
      <Wire points={[[90, 190], [90, 260], [380, 260], [380, 186]]} color={wire} />
      <Battery x={90} y={170} label="4,5 V" />
      <Lamp x={380} y={158} glow={lit ? 1 : 0} />
      {/* Amperímetro: en serie, sobre el cable de arriba; en paralelo, puenteando la bombilla por la derecha. */}
      <g {...press(onAmp)} aria-label={interactive ? `Amperímetro en ${amp}. Pulsa para cambiarlo de sitio` : undefined}>
        {amp === "serie" ? (
          <Meter x={235} y={60} letter="A" reading={ok ? "0,3 A" : undefined} />
        ) : (
          <>
            <Wire points={[[380, 80], [440, 80], [440, 143]]} color={C.derivative} />
            <Wire points={[[440, 173], [440, 240], [380, 240]]} color={C.derivative} />
            <Meter x={440} y={158} letter="A" color={C.derivative} />
          </>
        )}
      </g>
      {/* Voltímetro: en paralelo, entre los extremos de la bombilla; en serie, en el cable de abajo. */}
      <g {...press(onVolt)} aria-label={interactive ? `Voltímetro en ${volt}. Pulsa para cambiarlo de sitio` : undefined}>
        {volt === "paralelo" ? (
          <>
            <Wire points={[[380, 100], [295, 100], [295, 143]]} color={C.curve} />
            <Wire points={[[295, 173], [295, 220], [380, 220]]} color={C.curve} />
            <Meter x={295} y={158} letter="V" color={C.curve} />
            {ok && (
              <text x={275} y={163} textAnchor="end" fontSize={12} fill={C.curve}>
                4,5 V
              </text>
            )}
          </>
        ) : (
          <Meter x={235} y={260} letter="V" color={C.derivative} />
        )}
      </g>
    </g>
  );
}

export default function L41Corriente() {
  const [state, setState] = useNotebookState("fq3-41", INITIAL, validate);
  const result = state.checked ? checkMeters(state.amp, state.volt) : null;
  const solved = result?.ok === true;
  const flip = (p: Place): Place => (p === "serie" ? "paralelo" : "serie");

  const pages: NotebookPage[] = [
    {
      title: "Corriente y circuito",
      beats: 2,
      tutor: {
        say: ["La corriente eléctrica es un movimiento ordenado de cargas por un conductor."],
        doubts: [{ id: "sentido", label: "¿Hacia dónde van los electrones?", message: "Del polo negativo al positivo. Por convenio histórico, el sentido de la corriente se dibuja al revés." }],
      },
    },
    {
      title: "Intensidad y tensión",
      beats: 2,
      tutor: {
        say: ["La intensidad dice cuánta carga pasa por segundo; la tensión, cuánta energía lleva cada culombio."],
        doubts: [{ id: "alterna", label: "¿Continua o alterna?", message: "La de una pila va siempre en el mismo sentido (continua). La de los enchufes cambia de sentido 50 veces por segundo (alterna)." }],
      },
    },
    {
      title: "Conecta los aparatos de medida",
      done: solved,
      tutor: {
        say: ["Quieres medir la intensidad que pasa por la bombilla y la tensión entre sus extremos. Coloca bien el amperímetro y el voltímetro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El amperímetro cuenta la corriente que lo atraviesa; el voltímetro compara dos puntos del circuito." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-41" title="Corriente eléctrica, intensidad y tensión" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un camino cerrado">Corriente y circuito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un circuito necesita un <strong>generador</strong> (la pila), <strong>cables</strong>, <strong>receptores</strong> (la bombilla) y un interruptor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La corriente solo circula si el circuito está <strong>cerrado</strong>. La pila da energía a las cargas y la bombilla la convierte en luz y calor.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito con una pila y una bombilla">
                    <Wire points={[[90, 150], [90, 60], [380, 60], [380, 130]]} />
                    <Wire points={[[90, 190], [90, 260], [beat >= 1 ? 380 : 230, beat >= 1 ? 260 : 248], ...(beat >= 1 ? ([[380, 186]] as [number, number][]) : [])]} />
                    <Battery x={90} y={170} label="4,5 V" />
                    <Lamp x={380} y={158} glow={beat >= 1 ? 1 : 0} label={beat >= 1 ? "circuito cerrado" : "circuito abierto"} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · amperios y voltios">Intensidad y tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="I = \dfrac{Q}{t}\ (\text{A}) \qquad V = \dfrac{E}{Q}\ (\text{V})" />
                    <p>6 C en 3 s: 2 A. Una pila de 4,5 V da 4,5 J a cada culombio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La intensidad se mide con un <strong>amperímetro</strong>; la tensión, con un <strong>voltímetro</strong>.</p>
                    <Note tone="blue">1 A = 1000 mA.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Amperímetro y voltímetro">
                    <Meter x={160} y={150} letter="A" />
                    <text x={160} y={200} textAnchor="middle" fontSize={13} fill={C.ink}>
                      amperímetro
                    </text>
                    {beat >= 1 && (
                      <>
                        <Meter x={320} y={150} letter="V" color={C.curve} />
                        <text x={320} y={200} textAnchor="middle" fontSize={13} fill={C.ink}>
                          voltímetro
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Conecta los aparatos de medida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quieres medir la intensidad que pasa por la bombilla y la tensión entre sus extremos. ¿Dónde va cada aparato: en serie o en paralelo con la bombilla?</p>
                <p className="nb-caption">Pulsa un aparato para cambiarlo de sitio.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: colocar el amperímetro y el voltímetro">
                  <Circuit
                    amp={state.amp}
                    volt={state.volt}
                    interactive
                    done={solved}
                    onAmp={() => setState((s) => ({ ...s, amp: flip(s.amp), checked: false }))}
                    onVolt={() => setState((s) => ({ ...s, volt: flip(s.volt), checked: false }))}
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
