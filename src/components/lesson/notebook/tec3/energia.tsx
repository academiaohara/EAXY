"use client";

import { TPAL, q } from "../tec1/dibujo-tec";

/** Piezas de dibujo del tema 08 de Tecnología 3.º ESO: sol, paneles, aerogenerador y bombilla. */

export const SUN = "#f59e0b";
export const SUN_SOFT = "#fef3c7";

/** Sol con rayos regulares. */
export function Sun({ x, y, r = 16 }: { x: number; y: number; r?: number }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: 12 }, (_, k) => {
        const a = (k * Math.PI) / 6;
        return <line key={k} x1={q(x + Math.cos(a) * r * 1.3)} y1={q(y + Math.sin(a) * r * 1.3)} x2={q(x + Math.cos(a) * r * 1.65)} y2={q(y + Math.sin(a) * r * 1.65)} stroke={SUN} strokeWidth={2.4} strokeLinecap="round" />;
      })}
      <circle cx={x} cy={y} r={r} fill={SUN_SOFT} stroke={SUN} strokeWidth={2.4} />
    </g>
  );
}

/** Panel fotovoltaico (rejilla de células) o colector térmico (tubo en zigzag); (x, y) es la esquina superior izquierda. */
export function Panel({ x, y, w, h, kind }: { x: number; y: number; w: number; h: number; kind: "fv" | "termico" }) {
  const fv = kind === "fv";
  const c = fv ? TPAL.blueprint : TPAL.warn;
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={q(w)} height={q(h)} rx={2} fill={fv ? "#cfe0fb" : TPAL.warnSoft} stroke={c} strokeWidth={2} />
      {fv ? (
        <path d={[1, 2, 3].map((k) => `M${q(x + (w * k) / 4)},${q(y)} V${q(y + h)}`).join(" ") + ` M${q(x)},${q(y + h / 2)} H${q(x + w)}`} stroke={c} strokeWidth={1.1} />
      ) : (
        <path d={`M${q(x + w * 0.15)},${q(y + h * 0.85)} V${q(y + h * 0.18)} H${q(x + w * 0.38)} V${q(y + h * 0.82)} H${q(x + w * 0.62)} V${q(y + h * 0.18)} H${q(x + w * 0.85)} V${q(y + h * 0.85)}`} fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" />
      )}
    </g>
  );
}

/** Aerogenerador: (x, y) es el pie de la torre; `angle` gira el rotor. */
export function Turbine({ x, y, tower, blade, angle = 0, color = TPAL.steelStroke, width = 2 }: { x: number; y: number; tower: number; blade: number; angle?: number; color?: string; width?: number }) {
  const b = Math.max(1.6, blade * 0.09);
  return (
    <g pointerEvents="none">
      <path d={`M${q(x - width * 1.4)},${q(y)} L${q(x - width * 0.7)},${q(y - tower)} H${q(x + width * 0.7)} L${q(x + width * 1.4)},${q(y)} Z`} fill={TPAL.steelLight} stroke={color} strokeWidth={width * 0.75} strokeLinejoin="round" />
      <g transform={`translate(${q(x)} ${q(y - tower)}) rotate(${q(angle)})`}>
        {[0, 120, 240].map((r) => (
          <path key={r} transform={`rotate(${r})`} d={`M0,0 L${q(b)},${q(-blade * 0.25)} L0,${q(-blade)} L${q(-b * 0.4)},${q(-blade * 0.25)} Z`} fill="#ffffff" stroke={color} strokeWidth={width * 0.75} strokeLinejoin="round" />
        ))}
        <circle r={width * 1.3} fill={color} />
      </g>
    </g>
  );
}

/** Bombilla de radio `r`, apagada o encendida. */
export function Bulb({ x, y, r = 16, on = true }: { x: number; y: number; r?: number; on?: boolean }) {
  return (
    <g pointerEvents="none">
      <path d={`M${q(x - r * 0.42)},${q(y + r * 0.9)} A${r},${r} 0 1 1 ${q(x + r * 0.42)},${q(y + r * 0.9)} Z`} fill={on ? SUN_SOFT : "#ffffff"} stroke={on ? SUN : TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={q(x - r * 0.42)} y={q(y + r * 0.95)} width={q(r * 0.84)} height={q(r * 0.55)} rx={2} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
    </g>
  );
}
