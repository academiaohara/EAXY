"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "../fq4/laboratorio";
import { ReglaLapizSketch } from "./tema3-sketches";

/** Física y Química 1.º Bachillerato · 03 Enlace químico · 2. Enlace covalente y estructuras de Lewis. */

/** Reto: estructura de Lewis del CO₂, 4 + 2 · 6 = 16 electrones de valencia → O=C=O con 2 pares solitarios en cada O. */
export const VALENCE = 16;
export const MAX_ORDER = 3;
export const MAX_LP = 4;

type State = { order: number; lp: number; checked: boolean };
const INITIAL: State = { order: 1, lp: 0, checked: false };
const inRange = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.order, MAX_ORDER) && inRange(s.lp, MAX_LP)
    ? { order: s.order as number, lp: s.lp as number, checked: s.checked === true }
    : INITIAL;
};

/** Electrones dibujados: dos enlaces de `order` pares y `lp` pares solitarios en cada O. */
export const electronsUsed = (order: number, lp: number) => 2 * (2 * order) + 2 * (2 * lp);
/** Electrones alrededor del C (solo enlaces) y de cada O (enlace + pares solitarios). */
export const aroundC = (order: number) => 4 * order;
export const aroundO = (order: number, lp: number) => 2 * order + 2 * lp;

export function checkCO2(order: number, lp: number) {
  if (order === 0) return { ok: false, message: "Sin enlaces no hay molécula: une el carbono con cada oxígeno." };
  const used = electronsUsed(order, lp);
  if (used !== VALENCE) return { ok: false, message: `Has dibujado ${used} electrones, y el CO₂ tiene 4 + 2 · 6 = 16 de valencia.` };
  if (order === 1)
    return {
      ok: false,
      message: "Los oxígenos tienen su octeto, pero el carbono solo tiene 4 electrones a su alrededor. Convierte pares solitarios en enlaces.",
    };
  if (order === 3) return { ok: false, message: "El carbono tendría 12 electrones a su alrededor: se pasa del octeto." };
  return { ok: true, message: "Conseguido: O=C=O. 16 electrones = 2 · (4 pares enlazantes + 4 solitarios). Cada átomo tiene 8 a su alrededor." };
}

/** Pares solitarios de un O: fuera, arriba, abajo y, si sobra, en diagonal. */
function LonePairs({ x, y, n, side, color }: { x: number; y: number; n: number; side: 1 | -1; color: string }) {
  const spots = [
    { dx: 26 * side, dy: 0, v: true },
    { dx: 0, dy: -26, v: false },
    { dx: 0, dy: 26, v: false },
    { dx: 20 * side, dy: -20, v: false },
  ];
  return (
    <g>
      {spots.slice(0, n).map((p, i) => (
        <g key={i}>
          <circle cx={x + p.dx + (p.v ? 0 : -5)} cy={y + p.dy + (p.v ? -5 : 0)} r={3.5} fill={color} />
          <circle cx={x + p.dx + (p.v ? 0 : 5)} cy={y + p.dy + (p.v ? 5 : 0)} r={3.5} fill={color} />
        </g>
      ))}
    </g>
  );
}

/** Enlace de orden `order` entre x1 y x2 a la altura y. */
function Bond({ x1, x2, y, order, color }: { x1: number; x2: number; y: number; order: number; color: string }) {
  return (
    <g>
      {Array.from({ length: order }, (_, i) => (
        <line
          key={i}
          x1={x1}
          x2={x2}
          y1={y + (i - (order - 1) / 2) * 8}
          y2={y + (i - (order - 1) / 2) * 8}
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

const BONDS = [
  { f: "C–C", pm: 154, kj: 348, order: 1, tag: "sencillo" },
  { f: "C=C", pm: 134, kj: 614, order: 2, tag: "doble" },
  { f: "C≡C", pm: 120, kj: 839, order: 3, tag: "triple" },
];

export default function L09Lewis() {
  const [state, setState] = useNotebookState("fq1b-09", INITIAL, validate);
  const result = state.checked ? checkCO2(state.order, state.lp) : null;
  const solved = result?.ok === true;
  const set = (key: "order" | "lp") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));
  const eC = aroundC(state.order);
  const eO = aroundO(state.order, state.lp);
  const used = electronsUsed(state.order, state.lp);
  const ink = solved ? C.tangent : C.ink;

  const pages: NotebookPage[] = [
    {
      title: "Compartir pares de electrones",
      beats: 2,
      tutor: {
        say: ["Entre no metales, los átomos completan el octeto compartiendo pares de electrones."],
        doubts: [
          {
            id: "dativo",
            label: "¿Qué es un enlace dativo?",
            message: "Uno en que los dos electrones del par los pone el mismo átomo, como el N del NH₃ al unirse a un H⁺ para dar NH₄⁺.",
          },
        ],
      },
    },
    {
      title: "Estructuras de Lewis",
      beats: 2,
      tutor: {
        say: ["Una estructura de Lewis reparte todos los electrones de valencia en pares enlazantes y pares solitarios."],
        doubts: [
          {
            id: "excep",
            label: "¿Siempre se cumple el octeto?",
            message: "No: el BF₃ se queda con 6 electrones en el B, el SF₆ tiene 12 en el S y el NO tiene un número impar.",
          },
        ],
      },
    },
    {
      title: "Dibuja el Lewis del CO₂",
      done: solved,
      tutor: {
        say: ["El carbono va en el centro. Elige el orden de los dos enlaces C–O y los pares solitarios de cada oxígeno."],
        doubts: [
          { id: "pista", label: "Dame una pista", message: "Hay 16 electrones. Comprueba el octeto del carbono: solo tiene electrones de enlace." },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-09"
      title="Enlace covalente y estructuras de Lewis"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; orden de enlace">Compartir pares de electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un par compartido es un enlace sencillo; dos pares, doble; tres, triple.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuantos más pares comparten dos átomos, más corto y más fuerte es el enlace.</p>
                    <Note tone="blue">Si un átomo es más electronegativo, atrae el par: enlace polar, con cargas parciales δ+ y δ−.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Longitud y energía de los enlaces sencillo, doble y triple entre carbonos"
                  >
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={222} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={143} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Orden de enlace, longitud y energía
                    </text>
                    <ReglaLapizSketch x={418} y={44} w={46} />

                    {BONDS.map((b, i) => {
                      const y = 94 + i * 74;
                      const len = b.pm * 0.95;
                      return (
                        <g key={b.f}>
                          <rect x={34} y={y - 26} width={412} height={54} rx={10} fill="#fffef7" stroke="#d9d0be" />
                          <text x={58} y={y + 4} fontSize={11.5} fontWeight={600} fill={C.muted}>
                            {b.tag}
                          </text>
                          <circle cx={126} cy={y} r={14} fill={`${C.muted}33`} stroke={C.ink} strokeWidth={1.4} />
                          <circle cx={126 + len} cy={y} r={14} fill={`${C.muted}33`} stroke={C.ink} strokeWidth={1.4} />
                          <text x={126} y={y + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                            C
                          </text>
                          <text x={126 + len} y={y + 4} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                            C
                          </text>
                          <Bond x1={140} x2={112 + len} y={y} order={b.order} color={C.curve} />
                          {beat >= 1 && (
                            <g>
                              <rect x={310} y={y - 14} width={124} height={28} rx={8} fill={`${C.derivative}14`} stroke={C.derivative} />
                              <text x={372} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                                {`${b.pm} pm · ${b.kj} kJ/mol`}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar electrones">Estructuras de Lewis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Suma los electrones de valencia, pon en el centro el átomo menos electronegativo (nunca el H) y únelo con enlaces sencillos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Reparte el resto en pares solitarios hasta completar octetos. Si no llegan, convierte pares solitarios en enlaces dobles o
                      triples.
                    </p>
                    <Formula tex="E = 2\,(\text{pares enlazantes} + \text{pares solitarios})" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estructura de Lewis del agua">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={196} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={130} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("Ejemplo: Lewis del H₂O")}
                    </text>

                    <rect x={60} y={64} width={360} height={172} rx={12} fill="#fffef7" stroke="#d9d0be" />
                    <circle cx={240} cy={146} r={54} fill="none" stroke={beat >= 1 ? C.tangent : "#d9d0be"} strokeDasharray="4 4" strokeWidth={1.5} />
                    <text x={240} y={156} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.ink}>
                      O
                    </text>
                    <text x={144} y={208} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink}>
                      H
                    </text>
                    <text x={336} y={208} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink}>
                      H
                    </text>
                    <line x1={222} y1={156} x2={162} y2={190} stroke={C.curve} strokeWidth={2.8} strokeLinecap="round" />
                    <line x1={258} y1={156} x2={318} y2={190} stroke={C.curve} strokeWidth={2.8} strokeLinecap="round" />

                    {beat >= 1 && (
                      <g>
                        <circle cx={213} cy={118} r={3.8} fill={C.derivative} />
                        <circle cx={222} cy={108} r={3.8} fill={C.derivative} />
                        <circle cx={258} cy={108} r={3.8} fill={C.derivative} />
                        <circle cx={267} cy={118} r={3.8} fill={C.derivative} />
                        <text x={240} y={90} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                          2 pares solitarios
                        </text>
                        <rect x={82} y={252} width={316} height={32} rx={10} fill="#fffef7" stroke={C.tangent} />
                        <text x={240} y={273} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                          {hsub("H₂O: 2 · 1 + 6 = 8 = 2 · (2 + 2)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Dibuja el Lewis del CO₂</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El CO₂ tiene el carbono en el centro y 4 + 2 · 6 = 16 electrones de valencia. Dibuja su estructura de Lewis.
                </p>
                <p className="nb-caption">
                  Pulsa un enlace para añadir un par compartido o un O para añadir un par solitario. Los dos lados cambian a la vez.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: estructura de Lewis del dióxido de carbono">
                  <rect x={14} y={10} width={452} height={158} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <Bond x1={162} x2={222} y={88} order={state.order} color={solved ? C.tangent : C.curve} />
                  <Bond x1={258} x2={318} y={88} order={state.order} color={solved ? C.tangent : C.curve} />

                  {[
                    { x: 140, s: "O", side: -1 as const, e: eO },
                    { x: 240, s: "C", side: 1 as const, e: eC },
                    { x: 340, s: "O", side: 1 as const, e: eO },
                  ].map((a) => {
                    const octet = a.e === 8;
                    return (
                      <g key={a.x}>
                        <circle
                          cx={a.x}
                          cy={88}
                          r={34}
                          fill="none"
                          stroke={octet ? C.tangent : "#d9d0be"}
                          strokeDasharray="4 3"
                          strokeWidth={octet ? 1.8 : 1.1}
                        />
                        <text x={a.x} y={98} textAnchor="middle" fontSize={28} fontWeight={700} fill={ink}>
                          {a.s}
                        </text>
                        {a.s === "O" && <LonePairs x={a.x} y={88} n={state.lp} side={a.side} color={C.derivative} />}
                        <rect
                          x={a.x - 28}
                          y={134}
                          width={56}
                          height={22}
                          rx={8}
                          fill={octet ? `${C.tangent}1c` : "#fffef7"}
                          stroke={octet ? C.tangent : "#d9d0be"}
                        />
                        <text x={a.x} y={149} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={octet ? C.tangent : C.muted}>
                          {hsub(octet ? `${a.e} e⁻ ✓` : `${a.e} e⁻`)}
                        </text>
                      </g>
                    );
                  })}

                  <rect
                    x={14}
                    y={176}
                    width={452}
                    height={44}
                    rx={10}
                    fill="#fffef7"
                    stroke={used === VALENCE ? C.tangent : used > VALENCE ? C.curve : "#d9d0be"}
                    strokeWidth={1.4}
                  />
                  <text
                    x={118}
                    y={203}
                    textAnchor="middle"
                    fontSize={12.5}
                    fontWeight={600}
                    fill={used === VALENCE ? C.tangent : used > VALENCE ? C.curve : C.ink}
                  >
                    {`electrones: ${used} de ${VALENCE}`}
                  </text>
                  {Array.from({ length: VALENCE }, (_, idx) => (
                    <circle
                      key={idx}
                      cx={218 + idx * 14.5}
                      cy={198}
                      r={4.2}
                      fill={idx < used ? (used > VALENCE ? C.curve : used === VALENCE ? C.tangent : C.point) : "#faf6ec"}
                      stroke={idx < used ? (used > VALENCE ? C.curve : C.point) : "#d9d0be"}
                    />
                  ))}

                  {[-1, 1].map((side) => {
                    const name = side < 0 ? "izquierdo" : "derecho";
                    return (
                      <g key={side}>
                        <Control
                          label={"Añadir enlace " + name}
                          disabled={state.order >= MAX_ORDER || used >= VALENCE}
                          act={() => set("order")(state.order + 1)}
                        >
                          <rect
                            x={240 + 48 * side - 21}
                            y={69}
                            width={42}
                            height={38}
                            rx={9}
                            fill={C.curve + "0c"}
                            stroke={C.curve + "66"}
                            strokeDasharray="3 3"
                          />
                        </Control>
                        <Control
                          label={"Añadir par al oxígeno " + name}
                          disabled={state.lp >= MAX_LP || used >= VALENCE}
                          act={() => set("lp")(state.lp + 1)}
                        >
                          <circle
                            cx={240 + 100 * side}
                            cy={88}
                            r={29}
                            fill={C.derivative + "0c"}
                            stroke={C.derivative + "66"}
                            strokeDasharray="3 3"
                          />
                        </Control>
                      </g>
                    );
                  })}
                  <Control label="Retirar enlaces" act={() => set("order")(state.order - 1)} disabled={state.order === 0}>
                    <rect x={28} y={245} width={200} height={42} rx={12} fill={C.curve + "14"} stroke={C.curve} />
                    <text x={128} y={271} textAnchor="middle" fill={C.curve} fontSize={14} fontWeight={650}>
                      Retirar enlaces
                    </text>
                  </Control>
                  <Control label="Retirar pares libres" act={() => set("lp")(state.lp - 1)} disabled={state.lp === 0}>
                    <rect x={252} y={245} width={200} height={42} rx={12} fill={C.derivative + "14"} stroke={C.derivative} />
                    <text x={352} y={271} textAnchor="middle" fill={C.derivative} fontSize={14} fontWeight={650}>
                      Retirar pares libres
                    </text>
                  </Control>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
