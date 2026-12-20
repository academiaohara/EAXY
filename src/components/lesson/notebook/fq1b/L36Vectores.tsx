"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";
import { CocheCurvaSketch, ReglaEjesSketch } from "./tema9-sketches";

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
const O = { x: 90, y: 236 };
const RP = 154;
const P = { x: O.x + RP * Math.SQRT1_2, y: O.y - RP * Math.SQRT1_2 };
const T = { x: Math.SQRT1_2, y: Math.SQRT1_2 };
const N = { x: -Math.SQRT1_2, y: Math.SQRT1_2 };

function Road({ color, showRadius = false }: { color: string; showRadius?: boolean }) {
  const outer = RP + 18;
  const inner = RP - 18;
  const dRoad = `M${O.x},${O.y - outer} A${outer},${outer} 0 0 1 ${O.x + outer},${O.y} L${O.x + inner},${O.y} A${inner},${inner} 0 0 0 ${O.x},${O.y - inner} Z`;
  return (
    <g>
      <path d={dRoad} fill="#efe6d2" stroke="#c8b896" strokeWidth={1.4} />
      <path d={`M${O.x},${O.y - RP} A${RP},${RP} 0 0 1 ${O.x + RP},${O.y}`} fill="none" stroke={color} strokeWidth={1.8} strokeDasharray="6 6" />
      {showRadius && (
        <g>
          <line x1={O.x} y1={O.y} x2={P.x} y2={P.y} stroke={C.muted} strokeDasharray="4 3" strokeWidth={1.4} />
          <text x={(O.x + P.x) / 2 - 12} y={(O.y + P.y) / 2 - 6} fontSize={11.5} fontWeight={600} fill={C.muted}>
            R = 50 m
          </text>
        </g>
      )}
      <circle cx={O.x} cy={O.y} r={3.5} fill={C.ink} />
      <text x={O.x - 10} y={O.y + 15} fontSize={11.5} fontWeight={600} fill={C.muted}>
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
  const exactLimit = Math.abs(an - GRIP) < 1e-9;
  const vLen = state.v * 3.8;
  const aLen = Math.min(an, 9) * 11;
  const barH = Math.min(an, 9) * 18;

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
    <Notebook lessonId="fq1b-36" title="Sistemas de referencia y magnitudes vectoriales" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; origen, ejes y vectores">Posición y desplazamiento</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={224} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={140} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Sistema de referencia OXY
                    </text>
                    <ReglaEjesSketch x={432} y={42} w={42} />
                    <rect x={30} y={56} width={420} height={236} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[120, 180, 240, 300, 360].map((gx) => (
                      <line key={gx} x1={gx} x2={gx} y1={68} y2={262} stroke="#efe8d8" />
                    ))}
                    {[100, 150, 200].map((gy) => (
                      <line key={gy} x1={68} x2={428} y1={gy} y2={gy} stroke="#efe8d8" />
                    ))}
                    <line x1={68} x2={428} y1={262} y2={262} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={68} x2={68} y1={262} y2={68} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={68} cy={262} r={4} fill={C.ink} />
                    <text x={56} y={276} fontSize={11.5} fontWeight={700} fill={C.ink}>
                      O
                    </text>
                    <text x={428} y={278} textAnchor="end" fontSize={12} fill={C.muted}>
                      x
                    </text>
                    <text x={54} y={76} fontSize={12} fill={C.muted}>
                      y
                    </text>
                    <path d="M148,198 Q226,64 384,118" fill="none" stroke={beat >= 2 ? C.tangent : C.muted} strokeWidth={beat >= 2 ? 3 : 1.6} strokeDasharray={beat >= 2 ? undefined : "5 5"} strokeLinecap="round" />
                    <Arrow x1={68} y1={262} x2={148} y2={198} color={C.curve} width={2.2} />
                    <text x={94} y={216} fontSize={13} fontWeight={700} fill={C.curve}>
                      {hsub("r₁")}
                    </text>
                    <Arrow x1={68} y1={262} x2={384} y2={118} color={C.curve} width={2.2} />
                    <text x={246} y={208} fontSize={13} fontWeight={700} fill={C.curve}>
                      {hsub("r₂")}
                    </text>
                    <circle cx={148} cy={198} r={5} fill={C.curve} />
                    <circle cx={384} cy={118} r={5} fill={C.curve} />
                    {beat >= 1 && <Arrow x1={148} y1={198} x2={384} y2={118} color={C.derivative} width={2.6} />}
                    {beat >= 1 && (
                      <text x={270} y={148} fontSize={13.5} fontWeight={700} fill={C.derivative}>
                        {hsub("Δr = r₂ − r₁")}
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={286} y={66} width={152} height={24} rx={7} fill={`${C.tangent}1e`} stroke={`${C.tangent}66`} />
                        <text x={362} y={82} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.tangent}>
                          |Δr| ≤ distancia s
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
              <PageHeading eyebrow="Explicar; cambiar el módulo o la dirección">Aceleración tangencial y normal</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={246} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={151} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Componentes intrínsecas en curva
                    </text>
                    <CocheCurvaSketch x={428} y={42} w={48} />
                    <rect x={28} y={56} width={424} height={206} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <Road color={C.muted} showRadius />
                    <circle cx={P.x} cy={P.y} r={7.5} fill={C.ink} />
                    <Arrow x1={P.x} y1={P.y} x2={P.x + T.x * 86} y2={P.y + T.y * 86} color={C.curve} label="v" />
                    {beat >= 1 && (
                      <Arrow
                        x1={P.x + T.x * 10 - N.x * 22}
                        y1={P.y + T.y * 10 - N.y * 22}
                        x2={P.x + T.x * 62 - N.x * 22}
                        y2={P.y + T.y * 62 - N.y * 22}
                        color={C.tangent}
                        label="aₜ"
                        width={2.2}
                      />
                    )}
                    {beat >= 2 && <Arrow x1={P.x} y1={P.y} x2={P.x + N.x * 78} y2={P.y + N.y * 78} color={C.derivative} label="aₙ" />}
                    <rect x={28} y={268} width={424} height={28} rx={8} fill="#fffef7" stroke="#ddd0b8" />
                    <text x={240} y={286} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("v tangente · aₜ cambia el módulo |v| · aₙ cambia la dirección")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Toma la curva sin derrapar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La curva tiene 50 m de radio y los neumáticos aguantan una aceleración normal de 4,5 m/s² como mucho. Busca la mayor rapidez con la que se toma sin derrapar.</p>
                <p className="nb-caption">Arrastra el punto de la escala de rapidez. La barra de la derecha compara aₙ con el agarre de los neumáticos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rapidez máxima en una curva de 50 metros de radio">
                  <rect x={14} y={8} width={452} height={254} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <rect x={24} y={16} width={150} height={22} rx={8} fill="#efe6d2" stroke="#c8b896" />
                  <text x={99} y={31} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                    Curva R = 50 m · v = {state.v} m/s
                  </text>
                  <rect
                    x={184}
                    y={16}
                    width={136}
                    height={22}
                    rx={8}
                    fill={skid ? `${C.curve}22` : exactLimit ? `${C.tangent}22` : "#fffef7"}
                    stroke={skid ? C.curve : exactLimit ? C.tangent : "#d8ccb4"}
                  />
                  <text x={252} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={skid ? C.curve : exactLimit ? C.tangent : C.muted}>
                    {skid ? "¡DERRAPA!" : exactLimit ? "AGARRE LÍMITE" : "En margen"}
                  </text>
                  <Road color={solved ? C.tangent : C.muted} showRadius />
                  {skid && <line x1={P.x} y1={P.y} x2={P.x + T.x * 136} y2={P.y + T.y * 136} stroke={C.curve} strokeWidth={2} strokeDasharray="4 4" />}
                  <g transform={`translate(${P.x}, ${P.y}) rotate(45)`}>
                    <rect x={-11} y={-6} width={22} height={12} rx={4} fill={skid ? C.curve : solved ? C.tangent : C.ink} />
                    <circle cx={6} cy={-3.5} r={1.6} fill="#fffef7" />
                    <circle cx={6} cy={3.5} r={1.6} fill="#fffef7" />
                  </g>
                  {vLen > 0 && <Arrow x1={P.x} y1={P.y} x2={P.x + T.x * vLen} y2={P.y + T.y * vLen} color={C.curve} label="v" />}
                  {aLen > 0 && <Arrow x1={P.x} y1={P.y} x2={P.x + N.x * aLen} y2={P.y + N.y * aLen} color={C.derivative} label="aₙ" />}

                  <rect x={332} y={16} width={124} height={236} rx={11} fill="#fffef7" stroke="#ddd0b8" />
                  <text x={394} y={38} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                    {hsub(`aₙ ${plainRelation(an)}`)}
                  </text>
                  <text x={394} y={54} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                    m/s²
                  </text>
                  <rect x={406} y={70} width={24} height={162} rx={6} fill="#faf6ec" stroke={C.ink} strokeWidth={1.4} />
                  {barH > 0 && <rect x={410} y={232 - barH} width={16} height={barH} rx={4} fill={skid ? C.curve : solved ? C.tangent : C.derivative} />}
                  <line x1={394} x2={440} y1={232 - GRIP * 18} y2={232 - GRIP * 18} stroke={C.ink} strokeDasharray="3 3" strokeWidth={1.6} />
                  <text x={390} y={232 - GRIP * 18 + 4} textAnchor="end" fontSize={10.5} fontWeight={600} fill={C.ink}>
                    agarre 4,5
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
