"use client";

import { C } from "../kit";

/** Piezas comunes del tema 7 «Óptica» de Física 2.º Bachillerato. */

/** Color aproximado de la luz visible de longitud de onda nm (380–780 nm). */
export function wavelengthColor(nm: number) {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm < 440) [r, g, b] = [(440 - nm) / 60, 0, 1];
  else if (nm < 490) [r, g, b] = [0, (nm - 440) / 50, 1];
  else if (nm < 510) [r, g, b] = [0, 1, (510 - nm) / 20];
  else if (nm < 580) [r, g, b] = [(nm - 510) / 70, 1, 0];
  else if (nm < 645) [r, g, b] = [1, (645 - nm) / 65, 0];
  else [r, g, b] = [1, 0, 0];
  const k = (v: number) => Math.round(Math.max(0, Math.min(1, v)) * 210);
  return `rgb(${k(r)},${k(g)},${k(b)})`;
}

/** Lente delgada vertical centrada en (x, y) con semialtura h: convergente (bordes finos) o divergente. */
export function Lens({ x, y, h, converging, color = C.secant }: { x: number; y: number; h: number; converging: boolean; color?: string }) {
  const w = 9;
  const d = converging
    ? `M${x},${y - h} Q${x + 2 * w},${y} ${x},${y + h} Q${x - 2 * w},${y} ${x},${y - h} Z`
    : `M${x - w},${y - h} L${x + w},${y - h} Q${x + 1},${y} ${x + w},${y + h} L${x - w},${y + h} Q${x - 1},${y} ${x - w},${y - h} Z`;
  return <path d={d} fill={`${color}33`} stroke={color} strokeWidth={1.5} />;
}

/** Polilínea de un rayo; dashed para prolongaciones virtuales. */
export function Ray({ points, color, dashed = false, width = 1.6 }: { points: [number, number][]; color: string; dashed?: boolean; width?: number }) {
  return (
    <polyline
      points={points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "5 4" : undefined}
      strokeLinejoin="round"
    />
  );
}

/** Flecha vertical que hace de objeto o imagen: pie en el eje (x, y0), altura h en px (positiva hacia arriba). */
export function UprightArrow({ x, y0, h, color, label, dashed = false }: { x: number; y0: number; h: number; color: string; label?: string; dashed?: boolean }) {
  const tip = y0 - h;
  const s = Math.sign(h) || 1;
  return (
    <g>
      <line x1={x} y1={y0} x2={x} y2={tip} stroke={color} strokeWidth={2.5} strokeDasharray={dashed ? "4 3" : undefined} />
      <path d={`M${x - 6},${tip + 9 * s} L${x},${tip} L${x + 6},${tip + 9 * s}`} fill="none" stroke={color} strokeWidth={2.5} />
      {label && (
        <text x={x} y={h >= 0 ? tip - 8 : tip + 18} textAnchor="middle" fontSize={11} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Marca de un punto del eje óptico (foco, centro…). */
export function AxisMark({ x, y, label, color = C.ink }: { x: number; y: number; label: string; color?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={3} fill={color} />
      <text x={x} y={y - 8} textAnchor="middle" fontSize={11} fill={color}>
        {label}
      </text>
    </g>
  );
}
