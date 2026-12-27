"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { decimalNumber } from "../format";
import { TPAL, q } from "../tec1/dibujo-tec";

/** Piezas comunes de Tecnología 3.º ESO (libreta): botones del dibujo, bandeja y pliego. */

/** Número con coma decimal para rótulos del dibujo. */
export const n = (v: number, digits = 2) => decimalNumber(v, digits).plain;

const activate = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    e.stopPropagation();
    fn();
  }
};

/** Parte pulsable del dibujo: `role="button"`, teclado (Intro y espacio) y sin cambiar de hoja. */
export function Press({
  label,
  onPress,
  disabled = false,
  pressed,
  children,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  pressed?: boolean;
  children: ReactNode;
}) {
  return (
    <g
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-pressed={pressed}
      aria-disabled={disabled || undefined}
      data-notebook-interactive="true"
      style={{ cursor: disabled ? "default" : "pointer" }}
      opacity={disabled ? 0.45 : 1}
      onClick={
        disabled
          ? undefined
          : (e) => {
              e.stopPropagation();
              onPress();
            }
      }
      onKeyDown={disabled ? undefined : activate(onPress)}
    >
      {children}
    </g>
  );
}

/** Ficha de la bandeja de piezas: nombre, dato y una muestra de color. */
export function TrayCard({
  x,
  y,
  w = 132,
  h = 30,
  title,
  sub,
  swatch,
  active = false,
  label,
  onPress,
  disabled = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  title: string;
  sub?: string;
  swatch: string;
  active?: boolean;
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Press label={label} onPress={onPress} disabled={disabled} pressed={active}>
      <rect x={q(x)} y={q(y)} width={w} height={h} rx={6} fill={active ? TPAL.accentSoft : "#ffffff"} stroke={active ? TPAL.accent : TPAL.panelBorder} strokeWidth={active ? 1.6 : 1.1} />
      <rect x={q(x + 6)} y={q(y + h / 2 - 7)} width={14} height={14} rx={3} fill={swatch} stroke={TPAL.ink} strokeOpacity={0.4} strokeWidth={0.8} pointerEvents="none" />
      <text x={q(x + 27)} y={q(y + (sub ? 12 : h / 2 + 4))} fontSize={10.5} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
        {title}
      </text>
      {sub && (
        <text x={q(x + 27)} y={q(y + h - 5)} fontSize={9.5} fill={TPAL.muted} pointerEvents="none">
          {sub}
        </text>
      )}
    </Press>
  );
}

export type SpecStatus = "pending" | "ok" | "fail";

/** Fila del pliego de condiciones: requisito, valor medido y marca de cumple o no cumple. */
export function SpecRow({ x, y, w, label, value, status }: { x: number; y: number; w: number; label: string; value?: string; status: SpecStatus }) {
  const color = status === "ok" ? TPAL.ok : status === "fail" ? TPAL.warn : TPAL.muted;
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={w} height={22} rx={5} fill={status === "ok" ? TPAL.okSoft : status === "fail" ? TPAL.warnSoft : "#ffffff"} stroke={color} strokeWidth={1} />
      <circle cx={q(x + 11)} cy={q(y + 11)} r={6} fill={status === "pending" ? "#ffffff" : color} stroke={color} strokeWidth={1.2} />
      {status === "ok" && <path d={`M${q(x + 8)},${q(y + 11)} l2.2,2.4 l4,-4.8`} fill="none" stroke="#ffffff" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />}
      {status === "fail" && <path d={`M${q(x + 8.5)},${q(y + 8.5)} l5,5 M${q(x + 13.5)},${q(y + 8.5)} l-5,5`} stroke="#ffffff" strokeWidth={1.6} strokeLinecap="round" />}
      <text x={q(x + 23)} y={q(y + 15)} fontSize={10.5} fontWeight={600} fill={TPAL.ink}>
        {label}
      </text>
      {value && (
        <text x={q(x + w - 8)} y={q(y + 15)} textAnchor="end" fontSize={10.5} fontWeight={700} fill={color}>
          {value}
        </text>
      )}
    </g>
  );
}

/** Rótulo pequeño de sección dentro del dibujo (en mayúsculas, gris). */
export function Caption({ x, y, text, anchor = "start" }: { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={q(x)} y={q(y)} textAnchor={anchor} fontSize={9.5} fontWeight={700} letterSpacing={0.5} fill={TPAL.muted} pointerEvents="none">
      {text.toUpperCase()}
    </text>
  );
}
