"use client";

import type { KeyboardEvent, PointerEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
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

const OXYGEN_FILL = "#d0482f";
const OXYGEN_STROKE = "#8f2918";
const HYDROGEN_STROKE = "#123a7a";

/** Átomo esférico con sombra suave, brillo especular y símbolo opcional. */
function AtomBall({
  x,
  y,
  r,
  fill,
  stroke,
  symbol,
  fontSize = 15,
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
  stroke: string;
  symbol?: string;
  fontSize?: number;
}) {
  return (
    <g pointerEvents="none">
      <circle cx={x + 1.5} cy={y + 2.5} r={r} fill="#000" opacity={0.14} />
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.3} />
      <circle cx={x - r * 0.34} cy={y - r * 0.34} r={r * 0.3} fill="#fff" opacity={0.4} />
      {symbol && (
        <text x={x} y={y + fontSize * 0.34} textAnchor="middle" fontSize={fontSize} fontWeight={600} fill="#fffef7">
          {symbol}
        </text>
      )}
    </g>
  );
}

/** Varilla de enlace covalente entre dos átomos. */
function BondStick({
  x1,
  y1,
  x2,
  y2,
  color = "#6b5a45",
  width = 4.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  width?: number;
}) {
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#000" strokeOpacity={0.14} strokeWidth={width + 2} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round" />
    </g>
  );
}

/** Átomo de hidrógeno arrastrable con puntero o flechas del teclado. */
function DraggableAtom({
  x,
  y,
  label,
  step = 10,
  onMove,
  bonded,
}: {
  x: number;
  y: number;
  label: string;
  step?: number;
  onMove: (x: number, y: number) => void;
  bonded: boolean;
}) {
  const move = (event: PointerEvent<SVGGElement>) => {
    const svg = event.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix.inverse());
    onMove(local.x, local.y);
  };
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      className="nb-drag-point"
      data-notebook-interactive="true"
      style={{ cursor: "grab", touchAction: "none" }}
      onPointerDown={(event) => {
        event.preventDefault();
        event.stopPropagation();
        event.currentTarget.focus();
        event.currentTarget.setPointerCapture?.(event.pointerId);
        move(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
          event.preventDefault();
          move(event);
        }
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture?.(event.pointerId))
          event.currentTarget.releasePointerCapture?.(event.pointerId);
      }}
      onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        event.stopPropagation();
        const amount = step * (event.shiftKey ? 10 : 1);
        onMove(
          x + (event.key === "ArrowRight" ? amount : event.key === "ArrowLeft" ? -amount : 0),
          y + (event.key === "ArrowDown" ? amount : event.key === "ArrowUp" ? -amount : 0),
        );
      }}
    >
      <circle cx={x} cy={y} r={22} fill="transparent" />
      <circle
        className="nb-point-ring"
        cx={x}
        cy={y}
        r={18}
        fill="none"
        stroke={bonded ? C.tangent : C.curve}
        strokeOpacity={0.28}
        strokeWidth={2}
      />
      <AtomBall x={x} y={y} r={14} fill={C.curve} stroke={HYDROGEN_STROKE} symbol="H" fontSize={13} />
    </g>
  );
}

/** Caja con partículas: moléculas de O₂, moléculas de H₂O o mezcla. */
function Caja({ x, kind, label, sub, on }: { x: number; kind: "elemento" | "compuesto" | "mezcla"; label: string; sub?: string; on: boolean }) {
  const cells: [number, number][] = [
    [0.24, 0.22],
    [0.72, 0.2],
    [0.28, 0.52],
    [0.74, 0.54],
    [0.26, 0.82],
    [0.72, 0.82],
  ];
  return (
    <g opacity={on ? 1 : 0.2}>
      <rect x={x} y={70} width={130} height={170} rx={8} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {cells.map(([fx, fy], i) => {
        const cx = x + fx * 130,
          cy = 70 + fy * 170;
        if (kind === "elemento" || (kind === "mezcla" && i % 2 === 1)) {
          return (
            <g key={i}>
              <BondStick x1={cx - 9} y1={cy} x2={cx + 9} y2={cy} width={3.2} />
              <AtomBall x={cx - 9} y={cy} r={8.5} fill={OXYGEN_FILL} stroke={OXYGEN_STROKE} />
              <AtomBall x={cx + 9} y={cy} r={8.5} fill={OXYGEN_FILL} stroke={OXYGEN_STROKE} />
            </g>
          );
        }
        const centerFill = kind === "compuesto" ? OXYGEN_FILL : C.tangent;
        const centerStroke = kind === "compuesto" ? OXYGEN_STROKE : "#0e542a";
        return (
          <g key={i}>
            <BondStick x1={cx} y1={cy - 2} x2={cx - 11} y2={cy + 8} width={2.8} />
            <BondStick x1={cx} y1={cy - 2} x2={cx + 11} y2={cy + 8} width={2.8} />
            <AtomBall x={cx} y={cy - 2} r={10} fill={centerFill} stroke={centerStroke} />
            <AtomBall x={cx - 11} y={cy + 8} r={6} fill={C.curve} stroke={HYDROGEN_STROKE} />
            <AtomBall x={cx + 11} y={cy + 8} r={6} fill={C.curve} stroke={HYDROGEN_STROKE} />
          </g>
        );
      })}
      <text x={x + 65} y={264} textAnchor="middle" fontSize={14} fill={C.ink}>
        {label}
      </text>
      {sub && (
        <text x={x + 65} y={284} textAnchor="middle" fontSize={13} fill={C.muted}>
          {hsub(sub)}
        </text>
      )}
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
        doubts: [{ id: "pista", label: "Dame una pista", message: "H₂O: un oxígeno y dos hidrógenos. Lleva dos bolas azules junto a cada bola roja." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-11" title="Sustancias puras y mezclas" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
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
              <PageHeading eyebrow="Explicar; un esquema">Clasificar la materia</PageHeading>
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
              <PageHeading eyebrow="Explicar; un tipo de átomo o varios unidos">Elementos y compuestos</PageHeading>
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
                    <Caja x={60} kind="elemento" label="oxígeno (elemento)" sub="O₂" on={beat >= 0} />
                    <Caja x={290} kind="compuesto" label="agua (compuesto)" sub="H₂O" on={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sustancias juntas, no unidas">Las mezclas</PageHeading>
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
        const b = bonds(state.h);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Forma agua</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay dos átomos de oxígeno y cuatro de hidrógeno. Forma moléculas de agua.</p>
                <p className="nb-caption">Acerca los hidrógenos azules a los oxígenos rojos. Puedes arrastrarlos o seleccionarlos con Tab y moverlos con las flechas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: unir hidrógenos y oxígenos">
                  {OXYGENS.map(([ox, oy], i) => {
                    const complete = b[i] === 2;
                    return (
                      <circle
                        key={`halo-${i}`}
                        cx={ox}
                        cy={oy}
                        r={BOND}
                        fill={complete ? `${C.tangent}0c` : "none"}
                        stroke={complete ? C.tangent : C.muted}
                        strokeWidth={complete ? 1.8 : 1.2}
                        strokeDasharray="4 4"
                        opacity={complete ? 1 : 0.55}
                        pointerEvents="none"
                      />
                    );
                  })}
                  {state.h.map(([hx, hy], hi) => {
                    const oi = OXYGENS.findIndex(([ox, oy]) => Math.hypot(hx - ox, hy - oy) <= BOND);
                    if (oi === -1) return null;
                    const [ox, oy] = OXYGENS[oi]!;
                    return <BondStick key={`bond-${hi}`} x1={ox} y1={oy} x2={hx} y2={hy} color={b[oi] === 2 ? C.tangent : "#6b5a45"} />;
                  })}
                  {OXYGENS.map(([ox, oy], i) => {
                    const n = b[i]!;
                    const statusText =
                      n === 2
                        ? "H₂O ✓"
                        : n === 0
                          ? "O (faltan 2 H)"
                          : n === 1
                            ? "OH (falta 1 H)"
                            : `O + ${n} H (sobra${n - 2 === 1 ? "" : "n"} ${n - 2})`;
                    const statusColor = n === 2 ? C.tangent : n === 0 ? C.muted : n === 1 ? C.secant : C.derivative;
                    return (
                      <g key={`ox-${i}`} pointerEvents="none">
                        <AtomBall x={ox} y={oy} r={22} fill={OXYGEN_FILL} stroke={OXYGEN_STROKE} symbol="O" fontSize={18} />
                        <text x={ox} y={oy + 76} textAnchor="middle" fontSize={n === 2 ? 16 : 13} fontWeight={n === 2 ? 600 : 400} fill={statusColor}>
                          {hsub(statusText)}
                        </text>
                      </g>
                    );
                  })}
                  {state.h.map(([hx, hy], i) => {
                    const bonded = OXYGENS.some(([ox, oy]) => Math.hypot(hx - ox, hy - oy) <= BOND);
                    return (
                      <DraggableAtom
                        key={`h-${i}`}
                        x={hx}
                        y={hy}
                        bonded={bonded}
                        label={`Hidrógeno ${i + 1}`}
                        step={10}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            h: s.h.map((p, k) => (k === i ? [Math.max(20, Math.min(460, mx)), Math.max(20, Math.min(300, my))] : p)) as [number, number][],
                            checked: false,
                          }))
                        }
                      />
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
