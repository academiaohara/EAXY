"use client";

import type { ReactNode } from "react";
import { hsub } from "../svg-sub";
import { CAL, q } from "../uni-calc/dibujo";
import type { Ejes } from "../uni-calc/grafica";
import type { Matriz } from "./tema2";

/** Piezas de dibujo del Tema 6 de Álgebra: curva x · x = c de un producto escalar, tarjetas y escena en perspectiva. */

/** «antes^{sup}después» para un rótulo: la t de la traspuesta y el signo de ortogonal no existen en superíndice. */
export function Sup({ antes, sup, despues = "" }: { antes: string; sup: string; despues?: string }) {
  return (
    <>
      <tspan>{hsub(antes)}</tspan>
      <tspan dx="3" dy="-0.5em" fontSize="72%">
        {sup}
      </tspan>
      <tspan dy="0.36em">{despues ? hsub(despues) : "\u200B"}</tspan>
    </>
  );
}

/** Los vectores con x · x = c, para el producto de matriz G: elipse si es un producto escalar; si no, dos rectas o una hipérbola. */
export function CurvaNivel({ e, g, c = 1, color = CAL.f, width = 2.4, dashed = false, fill = "none" }: { e: Ejes; g: Matriz; c?: number; color?: string; width?: number; dashed?: boolean; fill?: string }) {
  const n = 720;
  const tramos: string[][] = [[]];
  for (let k = 0; k <= n; k += 1) {
    const a = (2 * Math.PI * k) / n;
    const [x, y] = [Math.cos(a), Math.sin(a)];
    const v = g[0]![0]! * x * x + (g[0]![1]! + g[1]![0]!) * x * y + g[1]![1]! * y * y;
    const r = v > 1e-4 ? Math.sqrt(c / v) : Infinity;
    if (r > 40) {
      if (tramos[tramos.length - 1]!.length > 0) tramos.push([]);
      continue;
    }
    tramos[tramos.length - 1]!.push(`${q(e.X(r * x))},${q(e.Y(r * y))}`);
  }
  return (
    <g>
      {tramos.filter((p) => p.length > 1).map((p, k) => (
        <polyline key={k} points={p.join(" ")} fill={tramos.length === 1 ? fill : "none"} stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dashed ? "6 5" : undefined} />
      ))}
    </g>
  );
}

/** Tarjeta con título y contenido centrado, para listas de propiedades. */
export function Tarjeta({ y, h = 74, titulo, color = CAL.f, tint = CAL.card, children }: { y: number; h?: number; titulo: string; color?: string; tint?: string; children: ReactNode }) {
  return (
    <g>
      <rect x={34} y={y} width={412} height={h} rx={10} fill={tint} stroke={color} strokeOpacity={0.45} strokeWidth={1.4} />
      <text x={52} y={y + 24} fontSize={14} fontWeight={700} fill={color}>
        {titulo}
      </text>
      {children}
    </g>
  );
}

export type P3 = [number, number, number];
/** Perspectiva caballera sencilla: el plano z = 0 se ve como un paralelogramo. */
export const pt3 = ([x, y, z]: P3): [number, number] => [q(200 + x * 62 - y * 34), q(214 + y * 30 - z * 58 + x * 6)];

/** Vector en la escena en perspectiva, con punta de flecha. */
export function Vector3({ a = [0, 0, 0], b, color, dashed = false, width = 2.6 }: { a?: P3; b: P3; color: string; dashed?: boolean; width?: number }) {
  const [x1, y1] = pt3(a);
  const [x2, y2] = pt3(b);
  const l = Math.hypot(x2 - x1, y2 - y1) || 1;
  const [ux, uy] = [(x2 - x1) / l, (y2 - y1) / l];
  const [bx, by] = [x2 - ux * 10, y2 - uy * 10];
  return (
    <g>
      <line x1={x1} y1={y1} x2={q(bx)} y2={q(by)} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "5 4" : undefined} />
      <polygon points={`${x2},${y2} ${q(bx - uy * 4.5)},${q(by + ux * 4.5)} ${q(bx + uy * 4.5)},${q(by - ux * 4.5)}`} fill={color} />
    </g>
  );
}

/** El plano U de la escena en perspectiva, con su nombre en la esquina. */
export function PlanoU({ nombre = "U" }: { nombre?: string }) {
  const esquinas: P3[] = [
    [-2.1, -1.9, 0],
    [3.1, -1.9, 0],
    [3.1, 2.4, 0],
    [-2.1, 2.4, 0],
  ];
  const [x, y] = pt3([-2.1, 2.4, 0]);
  return (
    <g>
      <polygon points={esquinas.map((p) => pt3(p).join(",")).join(" ")} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} />
      <text x={x + 26} y={y - 8} fontSize={17} fontWeight={700} fill={CAL.f}>
        {nombre}
      </text>
    </g>
  );
}

/** Marca de ángulo recto de la escena, en `c`, entre las direcciones `u` y `v` (en unidades de la escena). */
export function Recto3({ c, u, v, color = CAL.ok }: { c: P3; u: P3; v: P3; color?: string }) {
  const mas = (...ps: P3[]): P3 => [0, 1, 2].map((k) => ps.reduce((s, p) => s + p[k]!, 0)) as P3;
  return <polyline points={[mas(c, u), mas(c, u, v), mas(c, v)].map((p) => pt3(p).join(",")).join(" ")} fill="none" stroke={color} strokeWidth={1.7} />;
}
