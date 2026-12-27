"use client";

import { PAPER } from "../tec1/circuitos";
import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "./hoja";
import { n } from "./piezas";

/** Símbolos electrónicos normalizados del tema 04 de Tecnología 3.º ESO. Los cables se dibujan debajo, con `CurrentFlow`. */

/** Resistencia en ohmios escrita como en el taller: 470 Ω, 4,7 kΩ. */
export const ohms = (r: number) => (r >= 1e6 ? `${n(r / 1e6)} MΩ` : r >= 1000 ? `${n(r / 1000)} kΩ` : `${n(r)} Ω`);

/** Flecha fina para luz, señales y llamadas. */
export function Flecha({ x1, y1, x2, y2, color = TPAL.ink, width = 1.5, head = 5 }: { x1: number; y1: number; x2: number; y2: number; color?: string; width?: number; head?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const bx = x2 - ux * head * 1.5;
  const by = y2 - uy * head * 1.5;
  return (
    <g pointerEvents="none">
      <line x1={q(x1)} y1={q(y1)} x2={q(bx)} y2={q(by)} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${q(x2)},${q(y2)} L${q(bx - uy * head * 0.8)},${q(by + ux * head * 0.8)} L${q(bx + uy * head * 0.8)},${q(by - ux * head * 0.8)} Z`} fill={color} />
    </g>
  );
}

export type ResKind = "fija" | "ldr" | "ntc" | "pot";

/** Resistencia de 44 × 16 centrada en (x, y). LDR: flechas de luz; NTC: trazo con pie; potenciómetro: flecha cruzada. */
export function Res({ x, y, v = false, kind = "fija", label, color = TPAL.ink, fill = PAPER, size = 12.5 }: { x: number; y: number; v?: boolean; kind?: ResKind; label?: string; color?: string; fill?: string; size?: number }) {
  const w = v ? 16 : 44;
  const h = v ? 44 : 16;
  return (
    <g pointerEvents="none">
      <rect x={q(x - w / 2)} y={q(y - h / 2)} width={w} height={h} rx={1.5} fill={fill} stroke={color} strokeWidth={2} />
      {kind === "ldr" && (
        <g>
          <Flecha x1={x - w / 2 - 22} y1={y - 22} x2={x - w / 2 - 4} y2={y - 9} color={TPAL.copperMid} />
          <Flecha x1={x - w / 2 - 22} y1={y - 8} x2={x - w / 2 - 4} y2={y + 5} color={TPAL.copperMid} />
        </g>
      )}
      {kind === "ntc" && <path d={`M${q(x - w / 2 - 14)},${q(y + 18)} h8 L${q(x + w / 2 + 8)},${q(y - 16)}`} fill="none" stroke={TPAL.warn} strokeWidth={1.8} />}
      {kind === "pot" && <Flecha x1={x - w / 2 - 9} y1={y + 16} x2={x + w / 2 + 9} y2={y - 16} color={TPAL.accent} width={1.8} />}
      {label && (
        <T x={v ? x + 17 : x} y={v ? y + 4 : y - 15} anchor={v ? "start" : "middle"} size={size} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
}

export const LED_RED = "#ef4444";
export const LED_BLUE = "#3b82f6";

/** Diodo o LED centrado en (x, y). Con `rot` 0 la corriente pasa hacia la derecha; con 90, hacia abajo. */
export function Led({ x, y, rot = 0, color = LED_RED, on = false, glow = 1, burnt = false, plain = false, ink = TPAL.ink }: { x: number; y: number; rot?: number; color?: string; on?: boolean; glow?: number; burnt?: boolean; plain?: boolean; ink?: string }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) rotate(${rot})`}>
      {on && !plain && <circle r={24} fill={color} fillOpacity={q(0.12 + 0.2 * glow)} />}
      <path d="M-10,-11 L10,0 L-10,11 Z" fill={burnt ? "#64748b" : on && !plain ? color : PAPER} fillOpacity={on && !plain && !burnt ? q(0.35 + 0.65 * glow) : 1} stroke={ink} strokeWidth={1.9} strokeLinejoin="round" />
      <line x1={10} x2={10} y1={-11} y2={11} stroke={ink} strokeWidth={2.4} />
      {!plain && (
        <g>
          <Flecha x1={-3} y1={-14} x2={5} y2={-26} color={on ? color : ink} head={4} />
          <Flecha x1={6} y1={-14} x2={14} y2={-26} color={on ? color : ink} head={4} />
        </g>
      )}
      {burnt && <path d="M-13,-13 L13,13 M13,-13 L-13,13" stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />}
    </g>
  );
}

/** Transistor NPN: base en (x − 28, y), colector en (x + 10, y − 28) y emisor en (x + 10, y + 28). */
export function Npn({ x, y, on = false, burnt = false }: { x: number; y: number; on?: boolean; burnt?: boolean }) {
  const c = burnt ? TPAL.warn : TPAL.ink;
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)})`}>
      <circle r={25} fill={burnt ? TPAL.warnSoft : on ? TPAL.okSoft : PAPER} stroke={c} strokeWidth={1.8} />
      <path d="M-28,0 H-8 M-8,-7 L10,-18 V-28 M-8,7 L10,18 V28" fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
      <line x1={-8} x2={-8} y1={-14} y2={14} stroke={c} strokeWidth={3.4} />
      <path d="M8,16.8 L-1,15.4 L3.4,8.8 Z" fill={c} />
      {burnt && <path d="M-15,-15 L15,15 M15,-15 L-15,15" stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />}
    </g>
  );
}

/** Condensador sobre un cable vertical, con la placa positiva hueca si es electrolítico. `flip` la pone abajo. */
export function Cap({ x, y, polar = false, flip = false, color = TPAL.ink }: { x: number; y: number; polar?: boolean; flip?: boolean; color?: string }) {
  const s = flip ? -1 : 1;
  return (
    <g pointerEvents="none">
      <rect x={q(x - 18)} y={q(y - 5)} width={36} height={10} fill={PAPER} />
      {polar ? <rect x={q(x - 17)} y={q(y - s * 8 - 3)} width={34} height={6} fill={PAPER} stroke={color} strokeWidth={1.8} /> : <line x1={q(x - 17)} x2={q(x + 17)} y1={q(y - 5)} y2={q(y - 5)} stroke={color} strokeWidth={3.4} />}
      <line x1={q(x - 17)} x2={q(x + 17)} y1={q(y + s * 5)} y2={q(y + s * 5)} stroke={color} strokeWidth={polar ? 4.6 : 3.4} />
      {polar && (
        <T x={x - 25} y={y - s * 9 + 5} size={15} bold color={TPAL.warn}>
          +
        </T>
      )}
    </g>
  );
}

/** Masa o negativo de la pila. */
export function Gnd({ x, y }: { x: number; y: number }) {
  return <path d={`M${q(x - 12)},${q(y)} h24 M${q(x - 8)},${q(y + 5)} h16 M${q(x - 4)},${q(y + 10)} h8`} stroke={TPAL.ink} strokeWidth={2} strokeLinecap="round" pointerEvents="none" />;
}

/** Comparador: entrada + en (x − 30, y − 17), entrada − en (x − 30, y + 17) y salida en (x + 36, y). */
export function Comparator({ x, y, on = false }: { x: number; y: number; on?: boolean }) {
  return (
    <g pointerEvents="none">
      <path d={`M${q(x - 30)},${q(y - 36)} L${q(x + 36)},${q(y)} L${q(x - 30)},${q(y + 36)} Z`} fill={on ? TPAL.okSoft : PAPER} stroke={TPAL.ink} strokeWidth={2} strokeLinejoin="round" />
      <T x={x - 20} y={y - 11} size={17} bold color={TPAL.warn}>
        +
      </T>
      <T x={x - 20} y={y + 22} size={17} bold color={TPAL.blueprint}>
        −
      </T>
    </g>
  );
}

/** Pantalla de un aparato de medida. */
export function Display({ x, y, w = 84, text, tone = "neutral" }: { x: number; y: number; w?: number; text: string; tone?: "neutral" | "ok" | "warn" }) {
  const color = tone === "ok" ? "#86efac" : tone === "warn" ? "#fca5a5" : "#e2e8f0";
  return (
    <g pointerEvents="none">
      <rect x={q(x - w / 2)} y={q(y - 13)} width={w} height={26} rx={5} fill="#1e293b" stroke={TPAL.steelStroke} strokeWidth={1.4} />
      <T x={x} y={y + 5} size={14.5} bold color={color}>
        {text}
      </T>
    </g>
  );
}

/** Código de colores: el índice es la cifra. */
export const COLORS = [
  { name: "negro", hex: "#1f2937" },
  { name: "marrón", hex: "#8b4a1f" },
  { name: "rojo", hex: "#dc2626" },
  { name: "naranja", hex: "#f97316" },
  { name: "amarillo", hex: "#facc15" },
  { name: "verde", hex: "#16a34a" },
  { name: "azul", hex: "#2563eb" },
  { name: "violeta", hex: "#8b5cf6" },
  { name: "gris", hex: "#9ca3af" },
  { name: "blanco", hex: "#ffffff" },
] as const;
export const TOLERANCES = [
  { name: "oro", hex: "#c9a227", pct: 5 },
  { name: "plata", hex: "#c0c7d1", pct: 10 },
] as const;

/** Centro de cada banda, medido desde el centro de una resistencia de 200 de largo. */
export const BAND_X = [-62, -30, 2, 60] as const;

/** Resistencia de carbón vista de cerca; `bands` son los colores de las bandas ya pintadas. */
export function Carbon({ x, y, bands, k = 1 }: { x: number; y: number; bands: readonly string[]; k?: number }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
      <path d="M-124,0 H124" stroke={TPAL.steelDark} strokeWidth={5} strokeLinecap="round" />
      <path d="M-100,-18 Q-100,-29 -88,-29 H-70 Q-60,-29 -52,-23 H52 Q60,-29 70,-29 H88 Q100,-29 100,-18 V18 Q100,29 88,29 H70 Q60,29 52,23 H-52 Q-60,29 -70,29 H-88 Q-100,29 -100,18 Z" fill="#ecd9b0" stroke={TPAL.woodStroke} strokeWidth={1.8} />
      {bands.map((c, i) => {
        const h = i === 0 || i === 3 ? 26 : 22;
        return <rect key={i} x={BAND_X[i] - 7} y={-h} width={14} height={h * 2} fill={c} stroke={TPAL.ink} strokeOpacity={0.35} strokeWidth={0.8} />;
      })}
    </g>
  );
}
