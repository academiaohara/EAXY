"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Code } from "../tec4/programacion";

/** Piezas comunes de Tecnología e Ingeniería I (1.º Bachillerato) · 05 Sistemas informáticos y programación. */

const TONES = {
  blue: [TPAL.blueprint, TPAL.blueprintSoft],
  accent: [TPAL.accent, TPAL.accentSoft],
  ok: [TPAL.ok, TPAL.okSoft],
  warn: [TPAL.warn, TPAL.warnSoft],
  plain: [TPAL.steelStroke, "#ffffff"],
} as const;

/** Símbolo de un diagrama de flujo centrado en (x, y). */
export function Simbolo({ kind, x, y, w, h, text, tone = "plain", size = 16 }: { kind: "fin" | "dato" | "proceso" | "decision"; x: number; y: number; w: number; h: number; text: string; tone?: keyof typeof TONES; size?: number }) {
  const [color, soft] = TONES[tone];
  const [l, r, u, d] = [q(x - w / 2), q(x + w / 2), q(y - h / 2), q(y + h / 2)];
  const s = { fill: soft, stroke: color, strokeWidth: 2, strokeLinejoin: "round" as const };
  return (
    <g pointerEvents="none">
      {kind === "decision" ? (
        <path d={`M${l},${q(y)} L${q(x)},${u} L${r},${q(y)} L${q(x)},${d} Z`} {...s} />
      ) : kind === "dato" ? (
        <path d={`M${l + 12},${u} H${r} L${r - 12},${d} H${l} Z`} {...s} />
      ) : (
        <rect x={l} y={u} width={w} height={h} rx={kind === "fin" ? h / 2 : 3} {...s} />
      )}
      <T x={x} y={y + size * 0.33} size={size} bold color={color}>
        {text}
      </T>
    </g>
  );
}

/** Una sola línea de código, sin numerar. */
export function Linea({ x, y, w, text, bad = false, size = 17 }: { x: number; y: number; w: number; text: string; bad?: boolean; size?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={w} height={36} rx={7} fill={bad ? TPAL.warnSoft : "#ffffff"} stroke={bad ? TPAL.warn : TPAL.steelStroke} strokeWidth={1.6} />
      <Code x={x + 12} y={y + 18 + size * 0.34} text={text} size={size} color={bad ? TPAL.warn : TPAL.ink} />
    </g>
  );
}

/** Línea quebrada con punta de flecha en el último punto. */
export function Via({ points, color = TPAL.ink, width = 2.2 }: { points: readonly (readonly [number, number])[]; color?: string; width?: number }) {
  const [a, b] = points.slice(-2);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const wing = (da: number) => `${q(b[0] - 8 * Math.cos(ang + da))},${q(b[1] - 8 * Math.sin(ang + da))}`;
  return (
    <g pointerEvents="none" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d={points.map(([x, y], k) => `${k ? "L" : "M"}${q(x)},${q(y)}`).join(" ")} />
      <path d={`M${wing(0.55)} L${q(b[0])},${q(b[1])} L${wing(-0.55)}`} />
    </g>
  );
}

/** Circuito integrado visto desde arriba, con patillas a los lados. */
export function Integrado({ x, y, w, h, text, sub, color = TPAL.blueprint }: { x: number; y: number; w: number; h: number; text: string; sub?: string; color?: string }) {
  const pins = Math.max(2, Math.floor(h / 14));
  return (
    <g pointerEvents="none">
      {Array.from({ length: pins }, (_, k) => {
        const yy = q(y + (h * (k + 0.5)) / pins);
        return <path key={k} d={`M${q(x - 7)},${yy} H${q(x)} M${q(x + w)},${yy} h7`} stroke={TPAL.steelStroke} strokeWidth={3} />;
      })}
      <rect x={q(x)} y={q(y)} width={w} height={h} rx={4} fill="#ffffff" stroke={color} strokeWidth={2.2} />
      <T x={x + w / 2} y={y + h / 2 + (sub ? -1 : 6)} size={17} bold color={color}>
        {text}
      </T>
      {sub && (
        <T x={x + w / 2} y={y + h / 2 + 16} size={13.5}>
          {sub}
        </T>
      )}
    </g>
  );
}
