"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { Agarre } from "../interactivos/Agarre";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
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
      <rect x={X(-200) - 6} y={LINE_Y - 5} width={X(400) - X(-200) + 18} height={10} rx={3} fill="#7e91a7" />
      <line x1={X(-200) - 6} x2={X(400) + 12} y1={LINE_Y - 5} y2={LINE_Y - 5} stroke={C.ink} strokeWidth={1.2} />
      <line x1={X(-200) - 6} x2={X(400) + 12} y1={LINE_Y + 5} y2={LINE_Y + 5} stroke={C.ink} strokeWidth={1.2} />
      <line x1={X(-200)} x2={X(400) + 6} y1={LINE_Y} y2={LINE_Y} stroke="#ffffff" strokeWidth={1.2} strokeDasharray="8 6" opacity={0.9} />
      {Array.from({ length: 13 }, (_, i) => -200 + i * 50).map((m) => (
        <g key={m}>
          <line x1={X(m)} x2={X(m)} y1={LINE_Y + 5} y2={LINE_Y + (m % 100 === 0 ? 12 : 9)} stroke={m === 0 ? C.ink : C.muted} strokeWidth={m === 0 ? 1.8 : 1.1} />
          {m % 100 === 0 && (
            <text x={X(m)} y={LINE_Y + 26} textAnchor="middle" fontSize={12} fontWeight={m === 0 ? 700 : 400} fill={m === 0 ? C.ink : C.muted}>
              {num(m)}
            </text>
          )}
        </g>
      ))}
      <text x={X(400) + 18} y={LINE_Y + 26} fontSize={12} fill={C.muted}>
        m
      </text>
      {marks && (
        <>
          <g transform={`translate(${X(0)} ${LINE_Y - 5})`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round">
            <path d="M-19 0 V-25 L0 -40 L19 -25 V0 Z" fill="#ffedc5" />
            <path d="M9 -32 V-42 H15 V-27" fill="#df8665" />
            <path d="M-24 -25 L0 -45 L24 -25 L20 -21 L0 -37 L-20 -21 Z" fill="#c6553b" />
            <path d="M-5 0 V-16 H5 V0 Z" fill="#a35132" />
            <circle cx={0} cy={-26} r={4} fill="#b9ddf8" />
            {[-13, 13].map((x) => <rect key={x} x={x - 3} y={-18} width={6} height={9} fill="#b9ddf8" />)}
            <text y={-53} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink} stroke="none">Casa · 0 m</text>
          </g>
          <g transform={`translate(${X(KIOSK)} ${LINE_Y - 5})`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round">
            <rect x={-21} y={-31} width={42} height={31} rx={2} fill="#9ad7c8" />
            <path d="M-16 -23 H16 V-9 H-16 Z" fill="#fffef7" />
            {["#426ea0", "#dd8456", "#569d88", "#f0c05e"].map((fill, i) => (
              <rect key={fill} x={-13 + i * 7} y={-18 + i % 2 * 3} width={5} height={9 - i % 2 * 3} fill={fill} stroke="none" />
            ))}
            <path d="M-24 -9 H24" strokeWidth={3} />
            <path d="M-21 -42 H21 L28 -28 H-28 Z" fill="#fff8e6" />
            {[-3, -1, 1, 3].map((i) => (
              <path key={i} d={`M${6 * i - 3} -42 h6 L${8 * i + 4} -28 h-8 Z`} fill="#d56839" stroke="none" />
            ))}
            <path d="M-28 -28 H28" />
            <text y={-53} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.secant} stroke="none">Quiosco · +300 m</text>
          </g>
        </>
      )}
      {children}
    </>
  );
}

const arrow = (from: number, to: number, y: number, color: string) => {
  const x0 = X(from);
  const x1 = X(to);
  if (Math.abs(x1 - x0) < 4) return null;
  const dir = x1 > x0 ? 1 : -1;
  return (
    <g>
      <line x1={x0} x2={x1 - dir * 6} y1={y} y2={y} stroke={color} strokeWidth={2.2} strokeLinecap="round" />
      <path d={arrowHeadPath(x0, y, x1, y, 8)} fill={color} />
    </g>
  );
};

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
    <Notebook lessonId="fq2-25" title="Sistema de referencia, trayectoria y desplazamiento" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; desde dónde se mide">Sistema de referencia</PageHeading>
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
                      <line x1={X(0)} x2={X(0)} y1={76} y2={LINE_Y - 74} stroke={C.muted} strokeWidth={1.1} strokeDasharray="3 4" />
                      {arrow(0, 140, 102, C.curve)}
                      <text x={X(0) + 10} y={90} textAnchor="start" fontSize={12} fontWeight={600} fill={C.curve}>
                        sentido positivo (+)
                      </text>
                      {beat >= 1 && (
                        <>
                          {arrow(0, -150, 102, C.tangent)}
                          <text x={X(0) - 10} y={90} textAnchor="end" fontSize={12} fontWeight={600} fill={C.tangent}>
                            sentido negativo (−)
                          </text>
                          <line x1={X(-150) - 6} x2={X(-150) - 6} y1={LINE_Y - 5} y2={LINE_Y - 16} stroke="#78350f" strokeWidth={2.2} />
                          <circle cx={X(-150) - 6} cy={LINE_Y - 22} r={8.5} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.2} />
                          <line x1={X(-150) + 7} x2={X(-150) + 7} y1={LINE_Y - 5} y2={LINE_Y - 14} stroke="#78350f" strokeWidth={2} />
                          <circle cx={X(-150) + 7} cy={LINE_Y - 19} r={7} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.2} />
                          <text x={X(-150)} y={LINE_Y - 37} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                            parque (−150 m)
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
              <PageHeading eyebrow="Explicar; camino frente a cambio de posición">Distancia y desplazamiento</PageHeading>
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
                    <rect x={118} y={18} width={244} height={28} rx={8} fill="#fffef7" stroke={`${C.muted}55`} strokeWidth={1.1} />
                    <text x={240} y={37} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      distancia = 300 + 100 = 400 m
                    </text>
                    <Street>
                      <line x1={X(0)} x2={X(0)} y1={86} y2={264} stroke={C.muted} strokeWidth={1} strokeDasharray="3 4" opacity={0.5} />
                      <line x1={X(200)} x2={X(200)} y1={120} y2={264} stroke={C.muted} strokeWidth={1} strokeDasharray="3 4" opacity={0.5} />
                      {arrow(0, 300, 88, C.curve)}
                      <text x={X(150)} y={77} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        ida: 300 m
                      </text>
                      {arrow(300, 200, 120, C.derivative)}
                      <text x={X(250)} y={110} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                        vuelta: 100 m
                      </text>
                      {beat >= 1 && (
                        <>
                          {arrow(0, 200, 264, C.tangent)}
                          <text x={X(100)} y={288} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.tangent}>
                            desplazamiento = +200 m
                          </text>
                        </>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la vuelta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Has pedaleado hasta el quiosco. ¿Dónde debes parar a la vuelta para recorrer 500 m en total y acabar a +100 m de casa?</p>
                <p className="nb-caption">Arrastra la bicicleta o muévela con las flechas. Cada marca de la calle representa 50 m.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir el punto de llegada">
                  <rect x={36} y={16} width={198} height={32} rx={8} fill="#fffef7" stroke={`${C.muted}55`} strokeWidth={1.1} />
                  <text x={135} y={37} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                    {`distancia: ${t.distance} m`}
                  </text>
                  <rect x={246} y={16} width={198} height={32} rx={8} fill={solved ? `${C.tangent}14` : "#fffef7"} stroke={solved ? C.tangent : `${C.secant}66`} strokeWidth={1.1} />
                  <text x={345} y={37} textAnchor="middle" fontSize={13} fontWeight={700} fill={solved ? C.tangent : C.secant}>
                    {`desplazamiento: ${t.displacement > 0 ? "+" : ""}${num(t.displacement)} m`}
                  </text>
                  <Street>
                    <line x1={X(state.end)} x2={X(state.end)} y1={120} y2={264} stroke={C.point} strokeWidth={1.1} strokeDasharray="3 4" opacity={0.6} />
                    {arrow(0, 300, 90, C.curve)}
                    <text x={X(150)} y={79} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                      ida: 300 m
                    </text>
                    {state.end !== KIOSK && (
                      <>
                        {arrow(300, state.end, 122, C.derivative)}
                        <text x={(X(300) + X(state.end)) / 2} y={112} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          {`${state.end > KIOSK ? "avance" : "vuelta"} · ${Math.abs(state.end - KIOSK)} m`}
                        </text>
                      </>
                    )}
                    {state.end !== 0 && (
                      <>
                        {arrow(0, state.end, 264, solved ? C.tangent : C.secant)}
                        <text x={(X(0) + X(state.end)) / 2} y={288} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={solved ? C.tangent : C.secant}>
                          {`desplazamiento: ${t.displacement > 0 ? "+" : ""}${num(t.displacement)} m`}
                        </text>
                      </>
                    )}
                    <Agarre x={X(state.end)} y={243} label={`Bicicleta en ${num(state.end)} m`}
                      onMove={(mx) => {
                        const end = Math.max(-200, Math.min(400, Math.round((mx - X(0)) / 30) * 50));
                        setState((s) => s.end === end ? s : { end, checked: false });
                      }}
                      onStep={(d) => setState((s) => ({ end: Math.max(-200, Math.min(400, s.end + d * 50)), checked: false }))}>
                      <g transform={`scale(${state.end > KIOSK ? 1 : -1} 1)`} stroke={C.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                        <rect x={-30} y={-15} width={60} height={30} fill="transparent" stroke="none" />
                        {[-17, 17].map((x) => <circle key={x} cx={x} cy={5} r={9} fill="#fffef7" />)}
                        <path d="M-17 5 L-7 -7 H12 L0 5 H-17 M-8 -10 L0 5 M17 5 L10 -12" fill="none" stroke={solved ? C.tangent : C.curve} strokeWidth={2.8} />
                        <path d="M-12 -10 H-5 M10 -12 H15" />
                        <circle cy={5} r={2.3} fill={C.ink} />
                      </g>
                    </Agarre>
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
