"use client";

import { C, arrowHeadPath } from "../kit";
import { TPAL, q } from "./dibujo-tec";

/** Piezas comunes de ingeniería y cinemática del tema de mecanismos de Tecnología 1.º ESO. */

/** Módulo de dibujo: px de diámetro por diente. */
export const MODULE = 4;

/** Rueda dentada técnica con dientes simétricos, aro mecanizado, radios y marcador de giro. */
export function Gear({
  cx,
  cy,
  z,
  color = TPAL.blueprint,
  phase = 0,
  m = MODULE,
  angle = 0,
  showPitch = false,
  spokes = true,
}: {
  cx: number;
  cy: number;
  z: number;
  color?: string;
  phase?: number;
  m?: number;
  angle?: number;
  showPitch?: boolean;
  spokes?: boolean;
}) {
  const safeZ = Math.max(6, Math.round(z));
  const r = (safeZ * m) / 2;
  const ro = r + m * 0.75;
  const ri = Math.max(2, r - m * 0.85);
  const step = (2 * Math.PI) / safeZ;

  // Cada diente es simétrico respecto a `a`: cresta centrada en `a` y valle centrado en `a + 0.5 * step`.
  const pts = Array.from({ length: safeZ }, (_, k) => {
    const a = phase + k * step;
    return [
      [ro, a - step * 0.14],
      [ro, a + step * 0.14],
      [ri, a + step * 0.3],
      [ri, a + step * 0.7],
    ];
  })
    .flat()
    .map(([rr, a]) => `${q(cx + rr * Math.cos(a))},${q(cy + rr * Math.sin(a))}`)
    .join(" ");

  const rimR = ri - Math.max(2.5, m * 0.8);
  const hubR = Math.max(4.5, Math.min(11, r * 0.28));
  const showSpokes = spokes && rimR - hubR >= 9;
  const spokeCount = safeZ >= 24 ? 5 : 4;
  const rotDeg = q((angle * 180) / Math.PI);
  const markerR = Math.max(hubR + 1.5, ri - m * 0.25);

  return (
    <g transform={angle ? `rotate(${rotDeg} ${q(cx)} ${q(cy)})` : undefined}>
      <polygon points={pts} fill={color} fillOpacity={0.16} stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
      {showPitch && <circle cx={q(cx)} cy={q(cy)} r={q(r)} fill="none" stroke={color} strokeWidth={0.9} strokeDasharray="3 3" strokeOpacity={0.55} />}
      {rimR > hubR + 3 && <circle cx={q(cx)} cy={q(cy)} r={q(rimR)} fill="#ffffff" fillOpacity={0.72} stroke={color} strokeWidth={1} strokeOpacity={0.55} />}
      {showSpokes &&
        Array.from({ length: spokeCount }, (_, idx) => {
          const sa = phase + (idx * 2 * Math.PI) / spokeCount;
          return (
            <line
              key={idx}
              x1={q(cx + hubR * Math.cos(sa))}
              y1={q(cy + hubR * Math.sin(sa))}
              x2={q(cx + rimR * Math.cos(sa))}
              y2={q(cy + rimR * Math.sin(sa))}
              stroke={color}
              strokeWidth={Math.max(2.2, m * 0.75)}
              strokeOpacity={0.5}
              strokeLinecap="round"
            />
          );
        })}
      <circle cx={q(cx)} cy={q(cy)} r={q(hubR)} fill={TPAL.steelLight} stroke={color} strokeWidth={1.5} />
      <circle cx={q(cx)} cy={q(cy)} r={q(Math.max(2, hubR * 0.42))} fill={TPAL.steelStroke} />
      <circle cx={q(cx + markerR * Math.cos(phase))} cy={q(cy + markerR * Math.sin(phase))} r={2.3} fill={color} />
    </g>
  );
}

/** Flecha curva de sentido de giro sobre una rueda (o bajo ella): horario o antihorario. */
export function Spin({
  cx,
  cy,
  r,
  cw,
  color = C.ink,
  below = false,
}: {
  cx: number;
  cy: number;
  r: number;
  cw: boolean;
  color?: string;
  below?: boolean;
}) {
  const shift = below ? Math.PI : 0;
  const a0 = -Math.PI * 0.76 + shift;
  const a1 = -Math.PI * 0.24 + shift;
  const [s, e] = cw ? [a0, a1] : [a1, a0];
  const x0 = q(cx + r * Math.cos(s));
  const y0 = q(cy + r * Math.sin(s));
  const x1 = q(cx + r * Math.cos(e));
  const y1 = q(cy + r * Math.sin(e));
  const tx = cw ? -Math.sin(e) : Math.sin(e);
  const ty = cw ? Math.cos(e) : -Math.cos(e);
  return (
    <g pointerEvents="none">
      <path d={`M${x0},${y0} A${q(r)},${q(r)} 0 0 ${cw ? 1 : 0} ${x1},${y1}`} fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
      <path d={arrowHeadPath(x1 - tx * 10, y1 - ty * 10, x1 + tx * 2, y1 + ty * 2, 7.5, 0.5)} fill={color} />
    </g>
  );
}

/** Rueda dentada vista de canto para trenes de engranajes, con estrías animables mediante `scroll`. */
export function GearSide({
  x,
  y,
  z,
  k,
  color = TPAL.blueprint,
  w = 16,
  scroll = 0,
}: {
  x: number;
  y: number;
  z: number;
  k: number;
  color?: string;
  w?: number;
  scroll?: number;
}) {
  const h = z * k;
  const teeth = Math.max(3, Math.round(z / 3.5));
  const step = h / teeth;
  const top = y - h / 2;
  const bottom = y + h / 2;
  const phase = ((scroll % step) + step) % step;

  return (
    <g>
      <rect x={q(x - w / 2)} y={q(top)} width={q(w)} height={q(h)} rx={2} fill={color} fillOpacity={0.22} stroke={color} strokeWidth={1.6} />
      <rect x={q(x - w / 2 + 1)} y={q(top + 1)} width={q(Math.max(2, w * 0.28))} height={q(Math.max(2, h - 2))} fill="#ffffff" fillOpacity={0.35} />
      {Array.from({ length: teeth + 1 }, (_, i) => {
        const yy = top + phase + i * step;
        if (yy <= top + 1.5 || yy >= bottom - 1.5) return null;
        return <line key={i} x1={q(x - w / 2 + 1)} x2={q(x + w / 2 - 1)} y1={q(yy)} y2={q(yy)} stroke={color} strokeWidth={1.05} strokeOpacity={0.75} />;
      })}
      <rect x={q(x - w / 2 - 2)} y={q(y - 4.5)} width={q(w + 4)} height={9} rx={2} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1} />
    </g>
  );
}

/** Polea acanalada con radios giratorios, garganta oscura y horquilla de soporte. */
export function PulleyWheel({
  cx,
  cy,
  r = 18,
  angle = 0,
  color = TPAL.blueprint,
  strap = "none",
}: {
  cx: number;
  cy: number;
  r?: number;
  angle?: number;
  color?: string;
  strap?: "top" | "bottom" | "none";
}) {
  const rotDeg = q((angle * 180) / Math.PI);
  const innerR = Math.max(6, r - 3.5);
  return (
    <g>
      <circle cx={q(cx)} cy={q(cy)} r={q(r)} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.4} />
      <circle cx={q(cx)} cy={q(cy)} r={q(innerR)} fill={color} fillOpacity={0.18} stroke={color} strokeWidth={1.4} />
      <g transform={angle ? `rotate(${rotDeg} ${q(cx)} ${q(cy)})` : undefined}>
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, idx) => (
          <line
            key={idx}
            x1={q(cx)}
            y1={q(cy)}
            x2={q(cx + innerR * 0.85 * Math.cos(a))}
            y2={q(cy + innerR * 0.85 * Math.sin(a))}
            stroke={color}
            strokeWidth={1.5}
            strokeOpacity={0.65}
          />
        ))}
        <circle cx={q(cx + innerR * 0.62)} cy={q(cy)} r={2} fill={color} />
      </g>
      {strap === "top" && <rect x={q(cx - 4)} y={q(cy - r - 8)} width={8} height={q(r + 8)} rx={3} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.1} />}
      {strap === "bottom" && <rect x={q(cx - 4)} y={q(cy)} width={8} height={q(r + 10)} rx={3} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.1} />}
      <circle cx={q(cx)} cy={q(cy)} r={4} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} />
    </g>
  );
}

/** Bucle cerrado de cadena o correa tangente a dos poleas/platos con eslabones animados. */
export function ChainLoop({
  x1,
  y1,
  r1,
  x2,
  y2,
  r2,
  color = TPAL.ink,
  offset = 0,
  strokeWidth = 2.4,
}: {
  x1: number;
  y1: number;
  r1: number;
  x2: number;
  y2: number;
  r2: number;
  color?: string;
  offset?: number;
  strokeWidth?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  if (d < 1) return null;
  const ratio = Math.max(-0.99, Math.min(0.99, (r1 - r2) / d));
  const baseAngle = Math.atan2(dy, dx);
  const beta = Math.acos(ratio);
  const aTop = baseAngle + beta;
  const aBot = baseAngle - beta;

  const t1x = q(x1 + r1 * Math.cos(aTop));
  const t1y = q(y1 + r1 * Math.sin(aTop));
  const t2x = q(x2 + r2 * Math.cos(aTop));
  const t2y = q(y2 + r2 * Math.sin(aTop));

  const b1x = q(x1 + r1 * Math.cos(aBot));
  const b1y = q(y1 + r1 * Math.sin(aBot));
  const b2x = q(x2 + r2 * Math.cos(aBot));
  const b2y = q(y2 + r2 * Math.sin(aBot));

  return (
    <g pointerEvents="none">
      <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke={color} strokeWidth={strokeWidth} strokeOpacity={0.35} strokeLinecap="round" />
      <line x1={b1x} y1={b1y} x2={b2x} y2={b2y} stroke={color} strokeWidth={strokeWidth} strokeOpacity={0.35} strokeLinecap="round" />
      <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke={color} strokeWidth={strokeWidth} strokeDasharray="6 4" strokeDashoffset={q(-offset)} strokeLinecap="round" />
      <line x1={b1x} y1={b1y} x2={b2x} y2={b2y} stroke={color} strokeWidth={strokeWidth} strokeDasharray="6 4" strokeDashoffset={q(offset)} strokeLinecap="round" />
    </g>
  );
}
