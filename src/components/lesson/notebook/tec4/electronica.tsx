"use client";

import type { ReactNode } from "react";
import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";

/** Piezas del tema 04 de Tecnología 4.º ESO: pantalla de osciloscopio, bobina, rotor e integrado. */

/** Trazado de una señal: `f` recibe el avance de 0 a 1 y devuelve la altura en px sobre el eje (positiva hacia arriba). */
export function wavePath(f: (u: number) => number, x: number, y: number, w: number, steps = 160): string {
  return Array.from({ length: steps + 1 }, (_, k) => `${k ? "L" : "M"}${q(x + (w * k) / steps)},${q(y - f(k / steps))}`).join(" ");
}

/** Pantalla con cuadrícula; lo que se dibuja dentro queda recortado. `zero` es la altura del eje de tiempos. */
export function Pantalla({ id, x, y, w, h, zero, cols = 8, children }: { id: string; x: number; y: number; w: number; h: number; zero: number; cols?: number; children?: ReactNode }) {
  return (
    <g pointerEvents="none">
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx={6} />
      </clipPath>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={TPAL.panel} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: cols - 1 }, (_, k) => (
          <line key={k} x1={q(x + (w * (k + 1)) / cols)} x2={q(x + (w * (k + 1)) / cols)} y1={y} y2={y + h} stroke={TPAL.blueprintGrid} strokeWidth={1} />
        ))}
        <line x1={x} x2={x + w} y1={zero} y2={zero} stroke={TPAL.steelDark} strokeWidth={1.4} />
        {children}
      </g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="none" stroke={TPAL.steelStroke} strokeWidth={1.8} />
    </g>
  );
}

/** Rotor de un alternador con `pairs` pares de polos; el ángulo va en radianes. */
export function Rotor({ x, y, r, pairs, angle = 0 }: { x: number; y: number; r: number; pairs: number; angle?: number }) {
  const poles = pairs * 2;
  const step = (2 * Math.PI) / poles;
  const at = (a: number, rr: number) => `${q(rr * Math.cos(a))},${q(rr * Math.sin(a))}`;
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) rotate(${q((angle * 180) / Math.PI)})`}>
      {Array.from({ length: poles }, (_, k) => (
        <path key={k} d={`M0,0 L${at((k - 0.5) * step, r)} A${r},${r} 0 0 1 ${at((k + 0.5) * step, r)} Z`} fill={k % 2 ? "#60a5fa" : "#f87171"} stroke={TPAL.ink} strokeWidth={1.4} strokeLinejoin="round" />
      ))}
      <circle r={r * 0.2} fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={1.4} />
    </g>
  );
}

/** Bobina vertical de `turns` vueltas sobre la columna de un núcleo de ancho `w`, centrada en (x, y). */
export function Coil({ x, y, w, h, turns, color = TPAL.copperMid }: { x: number; y: number; w: number; h: number; turns: number; color?: string }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: turns }, (_, k) => {
        const yy = y - h / 2 + ((k + 0.5) * h) / turns;
        return <path key={k} d={`M${q(x - w / 2 - 3)},${q(yy + 1.5)} L${q(x + w / 2 + 3)},${q(yy - 1.5)}`} stroke={color} strokeWidth={q(Math.min(5, (h / turns) * 0.7))} strokeLinecap="round" />;
      })}
    </g>
  );
}

/** Integrado de ocho patillas visto desde arriba, con la muesca arriba y el pin 1 a su izquierda. */
export function Chip8({ x, y, name, k = 1, numbers = true }: { x: number; y: number; name: string; k?: number; numbers?: boolean }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
      {[0, 1, 2, 3].flatMap((i) =>
        [-1, 1].map((s) => (
          <g key={`${i}${s}`}>
            <rect x={s < 0 ? -38 : 28} y={-31 + i * 18} width={10} height={8} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={0.9} />
          </g>
        )),
      )}
      <rect x={-28} y={-38} width={56} height={76} rx={3} fill="#334155" stroke={TPAL.ink} strokeWidth={1.6} />
      <path d="M-7,-38 A7,7 0 0 0 7,-38 Z" fill={TPAL.panel} stroke={TPAL.ink} strokeWidth={1.2} />
      {numbers &&
        [0, 1, 2, 3].flatMap((i) =>
          [-1, 1].map((s) => (
            <T key={`t${i}${s}`} x={s * 20} y={-23 + i * 18} size={10} bold color="#e2e8f0">
              {String(s < 0 ? i + 1 : 8 - i)}
            </T>
          )),
        )}
      <T x={0} y={5} size={14} bold color="#ffffff">
        {name}
      </T>
    </g>
  );
}
