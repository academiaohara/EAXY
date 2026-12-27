"use client";

import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { T } from "./hoja";
import { Press } from "./piezas";

/** Piezas de dibujo del tema 06 de Tecnología 3.º ESO: placa, bloques de programa y robot visto desde arriba. */

/** Placa de control centrada en (x, y), con pines en los dos bordes. */
export function ControlBoard({ x, y, w = 120, h = 130, title = "placa", sub }: { x: number; y: number; w?: number; h?: number; title?: string; sub?: string }) {
  const pins = Math.floor((h - 20) / 14);
  return (
    <g pointerEvents="none">
      <rect x={q(x - w / 2)} y={q(y - h / 2)} width={w} height={h} rx={8} fill="#0f766e" stroke={TPAL.ink} strokeWidth={1.8} />
      {Array.from({ length: pins }, (_, k) => [-1, 1].map((s) => <rect key={`${k}${s}`} x={q(x + s * (w / 2 - 6) - 3.5)} y={q(y - ((pins - 1) * 14) / 2 + k * 14 - 3.5)} width={7} height={7} fill="#fde68a" stroke={TPAL.ink} strokeWidth={0.8} />))}
      <T x={x} y={sub ? y : y + 5} size={15} bold color="#ffffff">
        {title}
      </T>
      {sub && (
        <T x={x} y={y + 18} size={12.5} color="#ffffff">
          {sub}
        </T>
      )}
    </g>
  );
}

/** Instrucción de un programa; (x, y) es la esquina superior izquierda. */
export function CodeLine({ x, y, w, h = 26, text, on = false, color = TPAL.blueprint }: { x: number; y: number; w: number; h?: number; text: string; on?: boolean; color?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={w} height={h} rx={5} fill={on ? TPAL.okSoft : "#ffffff"} stroke={on ? TPAL.ok : color} strokeWidth={on ? 2.2 : 1.3} />
      <T x={x + 10} y={y + h / 2 + 5} size={13.5} bold anchor="start">
        {text}
      </T>
    </g>
  );
}

/** Casilla pulsable de un programa. Vacía, se dibuja con trazo discontinuo. */
export function CodeSlot({ x, y, w, h = 26, text, empty, active, label, onPress }: { x: number; y: number; w: number; h?: number; text: string; empty: boolean; active: boolean; label: string; onPress: () => void }) {
  return (
    <Press label={label} pressed={active} onPress={onPress}>
      <rect x={q(x)} y={q(y)} width={w} height={h} rx={5} fill={active ? TPAL.accentSoft : "#ffffff"} stroke={active ? TPAL.accent : TPAL.steelDark} strokeWidth={active ? 2 : 1.3} strokeDasharray={empty ? "4 4" : undefined} />
      {!empty && (
        <T x={x + w / 2} y={y + h / 2 + 4.5} size={12.5} bold color={active ? TPAL.accent : TPAL.ink}>
          {text}
        </T>
      )}
    </Press>
  );
}

/** Robot de dos ruedas visto desde arriba. Con `angle` 0 mira a la derecha. `left` y `right`: lo que ve cada sensor de línea. */
export function RobotTop({ x, y, angle = 0, k = 1, left, right, eyes = false, bad = false }: { x: number; y: number; angle?: number; k?: number; left?: boolean; right?: boolean; eyes?: boolean; bad?: boolean }) {
  const lamp = (v?: boolean) => (v ? "#ef4444" : "#ffffff");
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) rotate(${q(angle)}) scale(${k})`}>
      {[-1, 1].map((s) => (
        <rect key={s} x={-13} y={s < 0 ? -21 : 14} width={20} height={7} rx={2.5} fill="#334155" stroke={TPAL.ink} strokeWidth={1} />
      ))}
      <rect x={-19} y={-14} width={36} height={28} rx={7} fill={bad ? TPAL.warnSoft : TPAL.blueprintSoft} stroke={bad ? TPAL.warn : TPAL.blueprint} strokeWidth={2} />
      <path d="M-4,-6 L6,0 L-4,6 Z" fill={bad ? TPAL.warn : TPAL.blueprint} />
      {left !== undefined && <circle cx={20} cy={-9} r={4} fill={lamp(left)} stroke={TPAL.ink} strokeWidth={1.3} />}
      {right !== undefined && <circle cx={20} cy={9} r={4} fill={lamp(right)} stroke={TPAL.ink} strokeWidth={1.3} />}
      {eyes && [-6, 6].map((dy) => <rect key={dy} x={16} y={dy - 4} width={6} height={8} rx={2} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.2} />)}
    </g>
  );
}

/** Segundos desde que empieza la prueba; con movimiento reducido, infinito: se ve directamente el final. */
export function useTrialTime(active: boolean): number {
  const reduced = useReducedMotion();
  const clock = useLiveClock(active, 1);
  return reduced ? Infinity : clock;
}
