"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Atom, ELEMENTS, shells } from "./atomo";

/** Física y Química 2.º ESO · 04 Estructura de la materia · 4. La tabla periódica. */

/** Columnas de la tabla corta (sin metales de transición): grupos 1, 2 y 13 a 18. */
export const GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];
const CW = 50;
const CH = 56;
const GX = 40;
const GY = 70;

/** Posición (periodo, columna) del elemento de número atómico z (z ≤ 18). */
export function placeOf(z: number) {
  if (z <= 2) return { period: 1, col: z === 1 ? 0 : 7 };
  const period = z <= 10 ? 2 : 3;
  const k = z - (period === 2 ? 3 : 11);
  return { period, col: k };
}

/** Reto: llevar la ficha del cloro (Z = 17) a su casilla. */
type State = { period: number; col: number; checked: boolean };
const INITIAL: State = { period: 1, col: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = typeof s.period === "number" && [1, 2, 3].includes(s.period) ? s.period : 1;
  const c = typeof s.col === "number" && Number.isInteger(s.col) && s.col >= 0 && s.col <= 7 ? s.col : 3;
  return { period: p, col: c, checked: s.checked === true };
};

export function checkPlace(period: number, col: number) {
  if (period === 3 && col === 6) return { ok: true, message: "Conseguido: 2, 8, 7. Tres capas, periodo 3; siete electrones en la última, grupo 17, el de los halógenos." };
  if (period !== 3) return { ok: false, message: `Está en el periodo ${period}, pero el cloro reparte sus electrones en tres capas (2, 8, 7): periodo 3.` };
  return { ok: false, message: `Está en el grupo ${GROUPS[col]}, pero el cloro tiene 7 electrones en la última capa: grupo 17.` };
}

export default function L19TablaPeriodica() {
  const [state, setState] = useNotebookState("fq2-19", INITIAL, validate);
  const result = state.checked ? checkPlace(state.period, state.col) : null;
  const cellX = (col: number) => GX + col * CW;
  const cellY = (p: number) => GY + (p - 1) * CH;

  const grid = (hi?: number[]) =>
    Array.from({ length: 18 }, (_, i) => {
      const z = i + 1;
      const { period, col } = placeOf(z);
      const on = hi?.includes(z);
      return (
        <g key={z}>
          <rect x={cellX(col)} y={cellY(period)} width={CW - 4} height={CH - 4} rx={4} fill={on ? `${C.derivative}33` : "#fffef7"} stroke={on ? C.derivative : C.muted} strokeWidth={on ? 2 : 1} />
          <text x={cellX(col) + 6} y={cellY(period) + 14} fontSize={10} fill={C.muted}>
            {z}
          </text>
          <text x={cellX(col) + (CW - 4) / 2} y={cellY(period) + 36} textAnchor="middle" fontSize={17} fill={C.ink}>
            {ELEMENTS[z]}
          </text>
        </g>
      );
    });

  const pages: NotebookPage[] = [
    {
      title: "Ordenados por Z",
      beats: 2,
      tutor: {
        say: ["En la tabla periódica, los elementos están ordenados por su número atómico."],
        doubts: [{ id: "huecos", label: "¿Por qué hay un hueco tan grande?", message: "En el periodo 4 aparecen los metales de transición. En esta tabla corta los quitamos para verla mejor." }],
      },
    },
    {
      title: "Periodos y grupos",
      beats: 2,
      tutor: {
        say: ["Las filas son periodos y las columnas, grupos."],
        doubts: [{ id: "parecidos", label: "¿Por qué se parecen los de un grupo?", message: "Tienen los mismos electrones en la última capa, y de esos electrones dependen sus propiedades químicas." }],
      },
    },
    {
      title: "Metales, no metales y gases nobles",
      beats: 2,
      tutor: {
        say: ["A la izquierda están los metales; a la derecha, los no metales; al final, los gases nobles."],
        doubts: [{ id: "nobles", label: "¿Por qué los gases nobles casi no reaccionan?", message: "Su última capa está completa: no tienden a ganar ni a perder electrones." }],
      },
    },
    {
      title: "Coloca el cloro",
      done: result?.ok === true,
      tutor: {
        say: ["El cloro tiene Z = 17. Lleva su ficha a la casilla que le corresponde."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Reparte 17 electrones: 2 en la primera capa, 8 en la segunda y el resto en la tercera." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-19" title="La tabla periódica" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · una tabla ordenada">Ordenados por Z</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los elementos se colocan por orden de número atómico: H (1), He (2), Li (3)…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada vez que se empieza una capa nueva de electrones, se baja una fila.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla periódica de los primeros dieciocho elementos">
                    {grid(beat >= 1 ? [3, 11] : undefined)}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const cl = shells(17);
          return (
            <>
              <PageHeading eyebrow="Explicar · filas y columnas">Periodos y grupos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>periodo</strong> es el número de capas con electrones. El sodio, 2, 8, 1: tres capas, periodo 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En los grupos 1 y 2, el grupo es el número de electrones de la última capa; en los grupos 13 a 18, ese número más 10.</p>
                    <Formula tex={`\\text{Cl}: ${cl.join(",\\ ")} \\to \\text{grupo } 17`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomos de sodio y de cloro con sus capas">
                    <Atom cx={120} cy={150} protons={11} neutrons={12} electrons={11} scale={0.85} />
                    <text x={120} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                      Na: 2, 8, 1
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Atom cx={350} cy={150} protons={17} neutrons={18} electrons={17} scale={0.85} />
                      <text x={350} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                        Cl: 2, 8, 7
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · tipos de elementos">Metales, no metales y gases nobles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los <strong>metales</strong>, a la izquierda, tienden a perder electrones y formar cationes. Los <strong>no metales</strong>, a la derecha, a ganarlos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los <strong>gases nobles</strong>, en el grupo 18, tienen la última capa llena: casi no reaccionan.</p>
                    <Note tone="blue">El hidrógeno está en el grupo 1, pero no es un metal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla con metales, no metales y gases nobles coloreados">
                    {Array.from({ length: 18 }, (_, i) => {
                      const z = i + 1;
                      const { period, col } = placeOf(z);
                      const metal = [3, 4, 11, 12, 13].includes(z);
                      const noble = [2, 10, 18].includes(z);
                      const color = noble ? C.point : metal ? C.secant : C.curve;
                      return (
                        <g key={z} opacity={noble && beat < 1 ? 0.3 : 1}>
                          <rect x={cellX(col)} y={cellY(period)} width={CW - 4} height={CH - 4} rx={4} fill={`${color}33`} stroke={color} />
                          <text x={cellX(col) + (CW - 4) / 2} y={cellY(period) + 32} textAnchor="middle" fontSize={16} fill={C.ink}>
                            {ELEMENTS[z]}
                          </text>
                        </g>
                      );
                    })}
                    <text x={60} y={270} fontSize={13} fill={C.secant}>
                      metales
                    </text>
                    <text x={180} y={270} fontSize={13} fill={C.curve}>
                      no metales
                    </text>
                    <text x={330} y={270} fontSize={13} fill={C.point} opacity={beat >= 1 ? 1 : 0.3}>
                      gases nobles
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca el cloro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El cloro tiene Z = 17. Llévalo a su casilla de la tabla.</p>
                <p className="nb-caption">Arrastra la ficha verde: salta de casilla en casilla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tabla periódica vacía y ficha del cloro">
                  {[1, 2, 3].map((p) =>
                    GROUPS.map((g, col) => (
                      <rect key={`${p}-${g}`} x={cellX(col)} y={cellY(p)} width={CW - 4} height={CH - 4} rx={4} fill="#fffef7" stroke={C.muted} strokeDasharray="3 3" />
                    )),
                  )}
                  {GROUPS.map((g, col) => (
                    <text key={g} x={cellX(col) + (CW - 4) / 2} y={GY - 8} textAnchor="middle" fontSize={11} fill={C.muted}>
                      {g}
                    </text>
                  ))}
                  {[1, 2, 3].map((p) => (
                    <text key={p} x={GX - 8} y={cellY(p) + 30} textAnchor="end" fontSize={11} fill={C.muted}>
                      {p}
                    </text>
                  ))}
                  <rect x={cellX(state.col)} y={cellY(state.period)} width={CW - 4} height={CH - 4} rx={4} fill={`${solved ? C.tangent : C.secant}44`} stroke={solved ? C.tangent : C.secant} strokeWidth={2} pointerEvents="none" />
                  <text x={cellX(state.col) + (CW - 4) / 2} y={cellY(state.period) + 34} textAnchor="middle" fontSize={17} fill={C.ink} pointerEvents="none">
                    Cl
                  </text>
                  <DraggablePoint
                    x={cellX(state.col) + (CW - 4) / 2}
                    y={cellY(state.period) + CH - 12}
                    label={`Ficha del cloro en periodo ${state.period}, grupo ${GROUPS[state.col]}`}
                    color={solved ? C.tangent : C.tangent}
                    step={CW}
                    onMove={(mx, my) => {
                      const col = Math.max(0, Math.min(7, Math.round((mx - GX - (CW - 4) / 2) / CW)));
                      const period = Math.max(1, Math.min(3, Math.round((my - GY - CH + 12) / CH) + 1));
                      setState((s) => (s.col === col && s.period === period ? s : { col, period, checked: false }));
                    }}
                  />
                  <text x={240} y={GY + 3 * CH + 34} textAnchor="middle" fontSize={14} fill={C.muted}>
                    Cl: 2, 8, 7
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
