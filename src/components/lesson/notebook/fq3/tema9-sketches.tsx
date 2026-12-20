"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { ATOMO_SRC, AtomoSketch, PERSONA_SRC, PersonaSketch } from "./tema1-sketches";
import { GLOBO_HELIO_SRC, GloboHelioSketch } from "./tema2-sketches";

export { ATOMO_SRC, AtomoSketch, GLOBO_HELIO_SRC, GloboHelioSketch, PERSONA_SRC, PersonaSketch };

export const HUCHA_SRC = "/lesson/notebook/ecuaciones-2eso/hucha.png";
export const BOMBILLA_LED_SRC = "/lesson/notebook/electricidad-fq3/bombilla-led.png";
export const PILA_PETACA_SRC = "/lesson/notebook/electricidad-fq3/pila-petaca.png";

export const TEMA9_READY_SKETCH_SRCS = [
  ATOMO_SRC,
  GLOBO_HELIO_SRC,
  PERSONA_SRC,
  HUCHA_SRC,
] as const;

export const TEMA9_SKETCH_SRCS = [
  ATOMO_SRC,
  GLOBO_HELIO_SRC,
  PERSONA_SRC,
  HUCHA_SRC,
  BOMBILLA_LED_SRC,
  PILA_PETACA_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function HuchaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 52;
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={y + 2 * s} rx={20 * s} ry={14 * s} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 5 * s} y1={y - 10 * s} x2={x + 5 * s} y2={y - 10 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <circle cx={x - 9 * s} cy={y - 2 * s} r={2 * s} fill={C.ink} />
      <line x1={x - 10 * s} y1={y + 14 * s} x2={x - 10 * s} y2={y + 19 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x + 10 * s} y1={y + 14 * s} x2={x + 10 * s} y2={y + 19 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

function BombillaLedFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 44;
  return (
    <g pointerEvents="none">
      {/* Rayitas de luz */}
      <line x1={x} y1={y - 22 * s} x2={x} y2={y - 17 * s} stroke={C.secant} strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y - 15 * s} x2={x - 10 * s} y2={y - 12 * s} stroke={C.secant} strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 15 * s} x2={x + 10 * s} y2={y - 12 * s} stroke={C.secant} strokeWidth={1.5} strokeLinecap="round" />
      {/* Cúpula */}
      <path
        d={`M${x - 9 * s},${y + 2 * s} C${x - 12 * s},${y - 14 * s} ${x + 12 * s},${y - 14 * s} ${x + 9 * s},${y + 2 * s} Z`}
        fill={`${C.secant}44`}
        stroke={C.ink}
        strokeWidth={1.5}
      />
      {/* Cuello y casquillo */}
      <rect x={x - 8 * s} y={y + 2 * s} width={16 * s} height={7 * s} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
      <rect x={x - 6 * s} y={y + 9 * s} width={12 * s} height={8 * s} rx={2} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

function PilaPetacaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 48;
  return (
    <g pointerEvents="none">
      {/* Lengüetas metálicas */}
      <path d={`M${x - 8 * s},${y - 14 * s} V${y - 22 * s} H${x - 3 * s}`} fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
      <path d={`M${x + 8 * s},${y - 14 * s} V${y - 20 * s} H${x + 4 * s}`} fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
      {/* Cuerpo de la pila */}
      <rect x={x - 14 * s} y={y - 14 * s} width={28 * s} height={34 * s} rx={3} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 14 * s} y={y - 6 * s} width={28 * s} height={10 * s} fill={`${C.derivative}28`} />
      <line x1={x - 10 * s} y1={y - 10 * s} x2={x - 4 * s} y2={y - 10 * s} stroke={C.derivative} strokeWidth={1.5} />
      <line x1={x - 7 * s} y1={y - 13 * s} x2={x - 7 * s} y2={y - 7 * s} stroke={C.derivative} strokeWidth={1.5} />
      <line x1={x + 4 * s} y1={y - 10 * s} x2={x + 10 * s} y2={y - 10 * s} stroke={C.curve} strokeWidth={1.5} />
    </g>
  );
}

export function HuchaSketch({ x, y, w = 52, h = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={HUCHA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<HuchaFallback x={x} y={y} w={w} />} />;
}

export function BombillaLedSketch({ x, y, w = 32, h = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={BOMBILLA_LED_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BombillaLedFallback x={x} y={y} h={h} />} />;
}

export function PilaPetacaSketch({ x, y, w = 36, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={PILA_PETACA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PilaPetacaFallback x={x} y={y} h={h} />} />;
}
