"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 4.º ESO · 07 Cinemática · 1. Posición, velocidad y aceleración. */

/** Cuadrícula: 1 m = 30 px, con A en (90, 260). */
const U = 30;
const AX = 90;
const AY = 260;
export const MAX_X = 10;
export const MAX_Y = 7;

type State = { bx: number; by: number; checked: boolean };
const INITIAL: State = { bx: 6, by: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
  return ok(s.bx, MAX_X) && ok(s.by, MAX_Y) ? { bx: s.bx as number, by: s.by as number, checked: s.checked === true } : INITIAL;
};

/** Camino por las calles (primero hacia el este, luego hacia el norte) y desplazamiento en línea recta. */
export const pathLength = (bx: number, by: number) => bx + by;
export const displacement = (bx: number, by: number) => Math.hypot(bx, by);

/** Reto: llegar a un punto a 5 m en línea recta recorriendo 7 m por las calles. */
export function checkWalk(bx: number, by: number) {
  const d = pathLength(bx, by);
  const r = displacement(bx, by);
  if (d === 7 && r === 5) return { ok: true, message: `Conseguido: recorres ${bx} + ${by} = 7 m, y el desplazamiento es √(${bx}² + ${by}²) = 5 m. Solo coinciden si el camino es recto.` };
  const rText = Number.isInteger(r) ? `= ${r}` : `≈ ${r.toFixed(2).replace(".", ",")}`;
  return { ok: false, message: `Recorres ${bx} + ${by} = ${d} m y el desplazamiento es √(${bx}² + ${by}²) ${rText} m. Tienen que salir 7 m y 5 m.` };
}

export default function L28Posicion() {
  const [state, setState] = useNotebookState("fq4-28", INITIAL, validate);
  const result = state.checked ? checkWalk(state.bx, state.by) : null;
  const solved = result?.ok === true;
  const bx = AX + state.bx * U;
  const by = AY - state.by * U;

  const pages: NotebookPage[] = [
    {
      title: "Posición y desplazamiento",
      beats: 2,
      tutor: {
        say: ["La posición se da con un vector desde un origen; el desplazamiento es el vector que une la posición inicial con la final."],
        doubts: [{ id: "distancia", label: "¿Desplazamiento y distancia son lo mismo?", message: "No: la distancia es lo que mide el camino; el desplazamiento, la flecha recta del principio al final. Solo coinciden en línea recta sin dar la vuelta." }],
      },
    },
    {
      title: "Velocidad y aceleración",
      beats: 2,
      tutor: {
        say: ["La velocidad dice cómo cambia la posición con el tiempo; la aceleración, cómo cambia la velocidad."],
        doubts: [{ id: "curva", label: "¿Hay aceleración en una curva a velocidad constante?", message: "Sí: cambia la dirección de la velocidad. Es la aceleración normal o centrípeta." }],
      },
    },
    {
      title: "Recorre 7 m y desplázate 5 m",
      done: solved,
      tutor: {
        say: ["Vas de A por las calles: primero hacia el este y luego hacia el norte. Lleva B a un sitio donde recorras 7 m y tu desplazamiento sea de 5 m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los dos tramos y el desplazamiento forman un triángulo rectángulo. ¿Qué catetos suman 7 y dan una hipotenusa de 5?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-28" title="Posición, velocidad y aceleración" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · vector posición">Posición y desplazamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta \vec r = \vec r_B - \vec r_A" />
                    <p>El desplazamiento solo depende del punto de salida y del de llegada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La distancia recorrida depende del camino: siempre es igual o mayor que el módulo del desplazamiento.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Camino curvo y desplazamiento recto">
                    <circle cx={100} cy={220} r={5} fill={C.ink} />
                    <circle cx={380} cy={160} r={5} fill={C.ink} />
                    <text x={92} y={245} fontSize={14} fill={C.ink}>
                      A
                    </text>
                    <text x={386} y={185} fontSize={14} fill={C.ink}>
                      B
                    </text>
                    <Arrow x1={100} y1={220} x2={378} y2={161} color={C.tangent} />
                    {beat >= 1 && <path d="M100,220 C140,60 300,40 380,160" fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />}
                    {beat >= 1 && (
                      <text x={240} y={70} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        distancia recorrida
                      </text>
                    )}
                    <text x={250} y={215} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      Δr
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ritmos de cambio">Velocidad y aceleración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v_m = \dfrac{\Delta x}{\Delta t} \qquad a_m = \dfrac{\Delta v}{\Delta t}" />
                    <p>Un coche que pasa de 0 a 20 m/s en 5 s tiene a = 4 m/s².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La aceleración tangencial cambia el módulo de la velocidad; la normal cambia su dirección.</p>
                    <Note tone="blue">En una curva tomada a 50 km/h constantes hay aceleración normal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Componentes tangencial y normal de la aceleración en una curva">
                    <path d="M60,260 Q240,40 420,260" fill="none" stroke={C.muted} strokeWidth={2} />
                    <circle cx={240} cy={150} r={6} fill={C.ink} />
                    <Arrow x1={240} y1={150} x2={330} y2={150} color={C.curve} />
                    <text x={336} y={146} fontSize={13} fill={C.curve}>
                      v
                    </text>
                    {beat >= 1 && <Arrow x1={240} y1={150} x2={240} y2={230} color={C.derivative} />}
                    {beat >= 1 && (
                      <text x={248} y={232} fontSize={13} fill={C.derivative}>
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Recorre 7 m y desplázate 5 m</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sales de A por las calles: primero hacia el este y luego hacia el norte (cada cuadro, 1 m). Coloca B para recorrer 7 m con un desplazamiento de 5 m.</p>
                <p className="nb-caption">Arrastra el punto B por la cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto B con 7 m de camino y 5 m de desplazamiento">
                  {Array.from({ length: MAX_X + 1 }, (_, i) => (
                    <line key={`v${i}`} x1={AX + i * U} x2={AX + i * U} y1={AY} y2={AY - MAX_Y * U} stroke="#e6dcc6" />
                  ))}
                  {Array.from({ length: MAX_Y + 1 }, (_, j) => (
                    <line key={`h${j}`} x1={AX} x2={AX + MAX_X * U} y1={AY - j * U} y2={AY - j * U} stroke="#e6dcc6" />
                  ))}
                  <path d={`M${AX},${AY} H${bx} V${by}`} fill="none" stroke={C.derivative} strokeWidth={2.4} strokeDasharray="6 4" />
                  {(state.bx > 0 || state.by > 0) && <Arrow x1={AX} y1={AY} x2={bx} y2={by} color={solved ? C.tangent : C.curve} />}
                  <circle cx={AX} cy={AY} r={5} fill={C.ink} />
                  <text x={AX - 16} y={AY + 18} fontSize={14} fill={C.ink}>
                    A
                  </text>
                  <text x={bx + 10} y={by - 10} fontSize={14} fill={C.ink}>
                    B
                  </text>
                  <DraggablePoint
                    x={bx}
                    y={by}
                    label={`B: ${state.bx} m al este, ${state.by} m al norte`}
                    color={C.point}
                    step={U}
                    onMove={(mx, my) => {
                      const nx = Math.max(0, Math.min(MAX_X, Math.round((mx - AX) / U)));
                      const ny = Math.max(0, Math.min(MAX_Y, Math.round((AY - my) / U)));
                      setState((s) => (s.bx === nx && s.by === ny ? s : { bx: nx, by: ny, checked: false }));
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
