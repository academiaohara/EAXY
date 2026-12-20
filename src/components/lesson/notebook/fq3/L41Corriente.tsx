"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { Battery, Lamp, Meter, Wire } from "./circuito";
import { PilaPetaca } from "./electricidad";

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
      <Wire points={[[90, 150], [90, 60], [380, 60], [380, 145]]} color={wire} />
      <Wire points={[[90, 190], [90, 252], [380, 252], [380, 171]]} color={wire} />
      {ok && <path d="M90 150V60H380V145M380 171V252H90V190" stroke="#38b69a" strokeLinecap="round"
        strokeWidth={4} strokeDasharray="3 24" fill="none" pointerEvents="none">
        <animate attributeName="stroke-dashoffset" from="0" to="-27" dur="1.1s" repeatCount="indefinite" />
      </path>}
      <Battery x={90} y={170} label="4,5 V" />
      <Lamp x={380} y={158} glow={ok ? 1 : 0} />
      {/* Amperímetro: en serie, sobre el cable de arriba; en paralelo, puenteando la bombilla por la derecha. */}
      <g>
        {amp === "serie" ? (
          <Meter x={235} y={60} letter="A" reading={ok ? "0,3 A" : undefined} />
        ) : (
          <>
            <Wire points={[[380, 80], [440, 80], [440, 143]]} color={C.derivative} />
            <Wire points={[[440, 173], [440, 232], [380, 232]]} color={C.derivative} />
            <circle cx={380} cy={80} r={3.5} fill={C.derivative} />
            <circle cx={380} cy={232} r={3.5} fill={C.derivative} />
            <Meter x={440} y={158} letter="A" color={C.derivative} />
          </>
        )}
      </g>
      {/* Voltímetro: en paralelo, entre los extremos de la bombilla; en serie, en el cable de abajo. */}
      <g>
        {volt === "paralelo" ? (
          <>
            <Wire points={[[380, 100], [295, 100], [295, 143]]} color={C.curve} />
            <Wire points={[[295, 173], [295, 214], [380, 214]]} color={C.curve} />
            <circle cx={380} cy={100} r={3.5} fill={C.curve} />
            <circle cx={380} cy={214} r={3.5} fill={C.curve} />
            <Meter x={295} y={158} letter="V" color={C.curve} />
            {ok && (
              <text x={273} y={163} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.curve}>
                4,5 V
              </text>
            )}
          </>
        ) : (
          <Meter x={235} y={252} letter="V" color={C.derivative} />
        )}
      </g>
      {interactive && <>
        <circle {...press(onAmp)} aria-label={`Amperímetro en ${amp}. Pulsa para cambiarlo de sitio`}
          cx={amp==="serie"?235:440} cy={amp==="serie"?60:158} r={23} fill="transparent" pointerEvents="all" />
        <circle {...press(onVolt)} aria-label={`Voltímetro en ${volt}. Pulsa para cambiarlo de sitio`}
          cx={volt==="serie"?235:295} cy={volt==="serie"?252:158} r={23} fill="transparent" pointerEvents="all" />
      </>}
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
    <Notebook lessonId="fq3-41" title="Corriente eléctrica, intensidad y tensión" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const closed = beat >= 1;
          return (
            <>
              <PageHeading eyebrow="Explicar; un camino cerrado">Corriente y circuito</PageHeading>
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
                    <g pointerEvents="none">
                      <PilaPetaca x={42} y={54} w={34} h={46} />
                    </g>
                    <Wire points={[[100, 146], [100, 62], [380, 62], [380, 143]]} />
                    <Wire points={[[100, 186], [100, 246], [210, 246]]} />
                    <Wire points={[[270, 246], [380, 246], [380, 169]]} />
                    {/* Interruptor */}
                    <circle cx={210} cy={246} r={4} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={270} cy={246} r={4} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <line x1={214} y1={246} x2={closed ? 266 : 258} y2={closed ? 246 : 224} stroke={closed ? C.tangent : C.derivative} strokeWidth={2.5} strokeLinecap="round" />

                    {closed && <Arrow x1={206} y1={46} x2={278} y2={46} color={C.secant} label="I" labelSide="above" width={2.4} />}
                    <Battery x={100} y={166} label="4,5 V" />
                    <Lamp x={380} y={156} glow={closed ? 1 : 0} />

                    <rect x={92} y={274} width={296} height={28} rx={9} fill={closed ? `${C.tangent}16` : "#fffef7"} stroke={closed ? C.tangent : C.derivative} strokeWidth={1.1} />
                    <text x={240} y={292} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={closed ? C.tangent : C.derivative}>
                      {closed ? "Interruptor cerrado → la bombilla luce" : "Interruptor abierto → no hay corriente"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; amperios y voltios">Intensidad y tensión</PageHeading>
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
                    {/* Tarjeta amperímetro */}
                    <rect x={28} y={40} width={198} height={240} rx={12} fill="#fffef7" stroke={C.point} strokeWidth={1.5} />
                    <text x={127} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                      Amperímetro
                    </text>
                    <line x1={62} x2={192} y1={132} y2={132} stroke={C.ink} strokeWidth={2} />
                    <Meter x={127} y={132} letter="A" />
                    <text x={127} y={184} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                      mide I = Q / t (A)
                    </text>
                    <rect x={54} y={216} width={146} height={28} rx={9} fill={`${C.point}16`} />
                    <text x={127} y={234} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                      se conecta en serie
                    </text>

                    {/* Tarjeta voltímetro */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={254} y={40} width={198} height={240} rx={12} fill="#fffef7" stroke={C.curve} strokeWidth={1.5} />
                      <text x={353} y={70} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                        Voltímetro
                      </text>
                      <Wire points={[[288, 152], [418, 152]]} />
                      <Wire points={[[314, 152], [314, 114], [392, 114], [392, 152]]} color={C.curve} />
                      <Meter x={353} y={114} letter="V" color={C.curve} />
                      <text x={353} y={184} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        mide V = E / Q (V)
                      </text>
                      <rect x={280} y={216} width={146} height={28} rx={9} fill={`${C.curve}16`} />
                      <text x={353} y={234} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        se conecta en paralelo
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Conecta los aparatos de medida</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quieres medir la intensidad que pasa por la bombilla y la tensión entre sus extremos. ¿Dónde va cada aparato: en serie o en paralelo con la bombilla?</p>
                <p className="nb-caption">Pulsa A o V para cambiar la conexión. Cuando se encienda la bombilla, sigue los puntos verdes para ver el sentido convencional de la corriente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: colocar el amperímetro y el voltímetro">
                  <Circuit
                    amp={state.amp}
                    volt={state.volt}
                    interactive
                    done={solved}
                    onAmp={() => setState((s) => ({ ...s, amp: flip(s.amp), checked: false }))}
                    onVolt={() => setState((s) => ({ ...s, volt: flip(s.volt), checked: false }))}
                  />
                  <rect x={44} y={280} width={392} height={28} rx={9} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} pointerEvents="none" />
                  <text x={240} y={298} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.muted} pointerEvents="none">
                    {`Amperímetro: ${state.amp} · Voltímetro: ${state.volt} (pulsa A o V)`}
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
