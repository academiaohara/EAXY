"use client";

import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { Punto, Rotulo, type Ejes } from "../uni-calc/grafica";
import { T } from "./dibujo";
import type { Pt } from "./escenas";

/**
 * Piezas de los Temas 6 y 7 de Mecánica y Termodinámica: procesos y estados en el diagrama p-V, y el cilindro con pistón.
 * Un color fijo por proceso: isócoro en verde, isobárico en azul, isotermo en rojo y adiabático en morado.
 */
export const GA = { V: CAL.ok, p: CAL.f, T: CAL.bad, S: CAL.p, r: CAL.axis } as const;
/** V, p o T constante; S, adiabático; r, recta. */
export type Tipo = keyof typeof GA;
const NOMBRE: Record<Tipo, string> = { V: "V cte", p: "p cte", T: "T cte", S: "Q = 0", r: "" };

/** Puntos [V, p] del proceso de a a b. Las curvas son p·Vᵏ = cte con el k que pasa por los dos estados. */
export function puntos(a: Pt, b: Pt, tipo: Tipo, n = 40): [number, number][] {
  const curva = tipo === "T" || tipo === "S";
  const k = curva ? Math.log(a[1] / b[1]) / Math.log(b[0] / a[0]) : 0;
  return Array.from({ length: n + 1 }, (_, i) => {
    const V = a[0] + ((b[0] - a[0]) * i) / n;
    return [V, curva ? a[1] * (a[0] / V) ** k : a[1] + ((b[1] - a[1]) * i) / n];
  });
}

/** Proceso con su flecha en el centro y, si se pide, el rótulo desplazado `off` píxeles. */
export function Proceso({ e, a, b, tipo, color = GA[tipo], rotulo, off = [0, 0], width = 3, dashed = false, flecha = true }: { e: Ejes; a: Pt; b: Pt; tipo: Tipo; color?: string; rotulo?: string | true; off?: Pt; width?: number; dashed?: boolean; flecha?: boolean }) {
  const px = puntos(a, b, tipo).map(([V, p]) => [e.X(V), e.Y(p)] as const);
  const largo = px.slice(1).map((c, i) => Math.hypot(c[0] - px[i]![0], c[1] - px[i]![1]));
  const total = largo.reduce((s, v) => s + v, 0);
  let i = 0;
  for (let s = 0; i < largo.length - 1 && s + largo[i]! < total / 2; i += 1) s += largo[i]!;
  const [p0, p1] = [px[i]!, px[i + 1]!];
  const [x, y] = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
  const ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={px.map(([u, v], k) => `${k ? "L" : "M"}${q(u)},${q(v)}`).join("")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dashed ? "7 5" : undefined} />
      {flecha && <polygon points="9,0 -6,-6.5 -6,6.5" transform={`translate(${q(x)},${q(y)}) rotate(${q(ang)})`} fill={color} />}
      {rotulo && <Rotulo e={e} x={e.unX(x)} y={e.unY(y)} dx={off[0]} dy={off[1]} size={17} bold color={color}>{rotulo === true ? NOMBRE[tipo] : rotulo}</Rotulo>}
    </g>
  );
}

/** Superficie entre un proceso y el eje V: el trabajo. */
export function Trabajo({ e, a, b, tipo, color = CAL.g }: { e: Ejes; a: Pt; b: Pt; tipo: Tipo; color?: string }) {
  const P = puntos(a, b, tipo);
  return <polygon points={[[a[0], 0], ...P, [b[0], 0]].map(([V, p]) => `${q(e.X(V!))},${q(e.Y(p!))}`).join(" ")} fill={color} fillOpacity={0.2} />;
}

/** Superficie encerrada por un ciclo. */
export function Encerrada({ e, lados, color = CAL.g }: { e: Ejes; lados: { a: Pt; b: Pt; tipo: Tipo }[]; color?: string }) {
  return <polygon points={lados.flatMap((l) => puntos(l.a, l.b, l.tipo)).map(([V, p]) => `${q(e.X(V))},${q(e.Y(p))}`).join(" ")} fill={color} fillOpacity={0.2} />;
}

export function EstadoPV({ e, p, label, off = [0, -12], color = CAL.ink }: { e: Ejes; p: Pt; label: string; off?: Pt; color?: string }) {
  return (
    <g>
      <Punto e={e} x={p[0]} y={p[1]} color={color} />
      <Rotulo e={e} x={p[0]} y={p[1]} dx={off[0]} dy={off[1]} size={18} bold color={color}>{label}</Rotulo>
    </g>
  );
}

const MOLECULAS = [[0.14, 0.2], [0.38, 0.62], [0.62, 0.24], [0.86, 0.7], [0.2, 0.82], [0.5, 0.4], [0.78, 0.44], [0.6, 0.86], [0.3, 0.34], [0.88, 0.14]] as const;

/**
 * Cilindro vertical abierto por arriba con un pistón. `y` es el borde de arriba, `h` el alto interior y `nivel` (0 a 1)
 * la altura del gas. Con `aislado`, la pared es doble; con `fijo`, el pistón lleva topes; con
 * `hueco`, deja libre el centro del gas para un rótulo.
 */
export function Piston({ x, y, w, h, nivel, color = "#e0f2fe", aislado = false, fijo = false, vastago = 34, hueco = false, children }: { x: number; y: number; w: number; h: number; nivel: number; color?: string; aislado?: boolean; fijo?: boolean; vastago?: number; hueco?: boolean; children?: ReactNode }) {
  const alto = nivel * h;
  const top = y + h - alto;
  return (
    <g>
      {aislado && <path d={`M${x - 14},${y} V${y + h + 14} H${x + w + 14} V${y} H${x + w} V${y + h} H${x} V${y} Z`} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={1.6} strokeLinejoin="round" />}
      <rect x={x} y={q(top)} width={w} height={q(alto)} fill={color} />
      {MOLECULAS.filter(([, v]) => !hueco || v < 0.3 || v > 0.75).map(([u, v], k) => (
        <circle key={k} cx={q(x + 8 + u * (w - 16))} cy={q(top + 8 + v * (alto - 16))} r={2.6} fill="#64748b" fillOpacity={0.55} />
      ))}
      <rect x={q(x + w / 2 - 4)} y={q(top - 14 - vastago)} width={8} height={vastago} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={1.4} />
      <rect x={x + 1} y={q(top - 14)} width={w - 2} height={14} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.6} />
      <path d={`M${x},${y} V${y + h} H${x + w} V${y}`} fill="none" stroke={CAL.axis} strokeWidth={2.4} strokeLinejoin="round" />
      {fijo && [x, x + w].map((u, k) => <rect key={u} x={k ? u - 16 : u} y={q(top - 24)} width={16} height={9} fill={CAL.axis} />)}
      {children}
    </g>
  );
}

/** Líneas de datos una debajo de otra. */
export function Datos({ x, y, lineas, color = CAL.ink, size = 18, anchor = "start" }: { x: number; y: number; lineas: string[]; color?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  return <>{lineas.map((l, k) => <T key={l} x={x} y={y + k * 25} size={size} bold color={color} anchor={anchor}>{l}</T>)}</>;
}
