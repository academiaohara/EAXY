import type { ReactNode } from "react";
import { TPAL } from "../../tec1/dibujo-tec";
import { P, R } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";

/** Lienzo de las figuras, con el degradado del acero (`url(#<id>-ac)`), que da volumen a barras y piezas. */
export function Dibujo({ id, label, h = 260, children }: { id: string; label: string; h?: number; children: ReactNode }) {
  return (
    <svg className="nb-graph" viewBox={`0 0 480 ${h}`} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${id}-ac`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={TPAL.steelMid} />
          <stop offset="0.35" stopColor={TPAL.steelLight} />
          <stop offset="1" stopColor={TPAL.steelDark} />
        </linearGradient>
      </defs>
      {children}
    </svg>
  );
}

/** Cota horizontal con el rótulo encima. */
export const Cota = ({ x1, x2, y, t }: { x1: number; x2: number; y: number; t: string }) => (
  <g>
    <P d={`M${x1},${y - 7} V${y + 7} M${x2},${y - 7} V${y + 7} M${x1},${y} H${x2}`} s={TPAL.blueprint} w={1.8} />
    <T x={(x1 + x2) / 2} y={y - 10} size={20} color={TPAL.blueprint}>{t}</T>
  </g>
);

/** Caja con texto centrado en (x, y): bloques de un diagrama, pasos, componentes. */
export const Caja = ({ x, y, w = 100, h = 44, t, size = 20, color = TPAL.blueprint, fill = TPAL.blueprintSoft }: { x: number; y: number; w?: number; h?: number; t: string; size?: number; color?: string; fill?: string }) => (
  <g>
    <R x={x - w / 2} y={y - h / 2} w={w} h={h} f={fill} s={color} rx={6} />
    <T x={x} y={y + size * 0.33} size={size} bold color={color}>{t}</T>
  </g>
);
