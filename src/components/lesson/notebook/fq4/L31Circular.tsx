"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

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
const piText = (k: number) => (k === 1 ? "π" : `${num(Math.round(k * 1000) / 1000)}π`);

export function checkCarousel(T: number) {
  const k = speedPi(T);
  if (k === 1) return { ok: true, message: "Conseguido: v = 2π · 2 / 4 = π m/s ≈ 3,14 m/s. Cada segundo el borde recorre π m, un cuarto de vuelta." };
  return { ok: false, message: `Con T = ${T} s, v = 2π · 2 / ${T} = ${piText(k)} m/s. Tiene que salir π m/s.` };
}

/** Rueda con el arco que recorre en 1 s marcado. */
function Wheel({ T, color }: { T: number; color: string }) {
  const cx = 240;
  const cy = 140;
  const R = 90;
  const ang = Math.min((2 * Math.PI) / T, 2 * Math.PI - 0.001);
  const ex = cx + R * Math.cos(-ang);
  const ey = cy + R * Math.sin(-ang);
  const large = ang > Math.PI ? 1 : 0;
  return (
    <g>
      <circle cx={cx} cy={cy} r={R} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={C.muted} />
      <path d={`M${cx + R},${cy} A${R},${R} 0 ${large} 0 ${ex},${ey}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />
      <circle cx={cx + R} cy={cy} r={6} fill={C.ink} />
      <circle cx={ex} cy={ey} r={6} fill={color} />
      <text x={cx + 8} y={cy - 6} fontSize={12} fill={C.muted}>
        2 m
      </text>
      <text x={cx} y={cy + R + 24} textAnchor="middle" fontSize={12} fill={color}>
        recorrido en 1 s
      </text>
    </g>
  );
}

export default function L31Circular() {
  const [state, setState] = useNotebookState("fq4-31", INITIAL, validate);
  const result = state.checked ? checkCarousel(state.T) : null;
  const solved = result?.ok === true;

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
        doubts: [{ id: "centripeta", label: "¿Por qué hay aceleración si v no cambia?", message: "Cambia la dirección de la velocidad. La aceleración centrípeta apunta al centro." }],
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
    <Notebook lessonId="fq4-31" title="Movimiento circular uniforme" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ω, T y f">Ángulos y vueltas</PageHeading>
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
                    <Wheel T={beat >= 1 ? 1 / 0.75 : 8} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · v = ω R">Velocidad lineal y aceleración centrípeta</PageHeading>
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
                    <circle cx={240} cy={160} r={100} fill="none" stroke={C.ink} />
                    <circle cx={240} cy={60} r={6} fill={C.ink} />
                    <Arrow x1={240} y1={60} x2={330} y2={60} color={C.curve} />
                    <text x={336} y={64} fontSize={13} fill={C.curve}>
                      v
                    </text>
                    {beat >= 1 && <Arrow x1={240} y1={60} x2={240} y2={130} color={C.derivative} />}
                    {beat >= 1 && (
                      <text x={248} y={128} fontSize={13} fill={C.derivative}>
                        aₙ
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el tiovivo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un tiovivo tiene 2 m de radio. ¿Qué periodo hace falta para que su borde vaya a π m/s ≈ 3,14 m/s?</p>
                <p className="nb-caption">Arrastra el punto de la escala del periodo. El arco de color es lo que recorre el borde en 1 s.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: periodo de un tiovivo de 2 metros de radio">
                  <Wheel T={state.T} color={solved ? C.tangent : C.derivative} />
                  <Scale x0={120} y={290} width={210} min={1} max={8} step={1} value={state.T} label="T" unit="s" color={C.derivative} onChange={(T) => setState((s) => (s.T === T ? s : { T, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
