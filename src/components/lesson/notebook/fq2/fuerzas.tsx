"use client";

import { C } from "../kit";
import { hsub } from "../svg-sub";

/** Piezas comunes del tema 07 «Las fuerzas» de Física y Química 2.º ESO. */

export type ArrowLabelSide = "tip" | "above" | "below" | "left" | "right";

/** Flecha de fuerza de (x1, y1) a (x2, y2), con rótulo opcional posicionado sin solapes. */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = C.curve,
  label,
  width = 3,
  labelSide = "tip",
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  label?: string;
  width?: number;
  labelSide?: ArrowLabelSide;
  dashed?: boolean;
}) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const head = Math.min(12, len * 0.6);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  let lx = x2 + ux * 10 + (Math.abs(uy) > 0.7 ? 10 : 0);
  let ly = y2 + uy * 14 + (Math.abs(uy) > 0.7 ? 0 : -8);
  let anchor: "start" | "middle" | "end" = ux < -0.3 ? "end" : "start";

  if (labelSide === "above") {
    lx = mx;
    ly = Math.min(y1, y2) === y1 && Math.abs(y1 - y2) < 4 ? y1 - 11 : my - 12;
    anchor = "middle";
  } else if (labelSide === "below") {
    lx = mx;
    ly = Math.abs(y1 - y2) < 4 ? y1 + 18 : my + 18;
    anchor = "middle";
  } else if (labelSide === "left") {
    lx = Math.min(x1, x2) - 10;
    ly = my + 4;
    anchor = "end";
  } else if (labelSide === "right") {
    lx = Math.max(x1, x2) + 10;
    ly = my + 4;
    anchor = "start";
  }

  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "5 4" : undefined} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${bx - uy * head * 0.5},${by + ux * head * 0.5} L${bx + uy * head * 0.5},${by - ux * head * 0.5} z`} fill={color} />
      {label && (
        <text
          x={lx}
          y={ly}
          textAnchor={anchor}
          fontSize={13}
          fontWeight={600}
          fill={color}
          paintOrder="stroke"
          stroke="#fffef7"
          strokeWidth={4}
          strokeLinejoin="round"
        >
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

/** Bloque de madera sobre el suelo, centrado en x, con su cara de abajo en y. */
export function Block({ x, y, w = 80, h = 56, label }: { x: number; y: number; w?: number; h?: number; label?: string }) {
  const x0 = x - w / 2;
  const y0 = y - h;
  return (
    <g>
      <ellipse cx={x} cy={y + 2} rx={w * 0.48} ry={3} fill={`${C.ink}18`} />
      <rect x={x0} y={y0} width={w} height={h} rx={5} fill="#f4e3c6" stroke={C.ink} strokeWidth={1.7} />
      <rect x={x0 + 4} y={y0 + 4} width={w - 8} height={h - 8} rx={3} fill="none" stroke={`${C.secant}55`} strokeWidth={1} />
      <line x1={x0 + 8} x2={x0 + w - 8} y1={y0 + h * 0.34} y2={y0 + h * 0.34} stroke={`${C.secant}35`} strokeWidth={1} />
      <line x1={x0 + 8} x2={x0 + w - 8} y1={y0 + h * 0.68} y2={y0 + h * 0.68} stroke={`${C.secant}35`} strokeWidth={1} />
      {label && (
        <g>
          <rect x={x - Math.min(w * 0.42, label.length * 4.4 + 10)} y={y - h / 2 - 10} width={Math.min(w * 0.84, label.length * 8.8 + 20)} height={20} rx={5} fill="#fffef7" fillOpacity={0.85} />
          <text x={x} y={y - h / 2 + 4} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
            {hsub(label)}
          </text>
        </g>
      )}
    </g>
  );
}
