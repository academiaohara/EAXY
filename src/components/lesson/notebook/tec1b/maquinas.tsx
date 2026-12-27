"use client";

import { TPAL, q } from "../tec1/dibujo-tec";

/** Piezas comunes de Tecnología e Ingeniería I (1.º Bachillerato) · 03 Sistemas mecánicos. */

type Rueda = { x: number; y: number; r: number };

/** Polea de frente: disco con llanta, cubo y una marca que deja ver el giro (`turn`, en radianes). */
export function Polea({ x, y, r, color = TPAL.blueprint, turn = 0 }: Rueda & { color?: string; turn?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={q(x)} cy={q(y)} r={q(r)} fill={TPAL.steelLight} stroke={color} strokeWidth={2.4} />
      <line x1={q(x)} y1={q(y)} x2={q(x + r * 0.78 * Math.cos(turn))} y2={q(y + r * 0.78 * Math.sin(turn))} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={q(x)} cy={q(y)} r={4} fill={TPAL.ink} />
    </g>
  );
}

/** Correa cruzada entre dos poleas: los ramales se cortan y la segunda gira al revés. */
export function crossPath(a: Rueda, b: Rueda) {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  const base = Math.atan2(b.y - a.y, b.x - a.x);
  const beta = Math.acos((a.r + b.r) / d);
  const at = (w: Rueda, ang: number) => `${q(w.x + w.r * Math.cos(ang))},${q(w.y + w.r * Math.sin(ang))}`;
  return `M${at(a, base - beta)} L${at(b, base - beta + Math.PI)} A${q(b.r)},${q(b.r)} 0 1 0 ${at(b, base + beta + Math.PI)} L${at(a, base + beta)} A${q(a.r)},${q(a.r)} 0 1 1 ${at(a, base - beta)}`;
}

/** Apoyo fijo articulado: triángulo sobre el suelo rayado, con el eje en (x, y). */
export function Apoyo({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)}) scale(${k})`} pointerEvents="none">
      <path d="M0,0 L-13,22 H13 Z" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <path d="M-20,22 H20 M-14,22 l-5,7 M-4,22 l-5,7 M6,22 l-5,7 M16,22 l-5,7" stroke={TPAL.steelStroke} strokeWidth={1.8} fill="none" />
    </g>
  );
}

/** Barra de mecanismo entre dos puntos, con extremos redondeados. */
export function Barra({ from, to, color = TPAL.blueprint, w = 9 }: { from: readonly [number, number]; to: readonly [number, number]; color?: string; w?: number }) {
  const d = `M${q(from[0])},${q(from[1])} L${q(to[0])},${q(to[1])}`;
  return (
    <g pointerEvents="none" strokeLinecap="round">
      <path d={d} stroke={color} strokeWidth={w} />
      <path d={d} stroke="#ffffff" strokeOpacity={0.35} strokeWidth={w * 0.35} />
    </g>
  );
}

/** Articulación: círculo blanco con borde. */
export function Nudo({ x, y, r = 5 }: { x: number; y: number; r?: number }) {
  return <circle cx={q(x)} cy={q(y)} r={r} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />;
}
