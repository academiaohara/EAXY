"use client";

import { TPAL, q } from "../tec1/dibujo-tec";

/** Piezas de máquinas de Tecnología 3.º ESO: correas y cadenas, tornillo sin fin, polipasto y flujo de potencia. */

type Wheel = { x: number; y: number; r: number };

/**
 * Contorno de una correa o cadena que envuelve dos ruedas. `sag` descuelga el ramal inferior y
 * `open` lo deja sin cerrar, como una cadena a la que le faltan eslabones.
 */
export function beltPath(a: Wheel, b: Wheel, sag = 0, open = false) {
  const d = Math.hypot(b.x - a.x, b.y - a.y);
  const base = Math.atan2(b.y - a.y, b.x - a.x);
  const beta = Math.acos((a.r - b.r) / d);
  const at = (w: Wheel, ang: number) => [w.x + w.r * Math.cos(ang), w.y + w.r * Math.sin(ang)];
  const p = (v: number[]) => `${q(v[0])},${q(v[1])}`;
  const a1 = at(a, base - beta);
  const b1 = at(b, base - beta);
  const b2 = at(b, base + beta);
  const a2 = at(a, base + beta);
  const arcB = `A${q(b.r)},${q(b.r)} 0 ${beta > Math.PI / 2 ? 1 : 0} 1 ${p(b2)}`;
  const arcA = `A${q(a.r)},${q(a.r)} 0 ${beta < Math.PI / 2 ? 1 : 0} 1 ${p(a1)}`;
  const mix = (t: number) => [b2[0] + (a2[0] - b2[0]) * t, b2[1] + (a2[1] - b2[1]) * t];
  if (open) return `M${p(a1)} L${p(b1)} ${arcB} L${p(mix(0.38))} M${p(mix(0.62))} L${p(a2)} ${arcA}`;
  const mid = mix(0.5);
  return `M${p(a1)} L${p(b1)} ${arcB} Q${q(mid[0])},${q(mid[1] + sag * 2)} ${p(a2)} ${arcA} Z`;
}

/** Cadena de eslabones alrededor de dos piñones; `offset` la hace avanzar. */
export function Chain({ a, b, sag = 0, open = false, offset = 0, color = TPAL.steelStroke }: { a: Wheel; b: Wheel; sag?: number; open?: boolean; offset?: number; color?: string }) {
  const d = beltPath(a, b, sag, open);
  return (
    <g fill="none" pointerEvents="none">
      <path d={d} stroke={color} strokeWidth={1.4} />
      <path d={d} stroke={color} strokeWidth={4.6} strokeDasharray="5 3" strokeDashoffset={q(-offset)} />
    </g>
  );
}

/** Tornillo sin fin horizontal: cuantas más entradas, más inclinado queda el filete. */
export function Worm({ id, x, y, w, h = 28, pitch = 13, starts = 1, shift = 0 }: { id: string; x: number; y: number; w: number; h?: number; pitch?: number; starts?: number; shift?: number }) {
  const slant = pitch * (0.35 + starts * 0.45);
  const off = ((shift % pitch) + pitch) % pitch;
  const count = Math.floor((w - slant - 4) / pitch);
  return (
    <g pointerEvents="none">
      <rect x={x - 26} y={y - 6} width={w + 52} height={12} rx={2} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
      <rect x={x} y={y - h / 2} width={w} height={h} rx={4} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
      {Array.from({ length: Math.max(1, count) }, (_, k) => (
        <line key={k} x1={q(x + 3 + off + k * pitch)} y1={y - h / 2} x2={q(x + 3 + off + k * pitch + slant)} y2={y + h / 2} stroke={TPAL.steelStroke} strokeWidth={3} strokeLinecap="round" />
      ))}
    </g>
  );
}

/**
 * Polipasto de `n` tramos (1, 2 o 4) que sostienen la carga; el ramal de la derecha va al torno.
 * `x` es el primer tramo y `s` la separación entre tramos.
 */
export function Hoist({ id, x, top, bottom, n, s = 22, color = TPAL.copperDark, width = 2.4, pullTo }: { id: string; x: number; top: number; bottom: number; n: number; s?: number; color?: string; width?: number; pullTo: number }) {
  const r = s / 2;
  const mobiles = n === 1 ? [] : Array.from({ length: n / 2 }, (_, j) => x + (2 * j + 0.5) * s);
  const fixed = n === 1 ? [x + 0.5 * s] : Array.from({ length: n / 2 }, (_, j) => x + (2 * j + 1.5) * s);
  const cx = n === 1 ? x : x + ((n - 1) / 2) * s;
  const yFixed = top + 24;
  const yMob = bottom - 22;
  return (
    <g pointerEvents="none">
      <rect x={q(x - 22)} y={top - 10} width={q(n * s + 44)} height={10} fill={`url(#${id}-steel-dark)`} stroke={TPAL.steelStroke} />
      {fixed.map((f) => (
        <line key={f} x1={q(f)} y1={top} x2={q(f)} y2={yFixed} stroke={TPAL.steelStroke} strokeWidth={3} />
      ))}
      {Array.from({ length: n }, (_, k) => (
        <line key={k} x1={q(x + k * s)} x2={q(x + k * s)} y1={n > 1 && k === 0 ? top : yFixed} y2={n === 1 ? bottom : yMob} stroke={color} strokeWidth={width} />
      ))}
      <line x1={q(x + n * s)} x2={q(x + n * s)} y1={yFixed} y2={pullTo} stroke={color} strokeWidth={width} />
      {[...fixed.map((f) => [f, yFixed]), ...mobiles.map((m) => [m, yMob])].map(([px, py]) => (
        <g key={`${px}-${py}`}>
          <circle cx={q(px)} cy={py} r={q(r)} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.4} />
          <circle cx={q(px)} cy={py} r={3} fill={TPAL.ink} />
        </g>
      ))}
      {n > 1 && <rect x={q(mobiles[0] - 7)} y={bottom - 8} width={q(mobiles[mobiles.length - 1] - mobiles[0] + 14)} height={8} rx={2} fill={TPAL.steelStroke} />}
      {n > 1 && mobiles.map((m) => <line key={m} x1={q(m)} x2={q(m)} y1={yMob} y2={bottom - 6} stroke={TPAL.steelStroke} strokeWidth={3} />)}
      <line x1={q(cx)} x2={q(cx)} y1={bottom - 2} y2={bottom + 8} stroke={TPAL.ink} strokeWidth={2.4} />
    </g>
  );
}

/** Flujo de potencia: la banda se estrecha en cada etapa y lo perdido sale hacia abajo como calor. */
export function PowerFlow({ x, y, w, h, watts, full, shown = watts.length - 1 }: { x: number; y: number; w: number; h: number; watts: number[]; full: number; shown?: number }) {
  const stages = watts.length - 1;
  const seg = w / Math.max(1, stages);
  const k = h / full;
  return (
    <g pointerEvents="none">
      {watts.slice(1).map((out, i) => {
        if (i >= shown) return null;
        const inp = watts[i];
        const x0 = x + i * seg;
        const xm = x0 + seg * 0.62;
        const loss = (inp - out) * k;
        return (
          <g key={i}>
            <path d={`M${q(x0)},${y} H${q(x0 + seg)} V${q(y + out * k)} H${q(xm)} V${q(y + inp * k)} H${q(x0)} Z`} fill="#93c5fd" stroke="none" />
            {loss > 0.5 && <path d={`M${q(xm - Math.max(3, loss))},${q(y + inp * k)} V${q(y + h + 18)} h${q(-3)} L${q(xm - Math.max(3, loss) / 2)},${q(y + h + 28)} L${q(xm + 3)},${q(y + h + 18)} h-3 V${q(y + inp * k)} Z`} fill="#fdba74" stroke={TPAL.warn} strokeWidth={0.9} />}
          </g>
        );
      })}
    </g>
  );
}
