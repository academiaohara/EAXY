"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 03 Sustancias puras y mezclas · 1. Sustancias puras y mezclas. */

/** Reto: dos átomos de oxígeno fijos y cuatro de hidrógeno que se arrastran para formar agua. */
export const OXYGENS: [number, number][] = [
  [150, 170],
  [330, 170],
];
const H_START: [number, number][] = [
  [70, 70],
  [200, 60],
  [300, 280],
  [420, 70],
];
const BOND = 48;

type State = { h: [number, number][]; checked: boolean };
const INITIAL: State = { h: H_START, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok =
    Array.isArray(s.h) &&
    s.h.length === 4 &&
    s.h.every((p) => Array.isArray(p) && p.length === 2 && p.every((v) => typeof v === "number" && Number.isFinite(v)));
  return { h: ok ? (s.h as [number, number][]).map(([x, y]) => [Math.max(20, Math.min(460, x)), Math.max(20, Math.min(300, y))] as [number, number]) : H_START, checked: s.checked === true };
};

/** Cuántos hidrógenos tiene pegados cada oxígeno. */
export function bonds(h: [number, number][]) {
  return OXYGENS.map(([ox, oy]) => h.filter(([x, y]) => Math.hypot(x - ox, y - oy) <= BOND).length);
}

export function checkWater(h: [number, number][]) {
  const b = bonds(h);
  if (b[0] === 2 && b[1] === 2) return { ok: true, message: "Conseguido: dos moléculas de H₂O. Cada oxígeno lleva siempre dos hidrógenos: proporción fija, como en todo compuesto." };
  const k = b.findIndex((n) => n !== 2);
  const n = b[k]!;
  return { ok: false, message: `El oxígeno ${k === 0 ? "de la izquierda" : "de la derecha"} tiene ${n} hidrógeno${n === 1 ? "" : "s"} pegado${n === 1 ? "" : "s"}; en el agua cada oxígeno lleva dos.` };
}

/** Caja con partículas: átomos sueltos, moléculas iguales o mezcla. */
function Caja({ x, kind, label, on }: { x: number; kind: "elemento" | "compuesto" | "mezcla"; label: string; on: boolean }) {
  const cells: [number, number][] = [
    [0.2, 0.25],
    [0.6, 0.2],
    [0.35, 0.55],
    [0.75, 0.55],
    [0.25, 0.82],
    [0.65, 0.85],
  ];
  return (
    <g opacity={on ? 1 : 0.2}>
      <rect x={x} y={70} width={130} height={170} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {cells.map(([fx, fy], i) => {
        const cx = x + fx * 130,
          cy = 70 + fy * 170;
        if (kind === "elemento")
          return (
            <g key={i}>
              <circle cx={cx - 8} cy={cy} r={9} fill={C.derivative} />
              <circle cx={cx + 8} cy={cy} r={9} fill={C.derivative} />
            </g>
          );
        if (kind === "compuesto")
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={11} fill={C.derivative} />
              <circle cx={cx - 12} cy={cy + 9} r={6} fill={C.curve} />
              <circle cx={cx + 12} cy={cy + 9} r={6} fill={C.curve} />
            </g>
          );
        return i % 2 ? (
          <g key={i}>
            <circle cx={cx - 8} cy={cy} r={9} fill={C.derivative} />
            <circle cx={cx + 8} cy={cy} r={9} fill={C.derivative} />
          </g>
        ) : (
          <g key={i}>
            <circle cx={cx} cy={cy} r={11} fill={C.tangent} />
            <circle cx={cx - 12} cy={cy + 9} r={6} fill={C.curve} />
            <circle cx={cx + 12} cy={cy + 9} r={6} fill={C.curve} />
          </g>
        );
      })}
      <text x={x + 65} y={266} textAnchor="middle" fontSize={14} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

export default function L11Clasificar() {
  const [state, setState] = useNotebookState("fq2-11", INITIAL, validate);
  const result = state.checked ? checkWater(state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Clasificar la materia",
      beats: 3,
      tutor: {
        say: ["La materia se clasifica en sustancias puras y mezclas."],
        doubts: [{ id: "agua", label: "¿El agua del grifo es pura?", message: "No: lleva sales y gases disueltos. Es una mezcla homogénea; el agua pura es solo H₂O." }],
      },
    },
    {
      title: "Elementos y compuestos",
      beats: 2,
      tutor: {
        say: ["Las sustancias puras pueden ser elementos o compuestos."],
        doubts: [{ id: "separar", label: "¿Un compuesto se separa filtrando?", message: "No: sus elementos están unidos químicamente. Solo se separan con una reacción química." }],
      },
    },
    {
      title: "Las mezclas",
      beats: 2,
      tutor: {
        say: ["En una mezcla, cada sustancia conserva sus propiedades y se puede separar por métodos físicos."],
        doubts: [{ id: "proporcion", label: "¿Una mezcla tiene proporción fija?", message: "No: puedes echar más o menos sal en el agua. En un compuesto, la proporción es siempre la misma." }],
      },
    },
    {
      title: "Forma agua",
      done: result?.ok === true,
      tutor: {
        say: ["Une los hidrógenos a los oxígenos para formar moléculas de agua, H₂O."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "H₂O: un oxígeno y dos hidrógenos. Lleva dos puntos azules junto a cada bola roja." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-11" title="Sustancias puras y mezclas" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const node = (x: number, y: number, t: string, k: number, color = C.curve) => (
            <g opacity={beat >= k ? 1 : 0.2}>
              <rect x={x - 70} y={y - 18} width={140} height={36} rx={18} fill="#fffef7" stroke={color} strokeWidth={2} />
              <text x={x} y={y + 6} textAnchor="middle" fontSize={14} fill={color}>
                {t}
              </text>
            </g>
          );
          const edge = (x1: number, y1: number, x2: number, y2: number, k: number) => (
            <line x1={x1} y1={y1 + 18} x2={x2} y2={y2 - 18} stroke={C.muted} strokeWidth={1.6} opacity={beat >= k ? 1 : 0.2} />
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · un esquema">Clasificar la materia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una <strong>sustancia pura</strong> tiene composición fija y propiedades fijas. Una <strong>mezcla</strong> tiene varias sustancias en cualquier proporción.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las sustancias puras pueden ser <strong>elementos</strong> o <strong>compuestos</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Las mezclas pueden ser <strong>homogéneas</strong>, en las que no se distinguen los componentes, o <strong>heterogéneas</strong>, en las que sí.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema de clasificación de la materia">
                    {node(240, 40, "materia", 0, C.ink)}
                    {edge(240, 40, 125, 130, 0)}
                    {edge(240, 40, 355, 130, 0)}
                    {node(125, 130, "sustancias puras", 0)}
                    {node(355, 130, "mezclas", 0, C.secant)}
                    {edge(125, 130, 80, 230, 1)}
                    {edge(125, 130, 180, 270, 1)}
                    {node(80, 230, "elementos", 1)}
                    {node(180, 270, "compuestos", 1)}
                    {edge(355, 130, 300, 230, 2)}
                    {edge(355, 130, 400, 270, 2)}
                    {node(300, 230, "homogéneas", 2, C.secant)}
                    {node(400, 270, "heterogéneas", 2, C.secant)}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · un tipo de átomo o varios unidos">Elementos y compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Elemento:</strong> un solo tipo de átomo, como el oxígeno, el hierro o el oro. No se descompone en otras sustancias.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Compuesto:</strong> átomos de varios elementos unidos en <strong>proporción fija</strong>. El agua siempre tiene dos hidrógenos por cada oxígeno.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de un elemento y de un compuesto">
                    <Caja x={60} kind="elemento" label="oxígeno (elemento)" on={beat >= 0} />
                    <Caja x={290} kind="compuesto" label="agua (compuesto)" on={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sustancias juntas, no unidas">Las mezclas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una mezcla hay partículas de varias sustancias, juntas pero sin unirse. Cada una conserva sus propiedades.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El aire es una mezcla homogénea: no se distinguen sus gases. El granito es heterogénea: se ven sus granos.</p>
                    <Note tone="blue">Las mezclas se separan por métodos físicos, sin reacciones químicas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partículas de una mezcla de dos sustancias">
                    <Caja x={175} kind="mezcla" label="mezcla" on />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const b = bonds(state.h);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Forma agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay dos átomos de oxígeno y cuatro de hidrógeno. Forma moléculas de agua.</p>
                <p className="nb-caption">Arrastra los hidrógenos (puntos azules) hasta pegarlos a los oxígenos (bolas rojas).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: unir hidrógenos y oxígenos">
                  {OXYGENS.map(([ox, oy], i) => (
                    <g key={i}>
                      <circle cx={ox} cy={oy} r={BOND} fill="none" stroke={C.muted} strokeDasharray="4 4" opacity={0.5} />
                      <circle cx={ox} cy={oy} r={22} fill={solved ? C.tangent : C.derivative} />
                      <text x={ox} y={oy + 6} textAnchor="middle" fontSize={16} fill="#fffef7">
                        O
                      </text>
                      <text x={ox} y={oy + 80} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {`${b[i]} H`}
                      </text>
                    </g>
                  ))}
                  {state.h.map(([hx, hy], i) => (
                    <g key={i}>
                      <circle cx={hx} cy={hy} r={13} fill={`${C.curve}33`} stroke={C.curve} pointerEvents="none" />
                      <DraggablePoint
                        x={hx}
                        y={hy}
                        label={`Hidrógeno ${i + 1}`}
                        color={C.curve}
                        step={10}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            h: s.h.map((p, k) => (k === i ? [Math.max(20, Math.min(460, mx)), Math.max(20, Math.min(300, my))] : p)) as [number, number][],
                            checked: false,
                          }))
                        }
                      />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
