"use client";

import { C } from "../kit";

/** Piezas comunes del tema 5 «Movimiento ondulatorio» de Física 2.º Bachillerato. */

/** Trazado SVG de una función: u de u0 a u1, llevada a píxeles con toX y toY. */
export function curvePath(fn: (u: number) => number, u0: number, u1: number, toX: (u: number) => number, toY: (v: number) => number, steps = 240) {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const u = u0 + ((u1 - u0) * i) / steps;
    return `${i ? "L" : "M"}${toX(u).toFixed(1)},${toY(fn(u)).toFixed(1)}`;
  }).join(" ");
}

/** Botón redondo dentro del dibujo que alterna entre opciones (teclado: Intro o espacio). */
export function SvgToggle({ x, y, label, value, text, color = C.point, onToggle }: { x: number; y: number; label: string; value: string; text: string; color?: string; onToggle: () => void }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${label}: ${value}`}
      style={{ cursor: "pointer" }}
      onClick={onToggle}
      onKeyDown={(ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          onToggle();
        }
      }}
    >
      <rect x={x - 34} y={y - 16} width={68} height={32} rx={16} fill="#fff" stroke={color} strokeWidth={2} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={16} fill={color}>
        {text}
      </text>
      <text x={x} y={y + 32} textAnchor="middle" fontSize={11} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}
