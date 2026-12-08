"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Scale } from "../fq2/movimiento";
import { Arrow, Block } from "../fq2/fuerzas";

/** Física y Química 3.º ESO · 08 Energía y calor · 1. Trabajo mecánico y potencia. */

/** Reto: tirar de un trineo con 100 N a lo largo de 10 m; elegir el ángulo de la cuerda para que el trabajo sea 500 J. */
export const FORCE = 100;
export const DIST = 10;
export const TARGET_W = 500;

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
  const rad = (state.angle * Math.PI) / 180;
  const L = 150;
  const bx = 200;
  const by = 210;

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
    <Notebook lessonId="fq3-35" title="Trabajo mecánico y potencia" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuerza por distancia">Trabajo: energía transferida</PageHeading>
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
                    <line x1={40} x2={440} y1={140} y2={140} stroke={C.ink} />
                    <Block x={150} y={140} />
                    <Arrow x1={190} y1={112} x2={300} y2={112} color={C.curve} label="F" />
                    <Arrow x1={150} y1={160} x2={330} y2={160} color={C.muted} label="d" />
                    {beat >= 1 && (
                      <g>
                        <line x1={40} x2={440} y1={290} y2={290} stroke={C.ink} />
                        <rect x={190} y={230} width={50} height={40} rx={6} fill={`${C.secant}33`} stroke={C.ink} />
                        <Arrow x1={215} y1={230} x2={215} y2={190} color={C.derivative} label="sujetar · W = 0" />
                        <Arrow x1={250} y1={278} x2={360} y2={278} color={C.muted} label="d" />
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
              <PageHeading eyebrow="Explicar · trabajo por segundo">Potencia</PageHeading>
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
                    {Array.from({ length: 6 }, (_, i) => (
                      <rect key={i} x={120 + i * 40} y={250 - i * 30} width={40} height={30 + i * 30} fill={`${C.muted}22`} stroke={C.ink} />
                    ))}
                    <text x={120} y={300} fontSize={13} fill={C.curve}>
                      andando: 3000 J en 20 s → 150 W
                    </text>
                    {beat >= 1 && (
                      <text x={120} y={70} fontSize={13} fill={C.derivative}>
                        corriendo: 3000 J en 10 s → 300 W
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Inclina la cuerda del trineo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Tiras de un trineo con una cuerda y una fuerza de 100 N a lo largo de 10 m de suelo horizontal. ¿Qué ángulo tiene que formar la cuerda con el suelo para que el trabajo sea 500 J?</p>
                <p className="nb-caption">Arrastra el punto de la escala de ángulo. La flecha discontinua es la parte de la fuerza que avanza con el trineo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo de la cuerda para un trabajo de 500 julios">
                  <line x1={30} x2={450} y1={by} y2={by} stroke={C.ink} />
                  <path d={`M${bx - 80},${by - 6} h90 q12,0 14,-12 M${bx - 80},${by - 6} v-26 h86`} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={1.6} />
                  <Arrow x1={bx + 20} y1={by - 20} x2={bx + 20 + L * Math.cos(rad)} y2={by - 20 - L * Math.sin(rad)} color={solved ? C.tangent : C.curve} label="100 N" />
                  {state.angle < 90 && (
                    <line x1={bx + 20} x2={bx + 20 + L * Math.cos(rad)} y1={by - 20} y2={by - 20} stroke={C.derivative} strokeWidth={3} strokeDasharray="6 4" />
                  )}
                  <text x={bx + 30} y={by - 28} fontSize={12} fill={C.muted}>
                    {`${state.angle}°`}
                  </text>
                  <text x={240} y={60} textAnchor="middle" fontSize={15} fill={solved ? C.tangent : C.ink}>
                    {`W = 100 · 10 · cos ${state.angle}°`}
                  </text>
                  <Scale x0={110} y={280} width={240} min={0} max={90} step={15} value={state.angle} label="α" unit="°" color={C.curve} onChange={(angle) => setState((s) => (s.angle === angle ? s : { angle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
