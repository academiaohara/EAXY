"use client";

import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { useEffect, useId, useState } from "react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { decimalNumber } from "../format";
import { arrowHeadPath } from "../kit";

/**
 * Kit de ilustración técnica de ingeniería y simulación en tiempo real para Tecnología.
 * Pensado para el lienzo `viewBox="0 0 480 320"` de la libreta: materiales con volumen 2.5D,
 * cotas ISO, vectores de fuerza, placas de telemetría y controles integrados en el propio objeto.
 */

/** Redondeo a 2 decimales para evitar diferencias de coma flotante entre SSR y cliente. */
export const q = (n: number): number => Math.round(n * 100) / 100;

/** Prefijo único para IDs de `<defs>` (evita colisiones cuando hay varias hojas o SVGs). */
export function useTecId(): string {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

/**
 * Reloj en tiempo real en segundos desde 0.
 * Empieza siempre en 0 en el primer pintado (SSR e hidratación idénticos) y se detiene
 * automáticamente cuando el usuario prefiere reducir el movimiento o `active` es false.
 */
export function useLiveClock(active = true, speed = 1): number {
  const reduced = useReducedMotion();
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!active || reduced) return;
    let frame = 0;
    let start: number | null = null;
    const tick = (now: number) => {
      start ??= now;
      setSeconds(((now - start) / 1000) * speed);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduced, speed]);

  return active && !reduced ? seconds : 0;
}

/** Paleta técnica de ingeniería y taller (coherente con las tintas de la libreta). */
export const TPAL = {
  blueprint: "#1d5bbf",
  blueprintSoft: "#edf4ff",
  blueprintGrid: "#dce8f8",
  blueprintDark: "#123c82",

  woodLight: "#f4dfb8",
  woodMid: "#e2be82",
  woodDark: "#b88746",
  woodStroke: "#7c5321",
  woodGrain: "#c99a58",

  steelLight: "#f1f5f9",
  steelMid: "#cbd5e1",
  steelDark: "#94a3b8",
  steelStroke: "#475569",

  copperLight: "#fde2b8",
  copperMid: "#d97706",
  copperDark: "#92400e",

  stoneLight: "#eceae6",
  stoneMid: "#d6d3cd",
  stoneDark: "#a8a29e",
  stoneStroke: "#57534e",

  ok: "#167a3f",
  okSoft: "#e6f6ec",
  warn: "#c2410c",
  warnSoft: "#fff1ea",
  accent: "#7e3fa0",
  accentSoft: "#f5ecfa",
  water: "#0284c7",
  waterSoft: "#e0f2fe",

  ink: "#121a3d",
  muted: "#64748b",
  panel: "#f8fafc",
  panelBorder: "#cbd5e1",
} as const;

/** Definiciones reutilizables de materiales, patrón CAD y sombra suave para un `<svg>`. */
export function TecDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-wood`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={TPAL.woodLight} />
        <stop offset="55%" stopColor={TPAL.woodMid} />
        <stop offset="100%" stopColor={TPAL.woodDark} />
      </linearGradient>
      <linearGradient id={`${id}-wood-side`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={TPAL.woodMid} />
        <stop offset="100%" stopColor={TPAL.woodDark} />
      </linearGradient>
      <linearGradient id={`${id}-steel`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={TPAL.steelLight} />
        <stop offset="55%" stopColor={TPAL.steelMid} />
        <stop offset="100%" stopColor={TPAL.steelDark} />
      </linearGradient>
      <linearGradient id={`${id}-steel-dark`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={TPAL.steelMid} />
        <stop offset="100%" stopColor={TPAL.steelStroke} />
      </linearGradient>
      <linearGradient id={`${id}-stone`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={TPAL.stoneLight} />
        <stop offset="60%" stopColor={TPAL.stoneMid} />
        <stop offset="100%" stopColor={TPAL.stoneDark} />
      </linearGradient>
      <linearGradient id={`${id}-blueprint`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#eff6ff" />
        <stop offset="100%" stopColor="#dbeafe" />
      </linearGradient>
      <linearGradient id={`${id}-water`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.92" />
      </linearGradient>
      <linearGradient id={`${id}-copper`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={TPAL.copperLight} />
        <stop offset="55%" stopColor={TPAL.copperMid} />
        <stop offset="100%" stopColor={TPAL.copperDark} />
      </linearGradient>
      <linearGradient id={`${id}-ok-bar`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4ade80" />
        <stop offset="100%" stopColor={TPAL.ok} />
      </linearGradient>
      <linearGradient id={`${id}-warn-bar`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fb923c" />
        <stop offset="100%" stopColor={TPAL.warn} />
      </linearGradient>
      <pattern id={`${id}-cad-grid`} width={16} height={16} patternUnits="userSpaceOnUse">
        <path d="M16,0 L0,0 0,16" fill="none" stroke="#e2ecf8" strokeWidth={0.7} />
      </pattern>
      <pattern id={`${id}-warn-hatch`} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1={0} y1={0} x2={0} y2={8} stroke={TPAL.warn} strokeWidth={2} strokeOpacity={0.45} />
      </pattern>
      <filter id={`${id}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx={0} dy={2} stdDeviation={2} floodColor="#0f172a" floodOpacity={0.12} />
      </filter>
    </defs>
  );
}

/** Lámina técnica de fondo con rejilla CAD sutil, marco limpio y rótulo superior opcional. */
export function CadBackdrop({
  id,
  x = 8,
  y = 8,
  w = 464,
  h = 304,
  title,
}: {
  id: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  title?: string;
}) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} rx={10} fill={TPAL.panel} stroke={TPAL.panelBorder} strokeWidth={1.1} />
      <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx={9} fill={`url(#${id}-cad-grid)`} />
      {title && (
        <g>
          <rect x={x + 10} y={y + 8} width={Math.min(w - 20, title.length * 6.4 + 18)} height={18} rx={4} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={0.9} />
          <text x={x + 19} y={y + 20} fontSize={9.5} fontWeight={700} letterSpacing={0.5} fill={TPAL.muted}>
            {title.toUpperCase()}
          </text>
        </g>
      )}
    </g>
  );
}

/** Línea de cota ISO con líneas auxiliares, flechas simétricas y pastilla central limpia. */
export function DimLine({
  x1,
  y1,
  x2,
  y2,
  label,
  offset = 14,
  color = TPAL.blueprint,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label: string;
  offset?: number;
  color?: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;
  const nx = -dy / len;
  const ny = dx / len;
  const ax1 = q(x1 + nx * offset);
  const ay1 = q(y1 + ny * offset);
  const ax2 = q(x2 + nx * offset);
  const ay2 = q(y2 + ny * offset);
  const mx = q((ax1 + ax2) / 2);
  const my = q((ay1 + ay2) / 2);
  const pillW = Math.max(30, label.length * 6.4 + 12);
  const extSign = offset >= 0 ? 1 : -1;

  return (
    <g pointerEvents="none">
      <line x1={q(x1)} y1={q(y1)} x2={q(ax1 + nx * extSign * 4)} y2={q(ay1 + ny * extSign * 4)} stroke={color} strokeWidth={0.9} strokeOpacity={0.55} />
      <line x1={q(x2)} y1={q(y2)} x2={q(ax2 + nx * extSign * 4)} y2={q(ay2 + ny * extSign * 4)} stroke={color} strokeWidth={0.9} strokeOpacity={0.55} />
      <line x1={ax1} y1={ay1} x2={ax2} y2={ay2} stroke={color} strokeWidth={1.3} />
      <path d={arrowHeadPath(ax2, ay2, ax1, ay1, 7, 0.45)} fill={color} />
      <path d={arrowHeadPath(ax1, ay1, ax2, ay2, 7, 0.45)} fill={color} />
      <rect x={q(mx - pillW / 2)} y={q(my - 9)} width={pillW} height={18} rx={4} fill="#ffffff" stroke={color} strokeWidth={0.9} />
      <text x={mx} y={q(my + 3.5)} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={color}>
        {label}
      </text>
    </g>
  );
}

/** Vector de fuerza o flujo con punta simétrica orientada por la tangente. */
export function ForceArrow({
  x1,
  y1,
  x2,
  y2,
  label,
  color,
  width = 2.6,
  dashed = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
  color: string;
  width?: number;
  dashed?: boolean;
}) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 2) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const headSize = Math.max(7.5, width * 3.1);
  const stopX = q(x2 - ux * (headSize * 0.65));
  const stopY = q(y2 - uy * (headSize * 0.65));
  const mx = q((x1 + x2) / 2 - uy * 11);
  const my = q((y1 + y2) / 2 + ux * 11);

  return (
    <g pointerEvents="none">
      <line
        x1={q(x1)}
        y1={q(y1)}
        x2={stopX}
        y2={stopY}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "5 4" : undefined}
      />
      <path d={arrowHeadPath(x1, y1, x2, y2, headSize, 0.48)} fill={color} />
      {label && (
        <text x={mx} y={my} textAnchor="middle" dominantBaseline="central" fontSize={10.5} fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

const BADGE_STYLES = {
  neutral: { bg: "#ffffff", border: TPAL.panelBorder, text: TPAL.ink },
  blue: { bg: TPAL.blueprintSoft, border: TPAL.blueprint, text: TPAL.blueprintDark },
  ok: { bg: TPAL.okSoft, border: TPAL.ok, text: TPAL.ok },
  warn: { bg: TPAL.warnSoft, border: TPAL.warn, text: TPAL.warn },
  accent: { bg: TPAL.accentSoft, border: TPAL.accent, text: TPAL.accent },
} as const;

/** Pastilla compacta de telemetría en vivo dentro del dibujo. */
export function Badge({
  x,
  y,
  text,
  tone = "neutral",
  anchor = "middle",
  w,
}: {
  x: number;
  y: number;
  text: string;
  tone?: keyof typeof BADGE_STYLES;
  anchor?: "start" | "middle" | "end";
  w?: number;
}) {
  const st = BADGE_STYLES[tone];
  const width = w ?? Math.max(54, text.length * 6.3 + 18);
  const rx = anchor === "start" ? x : anchor === "end" ? x - width : x - width / 2;
  return (
    <g pointerEvents="none">
      <rect x={q(rx)} y={q(y - 11)} width={q(width)} height={22} rx={6} fill={st.bg} stroke={st.border} strokeWidth={1.1} />
      <text x={q(rx + width / 2)} y={q(y + 4)} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={st.text}>
        {text}
      </text>
    </g>
  );
}

const onActivate = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

/** Interruptor o selector SVG accesible para explorar simulaciones sobre el propio dibujo. */
export function ToggleChip({
  x,
  y,
  w,
  h = 24,
  label,
  active,
  color = TPAL.blueprint,
  onClick,
  ariaLabel,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  active: boolean;
  color?: string;
  onClick: () => void;
  ariaLabel?: string;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-pressed={active}
      aria-label={ariaLabel ?? label}
      data-notebook-interactive="true"
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={onActivate(onClick)}
    >
      <rect
        x={q(x)}
        y={q(y)}
        width={q(w)}
        height={q(h)}
        rx={6}
        fill={active ? color : "#ffffff"}
        stroke={active ? color : TPAL.panelBorder}
        strokeWidth={1.3}
      />
      <text
        x={q(x + w / 2)}
        y={q(y + h / 2 + 3.5)}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={600}
        fill={active ? "#ffffff" : TPAL.ink}
        pointerEvents="none"
      >
        {label}
      </text>
    </g>
  );
}

/** Prisma 2.5D limpio con cara frontal, cara superior y lateral derecha. */
export function IsoBlock({
  x,
  y,
  w,
  h,
  dx = 6,
  dy = -5,
  frontFill,
  topFill,
  sideFill,
  stroke = TPAL.ink,
  strokeWidth = 1.2,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  dx?: number;
  dy?: number;
  frontFill: string;
  topFill: string;
  sideFill: string;
  stroke?: string;
  strokeWidth?: number;
  children?: ReactNode;
}) {
  if (w <= 0 || h <= 0) return null;
  return (
    <g>
      <polygon
        points={`${q(x)},${q(y)} ${q(x + dx)},${q(y + dy)} ${q(x + w + dx)},${q(y + dy)} ${q(x + w)},${q(y)}`}
        fill={topFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <polygon
        points={`${q(x + w)},${q(y)} ${q(x + w + dx)},${q(y + dy)} ${q(x + w + dx)},${q(y + h + dy)} ${q(x + w)},${q(y + h)}`}
        fill={sideFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <rect
        x={q(x)}
        y={q(y)}
        width={q(w)}
        height={q(h)}
        fill={frontFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {children}
    </g>
  );
}

const fmtRail = (v: number) => decimalNumber(Math.abs(v), 2).plain;

/**
 * Riel de control técnico integrado en el lienzo SVG.
 * Mantiene `aria-label` con formato `<label>: <valor>` y responde a arrastre y flechas de teclado
 * deteniendo la propagación para no activar el cambio de hoja del lector.
 */
export function TechRail({
  x0,
  y,
  width,
  min,
  max,
  step = 1,
  value,
  label,
  unit = "",
  color = TPAL.blueprint,
  onChange,
}: {
  x0: number;
  y: number;
  width: number;
  min: number;
  max: number;
  step?: number;
  value: number;
  label: string;
  unit?: string;
  color?: string;
  onChange: (v: number) => void;
}) {
  const n = Math.max(1, Math.round((max - min) / step));
  const px = width / n;
  const kx = q(x0 + ((value - min) / step) * px);
  const clampStep = (raw: number) => {
    const snapped = min + Math.round((raw - min) / step) * step;
    return Math.max(min, Math.min(max, Math.round(snapped * 1000) / 1000));
  };

  const moveFromPointer = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM?.();
    if (!svg || !matrix) return;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const local = pt.matrixTransform(matrix.inverse());
    const v = min + ((local.x - x0) / width) * (max - min);
    onChange(clampStep(v));
  };

  const onKeyDown = (e: KeyboardEvent<SVGGElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    e.stopPropagation();
    if (e.key === "Home") return onChange(min);
    if (e.key === "End") return onChange(max);
    const dir = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : -1;
    onChange(clampStep(value + dir * step));
  };

  const aria = `${label}: ${fmtRail(value)}${unit ? ` ${unit}` : ""}`;

  return (
    <g>
      <text x={q(x0 - 10)} y={q(y + 4)} textAnchor="end" fontSize={11.5} fontWeight={600} fill={color}>
        {label}
      </text>
      <rect x={q(x0)} y={q(y - 3)} width={q(width)} height={6} rx={3} fill="#e2e8f0" stroke={TPAL.panelBorder} strokeWidth={0.8} />
      <rect x={q(x0)} y={q(y - 3)} width={q(Math.max(0, kx - x0))} height={6} rx={3} fill={color} fillOpacity={0.85} />
      {n <= 15 &&
        Array.from({ length: n + 1 }, (_, i) => (
          <line key={i} x1={q(x0 + i * px)} x2={q(x0 + i * px)} y1={q(y - 6)} y2={q(y + 6)} stroke={TPAL.muted} strokeWidth={0.9} strokeOpacity={0.6} />
        ))}
      <text x={q(x0 + width + 10)} y={q(y + 4)} fontSize={12} fontWeight={700} fill={color}>
        {`${fmtRail(value)}${unit ? ` ${unit}` : ""}`}
      </text>
      <g
        role="button"
        tabIndex={0}
        aria-label={aria}
        data-notebook-interactive="true"
        style={{ cursor: "ew-resize" }}
        onPointerDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          e.currentTarget.focus();
          e.currentTarget.setPointerCapture?.(e.pointerId);
          moveFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
            e.preventDefault();
            moveFromPointer(e);
          }
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
            e.currentTarget.releasePointerCapture?.(e.pointerId);
          }
        }}
        onKeyDown={onKeyDown}
      >
        <rect x={q(x0 - 10)} y={q(y - 14)} width={q(width + 20)} height={28} fill="transparent" />
        <circle cx={kx} cy={q(y)} r={9.5} fill={color} fillOpacity={0.18} />
        <rect x={q(kx - 5)} y={q(y - 9)} width={10} height={18} rx={3.5} fill="#ffffff" stroke={color} strokeWidth={2} />
        <line x1={q(kx - 1.5)} x2={q(kx - 1.5)} y1={q(y - 4)} y2={q(y + 4)} stroke={color} strokeWidth={1.1} />
        <line x1={q(kx + 1.5)} x2={q(kx + 1.5)} y1={q(y - 4)} y2={q(y + 4)} stroke={color} strokeWidth={1.1} />
      </g>
    </g>
  );
}
