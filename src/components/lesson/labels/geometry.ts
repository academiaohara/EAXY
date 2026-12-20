/**
 * Geometría plana del sistema de rótulos. Todo va en unidades de usuario del
 * `<svg>` raíz (las del `viewBox`), con el eje y hacia abajo.
 */

export type Vec = { x: number; y: number };
export type Rect = { x: number; y: number; w: number; h: number };

export const rect = (x: number, y: number, w: number, h: number): Rect => ({ x, y, w, h });

export const centerRect = (c: Vec, w: number, h: number): Rect => ({
  x: c.x - w / 2,
  y: c.y - h / 2,
  w,
  h,
});

export const inflate = (r: Rect, d: number): Rect => ({
  x: r.x - d,
  y: r.y - d,
  w: r.w + 2 * d,
  h: r.h + 2 * d,
});

export const rectsOverlap = (a: Rect, b: Rect) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

export function overlapArea(a: Rect, b: Rect): number {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  return w > 0 && h > 0 ? w * h : 0;
}

/** Cuánto sobresale `r` de `bounds`, sumando los cuatro lados (0 si cabe). */
export function overflow(r: Rect, bounds: Rect): number {
  return (
    Math.max(0, bounds.x - r.x) +
    Math.max(0, bounds.y - r.y) +
    Math.max(0, r.x + r.w - (bounds.x + bounds.w)) +
    Math.max(0, r.y + r.h - (bounds.y + bounds.h))
  );
}

export function boundingBox(pts: readonly Vec[]): Rect {
  let x0 = Infinity,
    y0 = Infinity,
    x1 = -Infinity,
    y1 = -Infinity;
  for (const p of pts) {
    if (p.x < x0) x0 = p.x;
    if (p.y < y0) y0 = p.y;
    if (p.x > x1) x1 = p.x;
    if (p.y > y1) y1 = p.y;
  }
  return pts.length ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : { x: 0, y: 0, w: 0, h: 0 };
}

/**
 * Longitud del segmento `a → b` que queda dentro de `r` (Liang–Barsky).
 * Devuelve 0 si no lo corta. Un segmento degenerado dentro del rectángulo cuenta como 1.
 */
export function clippedLength(a: Vec, b: Vec, r: Rect): number {
  const dx = b.x - a.x,
    dy = b.y - a.y;
  let t0 = 0,
    t1 = 1;
  const edges: [number, number][] = [
    [-dx, a.x - r.x],
    [dx, r.x + r.w - a.x],
    [-dy, a.y - r.y],
    [dy, r.y + r.h - a.y],
  ];
  for (const [p, q] of edges) {
    if (p === 0) {
      if (q < 0) return 0;
    } else {
      const t = q / p;
      if (p < 0) {
        if (t > t1) return 0;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return 0;
        if (t < t1) t1 = t;
      }
    }
  }
  const len = Math.hypot(dx, dy) * (t1 - t0);
  return len > 0 ? len : dx === 0 && dy === 0 ? 1 : 0;
}

export function pointInPolygon(p: Vec, poly: readonly Vec[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i],
      b = poly[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

/** Punto de `r` más cercano a `p` (el propio `p` si está dentro). */
export const nearestOnRect = (p: Vec, r: Rect): Vec => ({
  x: Math.max(r.x, Math.min(r.x + r.w, p.x)),
  y: Math.max(r.y, Math.min(r.y + r.h, p.y)),
});

export const dist = (a: Vec, b: Vec) => Math.hypot(a.x - b.x, a.y - b.y);
