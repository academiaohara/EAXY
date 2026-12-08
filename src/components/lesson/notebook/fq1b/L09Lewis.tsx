"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";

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
  return inRange(s.order, MAX_ORDER) && inRange(s.lp, MAX_LP) ? { order: s.order as number, lp: s.lp as number, checked: s.checked === true } : INITIAL;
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
  if (order === 1) return { ok: false, message: "Los oxígenos tienen su octeto, pero el carbono solo tiene 4 electrones a su alrededor. Convierte pares solitarios en enlaces." };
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
        <line key={i} x1={x1} x2={x2} y1={y + (i - (order - 1) / 2) * 8} y2={y + (i - (order - 1) / 2) * 8} stroke={color} strokeWidth={2.5} />
      ))}
    </g>
  );
}

const BONDS = [
  { f: "C–C", pm: 154, kj: 348, order: 1 },
  { f: "C=C", pm: 134, kj: 614, order: 2 },
  { f: "C≡C", pm: 120, kj: 839, order: 3 },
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
        doubts: [{ id: "dativo", label: "¿Qué es un enlace dativo?", message: "Uno en que los dos electrones del par los pone el mismo átomo, como el N del NH₃ al unirse a un H⁺ para dar NH₄⁺." }],
      },
    },
    {
      title: "Estructuras de Lewis",
      beats: 2,
      tutor: {
        say: ["Una estructura de Lewis reparte todos los electrones de valencia en pares enlazantes y pares solitarios."],
        doubts: [{ id: "excep", label: "¿Siempre se cumple el octeto?", message: "No: el BF₃ se queda con 6 electrones en el B, el SF₆ tiene 12 en el S y el NO tiene un número impar." }],
      },
    },
    {
      title: "Dibuja el Lewis del CO₂",
      done: solved,
      tutor: {
        say: ["El carbono va en el centro. Elige el orden de los dos enlaces C–O y los pares solitarios de cada oxígeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay 16 electrones. Comprueba el octeto del carbono: solo tiene electrones de enlace." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-09" title="Enlace covalente y estructuras de Lewis" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · orden de enlace">Compartir pares de electrones</PageHeading>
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
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Longitud y energía de los enlaces sencillo, doble y triple entre carbonos">
                    {BONDS.map((b, i) => {
                      const y = 80 + i * 80;
                      const len = b.pm * 1.3;
                      return (
                        <g key={b.f}>
                          <circle cx={120} cy={y} r={16} fill={`${C.muted}33`} stroke={C.ink} />
                          <circle cx={120 + len} cy={y} r={16} fill={`${C.muted}33`} stroke={C.ink} />
                          <text x={120} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                            C
                          </text>
                          <text x={120 + len} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                            C
                          </text>
                          <Bond x1={136} x2={104 + len} y={y} order={b.order} color={C.curve} />
                          {beat >= 1 && (
                            <text x={340} y={y + 5} fontSize={13} fill={C.derivative}>
                              {`${b.pm} pm · ${b.kj} kJ/mol`}
                            </text>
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
              <PageHeading eyebrow="Explicar · contar electrones">Estructuras de Lewis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Suma los electrones de valencia, pon en el centro el átomo menos electronegativo (nunca el H) y únelo con enlaces sencillos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Reparte el resto en pares solitarios hasta completar octetos. Si no llegan, convierte pares solitarios en enlaces dobles o triples.</p>
                    <Formula tex="E = 2\,(\text{pares enlazantes} + \text{pares solitarios})" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estructura de Lewis del agua">
                    <text x={240} y={168} textAnchor="middle" fontSize={30} fill={C.ink}>
                      O
                    </text>
                    <text x={150} y={218} textAnchor="middle" fontSize={26} fill={C.ink}>
                      H
                    </text>
                    <text x={330} y={218} textAnchor="middle" fontSize={26} fill={C.ink}>
                      H
                    </text>
                    <line x1={222} y1={170} x2={166} y2={200} stroke={C.curve} strokeWidth={2.5} />
                    <line x1={258} y1={170} x2={314} y2={200} stroke={C.curve} strokeWidth={2.5} />
                    {beat >= 1 && (
                      <g>
                        <circle cx={213} cy={130} r={3.5} fill={C.derivative} />
                        <circle cx={221} cy={120} r={3.5} fill={C.derivative} />
                        <circle cx={259} cy={120} r={3.5} fill={C.derivative} />
                        <circle cx={267} cy={130} r={3.5} fill={C.derivative} />
                        <text x={240} y={270} textAnchor="middle" fontSize={14} fill={C.ink}>
                          H₂O: 2 · 1 + 6 = 8 = 2 · (2 + 2)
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Dibuja el Lewis del CO₂</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El CO₂ tiene el carbono en el centro y 4 + 2 · 6 = 16 electrones de valencia. Dibuja su estructura de Lewis.</p>
                <p className="nb-caption">Arrastra los puntos de los carriles: el orden de los dos enlaces y los pares solitarios de cada oxígeno. Debajo de cada átomo se cuentan sus electrones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: estructura de Lewis del dióxido de carbono">
                  <Bond x1={162} x2={222} y={110} order={state.order} color={solved ? C.tangent : C.curve} />
                  <Bond x1={258} x2={318} y={110} order={state.order} color={solved ? C.tangent : C.curve} />
                  {[
                    { x: 140, s: "O", side: -1 as const },
                    { x: 240, s: "C", side: 1 as const },
                    { x: 340, s: "O", side: 1 as const },
                  ].map((a) => (
                    <g key={a.x}>
                      <text x={a.x} y={120} textAnchor="middle" fontSize={28} fill={ink}>
                        {a.s}
                      </text>
                      {a.s === "O" && <LonePairs x={a.x} y={110} n={state.lp} side={a.side} color={C.derivative} />}
                      <text x={a.x} y={170} textAnchor="middle" fontSize={12} fill={(a.s === "C" ? eC : eO) === 8 ? C.tangent : C.muted}>
                        {`${a.s === "C" ? eC : eO} e⁻`}
                      </text>
                    </g>
                  ))}
                  <text x={240} y={204} textAnchor="middle" fontSize={14} fill={used === VALENCE ? C.tangent : C.ink}>
                    {`electrones dibujados: ${used} de ${VALENCE}`}
                  </text>
                  <Rail x0={190} y={248} width={150} value={state.order} max={MAX_ORDER} label="orden de enlace" color={C.curve} onChange={set("order")} />
                  <Rail x0={190} y={288} width={150} value={state.lp} max={MAX_LP} label="pares solitarios en cada O" color={C.derivative} onChange={set("lp")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
