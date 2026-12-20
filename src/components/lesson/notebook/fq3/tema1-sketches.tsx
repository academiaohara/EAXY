"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

export const CRONOMETRO_SRC = "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png";
export const TIERRA_SRC = "/lesson/notebook/trabajo-cientifico-fq3/tierra.png";
export const ATOMO_SRC = "/lesson/notebook/trabajo-cientifico-fq3/atomo.png";
export const PERSONA_SRC = "/lesson/notebook/trabajo-cientifico-fq3/persona.png";
export const COCHE_VELOCIDAD_SRC = "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png";
export const REGLA_LAPIZ_SRC = "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png";

export const TEMA1_SKETCH_SRCS = [
  CRONOMETRO_SRC,
  TIERRA_SRC,
  ATOMO_SRC,
  PERSONA_SRC,
  COCHE_VELOCIDAD_SRC,
  REGLA_LAPIZ_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function CronometroFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.34;
  return (
    <g>
      <rect x={x - r * 0.25} y={y - r * 1.48} width={r * 0.5} height={r * 0.36} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x + r * 0.62} y1={y - r * 0.85} x2={x + r * 0.88} y2={y - r * 1.12} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x - r * 0.62} y1={y - r * 0.85} x2={x - r * 0.88} y2={y - r * 1.12} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <circle cx={x} cy={y} r={r} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.8} />
      <circle cx={x} cy={y} r={r * 0.78} fill="#fffef7" stroke={C.curve} strokeWidth={1.2} />
      <line x1={x} y1={y} x2={x + r * 0.45} y2={y - r * 0.45} stroke={C.derivative} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x} cy={y} r={2.2} fill={C.ink} />
    </g>
  );
}

function TierraFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.4;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${C.curve}30`} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x - r * 0.45},${y - r * 0.35} q${r * 0.35},${-r * 0.25} ${r * 0.6},${r * 0.1} q${-r * 0.15},${r * 0.45} ${-r * 0.55},${r * 0.3} z`} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.2} />
      <path d={`M${x + r * 0.15},${y + r * 0.1} q${r * 0.35},${-r * 0.1} ${r * 0.45},${r * 0.3} q${-r * 0.25},${r * 0.35} ${-r * 0.45},${r * 0.1} z`} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.2} />
    </g>
  );
}

function AtomoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const rx = w * 0.42;
  const ry = w * 0.16;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(-30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(90 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x} cy={y} r={w * 0.1} fill={C.derivative} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={x + rx * 0.72} cy={y - ry * 0.65} r={2.8} fill={C.curve} />
      <circle cx={x - rx * 0.72} cy={y + ry * 0.65} r={2.8} fill={C.curve} />
    </g>
  );
}

function PersonaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const u = h / 40;
  return (
    <g>
      <circle cx={x} cy={y - 13 * u} r={4.5 * u} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - 5 * u},${y - 7 * u} h${10 * u} l${1 * u},${11 * u} h${-12 * u} z`} fill={`${C.curve}30`} stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <line x1={x - 2.5 * u} y1={y + 4 * u} x2={x - 3 * u} y2={y + 16 * u} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 2.5 * u} y1={y + 4 * u} x2={x + 3 * u} y2={y + 16 * u} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

function CocheVelocidadFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 72;
  return (
    <g>
      <line x1={x - 34 * s} y1={y - 3 * s} x2={x - 24 * s} y2={y - 3 * s} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
      <line x1={x - 36 * s} y1={y + 3 * s} x2={x - 25 * s} y2={y + 3 * s} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
      <path
        d={`M${x - 20 * s},${y + 8 * s} v${-9 * s} l${6 * s},${-8 * s} h${16 * s} l${7 * s},${8 * s} h${7 * s} q${4 * s},0 ${4 * s},${5 * s} v${4 * s} z`}
        fill={`${C.curve}30`}
        stroke={C.ink}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <circle cx={x - 11 * s} cy={y + 9 * s} r={5 * s} fill={C.ink} />
      <circle cx={x + 11 * s} cy={y + 9 * s} r={5 * s} fill={C.ink} />
    </g>
  );
}

function ReglaLapizFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g transform={`rotate(-18 ${x} ${y})`}>
      <rect x={x - 24 * s} y={y - 10 * s} width={48 * s} height={11 * s} rx={2} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.5} />
      {[-16, -8, 0, 8, 16].map((dx) => (
        <line key={dx} x1={x + dx * s} y1={y - 10 * s} x2={x + dx * s} y2={y - 6 * s} stroke={C.ink} strokeWidth={1.2} />
      ))}
      <rect x={x - 18 * s} y={y + 5 * s} width={34 * s} height={6 * s} rx={1} fill="#fde68a" stroke={C.ink} strokeWidth={1.4} />
      <polygon points={`${x + 16 * s},${y + 5 * s} ${x + 23 * s},${y + 8 * s} ${x + 16 * s},${y + 11 * s}`} fill="#fef3c7" stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" />
    </g>
  );
}

export function CronometroSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={CRONOMETRO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CronometroFallback x={x} y={y} w={w} />} />;
}

export function TierraSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={TIERRA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<TierraFallback x={x} y={y} w={w} />} />;
}

export function AtomoSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={ATOMO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<AtomoFallback x={x} y={y} w={w} />} />;
}

export function PersonaSketch({ x, y, w = 28, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={PERSONA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PersonaFallback x={x} y={y} h={h} />} />;
}

export function CocheVelocidadSketch({ x, y, w = 84, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={COCHE_VELOCIDAD_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CocheVelocidadFallback x={x} y={y} w={w} />} />;
}

export function ReglaLapizSketch({ x, y, w = 62, h = 46, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={REGLA_LAPIZ_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ReglaLapizFallback x={x} y={y} w={w} />} />;
}
