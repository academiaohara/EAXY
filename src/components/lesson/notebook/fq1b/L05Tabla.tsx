"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 1.º Bachillerato · 02 Sistema periódico · 1. Organización de la tabla periódica. */

/** Reto: colocar el elemento [Ar] 4s² 3d¹⁰ 4p⁵ (bromo): periodo 4, grupo 12 + 5 = 17. */
export const TARGET = { period: 4, group: 17 };
export const PERIODS = 4;

type State = { period: number; group: number; checked: boolean };
const INITIAL: State = { period: 1, group: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okP = typeof s.period === "number" && Number.isInteger(s.period) && s.period >= 1 && s.period <= PERIODS;
  const okG = typeof s.group === "number" && Number.isInteger(s.group) && s.group >= 1 && s.group <= 18;
  return okP && okG ? { period: s.period as number, group: s.group as number, checked: s.checked === true } : INITIAL;
};

export type Block = "s" | "p" | "d";
export const blockOf = (group: number): Block => (group <= 2 ? "s" : group <= 12 ? "d" : "p");
/** ¿Hay elemento en esa casilla (periodos 1 a 4)? */
export const exists = (period: number, group: number) =>
  period === 1 ? group === 1 || group === 18 : period <= 3 ? group <= 2 || group >= 13 : true;

/** Grupo a partir de los electrones externos: bloque s → ns; bloque p → 12 + np; bloque d → ns + (n−1)d. */
export function groupFrom(block: Block, s: number, other = 0) {
  if (block === "s") return s;
  if (block === "p") return 12 + other;
  return s + other;
}

const SYMBOLS: Record<string, string> = {
  "1-1": "H", "1-18": "He",
  "2-1": "Li", "2-2": "Be", "2-13": "B", "2-14": "C", "2-15": "N", "2-16": "O", "2-17": "F", "2-18": "Ne",
  "3-1": "Na", "3-2": "Mg", "3-13": "Al", "3-14": "Si", "3-15": "P", "3-16": "S", "3-17": "Cl", "3-18": "Ar",
  "4-1": "K", "4-2": "Ca", "4-3": "Sc", "4-4": "Ti", "4-5": "V", "4-6": "Cr", "4-7": "Mn", "4-8": "Fe", "4-9": "Co",
  "4-10": "Ni", "4-11": "Cu", "4-12": "Zn", "4-13": "Ga", "4-14": "Ge", "4-15": "As", "4-16": "Se", "4-17": "Br", "4-18": "Kr",
};

export function checkPlace(period: number, group: number) {
  if (period === TARGET.period && group === TARGET.group) return { ok: true, message: "Conseguido: n más alto = 4, periodo 4. Se está llenando el 4p con 5 electrones: grupo 12 + 5 = 17. Es el bromo, un halógeno." };
  if (!exists(period, group)) return { ok: false, message: `En el periodo ${period} no hay elemento en el grupo ${group}.` };
  const notes = [
    period !== TARGET.period && `Periodo ${period}: el periodo es el valor más alto de n en la configuración.`,
    group !== TARGET.group && `El grupo ${group} es del bloque ${blockOf(group)}. El último subnivel que se llena es el 4p: en el bloque p, grupo = 12 + electrones p.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

const BLOCK_COLOR: Record<Block, string> = { s: C.curve, d: C.secant, p: C.tangent };
const CELL = 24;
const X0 = 24;
const Y0 = 60;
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
      {Array.from({ length: PERIODS }, (_, i) => i + 1).map((p) => (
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
                  {symbols && (
                    <text x={cx(g)} y={cy(p) + 4} textAnchor="middle" fontSize={9} fill={C.ink}>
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

/** Tarjetas de Mendeléyev: Ar y K, ordenados por masa y por Z. */
const CARDS = [
  { sym: "Ar", z: 18, mass: "39,95" },
  { sym: "K", z: 19, mass: "39,10" },
];

export default function L05Tabla() {
  const [state, setState] = useNotebookState("fq1b-05", INITIAL, validate);
  const result = state.checked ? checkPlace(state.period, state.group) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De Mendeléyev a Moseley",
      beats: 2,
      tutor: {
        say: ["La tabla actual ordena los elementos por número atómico, no por masa."],
        doubts: [{ id: "huecos", label: "¿Qué huecos dejó Mendeléyev?", message: "Los de elementos sin descubrir, como el eka-silicio, que resultó ser el germanio. Predijo bien sus propiedades." }],
      },
    },
    {
      title: "Periodos, grupos y bloques",
      beats: 3,
      tutor: {
        say: ["El periodo dice el nivel externo; el grupo, la configuración de la capa de valencia; el bloque, el último subnivel que se llena."],
        doubts: [{ id: "f", label: "¿Dónde está el bloque f?", message: "Lantánidos y actínidos, periodos 6 y 7. Se dibujan aparte para que la tabla no quede tan ancha." }],
      },
    },
    {
      title: "Coloca el elemento 4p⁵",
      done: solved,
      tutor: {
        say: ["Un elemento tiene la configuración [Ar] 4s² 3d¹⁰ 4p⁵. Lleva la ficha a su casilla."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El n más alto es 4. El último subnivel es un p: en el bloque p, grupo = 12 + electrones p." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-05" title="Organización de la tabla periódica" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la ley periódica">De Mendeléyev a Moseley</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Mendeléyev (1869) ordenó los elementos por masa atómica y por propiedades, y dejó huecos para los que faltaban.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Moseley (1913) mostró que lo que ordena es el número atómico Z. Por masa, el potasio iría antes que el argón; por Z, va después, junto a los alcalinos.</p>
                    <Note tone="blue">Ley periódica: las propiedades son función periódica de Z.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Argón y potasio ordenados por masa y por número atómico">
                    {CARDS.map((card, i) => {
                      /** Por masa, K (39,10) va primero; por Z, Ar (18) va primero. */
                      const pos = beat >= 1 ? i : 1 - i;
                      const x = 140 + pos * 120;
                      const highlight = beat >= 1 ? C.tangent : C.derivative;
                      return (
                        <g key={card.sym} transform={`translate(${x} 100)`}>
                          <rect x={0} y={0} width={90} height={110} rx={6} fill="#fffef7" stroke={C.ink} />
                          <text x={45} y={24} textAnchor="middle" fontSize={14} fill={beat >= 1 ? highlight : C.muted}>
                            {`Z = ${card.z}`}
                          </text>
                          <text x={45} y={70} textAnchor="middle" fontSize={34} fill={C.ink}>
                            {card.sym}
                          </text>
                          <text x={45} y={98} textAnchor="middle" fontSize={13} fill={beat >= 1 ? C.muted : highlight}>
                            {`${card.mass} u`}
                          </text>
                        </g>
                      );
                    })}
                    <text x={240} y={260} textAnchor="middle" fontSize={14} fill={C.ink}>
                      {beat >= 1 ? "orden por Z: Ar, K" : "orden por masa: K, Ar"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cómo leer la tabla">Periodos, grupos y bloques</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Periodo</strong> (fila): el n más alto de la configuración. <strong>Grupo</strong> (columna): la misma configuración de la capa de valencia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Bloques</strong>: s (grupos 1 y 2), d (3 a 12, metales de transición) y p (13 a 18). El f, aparte.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Grupo en el bloque s: electrones ns. En el p: 12 + electrones np. En el d: ns + (n − 1)d.</p>
                    <Note tone="blue">Cl, … 3s² 3p⁵: periodo 3, grupo 12 + 5 = 17.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla periódica con los bloques s, d y p">
                    <Table colored={beat >= 1} />
                    {beat >= 1 && (
                      <g>
                        <text x={cx(1.5)} y={175} textAnchor="middle" fontSize={13} fill={C.curve}>
                          s
                        </text>
                        <text x={cx(7.5)} y={175} textAnchor="middle" fontSize={13} fill={C.secant}>
                          d
                        </text>
                        <text x={cx(15.5)} y={175} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          p
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect x={X0 + 16 * CELL} y={Y0 + 2 * CELL} width={CELL} height={CELL} fill="none" stroke={C.derivative} strokeWidth={2.5} />
                        <text x={240} y={220} textAnchor="middle" fontSize={14} fill={C.derivative}>
                          Cl: 3s² 3p⁵ → periodo 3, grupo 17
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca el elemento 4p⁵</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un elemento tiene la configuración [Ar] 4s² 3d¹⁰ 4p⁵. ¿En qué casilla de la tabla está?</p>
                <p className="nb-caption">Arrastra la ficha por la tabla. Arriba están los grupos y a la izquierda, los periodos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: casilla del elemento [Ar] 4s² 3d¹⁰ 4p⁵">
                  <Table symbols={false} />
                  <rect x={X0 + (state.group - 1) * CELL} y={Y0 + (state.period - 1) * CELL} width={CELL} height={CELL} fill={solved ? `${C.tangent}66` : `${C.point}44`} stroke={solved ? C.tangent : C.point} strokeWidth={2} />
                  <text x={240} y={220} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {solved ? "[Ar] 4s² 3d¹⁰ 4p⁵ · Br" : "[Ar] 4s² 3d¹⁰ 4p⁵"}
                  </text>
                  <text x={240} y={245} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`periodo ${state.period} · grupo ${state.group} · bloque ${state.period === 1 && state.group === 18 ? "s" : blockOf(state.group)}`}
                  </text>
                  <DraggablePoint
                    x={cx(state.group)}
                    y={cy(state.period)}
                    label={`Ficha en el periodo ${state.period}, grupo ${state.group}`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx, my) => {
                      const group = Math.max(1, Math.min(18, Math.round((mx - cx(1)) / CELL) + 1));
                      const period = Math.max(1, Math.min(PERIODS, Math.round((my - cy(1)) / CELL) + 1));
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
