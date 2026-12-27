"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Ts } from "./piezas";

/** Piezas comunes de Tecnología Industrial II · 05 Principios generales de las máquinas. */

/** Aceleración de la gravedad, en m/s². */
export const G = 9.8;

/** Cota: línea con un tope en cada extremo y su rótulo en (tx, ty). */
export function Cota({ x1, y1, x2, y2, text, tx, ty, color = TPAL.ink, size = 19, anchor = "middle" }: { x1: number; y1: number; x2: number; y2: number; text: string; tx: number; ty: number; color?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const [nx, ny] = [(-(y2 - y1) / len) * 6, ((x2 - x1) / len) * 6];
  const tope = (x: number, y: number) => `M${q(x - nx)},${q(y - ny)} L${q(x + nx)},${q(y + ny)}`;
  return (
    <g pointerEvents="none">
      <path d={`M${q(x1)},${q(y1)} L${q(x2)},${q(y2)} ${tope(x1, y1)} ${tope(x2, y2)}`} fill="none" stroke={color} strokeWidth={1.8} />
      <Ts x={tx} y={ty} size={size} bold color={color} anchor={anchor}>
        {text}
      </Ts>
    </g>
  );
}

/** Bloque apoyado en un punto (x, y), girado `deg` grados con el plano que lo sostiene. */
export function Bloque({ x, y, w, h, deg = 0, text, size = 17, fill = TPAL.woodMid, stroke = TPAL.woodStroke }: { x: number; y: number; w: number; h: number; deg?: number; text?: string; size?: number; fill?: string; stroke?: string }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)}) rotate(${q(deg)})`} pointerEvents="none">
      <rect x={q(-w / 2)} y={q(-h)} width={q(w)} height={q(h)} rx={2} fill={fill} stroke={stroke} strokeWidth={2} />
      {text && (
        <T x={0} y={-h / 2 + size * 0.33} size={size} bold>
          {text}
        </T>
      )}
    </g>
  );
}

/** Muelle horizontal desde (x, y) con longitud `len`. */
export function Muelle({ x, y, len, r = 14, coils = 7, color = TPAL.steelStroke, width = 3 }: { x: number; y: number; len: number; r?: number; coils?: number; color?: string; width?: number }) {
  const step = (len - 16) / (coils * 2);
  const zig = Array.from({ length: coils * 2 }, (_, k) => `L${q(x + 8 + step * (k + 0.5))},${y + (k % 2 ? r : -r)}`).join(" ");
  return <path d={`M${q(x)},${y} H${q(x + 8)} ${zig} L${q(x + len - 8)},${y} H${q(x + len)}`} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none" />;
}

/** Rueda dentada de `z` dientes y radio exterior `r`. */
export function Dentada({ x, y, r, z = 12, fill = TPAL.steelMid }: { x: number; y: number; r: number; z?: number; fill?: string }) {
  const pts = Array.from({ length: z * 4 }, (_, k) => {
    const a = ((k - 0.5) * Math.PI) / (z * 2);
    const rr = k % 4 < 2 ? r : r * 0.8;
    return `${k ? "L" : "M"}${q(x + rr * Math.cos(a))},${q(y + rr * Math.sin(a))}`;
  });
  return (
    <g pointerEvents="none">
      <path d={`${pts.join(" ")} Z`} fill={fill} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={q(r * 0.26)} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
    </g>
  );
}

/** Suelo o apoyo fijo: línea con rayado por debajo. */
export function Suelo({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const marks = Array.from({ length: Math.floor((x2 - x1) / 16) }, (_, k) => `M${q(x1 + 14 + k * 16)},${y} l-8,9`).join(" ");
  return (
    <g fill="none" stroke={TPAL.steelStroke} pointerEvents="none">
      <path d={`M${x1},${y} H${x2}`} strokeWidth={2.4} />
      <path d={marks} strokeWidth={1.3} />
    </g>
  );
}

/** Barra vertical con el nombre debajo y el valor encima; `full` es la altura en píxeles de `max`. */
export function Columna({ x, y, w = 46, value, max, full, name, text, color }: { x: number; y: number; w?: number; value: number; max: number; full: number; name: string; text: string; color: string }) {
  const h = q((value / max) * full);
  return (
    <g pointerEvents="none">
      <rect x={q(x - w / 2)} y={q(y - h)} width={w} height={Math.max(1.5, h)} rx={2} fill={color} fillOpacity={0.82} />
      <Ts x={x} y={y - h - 8} size={18} bold color={color}>
        {text}
      </Ts>
      <Ts x={x} y={y + 21} size={18}>
        {name}
      </Ts>
    </g>
  );
}
