"use client";

import { TPAL, q } from "../tec1/dibujo-tec";

/** Piezas de mecanismos de Tecnología 4.º ESO: engrane, biela-manivela y cuatro barras. */

/** Fase de una rueda situada a la derecha de otra para que diente y hueco coincidan; vale también en giro. */
export const mesh = (za: number, phaseA: number, zb: number) => Math.PI - (za / zb) * phaseA - Math.PI / zb;

/** Posición del patín de una biela-manivela respecto al eje de la manivela; null si la biela no llega. */
export const sliderAt = (r: number, l: number, a: number) => {
  const h = l * l - (r * Math.sin(a)) ** 2;
  return h < 0 ? null : r * Math.cos(a) + Math.sqrt(h);
};

/** Barra articulada entre dos puntos, con sus pasadores. */
export function Bar({ x1, y1, x2, y2, color = TPAL.blueprint, w = 8 }: { x1: number; y1: number; x2: number; y2: number; color?: string; w?: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${q(x1)},${q(y1)} L${q(x2)},${q(y2)}`} stroke={color} strokeWidth={w} strokeLinecap="round" />
      {[[x1, y1], [x2, y2]].map(([x, y], k) => (
        <circle key={k} cx={q(x)} cy={q(y)} r={w * 0.3} fill="#ffffff" />
      ))}
    </g>
  );
}

/** Biela-manivela horizontal en px: eje en (x, y), radio r, biela l y ángulo a. */
export function CrankSlider({ x, y, r, l, a, bad = false }: { x: number; y: number; r: number; l: number; a: number; bad?: boolean }) {
  const px = x + r * Math.cos(a);
  const py = y + r * Math.sin(a);
  const s = sliderAt(r, l, a);
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r + 8} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      {s !== null && (
        <g>
          <rect x={q(x + s - 15)} y={y - 13} width={30} height={26} rx={3} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
          <Bar x1={px} y1={py} x2={x + s} y2={y} color={bad ? TPAL.warn : TPAL.blueprint} />
        </g>
      )}
      <Bar x1={x} y1={y} x2={px} y2={py} color={TPAL.steelStroke} />
    </g>
  );
}

/** Cuatro barras con la bancada horizontal: manivela a, biela b, balancín c y distancia d. */
export type Bars = { a: number; b: number; c: number; d: number };
/** Postura con la manivela a `phi` rad: extremos de manivela y balancín (y hacia abajo); null si no cierra. */
export function pose({ a, b, c, d }: Bars, phi: number) {
  const px = a * Math.cos(phi);
  const py = a * Math.sin(phi);
  const D = Math.hypot(d - px, py);
  const k = (c * c + D * D - b * b) / (2 * c * D);
  if (Math.abs(k) > 1 + 1e-9) return null;
  const t = Math.atan2(py, px - d) - Math.acos(Math.max(-1, Math.min(1, k)));
  const m = (b * b + c * c - D * D) / (2 * b * c);
  const mu = (Math.acos(Math.max(-1, Math.min(1, m))) * 180) / Math.PI;
  return { px, py, qx: d + c * Math.cos(t), qy: c * Math.sin(t), t, push: Math.min(mu, 180 - mu) };
}
/** Simula una vuelta completa: si gira, cuánto barre el balancín (°) y el peor ángulo de empuje (°). */
export function simulate(bars: Bars) {
  const all = Array.from({ length: 360 }, (_, k) => pose(bars, (k * Math.PI) / 180));
  const ok = all.filter((p) => p !== null);
  // El balancín se mide desde la vertical hacia abajo, para que no haya salto de ángulo.
  const angs = ok.map((p) => Math.atan2(-Math.cos(p.t), Math.sin(p.t)));
  const lo = Math.min(...angs);
  const hi = Math.max(...angs);
  return { turns: ok.length === 360, sweep: ((hi - lo) * 180) / Math.PI, mid: (lo + hi) / 2, push: Math.min(...ok.map((p) => p.push)) };
}
/** Ángulo del balancín desde la vertical (rad), como en `simulate`. */
export const swing = (t: number) => Math.atan2(-Math.cos(t), Math.sin(t));

/** Las tres barras móviles y los dos apoyos; (x, y) es el eje de la manivela y k, la escala. */
export function FourBar({ x, y, k = 1, bars, phi, bad = false }: { x: number; y: number; k?: number; bars: Bars; phi: number; bad?: boolean }) {
  const p = pose(bars, phi);
  const X = x + bars.d * k;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={q(bars.a * k)} fill="none" stroke={TPAL.muted} strokeWidth={1.2} strokeDasharray="4 3" />
      {p && (
        <g>
          <Bar x1={X} y1={y} x2={X + (p.qx - bars.d) * k} y2={y + p.qy * k} color={TPAL.accent} />
          <Bar x1={x + p.px * k} y1={y + p.py * k} x2={x + p.qx * k} y2={y + p.qy * k} color={bad ? TPAL.warn : TPAL.blueprint} />
          <Bar x1={x} y1={y} x2={x + p.px * k} y2={y + p.py * k} color={TPAL.steelStroke} />
        </g>
      )}
      {[x, X].map((v) => (
        <circle key={v} cx={q(v)} cy={y} r={6} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.2} />
      ))}
    </g>
  );
}
