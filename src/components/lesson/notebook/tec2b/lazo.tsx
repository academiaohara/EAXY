"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Resta } from "../tec1b/automatica";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja, clamp } from "../tec4/control";
import { en, trazo, type Plano, type Punto } from "./aleaciones";

/** Piezas de los sistemas de control: lazos, curvas de respuesta y plano de los polos. */

/** Lazo cerrado con comparador, regulador, planta y captador. Los nombres vacíos no se dibujan. */
export function Lazo({ x = 0, y = 0, reg = "regulador", planta = "planta", cap = "captador", hot }: { x?: number; y?: number; reg?: string; planta?: string; cap?: string; hot?: "suma" | "reg" | "planta" | "cap" }) {
  const c = (k: string) => (hot === k ? { color: TPAL.accent, fill: TPAL.accentSoft } : {});
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <Flecha x1={20} y1={90} x2={72} y2={90} color={TPAL.ink} width={3} head={8} />
      <Resta x={92} y={90} />
      <Flecha x1={112} y1={90} x2={148} y2={90} color={TPAL.ink} width={3} head={8} />
      <Caja x={206} y={90} w={112} h={54} text={reg} size={21} {...c("reg")} />
      <Flecha x1={264} y1={90} x2={296} y2={90} color={TPAL.ink} width={3} head={8} />
      <Caja x={352} y={90} w={108} h={54} text={planta} size={21} {...c("planta")} />
      <Flecha x1={408} y1={90} x2={462} y2={90} color={TPAL.ink} width={3} head={8} />
      <path d="M434,90 V200 H338" fill="none" stroke={TPAL.ink} strokeWidth={3} />
      <Caja x={280} y={200} w={114} h={54} text={cap} size={21} {...c("cap")} />
      <path d="M222,200 H92 V122" fill="none" stroke={TPAL.ink} strokeWidth={3} />
      <Flecha x1={92} y1={140} x2={92} y2={111} color={TPAL.ink} width={3} head={8} />
      {hot === "suma" && <circle cx={92} cy={90} r={25} fill="none" stroke={TPAL.accent} strokeWidth={3} />}
    </g>
  );
}

/** Bloques en fila unidos por flechas. */
export function Fila({ y, x = 20, items, w = 100, h = 52, size = 20, color, fill }: { y: number; x?: number; items: readonly string[]; w?: number; h?: number; size?: number; color?: string; fill?: string }) {
  const paso = w + 36;
  return (
    <g pointerEvents="none">
      {items.map((t, k) => (
        <g key={`${t}${k}`}>
          <Flecha x1={x + k * paso} y1={y} x2={x + 33 + k * paso} y2={y} color={TPAL.ink} width={3} head={8} />
          <Caja x={x + 36 + w / 2 + k * paso} y={y} w={w} h={h} text={t} size={size} color={color} fill={fill} />
        </g>
      ))}
      <Flecha x1={x + items.length * paso} y1={y} x2={x + 33 + items.length * paso} y2={y} color={TPAL.ink} width={3} head={8} />
    </g>
  );
}

/** Muestras de una función para dibujarla en un plano. */
export const muestras = (f: (t: number) => number, a: number, b: number, count = 120): Punto[] => Array.from({ length: count + 1 }, (_, k) => {
  const t = a + ((b - a) * k) / count;
  return [t, f(t)] as const;
});

/** Ejes sin números y una o varias curvas recortadas al alto del plano. */
export function Curvas({ p, xn, yn, curvas, target, banda, size = 19 }: { p: Plano; xn: string; yn?: string; curvas: readonly (readonly [f: (t: number) => number, color: string, dash?: string])[]; target?: number; banda?: readonly [number, number]; size?: number }) {
  const [x0, y0] = en(p, p.x0, Math.max(p.y0, 0));
  const nivel = (v: number) => en(p, p.x0, v)[1];
  return (
    <g pointerEvents="none">
      {banda && <rect x={p.x} y={nivel(banda[1])} width={p.w} height={q(nivel(banda[0]) - nivel(banda[1]))} fill={TPAL.okSoft} />}
      {target !== undefined && <path d={`M${p.x},${nivel(target)} H${p.x + p.w}`} stroke={TPAL.muted} strokeWidth={2} strokeDasharray="7 6" />}
      {curvas.map(([f, color, dash], k) => (
        <path key={k} d={trazo(p, muestras((t) => clamp(f(t), p.y0, p.y1), p.x0, p.x1))} fill="none" stroke={color} strokeWidth={3.6} strokeDasharray={dash} strokeLinejoin="round" />
      ))}
      <path d={`M${p.x},${p.y - p.h - 8} V${p.y} M${x0},${y0} H${p.x + p.w + 10}`} fill="none" stroke={TPAL.ink} strokeWidth={2.6} strokeLinecap="round" />
      <T x={p.x + p.w} y={y0 + size + 4} size={size} color={TPAL.muted} anchor="end">{xn}</T>
      {yn && <T x={p.x - 8} y={p.y - p.h - 16} size={size} color={TPAL.muted} anchor="start">{yn}</T>}
    </g>
  );
}

/** Respuesta a un escalón de un sistema de segundo orden con ganancia 1. */
export function segundo(z: number, w: number) {
  if (z < 1) {
    const wd = w * Math.sqrt(1 - z * z);
    return (t: number) => 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t));
  }
  const r = Math.sqrt(z * z - 1);
  const [a, b] = [w * (z - r), w * (z + r)];
  return (t: number) => 1 - (b * Math.exp(-a * t) - a * Math.exp(-b * t)) / (b - a);
}

/** Aspa de un polo en el plano complejo. */
export const Polo = ({ x, y, color = TPAL.accent, r = 8 }: { x: number; y: number; color?: string; r?: number }) => <path d={`M${q(x - r)},${q(y - r)} l${2 * r},${2 * r} m0,${-2 * r} l${-2 * r},${2 * r}`} stroke={color} strokeWidth={4} strokeLinecap="round" fill="none" pointerEvents="none" />;
