"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { es } from "./estadistica";

/** Escala lineal de [min, max] a [x0, x1] px, con su inversa. */
export function scale(min: number, max: number, x0 = 40, x1 = 440) {
  const sx = (v: number) => x0 + ((v - min) / (max - min)) * (x1 - x0);
  const unsx = (p: number) => min + ((p - x0) / (x1 - x0)) * (max - min);
  return { sx, unsx, min, max, x0, x1 };
}
export type Scale = ReturnType<typeof scale>;

/** Eje horizontal con marcas cada `step` y número cada `labelEvery`. */
export function Axis({ s, y, step = 1, labelEvery = 1 }: { s: Scale; y: number; step?: number; labelEvery?: number }) {
  const n = Math.round((s.max - s.min) / step);
  return (
    <g pointerEvents="none">
      <line x1={s.x0 - 6} x2={s.x1 + 6} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: n + 1 }, (_, k) => {
        const v = s.min + k * step;
        const labelled = Math.abs(((v - s.min) / labelEvery) % 1) < 1e-9 || Math.abs((((v - s.min) / labelEvery) % 1) - 1) < 1e-9;
        return (
          <g key={k}>
            <line x1={s.sx(v)} x2={s.sx(v)} y1={y - (labelled ? 5 : 3)} y2={y + (labelled ? 5 : 3)} stroke={C.ink} />
            {labelled && (
              <text x={s.sx(v)} y={y + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
                {es(v)}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Datos como puntos apilados sobre el eje (diagrama de puntos). */
export function DotPlot({ s, y, values, color = C.curve, r = 6 }: { s: Scale; y: number; values: number[]; color?: string; r?: number }) {
  const seen = new Map<number, number>();
  return (
    <g pointerEvents="none">
      {values.map((v, i) => {
        const k = seen.get(v) ?? 0;
        seen.set(v, k + 1);
        return <circle key={i} cx={s.sx(v)} cy={y - r - 2 - k * (2 * r + 2)} r={r} fill={`${color}cc`} stroke={color} />;
      })}
    </g>
  );
}

/** Marcador que se arrastra sobre el eje y cae en múltiplos de `snap`. */
export function AxisHandle({
  s,
  y,
  value,
  label,
  color,
  snap = 1,
  onChange,
}: {
  s: Scale;
  y: number;
  value: number;
  label: string;
  color: string;
  snap?: number;
  onChange: (v: number) => void;
}) {
  return (
    <DraggablePoint
      x={s.sx(value)}
      y={y}
      label={label}
      color={color}
      step={s.sx(snap) - s.sx(0)}
      onMove={(mx) => onChange(Math.max(s.min, Math.min(s.max, Math.round(s.unsx(mx) / snap) * snap)))}
    />
  );
}

/** Flecha vertical con rótulo, para marcar una medida sobre el eje (media, mediana…). */
export function Mark({ s, y, value, text, color = C.point, height = 120 }: { s: Scale; y: number; value: number; text: string; color?: string; height?: number }) {
  return (
    <g pointerEvents="none">
      <line x1={s.sx(value)} x2={s.sx(value)} y1={y} y2={y - height} stroke={color} strokeWidth={2} strokeDasharray="5 4" />
      <text x={s.sx(value)} y={y - height - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
        {text}
      </text>
    </g>
  );
}

/** Diagrama de caja: bigotes de `lo` a `hi`, caja de Q₁ a Q₃ y la mediana. */
export function BoxPlot({
  s,
  y,
  lo,
  q1,
  me,
  q3,
  hi,
  color = C.curve,
  outliers = [],
  labels = false,
}: {
  s: Scale;
  y: number;
  lo: number;
  q1: number;
  me: number;
  q3: number;
  hi: number;
  color?: string;
  outliers?: number[];
  labels?: boolean;
}) {
  return (
    <g pointerEvents="none">
      <line x1={s.sx(lo)} x2={s.sx(q1)} y1={y} y2={y} stroke={color} strokeWidth={2} />
      <line x1={s.sx(q3)} x2={s.sx(hi)} y1={y} y2={y} stroke={color} strokeWidth={2} />
      <line x1={s.sx(lo)} x2={s.sx(lo)} y1={y - 10} y2={y + 10} stroke={color} strokeWidth={2} />
      <line x1={s.sx(hi)} x2={s.sx(hi)} y1={y - 10} y2={y + 10} stroke={color} strokeWidth={2} />
      <rect x={s.sx(q1)} y={y - 20} width={s.sx(q3) - s.sx(q1)} height={40} fill={`${color}22`} stroke={color} strokeWidth={2} />
      <line x1={s.sx(me)} x2={s.sx(me)} y1={y - 20} y2={y + 20} stroke={color} strokeWidth={3} />
      {outliers.map((o) => (
        <text key={o} x={s.sx(o)} y={y + 7} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.derivative}>
          *
        </text>
      ))}
      {labels &&
        (
          [
            [lo, "mín."],
            [q1, "Q₁"],
            [me, "Me"],
            [q3, "Q₃"],
            [hi, "máx."],
          ] as const
        ).map(([v, t]) => (
          <text key={t} x={s.sx(v)} y={y - 28} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>
            {t}
          </text>
        ))}
    </g>
  );
}
