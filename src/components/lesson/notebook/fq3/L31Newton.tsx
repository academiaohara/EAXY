"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Patinador } from "./fuerzas";

/** Física y Química 3.º ESO · 07 Las fuerzas y sus efectos · 2. Primera y tercera ley de Newton. */

/** Reto: A (50 kg) empuja a B (75 kg) con 150 N hacia la derecha. Dibujar la reacción sobre A. */
export const ACTION = 150;
export const MASS_A = 50;
export const MASS_B = 75;
const PXN = 0.6;
const AX = 170;
const BX = 310;
const Y = 160;

type State = { reaction: number; checked: boolean };
const INITIAL: State = { reaction: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.reaction === "number" && Number.isInteger(s.reaction / 25) && s.reaction >= -200 && s.reaction <= 200;
  return { reaction: ok ? (s.reaction as number) : 0, checked: s.checked === true };
};

/** Aceleración (m/s²) que produce una fuerza F sobre una masa m. */
export const accel = (force: number, mass: number) => force / mass;

export function checkReaction(reaction: number) {
  if (reaction === -ACTION)
    return { ok: true, message: `Conseguido: B empuja a A con 150 N hacia la izquierda. Con la misma fuerza, A acelera ${num(accel(ACTION, MASS_A))} m/s² hacia la izquierda y B, ${num(accel(ACTION, MASS_B))} m/s² hacia la derecha.` };
  if (reaction === 0) return { ok: false, message: "B también empuja a A: toda fuerza tiene su pareja, la reacción." };
  if (reaction === ACTION) return { ok: false, message: "El módulo es el bueno, pero la reacción tiene sentido contrario a la acción." };
  if (reaction === -100) return { ok: false, message: "La reacción no depende de la masa: vale lo mismo que la acción aunque B pese más." };
  return { ok: false, message: `Tu flecha mide ${Math.abs(reaction)} N${reaction > 0 ? " hacia la derecha" : ""}. Acción y reacción tienen el mismo módulo y sentidos contrarios.` };
}

function Skater({ x, label, accent = C.curve }: { x: number; label: string; accent?: string }) {
  return (
    <g>
      <Patinador x={x} y={Y} color={accent} flip={x===BX} />
      <text x={x} y={Y + 78} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

export default function L31Newton() {
  const [state, setState] = useNotebookState("fq3-31", INITIAL, validate);
  const result = state.checked ? checkReaction(state.reaction) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Primera ley: la inercia",
      beats: 2,
      tutor: {
        say: ["Sin fuerza neta, un cuerpo sigue como estaba: quieto o en línea recta a velocidad constante."],
        doubts: [{ id: "parar", label: "¿Entonces por qué se para un balón?", message: "Porque sí hay fuerzas: el rozamiento con el suelo y con el aire. Sin ellas, seguiría rodando." }],
      },
    },
    {
      title: "Tercera ley: acción y reacción",
      beats: 2,
      tutor: {
        say: ["Si A empuja a B, B empuja a A con una fuerza igual y de sentido contrario."],
        doubts: [{ id: "anulan", label: "¿Por qué no se anulan?", message: "Porque actúan sobre cuerpos distintos: una sobre A y otra sobre B. Solo se anulan fuerzas sobre el mismo cuerpo." }],
      },
    },
    {
      title: "Dibuja la reacción",
      done: solved,
      tutor: {
        say: ["A empuja a B con 150 N hacia la derecha. Dibuja la fuerza que B ejerce sobre A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La masa no importa para la reacción: mismo módulo que la acción y sentido contrario." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-31" title="Primera y tercera ley de Newton" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const busX = beat >= 1 ? 138 : 88;
          return (
            <>
              <PageHeading eyebrow="Explicar; seguir como estaba">Primera ley: la inercia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la fuerza neta es cero, un cuerpo sigue en reposo o con velocidad constante. Esa resistencia a cambiar es la <strong>inercia</strong>, y crece con la masa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuando el autobús frena, nadie empuja a los pasajeros hacia delante: su cuerpo sigue con la velocidad que llevaba.</p>
                    <Note tone="blue">El cinturón aporta la fuerza que los detiene.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un pasajero sigue hacia delante cuando el autobús frena">
                    <rect x={68} y={20} width={344} height={28} rx={10} fill="#fffef7" stroke={beat >= 1 ? C.derivative : C.curve} strokeWidth={1.2} />
                    <text x={240} y={38} textAnchor="middle" fontSize={12} fontWeight={600} fill={beat >= 1 ? C.derivative : C.curve}>
                      {beat >= 1 ? "El autobús frena · el pasajero sigue por inercia" : "v constante · ΣF = 0"}
                    </text>

                    {/* Calzada */}
                    <rect x={28} y={265} width={424} height={14} rx={3} fill={`${C.muted}20`} />
                    <line x1={28} x2={452} y1={265} y2={265} stroke={C.ink} strokeWidth={1.6} />

                    {/* Autobús en sección */}
                    <rect x={busX} y={114} width={260} height={118} rx={14} fill="#c9e6f4" stroke={C.ink} strokeWidth={1.7} />
                    <rect x={busX + 16} y={128} width={60} height={44} rx={6} fill="#fffef7" stroke="#d9d0be" />
                    <rect x={busX + 186} y={128} width={58} height={44} rx={6} fill="#fffef7" stroke="#d9d0be" />
                    <line x1={busX + 20} y1={124} x2={busX + 240} y2={124} stroke={C.muted} strokeWidth={1.8} />
                    <circle cx={busX + 68} cy={246} r={18} fill="#35516c" stroke={C.ink} strokeWidth={1.8} />
                    <circle cx={busX + 68} cy={246} r={8} fill="#b9d1df" />
                    <circle cx={busX + 200} cy={246} r={18} fill="#35516c" stroke={C.ink} strokeWidth={1.8} />
                    <circle cx={busX + 200} cy={246} r={8} fill="#b9d1df" />

                    {/* Pasajero */}
                    <path d={`M${busX+20} 219h220`} stroke="#638aa6" strokeWidth={3} />
                    <g transform={`rotate(${beat >= 1 ? 22 : 0} ${busX + 130} 218)`}>
                      <g transform={`translate(${busX+130} 218)`} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round">
                        <path d="M-9 -32H9L13 0H4L0 -20L-5 0H-14Z" fill="#365775" />
                        <path d="M-10 -52H8L12 -28H-12Z" fill="#f3a43e" />
                        <path d="M5 -48L16 -38L22 -52" strokeWidth={6} fill="none" strokeLinecap="round" />
                        <circle cy={-63} r={11} fill="#ebb184" />
                        <path d="M-11 -62Q-10 -82 10 -70L12 -67H-4L-8 -60Z" fill={C.ink} />
                      </g>
                    </g>

                    {beat === 0 ? (
                      <Arrow x1={186} y1={84} x2={298} y2={84} color={C.curve} label="v constante" labelSide="above" />
                    ) : (
                      <>
                        <rect x={busX - 3} y={194} width={7} height={18} rx={2} fill={C.derivative} />
                        <line x1={busX + 36} y1={250} x2={busX + 52} y2={250} stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
                        <Arrow x1={336} y1={84} x2={256} y2={84} color={C.derivative} label="frena" labelSide="above" />
                        <Arrow x1={313} y1={150} x2={378} y2={150} color={C.secant} label="sigue" labelSide="above" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; fuerzas a pares">Tercera ley: acción y reacción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos patinadores se empujan. A empuja a B con 150 N; a la vez, B empuja a A con 150 N en sentido contrario.</p>
                    <Formula tex="\vec F_{A \to B} = -\,\vec F_{B \to A}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las dos fuerzas son iguales, pero cada una actúa sobre un patinador distinto. Por eso los dos se mueven.</p>
                    <Note tone="green">Al nadar empujas el agua hacia atrás y el agua te empuja hacia delante.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos patinadores que se empujan">
                    <line x1={34} x2={446} y1={Y + 58} y2={Y + 58} stroke={`${C.curve}66`} strokeWidth={2} />
                    <Skater x={AX} label="A" accent={C.derivative} />
                    <Skater x={BX} label="B" accent={C.curve} />
                    <Arrow x1={BX} y1={Y - 34} x2={BX + ACTION * PXN} y2={Y - 34} color={C.curve} label="Sobre B: 150 N" labelSide="above" />
                    {beat >= 1 && (
                      <>
                        <Arrow x1={AX} y1={Y - 34} x2={AX - ACTION * PXN} y2={Y - 34} color={C.derivative} label="Sobre A: 150 N" labelSide="above" />
                        <rect x={82} y={266} width={316} height={28} rx={9} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={240} y={284} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          Actúan en cuerpos distintos → no se anulan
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja la reacción</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El patinador A (50 kg) empuja al B (75 kg) con 150 N hacia la derecha. Dibuja sobre A la fuerza que le hace B.</p>
                <p className="nb-caption">Arrastra la punta de la flecha que sale de A, hacia un lado o hacia el otro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: fuerza que B ejerce sobre A">
                  <rect x={76} y={20} width={328} height={30} rx={10} fill={solved ? `${C.tangent}18` : "#fffef7"} stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                  <text x={240} y={40} textAnchor="middle" fontSize={13} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                    {solved
                      ? hsub(`a(A) = −${num(accel(ACTION, MASS_A))} m/s² · a(B) = ${num(accel(ACTION, MASS_B))} m/s²`)
                      : `Sobre A: ${Math.abs(state.reaction)} N${state.reaction === 0 ? " (sin flecha)" : state.reaction > 0 ? " → derecha" : " ← izquierda"}`}
                  </text>

                  <line x1={34} x2={446} y1={Y + 58} y2={Y + 58} stroke={`${C.curve}66`} strokeWidth={2} />
                  {/* Marcas guía cada 50 N alrededor de A */}
                  <line x1={AX - 150 * PXN} x2={AX + 150 * PXN} y1={Y - 10} y2={Y - 10} stroke="#d9d0be" strokeWidth={1.2} strokeDasharray="3 3" />
                  {[-150, -100, -50, 50, 100, 150].map((f) => (
                    <line key={f} x1={AX + f * PXN} x2={AX + f * PXN} y1={Y - 14} y2={Y - 6} stroke={C.muted} strokeWidth={1} strokeOpacity={0.55} />
                  ))}

                  <Skater x={AX} label="A · 50 kg" accent={C.secant} />
                  <Skater x={BX} label="B · 75 kg" accent={C.curve} />
                  <Arrow x1={BX} y1={Y - 34} x2={BX + ACTION * PXN} y2={Y - 34} color={C.curve} label="150 N" labelSide="above" />
                  <Arrow x1={AX} y1={Y - 10} x2={AX + state.reaction * PXN} y2={Y - 10} color={solved ? C.tangent : C.secant} label={state.reaction === 0 ? undefined : `${Math.abs(state.reaction)} N`} labelSide="above" />

                  <DraggablePoint
                    x={AX + state.reaction * PXN}
                    y={Y - 10}
                    label={`Fuerza de B sobre A: ${Math.abs(state.reaction)} N${state.reaction === 0 ? "" : state.reaction > 0 ? " hacia la derecha" : " hacia la izquierda"}`}
                    color={solved ? C.tangent : C.secant}
                    step={25 * PXN}
                    onMove={(mx) => {
                      const v = Math.max(-200, Math.min(200, Math.round((mx - AX) / PXN / 25) * 25));
                      setState((s) => (s.reaction === v ? s : { reaction: v, checked: false }));
                    }}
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
