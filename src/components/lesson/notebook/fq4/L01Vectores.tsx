"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";
import { hsub } from "../svg-sub";
import { Compass, Car, Watch, Weight } from "./laboratorio";

/** Física y Química 4.º ESO · 01 La actividad científica · 1. Magnitudes escalares y vectoriales. */

/** Reto: A = (4, 1). Colocar B para que la resultante sea R = (1, 5). */
export const A = { x: 4, y: 1 };
export const TARGET = { x: 1, y: 5 };

type State = { bx: number; by: number; checked: boolean };
const INITIAL: State = { bx: 1, by: 1, checked: false };
/** B se limita para que la punta de R quede dentro de la cuadrícula (−5 a 5). */
const BX = { min: -5 - A.x, max: 5 - A.x };
const BY = { min: -5 - A.y, max: 5 - A.y };
const inRange = (v: unknown, r: { min: number; max: number }): v is number => typeof v === "number" && Number.isInteger(v) && v >= r.min && v <= r.max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.bx, BX) && inRange(s.by, BY) ? { bx: s.bx, by: s.by, checked: s.checked === true } : INITIAL;
};

/** Módulo de un vector y suma por componentes. */
export const modulus = (x: number, y: number) => Math.hypot(x, y);
export const add = (u: { x: number; y: number }, v: { x: number; y: number }) => ({ x: u.x + v.x, y: u.y + v.y });
/** Producto escalar. */
export const dot = (u: { x: number; y: number }, v: { x: number; y: number }) => u.x * v.x + u.y * v.y;

const sgn = (n: number) => (n < 0 ? `−${-n}` : String(n));

export function checkSum(bx: number, by: number) {
  const R = add(A, { x: bx, y: by });
  if (R.x === TARGET.x && R.y === TARGET.y) return { ok: true, message: `Conseguido: B = (−3, 4), con módulo √(9 + 16) = 5. R = (4 − 3, 1 + 4) = (1, 5).` };
  const notes = [
    R.x !== TARGET.x && `Rₓ = 4 + (${sgn(bx)}) = ${sgn(R.x)}; tiene que ser 1.`,
    R.y !== TARGET.y && `R_y = 1 + (${sgn(by)}) = ${sgn(R.y)}; tiene que ser 5.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

/** Cuadrícula de −5 a 5 en ambos ejes, 26 px por unidad, con el origen en (240, 160). */
const U = 26;
const GX = (x: number) => 240 + x * U;
const GY = (y: number) => 160 - y * U;

function Grid() {
  return (
    <g pointerEvents="none">
      <rect x={GX(-5)} y={GY(5)} width={10 * U} height={10 * U} rx={6} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
      {Array.from({ length: 11 }, (_, i) => i - 5).map((k) => (
        <g key={k}>
          <line x1={GX(k)} x2={GX(k)} y1={GY(-5)} y2={GY(5)} stroke={C.muted} strokeOpacity={k === 0 ? 0 : 0.22} />
          <line x1={GX(-5)} x2={GX(5)} y1={GY(k)} y2={GY(k)} stroke={C.muted} strokeOpacity={k === 0 ? 0 : 0.22} />
        </g>
      ))}
      <line x1={GX(-5)} x2={GX(5) + 8} y1={GY(0)} y2={GY(0)} stroke={C.ink} strokeWidth={1.4} />
      <polygon points={`${GX(5) + 12},${GY(0)} ${GX(5) + 5},${GY(0) - 3.5} ${GX(5) + 5},${GY(0) + 3.5}`} fill={C.ink} />
      <line x1={GX(0)} x2={GX(0)} y1={GY(-5)} y2={GY(5) - 8} stroke={C.ink} strokeWidth={1.4} />
      <polygon points={`${GX(0)},${GY(5) - 12} ${GX(0) - 3.5},${GY(5) - 5} ${GX(0) + 3.5},${GY(5) - 5}`} fill={C.ink} />
      {[-4, -2, 2, 4].map((k) => (
        <g key={`tick-${k}`}>
          <text x={GX(k)} y={GY(0) + 12} textAnchor="middle" fontSize={10} fill={C.muted}>
            {sgn(k)}
          </text>
          <text x={GX(0) - 6} y={GY(k) + 3.5} textAnchor="end" fontSize={10} fill={C.muted}>
            {sgn(k)}
          </text>
        </g>
      ))}
      <text x={GX(0) - 6} y={GY(0) + 12} textAnchor="end" fontSize={10} fill={C.muted}>
        0
      </text>
      <text x={GX(5) + 14} y={GY(0) + 4} fontSize={12} fontWeight={600} fill={C.ink}>
        x
      </text>
      <text x={GX(0) + 8} y={GY(5) - 6} fontSize={12} fontWeight={600} fill={C.ink}>
        y
      </text>
    </g>
  );
}

export default function L01Vectores() {
  const [state, setState] = useNotebookState("fq4-01", INITIAL, validate);
  const result = state.checked ? checkSum(state.bx, state.by) : null;
  const solved = result?.ok === true;
  const R = add(A, { x: state.bx, y: state.by });

  const pages: NotebookPage[] = [
    {
      title: "Escalares y vectores",
      beats: 2,
      tutor: {
        say: ["Una magnitud escalar es un número con su unidad; una vectorial necesita además dirección y sentido."],
        doubts: [{ id: "ejemplos", label: "¿Ejemplos de cada una?", message: "Escalares: masa, tiempo, temperatura, energía. Vectoriales: desplazamiento, velocidad, aceleración, fuerza." }],
      },
    },
    {
      title: "Componentes y operaciones",
      beats: 3,
      tutor: {
        say: ["Un vector se descompone en sus componentes sobre los ejes; para sumar vectores se suman las componentes."],
        doubts: [{ id: "escalar", label: "¿Qué da el producto escalar?", message: "Un número: A · B = Aₓ Bₓ + A_y B_y. Vale cero si los vectores son perpendiculares." }],
      },
    },
    {
      title: "Completa la suma",
      done: solved,
      tutor: {
        say: ["El vector A = (4, 1) ya está dibujado. Coloca B para que la resultante sea R = (1, 5)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Componente a componente: Bₓ = Rₓ − Aₓ y B_y = R_y − A_y." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-01" title="Magnitudes escalares y vectoriales" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; módulo, dirección y sentido">Escalares y vectores</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Masa, tiempo, temperatura o energía quedan definidas con un número y una unidad: son <strong>escalares</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desplazamiento, velocidad o fuerza necesitan además dirección y sentido: son <strong>vectoriales</strong>. Se dibujan con una flecha cuya longitud es el <strong>módulo</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un vector con su módulo, dirección y sentido">
                    <rect x={18} y={14} width={444} height={112} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={30} y={24} width={196} height={20} rx={10} fill={`${C.secant}24`} stroke={`${C.secant}70`} />
                    <text x={128} y={38} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.secant}>
                      ESCALARES · número + unidad
                    </text>

                    <rect x={34} y={52} width={196} height={62} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <Weight x={68} y={83} w={42} h={42} />
                    <text x={102} y={79} fontSize={15} fontWeight={700} fill={C.ink}>
                      m = 5 kg
                    </text>
                    <text x={102} y={98} fontSize={11.5} fill={C.muted}>
                      masa · sin dirección
                    </text>

                    <rect x={250} y={52} width={196} height={62} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <Watch x={284} y={83} w={42} h={42} />
                    <text x={318} y={79} fontSize={15} fontWeight={700} fill={C.ink}>
                      t = 12 s
                    </text>
                    <text x={318} y={98} fontSize={11.5} fill={C.muted}>
                      tiempo · sin dirección
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={18} y={136} width={444} height={170} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={30} y={146} width={258} height={20} rx={10} fill={`${C.curve}1e`} stroke={`${C.curve}66`} />
                        <text x={159} y={160} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                          VECTORIALES · módulo, dirección y sentido
                        </text>

                        <Car x={82} y={262} w={64} h={36} rotate={-22} />
                        <Compass x={426} y={266} w={40} h={40} />

                        <line x1={105} x2={405} y1={266} y2={146} stroke={C.muted} strokeWidth={1.4} strokeDasharray="5 5" />
                        <circle cx={145} cy={250} r={4.5} fill={C.curve} stroke="#fffef7" strokeWidth={1.5} />
                        <text x={145} y={272} textAnchor="middle" fontSize={11} fill={C.muted}>
                          origen
                        </text>

                        <Arrow x1={145} y1={250} x2={325} y2={178} color={C.curve} label="v = 20 m/s" labelSide="above" />

                        <line x1={153} y1={270} x2={333} y2={198} stroke={C.ink} strokeOpacity={0.55} strokeWidth={1.1} />
                        <line x1={150} y1={264} x2={156} y2={276} stroke={C.ink} strokeOpacity={0.55} strokeWidth={1.1} />
                        <line x1={330} y1={192} x2={336} y2={204} stroke={C.ink} strokeOpacity={0.55} strokeWidth={1.1} />
                        <text x={252} y={252} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          módulo (longitud)
                        </text>

                        <line x1={328} y1={176} x2={350} y2={166} stroke={C.derivative} strokeWidth={1.1} strokeDasharray="3 3" />
                        <text x={354} y={168} fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          sentido (punta)
                        </text>
                        <text x={402} y={196} textAnchor="middle" fontSize={11} fill={C.muted}>
                          dirección (recta)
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
              <PageHeading eyebrow="Explicar; trabajar con componentes">Componentes y operaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v_x = v\cos\alpha \qquad v_y = v\,\text{sen}\,\alpha" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para sumar, se suman las componentes; en el dibujo, la cola de B va en la punta de A.</p>
                    <Formula tex="\vec A + \vec B = (A_x + B_x,\ A_y + B_y)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="|\vec R| = \sqrt{R_x^2 + R_y^2}" />
                    <Note tone="blue">(3, 4) tiene módulo √(9 + 16) = 5.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de dos vectores colocando uno tras otro">
                    <Grid />
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <polygon points={`${GX(0)},${GY(0)} ${GX(3)},${GY(0)} ${GX(3)},${GY(4)}`} fill={`${C.tangent}14`} />
                        <rect x={GX(3) - 10} y={GY(0) - 10} width={10} height={10} fill="none" stroke={C.tangent} strokeOpacity={0.75} strokeWidth={1.2} />
                        <rect x={8} y={18} width={96} height={74} rx={8} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={16} y={38} fontSize={12} fontWeight={700} fill={C.tangent}>
                          R = (3, 4)
                        </text>
                        <text x={16} y={58} fontSize={11.5} fill={C.ink}>
                          {hsub("|R| = √(3²+4²)")}
                        </text>
                        <text x={16} y={77} fontSize={12.5} fontWeight={700} fill={C.tangent}>
                          = 5
                        </text>
                      </g>
                    )}
                    <g pointerEvents="none">
                      <line x1={GX(3)} y1={GY(1)} x2={GX(3)} y2={GY(0)} stroke={C.curve} strokeOpacity={0.55} strokeWidth={1.2} strokeDasharray="4 4" />
                      <line x1={GX(3)} y1={GY(1)} x2={GX(0)} y2={GY(1)} stroke={C.curve} strokeOpacity={0.55} strokeWidth={1.2} strokeDasharray="4 4" />
                      <path d="M264,160 A24,24 0 0,0 262.77,152.41" fill="none" stroke={C.curve} strokeWidth={1.4} />
                      <text x={286} y={157} fontSize={11} fontWeight={600} fill={C.curve}>
                        α
                      </text>
                      <text x={GX(1.55)} y={GY(1.15)} fontSize={14} fill={C.curve}>A</text>
                      <text x={GX(1.5)} y={GY(0) + 37} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                        {hsub("Aₓ = 3")}
                      </text>
                      <text x={GX(0) - 8} y={GY(0.5) + 4} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.curve}>
                        {hsub("Aᵧ = 1")}
                      </text>
                    </g>
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={GX(0)} y1={GY(0)} x2={GX(0)} y2={GY(3)} stroke={C.derivative} strokeOpacity={0.32} strokeWidth={1.4} strokeDasharray="4 4" />
                        <line x1={GX(0)} y1={GY(3)} x2={GX(3)} y2={GY(4)} stroke={C.curve} strokeOpacity={0.32} strokeWidth={1.4} strokeDasharray="4 4" />
                      </g>
                    )}
                    <Arrow x1={GX(0)} y1={GY(0)} x2={GX(3)} y2={GY(1)} color={C.curve}  />
                    {beat >= 1 && <Arrow x1={GX(3)} y1={GY(1)} x2={GX(3)} y2={GY(4)} color={C.derivative} label="B = (0, 3)" labelSide="right" />}
                    {beat >= 1 && <Arrow x1={GX(0)} y1={GY(0)} x2={GX(3)} y2={GY(4)} color={C.tangent} label="R = (3, 4)" labelSide="left" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Completa la suma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El vector A = (4, 1) ya está dibujado. Coloca el vector B, que empieza en la punta de A, para que la resultante sea R = (1, 5).</p>
                <p className="nb-caption">Arrastra la punta de B hasta la meta. Los trazos discontinuos muestran sus componentes horizontal y vertical.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: vector B para que la resultante sea (1, 5)">
                  <Grid />
                  <g pointerEvents="none">
                    <circle cx={GX(TARGET.x)} cy={GY(TARGET.y)} r={10} fill={`${C.tangent}18`} stroke={C.tangent} strokeOpacity={0.7} strokeDasharray="3 3" />
                    <circle cx={GX(TARGET.x)} cy={GY(TARGET.y)} r={5} fill="none" stroke={C.tangent} strokeWidth={1.6} />
                    <line x1={GX(TARGET.x) - 13} y1={GY(TARGET.y)} x2={GX(TARGET.x) + 13} y2={GY(TARGET.y)} stroke={C.tangent} strokeOpacity={0.55} strokeWidth={1.1} />
                    <line x1={GX(TARGET.x)} y1={GY(TARGET.y) - 13} x2={GX(TARGET.x)} y2={GY(TARGET.y) + 13} stroke={C.tangent} strokeOpacity={0.55} strokeWidth={1.1} />
                    <text x={GX(TARGET.x)} y={GY(TARGET.y) - 14} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.tangent}>
                      meta (1, 5)
                    </text>

                    <line x1={GX(R.x)} y1={GY(R.y)} x2={GX(R.x)} y2={GY(0)} stroke={solved ? C.tangent : C.muted} strokeOpacity={0.35} strokeDasharray="3 3" />
                    <line x1={GX(R.x)} y1={GY(R.y)} x2={GX(0)} y2={GY(R.y)} stroke={solved ? C.tangent : C.muted} strokeOpacity={0.35} strokeDasharray="3 3" />
                    <circle cx={GX(A.x)} cy={GY(A.y)} r={4.5} fill="#fffef7" stroke={C.curve} strokeWidth={1.6} />
                  </g>

                  <path d={`M${GX(A.x)} ${GY(A.y)}H${GX(R.x)}V${GY(R.y)}`} fill="none" stroke={C.derivative} strokeWidth={1.6} strokeDasharray="4 4" />
                  <Arrow x1={GX(0)} y1={GY(0)} x2={GX(A.x)} y2={GY(A.y)} color={C.curve}  />
                  {(state.bx !== 0 || state.by !== 0) && <Arrow x1={GX(A.x)} y1={GY(A.y)} x2={GX(R.x)} y2={GY(R.y)} color={C.derivative} />}
                  {(R.x !== 0 || R.y !== 0) && <Arrow x1={GX(0)} y1={GY(0)} x2={GX(R.x)} y2={GY(R.y)} color={solved ? C.tangent : C.ink} width={2} />}

                  <g pointerEvents="none">
                    <rect x={6} y={14} width={98} height={78} rx={8} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <text x={14} y={33} fontSize={12} fontWeight={700} fill={C.derivative}>
                      {`B = (${sgn(state.bx)}, ${sgn(state.by)})`}
                    </text>
                    <text x={14} y={53} fontSize={12} fill={C.derivative}>
                      {`|B| ${plainRelation(modulus(state.bx, state.by), 2)}`}
                    </text>
                    <text x={14} y={76} fontSize={12.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {`R = (${sgn(R.x)}, ${sgn(R.y)})`}
                    </text>

                    <rect x={376} y={14} width={98} height={82} rx={8} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <line x1={384} y1={31} x2={400} y2={31} stroke={C.curve} strokeWidth={2.5} />
                    <text x={406} y={35} fontSize={11} fill={C.ink}>
                      A = (4, 1)
                    </text>
                    <line x1={384} y1={49} x2={400} y2={49} stroke={C.derivative} strokeWidth={2.5} />
                    <text x={406} y={53} fontSize={11} fill={C.ink}>
                      B móvil
                    </text>
                    <line x1={384} y1={67} x2={400} y2={67} stroke={solved ? C.tangent : C.ink} strokeWidth={2} />
                    <text x={406} y={71} fontSize={11} fill={C.ink}>
                      R = A + B
                    </text>
                    <circle cx={392} cy={85} r={4} fill="none" stroke={C.tangent} strokeWidth={1.5} />
                    <text x={406} y={88} fontSize={11} fill={C.tangent}>
                      meta (1, 5)
                    </text>
                  </g>

                  <DraggablePoint
                    x={GX(R.x)}
                    y={GY(R.y)}
                    label={`Punta de B: B = (${sgn(state.bx)}, ${sgn(state.by)})`}
                    color={C.derivative}
                    step={U}
                    onMove={(mx, my) => {
                      const bx = Math.max(BX.min, Math.min(BX.max, Math.round((mx - GX(0)) / U) - A.x));
                      const by = Math.max(BY.min, Math.min(BY.max, Math.round((GY(0) - my) / U) - A.y));
                      setState((s) => (s.bx === bx && s.by === by ? s : { bx, by, checked: false }));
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
