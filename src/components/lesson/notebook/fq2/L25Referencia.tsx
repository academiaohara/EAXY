"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";

/** Física y Química 2.º ESO · 06 El movimiento · 1. Sistema de referencia, trayectoria y desplazamiento. */

/** Recta de la calle: de −200 m a 400 m. */
const X = (m: number) => 60 + (m + 200) * 0.6;
const LINE_Y = 200;
export const KIOSK = 300;

/** Reto: ir de casa (0) al quiosco (300 m) y volver hasta un punto; recorrer 500 m y desplazarse +100 m. */
type State = { end: number; checked: boolean };
const INITIAL: State = { end: 300, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.end === "number" && Number.isInteger(s.end / 50) && s.end >= -200 && s.end <= 400;
  return { end: ok ? (s.end as number) : 300, checked: s.checked === true };
};

/** Distancia recorrida y desplazamiento del viaje 0 → 300 → end. */
export const trip = (end: number) => ({ distance: KIOSK + Math.abs(end - KIOSK), displacement: end });

export function checkTrip(end: number) {
  const t = trip(end);
  if (t.distance === 500 && t.displacement === 100)
    return { ok: true, message: "Conseguido: 300 m de ida y 200 de vuelta suman 500 m recorridos, pero acabas solo 100 m a la derecha de casa." };
  if (t.distance !== 500) return { ok: false, message: `Has recorrido ${t.distance} m en total; tienen que ser 500 m.` };
  return { ok: false, message: `Recorres 500 m, pero acabas en ${num(t.displacement)} m: el desplazamiento tiene que ser +100 m.` };
}

function Street({ children, marks = true }: { children?: ReactNode; marks?: boolean }) {
  return (
    <>
      <line x1={X(-200)} x2={X(400) + 10} y1={LINE_Y} y2={LINE_Y} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: 13 }, (_, i) => -200 + i * 50).map((m) => (
        <g key={m}>
          <line x1={X(m)} x2={X(m)} y1={LINE_Y - (m % 100 === 0 ? 6 : 3)} y2={LINE_Y + (m % 100 === 0 ? 6 : 3)} stroke={C.ink} />
          {m % 100 === 0 && (
            <text x={X(m)} y={LINE_Y + 22} textAnchor="middle" fontSize={12} fill={m === 0 ? C.ink : C.muted}>
              {num(m)}
            </text>
          )}
        </g>
      ))}
      <text x={X(400) + 14} y={LINE_Y + 22} fontSize={12} fill={C.muted}>
        m
      </text>
      {marks && (
        <>
          <path d={`M${X(0) - 12},${LINE_Y - 20} l12,-12 l12,12 v14 h-24 z`} fill="#fffef7" stroke={C.ink} />
          <text x={X(0)} y={LINE_Y - 42} textAnchor="middle" fontSize={12} fill={C.ink}>
            casa
          </text>
          <rect x={X(KIOSK) - 10} y={LINE_Y - 30} width={20} height={22} fill={`${C.secant}33`} stroke={C.secant} />
          <text x={X(KIOSK)} y={LINE_Y - 38} textAnchor="middle" fontSize={12} fill={C.secant}>
            quiosco
          </text>
        </>
      )}
      {children}
    </>
  );
}

const arrow = (from: number, to: number, y: number, color: string) => (
  <path d={`M${X(from)},${y} H${X(to)} l${to > from ? -8 : 8},-5 m${to > from ? 8 : -8},5 l${to > from ? -8 : 8},5`} stroke={color} strokeWidth={2.4} fill="none" />
);

export default function L25Referencia() {
  const [state, setState] = useNotebookState("fq2-25", INITIAL, validate);
  const result = state.checked ? checkTrip(state.end) : null;
  const t = trip(state.end);

  const pages: NotebookPage[] = [
    {
      title: "Sistema de referencia",
      beats: 2,
      tutor: {
        say: ["Para decir dónde está algo hace falta un punto de partida y un sentido: el sistema de referencia."],
        doubts: [{ id: "reposo", label: "¿Algo puede estar quieto y moverse a la vez?", message: "Sí: sentado en el tren estás quieto respecto al vagón y te mueves respecto a la vía. Depende de la referencia." }],
      },
    },
    {
      title: "Distancia y desplazamiento",
      beats: 2,
      tutor: {
        say: ["La distancia recorrida suma todo el camino; el desplazamiento solo mira dónde empiezas y dónde acabas."],
        doubts: [{ id: "cero", label: "¿Puede ser cero el desplazamiento?", message: "Sí: si vuelves al punto de partida, el desplazamiento es 0 aunque hayas andado mucho." }],
      },
    },
    {
      title: "Ajusta la vuelta",
      done: result?.ok === true,
      tutor: {
        say: ["Vas de casa al quiosco y luego vuelves un trozo. Decide dónde paras."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La ida ya son 300 m. Para sumar 500 m, la vuelta tiene que medir 200 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-25" title="Sistema de referencia, trayectoria y desplazamiento" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · desde dónde se mide">Sistema de referencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tomamos la casa como <strong>origen</strong> (0 m) y la derecha como sentido positivo. La posición del quiosco es +300 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El parque, a la izquierda, está en −150 m: el signo dice hacia qué lado del origen.</p>
                    <Note tone="blue">Un cuerpo se mueve si cambia su posición respecto al sistema de referencia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Calle con la casa como origen">
                    <Street>
                      {arrow(0, 100, 120, C.curve)}
                      <text x={X(50)} y={110} textAnchor="middle" fontSize={12} fill={C.curve}>
                        +
                      </text>
                      {beat >= 1 && (
                        <>
                          <circle cx={X(-150)} cy={LINE_Y - 16} r={10} fill={`${C.tangent}55`} stroke={C.tangent} />
                          <text x={X(-150)} y={LINE_Y - 34} textAnchor="middle" fontSize={12} fill={C.tangent}>
                            parque
                          </text>
                        </>
                      )}
                    </Street>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · camino frente a cambio de posición">Distancia y desplazamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Vas al quiosco (300 m) y vuelves 100 m. La <strong>trayectoria</strong> es el camino; su longitud es la distancia recorrida: 400 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Empiezas en 0 m y acabas en +200 m: el <strong>desplazamiento</strong> es +200 m.</p>
                    <Note tone="green">Desplazamiento = posición final − posición inicial.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ida al quiosco y vuelta parcial">
                    <Street>
                      {arrow(0, 300, 100, C.curve)}
                      {arrow(300, 200, 130, C.derivative)}
                      {beat >= 1 && arrow(0, 200, 270, C.tangent)}
                      {beat >= 1 && (
                        <text x={X(100)} y={292} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          desplazamiento +200 m
                        </text>
                      )}
                    </Street>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta la vuelta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sales de casa, llegas al quiosco y vuelves hacia casa. Para donde tengas que parar para haber recorrido 500 m con un desplazamiento de +100 m.</p>
                <p className="nb-caption">Arrastra el punto de llegada por la calle.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir el punto de llegada">
                  <Street>
                    {arrow(0, 300, 90, C.curve)}
                    {state.end !== KIOSK && arrow(300, state.end, 120, C.derivative)}
                    {state.end !== 0 && arrow(0, state.end, 270, solved ? C.tangent : C.secant)}
                    <text x={60} y={40} fontSize={14} fill={C.ink}>
                      {`distancia recorrida: ${t.distance} m`}
                    </text>
                    <text x={60} y={62} fontSize={14} fill={solved ? C.tangent : C.secant}>
                      {`desplazamiento: ${t.displacement > 0 ? "+" : ""}${num(t.displacement)} m`}
                    </text>
                    <DraggablePoint
                      x={X(state.end)}
                      y={LINE_Y}
                      label={`Punto de llegada: ${num(state.end)} m`}
                      color={C.point}
                      step={30}
                      onMove={(mx) => {
                        const m = Math.max(-200, Math.min(400, Math.round((mx - 60) / 0.6 / 50) * 50 - 200));
                        setState((s) => (s.end === m ? s : { end: m, checked: false }));
                      }}
                    />
                  </Street>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
