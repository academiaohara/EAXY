"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 1.º Bachillerato · 09 Cinemática · 1. Sistemas de referencia y magnitudes vectoriales. */

/** Reto: curva de 50 m de radio; los neumáticos aguantan como mucho aₙ = 4,5 m/s². Rapidez máxima: 15 m/s. */
export const RADIUS = 50;
export const GRIP = 4.5;
export const V_MAX = 30;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v) && s.v >= 0 && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : 0, checked: s.checked === true };
};

export const normalAcc = (v: number) => (v * v) / RADIUS;

export function checkCurve(v: number) {
  const an = normalAcc(v);
  if (an > GRIP) return { ok: false, message: `A ${v} m/s, aₙ ${plainRelation(an)} m/s²: los neumáticos no dan tanto y el coche se sale por la tangente.` };
  if (an < GRIP) return { ok: false, message: `A ${v} m/s, aₙ ${plainRelation(an)} m/s²: la toma sin problema, pero aún puedes ir más rápido.` };
  return { ok: true, message: "Conseguido: a 15 m/s, aₙ = 225 / 50 = 4,5 m/s², justo lo que dan los neumáticos (54 km/h)." };
}

/** Curva vista desde arriba: centro O y radio en píxeles. */
const O = { x: 90, y: 250 };
const RP = 170;
const P = { x: O.x + RP * Math.SQRT1_2, y: O.y - RP * Math.SQRT1_2 };
const T = { x: Math.SQRT1_2, y: Math.SQRT1_2 };
const N = { x: -Math.SQRT1_2, y: Math.SQRT1_2 };

function Road({ color }: { color: string }) {
  return (
    <g>
      <path d={`M${O.x},${O.y - RP - 14} A${RP + 14},${RP + 14} 0 0 1 ${O.x + RP + 14},${O.y}`} fill="none" stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${O.x},${O.y - RP + 14} A${RP - 14},${RP - 14} 0 0 1 ${O.x + RP - 14},${O.y}`} fill="none" stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${O.x},${O.y - RP} A${RP},${RP} 0 0 1 ${O.x + RP},${O.y}`} fill="none" stroke={color} strokeDasharray="6 6" />
      <circle cx={O.x} cy={O.y} r={3} fill={C.muted} />
      <text x={O.x - 8} y={O.y + 16} fontSize={12} fill={C.muted}>
        centro
      </text>
    </g>
  );
}

export default function L36Vectores() {
  const [state, setState] = useNotebookState("fq1b-36", INITIAL, validate);
  const result = state.checked ? checkCurve(state.v) : null;
  const solved = result?.ok === true;
  const an = normalAcc(state.v);
  const skid = an > GRIP;
  const vLen = state.v * 4;
  const aLen = Math.min(an, 9) * 12;
  const barH = Math.min(an, 9) * 20;

  const pages: NotebookPage[] = [
    {
      title: "Posición y desplazamiento",
      beats: 3,
      tutor: {
        say: ["El movimiento se describe siempre respecto a un sistema de referencia: un origen y unos ejes."],
        doubts: [{ id: "relativo", label: "¿Por qué se dice que el movimiento es relativo?", message: "Un pasajero sentado está en reposo respecto al tren y se mueve a 30 m/s respecto a las vías. Depende del sistema elegido." }],
      },
    },
    {
      title: "Aceleración tangencial y normal",
      beats: 3,
      tutor: {
        say: ["Hay aceleración siempre que cambie la velocidad: su módulo, su dirección o las dos cosas."],
        doubts: [{ id: "curva", label: "¿Si voy a rapidez constante en una curva, acelero?", message: "Sí: la dirección de la velocidad cambia. Esa es la aceleración normal, aₙ = v²/R, dirigida al centro." }],
      },
    },
    {
      title: "Toma la curva sin derrapar",
      done: solved,
      tutor: {
        say: ["Busca la mayor rapidez con la que el coche toma la curva sin que la aceleración normal supere lo que dan los neumáticos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "aₙ = v²/R. Con R = 50 m y aₙ = 4,5 m/s², ¿cuánto vale v²?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-36" title="Sistemas de referencia y magnitudes vectoriales" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · origen, ejes y vectores">Posición y desplazamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La posición es un vector desde el origen: r = x·i + y·j, con módulo |r| = √(x² + y²).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El desplazamiento une la posición inicial con la final: Δr = r₂ − r₁. Solo importan los extremos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La distancia recorrida se mide sobre la trayectoria, así que nunca es menor que |Δr|.</p>
                    <Formula tex="\vec v_m = \dfrac{\Delta \vec r}{\Delta t}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vectores de posición, desplazamiento y trayectoria">
                    <line x1={60} x2={450} y1={270} y2={270} stroke={C.muted} />
                    <line x1={60} x2={60} y1={270} y2={30} stroke={C.muted} />
                    <text x={448} y={288} textAnchor="end" fontSize={12} fill={C.muted}>
                      x
                    </text>
                    <text x={46} y={40} fontSize={12} fill={C.muted}>
                      y
                    </text>
                    <path d="M140,200 Q220,40 380,110" fill="none" stroke={beat >= 2 ? C.tangent : C.muted} strokeWidth={beat >= 2 ? 3 : 1.5} strokeDasharray={beat >= 2 ? undefined : "5 5"} />
                    <Arrow x1={60} y1={270} x2={140} y2={200} color={C.curve} width={2} />
                    <text x={84} y={224} fontSize={13} fill={C.curve}>
                      r₁
                    </text>
                    <Arrow x1={60} y1={270} x2={380} y2={110} color={C.curve} label="r₂" width={2} />
                    {beat >= 1 && <Arrow x1={140} y1={200} x2={380} y2={110} color={C.derivative} width={2.5} />}
                    {beat >= 1 && (
                      <text x={270} y={178} fontSize={14} fill={C.derivative}>
                        Δr
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={200} y={78} fontSize={13} fill={C.tangent}>
                        distancia recorrida s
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
              <PageHeading eyebrow="Explicar · cambiar el módulo o la dirección">Aceleración tangencial y normal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La velocidad instantánea es siempre tangente a la trayectoria.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La aceleración tangencial, aₜ, va en la dirección de v y cambia su módulo: acelerar o frenar.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La aceleración normal apunta al centro de la curva y cambia la dirección de v.</p>
                    <Formula tex="a_n = \dfrac{v^2}{R}" />
                    <Note tone="blue">En una recta aₙ = 0; a rapidez constante, aₜ = 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Velocidad tangente y aceleraciones tangencial y normal en una curva">
                    <Road color={C.muted} />
                    <circle cx={P.x} cy={P.y} r={7} fill={C.ink} />
                    <Arrow x1={P.x} y1={P.y} x2={P.x + T.x * 90} y2={P.y + T.y * 90} color={C.curve} label="v" />
                    {beat >= 1 && <Arrow x1={P.x + T.x * 10 - N.x * 22} y1={P.y + T.y * 10 - N.y * 22} x2={P.x + T.x * 60 - N.x * 22} y2={P.y + T.y * 60 - N.y * 22} color={C.tangent} label="aₜ" width={2} />}
                    {beat >= 2 && <Arrow x1={P.x} y1={P.y} x2={P.x + N.x * 80} y2={P.y + N.y * 80} color={C.derivative} label="aₙ" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Toma la curva sin derrapar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La curva tiene 50 m de radio y los neumáticos aguantan una aceleración normal de 4,5 m/s² como mucho. Busca la mayor rapidez con la que se toma sin derrapar.</p>
                <p className="nb-caption">Arrastra el punto de la escala de rapidez. La barra de la derecha compara aₙ con el agarre de los neumáticos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rapidez máxima en una curva de 50 metros de radio">
                  <Road color={solved ? C.tangent : C.muted} />
                  {skid && <line x1={P.x} y1={P.y} x2={P.x + T.x * 150} y2={P.y + T.y * 150} stroke={C.curve} strokeDasharray="4 4" />}
                  <circle cx={P.x} cy={P.y} r={7} fill={solved ? C.tangent : C.ink} />
                  <Arrow x1={P.x} y1={P.y} x2={P.x + T.x * vLen} y2={P.y + T.y * vLen} color={C.curve} label="v" />
                  <Arrow x1={P.x} y1={P.y} x2={P.x + N.x * aLen} y2={P.y + N.y * aLen} color={C.derivative} label="aₙ" />
                  <rect x={410} y={70} width={22} height={180} fill="#fffef7" stroke={C.ink} />
                  <rect x={414} y={250 - barH} width={14} height={barH} fill={skid ? C.curve : solved ? C.tangent : C.derivative} />
                  <line x1={400} x2={442} y1={250 - GRIP * 20} y2={250 - GRIP * 20} stroke={C.ink} strokeDasharray="3 3" />
                  <text x={396} y={250 - GRIP * 20 + 4} textAnchor="end" fontSize={11} fill={C.ink}>
                    agarre 4,5
                  </text>
                  <text x={421} y={60} textAnchor="middle" fontSize={12} fill={C.ink}>
                    {`aₙ ${plainRelation(an)}`}
                  </text>
                  <Scale x0={150} y={292} width={210} min={0} max={V_MAX} step={1} value={state.v} label="rapidez" unit="m/s" color={C.point} onChange={(v) => setState((s) => (s.v === v ? s : { v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
