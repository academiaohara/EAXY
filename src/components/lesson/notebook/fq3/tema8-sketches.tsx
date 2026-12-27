"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { TazaCafe } from "./termica";
import { CronometroSketch, PersonaSketch } from "./tema1-sketches";

export { CronometroSketch, PersonaSketch };

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function CasetaHuertoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 46;
  return (
    <g pointerEvents="none">
      <polygon points={`${x},${y - 16 * s} ${x - 18 * s},${y - 2 * s} ${x + 18 * s},${y - 2 * s}`} fill={`${C.derivative}38`} stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      <rect x={x - 14 * s} y={y - 2 * s} width={28 * s} height={18 * s} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 5 * s} y={y + 4 * s} width={10 * s} height={12 * s} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.1} />
    </g>
  );
}

function TrineoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 92;
  return (
    <g pointerEvents="none">
      {/* Asiento y tablas superiores */}
      <rect x={x - 36 * s} y={y - 14 * s} width={70 * s} height={9 * s} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
      {/* Soportes verticales */}
      <line x1={x - 24 * s} y1={y - 5 * s} x2={x - 24 * s} y2={y + 10 * s} stroke={C.ink} strokeWidth={2} />
      <line x1={x + 16 * s} y1={y - 5 * s} x2={x + 16 * s} y2={y + 10 * s} stroke={C.ink} strokeWidth={2} />
      {/* Patín curvado delante */}
      <path d={`M${x - 40 * s},${y + 10 * s} H${x + 28 * s} Q${x + 42 * s},${y + 10 * s} ${x + 42 * s},${y - 4 * s}`} fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function CubitoHieloFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 48;
  return (
    <g pointerEvents="none">
      {/* Charco sutil debajo */}
      <ellipse cx={x} cy={y + 17 * s} rx={20 * s} ry={4 * s} fill={`${C.curve}28`} />
      {/* Cubo isométrico */}
      <polygon points={`${x},${y - 18 * s} ${x + 16 * s},${y - 10 * s} ${x},${y - 2 * s} ${x - 16 * s},${y - 10 * s}`} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <polygon points={`${x - 16 * s},${y - 10 * s} ${x},${y - 2 * s} ${x},${y + 15 * s} ${x - 16 * s},${y + 7 * s}`} fill={`${C.curve}38`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <polygon points={`${x},${y - 2 * s} ${x + 16 * s},${y - 10 * s} ${x + 16 * s},${y + 7 * s} ${x},${y + 15 * s}`} fill={`${C.curve}52`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <line x1={x - 10 * s} y1={y - 6 * s} x2={x - 4 * s} y2={y - 9 * s} stroke="#fffef7" strokeWidth={1.4} strokeLinecap="round" />
    </g>
  );
}

export function TazaCafeSketch({ x, y, w = 44, h = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TazaCafe x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CasetaHuertoSketch({ x, y, w = 46, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CasetaHuertoFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}

export function TrineoSketch({ x, y, w = 92, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TrineoFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}

export function CubitoHieloSketch({ x, y, w = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CubitoHieloFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}
