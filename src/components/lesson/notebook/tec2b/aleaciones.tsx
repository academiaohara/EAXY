"use client";

import type { ReactNode } from "react";
import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";

/** Piezas comunes de Tecnología Industrial II (2.º Bachillerato) · Unidad 2 Aleaciones. Diagramas de equilibrio. */

export type Punto = readonly [a: number, b: number];

/** Recuadro de una gráfica cuyos ejes no tienen por qué empezar en cero. (x, y) es la esquina inferior izquierda. */
export type Plano = { x: number; y: number; w: number; h: number; x0: number; x1: number; y0: number; y1: number };
export const en = (p: Plano, a: number, b: number) => [q(p.x + ((a - p.x0) / (p.x1 - p.x0)) * p.w), q(p.y - ((b - p.y0) / (p.y1 - p.y0)) * p.h)] as const;
export const trazo = (p: Plano, pts: readonly Punto[]) => pts.map(([a, b], k) => `${k ? "L" : "M"}${en(p, a, b).join(",")}`).join(" ");

/** Ordenada de una línea quebrada en la abscisa `a`. */
export function leeY(pts: readonly Punto[], a: number) {
  const k = Math.max(1, pts.findIndex(([x]) => x >= a));
  const [[xa, ya], [xb, yb]] = [pts[k - 1], pts[k]];
  return ya + ((yb - ya) * (a - xa)) / (xb - xa);
}
/** Abscisa en la que una línea quebrada creciente alcanza la ordenada `b`. */
export const leeX = (pts: readonly Punto[], b: number) => leeY(pts.map(([x, y]) => [y, x] as const), b);

/** Ejes con sus marcas y nombres. */
export function EjesPlano({ p, xs, ys, xName, yName, size = 14, abierto = false }: { p: Plano; xs: readonly number[]; ys: readonly number[]; xName: string; yName: string; size?: number; abierto?: boolean }) {
  return (
    <g pointerEvents="none">
      {xs.map((v) => (
        <T key={`x${v}`} x={en(p, v, p.y0)[0]} y={p.y + size + 4} size={size} color={TPAL.muted}>
          {n(v)}
        </T>
      ))}
      {ys.map((v) => (
        <T key={`y${v}`} x={p.x - 6} y={en(p, p.x0, v)[1] + size * 0.33} size={size} anchor="end" color={TPAL.muted}>
          {String(v)}
        </T>
      ))}
      <path d={`M${p.x},${p.y - p.h} V${p.y} H${p.x + p.w}${abierto ? "" : ` V${p.y - p.h}`}`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} strokeLinejoin="round" />
      <T x={p.x + p.w} y={p.y + size * 2 + 14} size={size + 2} bold anchor="end">
        {xName}
      </T>
      <T x={p.x - 6} y={p.y - p.h - 20} size={size + 2} bold>
        {yName}
      </T>
    </g>
  );
}

/** Zona de un diagrama rellena con un color suave. */
export const Zona = ({ p, pts, fill }: { p: Plano; pts: readonly Punto[]; fill: string }) => <path d={`${trazo(p, pts)} Z`} fill={fill} pointerEvents="none" />;
export const Linea = ({ p, pts, color, width = 3.4, dash }: { p: Plano; pts: readonly Punto[]; color: string; width?: number; dash?: string }) => <path d={trazo(p, pts)} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" pointerEvents="none" />;

/** Diagrama de dos metales totalmente solubles: líquido arriba, sólido abajo y la zona con los dos en medio. */
export function Huso({ p, liq, sol }: { p: Plano; liq: readonly Punto[]; sol: readonly Punto[] }) {
  return (
    <g pointerEvents="none">
      <Zona p={p} pts={[...liq, [p.x1, p.y1], [p.x0, p.y1]]} fill={TPAL.copperLight} />
      <Zona p={p} pts={[...liq, ...[...sol].reverse()]} fill={TPAL.accentSoft} />
      <Zona p={p} pts={[...sol, [p.x1, p.y0], [p.x0, p.y0]]} fill={TPAL.blueprintSoft} />
      <Linea p={p} pts={liq} color={TPAL.copperMid} />
      <Linea p={p} pts={sol} color={TPAL.blueprint} />
    </g>
  );
}

/** Diagrama Cu-Ni: % de Ni y °C. En 1 250 °C, el líquido tiene un 32 % y el sólido un 43 %. */
export const LIQ: readonly Punto[] = [[0, 1085], [20, 1190], [32, 1250], [50, 1320], [80, 1410], [100, 1455]];
export const SOL: readonly Punto[] = [[0, 1085], [20, 1160], [43, 1250], [50, 1280], [80, 1395], [100, 1455]];

/** Campo redondo del microscopio: `children` se recorta a su contorno. */
export function Campo({ x, y, r, id, fill = TPAL.steelLight, children }: { x: number; y: number; r: number; id: string; fill?: string; children?: ReactNode }) {
  return (
    <g pointerEvents="none">
      <clipPath id={id}>
        <circle cx={x} cy={y} r={r} />
      </clipPath>
      <circle cx={x} cy={y} r={r} fill={fill} />
      <g clipPath={`url(#${id})`}>{children}</g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} />
    </g>
  );
}

/** Malla de granos hexagonales alrededor de (x, y): 7 granos si `rings` es 1 y 19 si es 2. */
export function hexes(x: number, y: number, s: number, rings: number) {
  const out: { x: number; y: number; d: string }[] = [];
  for (let r = -rings; r <= rings; r += 1)
    for (let c = -rings; c <= rings; c += 1) {
      if (Math.abs(r + c) > rings) continue;
      const cx = x + s * Math.sqrt(3) * (c + r / 2);
      const cy = y + s * 1.5 * r;
      const d = Array.from({ length: 6 }, (_, k) => {
        const a = ((60 * k - 90) * Math.PI) / 180;
        return `${k ? "L" : "M"}${q(cx + s * Math.cos(a))},${q(cy + s * Math.sin(a))}`;
      }).join(" ");
      out.push({ x: q(cx), y: q(cy), d: `${d} Z` });
    }
  return out;
}
/** Láminas alternas dentro de un grano hexagonal de lado `s`. */
export const Laminas = ({ x, y, s, tilt, color = TPAL.steelStroke }: { x: number; y: number; s: number; tilt: number; color?: string }) => (
  <g transform={`rotate(${tilt} ${x} ${y})`} stroke={color} strokeWidth={1.8} pointerEvents="none">
    {[-0.5, -0.17, 0.17, 0.5].map((k) => (
      <line key={k} x1={q(x - s * 0.62)} x2={q(x + s * 0.62)} y1={q(y + k * s)} y2={q(y + k * s)} />
    ))}
  </g>
);
/** Orden en que se van llenando los 19 granos, para que los primarios queden repartidos. */
export const ORDEN = [9, 2, 16, 12, 5, 0, 14, 18, 7, 3, 11, 1, 17, 6, 13, 4, 10, 15, 8] as const;
