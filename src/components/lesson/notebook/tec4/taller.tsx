"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";

/** Piezas del tema 08 de Tecnología 4.º ESO: micrómetro, taladro de columna y corte de una soldadura. */

/** Cantidad con su unidad sin que se separen al cambiar de línea. */
export const u = (v: number, unit: string, digits = 2) => `${n(v, digits)}\u00a0${unit}`;

/** Lectura de un micrómetro en centésimas: lo que asoma en el cilindro (medios milímetros) y la división del tambor. */
export const microScale = (hundredths: number) => ({ sleeve: Math.floor(hundredths / 50) / 2, drum: hundredths % 50 });

const MM = 18;
/**
 * Micrómetro de exteriores de 0 a 5 mm, con el tope fijo en x = 70 y el eje en y = 90.
 * `open` es la abertura real y `reading`, lo que marca; las dos en centésimas.
 */
export function Micrometro({ open, reading, piece, touch = false }: { open: number; reading: number; piece?: number; touch?: boolean }) {
  const spindle = 70 + (open / 100) * MM;
  const zero = 206;
  const edge = zero + (reading / 100) * MM;
  /** El cilindro acaba dentro del tambor: cerrado, no asoma por detrás. */
  const end = Math.min(312, edge + 70);
  const { drum } = microScale(reading);
  const frame = "M54,90 V116 Q54,144 88,144 H152 Q186,144 186,116 V90";
  return (
    <g pointerEvents="none">
      <path d={frame} fill="none" stroke={TPAL.steelStroke} strokeWidth={19} />
      <path d={frame} fill="none" stroke={TPAL.steelMid} strokeWidth={15.5} />
      <rect x={45} y={81} width={25} height={18} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1.4} />
      <rect x={q(spindle)} y={81} width={q(186 - spindle)} height={18} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1.4} />
      {piece !== undefined && <rect x={70} y={66} width={q((piece / 100) * MM)} height={48} rx={2} fill={touch ? TPAL.okSoft : TPAL.copperLight} stroke={touch ? TPAL.ok : TPAL.copperDark} strokeWidth={1.8} />}
      <rect x={178} y={64} width={q(end - 178)} height={52} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <path d={`M${zero},90 H${q(Math.min(zero + 5 * MM, end))}`} stroke={TPAL.ink} strokeWidth={1.4} />
      {Array.from({ length: 11 }, (_, k) => k).filter((k) => zero + (k * MM) / 2 < end - 8).map((k) => (
        <g key={k}>
          <path d={`M${zero + (k * MM) / 2},90 V${k % 2 ? 100 : 80}`} stroke={TPAL.ink} strokeWidth={1.4} />
          {k % 2 === 0 && (
            <T x={zero + (k * MM) / 2} y={77} size={11} bold>
              {String(k / 2)}
            </T>
          )}
        </g>
      ))}
      <rect x={q(edge)} y={52} width={84} height={76} rx={2} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2} />
      <rect x={q(edge + 84)} y={74} width={18} height={32} rx={3} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      {Array.from({ length: 11 }, (_, k) => k - 5).map((k) => {
        const d = (drum + k + 50) % 50;
        const y = 90 - k * 6.6;
        return (
          <g key={k}>
            <path d={`M${q(edge + 1)},${q(y)} h${d % 5 === 0 ? 20 : 11}`} stroke={k === 0 ? TPAL.warn : TPAL.ink} strokeWidth={k === 0 ? 2.4 : 1.2} />
            {d % 5 === 0 && Math.abs(k) < 5 && (
              <T x={edge + 26} y={y + 4} size={12.5} bold anchor="start" color={TPAL.blueprintDark}>
                {String(d)}
              </T>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Botón de una acción sobre el dibujo (abrir, cerrar, poner una pieza). */
export function Boton({ x, y, w, h = 24, text, label, disabled = false, onPress }: { x: number; y: number; w: number; h?: number; text: string; label: string; disabled?: boolean; onPress: () => void }) {
  return (
    <Press label={label} disabled={disabled} onPress={onPress}>
      <rect x={q(x)} y={y} width={q(w)} height={h} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
      <T x={x + w / 2} y={y + h / 2 + 4} size={12} bold color={TPAL.accent}>
        {text}
      </T>
    </Press>
  );
}

/** Fila de botones de ajuste con su rótulo. */
export function Ajuste({ x, y, w, title, steps, onStep }: { x: number; y: number; w: number; title: string; steps: readonly { text: string; by: number }[]; onStep: (by: number) => void }) {
  const each = (w - 4 * (steps.length - 1)) / steps.length;
  return (
    <g>
      <Caption x={x} y={y} text={title} />
      {steps.map((s, k) => (
        <Boton key={s.text} x={x + k * (each + 4)} y={y + 6} w={each} text={s.text} label={`mover: ${s.text}`} onPress={() => onStep(s.by)} />
      ))}
    </g>
  );
}

/** Taladro de columna: `tip` es la altura de la punta (la mesa está en y = 226) y `spin`, el giro de la broca. */
export function Taladro({ tip, spin = 0 }: { tip: number; spin?: number }) {
  const s = q(3 * Math.sin(spin * 9));
  return (
    <g pointerEvents="none">
      <rect x={40} y={34} width={14} height={214} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <rect x={24} y={246} width={176} height={12} rx={2} fill={TPAL.steelStroke} />
      <rect x={34} y={34} width={120} height={50} rx={6} fill={TPAL.blueprint} stroke={TPAL.ink} strokeWidth={1.8} />
      <rect x={50} y={226} width={142} height={9} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.5} />
      <rect x={117} y={84} width={12} height={q(tip - 84 - 58)} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.4} />
      <path d={`M110,${q(tip - 60)} H136 L131,${q(tip - 34)} H115 Z`} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1.6} />
      <path d={`M119,${q(tip - 34)} H127 V${q(tip - 5)} L123,${q(tip)} L119,${q(tip - 5)} Z`} fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={1.3} />
      <path d={`M${123 - s},${q(tip - 28)} L${123 + s},${q(tip - 21)} L${123 - s},${q(tip - 14)}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={1.4} />
    </g>
  );
}

export type Joint = "buena" | "fría" | "exceso" | "quemada";
/** Soldadura vista de lado: terminal, pista de cobre y estaño según cómo ha quedado. `x` es el terminal e `y`, la pista. */
export function Soldadura({ x, y, k = 1, kind }: { x: number; y: number; k?: number; kind: Joint | null }) {
  const tin = kind === "buena" ? "M-26,0 Q-7,-8 -5,-34 H5 Q7,-8 26,0 Z" : kind === "fría" ? "M-9,-6 A16,15 0 1 1 9,-6 Z" : kind === "exceso" ? "M-44,0 Q-44,-38 0,-38 Q44,-38 44,0 Z" : "M-22,0 Q-7,-6 -5,-22 H5 Q7,-6 22,0 Z";
  const dull = kind === "fría" || kind === "quemada";
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
      <rect x={-52} y={4} width={104} height={18} fill="#15803d" fillOpacity={0.75} stroke={TPAL.ink} strokeWidth={1.4} />
      <path d={kind === "quemada" ? "M-30,4 L-46,-8 M30,4 L46,-8" : "M-30,2 H30"} stroke={TPAL.copperMid} strokeWidth={5} />
      {kind && <path d={tin} fill={dull ? TPAL.steelDark : TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} strokeLinejoin="round" />}
      <rect x={-3} y={-48} width={6} height={86} fill={TPAL.steelLight} stroke={TPAL.ink} strokeWidth={1.3} />
    </g>
  );
}
