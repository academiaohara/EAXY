"use client";

import { P, q } from "./dibujo";
import { fmt } from "./capchart";

/** Piezas de dibujo del Tema 2 (Previsión de la demanda): serie con previsiones, barras de error y señal de seguimiento. */

export const LEVEL1 = "Planificación de la Producción; Tema 2";

type Box = { x: number; y: number; w: number; h: number };

/** Ejes con marcas de periodo (1..periods) y unas pocas marcas de valor. */
function Axes({ x, y, w, h, periods, lo, hi, ticks, unit, every = 1 }: Box & { periods: number; lo: number; hi: number; ticks: readonly number[]; unit?: string; every?: number }) {
  const X = (t: number) => q(x + ((t - 0.5) / periods) * w);
  const Y = (v: number) => q(y + h - ((v - lo) / (hi - lo)) * h);
  return (
    <g>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={x} y1={Y(v)} x2={x + w} y2={Y(v)} stroke={P.grid} strokeWidth={1} />
          <text x={x - 6} y={Y(v) + 4} fontSize={11} textAnchor="end" fill={P.muted}>
            {fmt(v, 2)}
          </text>
        </g>
      ))}
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      <line x1={x} y1={y - 4} x2={x} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      {Array.from({ length: periods }, (_, k) =>
        (k + 1) % every === 0 || k === 0 ? (
          <text key={k} x={X(k + 1)} y={y + h + 15} fontSize={11} textAnchor="middle" fill={P.muted}>
            {k + 1}
          </text>
        ) : null,
      )}
      {unit && (
        <text x={x - 6} y={y - 10} fontSize={11} textAnchor="end" fill={P.muted}>
          {unit}
        </text>
      )}
      <text x={x + w} y={y + h + 30} fontSize={11} textAnchor="end" fill={P.muted}>
        periodo
      </text>
    </g>
  );
}

export type SeriesLine = {
  /** Valores desde el periodo `from` (1 por defecto). */
  values: readonly number[];
  from?: number;
  color: string;
  label?: string;
  dashed?: boolean;
  /** Dibuja un punto en cada valor. */
  dots?: boolean;
};

/**
 * Serie temporal: los datos reales como puntos negros unidos y, encima, las previsiones (o el modelo) como líneas de
 * color. Con `errorsOf`, la línea de ese índice marca en rojo la distancia a cada dato real.
 */
export function SeriesChart({
  x,
  y,
  w,
  h,
  data,
  periods = data.length,
  lo,
  hi,
  ticks,
  lines = [],
  errorsOf,
  unit = "uds.",
  every,
  colors,
}: Box & {
  data: readonly number[];
  periods?: number;
  lo: number;
  hi: number;
  ticks: readonly number[];
  lines?: readonly SeriesLine[];
  errorsOf?: number;
  unit?: string;
  every?: number;
  /** Color de cada dato real (por ejemplo, por trimestre). */
  colors?: readonly string[];
}) {
  const X = (t: number) => q(x + ((t - 0.5) / periods) * w);
  const Y = (v: number) => q(y + h - ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * h);
  const path = (v: readonly number[], from: number) => v.map((c, k) => `${X(from + k)},${Y(c)}`).join(" ");
  const err = errorsOf !== undefined ? lines[errorsOf] : undefined;
  return (
    <g>
      <Axes x={x} y={y} w={w} h={h} periods={periods} lo={lo} hi={hi} ticks={ticks} unit={unit} every={every} />
      {err &&
        data.map((v, k) => {
          const f = err.values[k + 1 - (err.from ?? 1)];
          if (f === undefined) return null;
          return <line key={`e${k}`} x1={X(k + 1)} y1={Y(v)} x2={X(k + 1)} y2={Y(f)} stroke={P.red} strokeWidth={2} opacity={0.75} />;
        })}
      <polyline points={path(data, 1)} fill="none" stroke={P.ink} strokeWidth={1.2} opacity={0.45} />
      {data.map((v, k) => (
        <circle key={k} cx={X(k + 1)} cy={Y(v)} r={3.6} fill={colors?.[k] ?? P.ink} />
      ))}
      {lines.map((l, i) => (
        <g key={i}>
          <polyline points={path(l.values, l.from ?? 1)} fill="none" stroke={l.color} strokeWidth={2.2} strokeDasharray={l.dashed ? "6 4" : undefined} />
          {l.dots &&
            l.values.map((v, k) => <circle key={k} cx={X((l.from ?? 1) + k)} cy={Y(v)} r={3} fill="#ffffff" stroke={l.color} strokeWidth={1.6} />)}
        </g>
      ))}
      <Legend x={x} y={y} w={w} lines={lines} periods={periods} data={data} lo={lo} hi={hi} />
    </g>
  );
}

/**
 * Leyenda de las líneas: muestra del trazo y rótulo, sobre un fondo blanco para que ninguna línea la tache. Va en la
 * esquina de arriba más despejada (la izquierda si la serie sube, la derecha si baja), no siempre a la derecha, donde
 * una serie que crece pasa justo por encima de los rótulos.
 */
function Legend({ x, y, w, lines, periods, data, lo, hi }: { x: number; y: number; w: number; lines: readonly SeriesLine[]; periods: number; data: readonly number[]; lo: number; hi: number }) {
  const labelled = lines.filter((l) => l.label);
  if (labelled.length === 0) return null;
  // Valor más alto de todas las series en el primer y el último tercio de los periodos.
  const third = Math.max(1, Math.ceil(periods / 3));
  const peak = (inRange: (t: number) => boolean) => {
    let m = lo;
    data.forEach((v, k) => inRange(k + 1) && (m = Math.max(m, v)));
    lines.forEach((l) => l.values.forEach((v, k) => inRange((l.from ?? 1) + k) && (m = Math.max(m, v))));
    return (m - lo) / (hi - lo);
  };
  const left = peak((t) => t <= third) <= peak((t) => t > periods - third);
  const sw = 22;
  const rowH = 17;
  const width = sw + 8 + Math.max(...labelled.map((l) => l.label!.length)) * 6.6 + 12;
  const bx = left ? x + 8 : x + w - 8 - width;
  return (
    <g>
      <rect x={q(bx)} y={y - 2} width={q(width)} height={labelled.length * rowH + 8} rx={6} fill="#ffffff" opacity={0.92} />
      {labelled.map((l, i) => {
        const cy = y + 10 + i * rowH;
        return (
          <g key={i}>
            <line x1={q(bx + 6)} y1={cy} x2={q(bx + 6 + sw)} y2={cy} stroke={l.color} strokeWidth={2.2} strokeDasharray={l.dashed ? "6 4" : undefined} />
            {l.dots && <circle cx={q(bx + 6 + sw / 2)} cy={cy} r={3} fill="#ffffff" stroke={l.color} strokeWidth={1.6} />}
            <text x={q(bx + 6 + sw + 8)} y={cy + 4} fontSize={12} fill={l.color} fontWeight={600}>
              {l.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Barras de error de cada periodo desde la línea del 0: azules si el dato real pasó de la previsión, naranjas si no llegó. */
export function ErrorBars({ x, y, w, h, values, lim, title }: Box & { values: readonly number[]; lim: number; title?: string }) {
  const n = values.length;
  const zero = y + h / 2;
  const bw = (w / n) * 0.56;
  const H = (v: number) => (Math.min(lim, Math.abs(v)) / lim) * (h / 2);
  return (
    <g>
      {title && (
        <text x={x} y={y - 12} fontSize={13} fill={P.ink} fontWeight={600}>
          {title}
        </text>
      )}
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={P.ink} strokeWidth={1.2} />
      <line x1={x} y1={zero} x2={x + w} y2={zero} stroke={P.ink} strokeWidth={1.4} />
      <text x={x - 6} y={zero + 4} fontSize={11} textAnchor="end" fill={P.muted}>
        0
      </text>
      {values.map((v, k) => {
        const cx = x + ((k + 0.5) / n) * w;
        const bh = H(v);
        return (
          <g key={k}>
            <rect x={q(cx - bw / 2)} y={q(v >= 0 ? zero - bh : zero)} width={q(bw)} height={q(bh)} fill={v >= 0 ? "#a9cbef" : "#f5c59a"} stroke={v >= 0 ? P.blue : P.orange} strokeWidth={1} />
            <text x={q(cx)} y={q(v >= 0 ? zero - bh - 5 : zero + bh + 13)} fontSize={10.5} textAnchor="middle" fill={P.ink}>
              {fmt(v, 1)}
            </text>
            <text x={q(cx)} y={y + h + 15} fontSize={11} textAnchor="middle" fill={P.muted}>
              {k + 1}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Señal de seguimiento: quebrada con dos líneas de límite en ±limit; los periodos fuera de límite van en rojo. */
export function SignalChart({ x, y, w, h, values, limit, max, upTo = values.length }: Box & { values: readonly number[]; limit: number; max: number; upTo?: number }) {
  const n = values.length;
  const X = (t: number) => q(x + ((t + 0.5) / n) * w);
  const Y = (v: number) => q(y + h / 2 - (Math.max(-max, Math.min(max, v)) / max) * (h / 2));
  const shown = values.slice(0, upTo);
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={P.ink} strokeWidth={1.2} />
      <line x1={x} y1={Y(0)} x2={x + w} y2={Y(0)} stroke={P.ink} strokeWidth={1.2} />
      {[limit, -limit].map((l) => (
        <g key={l}>
          <line x1={x} y1={Y(l)} x2={x + w} y2={Y(l)} stroke={P.red} strokeWidth={1.4} strokeDasharray="6 4" />
          <text x={x - 6} y={Y(l) + 4} fontSize={11} textAnchor="end" fill={P.red}>
            {l > 0 ? `+${fmt(l, 2)}` : fmt(l, 2)}
          </text>
        </g>
      ))}
      <text x={x - 6} y={Y(0) + 4} fontSize={11} textAnchor="end" fill={P.muted}>
        0
      </text>
      <polyline points={shown.map((v, k) => `${X(k)},${Y(v)}`).join(" ")} fill="none" stroke={P.blue} strokeWidth={2} />
      {shown.map((v, k) => (
        <g key={k}>
          <circle cx={X(k)} cy={Y(v)} r={Math.abs(v) > limit ? 5 : 3.5} fill={Math.abs(v) > limit ? P.red : P.blue} />
        </g>
      ))}
      {values.map((_, k) => (
        <text key={k} x={X(k)} y={y + h + 15} fontSize={11} textAnchor="middle" fill={P.muted}>
          {k + 1}
        </text>
      ))}
      <text x={x + w} y={y + h + 30} fontSize={11} textAnchor="end" fill={P.muted}>
        periodo
      </text>
    </g>
  );
}

/** Colores de los cuatro trimestres. */
export const QUARTER = [P.blue, P.green, P.orange, P.purple] as const;
