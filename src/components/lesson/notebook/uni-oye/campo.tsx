"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, T } from "../uni-myt/dibujo";
import { OYE, Signo, polar, type Pt } from "./capas";
import { campoDe, campoTotal, type Fuente } from "./tema1";

/**
 * Campo de cargas puntuales y de distribuciones continuas para Ondas y Electromagnetismo, visto de frente.
 * Todo va en píxeles dentro de un `<Lienzo>`; `mapa` pasa de unidades del problema a píxeles.
 */

export type Mapa = { X: (x: number) => number; Y: (y: number) => number; u: number };
export const mapa = (cx: number, cy: number, u: number): Mapa => ({ X: (x) => q(cx + x * u), Y: (y) => q(cy - y * u), u });

export function Rejilla({ m, x0, x1, y0, y1 }: { m: Mapa; x0: number; x1: number; y0: number; y1: number }) {
  return (
    <g stroke={CAL.grid} strokeWidth={1}>
      {Array.from({ length: x1 - x0 + 1 }, (_, i) => <line key={`x${i}`} x1={m.X(x0 + i)} y1={m.Y(y0)} x2={m.X(x0 + i)} y2={m.Y(y1)} />)}
      {Array.from({ length: y1 - y0 + 1 }, (_, i) => <line key={`y${i}`} x1={m.X(x0)} y1={m.Y(y0 + i)} x2={m.X(x1)} y2={m.Y(y0 + i)} />)}
    </g>
  );
}

/** Carga puntual: círculo con su signo y, si se da, su nombre desplazado (dx, dy) píxeles. */
export function Carga({ x, y, signo, texto, dx = 0, dy = -20, r = 11 }: { x: number; y: number; signo: 1 | -1; texto?: string; dx?: number; dy?: number; r?: number }) {
  const color = signo > 0 ? OYE.mas : OYE.menos;
  return (
    <g>
      <Signo x={x} y={y} signo={signo} r={r} />
      {texto && <T x={x + dx} y={y + dy + 6} size={17} bold color={color}>{texto}</T>}
    </g>
  );
}

export function PuntoCampo({ x, y, nombre = "P", dx = 14, dy = 20 }: { x: number; y: number; nombre?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <circle cx={q(x)} cy={q(y)} r={4.5} fill={CAL.ink} />
      <T x={x + dx} y={y + dy} size={18} bold>{nombre}</T>
    </g>
  );
}

/** Vector desde (x, y) con componentes en píxeles (vy positivo hacia arriba). */
export function Vector({ x, y, vx, vy, color = OYE.E, texto, dx = 0, dy = 0, width = 3.5 }: { x: number; y: number; vx: number; vy: number; color?: string; texto?: string; dx?: number; dy?: number; width?: number }) {
  if (Math.hypot(vx, vy) < 3) return null;
  return (
    <g>
      <FlechaPx x1={q(x)} y1={q(y)} x2={q(x + vx)} y2={q(y - vy)} color={color} width={width} />
      {texto && <T x={x + vx + dx} y={y - vy + dy} size={17} bold color={color}>{texto}</T>}
    </g>
  );
}

/** Campo de cada fuente en el punto p y, con `suma`, el total. `px` son los píxeles por unidad de campo. */
export function CampoEnPunto({ m, fuentes, p, px, suma = true, max = 110 }: { m: Mapa; fuentes: readonly Fuente[]; p: readonly [number, number]; px: number; suma?: boolean; max?: number }) {
  const recorta = ([ex, ey]: [number, number]) => {
    const l = Math.hypot(ex, ey) * px;
    const k = l > max ? max / l : 1;
    return { vx: q(ex * px * k), vy: q(ey * px * k) };
  };
  return (
    <g>
      {fuentes.map((f, i) => <Vector key={i} x={m.X(p[0])} y={m.Y(p[1])} {...recorta(campoDe(f, p))} color={f.q > 0 ? OYE.mas : OYE.menos} />)}
      {suma && <Vector x={m.X(p[0])} y={m.Y(p[1])} {...recorta(campoTotal(fuentes, p))} color={OYE.E} width={5.5} />}
    </g>
  );
}

/** Arco cargado de centro (cx, cy), con los signos repartidos entre los ángulos `desde` y `hasta` (grados). */
export function ArcoCargado({ cx, cy, r, desde, hasta, signo = 1, n = 5 }: { cx: number; cy: number; r: number; desde: number; hasta: number; signo?: 1 | -1; n?: number }) {
  const a = polar(cx, cy, r, desde);
  const b = polar(cx, cy, r, hasta);
  const color = signo > 0 ? OYE.mas : OYE.menos;
  return (
    <g>
      <path d={`M ${a[0]} ${a[1]} A ${q(r)} ${q(r)} 0 ${Math.abs(hasta - desde) > 180 ? 1 : 0} ${hasta > desde ? 0 : 1} ${b[0]} ${b[1]}`} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = polar(cx, cy, r, desde + ((hasta - desde) * (i + 0.5)) / n);
        return <Signo key={i} x={x} y={y} signo={signo} r={6} />;
      })}
    </g>
  );
}

/** Tramo recto cargado entre a y b. */
export function HiloCargado({ a, b, signo = 1, n = 5 }: { a: Pt; b: Pt; signo?: 1 | -1; n?: number }) {
  const color = signo > 0 ? OYE.mas : OYE.menos;
  return (
    <g>
      <line x1={q(a[0])} y1={q(a[1])} x2={q(b[0])} y2={q(b[1])} stroke={color} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => (
        <Signo key={i} x={a[0] + ((b[0] - a[0]) * (i + 0.5)) / n} y={a[1] + ((b[1] - a[1]) * (i + 0.5)) / n} signo={signo} r={6} />
      ))}
    </g>
  );
}

/** Trozo dq de una distribución: punto resaltado. */
export function Elemento({ x, y, texto = "dq", dx = 0, dy = -16 }: { x: number; y: number; texto?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <circle cx={q(x)} cy={q(y)} r={8} fill={CAL.p} stroke="#fff" strokeWidth={2} />
      <T x={x + dx} y={y + dy} size={18} bold color={CAL.p}>{texto}</T>
    </g>
  );
}
