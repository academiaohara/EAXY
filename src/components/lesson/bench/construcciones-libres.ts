import type { Construccion, Lugar, P, PuntoLibre } from "./construcciones-datos";
/**
 * Construcción con puntos libres: `f` la calcula con los puntos ya elegidos (`e`, por nombre; los que falten toman su
 * posición por defecto) y `lugares` dice dónde puede caer cada uno.
 */
export function conLibres(f: (e: Record<string, P>) => Construccion, lugares: Record<string, Lugar>, e: Record<string, P> = {}): Construccion {
  const c = f(e);
  const libres: Record<string, PuntoLibre> = {};
  for (const [n, lugar] of Object.entries(lugares)) {
    libres[n] = { lugar, con: (p) => conLibres(f, lugares, { ...e, [n]: p }) };
  }
  return { ...c, libres };
}

const RAD = Math.PI / 180;
const enArco = (c: P, r: number, d: number): P => [c[0] + r * Math.cos(d * RAD), c[1] - r * Math.sin(d * RAD)];
/** Ángulo `d` llevado al tramo [desde, desde + 360). */
const normal = (d: number, desde: number) => desde + ((((d - desde) % 360) + 360) % 360);

function dentro(p: P, poligono: P[]): boolean {
  let si = false;
  for (let i = 0, j = poligono.length - 1; i < poligono.length; j = i, i += 1) {
    const [xi, yi] = poligono[i];
    const [xj, yj] = poligono[j];
    if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) si = !si;
  }
  return si;
}

/**
 * El punto del lugar que corresponde a un toque en `p`: su proyección sobre el tramo o el arco (o el propio `p`, en una
 * zona). `null` si el toque queda a más de `tol` del lugar o fuera de él.
 */
export function puntoEnLugar(l: Lugar, p: P, tol = 16): P | null {
  if (l.k === "zona") return l.poligonos.some((pol) => dentro(p, pol)) ? p : null;
  if (l.k === "segmento") {
    const v: P = [l.b[0] - l.a[0], l.b[1] - l.a[1]];
    const t = ((p[0] - l.a[0]) * v[0] + (p[1] - l.a[1]) * v[1]) / (v[0] * v[0] + v[1] * v[1]);
    if (t < 0 || t > 1) return null;
    const q: P = [l.a[0] + t * v[0], l.a[1] + t * v[1]];
    return Math.hypot(q[0] - p[0], q[1] - p[1]) <= tol ? q : null;
  }
  const d = Math.hypot(p[0] - l.c[0], p[1] - l.c[1]);
  if (Math.abs(d - l.r) > tol) return null;
  const ang = (Math.atan2(-(p[1] - l.c[1]), p[0] - l.c[0]) * 180) / Math.PI;
  if (normal(ang, l.desde) > l.desde + (l.hasta - l.desde)) return null;
  return enArco(l.c, l.r, ang);
}

/** Trazo SVG del lugar (para resaltarlo en la hoja). */
export function trazoDeLugar(l: Lugar): string {
  if (l.k === "segmento") return `M${l.a[0]} ${l.a[1]} L${l.b[0]} ${l.b[1]}`;
  if (l.k === "zona") return l.poligonos.map((pol) => `M${pol.map((q) => `${q[0]} ${q[1]}`).join(" L")} Z`).join(" ");
  const a = enArco(l.c, l.r, l.desde);
  const b = enArco(l.c, l.r, l.hasta);
  return `M${a[0]} ${a[1]} A${l.r} ${l.r} 0 ${l.hasta - l.desde > 180 ? 1 : 0} 0 ${b[0]} ${b[1]}`;
}

/** Un punto del lugar (su centro), útil para tests y valores por defecto. */
export function puntoMedioDeLugar(l: Lugar): P {
  if (l.k === "segmento") return [(l.a[0] + l.b[0]) / 2, (l.a[1] + l.b[1]) / 2];
  if (l.k === "arco") return enArco(l.c, l.r, (l.desde + l.hasta) / 2);
  const pol = l.poligonos[0];
  return [pol.reduce((s, q) => s + q[0], 0) / pol.length, pol.reduce((s, q) => s + q[1], 0) / pol.length];
}

/**
 * Zona donde `valido` se cumple, barriendo filas de `paso` en `[x0, x1] × [y0, y1]`: un polígono por cada tramo
 * vertical seguido de filas válidas (vale para zonas sin huecos en cada fila, como una lente).
 */
export function zonaDe(valido: (p: P) => boolean, [x0, x1]: [number, number], [y0, y1]: [number, number], paso = 2): Lugar {
  const poligonos: P[][] = [];
  let izq: P[] = [];
  let der: P[] = [];
  const cerrar = () => {
    if (izq.length > 1) poligonos.push([...izq, ...der.reverse()]);
    izq = [];
    der = [];
  };
  for (let y = y0; y <= y1; y += paso) {
    let a: number | null = null;
    let b: number | null = null;
    for (let x = x0; x <= x1; x += 1) {
      if (valido([x, y])) {
        if (a === null) a = x;
        b = x;
      }
    }
    if (a === null || b === null) {
      cerrar();
      continue;
    }
    izq.push([a, y]);
    der.push([b, y]);
  }
  cerrar();
  return { k: "zona", poligonos };
}
