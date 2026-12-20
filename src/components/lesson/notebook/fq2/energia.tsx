"use client";

import { C } from "../kit";
import { hsub } from "../svg-sub";
import { num } from "./movimiento";

/** Piezas comunes del tema 08 «La energía» de Física y Química 2.º ESO. */

/** Barra vertical de energía con la base en (x, y): alto proporcional a `value` sobre `max`. */
export function EnergyBar({
  x,
  y,
  value,
  max,
  label,
  unit = "J",
  color = C.curve,
  height = 160,
  width = 40,
}: {
  x: number;
  y: number;
  value: number;
  max: number;
  label: string;
  unit?: string;
  color?: string;
  height?: number;
  width?: number;
}) {
  const h = (Math.max(0, Math.min(value, max)) / max) * height;
  const x0 = x - width / 2;
  return (
    <g>
      <rect x={x0} y={y - height} width={width} height={height} rx={4} fill="#fffef7" stroke={C.muted} strokeDasharray="3 3" strokeOpacity={0.75} />
      <line x1={x0 + 3} x2={x0 + width - 3} y1={y - height / 2} y2={y - height / 2} stroke={C.muted} strokeOpacity={0.35} strokeDasharray="2 3" />
      {h > 0 && (
        <rect x={x0} y={y - h} width={width} height={h} rx={3} fill={`${color}44`} stroke={color} strokeWidth={1.7} />
      )}
      <line x1={x0 - 4} x2={x0 + width + 4} y1={y} y2={y} stroke={C.ink} strokeWidth={1.3} />
      <text
        x={x}
        y={y - h - 8}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={color}
        paintOrder="stroke"
        stroke="#fffef7"
        strokeWidth={4}
        strokeLinejoin="round"
      >
        {`${num(value)} ${unit}`}
      </text>
      <text x={x} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}

/** Pelota opaca sombreada centrada en (x, y) sin usar IDs globales de SVG. */
export function Ball({ x, y, r = 12, color = C.secant }: { x: number; y: number; r?: number; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fffef7" />
      <circle cx={x} cy={y} r={r} fill={`${color}55`} stroke={color} strokeWidth={1.8} />
      <circle cx={x - r * 0.3} cy={y - r * 0.32} r={Math.max(2.2, r * 0.25)} fill="#fffef7" fillOpacity={0.75} />
    </g>
  );
}

/** Vaso de precipitados graduado con borde superior en (x, y - 104) y base en (x, y). */
export function Beaker({ x, y, fill, color, label }: { x: number; y: number; fill: number; color: string; label: string }) {
  const w = 82;
  const h = 100;
  const level = Math.max(0.05, Math.min(1, fill)) * (h - 12);
  const topY = y - h;
  const liqY = y - level;
  return (
    <g>
      {/* Fondo de vidrio */}
      <rect x={x - w / 2} y={topY} width={w} height={h} rx={3} fill="#fffef7" fillOpacity={0.75} />
      {/* Líquido + menisco */}
      {fill > 0 && (
        <g>
          <rect x={x - w / 2 + 1} y={liqY} width={w - 2} height={level - 1} fill={`${color}38`} />
          <ellipse cx={x} cy={liqY} rx={w / 2 - 1} ry={3.5} fill={`${color}55`} stroke={color} strokeWidth={1} />
        </g>
      )}
      {/* Marcas de graduación */}
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={x - w / 2} x2={x - w / 2 + (f === 0.5 ? 11 : 7)} y1={y - f * (h - 10)} y2={y - f * (h - 10)} stroke={C.muted} strokeWidth={1.2} />
      ))}
      {/* Contorno del vaso con borde superior */}
      <path d={`M${x - w / 2 - 4},${topY} h4 V${y - 2} q0,4 4,4 H${x + w / 2 - 4} q4,0 4,-4 V${topY} h4`} fill="none" stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <text x={x} y={y + 20} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={color}>
        {hsub(label)}
      </text>
    </g>
  );
}

/** Una pieza por dosis o paquete de energía. Conserva la selección de los cuadernos antiguos. */
export function restorePieces(raw: unknown, count: number, selected: number) {
  if (Array.isArray(raw) && raw.length === count && raw.every(v => typeof v === "boolean") &&
      raw.filter(Boolean).length === selected) return raw as boolean[];
  return Array.from({ length: count }, (_, i) => i < selected);
}

export function PieceTray({ pieces, onChange, water = false }: {
  pieces: boolean[];
  onChange: (pieces: boolean[]) => void;
  water?: boolean;
}) {
  return (
    <g data-notebook-interactive="true">
      {pieces.map((active, i) => {
        const color = active ? C.curve : water ? C.muted : C.derivative;
        const toggle = () => onChange(pieces.map((v, j) => i === j ? !v : v));
        const label = water ? `Dosis ${i + 1} de 50 g` : `Paquete ${i + 1} de 25 J para energía útil`;
        return (
          <g key={i} role="button" aria-label={label} aria-pressed={active} tabIndex={0}
            transform={water ? `translate(${42 + i * 44} 284)` : `translate(${46 + i % 10 * 43} ${259 + Math.floor(i / 10) * 34})`}
            style={{ cursor: "pointer" }} onClick={toggle}
            onKeyDown={e => {
              if (e.key !== "Enter" && e.key !== " ") return;
              e.stopPropagation();
              e.preventDefault();
              if (!e.repeat) toggle();
            }}>
            <rect x={-19} y={water ? -21 : -14} width={38} height={water ? 42 : 28} rx={7}
              fill={active ? "#e1f3ff" : water ? "#fff" : "#ffede2"} stroke={color} strokeWidth={1.5} />
            {water ? (
              <path d="M0 -13 Q-17 7 0 11 Q17 7 0 -13 Z" fill={active ? color : "white"} stroke={color} strokeWidth={1.5} />
            ) : active ? (
              <path d="M2 -10 L-7 2 H-1 L-3 10 L7 -2 H1 Z" fill={color} />
            ) : (
              <path d="M-7 7 q5 -6 0 -9 l1 -5 M0 7 q5 -6 0 -9 l1 -5 M7 7 q5 -6 0 -9 l1 -5" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
            )}
          </g>
        );
      })}
    </g>
  );
}
