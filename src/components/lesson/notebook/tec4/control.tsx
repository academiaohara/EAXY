"use client";

import type { ReactNode } from "react";
import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Pantalla } from "./electronica";

/** Piezas del tema 06 de Tecnología 4.º ESO: gráfica de respuesta, caja de bloque, horno simulado y robot. */

export const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export type Serie = { pts: readonly number[]; color: string; width?: number; dash?: string };

/** Gráfica de muestras a intervalos iguales, con consigna a trazos y franja admitida. Los rótulos van fuera. */
export function Grafica({ id, x, y, w, h, min, max, target, band, series, cols = 8, children }: { id: string; x: number; y: number; w: number; h: number; min: number; max: number; target?: number; band?: readonly [number, number]; series: readonly Serie[]; cols?: number; children?: ReactNode }) {
  const at = (v: number) => y + h - 5 - ((clamp(v, min - (max - min), max + (max - min)) - min) / (max - min)) * (h - 10);
  return (
    <Pantalla id={id} x={x} y={y} w={w} h={h} zero={at(min)} cols={cols}>
      {band && <rect x={x} y={q(at(band[1]))} width={w} height={q(at(band[0]) - at(band[1]))} fill={TPAL.okSoft} />}
      {target !== undefined && <path d={`M${x},${q(at(target))} H${x + w}`} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="6 5" />}
      {series.map((s, i) => (
        <path key={i} d={s.pts.map((v, k) => `${k ? "L" : "M"}${q(x + (w * k) / (s.pts.length - 1))},${q(at(v))}`).join(" ")} fill="none" stroke={s.color} strokeWidth={s.width ?? 2.8} strokeDasharray={s.dash} strokeLinejoin="round" />
      ))}
      {children}
    </Pantalla>
  );
}

/** Se queda con unas `count` muestras repartidas por igual, incluida la última. */
export const thin = (pts: readonly number[], count = 240) => (pts.length <= count ? [...pts] : Array.from({ length: count + 1 }, (_, k) => pts[Math.round((k * (pts.length - 1)) / count)]));

/** Bloque de un esquema, centrado en (x, y). */
export function Caja({ x, y, w = 90, h = 44, text, color = TPAL.blueprint, fill = TPAL.blueprintSoft, size = 15 }: { x: number; y: number; w?: number; h?: number; text: string; color?: string; fill?: string; size?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x - w / 2)} y={q(y - h / 2)} width={w} height={h} rx={7} fill={fill} stroke={color} strokeWidth={2} />
      <T x={x} y={y + size * 0.33} size={size} bold color={color}>
        {text}
      </T>
    </g>
  );
}

export type Law = { kind: "fija"; u: number } | { kind: "todo-nada"; h: number } | { kind: "p"; kp: number };
export type Heat = { law: Law; power: number; target: number; start: number; ambient: (s: number) => number; hours: number; loss?: number; mass?: number; delay?: number };

/**
 * Recinto con calefactor: masa · dT/dt = potencia · orden − pérdidas · (T − ambiente).
 * El regulador ve la temperatura con `delay` segundos de retraso. Paso fijo de 10 s.
 */
export function heat({ law, power, target, start, ambient, hours, loss = 2, mass = 24_000, delay = 60 }: Heat) {
  const dt = 10;
  const temps = [start];
  const orders: number[] = [];
  let on = false;
  let starts = 0;
  const steps = Math.round((hours * 3600) / dt);
  for (let k = 0; k < steps; k += 1) {
    const seen = temps[Math.max(0, k - Math.round(delay / dt))];
    let u = 0;
    if (law.kind === "fija") u = law.u;
    else if (law.kind === "p") u = clamp(law.kp * (target - seen), 0, 1);
    else {
      const next: boolean = seen < target - law.h ? true : seen > target + law.h ? false : on;
      if (next && !on && k * dt >= (hours * 3600) / 2) starts += 1;
      on = next;
      u = on ? 1 : 0;
    }
    orders.push(u);
    const now = temps[k];
    temps.push(now + (dt * (power * u - loss * (now - ambient(k * dt)))) / mass);
  }
  /** `starts` cuenta los arranques en la segunda mitad del ensayo. */
  return { temps, orders, starts };
}

export type Pose = { x: number; y: number; a: number };

/** Avance de un robot diferencial: ruedas a `vl` y `vr` cm/s separadas `track` cm durante `t` s. Ángulo en radianes. */
export function roll(p: Pose, vl: number, vr: number, track: number, t: number): Pose {
  const v = (vl + vr) / 2;
  const w = (vr - vl) / track;
  if (Math.abs(w) < 1e-9) return { x: p.x + v * t * Math.cos(p.a), y: p.y + v * t * Math.sin(p.a), a: p.a };
  const a = p.a + w * t;
  return { x: p.x + (v / w) * (Math.sin(a) - Math.sin(p.a)), y: p.y - (v / w) * (Math.cos(a) - Math.cos(p.a)), a };
}

/** Robot diferencial visto desde arriba; `a` es el rumbo en radianes, con la y hacia arriba. */
export function Robot({ x, y, a, k = 1, color = TPAL.blueprint }: { x: number; y: number; a: number; k?: number; color?: string }) {
  return (
    <g pointerEvents="none" transform={`translate(${q(x)} ${q(y)}) rotate(${q((-a * 180) / Math.PI)}) scale(${k})`}>
      <rect x={-7} y={-21} width={14} height={6} rx={2} fill={TPAL.ink} />
      <rect x={-7} y={15} width={14} height={6} rx={2} fill={TPAL.ink} />
      <circle r={15} fill="#ffffff" stroke={color} strokeWidth={2.4} />
      <path d="M11,0 L1,-6 V6 Z" fill={color} />
    </g>
  );
}
