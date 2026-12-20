"use client";

import type { ReactNode } from "react";
import { C } from "../kit";

import { hsub } from "../svg-sub";
/** Piezas de dibujo del Tema 1 (Transformadores) de Máquinas Eléctricas. */

export const LEVEL = "Máquinas Eléctricas; Tema 1";

/**
 * Redondea una coordenada a centésimas: las funciones trigonométricas pueden diferir en el último
 * decimal entre el servidor y el navegador, y eso rompe la hidratación.
 */
export const q = (v: number) => Math.round(v * 100) / 100;

/** Núcleo de columnas con su ventana, de (x, y) a (x + w, y + h). */
export function Core({ x, y, w, h, t = 26 }: { x: number; y: number; w: number; h: number; t?: number }) {
  return (
    <path
      d={`M${x},${y} h${w} v${h} h${-w} Z M${x + t},${y + t} v${h - 2 * t} h${w - 2 * t} v${-(h - 2 * t)} Z`}
      fill="#dfe5ee"
      fillRule="evenodd"
      stroke={C.muted}
      strokeWidth={1.5}
    />
  );
}

/** Bobina dibujada sobre una columna vertical centrada en `cx`, de `y0` a `y1`, con `turns` espiras visibles. */
export function Coil({ cx, y0, y1, turns, color, width = 40 }: { cx: number; y0: number; y1: number; turns: number; color: string; width?: number }) {
  const gap = (y1 - y0) / turns;
  return (
    <g>
      {Array.from({ length: turns }, (_, k) => (
        <rect key={k} x={cx - width / 2} y={y0 + k * gap + 1} width={width} height={Math.max(2, gap - 2)} rx={3} fill="#fffef7" stroke={color} strokeWidth={1.6} />
      ))}
    </g>
  );
}

/** Flecha recta de (x1, y1) a (x2, y2). */
export function Arrow({ x1, y1, x2, y2, color, width = 2.4, dashed = false, label, lx = 0, ly = 0 }: {
  x1: number; y1: number; x2: number; y2: number; color: string; width?: number; dashed?: boolean; label?: ReactNode; lx?: number; ly?: number;
}) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const len = Math.hypot(x2 - x1, y2 - y1);
  const head = Math.min(10, len / 2);
  const p = (s: number) => `${q(x2 - head * Math.cos(a + s))},${q(y2 - head * Math.sin(a + s))}`;
  return (
    <g>
      <line x1={q(x1)} y1={q(y1)} x2={q(x2)} y2={q(y2)} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 4" : undefined} />
      {len > 2 && <polygon points={`${q(x2)},${q(y2)} ${p(0.4)} ${p(-0.4)}`} fill={color} />}
      {label && (
        <text x={q((x1 + x2) / 2 + lx)} y={q((y1 + y2) / 2 + ly)} fontSize={13} fill={color} textAnchor="middle">
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

/** Barra horizontal con su rótulo a la izquierda y el valor a la derecha. */
export function Bar({ x, y, w, value, max, color, label, text }: { x: number; y: number; w: number; value: number; max: number; color: string; label: string; text: string }) {
  const fill = Math.max(0, Math.min(1, value / max)) * w;
  return (
    <g>
      <text x={x - 8} y={y + 12} textAnchor="end" fontSize={12} fill={C.ink}>
        {hsub(label)}
      </text>
      <rect x={x} y={y} width={w} height={16} rx={4} fill="#f1efe6" stroke={C.muted} strokeWidth={1} />
      <rect x={x} y={y} width={fill} height={16} rx={4} fill={color} opacity={0.75} />
      <text x={x + w + 8} y={y + 12} fontSize={12} fill={color}>
        {hsub(text)}
      </text>
    </g>
  );
}

/** Interruptor o selector pulsable dibujado: un recuadro con texto. */
export function Toggle({ x, y, w, label, on, color, onPress }: { x: number; y: number; w: number; label: string; on?: boolean; color: string; onPress: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
      data-notebook-interactive="true"
      style={{ cursor: "pointer" }}
      onClick={onPress}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={28} rx={6} fill={on ? `${color}22` : "#fffef7"} stroke={color} strokeWidth={on ? 2 : 1.2} />
      <text x={x + w / 2} y={y + 19} textAnchor="middle" fontSize={13} fill={color}>
        {hsub(label)}
      </text>
    </g>
  );
}
