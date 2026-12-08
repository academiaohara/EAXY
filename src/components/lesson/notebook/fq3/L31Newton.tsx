"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";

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
    return { ok: true, message: `Conseguido: B empuja a A con 150 N hacia la izquierda. Con la misma fuerza, A acelera 150 / 50 = ${num(accel(ACTION, MASS_A))} m/s² y B, 150 / 75 = ${num(accel(ACTION, MASS_B))} m/s².` };
  if (reaction === 0) return { ok: false, message: "B también empuja a A: toda fuerza tiene su pareja, la reacción." };
  if (reaction === ACTION) return { ok: false, message: "El módulo es el bueno, pero la reacción tiene sentido contrario a la acción." };
  if (reaction === -100) return { ok: false, message: "La reacción no depende de la masa: vale lo mismo que la acción aunque B pese más." };
  return { ok: false, message: `Tu flecha mide ${Math.abs(reaction)} N${reaction > 0 ? " hacia la derecha" : ""}. Acción y reacción tienen el mismo módulo y sentidos contrarios.` };
}

function Skater({ x, label }: { x: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={Y - 62} r={14} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x},${Y - 48} V${Y + 10} M${x - 22},${Y - 30} H${x + 22} M${x},${Y + 10} L${x - 14},${Y + 50} M${x},${Y + 10} L${x + 14},${Y + 50}`} stroke={C.ink} strokeWidth={2} fill="none" />
      <path d={`M${x - 26},${Y + 56} H${x + 26}`} stroke={C.ink} strokeWidth={3} />
      <text x={x} y={Y + 80} textAnchor="middle" fontSize={13} fill={C.muted}>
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
    <Notebook lessonId="fq3-31" title="Primera y tercera ley de Newton" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · seguir como estaba">Primera ley: la inercia</PageHeading>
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
                    <line x1={30} x2={450} y1={250} y2={250} stroke={C.ink} strokeWidth={1.6} />
                    <rect x={beat >= 1 ? 140 : 90} y={110} width={260} height={120} rx={14} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={(beat >= 1 ? 140 : 90) + 70} cy={250} r={18} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <circle cx={(beat >= 1 ? 140 : 90) + 200} cy={250} r={18} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <g transform={`rotate(${beat >= 1 ? 22 : 0} ${(beat >= 1 ? 140 : 90) + 130} 215)`}>
                      <circle cx={(beat >= 1 ? 140 : 90) + 130} cy={150} r={12} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                      <path d={`M${(beat >= 1 ? 140 : 90) + 130},162 V215`} stroke={C.ink} strokeWidth={2} />
                    </g>
                    {beat === 0 ? (
                      <Arrow x1={200} y1={80} x2={300} y2={80} color={C.curve} label="v constante" />
                    ) : (
                      <>
                        <Arrow x1={330} y1={80} x2={260} y2={80} color={C.derivative} label="frena" />
                        <Arrow x1={300} y1={130} x2={360} y2={130} color={C.secant} label="el pasajero sigue" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerzas a pares">Tercera ley: acción y reacción</PageHeading>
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
                    <Skater x={AX} label="A" />
                    <Skater x={BX} label="B" />
                    <Arrow x1={BX} y1={Y - 30} x2={BX + ACTION * PXN} y2={Y - 30} color={C.curve} label="150 N" />
                    {beat >= 1 && <Arrow x1={AX} y1={Y - 30} x2={AX - ACTION * PXN} y2={Y - 30} color={C.derivative} label="150 N" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja la reacción</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El patinador A (50 kg) empuja al B (75 kg) con 150 N hacia la derecha. Dibuja sobre A la fuerza que le hace B.</p>
                <p className="nb-caption">Arrastra la punta de la flecha que sale de A, hacia un lado o hacia el otro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fuerza que B ejerce sobre A">
                  <Skater x={AX} label="A · 50 kg" />
                  <Skater x={BX} label="B · 75 kg" />
                  <Arrow x1={BX} y1={Y - 30} x2={BX + ACTION * PXN} y2={Y - 30} color={C.curve} label="150 N" />
                  <Arrow x1={AX} y1={Y - 10} x2={AX + state.reaction * PXN} y2={Y - 10} color={solved ? C.tangent : C.secant} label={state.reaction === 0 ? undefined : `${Math.abs(state.reaction)} N`} />
                  {solved && (
                    <text x={240} y={40} textAnchor="middle" fontSize={14} fill={C.tangent}>
                      {`a(A) = ${num(accel(ACTION, MASS_A))} m/s² · a(B) =${num(accel(ACTION, MASS_B))} m/s²`}
                    </text>
                  )}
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
