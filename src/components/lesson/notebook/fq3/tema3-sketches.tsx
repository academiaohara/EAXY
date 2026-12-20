"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { GLOBO_HELIO_SRC, GloboHelioSketch, SAL_CRISTAL_SRC, SalCristalSketch } from "./tema2-sketches";

export { GLOBO_HELIO_SRC, GloboHelioSketch, SAL_CRISTAL_SRC, SalCristalSketch };

export const BALANZA_PESAS_SRC = "/lesson/notebook/algebra-2eso/balanza-pesas.png";
export const GOTA_AGUA_SRC = "/lesson/notebook/compuestos-fq3/gota-agua.png";
export const CABLE_COBRE_SRC = "/lesson/notebook/compuestos-fq3/cable-cobre.png";
export const MATRAZ_ETIQUETA_SRC = "/lesson/notebook/compuestos-fq3/matraz-etiqueta.png";

export const TEMA3_READY_SKETCH_SRCS = [
  SAL_CRISTAL_SRC,
  GLOBO_HELIO_SRC,
  BALANZA_PESAS_SRC,
] as const;

export const TEMA3_SKETCH_SRCS = [
  SAL_CRISTAL_SRC,
  GLOBO_HELIO_SRC,
  BALANZA_PESAS_SRC,
  GOTA_AGUA_SRC,
  CABLE_COBRE_SRC,
  MATRAZ_ETIQUETA_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function BalanzaPesasFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 60;
  return (
    <g>
      <line x1={x} y1={y - 16 * s} x2={x} y2={y + 14 * s} stroke={C.ink} strokeWidth={1.8} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y + 14 * s} x2={x + 14 * s} y2={y + 14 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 20 * s} y1={y - 10 * s} x2={x + 20 * s} y2={y - 10 * s} stroke={C.derivative} strokeWidth={1.8} strokeLinecap="round" />
      {[-18, 18].map((dx) => (
        <g key={dx}>
          <line x1={x + dx * s} y1={y - 10 * s} x2={x + (dx - 5) * s} y2={y + 4 * s} stroke={C.ink} strokeWidth={1.1} />
          <line x1={x + dx * s} y1={y - 10 * s} x2={x + (dx + 5) * s} y2={y + 4 * s} stroke={C.ink} strokeWidth={1.1} />
          <path d={`M${x + (dx - 7) * s},${y + 4 * s} Q${x + dx * s},${y + 9 * s} ${x + (dx + 7) * s},${y + 4 * s} Z`} fill={`${C.curve}38`} stroke={C.ink} strokeWidth={1.3} />
        </g>
      ))}
    </g>
  );
}

function GotaAguaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 40;
  return (
    <g>
      <path
        d={`M${x},${y - 16 * s} C${x + 10 * s},${y - 2 * s} ${x + 13 * s},${y + 6 * s} ${x + 12 * s},${y + 11 * s} A${12 * s},${11 * s} 0 1 1 ${x - 12 * s},${y + 11 * s} C${x - 13 * s},${y + 6 * s} ${x - 10 * s},${y - 2 * s} ${x},${y - 16 * s} Z`}
        fill={`${C.curve}26`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d={`M${x - 6 * s},${y + 5 * s} A${6 * s},${7 * s} 0 0 0 ${x - 2 * s},${y + 15 * s}`} fill="none" stroke="#fffef7" strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

function CableCobreFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 56;
  return (
    <g>
      <path d={`M${x - 22 * s},${y + 4 * s} C${x - 10 * s},${y - 14 * s} ${x + 8 * s},${y + 14 * s} ${x + 14 * s},${y - 2 * s}`} fill="none" stroke={C.derivative} strokeWidth={4.5 * s} strokeLinecap="round" />
      <path d={`M${x - 22 * s},${y + 4 * s} C${x - 10 * s},${y - 14 * s} ${x + 8 * s},${y + 14 * s} ${x + 14 * s},${y - 2 * s}`} fill="none" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 2 * s} x2={x + 23 * s} y2={y - 6 * s} stroke={C.secant} strokeWidth={2.2 * s} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 2 * s} x2={x + 24 * s} y2={y} stroke={C.secant} strokeWidth={2.2 * s} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 2 * s} x2={x + 22 * s} y2={y + 6 * s} stroke={C.secant} strokeWidth={2.2 * s} strokeLinecap="round" />
    </g>
  );
}

function MatrazEtiquetaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 44;
  return (
    <g>
      <path
        d={`M${x - 5 * s},${y - 16 * s} H${x + 5 * s} V${y - 6 * s} L${x + 14 * s},${y + 12 * s} Q${x + 15 * s},${y + 16 * s} ${x + 10 * s},${y + 16 * s} H${x - 10 * s} Q${x - 15 * s},${y + 16 * s} ${x - 14 * s},${y + 12 * s} L${x - 5 * s},${y - 6 * s} Z`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d={`M${x - 9 * s},${y + 4 * s} H${x + 9 * s} L${x + 13 * s},${y + 12 * s} Q${x + 13 * s},${y + 15 * s} ${x + 9 * s},${y + 15 * s} H${x - 9 * s} Q${x - 13 * s},${y + 15 * s} ${x - 13 * s},${y + 12 * s} Z`}
        fill={`${C.curve}24`}
      />
      <rect x={x - 7 * s} y={y + 4 * s} width={14 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.secant} strokeWidth={1.2} />
    </g>
  );
}

export function BalanzaPesasSketch({ x, y, w = 56, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={BALANZA_PESAS_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BalanzaPesasFallback x={x} y={y} w={w} />} />;
}

export function GotaAguaSketch({ x, y, w = 32, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={GOTA_AGUA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<GotaAguaFallback x={x} y={y} h={h} />} />;
}

export function CableCobreSketch({ x, y, w = 54, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={CABLE_COBRE_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CableCobreFallback x={x} y={y} w={w} />} />;
}

export function MatrazEtiquetaSketch({ x, y, w = 36, h = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={MATRAZ_ETIQUETA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<MatrazEtiquetaFallback x={x} y={y} h={h} />} />;
}
