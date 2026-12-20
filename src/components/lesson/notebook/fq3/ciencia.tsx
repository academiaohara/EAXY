"use client";

import { arrowHeadPath, C } from "../kit";
import { hsub } from "../svg-sub";

/** Piezas comunes del tema 01 «El trabajo científico» de Física y Química 3.º ESO. */

const r2 = (n: number) => Math.round(n * 100) / 100;

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻", "−": "⁻", "+": "⁺" };
const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };

/** Texto en superíndice («18» → «¹⁸», «2−» → «²⁻»). */
export const sup = (t: string | number) => String(t).split("").map((c) => SUP[c] ?? c).join("");
/** Texto en subíndice («8» → «₈»). */
export const sub = (t: string | number) => String(t).split("").map((c) => SUB[c] ?? c).join("");

/** Fórmula química con subíndices: [["Al", 2], ["S", 3]] → «Al₂S₃». Los elementos con 0 átomos no se escriben. */
export const formula = (parts: [string, number][]) =>
  parts
    .filter(([, n]) => n > 0)
    .map(([el, n]) => `${el}${n > 1 ? sub(n) : ""}`)
    .join("");

/** «10⁷», «10⁻¹⁰»… con superíndices tipográficos. */
export const pow10 = (n: number) => `10${sup(n)}`;

/** Carga de un ion en superíndice: «⁺», «²⁻», o nada si es neutro. */
export const charge = (q: number) => (q === 0 ? "" : sup(`${Math.abs(q) === 1 ? "" : Math.abs(q)}${q > 0 ? "+" : "-"}`));

/** Péndulo colgado en (x, y): longitud en píxeles, ángulo en grados y radio de la bola. */
export function Pendulum({
  x,
  y,
  length,
  angle,
  r,
  color = C.curve,
  label,
  showAngle = false,
  angleLabel,
  showLength = false,
  lengthLabel,
  showSwing = false,
  massLabel,
  ghostAngle,
  ghostLength,
}: {
  x: number;
  y: number;
  length: number;
  angle: number;
  r: number;
  color?: string;
  label?: string;
  showAngle?: boolean;
  angleLabel?: string;
  showLength?: boolean;
  lengthLabel?: string;
  showSwing?: boolean;
  massLabel?: string;
  ghostAngle?: number;
  ghostLength?: number;
}) {
  const a = (angle * Math.PI) / 180;
  const ux = Math.sin(a);
  const uy = Math.cos(a);
  const bx = r2(x + length * ux);
  const by = r2(y + length * uy);

  const swingDeg = Math.max(12, Math.abs(angle));
  const sa = (swingDeg * Math.PI) / 180;
  const sx1 = r2(x - length * Math.sin(sa));
  const sy1 = r2(y + length * Math.cos(sa));
  const sx2 = r2(x + length * Math.sin(sa));
  const sy2 = r2(y + length * Math.cos(sa));

  const ar = Math.min(44, Math.max(22, length * 0.32));
  const ax = r2(x + ar * ux);
  const ay = r2(y + ar * uy);
  const midA = a / 2;
  const alx = r2(x + (ar + 12) * Math.sin(midA));
  const aly = r2(y + (ar + 12) * Math.cos(midA) + 4);

  const nx = angle >= 0 ? -uy : uy;
  const ny = angle >= 0 ? ux : -ux;
  const off = Math.max(20, r + 10);
  const lx0 = r2(x + nx * off);
  const ly0 = r2(y + ny * off);
  const lx1 = r2(bx + nx * off);
  const ly1 = r2(by + ny * off);
  const lmx = r2((lx0 + lx1) / 2 + nx * 12);
  const lmy = r2((ly0 + ly1) / 2 + ny * 12 + 4);

  const hasGhost = ghostAngle !== undefined || ghostLength !== undefined;
  const ga = ((ghostAngle ?? angle) * Math.PI) / 180;
  const gLen = ghostLength ?? length;
  const gbx = r2(x + gLen * Math.sin(ga));
  const gby = r2(y + gLen * Math.cos(ga));

  const eyeX = r2(bx - ux * r);
  const eyeY = r2(by - uy * r);

  return (
    <g pointerEvents="none">
      {/* Soporte de laboratorio con rayado */}
      {[-24, -14, -4, 6, 16, 26].map((dx) => (
        <line key={dx} x1={x + dx} y1={y} x2={x + dx + 5} y2={y - 6} stroke={C.ink} strokeOpacity={0.45} strokeWidth={1.3} strokeLinecap="round" />
      ))}
      <line x1={x - 32} x2={x + 32} y1={y} y2={y} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />

      {/* Referencia fantasma opcional */}
      {hasGhost && (
        <g opacity={0.35}>
          <line x1={x} y1={y} x2={gbx} y2={gby} stroke={C.muted} strokeWidth={1.4} strokeDasharray="3 4" />
          <circle cx={gbx} cy={gby} r={r} fill="none" stroke={C.muted} strokeWidth={1.4} strokeDasharray="3 3" />
        </g>
      )}

      {/* Eje vertical de equilibrio */}
      <line x1={x} x2={x} y1={y} y2={r2(y + length + r + 10)} stroke={C.muted} strokeOpacity={0.75} strokeDasharray="4 4" />

      {/* Arco de oscilación */}
      {showSwing && length > 16 && (
        <g>
          <path d={`M${sx1},${sy1} A${length},${length} 0 0 0 ${sx2},${sy2}`} fill="none" stroke={color} strokeOpacity={0.45} strokeWidth={1.5} strokeDasharray="4 4" />
          <path d={arrowHeadPath(r2(sx1 + Math.cos(sa) * 8), r2(sy1 + Math.sin(sa) * 8), sx1, sy1, 6.5)} fill={color} fillOpacity={0.65} />
          <path d={arrowHeadPath(r2(sx2 - Math.cos(sa) * 8), r2(sy2 + Math.sin(sa) * 8), sx2, sy2, 6.5)} fill={color} fillOpacity={0.65} />
        </g>
      )}

      {/* Sector angular */}
      {showAngle && Math.abs(angle) >= 2 && (
        <g>
          <path d={`M${x},${y} L${x},${r2(y + ar)} A${ar},${ar} 0 0 ${angle > 0 ? 0 : 1} ${ax},${ay} Z`} fill={C.tangent} fillOpacity={0.13} />
          <path d={`M${x},${r2(y + ar)} A${ar},${ar} 0 0 ${angle > 0 ? 0 : 1} ${ax},${ay}`} fill="none" stroke={C.tangent} strokeWidth={1.6} />
          {angleLabel && (
            <text x={alx} y={aly} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.tangent}>
              {hsub(angleLabel)}
            </text>
          )}
        </g>
      )}

      {/* Cota de longitud */}
      {showLength && length > 20 && (
        <g>
          <line x1={lx0} y1={ly0} x2={lx1} y2={ly1} stroke={C.curve} strokeWidth={1.5} />
          <line x1={r2(lx0 - nx * 4)} y1={r2(ly0 - ny * 4)} x2={r2(lx0 + nx * 4)} y2={r2(ly0 + ny * 4)} stroke={C.curve} strokeWidth={1.5} />
          <line x1={r2(lx1 - nx * 4)} y1={r2(ly1 - ny * 4)} x2={r2(lx1 + nx * 4)} y2={r2(ly1 + ny * 4)} stroke={C.curve} strokeWidth={1.5} />
          <text x={lmx} y={lmy} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
            {hsub(lengthLabel ?? "L")}
          </text>
        </g>
      )}

      {/* Hilo y bola */}
      <line x1={x} y1={y} x2={eyeX} y2={eyeY} stroke={C.ink} strokeWidth={1.8} />
      <circle cx={x} cy={y} r={3.2} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <circle cx={eyeX} cy={eyeY} r={2.2} fill="#fffef7" stroke={color} strokeWidth={1.5} />
      <circle cx={bx} cy={by} r={r} fill={`${color}38`} stroke={color} strokeWidth={2} />
      <path
        d={`M${r2(bx - r * 0.48)},${r2(by - r * 0.35)} A${r2(r * 0.65)},${r2(r * 0.65)} 0 0 1 ${r2(bx + r * 0.15)},${r2(by - r * 0.56)}`}
        fill="none"
        stroke="#fffef7"
        strokeOpacity={0.75}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      {massLabel && (
        <text
          x={bx}
          y={r >= 13 ? by + 4 : by + r + 14}
          textAnchor="middle"
          fontSize={r >= 13 ? 10.5 : 12}
          fontWeight={600}
          fill={C.ink}
        >
          {hsub(massLabel)}
        </text>
      )}
      {label && (
        <text x={x} y={y - 12} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}>
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

/** Color de cada elemento en los dibujos de bolas. */
export const ELEMENT_COLOR: Record<string, string> = {
  H: C.muted,
  He: C.point,
  Fe: C.secant,
  O: C.derivative,
  S: C.secant,
  C: C.ink,
  N: C.curve,
  Cl: C.tangent,
  Na: C.point,
  Mg: C.point,
  Al: C.point,
};

/** Átomo dibujado como bola con su símbolo, centrado en (x, y). */
export function AtomBall({ x, y, el, r = 15, label }: { x: number; y: number; el: string; r?: number; label?: string }) {
  const color = ELEMENT_COLOR[el] ?? C.muted;
  const rx = r2(x - r * 0.46);
  const ry = r2(y - r * 0.34);
  const ax = r2(x + r * 0.14);
  const ay = r2(y - r * 0.54);
  const ar = r2(r * 0.65);
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="#fffef7" />
      <circle cx={x} cy={y} r={r} fill={`${color}2e`} stroke={color} strokeWidth={1.8} />
      <path d={`M${rx},${ry} A${ar},${ar} 0 0 1 ${ax},${ay}`} fill="none" stroke="#fffef7" strokeOpacity={0.78} strokeWidth={1.7} strokeLinecap="round" />
      <text x={x} y={r2(y + r * 0.34)} textAnchor="middle" fontSize={Math.round(r * 0.88)} fontWeight={600} fill={C.ink}>
        {hsub(label ?? el)}
      </text>
    </g>
  );
}
