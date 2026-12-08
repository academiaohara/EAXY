"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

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
  return { period: okP ? (s.period as number) : 1, col: okC ? (s.col as number) : 0, checked: s.checked === true };
};

/** Electrones de valencia de un elemento representativo según su grupo. */
export const valence = (group: number) => (group <= 2 ? group : group - 10);

export function checkPlace(period: number, col: number) {
  const g = GROUPS[col];
  if (period === TARGET.period && col === TARGET.col) return { ok: true, message: "Conseguido: 3 capas ocupadas, periodo 3; 3 electrones de valencia, grupo 13. Es el aluminio (Al), un metal." };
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

function Grid({ colored = false, symbols = true }: { colored?: boolean; symbols?: boolean }) {
  return (
    <g>
      {GROUPS.map((g, c) => (
        <text key={g} x={cx(c)} y={Y0 - 8} textAnchor="middle" fontSize={11} fill={C.muted}>
          {g}
        </text>
      ))}
      {Array.from({ length: PERIODS }, (_, i) => i + 1).map((p) => (
        <g key={p}>
          <text x={X0 - 10} y={cy(p) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
            {p}
          </text>
          {GROUPS.map((_, c) => {
            if (p === 1 && c > 0 && c < 7) return null;
            const k = kind(p, c);
            return (
              <g key={c}>
                <rect x={X0 + c * CELL + 2} y={Y0 + (p - 1) * CELL + 2} width={CELL - 4} height={CELL - 4} rx={4} fill={colored ? `${KIND_COLOR[k]}33` : "#fffef7"} stroke={colored ? KIND_COLOR[k] : C.muted} />
                {symbols && SYMBOLS[`${p}-${c}`] && (
                  <text x={cx(c)} y={cy(p) + 5} textAnchor="middle" fontSize={14} fill={C.ink}>
                    {SYMBOLS[`${p}-${c}`]}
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
    <Notebook lessonId="fq3-09" title="Tabla periódica y propiedades periódicas" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · grupos y periodos">Cómo se organiza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>periodo</strong> es el número de capas con electrones. El litio (2 – 1) está en el periodo 2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>grupo</strong> reúne átomos con los mismos electrones de valencia: por eso se parecen. El flúor (2 – 7) está en el grupo 17.</p>
                    <Note tone="blue">Grupo 1: alcalinos · 2: alcalinotérreos · 17: halógenos · 18: gases nobles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla periódica de los grupos principales">
                    <Grid />
                    <rect x={X0} y={Y0 + CELL} width={GROUPS.length * CELL} height={CELL} fill="none" stroke={C.curve} strokeWidth={2.5} />
                    <text x={X0} y={Y0 + 4 * CELL + 26} fontSize={13} fill={C.curve}>
                      periodo 2: dos capas
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={X0 + 6 * CELL} y={Y0} width={CELL} height={PERIODS * CELL} fill="none" stroke={C.derivative} strokeWidth={2.5} />
                        <text x={X0 + 7 * CELL} y={Y0 + 4 * CELL + 46} textAnchor="end" fontSize={13} fill={C.derivative}>
                          grupo 17: siete de valencia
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
              <PageHeading eyebrow="Explicar · propiedades que se repiten">Metales y no metales</PageHeading>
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
                    <Grid colored />
                    {(["metal", "no metal", "semimetal", "gas noble"] as Kind[]).map((k, i) => (
                      <text key={k} x={X0 + i * 92} y={Y0 + 4 * CELL + 26} fontSize={12} fill={KIND_COLOR[k]}>
                        {k}
                      </text>
                    ))}
                    {beat >= 1 && (
                      <>
                        <Arrow x1={X0 + 8 * CELL + 20} y1={Y0} x2={X0 + 8 * CELL + 20} y2={Y0 + 4 * CELL} color={C.ink} />
                        <Arrow x1={X0} y1={Y0 + 4 * CELL + 50} x2={X0 + 8 * CELL} y2={Y0 + 4 * CELL + 50} color={C.ink} />
                        <text x={X0 + 4 * CELL} y={Y0 + 4 * CELL + 68} textAnchor="middle" fontSize={12} fill={C.ink}>
                          radio: decrece → · crece ↓
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca el elemento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un elemento tiene la distribución electrónica {"2 – 8 – 3"}. ¿En qué casilla de la tabla está?</p>
                <p className="nb-caption">Arrastra la ficha por la tabla. Los números de arriba son los grupos; los de la izquierda, los periodos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: casilla del elemento 2 – 8 – 3">
                  <Grid />
                  <rect x={X0 + state.col * CELL + 2} y={Y0 + (state.period - 1) * CELL + 2} width={CELL - 4} height={CELL - 4} rx={4} fill={solved ? `${C.tangent}55` : `${C.point}33`} stroke={solved ? C.tangent : C.point} strokeWidth={2} />
                  <text x={X0 + 4 * CELL} y={Y0 + 4 * CELL + 34} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {solved ? "2 – 8 – 3 · Al" : "2 – 8 – 3"}
                  </text>
                  <DraggablePoint
                    x={cx(state.col)}
                    y={cy(state.period)}
                    label={`Ficha en el periodo ${state.period}, grupo ${GROUPS[state.col]}`}
                    color={C.point}
                    step={CELL}
                    onMove={(mx, my) => {
                      const col = Math.max(0, Math.min(GROUPS.length - 1, Math.round((mx - cx(0)) / CELL)));
                      const period = Math.max(1, Math.min(PERIODS, Math.round((my - cy(1)) / CELL) + 1));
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
