"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Trineo } from "./fuerzas";
import { Arrow, Block } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Cronometro, Persona } from "./instrumentos";

/** Física y Química 3.º ESO · 08 Energía y calor · 1. Trabajo mecánico y potencia. */

/** Reto: tirar de un trineo con 100 N a lo largo de 10 m; elegir el ángulo de la cuerda para que el trabajo sea 500 J. */
export const FORCE = 100;
export const DIST = 10;
export const TARGET_W = 500;

const r2 = (n: number) => Number(n.toFixed(2));

type State = { angle: number; checked: boolean };
const INITIAL: State = { angle: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.angle === "number" && Number.isInteger(s.angle / 15) && s.angle >= 0 && s.angle <= 90;
  return { angle: ok ? (s.angle as number) : 30, checked: s.checked === true };
};

/** Trabajo (J) de una fuerza F a lo largo de d metros, formando un ángulo de `deg` grados con el desplazamiento. */
export function work(F: number, d: number, deg: number) {
  const w = F * d * Math.cos((deg * Math.PI) / 180);
  return Math.abs(w) < 1e-9 ? 0 : w;
}

export function checkWork(angle: number) {
  const w = work(FORCE, DIST, angle);
  if (Math.abs(w - TARGET_W) < 1e-9) return { ok: true, message: "Conseguido: W = 100 · 10 · cos 60° = 1000 · 0,5 = 500 J. Solo cuenta la parte de la fuerza que va en la dirección del movimiento." };
  return { ok: false, message: `Con la cuerda a ${angle}°, W = 100 · 10 · cos ${angle}° ${plainRelation(w, 1)} J; tiene que ser 500 J. ${w > TARGET_W ? "Inclina más la cuerda." : "Baja la cuerda."}` };
}

export default function L35Trabajo() {
  const [state, setState] = useNotebookState("fq3-35", INITIAL, validate);
  const result = state.checked ? checkWork(state.angle) : null;
  const solved = result?.ok === true;
  const setAngle = (raw: number) => {
    const angle = Math.max(0, Math.min(90, 15*Math.round(raw/15)));
    setState(s => s.angle === angle ? s : {angle, checked:false});
  };
  const rad = (state.angle * Math.PI) / 180;
  const L = 140;
  const bx = 160;
  const by = 252;
  const ox = bx + 20;
  const oy = by - 20;
  const fx = r2(ox + L * Math.cos(rad));
  const fy = r2(oy - L * Math.sin(rad));

  const pages: NotebookPage[] = [
    {
      title: "Trabajo: energía transferida",
      beats: 3,
      tutor: {
        say: ["Cuando una fuerza mueve un cuerpo, le transfiere energía. El trabajo mide esa energía."],
        doubts: [{ id: "esfuerzo", label: "¿Sostener una mochila no es trabajo?", message: "En física, no: si no hay desplazamiento, la fuerza no transfiere energía al cuerpo, aunque te canses." }],
      },
    },
    {
      title: "Potencia",
      beats: 2,
      tutor: {
        say: ["La potencia dice lo deprisa que se hace un trabajo o se transfiere energía."],
        doubts: [{ id: "cv", label: "¿Qué es un caballo de vapor?", message: "Una unidad antigua de potencia: 1 CV ≈ 735 W." }],
      },
    },
    {
      title: "Inclina la cuerda del trineo",
      done: solved,
      tutor: {
        say: ["Tiras de un trineo con 100 N a lo largo de 10 m. Elige el ángulo de la cuerda para que el trabajo sea 500 J."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "W = F · d · cos α = 1000 · cos α. ¿Para qué ángulo vale el coseno 0,5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-35" title="Trabajo mecánico y potencia" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; fuerza por distancia">Trabajo: energía transferida</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="W = F \cdot d \cdot \cos\alpha \quad (\text{J})" />
                    <p>α es el ángulo entre la fuerza y el desplazamiento. 50 N a lo largo de 20 m: W = 1000 J.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la fuerza es perpendicular al desplazamiento (α = 90°), el trabajo es cero: el peso de una maleta que llevas por un pasillo no trabaja.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sin desplazamiento, tampoco hay trabajo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza en la dirección del movimiento y fuerza perpendicular">
                    {/* Tarjeta 1: trabajo positivo */}
                    <rect x={22} y={14} width={436} height={134} rx={12} fill="#fffef7" stroke={C.curve} strokeWidth={1.3} />
                    <text x={38} y={36} fontSize={12} fontWeight={600} fill={C.curve}>
                      α = 0° · fuerza y movimiento en el mismo sentido
                    </text>
                    <line x1={46} x2={340} y1={116} y2={116} stroke={C.ink} strokeWidth={1.4} />
                    <Block x={110} y={116} w={64} h={42} />
                    <Arrow x1={144} y1={94} x2={264} y2={94} color={C.curve} label="F = 50 N" labelSide="above" />
                    <Arrow x1={110} y1={130} x2={290} y2={130} color={C.muted} label="d = 20 m" labelSide="right" />
                    <rect x={346} y={66} width={96} height={30} rx={9} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.1} />
                    <text x={394} y={85} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                      W = 1000 J
                    </text>

                    {/* Tarjeta 2: perpendicular */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={22} y={162} width={210} height={140} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.2} />
                      <text x={127} y={184} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                        α = 90° → W = 0
                      </text>
                      <line x1={38} x2={216} y1={276} y2={276} stroke={C.ink} strokeWidth={1.3} />
                      <rect x={54} y={236} width={46} height={34} rx={6} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.4} />
                      <Arrow x1={77} y1={236} x2={77} y2={196} color={C.derivative} label="sujetar" labelSide="right" />
                      <Arrow x1={116} y1={264} x2={198} y2={264} color={C.muted} label="d" labelSide="above" />
                    </g>

                    {/* Tarjeta 3: sin desplazamiento */}
                    <g opacity={beat >= 2 ? 1 : 0.15}>
                      <rect x={248} y={162} width={210} height={140} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.2} />
                      <text x={353} y={184} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                        sin movimiento (d = 0) → W = 0
                      </text>
                      <line x1={264} x2={442} y1={276} y2={276} stroke={C.ink} strokeWidth={1.3} />
                      <rect x={386} y={200} width={34} height={76} rx={3} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.4} />
                      <Arrow x1={282} y1={238} x2={380} y2={238} color={C.derivative} label="F (d = 0)" labelSide="above" />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; trabajo por segundo">Potencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P = \dfrac{W}{t} \quad (\text{W} = \text{J/s})" />
                    <p>1000 J en 10 s: P = 100 W.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Subir la misma escalera corriendo cuesta el mismo trabajo, pero en la mitad de tiempo: el doble de potencia.</p>
                    <Note tone="blue">1 kWh = 1000 W · 3600 s = 3 600 000 J.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma escalera subida despacio y deprisa">
                    {/* Tarjetas comparativas a la izquierda */}
                    <rect x={20} y={32} width={202} height={80} rx={11} fill="#fffef7" stroke={C.curve} strokeWidth={1.4} />
                    <text x={121} y={56} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.muted}>
                      Andando · t = 20 s
                    </text>
                    <text x={121} y={84} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.curve}>
                      3000 J / 20 s = 150 W
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={20} y={132} width={202} height={84} rx={11} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                      <text x={121} y={156} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.muted}>
                        Corriendo · t = 10 s
                      </text>
                      <text x={121} y={182} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.derivative}>
                        3000 J / 10 s = 300 W
                      </text>
                      <text x={121} y={204} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                        mitad de tiempo → ×2 potencia
                      </text>
                    </g>

                    {/* Escalera con figura y cronómetro */}
                    <g pointerEvents="none">
                      <Cronometro x={428} y={48} w={36} h={40} />
                    </g>
                    {Array.from({ length: 6 }, (_, i) => (
                      <rect key={i} x={246 + i * 32} y={240 - i * 24} width={32} height={24 + i * 24} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={1.3} />
                    ))}
                    <line x1={236} y1={264} x2={446} y2={264} stroke={C.ink} strokeWidth={1.6} />
                    <g pointerEvents="none">
                      <Persona x={310} y={178} w={28} h={42} />
                    </g>
                    <text x={240} y={294} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      Subir la misma altura cuesta el mismo trabajo (3000 J)
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const wVal = work(FORCE, DIST, state.angle);
        const arcX = r2(ox + 34 * Math.cos(rad));
        const arcY = r2(oy - 34 * Math.sin(rad));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Inclina la cuerda del trineo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tiras de un trineo con una cuerda y una fuerza de 100 N a lo largo de 10 m de suelo horizontal. ¿Qué ángulo tiene que formar la cuerda con el suelo para que el trabajo sea 500 J?</p>
                <p className="nb-caption">Arrastra el extremo de la cuerda para cambiar su inclinación. Compara la fuerza horizontal con los 100 N que ejerce la cuerda.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulo de la cuerda para un trabajo de 500 julios">
                  <rect x={60} y={16} width={360} height={52} rx={11} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.3} />
                  <text x={240} y={38} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`W = 100 · 10 · cos ${state.angle}° ${plainRelation(wVal, 1)} J`}
                  </text>
                  <text x={240} y={58} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                    meta: W = 500 J
                  </text>

                  {/* Suelo nevado y trineo */}
                  <rect x={30} y={by} width={420} height={14} rx={4} fill={`${C.curve}12`} />
                  <line x1={30} x2={450} y1={by} y2={by} stroke={C.ink} strokeWidth={1.6} />
                  <g pointerEvents="none">
                    <Trineo x={bx - 36} y={by - 22} w={120} h={54} />
                  </g>

                  <path d={`M${ox} ${oy-L} A${L} ${L} 0 0 1 ${ox+L} ${oy}`} fill="none" stroke="#7997ad" strokeDasharray="3 4" />
                  {Array.from({length:7},(_,i) => {
                    const a = i*Math.PI/12;
                    return <circle key={i} cx={r2(ox+L*Math.cos(a))} cy={r2(oy-L*Math.sin(a))} r={3.5} fill="#7997ad" />;
                  })}
                  {/* Proyección vertical y componente útil Fx */}
                  {state.angle > 0 && state.angle < 90 && (
                    <line x1={fx} y1={fy} x2={fx} y2={oy} stroke={C.muted} strokeWidth={1.2} strokeDasharray="3 3" />
                  )}
                  {state.angle < 90 && (
                    <>
                      <line x1={ox} x2={fx} y1={oy} y2={oy} stroke={C.derivative} strokeWidth={3.2} strokeDasharray="6 4" />

                    </>
                  )}
                  {state.angle > 0 && (
                    <path d={`M${ox + 34},${oy} A34,34 0 0 0 ${arcX},${arcY}`} fill="none" stroke={C.muted} strokeWidth={1.4} />
                  )}
                  <Arrow x1={ox} y1={oy} x2={fx} y2={fy} color={solved ? C.tangent : C.curve} />
                  <text x={r2(ox + L*0.55*Math.cos(rad) - 25*Math.sin(rad))}
                    y={r2(oy - L*0.55*Math.sin(rad) - 22*Math.cos(rad))}
                    textAnchor="middle" fill={C.ink} fontSize={14} fontWeight={700}>100 N</text>
                  <g transform="translate(346 124)">
                    <rect width={116} height={83} rx={12} fill="#edf6fb" stroke="#a4bdce" />
                    <text x={58} y={26} textAnchor="middle" fill={C.ink} fontSize={17} fontWeight={700}>{state.angle}°</text>
                    <text x={58} y={48} textAnchor="middle" fill={C.derivative} fontSize={13}>Fuerza horizontal</text>
                    <text x={58} y={69} textAnchor="middle" fill={C.derivative} fontWeight={700} fontSize={15}>{hsub(`Fₓ ${plainRelation(wVal/DIST,1)} N`)}</text>
                  </g>
                  <Arrow x1={74} y1={295} x2={412} y2={295} color={C.muted} label="Desplazamiento · 10 m" labelSide="above" />
                  <g onKeyDownCapture={ev => {
                    if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(ev.key)) return;
                    ev.preventDefault();
                    ev.stopPropagation();
                    setAngle(state.angle + (ev.key==="ArrowUp" || ev.key==="ArrowLeft" ? 15 : -15));
                  }}>
                    <DraggablePoint x={fx} y={fy} color={C.curve} label={`Inclinación de la cuerda: ${state.angle}°`}
                      onMove={(x,y) => {
                        const dx = Math.max(0,x-ox);
                        const dy = Math.max(0,oy-y);
                        if (dx+dy > 8) setAngle(Math.atan2(dy,dx)*180/Math.PI);
                      }} />
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
