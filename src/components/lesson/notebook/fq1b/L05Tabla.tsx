"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { BalanzaPesasSketch } from "./tema2-sketches";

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
  "1-1": "H",
  "1-18": "He",
  "2-1": "Li",
  "2-2": "Be",
  "2-13": "B",
  "2-14": "C",
  "2-15": "N",
  "2-16": "O",
  "2-17": "F",
  "2-18": "Ne",
  "3-1": "Na",
  "3-2": "Mg",
  "3-13": "Al",
  "3-14": "Si",
  "3-15": "P",
  "3-16": "S",
  "3-17": "Cl",
  "3-18": "Ar",
  "4-1": "K",
  "4-2": "Ca",
  "4-3": "Sc",
  "4-4": "Ti",
  "4-5": "V",
  "4-6": "Cr",
  "4-7": "Mn",
  "4-8": "Fe",
  "4-9": "Co",
  "4-10": "Ni",
  "4-11": "Cu",
  "4-12": "Zn",
  "4-13": "Ga",
  "4-14": "Ge",
  "4-15": "As",
  "4-16": "Se",
  "4-17": "Br",
  "4-18": "Kr",
};

export function checkPlace(period: number, group: number) {
  if (period === TARGET.period && group === TARGET.group)
    return {
      ok: true,
      message: "Conseguido: n más alto = 4, periodo 4. Se está llenando el 4p con 5 electrones: grupo 12 + 5 = 17. Es el bromo, un halógeno.",
    };
  if (!exists(period, group)) return { ok: false, message: `En el periodo ${period} no hay elemento en el grupo ${group}.` };
  const notes = [
    period !== TARGET.period && `Periodo ${period}: el periodo es el valor más alto de n en la configuración.`,
    group !== TARGET.group &&
      `La casilla elegida pertenece al bloque ${period === 1 && group === 18 ? "s" : blockOf(group)}. El último subnivel que se llena es el 4p: en el bloque p, grupo = 12 + electrones p.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

const BLOCK_COLOR: Record<Block, string> = { s: C.curve, d: C.secant, p: C.tangent };
const CELL = 24;
const X0 = 26;
const Y0 = 56;
const cx = (g: number) => X0 + (g - 1) * CELL + CELL / 2;
const cy = (p: number) => Y0 + (p - 1) * CELL + CELL / 2;

function Table({
  colored = true,
  symbols = true,
  active,
  onSelect,
}: {
  colored?: boolean;
  symbols?: boolean;
  active?: { period: number; group: number };
  onSelect?: (period: number, group: number) => void;
}) {
  return (
    <g>
      {active && (
        <g pointerEvents="none">
          <rect x={X0} y={Y0 + (active.period - 1) * CELL} width={18 * CELL} height={CELL} fill={`${C.point}12`} />
          <rect x={X0 + (active.group - 1) * CELL} y={Y0} width={CELL} height={PERIODS * CELL} fill={`${C.point}12`} />
        </g>
      )}
      {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
        <text
          key={g}
          x={cx(g)}
          y={Y0 - 6}
          textAnchor="middle"
          fontSize={9}
          fontWeight={active?.group === g ? 700 : 400}
          fill={active?.group === g ? C.point : C.muted}
        >
          {g}
        </text>
      ))}
      {Array.from({ length: PERIODS }, (_, i) => i + 1).map((p) => (
        <g key={p}>
          <text
            x={X0 - 6}
            y={cy(p) + 4}
            textAnchor="end"
            fontSize={10}
            fontWeight={active?.period === p ? 700 : 400}
            fill={active?.period === p ? C.point : C.muted}
          >
            {p}
          </text>
          {Array.from({ length: 18 }, (_, i) => i + 1)
            .filter((g) => exists(p, g))
            .map((g) => {
              const b = p === 1 && g === 18 ? "s" : blockOf(g);
              const cellContent = (
                <>
                  <rect
                    x={X0 + (g - 1) * CELL + 1}
                    y={Y0 + (p - 1) * CELL + 1}
                    width={CELL - 2}
                    height={CELL - 2}
                    rx={2.5}
                    fill={colored ? `${BLOCK_COLOR[b]}33` : "#fffef7"}
                    stroke={colored ? BLOCK_COLOR[b] : C.muted}
                    strokeWidth={0.9}
                  />
                  {symbols && (
                    <text x={cx(g)} y={cy(p) + 4} textAnchor="middle" fontSize={9} fontWeight={600} fill={C.ink}>
                      {SYMBOLS[`${p}-${g}`]}
                    </text>
                  )}
                </>
              );
              if (!onSelect) return <g key={g}>{cellContent}</g>;
              return (
                <g
                  key={g}
                  role="button"
                  tabIndex={0}
                  aria-label={`Casilla periodo ${p}, grupo ${g}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => onSelect(p, g)}
                  onKeyDown={(ev: KeyboardEvent) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      onSelect(p, g);
                    }
                  }}
                >
                  {cellContent}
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
  { sym: "Ar", z: 18, mass: "39,95", note: "gas noble · grupo 18", color: C.tangent },
  { sym: "K", z: 19, mass: "39,10", note: "alcalino · grupo 1", color: C.curve },
];

export default function L05Tabla() {
  const [state, setState] = useNotebookState("fq1b-05", INITIAL, validate);
  const result = state.checked ? checkPlace(state.period, state.group) : null;
  const solved = result?.ok === true;
  const validCell = exists(state.period, state.group);
  const currentBlock = state.period === 1 && state.group === 18 ? "s" : blockOf(state.group);
  const currentSym = SYMBOLS[`${state.period}-${state.group}`];
  const atomicNumber =
    [0, 0, 2, 10, 18][state.period] + state.group - (state.period === 1 && state.group === 18 ? 16 : state.period < 4 && state.group >= 13 ? 10 : 0);

  const pages: NotebookPage[] = [
    {
      title: "De Mendeléyev a Moseley",
      beats: 2,
      tutor: {
        say: ["La tabla actual ordena los elementos por número atómico, no por masa."],
        doubts: [
          {
            id: "huecos",
            label: "¿Qué huecos dejó Mendeléyev?",
            message: "Los de elementos sin descubrir, como el eka-silicio, que resultó ser el germanio. Predijo bien sus propiedades.",
          },
        ],
      },
    },
    {
      title: "Periodos, grupos y bloques",
      beats: 3,
      tutor: {
        say: ["El periodo dice el nivel externo; el grupo, la configuración de la capa de valencia; el bloque, el último subnivel que se llena."],
        doubts: [
          {
            id: "f",
            label: "¿Dónde está el bloque f?",
            message: "Lantánidos y actínidos, periodos 6 y 7. Se dibujan aparte para que la tabla no quede tan ancha.",
          },
        ],
      },
    },
    {
      title: "Coloca el elemento 4p⁵",
      done: solved,
      tutor: {
        say: ["Un elemento tiene la configuración [Ar] 4s² 3d¹⁰ 4p⁵. Lleva la ficha a su casilla."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El n más alto es 4. El último subnivel es un p: en el bloque p, grupo = 12 + electrones p.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-05"
      title="Organización de la tabla periódica"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la ley periódica">De Mendeléyev a Moseley</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Mendeléyev (1869) ordenó los elementos por masa atómica y por propiedades, y dejó huecos para los que faltaban.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Moseley (1913) mostró que lo que ordena es el número atómico Z. Por masa, el potasio iría antes que el argón; por Z, va después,
                      junto a los alcalinos.
                    </p>
                    <Note tone="blue">Ley periódica: las propiedades son función periódica de Z.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Argón y potasio ordenados por masa y por número atómico">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={34} y={26} width={246} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                    <text x={157} y={42} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {beat >= 1 ? "Moseley (1913): orden por Z" : "Mendeléyev (1869): orden por masa"}
                    </text>
                    <BalanzaPesasSketch x={412} y={54} w={52} opacity={beat >= 1 ? 0.45 : 0.95} />

                    {CARDS.map((card, i) => {
                      const pos = beat >= 1 ? i : 1 - i;
                      const x = 104 + pos * 158;
                      const highlight = beat >= 1 ? C.tangent : C.derivative;
                      return (
                        <g key={card.sym} transform={`translate(${x} 82)`}>
                          <rect x={0} y={0} width={114} height={144} rx={10} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
                          <rect x={0} y={0} width={114} height={8} rx={4} fill={card.color} />
                          <rect
                            x={16}
                            y={18}
                            width={82}
                            height={22}
                            rx={8}
                            fill={beat >= 1 ? `${highlight}1a` : "#faf6ec"}
                            stroke={beat >= 1 ? highlight : "#d9d0be"}
                          />
                          <text x={57} y={33} textAnchor="middle" fontSize={13} fontWeight={700} fill={beat >= 1 ? highlight : C.muted}>
                            {`Z = ${card.z}`}
                          </text>
                          <text x={57} y={80} textAnchor="middle" fontSize={36} fontWeight={700} fill={C.ink}>
                            {card.sym}
                          </text>
                          <rect
                            x={16}
                            y={92}
                            width={82}
                            height={22}
                            rx={8}
                            fill={beat >= 1 ? "#faf6ec" : `${highlight}1a`}
                            stroke={beat >= 1 ? "#d9d0be" : highlight}
                          />
                          <text x={57} y={107} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={beat >= 1 ? C.muted : highlight}>
                            {`${card.mass} u`}
                          </text>
                          <text x={57} y={132} textAnchor="middle" fontSize={10} fill={C.muted}>
                            {card.note}
                          </text>
                        </g>
                      );
                    })}

                    <rect
                      x={92}
                      y={248}
                      width={296}
                      height={34}
                      rx={12}
                      fill="#fffef7"
                      stroke={beat >= 1 ? C.tangent : C.derivative}
                      strokeWidth={1.4}
                    />
                    <text x={240} y={270} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={beat >= 1 ? C.tangent : C.ink}>
                      {beat >= 1 ? "orden por Z: Ar (18), K (19) ✓" : "orden por masa: K (39,10), Ar (39,95)"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cómo leer la tabla">Periodos, grupos y bloques</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Periodo</strong> (fila): el n más alto de la configuración. <strong>Grupo</strong> (columna): la misma configuración de
                      la capa de valencia.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Bloques</strong>: s (grupos 1 y 2), d (3 a 12, metales de transición) y p (13 a 18). El f, aparte.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Grupo en el bloque s: electrones ns. En el p: 12 + electrones np. En el d: ns + (n − 1)d.</p>
                    <Note tone="blue">Cl, … 3s² 3p⁵: periodo 3, grupo 12 + 5 = 17.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla periódica con los bloques s, d y p">
                    <rect x={10} y={14} width={460} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <Table colored={beat >= 1} />
                    {beat >= 1 && (
                      <g>
                        {[
                          { x: 24, w: 124, label: "bloque s (g. 1–2)", color: C.curve },
                          { x: 158, w: 150, label: "bloque d (g. 3–12)", color: C.secant },
                          { x: 318, w: 138, label: "bloque p (g. 13–18)", color: C.tangent },
                        ].map((pill) => (
                          <g key={pill.label}>
                            <rect x={pill.x} y={168} width={pill.w} height={26} rx={10} fill="#fffef7" stroke={pill.color} strokeWidth={1.3} />
                            <text x={pill.x + pill.w / 2} y={185} textAnchor="middle" fontSize={11} fontWeight={600} fill={pill.color}>
                              {pill.label}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <rect
                          x={X0 + 16 * CELL}
                          y={Y0 + 2 * CELL}
                          width={CELL}
                          height={CELL}
                          rx={2.5}
                          fill="none"
                          stroke={C.derivative}
                          strokeWidth={2.5}
                        />
                        <rect x={76} y={214} width={328} height={36} rx={12} fill="#fffef7" stroke={C.derivative} strokeWidth={1.5} />
                        <text x={240} y={237} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                          {hsub("Cl: 3s² 3p⁵ → periodo 3, grupo 17")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca el elemento 4p⁵</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un elemento tiene la configuración [Ar] 4s² 3d¹⁰ 4p⁵. ¿En qué casilla de la tabla está?</p>
                <p className="nb-caption">
                  Pulsa una casilla o arrastra la ficha por la tabla. Arriba están los grupos y a la izquierda, los periodos.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: casilla del elemento [Ar] 4s² 3d¹⁰ 4p⁵">
                  <rect x={10} y={12} width={460} height={152} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <Table
                    symbols={false}
                    active={{ period: state.period, group: state.group }}
                    onSelect={(period, group) => setState({ period, group, checked: false })}
                  />
                  <rect
                    x={X0 + (state.group - 1) * CELL}
                    y={Y0 + (state.period - 1) * CELL}
                    width={CELL}
                    height={CELL}
                    rx={3}
                    fill={solved ? `${C.tangent}66` : `${C.point}44`}
                    stroke={solved ? C.tangent : C.point}
                    strokeWidth={2.2}
                  />
                  {validCell && (
                    <g pointerEvents="none">
                      <rect x="100" y="61" width="184" height="60" rx="9" stroke={BLOCK_COLOR[currentBlock]} fill="white" />
                      <text x="134" y="100" textAnchor="middle" fill={BLOCK_COLOR[currentBlock]} fontSize="27" fontWeight="700">
                        {currentSym}
                      </text>
                      <path d="M162 70V112" stroke="#d4dfe3" />
                      <text x="221" y="86" textAnchor="middle" fill={C.ink} fontSize="14">
                        Z = {atomicNumber}
                      </text>
                      <text x="221" y="106" textAnchor="middle" fill={C.ink} fontSize="13">
                        Bloque {currentBlock}
                      </text>
                    </g>
                  )}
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

                  <rect x={10} y={176} width={460} height={130} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <rect x={28} y={188} width={424} height={32} rx={10} fill="#fffef7" stroke="#d9d0be" />
                  <text x={240} y={209} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(solved ? "[Ar] 4s² 3d¹⁰ 4p⁵ · Br (bromo)" : "[Ar] 4s² 3d¹⁰ 4p⁵")}
                  </text>

                  {[
                    { x: 28, w: 132, ok: state.period === TARGET.period, text: `Periodo: ${state.period}` },
                    { x: 174, w: 132, ok: state.group === TARGET.group, text: `Grupo: ${state.group}` },
                    { x: 320, w: 132, ok: validCell && currentBlock === "p", text: validCell ? `Bloque ${currentBlock}` : "Casilla vacía" },
                  ].map((pill) => (
                    <g key={pill.x}>
                      <rect
                        x={pill.x}
                        y={230}
                        width={pill.w}
                        height={28}
                        rx={9}
                        fill={pill.ok ? `${C.tangent}1a` : "#fffef7"}
                        stroke={pill.ok ? C.tangent : "#d9d0be"}
                      />
                      <text x={pill.x + pill.w / 2} y={248} textAnchor="middle" fontSize={12} fontWeight={600} fill={pill.ok ? C.tangent : C.ink}>
                        {pill.text}
                      </text>
                    </g>
                  ))}

                  <rect x={28} y={268} width={424} height={26} rx={9} fill="#fffef7" stroke={validCell ? "#d9d0be" : C.curve} />
                  <text x={240} y={285} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={validCell ? C.muted : C.curve}>
                    {validCell
                      ? `Átomo neutro de ${currentSym} · ${atomicNumber} electrones`
                      : `En el periodo ${state.period} no existe el grupo ${state.group}`}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
