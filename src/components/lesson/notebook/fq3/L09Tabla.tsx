"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { GloboHelio, LataAluminio } from "./materiales";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 5. Tabla periódica y propiedades periódicas. */

/** Grupos de la tabla sin los metales de transición, y periodos 1 a 4. */
export const GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];
const PERIODS = 4;
/** Reto: el elemento 2 – 8 – 3 (aluminio) está en el periodo 3, grupo 13. */
export const TARGET = { period: 3, col: 2 };

type State = { period: number; col: number; checked: boolean };
const INITIAL: State = { period: 1, col: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okP = typeof s.period === "number" && Number.isInteger(s.period) && s.period >= 1 && s.period <= PERIODS;
  const okC = typeof s.col === "number" && Number.isInteger(s.col) && s.col >= 0 && s.col < GROUPS.length;
  if (s.period === 1 && s.col !== 0 && s.col !== 7) return INITIAL;
  return { period: okP ? (s.period as number) : 1, col: okC ? (s.col as number) : 0, checked: s.checked === true };
};

/** Electrones de valencia de un elemento representativo según su grupo. */
export const valence = (group: number) => (group <= 2 ? group : group - 10);

export function checkPlace(period: number, col: number) {
  const g = GROUPS[col];
  if (period === TARGET.period && col === TARGET.col) return { ok: true, message: "Conseguido: 3 capas ocupadas, periodo 3; 3 electrones de valencia, grupo 13. Es el aluminio (Al), un metal." };
  if (period === 1 && g === 18)
    return { ok: false, message: "Has elegido el helio. Su única capa está completa con dos electrones. Busca el periodo de los átomos con tres capas." };
  const notes = [
    period !== TARGET.period && `Lo has puesto en el periodo ${period}, el de los átomos con ${period} ${period === 1 ? "capa ocupada" : "capas ocupadas"}.`,
    col !== TARGET.col && `En el grupo ${g} los átomos tienen ${valence(g)} ${valence(g) === 1 ? "electrón" : "electrones"} de valencia.`,
  ].filter(Boolean);
  return { ok: false, message: `${notes.join(" ")} Fíjate en la distribución 2 – 8 – 3.` };
}

const SYMBOLS: Record<string, string> = {
  "1-0": "H", "1-7": "He",
  "2-0": "Li", "2-1": "Be", "2-2": "B", "2-3": "C", "2-4": "N", "2-5": "O", "2-6": "F", "2-7": "Ne",
};
const ALL_SYMBOLS: Record<string, string> = {
  ...SYMBOLS,
  "3-0": "Na", "3-1": "Mg", "3-2": "Al", "3-3": "Si", "3-4": "P", "3-5": "S", "3-6": "Cl", "3-7": "Ar",
  "4-0": "K", "4-1": "Ca", "4-2": "Ga", "4-3": "Ge", "4-4": "As", "4-5": "Se", "4-6": "Br", "4-7": "Kr",
};
const NONMETAL = new Set(["1-0", "2-3", "2-4", "2-5", "2-6", "3-4", "3-5", "3-6", "4-5", "4-6"]);
const METALLOID = new Set(["2-2", "3-3", "4-3", "4-4"]);
type Kind = "metal" | "no metal" | "semimetal" | "gas noble";
export const kind = (period: number, col: number): Kind => {
  const key = `${period}-${col}`;
  if (col === 7) return "gas noble";
  if (NONMETAL.has(key)) return "no metal";
  if (METALLOID.has(key)) return "semimetal";
  return "metal";
};
const KIND_COLOR: Record<Kind, string> = { metal: C.curve, "no metal": C.tangent, semimetal: C.secant, "gas noble": C.point };

const CELL = 44;
const X0 = 70;
const Y0 = 60;
const cx = (col: number) => X0 + col * CELL + CELL / 2;
const cy = (period: number) => Y0 + (period - 1) * CELL + CELL / 2;

function Grid({
  colored = false,
  symbols = true,
  allSymbols = false,
  highlightPeriod,
  highlightCol,
}: {
  colored?: boolean;
  symbols?: boolean;
  allSymbols?: boolean;
  highlightPeriod?: number;
  highlightCol?: number;
}) {
  const map = allSymbols ? ALL_SYMBOLS : SYMBOLS;
  return (
    <g pointerEvents="none">
      <text x={X0 + 4 * CELL} y={24} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
        grupos →
      </text>
      <text x={X0 - 12} y={Y0 - 8} textAnchor="end" fontSize={10.5} fontWeight={600} fill={C.muted}>
        per. ↓
      </text>
      <text x={X0 + 2 * CELL} y={Y0 - 9} textAnchor="middle" fontSize={11} fill={C.muted}>
        ⋯
      </text>
      {GROUPS.map((g, c) => (
        <text key={g} x={cx(c)} y={Y0 - 9} textAnchor="middle" fontSize={11.5} fontWeight={highlightCol === c ? 700 : 500} fill={highlightCol === c ? C.ink : C.muted}>
          {g}
        </text>
      ))}
      {Array.from({ length: PERIODS }, (_, i) => i + 1).map((p) => (
        <g key={p}>
          <text x={X0 - 12} y={cy(p) + 4} textAnchor="end" fontSize={11.5} fontWeight={highlightPeriod === p ? 700 : 500} fill={highlightPeriod === p ? C.ink : C.muted}>
            {p}
          </text>
          {GROUPS.map((_, c) => {
            if (p === 1 && c > 0 && c < 7) return null;
            const k = kind(p, c);
            return (
              <g key={c}>
                <rect
                  x={X0 + c * CELL + 2}
                  y={Y0 + (p - 1) * CELL + 2}
                  width={CELL - 4}
                  height={CELL - 4}
                  rx={5}
                  fill={colored ? `${KIND_COLOR[k]}30` : "#fffef7"}
                  stroke={colored ? KIND_COLOR[k] : C.muted}
                  strokeOpacity={colored ? 0.85 : 0.65}
                />
                {symbols && (allSymbols || p !== highlightPeriod || c !== highlightCol) && map[`${p}-${c}`] && (
                  <text x={cx(c)} y={cy(p) + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                    {map[`${p}-${c}`]}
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

export default function L09Tabla() {
  const [state, setState] = useNotebookState("fq3-09", INITIAL, validate);
  const result = state.checked ? checkPlace(state.period, state.col) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cómo se organiza",
      beats: 2,
      tutor: {
        say: ["La tabla ordena los elementos por número atómico creciente en 18 grupos (columnas) y 7 periodos (filas)."],
        doubts: [{ id: "transicion", label: "¿Dónde están los grupos 3 a 12?", message: "Son los metales de transición. Aquí no se dibujan para que se vean mejor los grupos de los elementos representativos." }],
      },
    },
    {
      title: "Metales y no metales",
      beats: 2,
      tutor: {
        say: ["Según sus propiedades, los elementos son metales, no metales o semimetales; los gases nobles forman su propio grupo."],
        doubts: [{ id: "radio", label: "¿Por qué crece el radio al bajar?", message: "Cada periodo añade una capa de electrones: el átomo es más grande." }],
      },
    },
    {
      title: "Coloca el elemento",
      done: solved,
      tutor: {
        say: ["Un elemento tiene la distribución 2 – 8 – 3. Colócalo en su casilla."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuenta las capas ocupadas (periodo) y los electrones de la última (grupo: 1, 2, o 10 más)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-09" title="Tabla periódica y propiedades periódicas" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; grupos y periodos">Cómo se organiza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>periodo</strong> es el número de capas con electrones. El litio (2 – 1) está en el periodo 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En los <strong>grupos</strong> de esta tabla, los elementos de una columna suelen tener el mismo número de electrones de valencia. El helio es una excepción. Su capa se llena con dos.</p>
                    <Note tone="blue">Grupo 1: alcalinos; 2: alcalinotérreos; 17: halógenos; 18: gases nobles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla periódica de los grupos principales">
                    <Grid allSymbols highlightPeriod={2} highlightCol={beat >= 1 ? 6 : undefined} />
                    <g pointerEvents="none">
                      <rect x={X0} y={Y0 + CELL} width={GROUPS.length * CELL} height={CELL} rx={6} fill={C.curve} fillOpacity={0.12} stroke={C.curve} strokeWidth={2.3} />
                      <rect x={44} y={248} width={186} height={30} rx={15} fill={`${C.curve}18`} stroke={C.curve} strokeOpacity={0.5} />
                      <text x={137} y={268} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                        periodo 2: 2 capas · Li (2 – 1)
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect x={X0 + 6 * CELL} y={Y0} width={CELL} height={PERIODS * CELL} rx={6} fill={C.derivative} fillOpacity={0.12} stroke={C.derivative} strokeWidth={2.3} />
                          <rect x={244} y={248} width={206} height={30} rx={15} fill={`${C.derivative}18`} stroke={C.derivative} strokeOpacity={0.5} />
                          <text x={347} y={268} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                            grupo 17: 7 val. · F (2 – 7)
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
              <PageHeading eyebrow="Explicar; propiedades que se repiten">Metales y no metales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Metales</strong> (a la izquierda): brillan, conducen el calor y la electricidad, forman cationes. <strong>No metales</strong> (arriba a la derecha): conducen mal y forman aniones o comparten electrones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El radio atómico crece al bajar en un grupo (más capas) y disminuye al avanzar en un periodo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Metales, no metales, semimetales y gases nobles">
                    <Grid colored allSymbols />
                    {/* Objetos cotidianos en el hueco del periodo 1 */}
                    <g pointerEvents="none">
                      <LataAluminio x={172} y={77} w={26} h={34} />
                      <text x={208} y={81} fontSize={11} fontWeight={600} fill={C.curve}>
                        metales
                      </text>
                      <GloboHelio x={312} y={77} w={24} h={34} />
                      <text x={330} y={81} fontSize={11} fontWeight={600} fill={C.point}>
                        gases
                      </text>
                    </g>

                    {/* Leyenda de categorías */}
                    <g pointerEvents="none">
                      {(["metal", "no metal", "semimetal", "gas noble"] as Kind[]).map((k, i) => (
                        <g key={k} transform={`translate(${66 + i * 92}, 250)`}>
                          <rect x={0} y={-9} width={10} height={10} rx={2.5} fill={`${KIND_COLOR[k]}38`} stroke={KIND_COLOR[k]} />
                          <text x={15} y={0} fontSize={11.5} fontWeight={600} fill={KIND_COLOR[k]}>
                            {k}
                          </text>
                        </g>
                      ))}
                    </g>

                    {/* Tendencia del radio atómico */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <Arrow x1={X0 + 8 * CELL + 18} y1={Y0 + 8} x2={X0 + 8 * CELL + 18} y2={Y0 + 4 * CELL - 8} color={C.ink} />
                        {[4, 6, 8.5].map((r, i) => (
                          <circle key={r} cx={X0 + 8 * CELL + 34} cy={Y0 + 34 + i * 54} r={r} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.3} />
                        ))}
                        <Arrow x1={X0 + 16} y1={Y0 + 4 * CELL + 46} x2={X0 + 8 * CELL - 16} y2={Y0 + 4 * CELL + 46} color={C.ink} />
                        {[8.5, 6, 4].map((r, i) => (
                          <circle key={r} cx={X0 + 70 + i * 106} cy={Y0 + 4 * CELL + 34} r={r} fill={`${C.curve}30`} stroke={C.curve} strokeWidth={1.3} />
                        ))}
                        <text x={X0 + 4 * CELL} y={Y0 + 4 * CELL + 68} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          radio atómico: decrece → · crece ↓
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca el elemento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un elemento tiene la distribución electrónica {"2 – 8 – 3"}. ¿En qué casilla de la tabla está?</p>
                <p className="nb-caption">Arrastra la ficha por la tabla. Los números de arriba son los grupos; los de la izquierda, los periodos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: casilla del elemento 2 – 8 – 3">
                  {/* Cruz sutil de referencia */}
                  <g pointerEvents="none">
                    <rect x={X0} y={Y0 + (state.period - 1) * CELL + 4} width={GROUPS.length * CELL} height={CELL - 8} rx={6} fill={C.point} fillOpacity={0.07} />
                    <rect x={X0 + state.col * CELL + 4} y={Y0} width={CELL - 8} height={PERIODS * CELL} rx={6} fill={C.point} fillOpacity={0.07} />
                  </g>
                  <Grid highlightPeriod={state.period} highlightCol={state.col} />

                  {/* Lectura viva en el hueco del periodo 1 */}
                  <g pointerEvents="none">
                    <rect x={142} y={66} width={174} height={28} rx={14} fill={solved ? `${C.tangent}18` : `${C.point}12`} stroke={solved ? C.tangent : C.point} strokeOpacity={0.4} />
                    <text x={229} y={84} textAnchor="middle" fontSize={12} fontWeight={600} fill={solved ? C.tangent : C.point}>
                      {`periodo ${state.period} · grupo ${GROUPS[state.col]}`}
                    </text>
                    {solved && <LataAluminio x={346} y={78} w={26} h={34} />}
                  </g>

                  <rect
                    x={X0 + state.col * CELL + 2}
                    y={Y0 + (state.period - 1) * CELL + 2}
                    width={CELL - 4}
                    height={CELL - 4}
                    rx={5}
                    fill={solved ? `${C.tangent}50` : `${C.point}30`}
                    stroke={solved ? C.tangent : C.point}
                    strokeWidth={2.2}
                    pointerEvents="none"
                  />

                  {/* Tarjeta de pista visual debajo */}
                  <g pointerEvents="none">
                    <rect x={70} y={248} width={352} height={46} rx={10} fill={solved ? `${C.tangent}12` : "#fffef7"} stroke={solved ? C.tangent : "#264e8238"} strokeWidth={1.3} />
                    {[8, 14, 20].map((r, i) => (
                      <circle key={r} cx={106} cy={271} r={r} fill="none" stroke={i === 2 ? (solved ? C.tangent : C.point) : C.curve} strokeWidth={1.4} strokeDasharray="3 2" />
                    ))}
                    {[2, 8, 3].map((n, shell) => Array.from({ length: n }, (_, j) => {
                      const angle = 2 * Math.PI * j / n - Math.PI / 2;
                      const r = 8 + shell * 6;
                      return <circle key={`${shell}-${j}`} cx={106+r*Math.cos(angle)} cy={271+r*Math.sin(angle)}
                        r={2.2} fill={shell === 2 ? C.point : C.curve} />;
                    }))}
                    <circle cx={106} cy={271} r={3} fill={C.derivative} />
                    <text x={264} y={276} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {solved ? "2 – 8 – 3 · Al (aluminio)" : "distribución: 2 – 8 – 3"}
                    </text>
                  </g>

                  <DraggablePoint
                    x={cx(state.col)}
                    y={cy(state.period)}
                    hitArea={{ x: cx(state.col)-20, y: cy(state.period)-20, width: 40, height: 40 }}
                    label={`Ficha en el periodo ${state.period}, grupo ${GROUPS[state.col]}`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx, my) => {
                      const col = Math.max(0, Math.min(GROUPS.length - 1, Math.round((mx - cx(0)) / CELL)));
                      const period = Math.max(1, Math.min(PERIODS, Math.round((my - cy(1)) / CELL) + 1));
                      if (period === 1 && col > 0 && col < 7) {
                        // Con las flechas se puede saltar directamente entre H y He.
                        if (state.period === 1 && my === cy(1) && Math.abs(mx - cx(state.col)) === CELL)
                          setState({ period, col: state.col === 0 ? 7 : 0, checked: false });
                        return;
                      }
                      setState((s) => (s.col === col && s.period === period ? s : { col, period, checked: false }));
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
