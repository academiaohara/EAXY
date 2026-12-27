"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Química 2.º Bachillerato · 2 Sistema periódico · 4. Carácter metálico y tendencias combinadas. */

export const GROUPS = [1, 2, 13, 14, 15, 16, 17, 18];
/** Periodos 2 a 5, grupos principales. M: metal; S: semimetal; N: no metal. */
export const TABLE = [
  { period: 2, cells: ["Li", "Be", "B", "C", "N", "O", "F", "Ne"], kind: "MMSNNNNN" },
  { period: 3, cells: ["Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"], kind: "MMMSNNNN" },
  { period: 4, cells: ["K", "Ca", "Ga", "Ge", "As", "Se", "Br", "Kr"], kind: "MMMSSNNN" },
  { period: 5, cells: ["Rb", "Sr", "In", "Sn", "Sb", "Te", "I", "Xe"], kind: "MMMMSSNN" },
] as const;

export type Kind = "M" | "S" | "N";
export const kindOf = (row: number, col: number) => TABLE[row].kind[col] as Kind;
const KIND_NAME: Record<Kind, string> = { M: "metal", S: "semimetal", N: "no metal" };

/** Reto: bajando por el grupo 14 (C, Si, Ge, Sn), el primer elemento que ya es metal → Sn. */
export const TARGET = { row: 3, col: 3 };

type State = { row: number; col: number; checked: boolean };
const INITIAL: State = { row: -1, col: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.row === "number" && typeof s.col === "number" && Number.isInteger(s.row) && Number.isInteger(s.col) && s.row >= -1 && s.row < 4 && s.col >= -1 && s.col < 8;
  return ok ? { row: s.row as number, col: s.col as number, checked: s.checked === true } : INITIAL;
};

export function checkMetal(row: number, col: number) {
  if (row < 0 || col < 0) return { ok: false, message: "Todavía no has marcado ninguna casilla." };
  const sym = TABLE[row].cells[col];
  const kind = kindOf(row, col);
  if (row === TARGET.row && col === TARGET.col)
    return { ok: true, message: "Conseguido: el estaño. En el grupo 14 el carácter metálico crece hacia abajo: C no metal, Si y Ge semimetales y Sn ya metal, porque su electrón externo está tan lejos que se cede con facilidad." };
  if (GROUPS[col] !== 14) return { ok: false, message: `${sym} es ${KIND_NAME[kind]}, pero está en el grupo ${GROUPS[col]}. El reto es del grupo 14.` };
  return { ok: false, message: `${sym} es ${KIND_NAME[kind]}. Sigue bajando por el grupo.` };
}

const CX = (col: number) => 70 + col * 46;
const CY = (row: number) => 70 + row * 50;
const FILL: Record<Kind, string> = { M: C.secant, S: C.point, N: C.curve };

export default function L08Metalico() {
  const [state, setState] = useNotebookState("qui2b-08", INITIAL, validate);
  const result = state.checked ? checkMetal(state.row, state.col) : null;
  const solved = result?.ok === true;

  const grid = (interactive: boolean, colored: boolean) => (
    <g>
      {GROUPS.map((g, c) => (
        <text key={g} x={CX(c)} y={38} textAnchor="middle" fontSize={10} fill={C.muted}>{g}</text>
      ))}
      {TABLE.map((r, ri) => (
        <g key={r.period}>
          <text x={36} y={CY(ri) + 4} textAnchor="middle" fontSize={10} fill={C.muted}>{r.period}</text>
          {r.cells.map((sym, ci) => {
            const kind = kindOf(ri, ci);
            const sel = state.row === ri && state.col === ci;
            const body = (
              <>
                <rect x={CX(ci) - 20} y={CY(ri) - 20} width={40} height={40} rx={4} fill={colored ? `${FILL[kind]}26` : "#fffef7"} stroke={sel ? (solved ? C.tangent : C.ink) : C.muted} strokeWidth={sel ? 2.6 : 1} />
                <text x={CX(ci)} y={CY(ri) + 5} textAnchor="middle" fontSize={14} fill={C.ink}>{sym}</text>
              </>
            );
            if (!interactive) return <g key={sym}>{body}</g>;
            return (
              <g
                key={sym}
                role="button"
                tabIndex={0}
                aria-label={`${sym}, periodo ${r.period}, grupo ${GROUPS[ci]}`}
                aria-pressed={sel}
                style={{ cursor: "pointer" }}
                onClick={() => setState({ row: ri, col: ci, checked: false })}
                onKeyDown={(ev) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    setState({ row: ri, col: ci, checked: false });
                  }
                }}
              >
                {body}
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );

  const pages: NotebookPage[] = [
    {
      title: "Carácter metálico",
      beats: 3,
      tutor: {
        say: ["Un elemento es más metálico cuanto más fácil le resulta ceder sus electrones de valencia."],
        doubts: [{ id: "semimetal", label: "¿Qué es un semimetal?", message: "Un elemento con propiedades intermedias: brillo metálico, pero conduce poco y es frágil. El silicio y el germanio son semiconductores, la base de la electrónica." }],
      },
    },
    {
      title: "Todas las tendencias juntas",
      beats: 3,
      tutor: {
        say: ["Radio, energía de ionización, electronegatividad y carácter metálico responden a las mismas dos causas: las capas y la carga efectiva."],
        doubts: [{ id: "excepcion", label: "¿Los gases nobles tienen electronegatividad?", message: "Casi no forman enlaces, así que en la escala de Pauling la mayoría no tiene valor. Sí tienen las energías de ionización más altas de cada periodo." }],
      },
    },
    {
      title: "Bajando por el grupo 14",
      done: solved,
      tutor: {
        say: ["Marca en la tabla el primer elemento del grupo 14 que ya es un metal."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El carbono es no metal; el silicio y el germanio, semimetales. Uno más abajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-08" title="Carácter metálico y tendencias periódicas" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; metales, semimetales y no metales">Carácter metálico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los metales tienen energías de ionización bajas y forman cationes; los no metales captan electrones y forman aniones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El carácter metálico aumenta hacia la izquierda y hacia abajo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Entre unos y otros, una escalera de <strong>semimetales</strong>: B, Si, Ge, As, Sb, Te.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de los grupos principales coloreada por carácter metálico">
                    {grid(false, beat >= 2)}
                    {beat >= 2 &&
                      (["M", "S", "N"] as Kind[]).map((k, i) => (
                        <g key={k}>
                          <rect x={110 + i * 110} y={292} width={14} height={14} fill={`${FILL[k]}40`} stroke={C.muted} />
                          <text x={130 + i * 110} y={304} fontSize={11} fill={C.ink}>{KIND_NAME[k]}</text>
                        </g>
                      ))}
                    {beat >= 1 && (
                      <g>
                        <path d="M420,262 L80,262 m8,-6 l-8,6 l8,6" fill="none" stroke={C.secant} strokeWidth={2} />
                        <text x={250} y={278} textAnchor="middle" fontSize={11} fill={C.secant}>más metálico</text>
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
              <PageHeading eyebrow="Resumir; cuatro flechas">Todas las tendencias juntas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Hacia la derecha</strong>: sube Z<sub>ef</sub>. El radio baja; la energía de ionización y la electronegatividad suben.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Hacia abajo</strong>: se añaden capas. El radio sube; la energía de ionización y la electronegatividad bajan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Las dos esquinas opuestas: el flúor (arriba a la derecha), el más electronegativo; el cesio (abajo a la izquierda), el más metálico estable.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flechas de las tendencias periódicas">
                    <rect x={90} y={60} width={300} height={200} rx={6} fill="#fffef7" stroke={C.muted} />
                    <path d="M120,90 H360 m-8,-6 l8,6 l-8,6" fill="none" stroke={C.point} strokeWidth={2} />
                    <text x={240} y={80} textAnchor="middle" fontSize={11} fill={C.point}>EI y EN suben; radio baja</text>
                    {beat >= 1 && (
                      <g>
                        <path d="M110,100 V240 m-6,-8 l6,8 l6,-8" fill="none" stroke={C.secant} strokeWidth={2} />
                        <text x={124} y={180} fontSize={11} fill={C.secant}>radio sube; EI y EN bajan</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <text x={372} y={112} textAnchor="end" fontSize={14} fill={C.curve}>F</text>
                        <text x={128} y={250} fontSize={14} fill={C.secant}>Cs</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Bajando por el grupo 14</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El carbono es un no metal. Baja por su grupo y marca el primer elemento que ya es un metal.</p>
                <p className="nb-caption">Pulsa una casilla de la tabla para marcarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: el primer metal del grupo 14">
                  {grid(true, false)}
                  {state.row >= 0 && state.col >= 0 && (
                    <text x={240} y={290} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.point}>
                      {`${TABLE[state.row].cells[state.col]}: periodo ${TABLE[state.row].period}, grupo ${GROUPS[state.col]}`}
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
