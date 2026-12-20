import { C } from "../kit";
import { num } from "../fq2/movimiento";

const r2 = (n: number) => Number(n.toFixed(2));

/** Termómetro vertical con el bulbo abajo en (x, y): la columna sube según t entre min y max. */
export function Thermometer({ x, y, t, min = 0, max = 100, height = 160, color = C.derivative, label }: { x: number; y: number; t: number; min?: number; max?: number; height?: number; color?: string; label?: string }) {
  const frac = Math.max(0, Math.min(1, (t - min) / (max - min)));
  const top = y - 12 - height;
  const level = r2(y - 12 - frac * height);
  return (
    <g pointerEvents="none">
      <rect x={x - 7} y={top - 5} width={14} height={height + 11} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {[0.25, 0.5, 0.75].map((f) => {
        const ty = r2(y - 12 - f * height);
        return <line key={f} x1={x - 6} x2={x - 1} y1={ty} y2={ty} stroke="#cfc6b3" strokeWidth={1.2} />;
      })}
      <rect x={x - 3} y={level} width={6} height={r2(y - 8 - level)} rx={3} fill={color} />
      <circle cx={x} cy={y} r={11.5} fill={color} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x - 3.5} cy={y - 3.5} r={2.8} fill="#fffef7" fillOpacity={0.55} />
      <rect x={x + 11} y={r2(level - 10)} width={58} height={20} rx={10} fill="#fffef7" stroke={color} strokeOpacity={0.45} strokeWidth={1.1} />
      <text x={x + 40} y={r2(level + 4)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={color}>
        {`${num(t)} ${label ?? "°C"}`}
      </text>
    </g>
  );
}
