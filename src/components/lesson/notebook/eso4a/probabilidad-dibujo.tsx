"use client";

import type { ReactNode } from "react";
import { C } from "../kit";
import { DieFace } from "../naturales-1eso/azar";

/** Un elemento pulsable del dibujo (casilla, cara, rama…): botón accesible con Intro y espacio. */
export function Tap({ label, pressed, onTap, children }: { label: string; pressed: boolean; onTap: () => void; children: ReactNode }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      style={{ cursor: "pointer" }}
      onClick={onTap}
      onKeyDown={(ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          onTap();
        }
      }}
    >
      {children}
    </g>
  );
}

/**
 * Tabla de dos dados: filas = dado rojo (1 a 6), columnas = dado verde.
 * `text(r, v)` es lo que se escribe en cada casilla; `on` las casillas
 * resaltadas; con `onTap`, cada casilla se puede marcar.
 */
export function DiceGrid({
  x = 120,
  y = 40,
  s = 38,
  text,
  on = [],
  color = C.point,
  onTap,
}: {
  x?: number;
  y?: number;
  s?: number;
  text?: (r: number, v: number) => string;
  on?: number[];
  color?: string;
  onTap?: (i: number) => void;
}) {
  const face = s * 0.7;
  return (
    <g>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <g key={`v${n}`} pointerEvents="none">
          <DieFace x={x + (n - 1) * s + (s - face) / 2} y={y - face - 6} s={face} n={n} color={C.tangent} on />
          <DieFace x={x - face - 6} y={y + (n - 1) * s + (s - face) / 2} s={face} n={n} color={C.derivative} on />
        </g>
      ))}
      {Array.from({ length: 36 }, (_, i) => {
        const r = Math.floor(i / 6) + 1,
          v = (i % 6) + 1;
        const lit = on.includes(i);
        const cell = (
          <g>
            <rect x={x + (v - 1) * s} y={y + (r - 1) * s} width={s} height={s} fill={lit ? `${color}44` : "#fffef7"} stroke={lit ? color : "#c9d3e0"} strokeWidth={lit ? 2 : 1} />
            {text && (
              <text x={x + (v - 1) * s + s / 2} y={y + (r - 1) * s + s / 2 + 5} textAnchor="middle" fontSize={13} fontWeight={lit ? 700 : 500} fill={lit ? color : C.ink}>
                {text(r, v)}
              </text>
            )}
          </g>
        );
        return onTap ? (
          <Tap key={i} label={`Casilla rojo ${r}, verde ${v}`} pressed={lit} onTap={() => onTap(i)}>
            {cell}
          </Tap>
        ) : (
          <g key={i} pointerEvents="none">
            {cell}
          </g>
        );
      })}
    </g>
  );
}

/** Alterna un elemento en una lista (marcar o desmarcar). */
export const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
