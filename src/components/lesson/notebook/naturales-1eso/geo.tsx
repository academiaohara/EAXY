"use client";

import { C } from "../kit";

/** Grados → radianes. Ángulos medidos en sentido antihorario, como en el papel. */
export const rad = (d: number) => (d * Math.PI) / 180;
/** Punto a distancia r del centro en dirección `deg` (y hacia arriba en pantalla). */
export const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  // Redondeado: el servidor y el navegador dan los mismos números (sin avisos de hidratación).
  Math.round((cx + r * Math.cos(rad(deg))) * 100) / 100,
  Math.round((cy - r * Math.sin(rad(deg))) * 100) / 100,
];
/** Ángulo (0…360) desde el centro hasta el punto (px, py). */
export const angleOf = (cx: number, cy: number, px: number, py: number) => {
  const a = (Math.atan2(cy - py, px - cx) * 180) / Math.PI;
  return (a + 360) % 360;
};

/** Semirrecta desde (x, y) en dirección `deg`, de longitud `len`, con flecha. */
export function Ray({ x, y, deg, len, color = C.ink, width = 2.4, arrow = true }: { x: number; y: number; deg: number; len: number; color?: string; width?: number; arrow?: boolean }) {
  const [ex, ey] = polar(x, y, len, deg);
  const [a1x, a1y] = polar(ex, ey, 10, deg + 155);
  const [a2x, a2y] = polar(ex, ey, 10, deg - 155);
  return (
    <g>
      <line x1={x} y1={y} x2={ex} y2={ey} stroke={color} strokeWidth={width} strokeLinecap="round" />
      {arrow && <path d={`M${ex},${ey} L${a1x},${a1y} L${a2x},${a2y} Z`} fill={color} />}
    </g>
  );
}

/** Arco de ángulo entre las direcciones `from` y `to` (antihorario), con rótulo opcional. */
export function AngleArc({
  x,
  y,
  from,
  to,
  r = 34,
  color = C.secant,
  label,
  fill = true,
}: {
  x: number;
  y: number;
  from: number;
  to: number;
  r?: number;
  color?: string;
  label?: string;
  fill?: boolean;
}) {
  const sweep = (((to - from) % 360) + 360) % 360;
  const [sx, sy] = polar(x, y, r, from);
  const [ex, ey] = polar(x, y, r, to);
  const large = sweep > 180 ? 1 : 0;
  const right = Math.abs(sweep - 90) < 0.01;
  const mid = from + sweep / 2;
  const [lx, ly] = polar(x, y, r + 18, mid);
  return (
    <g>
      {right ? (
        <path
          d={`M${polar(x, y, r * 0.55, from).join(",")} L${polar(polar(x, y, r * 0.55, from)[0], polar(x, y, r * 0.55, from)[1], r * 0.55, to).join(",")} L${polar(x, y, r * 0.55, to).join(",")}`}
          fill="none"
          stroke={color}
          strokeWidth={1.8}
        />
      ) : (
        <path
          d={`M${x},${y} L${sx},${sy} A${r},${r} 0 ${large} 0 ${ex},${ey} Z`}
          fill={fill ? `${color}30` : "none"}
          stroke={color}
          strokeWidth={1.6}
        />
      )}
      {label && (
        <text x={lx} y={ly + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Transportador semicircular centrado en (x, y): marcas cada 2° y números cada 10° (o cada `every`). */
export function Protractor({ x, y, r, every = 10, color = C.muted }: { x: number; y: number; r: number; every?: number; color?: string }) {
  return (
    <g>
      <path d={`M${x - r},${y} A${r},${r} 0 0 1 ${x + r},${y} Z`} fill="#264e820a" stroke={color} />
      {Array.from({ length: 91 }, (_, k) => {
        const d = k * 2;
        const big = d % every === 0;
        const [ax, ay] = polar(x, y, r, d);
        const [bx, by] = polar(x, y, r - (big ? 12 : d % 10 === 0 ? 9 : 5), d);
        const [tx, ty] = polar(x, y, r - 24, d);
        return (
          <g key={k}>
            <line x1={ax} y1={ay} x2={bx} y2={by} stroke={color} strokeWidth={big ? 1.2 : 0.7} />
            {big && (
              <text x={tx} y={d === 0 || d === 180 ? ty - 5 : ty + 4} textAnchor="middle" fontSize={10} fill={color}>
                {d}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Punto con nombre. */
export function Dot({ x, y, name, color = C.ink, dx = 10, dy = -10 }: { x: number; y: number; name?: string; color?: string; dx?: number; dy?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={4.5} fill={color} />
      {name && (
        <text x={x + dx} y={y + dy} fontSize={15} fontWeight={600} fill={color}>
          {name}
        </text>
      )}
    </g>
  );
}

/** Cuadrícula de `cols` × `rows` casillas de lado `u`, con el origen abajo a la izquierda en (ox, oy). */
export const board = (u: number, ox: number, oy: number) => ({
  px: (x: number) => ox + x * u,
  py: (y: number) => oy - y * u,
  unx: (p: number) => (p - ox) / u,
  uny: (p: number) => (oy - p) / u,
});

export function GridLines({ u, ox, oy, cols, rows }: { u: number; ox: number; oy: number; cols: number; rows: number }) {
  return (
    <g data-label-weight="0.1">
      {Array.from({ length: cols + 1 }, (_, k) => (
        <line key={`v${k}`} x1={ox + k * u} x2={ox + k * u} y1={oy} y2={oy - rows * u} stroke="#bed0e3" strokeOpacity={0.6} />
      ))}
      {Array.from({ length: rows + 1 }, (_, k) => (
        <line key={`h${k}`} x1={ox} x2={ox + cols * u} y1={oy - k * u} y2={oy - k * u} stroke="#bed0e3" strokeOpacity={0.6} />
      ))}
    </g>
  );
}

/** Vértices de un polígono regular de n lados centrado en (cx, cy), con un lado horizontal abajo si n es par. */
export const regular = (n: number, cx: number, cy: number, r: number) =>
  Array.from({ length: n }, (_, k) => {
    const t = -Math.PI / 2 + (2 * Math.PI * k) / n + (n % 2 === 0 ? Math.PI / n : 0);
    return [Math.round((cx + r * Math.cos(t)) * 100) / 100, Math.round((cy + r * Math.sin(t)) * 100) / 100] as [number, number];
  });
