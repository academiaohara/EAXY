"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { CRONOMETRO_SRC, CronometroSketch, PERSONA_SRC, PersonaSketch } from "./tema1-sketches";

export { CRONOMETRO_SRC, CronometroSketch, PERSONA_SRC, PersonaSketch };

export const TAZA_CAFE_SRC = "/lesson/notebook/sistemas-2eso/taza-cafe.png";
export const CASETA_HUERTO_SRC = "/lesson/notebook/algebra-2eso/caseta-huerto.png";
export const TRINEO_NIEVE_SRC = "/lesson/notebook/energia-fq3/trineo-nieve.png";
export const CUBITO_HIELO_SRC = "/lesson/notebook/energia-fq3/cubito-hielo.png";

export const TEMA8_READY_SKETCH_SRCS = [
  PERSONA_SRC,
  CRONOMETRO_SRC,
  TAZA_CAFE_SRC,
  CASETA_HUERTO_SRC,
] as const;

export const TEMA8_SKETCH_SRCS = [
  PERSONA_SRC,
  CRONOMETRO_SRC,
  TAZA_CAFE_SRC,
  CASETA_HUERTO_SRC,
  TRINEO_NIEVE_SRC,
  CUBITO_HIELO_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function TazaCafeFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g pointerEvents="none">
      <rect x={x - 13 * s} y={y - 6 * s} width={22 * s} height={20 * s} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x + 9 * s},${y - 2 * s} C${x + 16 * s},${y - 2 * s} ${x + 16 * s},${y + 10 * s} ${x + 9 * s},${y + 10 * s}`} fill="none" stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x - 6 * s},${y - 10 * s} q-2,-5 1,-9 M${x + 1 * s},${y - 10 * s} q2,-5 -1,-9`} fill="none" stroke={C.derivative} strokeWidth={1.3} strokeLinecap="round" />
    </g>
  );
}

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
  return <Sketch src={TAZA_CAFE_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<TazaCafeFallback x={x} y={y} w={w} />} />;
}

export function CasetaHuertoSketch({ x, y, w = 46, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={CASETA_HUERTO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CasetaHuertoFallback x={x} y={y} w={w} />} />;
}

export function TrineoSketch({ x, y, w = 92, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={TRINEO_NIEVE_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<TrineoFallback x={x} y={y} w={w} />} />;
}

export function CubitoHieloSketch({ x, y, w = 48, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={CUBITO_HIELO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CubitoHieloFallback x={x} y={y} w={w} />} />;
}
