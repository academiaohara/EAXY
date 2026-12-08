"use client";

import { C } from "../kit";

/** Aplanado de la base: un polígono horizontal visto desde algo arriba. */
const FLAT = 0.38;
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Vértice k de una base de n lados centrada en (cx, cy), vista en perspectiva. */
export function baseVertex(n: number, k: number, cx: number, cy: number, r: number) {
  const t = Math.PI / 2 + (2 * Math.PI * k) / n + Math.PI / n;
  return { x: r2(cx + r * Math.cos(t)), y: r2(cy + r * FLAT * Math.sin(t)), back: Math.sin(t) < -1e-9 };
}

type Pt = { x: number; y: number; back: boolean };

/** Lista de vértices y aristas de un prisma o una pirámide de base n. */
export function solid(kind: "prisma" | "piramide", n: number, cx: number, cy: number, r: number, h: number) {
  const bottom: Pt[] = Array.from({ length: n }, (_, k) => baseVertex(n, k, cx, cy, r));
  const top: Pt[] = kind === "prisma" ? bottom.map((p) => ({ ...p, y: r2(p.y - h) })) : [{ x: cx, y: r2(cy - h), back: false }];
  const edges: { a: Pt; b: Pt; hidden: boolean }[] = [];
  const xs = bottom.map((p) => p.x);
  const minX = Math.min(...xs),
    maxX = Math.max(...xs);
  // Una arista lateral se ve si su vértice está delante o es el contorno (el más a la izquierda o a la derecha).
  const lateralHidden = (p: Pt) => p.back && p.x !== minX && p.x !== maxX;
  for (let k = 0; k < n; k += 1) {
    const a = bottom[k]!,
      b = bottom[(k + 1) % n]!;
    const mid = Math.PI / 2 + (2 * Math.PI * (k + 0.5)) / n + Math.PI / n;
    edges.push({ a, b, hidden: Math.sin(mid) < -1e-9 });
    if (kind === "prisma") {
      edges.push({ a: top[k]!, b: top[(k + 1) % n]!, hidden: false });
      edges.push({ a, b: top[k]!, hidden: lateralHidden(a) });
    } else {
      edges.push({ a, b: top[0]!, hidden: lateralHidden(a) });
    }
  }
  return { vertices: [...bottom, ...top], edges };
}

/** Dibuja un prisma o una pirámide. */
export function Solid({
  kind,
  n,
  cx,
  cy,
  r,
  h,
  color = C.curve,
  fill = true,
}: {
  kind: "prisma" | "piramide";
  n: number;
  cx: number;
  cy: number;
  r: number;
  h: number;
  color?: string;
  fill?: boolean;
}) {
  const { vertices, edges } = solid(kind, n, cx, cy, r, h);
  const topFace = kind === "prisma" ? vertices.slice(n) : [];
  return (
    <g>
      {fill && topFace.length > 0 && <path d={`M${topFace.map((p) => `${p.x},${p.y}`).join(" L")} Z`} fill={`${color}22`} />}
      {edges.map((e, i) => (
        <line
          key={i}
          x1={e.a.x}
          y1={e.a.y}
          x2={e.b.x}
          y2={e.b.y}
          stroke={color}
          strokeWidth={e.hidden ? 1.2 : 2.2}
          strokeDasharray={e.hidden ? "5 4" : undefined}
          strokeOpacity={e.hidden ? 0.6 : 1}
        />
      ))}
    </g>
  );
}

/** Cilindro, cono o esfera de radio r y altura h, con la base centrada en (cx, cy). */
export function Round({ kind, cx, cy, r, h, color = C.curve }: { kind: "cilindro" | "cono" | "esfera"; cx: number; cy: number; r: number; h: number; color?: string }) {
  const ry = r2(r * FLAT);
  if (kind === "esfera")
    return (
      <g>
        <circle cx={cx} cy={cy - r} r={r} fill={`${color}22`} stroke={color} strokeWidth={2.2} />
        <path d={`M${cx - r},${cy - r} A${r},${ry} 0 0 0 ${cx + r},${cy - r}`} fill="none" stroke={color} strokeWidth={1.6} />
        <path d={`M${cx - r},${cy - r} A${r},${ry} 0 0 1 ${cx + r},${cy - r}`} fill="none" stroke={color} strokeWidth={1.2} strokeDasharray="5 4" strokeOpacity={0.6} />
      </g>
    );
  const front = `M${cx - r},${cy} A${r},${ry} 0 0 0 ${cx + r},${cy}`;
  const back = `M${cx - r},${cy} A${r},${ry} 0 0 1 ${cx + r},${cy}`;
  return (
    <g>
      {kind === "cilindro" ? (
        <>
          <rect x={cx - r} y={cy - h} width={2 * r} height={h} fill={`${color}18`} />
          <line x1={cx - r} x2={cx - r} y1={cy} y2={cy - h} stroke={color} strokeWidth={2.2} />
          <line x1={cx + r} x2={cx + r} y1={cy} y2={cy - h} stroke={color} strokeWidth={2.2} />
          <ellipse cx={cx} cy={cy - h} rx={r} ry={ry} fill={`${color}22`} stroke={color} strokeWidth={2.2} />
        </>
      ) : (
        <>
          <path d={`M${cx - r},${cy} L${cx},${cy - h} L${cx + r},${cy}`} fill={`${color}18`} stroke={color} strokeWidth={2.2} />
        </>
      )}
      <path d={front} fill="none" stroke={color} strokeWidth={2.2} />
      <path d={back} fill="none" stroke={color} strokeWidth={1.2} strokeDasharray="5 4" strokeOpacity={0.6} />
    </g>
  );
}

/** Caras, vértices y aristas de un prisma o una pirámide de base n. */
export const counts = (kind: "prisma" | "piramide", n: number) =>
  kind === "prisma" ? { caras: n + 2, vertices: 2 * n, aristas: 3 * n } : { caras: n + 1, vertices: n + 1, aristas: 2 * n };

export const BASE_NAME: Record<number, string> = {
  3: "triangular",
  4: "cuadrangular",
  5: "pentagonal",
  6: "hexagonal",
  7: "heptagonal",
  8: "octogonal",
};
