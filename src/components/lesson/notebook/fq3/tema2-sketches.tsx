"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

export const PRISMA_ESPECTRO_SRC = "/lesson/notebook/atomo-fq3/prisma-espectro.png";
export const SAL_CRISTAL_SRC = "/lesson/notebook/atomo-fq3/sal-cristal.png";
export const FOSIL_DATACION_SRC = "/lesson/notebook/atomo-fq3/fosil-datacion.png";
export const BALANZA_ISOTOPOS_SRC = "/lesson/notebook/atomo-fq3/balanza-isotopos.png";
export const GLOBO_HELIO_SRC = "/lesson/notebook/atomo-fq3/globo-helio.png";
export const LATA_ALUMINIO_SRC = "/lesson/notebook/atomo-fq3/lata-aluminio.png";

export const TEMA2_READY_SKETCH_SRCS = [
  SAL_CRISTAL_SRC,
  FOSIL_DATACION_SRC,
  GLOBO_HELIO_SRC,
] as const;

export const TEMA2_SKETCH_SRCS = [
  PRISMA_ESPECTRO_SRC,
  SAL_CRISTAL_SRC,
  FOSIL_DATACION_SRC,
  BALANZA_ISOTOPOS_SRC,
  GLOBO_HELIO_SRC,
  LATA_ALUMINIO_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function PrismaEspectroFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g>
      <line x1={x - 28 * s} y1={y + 4 * s} x2={x - 8 * s} y2={y - 2 * s} stroke={C.ink} strokeWidth={1.6} />
      <polygon
        points={`${x},${y - 18 * s} ${x - 16 * s},${y + 14 * s} ${x + 16 * s},${y + 14 * s}`}
        fill={`${C.curve}18`}
        stroke={C.ink}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      {[C.derivative, C.secant, C.tangent, C.curve].map((col, i) => (
        <line key={col} x1={x + 8 * s} y1={y - 2 * s} x2={x + 28 * s} y2={y + (-4 + i * 5) * s} stroke={col} strokeWidth={1.6} strokeLinecap="round" />
      ))}
    </g>
  );
}

function SalCristalFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 48;
  return (
    <g>
      <rect x={x - 15 * s} y={y - 8 * s} width={16 * s} height={16 * s} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 2 * s} y={y - 2 * s} width={17 * s} height={17 * s} rx={2} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.5} />
      <polygon
        points={`${x - 2 * s},${y - 2 * s} ${x + 4 * s},${y - 8 * s} ${x + 20 * s},${y - 8 * s} ${x + 15 * s},${y - 2 * s}`}
        fill={`${C.curve}22`}
        stroke={C.ink}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x + 15 * s},${y - 2 * s} ${x + 20 * s},${y - 8 * s} ${x + 20 * s},${y + 9 * s} ${x + 15 * s},${y + 15 * s}`}
        fill={`${C.curve}30`}
        stroke={C.ink}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
    </g>
  );
}

function FosilDatacionFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.36;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${C.secant}26`} stroke={C.ink} strokeWidth={1.7} />
      <path
        d={`M${x},${y} m0,-2 a3,3 0 1,1 -3,3 a6,6 0 1,1 7,6 a10,10 0 1,1 -11,-11`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </g>
  );
}

function BalanzaIsotoposFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g>
      <line x1={x} y1={y - 16 * s} x2={x} y2={y + 14 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y + 14 * s} x2={x + 14 * s} y2={y + 14 * s} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x - 22 * s} y1={y - 10 * s} x2={x + 22 * s} y2={y - 10 * s} stroke={C.curve} strokeWidth={2} strokeLinecap="round" />
      {[-20, 20].map((dx) => (
        <g key={dx}>
          <line x1={x + dx * s} y1={y - 10 * s} x2={x + (dx - 6) * s} y2={y + 4 * s} stroke={C.ink} strokeWidth={1.1} />
          <line x1={x + dx * s} y1={y - 10 * s} x2={x + (dx + 6) * s} y2={y + 4 * s} stroke={C.ink} strokeWidth={1.1} />
          <path d={`M${x + (dx - 8) * s},${y + 4 * s} Q${x + dx * s},${y + 10 * s} ${x + (dx + 8) * s},${y + 4 * s} Z`} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.3} />
        </g>
      ))}
    </g>
  );
}

function GloboHelioFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 44;
  return (
    <g>
      <ellipse cx={x} cy={y - 6 * s} rx={11 * s} ry={14 * s} fill={`${C.point}30`} stroke={C.ink} strokeWidth={1.6} />
      <polygon points={`${x},${y + 8 * s} ${x - 3 * s},${y + 12 * s} ${x + 3 * s},${y + 12 * s}`} fill={`${C.point}44`} stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" />
      <path d={`M${x},${y + 12 * s} q${3 * s},${5 * s} 0,${10 * s}`} fill="none" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />
    </g>
  );
}

function LataAluminioFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 44;
  return (
    <g>
      <rect x={x - 9 * s} y={y - 15 * s} width={18 * s} height={30 * s} rx={4 * s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.6} />
      <ellipse cx={x} cy={y - 14 * s} rx={8.5 * s} ry={2.5 * s} fill="#fffef7" stroke={C.ink} strokeWidth={1.3} />
      <line x1={x - 4 * s} y1={y - 6 * s} x2={x - 4 * s} y2={y + 8 * s} stroke={C.muted} strokeWidth={1.2} strokeLinecap="round" />
    </g>
  );
}

export function PrismaEspectroSketch({ x, y, w = 60, h = 45, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={PRISMA_ESPECTRO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PrismaEspectroFallback x={x} y={y} w={w} />} />;
}

export function SalCristalSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={SAL_CRISTAL_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<SalCristalFallback x={x} y={y} w={w} />} />;
}

export function FosilDatacionSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={FOSIL_DATACION_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<FosilDatacionFallback x={x} y={y} w={w} />} />;
}

export function BalanzaIsotoposSketch({ x, y, w = 56, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={BALANZA_ISOTOPOS_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BalanzaIsotoposFallback x={x} y={y} w={w} />} />;
}

export function GloboHelioSketch({ x, y, w = 32, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={GLOBO_HELIO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<GloboHelioFallback x={x} y={y} h={h} />} />;
}

export function LataAluminioSketch({ x, y, w = 28, h = 36, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={LATA_ALUMINIO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<LataAluminioFallback x={x} y={y} h={h} />} />;
}
