import { C } from "../kit";
import { num } from "../fq2/movimiento";

/** Termómetro vertical con el bulbo abajo en (x, y): la columna sube según t entre min y max. */
export function Thermometer({ x, y, t, min = 0, max = 100, height = 160, color = C.derivative, label }: { x: number; y: number; t: number; min?: number; max?: number; height?: number; color?: string; label?: string }) {
  const frac = Math.max(0, Math.min(1, (t - min) / (max - min)));
  const top = y - 12 - height;
  const level = y - 12 - frac * height;
  return (
    <g>
      <rect x={x - 6} y={top - 4} width={12} height={height + 10} rx={6} fill="#fffef7" stroke={C.ink} />
      <rect x={x - 3} y={level} width={6} height={y - 8 - level} fill={color} />
      <circle cx={x} cy={y} r={11} fill={color} stroke={C.ink} />
      <text x={x + 14} y={level + 4} fontSize={12} fill={color}>
        {`${num(t)} ${label ?? "°C"}`}
      </text>
    </g>
  );
}
