"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { Agarre } from "../interactivos/Agarre";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";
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
const INITIAL: State = { period: 2, col: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = typeof s.period === "number" && [1, 2, 3].includes(s.period) ? s.period : 1;
  const c = typeof s.col === "number" && Number.isInteger(s.col) && s.col >= 0 && s.col <= 7 ? s.col : 3;
  return { period: p === 1 && c > 0 && c < 7 ? 2 : p, col: c, checked: s.checked === true };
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
  const place = (p: number, c: number) => {
    const period = Math.max(1, Math.min(3, p));
    const col = period === 1 ? (c < 4 ? 0 : 7) : Math.max(0, Math.min(7, c));
    setState((s) => s.period === period && s.col === col ? s : { period, col, checked: false });
  };

  const headers = (activeCol?: number, activePeriod?: number, accent = C.secant) => (
    <g>
      {GROUPS.map((g, col) => (
        <text
          key={`gh-${g}`}
          x={cellX(col) + (CW - 4) / 2}
          y={GY - 10}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={activeCol === col ? 700 : 400}
          fill={activeCol === col ? accent : C.muted}
        >
          {g}
        </text>
      ))}
      {[1, 2, 3].map((p) => (
        <text
          key={`ph-${p}`}
          x={GX - 10}
          y={cellY(p) + 31}
          textAnchor="end"
          fontSize={11.5}
          fontWeight={activePeriod === p ? 700 : 400}
          fill={activePeriod === p ? accent : C.muted}
        >
          {p}
        </text>
      ))}
    </g>
  );

  const grid = (hi?: number[]) =>
    Array.from({ length: 18 }, (_, i) => {
      const z = i + 1;
      const { period, col } = placeOf(z);
      const on = hi?.includes(z);
      return (
        <g key={z}>
          <rect x={cellX(col)} y={cellY(period)} width={CW - 4} height={CH - 4} rx={6} fill={on ? "#ffeedf" : "#f7f9fc"} stroke={on ? C.derivative : "#b4c3d6"} strokeWidth={on ? 2 : 1} />
          <text x={cellX(col) + 6} y={cellY(period) + 14} fontSize={11} fill={on ? C.derivative : C.muted}>
            {z}
          </text>
          <text x={cellX(col) + (CW - 4) / 2} y={cellY(period) + 39} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.ink}>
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
    <Notebook lessonId="fq2-19" title="La tabla periódica" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una tabla ordenada">Ordenados por Z</PageHeading>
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
                    <text x={240} y={32} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      Z aumenta de izquierda a derecha
                    </text>
                    <line x1={188} x2={286} y1={43} y2={43} stroke={C.muted} strokeWidth={1.3} />
                    <path d={arrowHeadPath(188, 43, 292, 43, 6.5)} fill={C.muted} />
                    {headers()}
                    {grid(beat >= 1 ? [3, 11] : undefined)}
                    {beat >= 1 && (
                      <g>
                        <rect x={40} y={252} width={396} height={36} rx={8} fill={`${C.derivative}12`} stroke={`${C.derivative}44`} strokeWidth={1.1} />
                        <rect x={54} y={264} width={12} height={12} rx={3} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={1.5} />
                        <text x={74} y={275} fontSize={12.5} fill={C.derivative}>
                          Li (3) y Na (11): empieza una capa nueva → baja una fila
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const cl = shells(17);
          return (
            <>
              <PageHeading eyebrow="Explicar; filas y columnas">Periodos y grupos</PageHeading>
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
                    <Atom cx={120} cy={136} protons={11} neutrons={12} electrons={11} scale={0.76} />
                    <circle cx={120} cy={136} r={110 * 0.76} fill="none" stroke={C.derivative} strokeWidth={1.8} strokeDasharray="4 4" opacity={0.75} />
                    <circle cx={120} cy={136 - 110 * 0.76} r={7.5} fill="none" stroke={C.derivative} strokeWidth={1.6} />
                    <text x={120} y={248} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      Na: 2, 8, 1
                    </text>
                    <text x={120} y={268} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      3 capas → periodo 3
                    </text>
                    <text x={120} y={286} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                      {hsub("1 e⁻ final → grupo 1")}
                    </text>

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <Atom cx={356} cy={136} protons={17} neutrons={18} electrons={17} scale={0.76} />
                      <circle cx={356} cy={136} r={110 * 0.76} fill="none" stroke={C.curve} strokeWidth={1.8} strokeDasharray="4 4" opacity={0.75} />
                      {Array.from({ length: 7 }, (_, i) => {
                        const a = (2 * Math.PI * i) / 7 - Math.PI / 2;
                        const r = 110 * 0.76;
                        return <circle key={i} cx={356 + r * Math.cos(a)} cy={136 + r * Math.sin(a)} r={7.5} fill="none" stroke={C.curve} strokeWidth={1.6} />;
                      })}
                      <text x={356} y={248} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                        Cl: 2, 8, 7
                      </text>
                      <text x={356} y={268} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                        3 capas → periodo 3
                      </text>
                      <text x={356} y={286} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                        {hsub("7 e⁻ finales → grupo 17")}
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
              <PageHeading eyebrow="Explicar; tipos de elementos">Metales, no metales y gases nobles</PageHeading>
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
                    {headers()}
                    {Array.from({ length: 18 }, (_, i) => {
                      const z = i + 1;
                      const { period, col } = placeOf(z);
                      const metal = [3, 4, 11, 12, 13].includes(z);
                      const noble = [2, 10, 18].includes(z);
                      const color = noble ? C.point : metal ? C.secant : C.curve;
                      return (
                        <g key={z} opacity={noble && beat < 1 ? 0.3 : 1}>
                          <rect x={cellX(col)} y={cellY(period)} width={CW - 4} height={CH - 4} rx={4} fill={`${color}33`} stroke={color} strokeWidth={1.3} />
                          <text x={cellX(col) + 6} y={cellY(period) + 14} fontSize={10} fill={C.muted}>
                            {z}
                          </text>
                          <text x={cellX(col) + (CW - 4) / 2} y={cellY(period) + 36} textAnchor="middle" fontSize={17} fill={C.ink}>
                            {ELEMENTS[z]}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={112} x2={95} y1={96} y2={96} stroke={C.curve} strokeWidth={1.2} />
                    <path d={arrowHeadPath(112, 96, 90, 96, 6)} fill={C.curve} />
                    <text x={117} y={100} fontSize={11.5} fill={C.curve}>
                      H es no metal
                    </text>

                    <rect x={36} y={260} width={12} height={12} rx={3} fill={`${C.secant}33`} stroke={C.secant} />
                    <text x={54} y={271} fontSize={12} fill={C.secant}>
                      {hsub("metales (pierden e⁻)")}
                    </text>
                    <rect x={192} y={260} width={12} height={12} rx={3} fill={`${C.curve}33`} stroke={C.curve} />
                    <text x={210} y={271} fontSize={12} fill={C.curve}>
                      {hsub("no metales (ganan e⁻)")}
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.3}>
                      <rect x={356} y={260} width={12} height={12} rx={3} fill={`${C.point}33`} stroke={C.point} />
                      <text x={374} y={271} fontSize={12} fill={C.point}>
                        gases nobles
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca el cloro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El cloro tiene Z = 17. Llévalo a su casilla de la tabla.</p>
                <p className="nb-caption">Arrastra la ficha Cl o muévela con las flechas. Usa las capas para elegir el periodo y los electrones exteriores para localizar el grupo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Tabla de los tres primeros periodos y ficha del cloro">
                  <text x={240} y={28} textAnchor="middle" fontSize={15} fill={C.ink}>Grupos</text>
                  <text x={14} y={154} transform="rotate(-90 14 154)" textAnchor="middle" fontSize={13} fill={C.muted}>Periodos</text>
                  {headers(state.col, state.period, C.tangent)}
                  {Array.from({ length: 18 }, (_, i) => {
                    const { col, period } = placeOf(i + 1);
                    const lit = state.col === col || state.period === period;
                    return <rect key={i} x={cellX(col)} y={cellY(period)} width={CW - 4} height={CH - 4} rx={6}
                      fill={lit ? `${C.tangent}12` : "#f7f9fc"} stroke={lit ? C.tangent : "#b4c3d6"} />;
                  })}
                  <Agarre x={cellX(state.col) + 23} y={cellY(state.period) + 26}
                    label={`Ficha de cloro. Periodo ${state.period}, grupo ${GROUPS[state.col]}`}
                    onMove={(x, y) => place(Math.round((y - GY - 26) / CH) + 1, Math.round((x - GX - 23) / CW))}
                    onStep={(d, key) => {
                      if (key === "ArrowUp" || key === "ArrowDown") place(state.period - d, state.col);
                      else place(state.period, state.col + d * (state.period === 1 ? 7 : 1));
                    }}>
                    <rect x={-23} y={-26} width={46} height={52} rx={6} fill={solved ? C.tangent : "#d9f4e7"} stroke={C.tangent} strokeWidth={2} />
                    <g fill={solved ? "white" : C.ink}>
                      <text x={-17} y={-11} fontSize={11}>17</text>
                      <text y={14} fontSize={22} fontWeight={700} textAnchor="middle">Cl</text>
                    </g>
                  </Agarre>
                  <text x={240} y={268} textAnchor="middle" fontSize={16} fill={C.ink}>Cloro · 2, 8, 7</text>
                  <text x={240} y={294} textAnchor="middle" fontSize={15} fill={C.tangent}>Periodo {state.period} · Grupo {GROUPS[state.col]}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
