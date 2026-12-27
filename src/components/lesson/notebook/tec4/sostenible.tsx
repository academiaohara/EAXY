"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";

/** Piezas del tema 07 de Tecnología 4.º ESO: casa, barra apilada, barra con rótulo y persona. */

/** Casa de frente; (x, y) es la esquina inferior izquierda del muro. */
export function Casa({ x, y, w = 90, h = 60, roof = 34, fill = "#ffffff", color = TPAL.steelStroke }: { x: number; y: number; w?: number; h?: number; roof?: number; fill?: string; color?: string }) {
  return (
    <g pointerEvents="none">
      <path d={`M${q(x)},${q(y)} V${q(y - h)} H${q(x + w)} V${q(y)} Z`} fill={fill} stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={`M${q(x - 8)},${q(y - h)} L${q(x + w / 2)},${q(y - h - roof)} L${q(x + w + 8)},${q(y - h)} Z`} fill={TPAL.steelMid} stroke={color} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

/** Panel solar visto en perspectiva plana, con su rejilla. */
export function Panel({ x, y, w = 40, h = 24 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={w} height={h} rx={2} fill={TPAL.blueprint} stroke={TPAL.ink} strokeWidth={1.6} />
      <path d={`M${q(x + w / 3)},${q(y)} v${h} M${q(x + (2 * w) / 3)},${q(y)} v${h} M${q(x)},${q(y + h / 2)} h${w}`} stroke="#bfdbfe" strokeWidth={1.2} />
    </g>
  );
}

export type Tramo = { v: number; color: string };

/** Barra horizontal apilada; `scale` son píxeles por unidad. */
export function Apilada({ x, y, h = 26, parts, scale }: { x: number; y: number; h?: number; parts: readonly Tramo[]; scale: number }) {
  return (
    <g pointerEvents="none">
      {parts.map((p, i) => {
        const before = parts.slice(0, i).reduce((s, o) => s + o.v, 0);
        return <rect key={i} x={q(x + before * scale)} y={y} width={q(p.v * scale)} height={h} fill={p.color} fillOpacity={0.8} stroke="#ffffff" strokeWidth={1.2} />;
      })}
    </g>
  );
}

/** Persona esquemática; (x, y) es el punto entre los pies. */
export function Persona({ x, y, k = 1, color = TPAL.blueprint }: { x: number; y: number; k?: number; color?: string }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
      <circle cx={0} cy={-46} r={8} fill={color} />
      <path d="M-11,-10 V-26 a11,9 0 0 1 22,0 V-10 Z" fill={color} />
      <path d="M-5,-10 V0 M5,-10 V0" stroke={color} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
}

/** Rótulo de leyenda: cuadro de color y texto a su derecha. */
export function Leyenda({ x, y, color, text, size = 12.5 }: { x: number; y: number; color: string; text: string; size?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y - 9} width={11} height={11} rx={2} fill={color} fillOpacity={0.8} />
      <T x={x + 17} y={y + 1} size={size} bold anchor="start" color={TPAL.ink}>
        {text}
      </T>
    </g>
  );
}
