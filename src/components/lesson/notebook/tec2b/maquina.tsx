"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { P, R } from "./montaje";

/** Piezas de la unidad 14: celdas de memoria, programa, etapa de Grafcet y cilindro visto por fuera. */

/** Celdas de memoria en fila: la dirección arriba y el contenido dentro. `hot` resalta una. */
export function Memo({ x, y, w = 52, h = 44, celdas, hot, size = 22 }: { x: number; y: number; w?: number; h?: number; celdas: readonly (readonly [dir: string, valor: string])[]; hot?: number; size?: number }) {
  return (
    <g pointerEvents="none">
      {celdas.map(([dir, valor], k) => (
        <g key={dir}>
          <T x={x + (k + 0.5) * w} y={y - 8} size={size * 0.8} bold color={TPAL.blueprint}>{dir}</T>
          <R x={x + k * w} y={y} w={w} h={h} f={hot === k ? TPAL.accentSoft : "#ffffff"} s={hot === k ? TPAL.accent : TPAL.steelStroke} />
          <T x={x + (k + 0.5) * w} y={y + h / 2 + size * 0.33} size={size} bold>{valor}</T>
        </g>
      ))}
    </g>
  );
}

/** Lista de instrucciones numeradas; `hot` marca la que se está ejecutando. */
export function Programa({ x, y, w, lineas, hot, row = 32, size = 20 }: { x: number; y: number; w: number; lineas: readonly string[]; hot?: number; row?: number; size?: number }) {
  return (
    <g pointerEvents="none">
      <R x={x} y={y} w={w} h={row * lineas.length + 8} f={TPAL.blueprintSoft} s={TPAL.blueprint} rx={6} />
      {hot !== undefined && <R x={x + 4} y={y + 4 + hot * row} w={w - 8} h={row} f={TPAL.accentSoft} s={TPAL.accent} rx={4} />}
      {lineas.map((l, k) => (
        <g key={k}>
          <T x={x + 20} y={y + 4 + (k + 0.5) * row + size * 0.33} size={size * 0.85} color={TPAL.muted}>{String(k + 1)}</T>
          <T x={x + 40} y={y + 4 + (k + 0.5) * row + size * 0.33} size={size} bold anchor="start">{l}</T>
        </g>
      ))}
    </g>
  );
}

/** Etapa de Grafcet: cuadro con su número y, a la derecha, lo que hace. La inicial lleva doble marco. */
export function Etapa({ x, y, num, text, w = 130, h = 30, inicial = false, on = false, size = 19 }: { x: number; y: number; num: number; text: string; w?: number; h?: number; inicial?: boolean; on?: boolean; size?: number }) {
  return (
    <g pointerEvents="none">
      <P d={`M${x + h / 2},${y} h18`} w={2.4} />
      <R x={x - h / 2} y={y - h / 2} w={h} h={h} f={on ? TPAL.accentSoft : "#ffffff"} s={on ? TPAL.accent : TPAL.ink} sw={2.6} />
      {inicial && <R x={x - h / 2 + 4} y={y - h / 2 + 4} w={h - 8} h={h - 8} f="none" s={TPAL.ink} sw={1.6} />}
      <T x={x} y={y + size * 0.33} size={size} bold>{String(num)}</T>
      <R x={x + h / 2 + 18} y={y - h / 2} w={w} h={h} s={TPAL.steelStroke} rx={3} />
      <T x={x + h / 2 + 18 + w / 2} y={y + size * 0.33} size={size}>{text}</T>
    </g>
  );
}

/** Cilindro neumático de 72 de cuerpo. (x, y) es la cara por la que sale el vástago; `rot` es hacia dónde empuja, en grados; `out`, lo que ha salido. */
export function Cil({ x, y, rot = 0, out = 12, text, color = TPAL.blueprint, fill = TPAL.blueprintSoft }: { x: number; y: number; rot?: number; out?: number; text: string; color?: string; fill?: string }) {
  const a = (rot * Math.PI) / 180;
  return (
    <g pointerEvents="none">
      <g transform={`translate(${x} ${y}) rotate(${rot})`}>
        <R x={0} y={-5} w={out} h={10} f={TPAL.steelMid} s={TPAL.steelDark} sw={1.6} />
        <R x={out} y={-14} w={8} h={28} f={TPAL.steelMid} s={TPAL.steelDark} sw={1.8} rx={2} />
        <R x={-72} y={-17} w={72} h={34} f={fill} s={color} sw={2.6} rx={4} />
      </g>
      <T x={x - 36 * Math.cos(a)} y={y - 36 * Math.sin(a) + 8} size={23} bold color={color}>{text}</T>
    </g>
  );
}
