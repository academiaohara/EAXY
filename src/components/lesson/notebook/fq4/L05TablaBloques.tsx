"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import { Atom, Balloon, Magnet, Salt } from "./laboratorio";
/** Física y Química 4.º ESO · 02 El átomo y la tabla periódica · 2. Tabla periódica y configuración electrónica. */

/** Reto: colocar el elemento [Ar] 4s² 3d⁶ (hierro): periodo 4, grupo 8. */
export const TARGET = { period: 4, group: 8 };

type State = { period: number; group: number; checked: boolean };
const INITIAL: State = { period: 1, group: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okP = typeof s.period === "number" && Number.isInteger(s.period) && s.period >= 1 && s.period <= 4;
  const okG = typeof s.group === "number" && Number.isInteger(s.group) && s.group >= 1 && s.group <= 18;
  return okP && okG ? { period: s.period as number, group: s.group as number, checked: s.checked === true } : INITIAL;
};

/** Bloque de un grupo: s (1–2), d (3–12), p (13–18). El helio, aunque está en el 18, es del bloque s. */
export type Block = "s" | "p" | "d";
export const blockOf = (group: number): Block => (group <= 2 ? "s" : group <= 12 ? "d" : "p");

/** ¿Existe esa casilla en los cuatro primeros periodos? */
export const exists = (period: number, group: number) =>
  period === 1 ? group === 1 || group === 18 : period <= 3 ? group <= 2 || group >= 13 : true;

export function checkPlace(period: number, group: number) {
  if (period === TARGET.period && group === TARGET.group) return { ok: true, message: "Conseguido: nivel externo 4, periodo 4. Se está llenando el 3d (bloque d) con 6 electrones: grupo 2 + 6 = 8. Es el hierro." };
  if (!exists(period, group)) return { ok: false, message: `En el periodo ${period} no hay ningún elemento en el grupo ${group}: el bloque d empieza en el periodo 4.` };
  const notes = [
    period !== TARGET.period && `Lo has puesto en el periodo ${period}; el periodo es el nivel n más alto con electrones.`,
    group !== TARGET.group && `El grupo ${group} es del bloque ${cellBlock(period, group)}. Mira qué subnivel se está llenando y cuántos electrones tiene.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

const FOURTH = "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr".split(" ");
const SYMBOLS: Record<string, string> = {
  ...Object.fromEntries(FOURTH.map((symbol,i) => [`4-${i+1}`, symbol])),
  "1-1": "H", "1-18": "He",
  "2-1": "Li", "2-2": "Be", "2-13": "B", "2-14": "C", "2-15": "N", "2-16": "O", "2-17": "F", "2-18": "Ne",
  "3-1": "Na", "3-2": "Mg", "3-13": "Al", "3-14": "Si", "3-15": "P", "3-16": "S", "3-17": "Cl", "3-18": "Ar",
};
const cellBlock = (p: number, g: number): Block => p === 1 && g === 18 ? "s" : blockOf(g);
const BLOCK_COLOR: Record<Block, string> = { s: C.curve, d: C.secant, p: C.tangent };

const CELL = 24;
const X0 = 24;
const Y0 = 70;
const cx = (g: number) => X0 + (g - 1) * CELL + CELL / 2;
const cy = (p: number) => Y0 + (p - 1) * CELL + CELL / 2;

function Table({ colored = true, symbols = true }: { colored?: boolean; symbols?: boolean }) {
  return (
    <g pointerEvents="none">
      <text x={X0 + 9 * CELL} y={Y0 - 24} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.muted}>
        Grupos (columnas)
      </text>
      <text x={9} y={Y0 + 2 * CELL} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={C.muted} transform={`rotate(-90 9 ${Y0 + 2 * CELL})`}>
        Periodos
      </text>
      {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
        <text key={g} x={cx(g)} y={Y0 - 6} textAnchor="middle" fontSize={11} fill={C.ink}>
          {g}
        </text>
      ))}
      {[1, 2, 3, 4].map((p) => (
        <g key={p}>
          <text x={X0 - 4} y={cy(p) + 3.5} textAnchor="end" fontSize={10} fontWeight={600} fill={C.muted}>
            {p}
          </text>
          {Array.from({ length: 18 }, (_, i) => i + 1)
            .filter((g) => exists(p, g))
            .map((g) => {
              const b = cellBlock(p, g);
              return (
                <g key={g}>
                  <rect
                    x={X0 + (g - 1) * CELL + 1}
                    y={Y0 + (p - 1) * CELL + 1}
                    width={CELL - 2}
                    height={CELL - 2}
                    rx={3}
                    fill={colored ? `${BLOCK_COLOR[b]}30` : "#fffef7"}
                    stroke={colored ? BLOCK_COLOR[b] : C.muted}
                    strokeWidth={0.9}
                  />
                  {symbols && SYMBOLS[`${p}-${g}`] && (
                    <text x={cx(g)} y={cy(p) + 3.5} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={C.ink}>
                      {SYMBOLS[`${p}-${g}`]}
                    </text>
                  )}
                </g>
              );
            })}
        </g>
      ))}
    </g>
  );
}

export default function L05TablaBloques() {
  const [state, setState] = useNotebookState("fq4-05", INITIAL, validate);
  const result = state.checked ? checkPlace(state.period, state.group) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La tabla según la configuración",
      beats: 2,
      tutor: {
        say: ["La forma de la tabla periódica refleja la configuración electrónica de los elementos."],
        doubts: [{ id: "f", label: "¿Y el bloque f?", message: "Son las tierras raras (lantánidos y actínidos). Se dibujan aparte, debajo de la tabla, para que no quede demasiado ancha." }],
      },
    },
    {
      title: "Grupos importantes",
      beats: 2,
      tutor: {
        say: ["Los elementos de un mismo grupo tienen la misma configuración externa y por eso reaccionan de forma parecida."],
        doubts: [{ id: "iones", label: "¿Y los iones de transición?", message: "Pierden primero los electrones del 4s: Fe²⁺ es [Ar] 3d⁶." }],
      },
    },
    {
      title: "Coloca el elemento de transición",
      done: solved,
      tutor: {
        say: ["Un elemento tiene la configuración [Ar] 4s² 3d⁶. Llévalo a su casilla."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El nivel externo es el 4. Se está llenando un subnivel d: en el bloque d, grupo = 2 + electrones d." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-05" title="Tabla periódica y configuración electrónica" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; periodos y bloques">La tabla según la configuración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>periodo</strong> es el nivel más externo ocupado. El <strong>grupo</strong> reúne elementos con la misma configuración externa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>bloques</strong> dicen qué subnivel se llena: s (grupos 1 y 2), d (3 a 12, metales de transición) y p (13 a 18).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla periódica con los bloques s, d y p">
                    <rect x={6} y={14} width={468} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <Table colored={beat >= 1} />
                    {beat === 0 ? (
                      <g>
                        <rect x={24} y={184} width={432} height={114} rx={11} fill="#faf6ec" stroke="#d9d0be" />
                        <Atom x={74} y={241} w={52} h={52} />
                        <text x={118} y={224} fontSize={12.5} fontWeight={700} fill={C.ink}>
                          Periodo (filas 1–4): nivel n más externo
                        </text>
                        <text x={118} y={248} fontSize={12.5} fontWeight={700} fill={C.ink}>
                          Grupo (columnas 1–18): electrones de valencia
                        </text>
                        <text x={118} y={274} fontSize={11.5} fill={C.muted}>
                          La forma de la tabla refleja cómo se llenan s, d y p.
                        </text>
                      </g>
                    ) : (
                      <g>
                        {[
                          { label: "bloque s", x1: X0 + 2, x2: X0 + 2 * CELL - 2, color: C.curve },
                          { label: "bloque d", x1: X0 + 2 * CELL + 2, x2: X0 + 12 * CELL - 2, color: C.secant },
                          { label: "bloque p", x1: X0 + 12 * CELL + 2, x2: X0 + 18 * CELL - 2, color: C.tangent },
                        ].map((b) => (
                          <g key={b.label}>
                            <line x1={b.x1} x2={b.x2} y1={174} y2={174} stroke={b.color} strokeWidth={1.8} />
                            <line x1={b.x1} x2={b.x1} y1={170} y2={176} stroke={b.color} strokeWidth={1.5} />
                            <line x1={b.x2} x2={b.x2} y1={170} y2={176} stroke={b.color} strokeWidth={1.5} />
                            <text x={(b.x1 + b.x2) / 2} y={191} textAnchor="middle" fontSize={12} fontWeight={700} fill={b.color}>
                              {b.label}
                            </text>
                          </g>
                        ))}

                        <rect x={24} y={204} width={136} height={96} rx={10} fill="#faf6ec" stroke={`${C.curve}60`} />
                        <text x={34} y={226} fontSize={12} fontWeight={700} fill={C.curve}>
                          s · grupos 1–2
                        </text>
                        <text x={34} y={248} fontSize={12} fill={C.ink}>
                          {hsub("ns¹ – ns²")}
                        </text>
                        <text x={34} y={272} fontSize={11} fill={C.muted}>
                          (y el helio 1s²)
                        </text>

                        <rect x={172} y={204} width={136} height={96} rx={10} fill="#faf6ec" stroke={`${C.secant}60`} />
                        <text x={182} y={226} fontSize={12} fontWeight={700} fill={C.secant}>
                          d · grupos 3–12
                        </text>
                        <text x={182} y={248} fontSize={12} fill={C.ink}>
                          {hsub("(n−1)d¹–d¹⁰")}
                        </text>
                        <text x={182} y={272} fontSize={11} fill={C.muted}>
                          transición
                        </text>
                        <Magnet x={282} y={278} w={30} h={30} />

                        <rect x={320} y={204} width={136} height={96} rx={10} fill="#faf6ec" stroke={`${C.tangent}60`} />
                        <text x={330} y={226} fontSize={12} fontWeight={700} fill={C.tangent}>
                          p · grupos 13–18
                        </text>
                        <text x={330} y={248} fontSize={12} fill={C.ink}>
                          {hsub("np¹ – np⁶")}
                        </text>
                        <text x={330} y={272} fontSize={11} fill={C.muted}>
                          no metales y gases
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
              <PageHeading eyebrow="Explicar; misma configuración externa">Grupos importantes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Alcalinos</strong> (grupo 1, ns¹): forman cationes 1+. <strong>Alcalinotérreos</strong> (grupo 2, ns²): cationes 2+.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Halógenos</strong> (grupo 17, ns² np⁵): aniones 1−. <strong>Gases nobles</strong> (grupo 18, ns² np⁶): capa llena, casi no reaccionan.</p>
                    <Note tone="blue">En el bloque p, grupo = 10 + electrones de valencia: el azufre (3s² 3p⁴) está en el 16.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Grupos 1, 2, 17 y 18">
                    <rect x={6} y={14} width={468} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                    <Table colored={false} />
                    {[1, 2].map((g) => (
                      <rect key={g} x={X0 + (g - 1) * CELL} y={Y0} width={CELL} height={4 * CELL} rx={3} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={1.8} />
                    ))}
                    {beat >= 1 && (
                      <>
                        <rect x={X0 + 16 * CELL} y={Y0} width={CELL} height={4 * CELL} rx={3} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={1.8} />
                        <rect x={X0 + 17 * CELL} y={Y0} width={CELL} height={4 * CELL} rx={3} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.8} />
                      </>
                    )}

                    <rect x={24} y={182} width={208} height={118} rx={11} fill="#faf6ec" stroke={`${C.curve}60`} />
                    <text x={36} y={204} fontSize={12} fontWeight={700} fill={C.curve}>
                      Grupos 1 y 2 · metales
                    </text>
                    <text x={36} y={230} fontSize={11.5} fill={C.ink}>
                      {hsub("G1 Alcalinos: ns¹ → 1+")}
                    </text>
                    <text x={36} y={252} fontSize={11.5} fill={C.ink}>
                      {hsub("G2 Térreos: ns² → 2+")}
                    </text>
                    <text x={36} y={278} fontSize={11} fill={C.muted}>
                      pierden electrones
                    </text>
                    <Salt x={198} y={274} w={34} h={34} />

                    {beat >= 1 && (
                      <g>
                        <rect x={248} y={182} width={208} height={118} rx={11} fill="#faf6ec" stroke={`${C.derivative}60`} />
                        <text x={260} y={204} fontSize={12} fontWeight={700} fill={C.derivative}>
                          Grupos 17 y 18 · no metales
                        </text>
                        <text x={260} y={230} fontSize={11.5} fill={C.ink}>
                          {hsub("G17 Halógenos: ns² np⁵ → 1−")}
                        </text>
                        <text x={260} y={252} fontSize={11.5} fill={C.tangent}>
                          {hsub("G18 Nobles: ns² np⁶")}
                        </text>
                        <text x={260} y={278} fontSize={11} fill={C.muted}>
                          capa llena y estable
                        </text>
                        <Balloon x={422} y={272} w={32} h={38} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca el elemento de transición</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un elemento tiene la configuración electrónica [Ar] 4s² 3d⁶. ¿En qué casilla de la tabla está?</p>
                <p className="nb-caption">Pulsa una casilla o arrastra la ficha por la tabla. Arriba están los números de grupo y a la izquierda, los periodos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: casilla del elemento [Ar] 4s² 3d⁶">
                  <rect x={6} y={14} width={468} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} pointerEvents="none" />
                  <Table symbols={false} />
                  <g pointerEvents="none">
                    <line x1={X0} x2={X0 + 18 * CELL} y1={cy(state.period)} y2={cy(state.period)} stroke={solved ? C.tangent : C.point} strokeOpacity={0.22} strokeWidth={CELL} />
                    <line x1={cx(state.group)} x2={cx(state.group)} y1={Y0} y2={Y0 + 4 * CELL} stroke={solved ? C.tangent : C.point} strokeOpacity={0.22} strokeWidth={CELL} />
                    <rect
                      x={X0 + (state.group - 1) * CELL}
                      y={Y0 + (state.period - 1) * CELL}
                      width={CELL}
                      height={CELL}
                      rx={3}
                      fill={solved ? `${C.tangent}55` : `${C.point}38`}
                      stroke={solved ? C.tangent : C.point}
                      strokeWidth={2}
                    />

                    <rect x={24} y={184} width={432} height={116} rx={11} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={solved ? 1.5 : 1.2} />
                    <rect x={39} y={211} width={60} height={62} rx={8} fill="#e1eff8" stroke={C.curve}/>
                    <text x={69} y={228} textAnchor="middle" fontSize={12} fill={C.ink}>{solved ? "26" : "Z"}</text>
                    <text x={69} y={258} textAnchor="middle" fontSize={26} fill={C.curve}>{solved ? "Fe" : "?"}</text>
                    <text x={256} y={214} textAnchor="middle" fontSize={16} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {hsub(solved ? "[Ar] 4s² 3d⁶ · Fe (hierro)" : "[Ar] 4s² 3d⁶")}
                    </text>
                    <text x={256} y={242} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      {`periodo ${state.period} · grupo ${state.group} · bloque ${cellBlock(state.period,state.group)}`}
                    </text>
                    <text x={256} y={272} textAnchor="middle" fontSize={11} fontWeight={600} fill={exists(state.period, state.group) ? C.muted : C.derivative}>
                      {exists(state.period, state.group)
                        ? "bloques: s (1–2) · d (3–12) · p (13–18)"
                        : "en los periodos 1–3 esa casilla está vacía"}
                    </text>
                  </g>

                  {Object.entries(SYMBOLS).map(([key]) => {
                    const [period, group] = key.split("-").map(Number);
                    return <rect key={key} x={cx(group)-CELL/2} y={cy(period)-CELL/2} width={CELL} height={CELL}
                      fill="transparent" style={{cursor:"pointer"}} onClick={() => setState({period, group, checked:false})}/>;
                  })}
                  <DraggablePoint
                    x={cx(state.group)}
                    y={cy(state.period)}
                    label={`Ficha en el periodo ${state.period}, grupo ${state.group}`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx, my) => {
                      const group = Math.max(1, Math.min(18, Math.round((mx - cx(1)) / CELL) + 1));
                      const period = Math.max(1, Math.min(4, Math.round((my - cy(1)) / CELL) + 1));
                      setState((s) => (s.group === group && s.period === period ? s : { group, period, checked: false }));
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
