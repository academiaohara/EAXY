"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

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
    group !== TARGET.group && `El grupo ${group} es del bloque ${blockOf(group)}. Mira qué subnivel se está llenando y cuántos electrones tiene.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

const SYMBOLS: Record<string, string> = {
  "1-1": "H", "1-18": "He",
  "2-1": "Li", "2-2": "Be", "2-13": "B", "2-14": "C", "2-15": "N", "2-16": "O", "2-17": "F", "2-18": "Ne",
  "3-1": "Na", "3-2": "Mg", "3-13": "Al", "3-14": "Si", "3-15": "P", "3-16": "S", "3-17": "Cl", "3-18": "Ar",
};
const BLOCK_COLOR: Record<Block, string> = { s: C.curve, d: C.secant, p: C.tangent };

const CELL = 24;
const X0 = 24;
const Y0 = 70;
const cx = (g: number) => X0 + (g - 1) * CELL + CELL / 2;
const cy = (p: number) => Y0 + (p - 1) * CELL + CELL / 2;

function Table({ colored = true, symbols = true }: { colored?: boolean; symbols?: boolean }) {
  return (
    <g>
      {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
        <text key={g} x={cx(g)} y={Y0 - 6} textAnchor="middle" fontSize={9} fill={C.muted}>
          {g}
        </text>
      ))}
      {[1, 2, 3, 4].map((p) => (
        <g key={p}>
          <text x={X0 - 6} y={cy(p) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
            {p}
          </text>
          {Array.from({ length: 18 }, (_, i) => i + 1)
            .filter((g) => exists(p, g))
            .map((g) => {
              const b = p === 1 && g === 18 ? "s" : blockOf(g);
              return (
                <g key={g}>
                  <rect x={X0 + (g - 1) * CELL + 1} y={Y0 + (p - 1) * CELL + 1} width={CELL - 2} height={CELL - 2} fill={colored ? `${BLOCK_COLOR[b]}33` : "#fffef7"} stroke={colored ? BLOCK_COLOR[b] : C.muted} strokeWidth={0.8} />
                  {symbols && SYMBOLS[`${p}-${g}`] && (
                    <text x={cx(g)} y={cy(p) + 4} textAnchor="middle" fontSize={10} fill={C.ink}>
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
    <Notebook lessonId="fq4-05" title="Tabla periódica y configuración electrónica" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · periodos y bloques">La tabla según la configuración</PageHeading>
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
                    <Table colored={beat >= 1} />
                    {beat >= 1 && (
                      <>
                        <text x={cx(1.5)} y={190} textAnchor="middle" fontSize={13} fill={C.curve}>
                          s
                        </text>
                        <text x={cx(7.5)} y={190} textAnchor="middle" fontSize={13} fill={C.secant}>
                          d
                        </text>
                        <text x={cx(15.5)} y={190} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          p
                        </text>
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
              <PageHeading eyebrow="Explicar · misma configuración externa">Grupos importantes</PageHeading>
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
                    <Table colored={false} />
                    {[1, 2].map((g) => (
                      <rect key={g} x={X0 + (g - 1) * CELL} y={Y0} width={CELL} height={4 * CELL} fill="none" stroke={C.curve} strokeWidth={2} />
                    ))}
                    {beat >= 1 &&
                      [17, 18].map((g) => <rect key={g} x={X0 + (g - 1) * CELL} y={Y0} width={CELL} height={4 * CELL} fill="none" stroke={C.derivative} strokeWidth={2} />)}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca el elemento de transición</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un elemento tiene la configuración electrónica [Ar] 4s² 3d⁶. ¿En qué casilla de la tabla está?</p>
                <p className="nb-caption">Arrastra la ficha por la tabla. Arriba están los números de grupo y a la izquierda, los periodos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: casilla del elemento [Ar] 4s² 3d⁶">
                  <Table />
                  <rect x={X0 + (state.group - 1) * CELL} y={Y0 + (state.period - 1) * CELL} width={CELL} height={CELL} fill={solved ? `${C.tangent}66` : `${C.point}44`} stroke={solved ? C.tangent : C.point} strokeWidth={2} />
                  <text x={240} y={230} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {solved ? "[Ar] 4s² 3d⁶ · Fe" : "[Ar] 4s² 3d⁶"}
                  </text>
                  <text x={240} y={255} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`periodo ${state.period} · grupo ${state.group}`}
                  </text>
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
