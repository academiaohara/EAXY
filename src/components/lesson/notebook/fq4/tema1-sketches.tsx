"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

/** PNG reutilizados (< 150 KB, estilo libreta) y encargos pendientes del tema 1 de 4.º ESO. */
export const PESA_SRC = "/lesson/notebook/ecuaciones-2eso/pesa.png";
export const CRONOMETRO_SRC = "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png";
export const COCHE_VELOCIDAD_SRC = "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png";
export const BALANZA_PESAS_SRC = "/lesson/notebook/algebra-2eso/balanza-pesas.png";
export const REGLA_LAPIZ_SRC = "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png";

export const BRUJULA_VECTOR_SRC = "/lesson/notebook/actividad-cientifica-fq4/brujula-vector.png";
export const MUELLE_PESA_SRC = "/lesson/notebook/actividad-cientifica-fq4/muelle-pesa.png";

export const TEMA1_FQ4_READY_SRCS = [
  PESA_SRC,
  CRONOMETRO_SRC,
  COCHE_VELOCIDAD_SRC,
  BALANZA_PESAS_SRC,
  REGLA_LAPIZ_SRC,
] as const;

export const TEMA1_FQ4_PENDING_SRCS = [
  BRUJULA_VECTOR_SRC,
  MUELLE_PESA_SRC,
] as const;

export const TEMA1_FQ4_SKETCH_SRCS = [...TEMA1_FQ4_READY_SRCS, ...TEMA1_FQ4_PENDING_SRCS] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

function PesaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g>
      <circle cx={x} cy={r2(y - 12 * s)} r={r2(4.2 * s)} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <path
        d={`M${r2(x - 10 * s)},${r2(y - 7 * s)} H${r2(x + 10 * s)} L${r2(x + 14 * s)},${r2(y + 15 * s)} H${r2(x - 14 * s)} Z`}
        fill={`${C.secant}45`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <line x1={r2(x - 8 * s)} y1={r2(y + 4 * s)} x2={r2(x + 8 * s)} y2={r2(y + 4 * s)} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.2} />
    </g>
  );
}

function CronometroFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.34;
  return (
    <g>
      <rect x={r2(x - r * 0.25)} y={r2(y - r * 1.48)} width={r2(r * 0.5)} height={r2(r * 0.36)} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <line x1={r2(x + r * 0.62)} y1={r2(y - r * 0.85)} x2={r2(x + r * 0.88)} y2={r2(y - r * 1.12)} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={r2(x - r * 0.62)} y1={r2(y - r * 0.85)} x2={r2(x - r * 0.88)} y2={r2(y - r * 1.12)} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x} cy={y} r={r2(r)} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y} r={r2(r * 0.78)} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
      <line x1={x} y1={y} x2={r2(x + r * 0.45)} y2={r2(y - r * 0.45)} stroke={C.derivative} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x} cy={y} r={2.2} fill={C.ink} />
    </g>
  );
}

function CocheVelocidadFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 72;
  return (
    <g>
      <line x1={r2(x - 34 * s)} y1={r2(y - 3 * s)} x2={r2(x - 24 * s)} y2={r2(y - 3 * s)} stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
      <line x1={r2(x - 36 * s)} y1={r2(y + 3 * s)} x2={r2(x - 25 * s)} y2={r2(y + 3 * s)} stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
      <path
        d={`M${r2(x - 20 * s)},${r2(y + 8 * s)} v${r2(-9 * s)} l${r2(6 * s)},${r2(-8 * s)} h${r2(16 * s)} l${r2(7 * s)},${r2(8 * s)} h${r2(7 * s)} q${r2(4 * s)},0 ${r2(4 * s)},${r2(5 * s)} v${r2(4 * s)} z`}
        fill={`${C.curve}30`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <circle cx={r2(x - 11 * s)} cy={r2(y + 9 * s)} r={r2(4.8 * s)} fill={C.ink} />
      <circle cx={r2(x + 11 * s)} cy={r2(y + 9 * s)} r={r2(4.8 * s)} fill={C.ink} />
    </g>
  );
}

function BalanzaPesasFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 56;
  return (
    <g>
      <path d={`M${r2(x - 14 * s)},${r2(y + 18 * s)} H${r2(x + 14 * s)} L${r2(x + 6 * s)},${r2(y + 12 * s)} H${r2(x - 6 * s)} Z`} fill={`${C.secant}40`} stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      <line x1={x} y1={r2(y - 12 * s)} x2={x} y2={r2(y + 12 * s)} stroke={C.ink} strokeWidth={1.8} />
      <line x1={r2(x - 20 * s)} y1={r2(y - 10 * s)} x2={r2(x + 20 * s)} y2={r2(y - 10 * s)} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <path d={`M${r2(x - 20 * s)},${r2(y - 10 * s)} L${r2(x - 25 * s)},${r2(y + 5 * s)} H${r2(x - 15 * s)} Z`} fill="none" stroke={C.ink} strokeWidth={1.2} />
      <path d={`M${r2(x + 20 * s)},${r2(y - 10 * s)} L${r2(x + 15 * s)},${r2(y + 5 * s)} H${r2(x + 25 * s)} Z`} fill="none" stroke={C.ink} strokeWidth={1.2} />
      <rect x={r2(x - 24 * s)} y={r2(y + 5 * s)} width={r2(8 * s)} height={r2(4 * s)} rx={1} fill={`${C.curve}45`} stroke={C.ink} strokeWidth={1.2} />
      <rect x={r2(x + 16 * s)} y={r2(y + 5 * s)} width={r2(8 * s)} height={r2(4 * s)} rx={1} fill={`${C.derivative}45`} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

function ReglaLapizFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g transform={`rotate(-18 ${x} ${y})`}>
      <rect x={r2(x - 24 * s)} y={r2(y - 10 * s)} width={r2(48 * s)} height={r2(11 * s)} rx={2} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.5} />
      {[-16, -8, 0, 8, 16].map((dx) => (
        <line key={dx} x1={r2(x + dx * s)} y1={r2(y - 10 * s)} x2={r2(x + dx * s)} y2={r2(y - 6 * s)} stroke={C.ink} strokeWidth={1.2} />
      ))}
      <rect x={r2(x - 18 * s)} y={r2(y + 5 * s)} width={r2(34 * s)} height={r2(6 * s)} rx={1} fill="#fde68a" stroke={C.ink} strokeWidth={1.4} />
      <polygon
        points={`${r2(x + 16 * s)},${r2(y + 5 * s)} ${r2(x + 23 * s)},${r2(y + 8 * s)} ${r2(x + 16 * s)},${r2(y + 11 * s)}`}
        fill="#fef3c7"
        stroke={C.ink}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
    </g>
  );
}

function BrujulaVectorFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.4;
  const rad = (-32 * Math.PI) / 180;
  const nx = r2(Math.cos(rad) * r * 0.68);
  const ny = r2(Math.sin(rad) * r * 0.68);
  const px = r2(-Math.sin(rad) * r * 0.2);
  const py = r2(Math.cos(rad) * r * 0.2);
  return (
    <g>
      <circle cx={x} cy={r2(y - r * 1.15)} r={r2(r * 0.18)} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r2(r)} fill="#fffef7" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y} r={r2(r * 0.82)} fill={`${C.secant}18`} stroke={C.muted} strokeOpacity={0.5} strokeWidth={1} />
      {[0, 90, 180, 270].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={r2(x + Math.cos(a) * r * 0.72)}
            y1={r2(y + Math.sin(a) * r * 0.72)}
            x2={r2(x + Math.cos(a) * r * 0.94)}
            y2={r2(y + Math.sin(a) * r * 0.94)}
            stroke={C.ink}
            strokeWidth={1.3}
          />
        );
      })}
      <polygon points={`${r2(x + nx)},${r2(y + ny)} ${r2(x + px)},${r2(y + py)} ${r2(x - px)},${r2(y - py)}`} fill={C.derivative} stroke={C.ink} strokeWidth={1} strokeLinejoin="round" />
      <polygon points={`${r2(x - nx)},${r2(y - ny)} ${r2(x + px)},${r2(y + py)} ${r2(x - px)},${r2(y - py)}`} fill={`${C.curve}65`} stroke={C.ink} strokeWidth={1} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={2} fill={C.ink} />
    </g>
  );
}

function MuellePesaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 64;
  const topY = y - 26 * s;
  const springTop = topY + 6 * s;
  const springBottom = y + 8 * s;
  const turns = 6;
  const dx = 7 * s;
  let d = `M${r2(x)},${r2(topY)} L${r2(x)},${r2(springTop)}`;
  for (let i = 1; i <= turns; i++) {
    const yy = springTop + ((springBottom - springTop) * i) / (turns + 1);
    const xx = i % 2 === 1 ? x + dx : x - dx;
    d += ` L${r2(xx)},${r2(yy)}`;
  }
  d += ` L${r2(x)},${r2(springBottom)} L${r2(x)},${r2(springBottom + 5 * s)}`;

  return (
    <g>
      <line x1={r2(x - 14 * s)} y1={r2(topY)} x2={r2(x + 14 * s)} y2={r2(topY)} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      {[-10, -4, 2, 8].map((ox) => (
        <line key={ox} x1={r2(x + ox * s)} y1={r2(topY)} x2={r2(x + (ox + 3) * s)} y2={r2(topY - 4 * s)} stroke={C.ink} strokeWidth={1.2} />
      ))}
      <path d={d} fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
      <path
        d={`M${r2(x - 7 * s)},${r2(springBottom + 5 * s)} H${r2(x + 7 * s)} L${r2(x + 10 * s)},${r2(springBottom + 19 * s)} H${r2(x - 10 * s)} Z`}
        fill={`${C.derivative}40`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function PesaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={PESA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PesaFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function CronometroSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={CRONOMETRO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CronometroFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function CocheVelocidadSketch({ x, y, w = 68, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={COCHE_VELOCIDAD_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CocheVelocidadFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function BalanzaPesasSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={BALANZA_PESAS_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BalanzaPesasFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function ReglaLapizSketch({ x, y, w = 56, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={REGLA_LAPIZ_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ReglaLapizFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function BrujulaVectorSketch({ x, y, w = 40, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={BRUJULA_VECTOR_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BrujulaVectorFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function MuellePesaSketch({ x, y, w = 36, h = 62, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={MUELLE_PESA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<MuellePesaFallback x={x} y={y} h={h} />} />
    </g>
  );
}
