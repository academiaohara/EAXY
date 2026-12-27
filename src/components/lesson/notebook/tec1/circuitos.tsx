"use client";

import { TPAL, q } from "./dibujo-tec";

/** Símbolos eléctricos normalizados e indicadores animados del tema 06 de Tecnología 1.º ESO.
 *  Todos los símbolos son horizontales con terminales en (x ± 16, y), excepto TechBattery (vertical en y ± 16). */

export const PAPER = "#ffffff";

/** Cable ortogonal con pulsos de corriente animados cuando `active` es true. */
export function CurrentFlow({
  points,
  active,
  phase = 0,
  speed = 46,
  color = TPAL.blueprintDark,
  short = false,
  width = 2.4,
}: {
  points: [number, number][];
  active: boolean;
  phase?: number;
  speed?: number;
  color?: string;
  short?: boolean;
  width?: number;
}) {
  const pts = points.map(([x, y]) => `${q(x)},${q(y)}`).join(" ");
  const pulseColor = short ? TPAL.warn : "#38bdf8";
  const effectiveSpeed = short ? speed * 1.9 : speed;

  return (
    <g pointerEvents="none">
      <polyline points={pts} fill="none" stroke={short ? TPAL.warn : color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      {active && (
        <polyline
          points={pts}
          fill="none"
          stroke={pulseColor}
          strokeWidth={Math.max(2.6, width + 0.6)}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="4 14"
          strokeDashoffset={q(-phase * effectiveSpeed)}
        />
      )}
    </g>
  );
}

/** Interruptor normalizado: cuchilla levantada (abierto) o cerrada con bornes metálicos. */
export function Switch({ x, y, closed, color = TPAL.ink }: { x: number; y: number; closed: boolean; color?: string }) {
  return (
    <g>
      <line x1={q(x - 14)} y1={q(y)} x2={q(x + 14)} y2={q(y)} stroke={PAPER} strokeWidth={6} />
      <line x1={q(x - 14)} y1={q(y)} x2={q(closed ? x + 14 : x + 11)} y2={q(closed ? y : y - 14)} stroke={closed ? TPAL.ok : color} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={q(x - 14)} cy={q(y)} r={3} fill={TPAL.steelLight} stroke={color} strokeWidth={1.5} />
      <circle cx={q(x + 14)} cy={q(y)} r={3} fill={TPAL.steelLight} stroke={color} strokeWidth={1.5} />
    </g>
  );
}

/** Pulsador normalmente abierto: puente con muelle que baja al pulsar. */
export function PushButton({ x, y, pressed = false, color = TPAL.ink }: { x: number; y: number; pressed?: boolean; color?: string }) {
  const by = pressed ? y : y - 8;
  const activeColor = pressed ? TPAL.ok : color;
  return (
    <g>
      <line x1={q(x - 14)} y1={q(y)} x2={q(x + 14)} y2={q(y)} stroke={PAPER} strokeWidth={6} />
      <line x1={q(x - 14)} x2={q(x + 14)} y1={q(by)} y2={q(by)} stroke={activeColor} strokeWidth={2.3} strokeLinecap="round" />
      <line x1={q(x)} x2={q(x)} y1={q(by)} y2={q(by - 10)} stroke={activeColor} strokeWidth={2} />
      <line x1={q(x - 6)} x2={q(x + 6)} y1={q(by - 10)} y2={q(by - 10)} stroke={activeColor} strokeWidth={2.4} strokeLinecap="round" />
      <circle cx={q(x - 14)} cy={q(y)} r={3} fill={TPAL.steelLight} stroke={color} strokeWidth={1.5} />
      <circle cx={q(x + 14)} cy={q(y)} r={3} fill={TPAL.steelLight} stroke={color} strokeWidth={1.5} />
    </g>
  );
}

/** Motor: círculo normalizado con M y rotor girando cuando `on` es true. */
export function Motor({
  x,
  y,
  color = TPAL.ink,
  on = false,
  angle = 0,
}: {
  x: number;
  y: number;
  color?: string;
  on?: boolean;
  angle?: number;
}) {
  const rotDeg = q((angle * 180) / Math.PI);
  return (
    <g>
      {on && <circle cx={q(x)} cy={q(y)} r={19} fill={TPAL.ok} fillOpacity={0.14} />}
      <circle cx={q(x)} cy={q(y)} r={14} fill={on ? TPAL.okSoft : PAPER} stroke={on ? TPAL.ok : color} strokeWidth={1.9} />
      {on && (
        <g transform={`rotate(${rotDeg} ${q(x)} ${q(y)})`}>
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, idx) => (
            <line
              key={idx}
              x1={q(x + 10.5 * Math.cos(a))}
              y1={q(y + 10.5 * Math.sin(a))}
              x2={q(x + 13.5 * Math.cos(a))}
              y2={q(y + 13.5 * Math.sin(a))}
              stroke={TPAL.ok}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          ))}
        </g>
      )}
      <text x={q(x)} y={q(y + 4.5)} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={on ? TPAL.ok : color}>
        M
      </text>
    </g>
  );
}

/** Zumbador: semicírculo normalizado y ondas sonoras pulsantes cuando `on` es true. */
export function Buzzer({
  x,
  y,
  color = TPAL.ink,
  on = false,
  phase = 0,
}: {
  x: number;
  y: number;
  color?: string;
  on?: boolean;
  phase?: number;
}) {
  const pulse = on ? 0.5 + 0.5 * Math.sin(phase * 6) : 0;
  return (
    <g>
      <line x1={q(x - 16)} x2={q(x - 11)} y1={q(y)} y2={q(y)} stroke={color} strokeWidth={2} />
      <line x1={q(x + 11)} x2={q(x + 16)} y1={q(y)} y2={q(y)} stroke={color} strokeWidth={2} />
      <path d={`M${q(x - 11)},${q(y)} A11,11 0 0 1 ${q(x + 11)},${q(y)} z`} fill={on ? TPAL.blueprintSoft : PAPER} stroke={on ? TPAL.blueprint : color} strokeWidth={1.8} />
      {on && (
        <g pointerEvents="none">
          <path d={`M${q(x - 8)},${q(y - 15)} Q${q(x)},${q(y - 22)} ${q(x + 8)},${q(y - 15)}`} fill="none" stroke={TPAL.blueprint} strokeWidth={1.6} strokeOpacity={q(0.45 + 0.5 * pulse)} strokeLinecap="round" />
          <path d={`M${q(x - 12)},${q(y - 20)} Q${q(x)},${q(y - 29)} ${q(x + 12)},${q(y - 20)}`} fill="none" stroke={TPAL.blueprint} strokeWidth={1.4} strokeOpacity={q(0.25 + 0.55 * (1 - pulse))} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
}

/** Fusible: cartucho con casquillos metálicos, filamento y corte marcado si `blown` es true. */
export function Fuse({
  x,
  y,
  color = TPAL.ink,
  blown = false,
  hot = false,
}: {
  x: number;
  y: number;
  color?: string;
  blown?: boolean;
  hot?: boolean;
}) {
  return (
    <g>
      <rect x={q(x - 15)} y={q(y - 6.5)} width={30} height={13} rx={2.5} fill={PAPER} stroke={color} strokeWidth={1.8} />
      <rect x={q(x - 15)} y={q(y - 6.5)} width={5} height={13} rx={1} fill={TPAL.steelMid} stroke={color} strokeWidth={1} />
      <rect x={q(x + 10)} y={q(y - 6.5)} width={5} height={13} rx={1} fill={TPAL.steelMid} stroke={color} strokeWidth={1} />
      {blown ? (
        <g>
          <path d={`M${q(x - 10)},${q(y)} L${q(x - 3)},${q(y - 2)} M${q(x + 3)},${q(y + 2)} L${q(x + 10)},${q(y)}`} stroke={TPAL.warn} strokeWidth={1.8} />
          <path d={`M${q(x - 3)},${q(y - 4)} L${q(x + 3)},${q(y + 4)}`} stroke={TPAL.warn} strokeWidth={1.4} />
        </g>
      ) : (
        <line x1={q(x - 10)} x2={q(x + 10)} y1={q(y)} y2={q(y)} stroke={hot ? TPAL.warn : color} strokeWidth={hot ? 2 : 1.5} />
      )}
    </g>
  );
}

/** Punto de conexión o empalme soldado. */
export function Dot({ x, y, color = TPAL.ink }: { x: number; y: number; color?: string }) {
  return <circle cx={q(x)} cy={q(y)} r={3.5} fill={color} />;
}

/** Pila vertical normalizada centrada en (x, y) con polo + arriba. */
export function TechBattery({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <rect x={q(x - 16)} y={q(y - 7)} width={32} height={14} fill={PAPER} />
      <line x1={q(x - 18)} x2={q(x + 18)} y1={q(y - 6)} y2={q(y - 6)} stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={q(x - 10)} x2={q(x + 10)} y1={q(y + 6)} y2={q(y + 6)} stroke={TPAL.ink} strokeWidth={4.6} strokeLinecap="round" />
      <text x={q(x + 22)} y={q(y - 3)} fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
        +
      </text>
      <text x={q(x + 22)} y={q(y + 11)} fontSize={11.5} fontWeight={700} fill={TPAL.blueprint}>
        −
      </text>
      {label && (
        <text x={q(x - 24)} y={q(y + 4)} textAnchor="end" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

const LAMP_RAYS: [number, number][] = [
  [0, -1],
  [0.87, -0.5],
  [0.87, 0.5],
  [0, 1],
  [-0.87, 0.5],
  [-0.87, -0.5],
];

/** Bombilla normalizada en (x, y) con brillo proporcional a `glow` (0..1) y grieta opcional si `blown`. */
export function TechLamp({
  x,
  y,
  glow = 0,
  label,
  blown = false,
}: {
  x: number;
  y: number;
  glow?: number;
  label?: string;
  blown?: boolean;
}) {
  const g = blown ? 0 : Math.max(0, Math.min(1, glow));
  return (
    <g>
      {g > 0 && <circle cx={q(x)} cy={q(y)} r={q(16 + 15 * g)} fill="#facc15" fillOpacity={q(0.18 + 0.24 * g)} />}
      {g > 0.25 &&
        LAMP_RAYS.map(([ux, uy], i) => (
          <line
            key={i}
            x1={q(x + ux * 16)}
            y1={q(y + uy * 16)}
            x2={q(x + ux * (20 + 5 * g))}
            y2={q(y + uy * (20 + 5 * g))}
            stroke="#eab308"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        ))}
      <circle cx={q(x)} cy={q(y)} r={13} fill={g > 0 ? "#fef08a" : PAPER} fillOpacity={g > 0 ? q(0.35 + 0.6 * g) : 1} stroke={blown ? TPAL.warn : TPAL.ink} strokeWidth={1.9} />
      <path d={`M${q(x - 8)},${q(y - 8)} L${q(x + 8)},${q(y + 8)} M${q(x + 8)},${q(y - 8)} L${q(x - 8)},${q(y + 8)}`} stroke={blown ? TPAL.warn : TPAL.ink} strokeWidth={1.5} strokeLinecap="round" />
      {blown && <path d={`M${q(x - 6)},${q(y - 16)} l4,5 l-4,4 l5,5`} fill="none" stroke={TPAL.warn} strokeWidth={1.8} />}
      {label && (
        <text x={q(x)} y={q(y + 30)} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
          {label}
        </text>
      )}
    </g>
  );
}
