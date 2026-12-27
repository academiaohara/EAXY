"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

import { hsub } from "../svg-sub";
import { CocheVelocidadSketch, PersonaSketch } from "./tema7-sketches";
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
  if (d === 7 && r === 5)
    return {
      ok: true,
      message: `Conseguido: recorres ${bx} + ${by} = 7 m, y el desplazamiento es √(${bx}² + ${by}²) = 5 m. Solo coinciden si el camino es recto.`,
    };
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
        doubts: [
          {
            id: "distancia",
            label: "¿Desplazamiento y distancia son lo mismo?",
            message:
              "No: la distancia es lo que mide el camino; el desplazamiento, la flecha recta del principio al final. Solo coinciden en línea recta sin dar la vuelta.",
          },
        ],
      },
    },
    {
      title: "Velocidad y aceleración",
      beats: 2,
      tutor: {
        say: ["La velocidad dice cómo cambia la posición con el tiempo; la aceleración, cómo cambia la velocidad."],
        doubts: [
          {
            id: "curva",
            label: "¿Hay aceleración en una curva a velocidad constante?",
            message: "Sí: cambia la dirección de la velocidad. Es la aceleración normal o centrípeta.",
          },
        ],
      },
    },
    {
      title: "Recorre 7 m y desplázate 5 m",
      done: solved,
      tutor: {
        say: [
          "Vas de A por las calles: primero hacia el este y luego hacia el norte. Lleva B a un sitio donde recorras 7 m y tu desplazamiento sea de 5 m.",
        ],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Los dos tramos y el desplazamiento forman un triángulo rectángulo. ¿Qué catetos suman 7 y dan una hipotenusa de 5?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-28"
      title="Posición, velocidad y aceleración"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; vector posición">Posición y desplazamiento</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={24} y={22} width={432} height={274} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <line x1={58} y1={266} x2={100} y2={220} stroke={C.muted} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="3 3" />
                      <line x1={58} y1={266} x2={380} y2={160} stroke={C.muted} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="3 3" />
                      <circle cx={58} cy={266} r={4} fill={C.muted} />
                      <text x={46} y={276} fontSize={12} fontWeight={600} fill={C.muted}>
                        O
                      </text>
                      <PersonaSketch x={68} y={194} w={46} opacity={0.85} />
                      <circle cx={100} cy={220} r={5.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />
                      <circle cx={380} cy={160} r={5.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />
                      <text x={92} y={246} fontSize={14} fontWeight={700} fill={C.ink}>
                        A
                      </text>
                      <text x={390} y={178} fontSize={14} fontWeight={700} fill={C.ink}>
                        B
                      </text>
                      <Arrow x1={100} y1={220} x2={376} y2={161} color={C.tangent} />
                      <rect x={184} y={202} width={116} height={24} rx={12} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.5} strokeWidth={1.2} />
                      <text x={242} y={218} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
                        Δr (línea recta)
                      </text>
                      {beat >= 1 && (
                        <>
                          <path
                            d="M100,220 C140,60 300,40 380,160"
                            fill="none"
                            stroke={C.derivative}
                            strokeWidth={2.6}
                            strokeDasharray="6 4"
                            strokeLinecap="round"
                          />
                          <rect
                            x={174}
                            y={50}
                            width={140}
                            height={24}
                            rx={12}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.2}
                          />
                          <text x={244} y={66} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                            distancia recorrida
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ritmos de cambio">Velocidad y aceleración</PageHeading>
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
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Componentes tangencial y normal de la aceleración en una curva"
                  >
                    <g pointerEvents="none">
                      <rect x={24} y={22} width={432} height={274} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <path d="M60,260 Q240,40 420,260" fill="none" stroke="#e8dfd0" strokeWidth={28} strokeLinecap="round" />
                      <path d="M60,260 Q240,40 420,260" fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="6 5" />
                      <CocheVelocidadSketch x={240} y={120} w={60} opacity={0.85} />
                      <circle cx={240} cy={150} r={6} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />
                      <Arrow x1={240} y1={150} x2={334} y2={150} color={C.curve} />
                      <rect x={340} y={136} width={28} height={22} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.5} strokeWidth={1.1} />
                      <text x={354} y={151} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                        v
                      </text>
                      {beat >= 1 && (
                        <>
                          <path d="M240,162 h12 v-12" fill="none" stroke={C.muted} strokeWidth={1.4} />
                          <Arrow x1={240} y1={150} x2={240} y2={232} color={C.derivative} />
                          <rect
                            x={248}
                            y={214}
                            width={34}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.1}
                          />
                          <text x={265} y={229} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                            {hsub("aₙ")}
                          </text>
                          <circle cx={240} cy={262} r={3.5} fill={C.muted} />
                          <text x={240} y={278} textAnchor="middle" fontSize={11} fill={C.muted}>
                            hacia el interior de la curva
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Recorre 7 m y desplázate 5 m</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Sales de A por las calles: primero hacia el este y luego hacia el norte (cada cuadro, 1 m). Coloca B para recorrer 7 m con un
                  desplazamiento de 5 m.
                </p>
                <p className="nb-caption">Arrastra B de cruce en cruce. Compara el camino naranja por las calles con la flecha que une A y B.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: punto B con 7 m de camino y 5 m de desplazamiento">
                  <g pointerEvents="none">
                    <rect x={46} y={38} width={394} height={260} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={96} y={8} width={288} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.2} />
                    <text x={240} y={24} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {`camino = ${pathLength(state.bx, state.by)} m · Δr ${
                        Number.isInteger(displacement(state.bx, state.by))
                          ? `= ${displacement(state.bx, state.by)}`
                          : `≈ ${displacement(state.bx, state.by).toFixed(2).replace(".", ",")}`
                      } m`}
                    </text>
                    <circle cx={416} cy={70} r={16} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                    <text x={416} y={66} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.ink}>
                      N
                    </text>
                    <path d="M416,69 v8 M416,74 h7" stroke={C.muted} strokeWidth={1.3} strokeLinecap="round" />
                    <text x={427} y={78} fontSize={9.5} fontWeight={700} fill={C.muted}>
                      E
                    </text>
                    {Array.from({ length: MAX_X * MAX_Y }, (_, i) => {
                      const park = [2, 8, 11, 14, 18, 24, 30, 36, 43, 48, 51, 55, 59, 62, 67].includes(i);
                      return (
                        <g key={i} transform={`translate(${AX + (i % MAX_X) * U + 15} ${AY - Math.floor(i / MAX_X) * U - 15})`}>
                          <rect x="-10" y="-10" width="20" height="20" rx="4" fill={park ? "#d1e8d1" : "#e4e6e2"} />
                          {park ? (
                            <path d="M-5 5a4 4 0 1 1 .1 0 M4 0a4 4 0 1 1 .1 0" fill="#93c6a9" />
                          ) : (
                            <path d="M-6 5V-5H5" fill="none" stroke="#cdd4d6" strokeWidth="4" />
                          )}
                        </g>
                      );
                    })}
                    {Array.from({ length: MAX_X + 1 }, (_, i) => (
                      <line key={`v${i}`} x1={AX + i * U} x2={AX + i * U} y1={AY} y2={AY - MAX_Y * U} stroke="#e6dcc6" />
                    ))}
                    {Array.from({ length: MAX_Y + 1 }, (_, j) => (
                      <line key={`h${j}`} x1={AX} x2={AX + MAX_X * U} y1={AY - j * U} y2={AY - j * U} stroke="#e6dcc6" />
                    ))}
                    {[0, 5, 10].map((m) => (
                      <text key={`xm${m}`} x={AX + m * U} y={AY + 16} textAnchor="middle" fontSize={10} fill={C.muted}>
                        {`${m} m`}
                      </text>
                    ))}
                    {[0, 3, 5, 7].map((m) => (
                      <text key={`ym${m}`} x={AX - 10} y={AY - m * U + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                        {`${m} m`}
                      </text>
                    ))}
                    <path d={`M${AX},${AY} H${bx} V${by}`} fill="none" stroke={C.derivative} strokeWidth={2.6} strokeDasharray="6 4" />
                    {state.bx > 0 && (
                      <text x={(AX + bx) / 2} y={AY - 6} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                        {`${state.bx} m`}
                      </text>
                    )}
                    {state.by > 0 && (
                      <text x={bx + 10} y={(AY + by) / 2 + 4} fontSize={11} fontWeight={600} fill={C.derivative}>
                        {`${state.by} m`}
                      </text>
                    )}
                    {(state.bx > 0 || state.by > 0) && <Arrow x1={AX} y1={AY} x2={bx} y2={by} color={solved ? C.tangent : C.curve} />}
                    <circle cx={AX} cy={AY} r={5.5} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />
                    <text x={AX - 16} y={AY + 24} fontSize={14} fontWeight={700} fill={C.ink}>
                      A
                    </text>
                    <text x={bx === 390 ? bx - 15 : bx + 10} y={Math.max(54, by - 10)} fontSize={14} fontWeight={700} fill={C.ink}>
                      B
                    </text>
                  </g>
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
