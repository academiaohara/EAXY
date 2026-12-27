"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";

/** Piezas comunes de Tecnología e Ingeniería I (1.º Bachillerato) · 01 Proyectos. */

const TONES = {
  blue: [TPAL.blueprint, TPAL.blueprintSoft],
  accent: [TPAL.accent, TPAL.accentSoft],
  ok: [TPAL.ok, TPAL.okSoft],
  warn: [TPAL.warn, TPAL.warnSoft],
  plain: [TPAL.steelStroke, "#ffffff"],
} as const;
export type Tone = keyof typeof TONES;

/** Caja de diagrama con una o dos líneas de texto centradas. */
export function Caja({ x, y, w, h = 44, text, sub, tone = "plain", size = 16 }: { x: number; y: number; w: number; h?: number; text: string; sub?: string; tone?: Tone; size?: number }) {
  const [color, soft] = TONES[tone];
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={q(w)} height={h} rx={8} fill={soft} stroke={color} strokeWidth={2} />
      <T x={x + w / 2} y={y + h / 2 + (sub ? -3 : size * 0.33)} size={size} bold color={color}>
        {text}
      </T>
      {sub && (
        <T x={x + w / 2} y={y + h / 2 + 15} size={13} color={TPAL.ink}>
          {sub}
        </T>
      )}
    </g>
  );
}

/** Flecha centrada (mm) de una pieza biapoyada con la carga en medio. F en N, L e I en mm y mm⁴, E en MPa. */
export const sag = (force: number, span: number, E: number, inertia: number) => (force * span ** 3) / (48 * E * inertia);
