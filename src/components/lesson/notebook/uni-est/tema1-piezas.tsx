/** Dibujos que usan varias lecciones del Tema 1. */
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";

export function Ficha({ cx, cy, w, n, sub, color = CAL.f, tint = CAL.fTint, size = 18 }: { cx: number; cy: number; w: number; n: string; sub?: string; color?: string; tint?: string; size?: number }) {
  const h = sub ? 50 : 36;
  return (
    <g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={8} fill={tint} stroke={color} strokeWidth={1.6} />
      <T x={cx} y={sub ? cy - 2 : cy + 6} size={size} bold color={color}>{n}</T>
      {sub && <T x={cx} y={cy + 18} size={14}>{sub}</T>}
    </g>
  );
}

/** Recta horizontal con marcas enteras de `min` a `max`, cada `cada` unidades. */
export const escalaX = (min: number, max: number, x0 = 24, x1 = 456) => (v: number) => q(x0 + ((v - min) / (max - min)) * (x1 - x0));
export function EjeX({ y, X, min, max, cada = 1 }: { y: number; X: (v: number) => number; min: number; max: number; cada?: number }) {
  const marcas = Array.from({ length: Math.floor((max - min) / cada) + 1 }, (_, k) => min + k * cada);
  return (
    <g>
      <path d={`M ${X(min) - 8} ${y} H ${X(max) + 8}`} stroke={CAL.axis} strokeWidth={1.6} />
      {marcas.map((m) => (
        <g key={m}>
          <path d={`M ${X(m)} ${y} v 5`} stroke={CAL.axis} strokeWidth={1.4} />
          <T x={X(m)} y={y + 21} size={15} color={CAL.muted}>{String(m)}</T>
        </g>
      ))}
    </g>
  );
}

/** Puntos apilados sobre la recta: un punto por dato. */
export function Puntos({ y, X, datos, color = CAL.f, r = 9 }: { y: number; X: (v: number) => number; datos: readonly number[]; color?: string; r?: number }) {
  return (
    <g>
      {datos.map((d, k) => {
        const debajo = datos.slice(0, k).filter((x) => x === d).length;
        return <circle key={k} cx={X(d)} cy={y - r - 3 - debajo * (2 * r + 2)} r={r} fill={color} stroke="#fff" strokeWidth={1.5} />;
      })}
    </g>
  );
}

/** Marca bajo la recta que señala un valor. */
export function Senal({ x, y, n, color }: { x: number; y: number; n: string; color: string }) {
  return (
    <g>
      <path d={`M ${x} ${y} l -9 15 h 18 Z`} fill={color} />
      <T x={x} y={y + 34} size={17} bold color={color}>{n}</T>
    </g>
  );
}

/** Barras sobre categorías, con el valor encima. */
export function Barras({ x, base, paso, ancho, alto, datos, rotulos, color = CAL.f, tint = CAL.fTint, valores = true }: {
  x: number; base: number; paso: number; ancho: number; alto: number; datos: readonly number[]; rotulos?: readonly string[]; color?: string; tint?: string; valores?: boolean;
}) {
  const max = Math.max(...datos);
  return (
    <g>
      <path d={`M ${x - 6} ${base} H ${x + paso * datos.length}`} stroke={CAL.axis} strokeWidth={1.6} />
      {datos.map((v, k) => {
        const h = q((v / max) * alto);
        const cx = x + k * paso + paso / 2;
        return (
          <g key={k}>
            <rect x={cx - ancho / 2} y={base - h} width={ancho} height={h} fill={tint} stroke={color} strokeWidth={1.8} />
            {valores && <T x={cx} y={base - h - 6} size={15} bold color={color}>{String(v)}</T>}
            {rotulos && <T x={cx} y={base + 19} size={15} color={CAL.muted}>{rotulos[k]!}</T>}
          </g>
        );
      })}
    </g>
  );
}
