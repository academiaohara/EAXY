"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Control } from "./laboratorio";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

import { hsub } from "../svg-sub";
import { CronometroSketch, TiovivoCarruselSketch } from "./tema7-sketches";
/** Física y Química 4.º ESO · 07 Cinemática · 4. Movimiento circular uniforme. */

/** Reto: un tiovivo de radio 2 m. ¿Qué periodo hace que el borde vaya a π m/s? 2π · 2 / T = π → T = 4 s. */
export const RADIUS = 2;

type State = { T: number; checked: boolean };
const INITIAL: State = { T: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.T === "number" && Number.isInteger(s.T) && s.T >= 1 && s.T <= 8;
  return { T: ok ? (s.T as number) : 2, checked: s.checked === true };
};

/** Velocidad angular (rad/s, en múltiplos de π) y lineal (en múltiplos de π m/s). */
export const omegaPi = (T: number) => 2 / T;
export const speedPi = (T: number) => (2 * RADIUS) / T;

/** «π», «2π», «0,5π»… */
const piText = (k: number) => (k === 1 ? "π" : Number.isInteger(k * 1000) ? `${num(k)}π` : `4π/${Math.round(4 / k)}`);

export function checkCarousel(T: number) {
  const k = speedPi(T);
  if (k === 1) return { ok: true, message: "Conseguido: v = 2π · 2 / 4 = π m/s ≈ 3,14 m/s. Cada segundo el borde recorre π m, un cuarto de vuelta." };
  return { ok: false, message: `Con T = ${T} s, v = 2π · 2 / ${T} = ${piText(k)} m/s. Tiene que salir π m/s.` };
}

const r2 = (n: number) => Number(n.toFixed(2));

/** Rueda con el arco que recorre en 1 s marcado. */
function Wheel({ T, color }: { T: number; color: string }) {
  const cx = 240;
  const cy = 128;
  const R = 80;
  const ang = Math.min((2 * Math.PI) / T, 2 * Math.PI - 0.001);
  const ex = r2(cx + R * Math.cos(-ang));
  const ey = r2(cy + R * Math.sin(-ang));
  const large = ang > Math.PI ? 1 : 0;
  return (
    <g pointerEvents="none">
      <circle cx={cx} cy={cy} r={R + 7} fill="#f3ead6" stroke="#d9d0be" strokeWidth={1.2} />
      <circle cx={cx} cy={cy} r={R} fill="#fffef7" stroke={C.ink} strokeWidth={1.8} />
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k * Math.PI) / 4;
        return (
          <g key={k}>
            <rect
              transform={`rotate(${45 * k} 240 128)`}
              x="300"
              y="119"
              width="12"
              height="18"
              rx="4"
              fill={k % 2 ? "#efb555" : "#74bec1"}
              stroke={C.ink}
            />
            <line x1={cx} y1={cy} x2={r2(cx + R * Math.cos(a))} y2={r2(cy + R * Math.sin(a))} stroke="#e6dcc6" strokeWidth={1.2} />
          </g>
        );
      })}
      <path d={`M${cx},${cy} L${cx + R},${cy} A${R},${R} 0 ${large} 0 ${ex},${ey} Z`} fill={`${color}22`} />
      <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={C.muted} strokeWidth={1.5} strokeDasharray="4 3" />
      <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={color} strokeOpacity={0.55} strokeWidth={1.6} />
      <path d={`M${cx + R},${cy} A${R},${R} 0 ${large} 0 ${ex},${ey}`} fill="none" stroke={color} strokeWidth={5.2} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4.5} fill={C.ink} />
      <circle cx={cx + R} cy={cy} r={5.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.4} />
      <circle cx={ex} cy={ey} r={6} fill={color} stroke="#fffef7" strokeWidth={1.4} />
      <text x={cx + 22} y={cy + 14} fontSize={11.5} fontWeight={600} fill={C.muted}>
        R = 2 m
      </text>
      <rect x={128} y={222} width={224} height={24} rx={12} fill="#fffef7" stroke={color} strokeOpacity={0.45} strokeWidth={1.2} />
      <text x={cx} y={238} textAnchor="middle" fontSize={12} fontWeight={600} fill={color}>
        {`recorrido en 1 s · v = ${piText(speedPi(T))} m/s`}
      </text>
    </g>
  );
}

export default function L31Circular() {
  const [state, setState] = useNotebookState("fq4-31", INITIAL, validate);
  const result = state.checked ? checkCarousel(state.T) : null;
  const solved = result?.ok === true;

  const seat = useRef<SVGGElement>(null);
  function turn(T: number) {
    setState({ T, checked: false });
    seat.current?.getAnimations?.().forEach((a) => a.cancel());
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      seat.current?.animate?.([{ transform: "rotate(0deg)" }, { transform: `rotate(${-360 / T}deg)` }], 1000);
    }
  }
  const pages: NotebookPage[] = [
    {
      title: "Ángulos y vueltas",
      beats: 2,
      tutor: {
        say: ["En un MCU el móvil recorre ángulos iguales en tiempos iguales."],
        doubts: [{ id: "radian", label: "¿Qué es un radián?", message: "El ángulo cuyo arco mide lo mismo que el radio. Una vuelta son 2π rad." }],
      },
    },
    {
      title: "Velocidad lineal y aceleración centrípeta",
      beats: 2,
      tutor: {
        say: ["Los puntos más alejados del centro recorren más camino en el mismo tiempo: van más rápido."],
        doubts: [
          {
            id: "centripeta",
            label: "¿Por qué hay aceleración si v no cambia?",
            message: "Cambia la dirección de la velocidad. La aceleración centrípeta apunta al centro.",
          },
        ],
      },
    },
    {
      title: "Ajusta el tiovivo",
      done: solved,
      tutor: {
        say: ["En un tiovivo de 2 m de radio, ajusta el periodo para que el borde vaya a π m/s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "v = 2πR / T. Despeja T con R = 2 m y v = π m/s." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-31"
      title="Movimiento circular uniforme"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ω, T y f">Ángulos y vueltas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\omega = \dfrac{\Delta \varphi}{\Delta t} = \dfrac{2\pi}{T} \qquad f = \dfrac{1}{T}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un disco a 45 rpm da 0,75 vueltas por segundo: f = 0,75 Hz y ω = 1,5π rad/s.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo recorrido en un movimiento circular">
                    <rect x={22} y={14} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <CronometroSketch x={68} y={68} w={54} />
                    <rect x={144} y={260} width={192} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text x={240} y={276} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted} pointerEvents="none">
                      {beat >= 1 ? "f = 0,75 Hz → 3/4 de vuelta por s" : "T = 8 s → 1/8 de vuelta por s"}
                    </text>
                    <Wheel T={beat >= 1 ? 1 / 0.75 : 8} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; v = ω R">Velocidad lineal y aceleración centrípeta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = \omega R = \dfrac{2\pi R}{T}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="a_n = \dfrac{v^2}{R} = \omega^2 R" />
                    <Note tone="blue">Si el periodo se reduce a la mitad, ω se duplica y aₙ se multiplica por 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Velocidad tangente y aceleración hacia el centro">
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <circle cx={240} cy={166} r={98} fill="none" stroke="#e8dfd0" strokeWidth={14} />
                      <circle cx={240} cy={166} r={92} fill="none" stroke={C.ink} strokeWidth={1.8} />
                      <line x1={240} y1={166} x2={240} y2={74} stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 4" />
                      <text x={228} y={126} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        R
                      </text>
                      <circle cx={240} cy={166} r={4} fill={C.ink} />
                      <circle cx={240} cy={74} r={6.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />
                      <Arrow x1={240} y1={74} x2={334} y2={74} color={C.curve} />
                      <rect x={342} y={62} width={28} height={22} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.5} strokeWidth={1.1} />
                      <text x={356} y={77} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                        v
                      </text>
                      {beat >= 1 && (
                        <>
                          <path d="M240,86 h12 v-12" fill="none" stroke={C.muted} strokeWidth={1.3} />
                          <Arrow x1={240} y1={74} x2={240} y2={146} color={C.derivative} />
                          <rect
                            x={248}
                            y={128}
                            width={34}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.1}
                          />
                          <text x={265} y={143} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                            {hsub("aₙ")}
                          </text>
                        </>
                      )}
                      <TiovivoCarruselSketch x={78} y={244} w={62} opacity={0.85} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el tiovivo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un tiovivo tiene 2 m de radio. ¿Qué periodo hace falta para que su borde vaya a π m/s ≈ 3,14 m/s?</p>
                <p className="nb-caption">
                  Elige los segundos que tarda en dar una vuelta. Sigue el asiento rojo durante un segundo y compara el arco recorrido con la vuelta
                  completa.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: periodo de un tiovivo de 2 metros de radio">
                  <rect x={22} y={12} width={436} height={246} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <TiovivoCarruselSketch x={68} y={64} w={56} opacity={0.85} />
                  <Wheel T={state.T} color={solved ? C.tangent : C.derivative} />
                  <g ref={seat} style={{ transformOrigin: "240px 128px", transform: `rotate(${-360 / state.T}deg)` }} pointerEvents="none">
                    <rect x="310" y="117" width="20" height="22" rx="6" fill="#ce4031" stroke="white" strokeWidth="2" />
                    <path d="M317 122h7v12h-7" fill="none" stroke="#ffcca7" strokeWidth="3" />
                  </g>
                  <text x="390" y="118" textAnchor="middle" fill={C.ink} fontSize="14">
                    Una vuelta
                  </text>
                  <text x="390" y="146" textAnchor="middle" fill={C.curve} fontSize="24">
                    {state.T} s
                  </text>
                  {Array.from({ length: 8 }, (_, k) => k + 1).map((T) => (
                    <Control key={T} label={`Vuelta en ${T} s`} act={() => turn(T)}>
                      <circle cx={51 + 54 * (T - 1)} cy="288" r="22" fill={T === state.T ? C.curve : "#e4f2f8"} stroke={C.curve} />
                      <text x={51 + 54 * (T - 1)} y="293" textAnchor="middle" fontSize="16" fill={T === state.T ? "white" : C.ink}>
                        {T} s
                      </text>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
