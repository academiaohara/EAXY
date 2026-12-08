"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { C } from "../kit";

/** Contenido de un plato: `x` cajas (la incógnita) y `u` pesas de 1. */
export type Side = { x: number; u: number };
export type Eq = { l: Side; r: Side };

export type PanId = "l" | "r";
export type Piece = "x" | "u";

/** Quita una caja (`x`) o una pesa (`u`) de un plato. */
export function removePiece(e: Eq, side: PanId, piece: Piece): Eq {
  const s = e[side];
  if (s[piece] <= 0) return e;
  return { ...e, [side]: { ...s, [piece]: s[piece] - 1 } };
}

// Medidas del dibujo (marco 480 × 320, el mismo de `.nb-graph`).
const CX = 240,
  PIVOT_Y = 78,
  ARM = 165,
  HANG = 118,
  PAN_W = 74,
  SLOT = 17,
  ROW_SLOTS = 8,
  MAX_ANGLE = (8 * Math.PI) / 180;

const WOOD = "#986238",
  WOOD_DARK = "#4d3423",
  BEAM = "#274b62",
  BEAM_DARK = "#172e3c",
  BRASS = "#d7bd7e",
  BRASS_DARK = "#594328",
  COIN = "#e1b95f",
  COIN_DARK = "#715323";

type Placed = { piece: Piece; i: number; x: number; y: number };

/**
 * Coloca las piezas de un plato: las cajas apiladas a la izquierda y las pesas
 * a la derecha, cada grupo en filas que se apoyan en la de debajo. Si solo hay
 * un tipo de pieza, ocupa todo el plato.
 */
function layout(side: Side): Placed[] {
  const out: Placed[] = [];
  const both = side.x > 0 && side.u > 0;
  const stack = (piece: Piece, n: number, perRow: number, w: number, h: number, center: number) => {
    for (let i = 0; i < n; i++) {
      const row = Math.floor(i / perRow);
      const inRow = Math.min(perRow, n - row * perRow);
      const k = i % perRow;
      out.push({ piece, i, x: center + (k - (inRow - 1) / 2) * w, y: -h / 2 - row * (h + 2) });
    }
  };
  const half = (ROW_SLOTS * SLOT) / 4;
  stack("x", side.x, both ? 2 : 4, 2 * SLOT, 28, both ? -half : 0);
  stack("u", side.u, both ? 4 : ROW_SLOTS, SLOT, 16, both ? half : 0);
  return out;
}

/** Ángulo que sigue a `target` con un giro suave (o salta, con «reducir movimiento»). */
function useBeamAngle(target: number) {
  const reduced = useReducedMotion();
  const [angle, setAngle] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    if (reduced) {
      current.current = target;
      const f = requestAnimationFrame(() => setAngle(target));
      return () => cancelAnimationFrame(f);
    }
    const from = current.current;
    let start: number | null = null;
    let frame = 0;
    const step = (now: number) => {
      start ??= now;
      const t = Math.min(1, (now - start) / 650);
      const v = from + (target - from) * (1 - (1 - t) ** 3);
      current.current = v;
      setAngle(v);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, reduced]);
  return angle;
}

function BoxPiece({ x, y, label, color }: { x: number; y: number; label: string; color: string }) {
  return (
    <g>
      <rect x={x - 14} y={y - 14} width={28} height={28} rx={4} fill={`${color}cc`} stroke={color} strokeWidth={2} />
      <path d={`M${x - 9} ${y - 9} H${x + 9}`} stroke="#ffffff88" strokeWidth={1.6} />
      <text x={x} y={y + 5.5} textAnchor="middle" fontSize={label.length > 2 ? 11 : 15} fontWeight={700} fill="#fffaf0" fontFamily="Georgia, serif">
        {label}
      </text>
    </g>
  );
}

function CoinPiece({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={8} fill={COIN} stroke={COIN_DARK} strokeWidth={1.8} />
      <ellipse cx={x - 2.5} cy={y - 2.5} rx={2.6} ry={2} fill="#fff0bd" opacity={0.85} />
    </g>
  );
}

type Drag = { side: PanId; piece: Piece; i: number; x: number; y: number; moved: boolean; sx: number; sy: number };

/**
 * Balanza de platos con brazo que gira y platos que cuelgan siempre
 * horizontales. `tilt` entre −1 y 1: positivo baja el plato derecho.
 *
 * Con `onPiece`, cada caja y cada pesa se puede quitar pulsándola o
 * arrastrándola fuera de su plato (también con Intro o espacio).
 */
export function Scale({
  eq,
  tilt,
  label = "x",
  boxColor = C.point,
  onPiece,
}: {
  eq: Eq;
  tilt: number;
  label?: string;
  boxColor?: string;
  /** Solo por compatibilidad: el dibujo ocupa siempre el marco 480 × 320. */
  width?: number;
  onPiece?: (side: PanId, piece: Piece) => void;
}) {
  const angle = useBeamAngle(Math.max(-1, Math.min(1, tilt)) * MAX_ANGLE);
  const [drag, setDrag] = useState<Drag | null>(null);
  const r2 = (v: number) => Math.round(v * 100) / 100;
  const end = (side: PanId) => {
    const k = side === "l" ? -1 : 1;
    return { x: r2(CX + k * ARM * Math.cos(angle)), y: r2(PIVOT_Y + k * ARM * Math.sin(angle)) };
  };
  const pan = (side: PanId) => ({ x: CX + (side === "l" ? -1 : 1) * ARM, y: r2(end(side).y + HANG) });
  const level = Math.abs(tilt) < 1e-9;

  const toSvg = (ev: React.PointerEvent<SVGGElement>) => {
    const svg = ev.currentTarget.ownerSVGElement;
    const m = svg?.getScreenCTM?.();
    if (!svg || !m) return { x: 0, y: 0 };
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };
  const insidePan = (side: PanId, p: { x: number; y: number }) => {
    const c = pan(side);
    return Math.abs(p.x - c.x) < PAN_W + 10 && p.y > c.y - 110 && p.y < c.y + 24;
  };

  const renderPan = (side: PanId) => {
    const a = end(side);
    const c = pan(side);
    const sideName = side === "l" ? "izquierdo" : "derecho";
    return (
      <g key={side}>
        <path
          d={`M${a.x} ${a.y} L${c.x - PAN_W + 6} ${c.y} M${a.x} ${a.y} L${c.x + PAN_W - 6} ${c.y}`}
          fill="none"
          stroke="#72592f"
          strokeWidth={1.6}
          strokeDasharray="3 3"
        />
        <circle cx={a.x} cy={a.y} r={4} fill="#c9a35d" stroke={BRASS_DARK} strokeWidth={1.5} />
        <path
          d={`M${c.x - PAN_W} ${c.y} H${c.x + PAN_W} L${c.x + PAN_W - 7} ${c.y + 10} H${c.x - PAN_W + 7} Z`}
          fill={BRASS}
          stroke={BRASS_DARK}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d={`M${c.x - PAN_W + 4} ${c.y + 1} H${c.x + PAN_W - 4}`} stroke="#f6e4b3" strokeWidth={1.6} strokeLinecap="round" />
        {layout(eq[side]).map((it) => {
          const lifted = drag?.moved && drag.side === side && drag.piece === it.piece && drag.i === it.i;
          const x = c.x + it.x,
            y = c.y + it.y;
          const body = it.piece === "x" ? <BoxPiece x={x} y={y} label={label} color={boxColor} /> : <CoinPiece x={x} y={y} />;
          if (!onPiece) return <g key={`${it.piece}${it.i}`}>{body}</g>;
          const name = it.piece === "x" ? "una caja" : "una pesa";
          return (
            <g
              key={`${it.piece}${it.i}`}
              role="button"
              tabIndex={0}
              aria-label={`Quitar ${name} del plato ${sideName}`}
              style={{ cursor: "grab", touchAction: "none", opacity: lifted ? 0.25 : 1 }}
              onPointerDown={(ev) => {
                ev.preventDefault();
                ev.currentTarget.setPointerCapture?.(ev.pointerId);
                const p = toSvg(ev);
                setDrag({ side, piece: it.piece, i: it.i, x: p.x, y: p.y, sx: p.x, sy: p.y, moved: false });
              }}
              onPointerMove={(ev) => {
                if (!drag) return;
                const p = toSvg(ev);
                setDrag({ ...drag, x: p.x, y: p.y, moved: drag.moved || Math.hypot(p.x - drag.sx, p.y - drag.sy) > 6 });
              }}
              onPointerUp={(ev) => {
                if (!drag) return;
                const p = toSvg(ev);
                // Un toque, o soltarla fuera de su plato, la quita. Si vuelve al plato, se queda.
                if (!drag.moved || !insidePan(side, p)) onPiece(side, it.piece);
                setDrag(null);
              }}
              onPointerCancel={() => setDrag(null)}
              onKeyDown={(ev) => {
                if (ev.key === "Enter" || ev.key === " ") {
                  ev.preventDefault();
                  onPiece(side, it.piece);
                }
              }}
            >
              {body}
              <circle cx={x} cy={y} r={it.piece === "x" ? 18 : 11} fill="transparent" />
            </g>
          );
        })}
      </g>
    );
  };

  const deg = (angle * 180) / Math.PI;
  return (
    <g>
      {/* Pie y columna de madera */}
      <ellipse cx={CX} cy={302} rx={120} ry={7} fill="#6a5435" opacity={0.08} />
      <path d={`M${CX - 11} ${PIVOT_Y + 14} H${CX + 11} L${CX + 24} 282 H${CX - 24} Z`} fill={WOOD} stroke={WOOD_DARK} strokeWidth={2.2} />
      <path d={`M${CX - 15} 150 H${CX + 15} M${CX - 19} 230 H${CX + 19}`} stroke="#d7a365" strokeOpacity={0.7} strokeWidth={1.6} />
      <path d={`M${CX - 70} 296 Q${CX} 278 ${CX + 70} 296 L${CX + 84} 304 Q${CX} 314 ${CX - 84} 304 Z`} fill="#87542f" stroke={WOOD_DARK} strokeWidth={2.2} />
      {renderPan("l")}
      {renderPan("r")}
      {/* Brazo que gira sobre el eje */}
      <g transform={`rotate(${r2(deg)} ${CX} ${PIVOT_Y})`}>
        <path
          d={`M${CX - ARM - 12} ${PIVOT_Y - 6} Q${CX - ARM} ${PIVOT_Y - 12} ${CX - ARM + 18} ${PIVOT_Y - 11} H${CX + ARM - 18} Q${CX + ARM} ${PIVOT_Y - 12} ${CX + ARM + 12} ${PIVOT_Y - 6} L${CX + ARM + 8} ${PIVOT_Y + 8} H${CX - ARM - 8} Z`}
          fill={BEAM}
          stroke={BEAM_DARK}
          strokeWidth={2.4}
        />
        <path d={`M${CX - ARM} ${PIVOT_Y - 6} H${CX + ARM}`} stroke="#7fa2a8" strokeWidth={1.6} />
      </g>
      <circle cx={CX} cy={PIVOT_Y} r={11} fill="#c99b4e" stroke={BRASS_DARK} strokeWidth={2.2} />
      <circle cx={CX} cy={PIVOT_Y} r={5} fill="#f2d58b" stroke="#705327" strokeWidth={1.6} />
      {/* Fiel: verde cuando la balanza está equilibrada */}
      <path
        d={`M${CX} ${PIVOT_Y} L${r2(CX + Math.sin(angle) * 26)} ${r2(PIVOT_Y + Math.cos(angle) * 26)}`}
        stroke={level ? C.tangent : C.secant}
        strokeWidth={3}
        strokeLinecap="round"
      />
      {/* Pieza que sigue al puntero */}
      {drag && drag.moved && (
        <g pointerEvents="none" opacity={0.92}>
          {drag.piece === "x" ? <BoxPiece x={drag.x} y={drag.y} label={label} color={boxColor} /> : <CoinPiece x={drag.x} y={drag.y} />}
        </g>
      )}
    </g>
  );
}

/** Inclinación de la balanza si cada caja pesa `x`. */
export const tiltFor = (eq: Eq, x: number) => {
  const l = eq.l.x * x + eq.l.u,
    r = eq.r.x * x + eq.r.u;
  return Math.max(-1, Math.min(1, (r - l) / 6));
};

/** Escribe un lado como expresión: 2x + 3. */
export const sideText = (s: Side) => {
  const parts: string[] = [];
  if (s.x) parts.push(s.x === 1 ? "x" : `${s.x}x`);
  if (s.u || !s.x) parts.push(String(s.u));
  return parts.join(" + ");
};
export const eqText = (e: Eq) => `${sideText(e.l)} = ${sideText(e.r)}`;

export type Op = "cube" | "box" | "divide";

/**
 * Aplica la misma operación a los dos platos. Devuelve la nueva balanza o un
 * mensaje si la operación no se puede hacer.
 */
export function applyOp(e: Eq, op: Op): { eq: Eq } | { error: string } {
  if (op === "cube") {
    if (!e.l.u || !e.r.u) return { error: "Para quitar una pesa de cada plato, los dos tienen que tener pesas." };
    return { eq: { l: { ...e.l, u: e.l.u - 1 }, r: { ...e.r, u: e.r.u - 1 } } };
  }
  if (op === "box") {
    if (!e.l.x || !e.r.x) return { error: "Para quitar una caja de cada plato, los dos tienen que tener cajas." };
    return { eq: { l: { ...e.l, x: e.l.x - 1 }, r: { ...e.r, x: e.r.x - 1 } } };
  }
  const k = e.l.x || e.r.x;
  if (e.l.x && e.r.x) return { error: "Hay cajas en los dos platos: primero quita cajas de los dos." };
  if (k < 2) return { error: "Ya hay una sola caja: no hace falta repartir." };
  const all = [e.l.x, e.l.u, e.r.x, e.r.u];
  if (all.some((v) => v % k !== 0))
    return { error: `No se puede repartir en ${k} grupos iguales: alguna cantidad no es múltiplo de ${k}. Quita antes las pesas que sobran junto a las cajas.` };
  return { eq: { l: { x: e.l.x / k, u: e.l.u / k }, r: { x: e.r.x / k, u: e.r.u / k } } };
}

/** La x queda sola en un plato: devuelve su valor, o null. */
export function solvedValue(e: Eq) {
  if (e.l.x === 1 && e.l.u === 0 && e.r.x === 0) return e.r.u;
  if (e.r.x === 1 && e.r.u === 0 && e.l.x === 0) return e.l.u;
  return null;
}
