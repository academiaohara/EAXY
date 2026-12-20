"use client";

import type { ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { hsub } from "../svg-sub";
import { CAL, q } from "./dibujo";
import type { Ejes } from "./grafica";

/**
 * Superficies y curvas de nivel (Cálculo, Tema 4): la estructura nueva para funciones de dos variables.
 *
 * - `Escena3D` dibuja una caja con ejes en perspectiva axonométrica dentro del marco 480 × 320 y entrega una
 *   `Proyeccion` que lleva puntos (x; y; z) a píxeles. Dentro van `Superficie` (malla de caras sombreadas, pintadas
 *   de atrás adelante, con el volumen de Máquinas Eléctricas), `Linea3D`, `Punto3D`, `Plano3D`, `Flecha3D` y el asa
 *   `ArrastreZ`.
 * - Para el mapa de curvas de nivel se usa el graficador (`Grafica`) con `Niveles` (curvas f = c por cuadrados
 *   marchantes), `Flecha` y `Region` (dominios).
 */

export type Fn2 = (x: number, y: number) => number;

export type Caja = { xMin: number; xMax: number; yMin: number; yMax: number; zMin: number; zMax: number };

export type Proyeccion = {
  /** (x; y; z) → píxel [sx; sy]. */
  P: (x: number, y: number, z: number) => [number, number];
  /** Profundidad: mayor, más lejos del observador. */
  fondo: (x: number, y: number, z: number) => number;
  caja: Caja;
  /** Píxeles por unidad de z en vertical. */
  escalaZ: number;
};

/** Proyección axonométrica: giro `azimut` alrededor del eje z y vista desde `elevacion` grados sobre el suelo. */
export function proyeccion(
  caja: Caja,
  { azimut = 35, elevacion = 26, centro = [240, 168], escala = 1, alturaZ = 0.9 }: { azimut?: number; elevacion?: number; centro?: [number, number]; escala?: number; alturaZ?: number } = {},
): Proyeccion {
  const a = (azimut * Math.PI) / 180;
  const el = (elevacion * Math.PI) / 180;
  const cx = (caja.xMin + caja.xMax) / 2;
  const cy = (caja.yMin + caja.yMax) / 2;
  const cz = (caja.zMin + caja.zMax) / 2;
  const sx = 2 / (caja.xMax - caja.xMin);
  const sy = 2 / (caja.yMax - caja.yMin);
  const sz = (2 * alturaZ) / (caja.zMax - caja.zMin);
  const s = 118 * escala;
  const norm = (x: number, y: number, z: number) => [(x - cx) * sx, (y - cy) * sy, (z - cz) * sz] as const;
  const P = (x: number, y: number, z: number): [number, number] => {
    const [u, v, w] = norm(x, y, z);
    const h = u * Math.cos(a) - v * Math.sin(a);
    const d = u * Math.sin(a) + v * Math.cos(a);
    return [q(centro[0] + s * h), q(centro[1] - s * (w * Math.cos(el) + d * Math.sin(el)))];
  };
  const fondo = (x: number, y: number, z: number) => {
    const [u, v, w] = norm(x, y, z);
    const d = u * Math.sin(a) + v * Math.cos(a);
    return d * Math.cos(el) - w * Math.sin(el);
  };
  return { P, fondo, caja, escalaZ: s * sz * Math.cos(el) };
}

const pts = (list: [number, number][]) => list.map(([x, y]) => `${x},${y}`).join(" ");

/** Mezcla dos colores #rrggbb (t = 0 da el primero). */
function mezcla(c1: string, c2: string, t: number) {
  const a = [1, 3, 5].map((k) => parseInt(c1.slice(k, k + 2), 16));
  const b = [1, 3, 5].map((k) => parseInt(c2.slice(k, k + 2), 16));
  const c = a.map((v, k) => Math.round(v + (b[k]! - v) * Math.min(1, Math.max(0, t))));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** Tintas de la superficie: de abajo (claro) a arriba (más saturado), como el volumen de las máquinas. */
export const TINTAS = {
  azul: ["#dbeafe", "#3b82f6"],
  verde: ["#dcfce7", "#16a34a"],
  morado: ["#ede9fe", "#7c3aed"],
  ambar: ["#fef3c7", "#d97706"],
} as const;

/**
 * Escena 3D: caja de referencia (suelo z = zMin con rejilla, aristas traseras) y ejes x, y, z con flecha y nombre.
 * `children` recibe la proyección.
 */
export function Escena3D({
  label,
  caja,
  azimut,
  elevacion,
  centro,
  escala,
  alturaZ,
  interactive = false,
  ejesEn0 = false,
  overlay,
  children,
}: {
  label: string;
  caja: Caja;
  azimut?: number;
  elevacion?: number;
  centro?: [number, number];
  escala?: number;
  alturaZ?: number;
  interactive?: boolean;
  /** Ejes por el origen en vez de por las aristas de la caja. */
  ejesEn0?: boolean;
  overlay?: (p: Proyeccion) => ReactNode;
  children: (p: Proyeccion) => ReactNode;
}) {
  const p = proyeccion(caja, { azimut, elevacion, centro, escala, alturaZ });
  const { xMin, xMax, yMin, yMax, zMin, zMax } = caja;
  const ox = ejesEn0 && xMin <= 0 && xMax >= 0 ? 0 : xMin;
  const oy = ejesEn0 && yMin <= 0 && yMax >= 0 ? 0 : yMin;
  const oz = ejesEn0 && zMin <= 0 && zMax >= 0 ? 0 : zMin;
  const grid: ReactNode[] = [];
  for (let k = 0; k <= 4; k += 1) {
    const x = xMin + ((xMax - xMin) * k) / 4;
    const y = yMin + ((yMax - yMin) * k) / 4;
    const [a1, a2] = [p.P(x, yMin, zMin), p.P(x, yMax, zMin)];
    const [b1, b2] = [p.P(xMin, y, zMin), p.P(xMax, y, zMin)];
    grid.push(<line key={`gx${k}`} x1={a1[0]} y1={a1[1]} x2={a2[0]} y2={a2[1]} stroke={CAL.grid} strokeWidth={1} />);
    grid.push(<line key={`gy${k}`} x1={b1[0]} y1={b1[1]} x2={b2[0]} y2={b2[1]} stroke={CAL.grid} strokeWidth={1} />);
  }
  const suelo = [p.P(xMin, yMin, zMin), p.P(xMax, yMin, zMin), p.P(xMax, yMax, zMin), p.P(xMin, yMax, zMin)];
  const eje = (to: [number, number, number], from: [number, number, number], name: string) => {
    const a = p.P(...from);
    const b = p.P(...to);
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const ux = (b[0] - a[0]) / len;
    const uy = (b[1] - a[1]) / len;
    const tip: [number, number] = [q(b[0] + ux * 12), q(b[1] + uy * 12)];
    const left: [number, number] = [q(b[0] + ux * 3 - uy * 4), q(b[1] + uy * 3 + ux * 4)];
    const right: [number, number] = [q(b[0] + ux * 3 + uy * 4), q(b[1] + uy * 3 - ux * 4)];
    return (
      <g key={name}>
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={CAL.axis} strokeWidth={1.4} />
        <polygon points={pts([tip, left, right])} fill={CAL.axis} />
        <text x={q(tip[0] + ux * 9)} y={q(tip[1] + uy * 9 + 5)} textAnchor="middle" fontSize={14} fontStyle="italic" fill={CAL.axis}>
          {name}
        </text>
      </g>
    );
  };
  // Con los ejes en las aristas delanteras de la caja, van delante de todo: se pintan al final.
  const ejesDibujados = (
    <>
      {eje([xMax, oy, oz], [ox, oy, oz], "x")}
      {eje([ox, yMax, oz], [ox, oy, oz], "y")}
      {eje([ox, oy, zMax], [ox, oy, oz], "z")}
    </>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role={interactive ? "group" : "img"} aria-label={label} {...(interactive ? { "data-notebook-interactive": "true" } : {})}>
      <title>{label}</title>
      <polygon points={pts(suelo)} fill="#f8fafc" stroke={CAL.cardBorder} strokeWidth={1} />
      {grid}
      {ejesEn0 && ejesDibujados}
      {children(p)}
      {!ejesEn0 && ejesDibujados}
      {overlay?.(p)}
    </svg>
  );
}

/**
 * Superficie z = f(x; y) sobre el rectángulo [x0; x1] × [y0; y1] (por defecto, el suelo de la caja): malla de n × n
 * caras, cada una con la tinta de su altura y una luz que da volumen. Las caras con algún vértice fuera de la caja o
 * sin valor no se dibujan; `recorte` deja solo las que cumplen una condición (un dominio circular, por ejemplo).
 */
export function Superficie({
  p,
  f,
  n = 22,
  tinta = TINTAS.azul,
  opacity = 0.95,
  x0 = p.caja.xMin,
  x1 = p.caja.xMax,
  y0 = p.caja.yMin,
  y1 = p.caja.yMax,
  recorte,
  polar,
  malla = true,
}: {
  p: Proyeccion;
  f: Fn2;
  n?: number;
  tinta?: readonly [string, string];
  opacity?: number;
  x0?: number;
  x1?: number;
  y0?: number;
  y1?: number;
  recorte?: (x: number, y: number) => boolean;
  /** Malla en polares sobre el disco de radio `r` (y centro `cx`, `cy`): para dominios circulares, sin borde dentado. */
  polar?: { r: number; cx?: number; cy?: number };
  malla?: boolean;
}) {
  const { zMin, zMax } = p.caja;
  const caras: { d: number; poly: [number, number][]; fill: string }[] = [];
  // Rejilla de parámetros (u; v) → punto (x; y): rectangular o polar.
  const nu = n;
  const nv = polar ? 2 * n : n;
  const punto = (i: number, j: number): [number, number] => {
    if (!polar) return [x0 + ((x1 - x0) * i) / nu, y0 + ((y1 - y0) * j) / nv];
    const r = (polar.r * i) / nu;
    const t = (2 * Math.PI * j) / nv;
    return [(polar.cx ?? 0) + r * Math.cos(t), (polar.cy ?? 0) + r * Math.sin(t)];
  };
  for (let i = 0; i < nu; i += 1) {
    for (let j = 0; j < nv; j += 1) {
      const vs = [punto(i, j), punto(i + 1, j), punto(i + 1, j + 1), punto(i, j + 1)].map(([x, y]) => [x, y, f(x, y)] as [number, number, number]);
      if (vs.some(([, , z]) => !Number.isFinite(z) || z < zMin - 1e-9 || z > zMax + 1e-9)) continue;
      const xc = vs.reduce((s, v) => s + v[0], 0) / 4;
      const yc = vs.reduce((s, v) => s + v[1], 0) / 4;
      if (recorte && !recorte(xc, yc)) continue;
      const zc = vs.reduce((s, v) => s + v[2], 0) / 4;
      // Luz: normal de la cara (producto vectorial de sus diagonales) en coordenadas de la caja.
      const [a, b, c, d] = vs as [[number, number, number], [number, number, number], [number, number, number], [number, number, number]];
      const d1 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const d2 = [d[0] - b[0], d[1] - b[1], d[2] - b[2]];
      const cxp = d1[1]! * d2[2]! - d1[2]! * d2[1]!;
      const cyp = d1[2]! * d2[0]! - d1[0]! * d2[2]!;
      const czp = d1[0]! * d2[1]! - d1[1]! * d2[0]!;
      const dzx = czp === 0 ? 0 : -cxp / czp;
      const dzy = czp === 0 ? 0 : -cyp / czp;
      const kz = (zMax - zMin) / Math.max(p.caja.xMax - p.caja.xMin, p.caja.yMax - p.caja.yMin);
      const nx = -dzx / kz;
      const ny = -dzy / kz;
      const luz = (nx * -0.45 + ny * -0.55 + 1) / Math.hypot(nx, ny, 1);
      const altura = (zc - zMin) / (zMax - zMin);
      const base = mezcla(tinta[0], tinta[1], 0.15 + 0.7 * altura);
      const fill = mezcla(base, "#0f172a", Math.max(0, 0.38 - 0.38 * luz));
      caras.push({ d: p.fondo(xc, yc, zc), poly: vs.map(([x, y, z]) => p.P(x, y, z)), fill });
    }
  }
  caras.sort((a, b) => b.d - a.d);
  return (
    <g opacity={opacity}>
      {caras.map((c, k) => (
        <polygon key={k} points={pts(c.poly)} fill={c.fill} stroke={malla ? "#ffffff" : c.fill} strokeOpacity={malla ? 0.45 : 1} strokeWidth={malla ? 0.6 : 0.4} strokeLinejoin="round" />
      ))}
    </g>
  );
}

/** Polilínea en el espacio: puntos (x; y; z). */
export function Linea3D({
  p,
  puntos,
  color = CAL.g,
  width = 2.6,
  dashed = false,
  cerrada = false,
}: {
  p: Proyeccion;
  puntos: [number, number, number][];
  color?: string;
  width?: number;
  dashed?: boolean;
  cerrada?: boolean;
}) {
  const d = puntos
    .filter(([x, y, z]) => Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z))
    .map(([x, y, z], k) => {
      const [sx, sy] = p.P(x, y, z);
      return `${k === 0 ? "M" : "L"}${sx},${sy}`;
    })
    .join("");
  return <path d={`${d}${cerrada ? "Z" : ""}`} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dashed ? "6 5" : undefined} />;
}

/** Curva t ↦ (x(t); y(t); z(t)) muestreada entre `t0` y `t1`. */
export const muestras = (r: (t: number) => [number, number, number], t0: number, t1: number, k = 80): [number, number, number][] =>
  Array.from({ length: k + 1 }, (_, i) => r(t0 + ((t1 - t0) * i) / k));

/** Punto en el espacio con, si se pide, su caída hasta el suelo. */
export function Punto3D({
  p,
  x,
  y,
  z,
  color = CAL.p,
  caida = false,
  r = 4.5,
}: {
  p: Proyeccion;
  x: number;
  y: number;
  z: number;
  color?: string;
  caida?: boolean;
  r?: number;
}) {
  const [sx, sy] = p.P(x, y, z);
  const [fx, fy] = p.P(x, y, p.caja.zMin);
  return (
    <g>
      {caida && <line x1={sx} y1={sy} x2={fx} y2={fy} stroke={color} strokeWidth={1.2} strokeDasharray="4 4" />}
      {caida && <circle cx={fx} cy={fy} r={3} fill={color} opacity={0.6} />}
      <circle cx={sx} cy={sy} r={r} fill={color} stroke="#fffef7" strokeWidth={1.5} />
    </g>
  );
}

/** Rótulo en el espacio. */
export function Rotulo3D({ p, x, y, z, children, color = CAL.ink, dx = 0, dy = 0, anchor = "middle", size = 13 }: { p: Proyeccion; x: number; y: number; z: number; children: ReactNode; color?: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end"; size?: number }) {
  const [sx, sy] = p.P(x, y, z);
  return (
    <text x={q(sx + dx)} y={q(sy + dy)} textAnchor={anchor} fontSize={size} fill={color} fontWeight={600} paintOrder="stroke" stroke="#fffef7" strokeWidth={3}>
      {typeof children === "string" ? hsub(children) : children}
    </text>
  );
}

/** Trozo de plano z = z0 + a(x − x0) + b(y − y0) de medio lado `r` alrededor de (x0; y0), translúcido. */
export function Plano3D({ p, x0, y0, z0, a, b, r = 1, color = CAL.ok, opacity = 0.32 }: { p: Proyeccion; x0: number; y0: number; z0: number; a: number; b: number; r?: number; color?: string; opacity?: number }) {
  const z = (x: number, y: number) => z0 + a * (x - x0) + b * (y - y0);
  const esquinas: [number, number][] = [
    [x0 - r, y0 - r],
    [x0 + r, y0 - r],
    [x0 + r, y0 + r],
    [x0 - r, y0 + r],
  ];
  const poly = esquinas.map(([x, y]) => p.P(x, y, z(x, y)));
  return <polygon points={pts(poly)} fill={color} fillOpacity={opacity} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />;
}

/** Flecha en el espacio de `de` a `a`. */
export function Flecha3D({ p, de, a, color = CAL.bad, width = 2.4 }: { p: Proyeccion; de: [number, number, number]; a: [number, number, number]; color?: string; width?: number }) {
  return <FlechaPx from={p.P(...de)} to={p.P(...a)} color={color} width={width} />;
}

/** Flecha entre dos píxeles. */
export function FlechaPx({ from, to, color = CAL.bad, width = 2.4 }: { from: [number, number]; to: [number, number]; color?: string; width?: number }) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  if (len < 1) return null;
  const ux = (to[0] - from[0]) / len;
  const uy = (to[1] - from[1]) / len;
  const base: [number, number] = [q(to[0] - ux * 10), q(to[1] - uy * 10)];
  const left: [number, number] = [q(base[0] - uy * 5), q(base[1] + ux * 5)];
  const right: [number, number] = [q(base[0] + uy * 5), q(base[1] - ux * 5)];
  return (
    <g>
      <line x1={q(from[0])} y1={q(from[1])} x2={base[0]} y2={base[1]} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <polygon points={pts([[q(to[0]), q(to[1])], left, right])} fill={color} />
    </g>
  );
}

/** Flecha en el plano del graficador, de (x0; y0) a (x1; y1). */
export function Flecha({ e, de, a, color = CAL.bad, width = 2.4 }: { e: Ejes; de: [number, number]; a: [number, number]; color?: string; width?: number }) {
  return <FlechaPx from={[e.X(de[0]), e.Y(de[1])]} to={[e.X(a[0]), e.Y(a[1])]} color={color} width={width} />;
}

/**
 * Segmentos de la curva de nivel f = c en el rectángulo de la vista, por cuadrados marchantes sobre una rejilla de
 * n × n celdas. Devuelve un `d` de path (en píxeles del graficador, o de la proyección si se pasa `aPx`).
 */
export function curvaNivel(f: Fn2, c: number, box: { xMin: number; xMax: number; yMin: number; yMax: number }, aPx: (x: number, y: number) => [number, number], n = 72): string {
  const hx = (box.xMax - box.xMin) / n;
  const hy = (box.yMax - box.yMin) / n;
  const v: number[][] = [];
  for (let i = 0; i <= n; i += 1) {
    v.push([]);
    for (let j = 0; j <= n; j += 1) v[i]!.push(f(box.xMin + i * hx, box.yMin + j * hy) - c);
  }
  let d = "";
  const cruce = (x1: number, y1: number, a: number, x2: number, y2: number, b: number): [number, number] => {
    const t = a / (a - b);
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  };
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1) {
      const x = box.xMin + i * hx;
      const y = box.yMin + j * hy;
      const a = v[i]![j]!;
      const b = v[i + 1]![j]!;
      const cc = v[i + 1]![j + 1]!;
      const dd = v[i]![j + 1]!;
      if (![a, b, cc, dd].every(Number.isFinite)) continue;
      const cortes: [number, number][] = [];
      if (a > 0 !== b > 0) cortes.push(cruce(x, y, a, x + hx, y, b));
      if (b > 0 !== cc > 0) cortes.push(cruce(x + hx, y, b, x + hx, y + hy, cc));
      if (cc > 0 !== dd > 0) cortes.push(cruce(x + hx, y + hy, cc, x, y + hy, dd));
      if (dd > 0 !== a > 0) cortes.push(cruce(x, y + hy, dd, x, y, a));
      for (let k = 0; k + 1 < cortes.length; k += 2) {
        const [p1, p2] = [aPx(...cortes[k]!), aPx(...cortes[k + 1]!)];
        d += `M${q(p1[0])},${q(p1[1])}L${q(p2[0])},${q(p2[1])}`;
      }
    }
  }
  return d;
}

/** Curvas de nivel de f en el mapa (graficador): una por cada valor de `niveles`. */
export function Niveles({
  e,
  f,
  niveles,
  color = CAL.f,
  width = 1.5,
  resaltar,
  n,
}: {
  e: Ejes;
  f: Fn2;
  niveles: readonly number[];
  color?: string;
  width?: number;
  /** Nivel que se dibuja más grueso y con otro color. */
  resaltar?: { c: number; color: string };
  n?: number;
}) {
  const box = e.vista;
  const aPx = (x: number, y: number): [number, number] => [e.X(x), e.Y(y)];
  return (
    <g fill="none" strokeLinecap="round">
      {niveles.map((c) => (
        <path key={c} d={curvaNivel(f, c, box, aPx, n)} stroke={color} strokeWidth={width} opacity={0.75} />
      ))}
      {resaltar && <path d={curvaNivel(f, resaltar.c, box, aPx, n)} stroke={resaltar.color} strokeWidth={3} />}
    </g>
  );
}

/** Curva de nivel f = c levantada a la altura c (sobre la superficie) o tendida en el suelo (`enSuelo`). */
export function Nivel3D({ p, f, c, color = CAL.g, width = 2.6, enSuelo = false, dashed = false }: { p: Proyeccion; f: Fn2; c: number; color?: string; width?: number; enSuelo?: boolean; dashed?: boolean }) {
  const z = enSuelo ? p.caja.zMin : c;
  const d = curvaNivel(f, c, p.caja, (x, y) => p.P(x, y, z), 60);
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeDasharray={dashed ? "5 4" : undefined} />;
}

/**
 * Región del plano { (x; y) : dentro(x; y) } sombreada en el graficador (dominios): columnas finas cuyos extremos se
 * afinan por bisección, para que el borde no salga escalonado.
 */
export function Region({ e, dentro, color = CAL.ok, opacity = 0.18, n = 150 }: { e: Ejes; dentro: (x: number, y: number) => boolean; color?: string; opacity?: number; n?: number }) {
  const { xMin, xMax, yMin, yMax } = e.vista;
  const hx = (xMax - xMin) / n;
  const m = 120;
  const hy = (yMax - yMin) / m;
  const borde = (x: number, a: number, b: number) => {
    // a está en un lado y b en el otro: se busca el cambio.
    const ina = dentro(x, a);
    let lo = a;
    let hi = b;
    for (let k = 0; k < 18; k += 1) {
      const mid = (lo + hi) / 2;
      if (dentro(x, mid) === ina) lo = mid;
      else hi = mid;
    }
    return (lo + hi) / 2;
  };
  const rects: ReactNode[] = [];
  for (let i = 0; i < n; i += 1) {
    const x = xMin + (i + 0.5) * hx;
    let start: number | null = dentro(x, yMin) ? yMin : null;
    for (let j = 1; j <= m; j += 1) {
      const y = yMin + j * hy;
      const ok = dentro(x, y);
      if (ok && start === null) start = borde(x, y - hy, y);
      if ((!ok || j === m) && start !== null) {
        const end = ok ? yMax : borde(x, y - hy, y);
        const px = e.X(xMin + i * hx);
        rects.push(<rect key={`${i}-${j}`} x={q(px)} y={q(e.Y(end))} width={q(e.X(xMin + (i + 1) * hx) - px + 0.5)} height={q(e.Y(start) - e.Y(end))} />);
        start = null;
      }
    }
  }
  return (
    <g fill={color} opacity={opacity}>
      {rects}
    </g>
  );
}

/**
 * Asa que se arrastra en vertical en el espacio, sobre la vertical de (x; y): para elegir una altura z (el nivel c de
 * un plano horizontal, por ejemplo). Con las flechas arriba y abajo avanza `paso`.
 */
export function ArrastreZ({
  p,
  x,
  y,
  z,
  label,
  onChange,
  min = p.caja.zMin,
  max = p.caja.zMax,
  paso = 0.5,
  color = CAL.p,
}: {
  p: Proyeccion;
  x: number;
  y: number;
  z: number;
  label: string;
  onChange: (z: number) => void;
  min?: number;
  max?: number;
  paso?: number;
  color?: string;
}) {
  const [sx, sy] = p.P(x, y, z);
  const snap = (v: number) => Number(Math.min(max, Math.max(min, Math.round(v / paso) * paso)).toFixed(6));
  return (
    <DraggablePoint
      x={sx}
      y={sy}
      label={label}
      color={color}
      step={paso * p.escalaZ}
      onMove={(_, my) => {
        const next = snap(z + (sy - my) / p.escalaZ);
        if (next !== z) onChange(next);
      }}
    />
  );
}
