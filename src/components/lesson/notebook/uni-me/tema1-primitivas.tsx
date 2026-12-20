"use client";

import { useId } from "react";
import { C } from "../kit";
import { q } from "./dibujo";

import { hsub } from "../svg-sub";
/** Paleta y primitivas SVG compartidas para las ilustraciones del Tema 1 (Transformadores). */

export const PAL = {
  primary: C.curve, // #1d5bbf
  primaryLight: "#6aa0f0",
  primaryDark: "#123c82",
  primaryTint: "#edf4ff",

  secondary: C.point, // #7e3fa0
  secondaryLight: "#b67fd4",
  secondaryDark: "#52236c",
  secondaryTint: "#f6eefb",

  flux: C.secant, // #b45309
  fluxBright: "#f59e0b",
  fluxTint: "#fffbeb",

  nominal: C.tangent, // #167a3f
  nominalTint: "#e8f7ee",

  alert: C.derivative, // #c2410c
  alertTint: "#fff3ee",

  steelLight: "#edf1f7",
  steelMid: "#d5dfec",
  steelDark: "#bcc9db",
  steelTop: "#9aaac0",
  steelRight: "#8698b0",
  steelStroke: "#475569",
  steelMiter: "#7d8fa8",

  cardBg: "#f8fafc",
  cardBorder: "#e2e8f0",
  track: "#eef2f7",
  ink: C.ink,
  muted: C.muted,
} as const;

export function useSvgPrefix() {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

// ── Núcleo laminado, bobinas helicoidales y lazos de flujo ─────────────────

type CoreProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  dx?: number;
  dy?: number;
  showLaminations?: boolean;
  idPrefix: string;
};

/** Núcleo laminado de chapa de acero al silicio con extrusión 3D ligera y juntas a inglete. */
export function LaminatedCore({
  x,
  y,
  w,
  h,
  t,
  dx = 7,
  dy = -6,
  showLaminations = true,
  idPrefix,
}: CoreProps) {
  const gradId = `${idPrefix}-core-face`;
  const ix = x + t;
  const iy = y + t;
  const iw = w - 2 * t;
  const ih = h - 2 * t;
  const lamFractions = showLaminations ? [0.28, 0.56, 0.82] : [];

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={PAL.steelLight} />
          <stop offset="52%" stopColor={PAL.steelMid} />
          <stop offset="100%" stopColor={PAL.steelDark} />
        </linearGradient>
      </defs>

      {/* Paredes visibles del interior de la ventana */}
      <polygon
        points={`${ix},${iy} ${ix + dx},${iy} ${ix + dx},${iy + ih + dy} ${ix},${iy + ih}`}
        fill={PAL.steelTop}
        stroke={PAL.steelStroke}
        strokeWidth={0.9}
      />
      <polygon
        points={`${ix},${iy + ih} ${ix + dx},${iy + ih + dy} ${ix + iw},${iy + ih + dy} ${ix + iw},${iy + ih}`}
        fill={PAL.steelRight}
        stroke={PAL.steelStroke}
        strokeWidth={0.9}
      />
      {lamFractions.map((f) => (
        <g key={`in-${f}`} stroke="#64748b" strokeWidth={0.65} opacity={0.6}>
          <line x1={q(ix + dx * f)} y1={iy} x2={q(ix + dx * f)} y2={q(iy + ih + dy * f)} />
          <line x1={q(ix + dx * f)} y1={q(iy + ih + dy * f)} x2={ix + iw} y2={q(iy + ih + dy * f)} />
        </g>
      ))}

      {/* Cara superior y lateral derecha extruidas */}
      <polygon
        points={`${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}`}
        fill={PAL.steelTop}
        stroke={PAL.steelStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`}
        fill={PAL.steelRight}
        stroke={PAL.steelStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      {lamFractions.map((f) => (
        <g key={`out-${f}`} stroke="#526074" strokeWidth={0.7} opacity={0.65}>
          <line x1={q(x + dx * f)} y1={q(y + dy * f)} x2={q(x + w + dx * f)} y2={q(y + dy * f)} />
          <line x1={q(x + w + dx * f)} y1={q(y + dy * f)} x2={q(x + w + dx * f)} y2={q(y + h + dy * f)} />
        </g>
      ))}

      {/* Cara frontal con ventana */}
      <path
        d={`M${x},${y} h${w} v${h} h${-w} Z M${ix},${iy} v${ih} h${iw} v${-ih} Z`}
        fill={`url(#${gradId})`}
        fillRule="evenodd"
        stroke={PAL.steelStroke}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />

      {/* Juntas de chapa a 45° en las cuatro esquinas */}
      <g stroke={PAL.steelMiter} strokeWidth={0.9} opacity={0.7}>
        <line x1={x + 1} y1={y + 1} x2={ix - 1} y2={iy - 1} />
        <line x1={x + w - 1} y1={y + 1} x2={ix + iw + 1} y2={iy - 1} />
        <line x1={x + 1} y1={y + h - 1} x2={ix - 1} y2={iy + ih + 1} />
        <line x1={x + w - 1} y1={y + h - 1} x2={ix + iw + 1} y2={iy + ih + 1} />
      </g>
    </g>
  );
}

export type CoilProps = {
  cx: number;
  y0: number;
  y1: number;
  turns: number;
  width: number;
  color: string;
  lightColor: string;
  darkColor: string;
  activeTurns?: number;
  opacity?: number;
  idPrefix: string;
};

/** Retornos traseros de la bobina helicoidal (se dibujan antes que el núcleo). */
export function HelicalCoilBack({
  cx,
  y0,
  y1,
  turns,
  width,
  darkColor,
  activeTurns,
  opacity = 1,
}: Omit<CoilProps, "color" | "lightColor" | "idPrefix">) {
  const pitch = (y1 - y0) / turns;
  const strokeW = q(Math.max(2.6, Math.min(5.2, pitch * 0.36)));
  const xL = q(cx - width / 2 + 1.5);
  const xR = q(cx + width / 2 - 1.5);

  return (
    <g opacity={opacity}>
      {Array.from({ length: turns }, (_, k) => {
        const active = activeTurns === undefined || k < activeTurns;
        const ya = q(y0 + k * pitch + pitch * 0.22);
        const yb = q(y0 + k * pitch + pitch * 0.72);
        return (
          <line
            key={k}
            x1={xR}
            y1={ya}
            x2={xL}
            y2={yb}
            stroke={active ? darkColor : "#94a3b8"}
            strokeWidth={strokeW}
            strokeLinecap="round"
            opacity={active ? 0.7 : 0.3}
          />
        );
      })}
    </g>
  );
}

/** Espiras frontales en hélice con volumen cilíndrico y brillo especular. */
export function HelicalCoilFront({
  cx,
  y0,
  y1,
  turns,
  width,
  color,
  lightColor,
  darkColor,
  activeTurns,
  opacity = 1,
  idPrefix,
}: CoilProps) {
  const gradId = `${idPrefix}-wire`;
  const dimGradId = `${idPrefix}-wire-dim`;
  const pitch = (y1 - y0) / turns;
  const hTurn = q(Math.max(4, Math.min(8.4, pitch * 0.56)));
  const r = q(hTurn / 2);
  const xL = q(cx - width / 2);
  const xR = q(cx + width / 2);
  const tilt = q(Math.min(2.6, pitch * 0.14));

  return (
    <g opacity={opacity}>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={lightColor} />
          <stop offset="48%" stopColor={color} />
          <stop offset="100%" stopColor={darkColor} />
        </linearGradient>
        <linearGradient id={dimGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      {Array.from({ length: turns }, (_, k) => {
        const active = activeTurns === undefined || k < activeTurns;
        const yc = y0 + (k + 0.5) * pitch;
        const yLeft = q(yc + tilt * 0.5);
        const yRight = q(yc - tilt * 0.5);
        const d = [
          `M${xL + r},${q(yLeft - r)}`,
          `L${xR - r},${q(yRight - r)}`,
          `A${r},${r} 0 0 1 ${xR - r},${q(yRight + r)}`,
          `L${xL + r},${q(yLeft + r)}`,
          `A${r},${r} 0 0 1 ${xL + r},${q(yLeft - r)}`,
          "Z",
        ].join(" ");
        return (
          <g key={k} opacity={active ? 1 : 0.45}>
            <path
              d={d}
              fill={`url(#${active ? gradId : dimGradId})`}
              stroke={active ? darkColor : "#64748b"}
              strokeWidth={0.75}
            />
            <line
              x1={q(xL + r + 2)}
              y1={q(yLeft - r * 0.42)}
              x2={q(xR - r - 2)}
              y2={q(yRight - r * 0.42)}
              stroke="#ffffff"
              strokeWidth={1}
              strokeLinecap="round"
              opacity={active ? 0.36 : 0.25}
            />
          </g>
        );
      })}
    </g>
  );
}

/** Tres líneas cerradas de flujo magnético recorriendo el hierro del núcleo. */
export function ClosedFluxLoops({
  x,
  y,
  w,
  h,
  t,
  color,
  opacity = 1,
  emphasis = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  color: string;
  opacity?: number;
  emphasis?: boolean;
}) {
  if (opacity <= 0.01) return null;
  const cx0 = x + t / 2;
  const cy0 = y + t / 2;
  const cw = w - t;
  const ch = h - t;
  const offsets = [-t * 0.22, 0, t * 0.22];
  const midX = q(x + w / 2);
  const topY = q(cy0);
  const botY = q(cy0 + ch);

  return (
    <g opacity={opacity} pointerEvents="none">
      {offsets.map((off, idx) => {
        const isMain = idx === 1;
        const rx = q(Math.max(4, t * 0.36 - off * 0.5));
        return (
          <rect
            key={idx}
            x={q(cx0 + off)}
            y={q(cy0 + off)}
            width={q(cw - 2 * off)}
            height={q(ch - 2 * off)}
            rx={rx}
            fill="none"
            stroke={color}
            strokeWidth={isMain ? (emphasis ? 2.5 : 2) : 1.05}
            strokeDasharray={isMain ? undefined : "5 4"}
            opacity={isMain ? 0.95 : 0.62}
          />
        );
      })}
      <polygon points={`${q(midX + 6)},${topY} ${q(midX - 4)},${q(topY - 4.5)} ${q(midX - 4)},${q(topY + 4.5)}`} fill={color} />
      <polygon points={`${q(midX - 6)},${botY} ${q(midX + 4)},${q(botY - 4.5)} ${q(midX + 4)},${q(botY + 4.5)}`} fill={color} />
    </g>
  );
}

// ── Símbolos eléctricos y componentes de diagrama ───────────────────────────

/** Símbolo normalizado de fuente de tensión alterna (~). */
export function AcSource({ cx, cy, r = 15, color }: { cx: number; cy: number; r?: number; color: string }) {
  const s = r * 0.48;
  const a = r * 0.42;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={color} strokeWidth={1.8} />
      <path
        d={`M${q(cx - s)},${cy} Q${q(cx - s * 0.5)},${q(cy - a)} ${cx},${cy} T${q(cx + s)},${cy}`}
        fill="none"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </g>
  );
}

/** Borne circular de conexión. */
export function Terminal({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return <circle cx={cx} cy={cy} r={3.6} fill="#ffffff" stroke={color} strokeWidth={1.8} />;
}

/** Marca de polaridad instantánea (punto homólogo). */
export function PolarityDot({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return <circle cx={cx} cy={cy} r={3.2} fill={color} />;
}

function MeterCircle({ cx, cy, r = 15, color, letter }: { cx: number; cy: number; r?: number; color: string; letter: string }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={color} strokeWidth={1.8} />
      <text x={cx} y={q(cy + r * 0.34)} textAnchor="middle" fontSize={q(r * 0.9)} fontWeight={700} fill={color}>
        {hsub(letter)}
      </text>
    </g>
  );
}

/** Voltímetro circular normalizado. */
export function Voltmeter({ cx, cy, r = 15, color }: { cx: number; cy: number; r?: number; color: string }) {
  return <MeterCircle cx={cx} cy={cy} r={r} color={color} letter="V" />;
}

/** Amperímetro circular normalizado. */
export function Ammeter({ cx, cy, r = 15, color }: { cx: number; cy: number; r?: number; color: string }) {
  return <MeterCircle cx={cx} cy={cy} r={r} color={color} letter="A" />;
}

/** Vatímetro circular normalizado. */
export function Wattmeter({ cx, cy, r = 15, color }: { cx: number; cy: number; r?: number; color: string }) {
  return <MeterCircle cx={cx} cy={cy} r={r} color={color} letter="W" />;
}

/** Resistencia normalizada IEC (rectángulo limpio). */
export function IecResistor({
  cx,
  cy,
  color,
  vertical = false,
  length = 34,
  thickness = 12,
  fill = "#ffffff",
}: {
  cx: number;
  cy: number;
  color: string;
  vertical?: boolean;
  length?: number;
  thickness?: number;
  fill?: string;
}) {
  const w = vertical ? thickness : length;
  const h = vertical ? length : thickness;
  return (
    <rect
      x={q(cx - w / 2)}
      y={q(cy - h / 2)}
      width={w}
      height={h}
      rx={2}
      fill={fill}
      stroke={color}
      strokeWidth={1.8}
    />
  );
}

/** Reactancia inductiva normalizada (4 arcos semicirculares). */
export function IecInductor({
  cx,
  cy,
  color,
  vertical = false,
  length = 40,
}: {
  cx: number;
  cy: number;
  color: string;
  vertical?: boolean;
  length?: number;
}) {
  const step = length / 4;
  const r = q(step / 2);
  const x0 = q(cx - length / 2);
  const arcs = Array.from({ length: 4 }, () => `a${r},${q(r * 1.15)} 0 0 1 ${q(step)},0`).join(" ");
  const d = `M${x0},${cy} ${arcs}`;
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      transform={vertical ? `rotate(90 ${cx} ${cy})` : undefined}
    />
  );
}

/** Símbolo unifilar de transformador de dos devanados (dos círculos entrelazados). */
export function TransformerSymbol({
  cx,
  cy,
  r = 15,
  vertical = true,
  primaryColor = PAL.primary,
  secondaryColor = PAL.secondary,
}: {
  cx: number;
  cy: number;
  r?: number;
  vertical?: boolean;
  primaryColor?: string;
  secondaryColor?: string;
}) {
  const offset = q(r * 0.65);
  const dx = vertical ? 0 : offset;
  const dy = vertical ? offset : 0;
  return (
    <g>
      <circle cx={q(cx - dx)} cy={q(cy - dy)} r={r} fill="#ffffff" stroke={primaryColor} strokeWidth={2} />
      <circle cx={q(cx + dx)} cy={q(cy + dy)} r={r} fill="none" stroke={secondaryColor} strokeWidth={2} />
    </g>
  );
}

/** Flecha vectorial limpia con punta triangular proporcional. */
export function VecArrow({
  x1,
  y1,
  x2,
  y2,
  color,
  width = 2.2,
  head = 8,
  dashed = false,
  opacity = 1,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
  head?: number;
  dashed?: boolean;
  opacity?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return null;
  const ux = dx / len;
  const uy = dy / len;
  const sx = q(x2 - ux * (head * 0.72));
  const sy = q(y2 - uy * (head * 0.72));
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const nx = -uy * (head * 0.42);
  const ny = ux * (head * 0.42);
  const p1 = `${q(x2)},${q(y2)}`;
  const p2 = `${q(bx + nx)},${q(by + ny)}`;
  const p3 = `${q(bx - nx)},${q(by - ny)}`;

  return (
    <g opacity={opacity}>
      <line
        x1={q(x1)}
        y1={q(y1)}
        x2={sx}
        y2={sy}
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dashed ? "6 4" : undefined}
      />
      <polygon points={`${p1} ${p2} ${p3}`} fill={color} />
    </g>
  );
}

/** Barra de telemetría con umbral nominal opcional y tipografía tabular. */
export function GaugeBar({
  x,
  y,
  w,
  value,
  max,
  color,
  label,
  text,
  nominalAt,
}: {
  x: number;
  y: number;
  w: number;
  value: number;
  max: number;
  color: string;
  label: string;
  text: string;
  nominalAt?: number;
}) {
  const fillW = q(Math.max(0, Math.min(1, value / max)) * w);
  const nomX = nominalAt !== undefined ? q(x + Math.max(0, Math.min(1, nominalAt / max)) * w) : null;

  return (
    <g>
      <text x={x - 10} y={y + 11} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        {hsub(label)}
      </text>
      <rect x={x} y={y} width={w} height={14} rx={7} fill={PAL.track} stroke="#cbd5e1" strokeWidth={0.9} />
      {fillW > 0 && (
        <rect
          x={x}
          y={y}
          width={fillW}
          height={14}
          rx={7}
          fill={color}
          opacity={0.86}
          style={{ transition: "width 220ms ease" }}
        />
      )}
      {nomX !== null && (
        <line x1={nomX} y1={y - 3} x2={nomX} y2={y + 17} stroke="#475569" strokeWidth={1.3} strokeDasharray="2.5 2" />
      )}
      <text
        x={x + w + 10}
        y={y + 11}
        fontSize={11.5}
        fontWeight={600}
        fill={color}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(text)}
      </text>
    </g>
  );
}
