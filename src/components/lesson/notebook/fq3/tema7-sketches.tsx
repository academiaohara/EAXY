"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { PERSONA_SRC, PersonaSketch } from "./tema1-sketches";

export { PERSONA_SRC, PersonaSketch };

export const CAJA_TALLER_SRC = "/lesson/notebook/algebra-2eso/caja-taller.png";
export const AUTOBUS_SRC = "/lesson/notebook/proporcionalidad-2eso/autobus.png";
export const PESA_SRC = "/lesson/notebook/ecuaciones-2eso/pesa.png";
export const DINAMOMETRO_SRC = "/lesson/notebook/fuerzas-fq3/dinamometro.png";
export const RAQUETA_NIEVE_SRC = "/lesson/notebook/fuerzas-fq3/raqueta-nieve.png";

export const TEMA7_READY_SKETCH_SRCS = [
  CAJA_TALLER_SRC,
  AUTOBUS_SRC,
  PERSONA_SRC,
  PESA_SRC,
] as const;

export const TEMA7_SKETCH_SRCS = [
  CAJA_TALLER_SRC,
  AUTOBUS_SRC,
  PERSONA_SRC,
  PESA_SRC,
  DINAMOMETRO_SRC,
  RAQUETA_NIEVE_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function CajaTallerFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 72;
  return (
    <g pointerEvents="none">
      <rect x={x - 32 * s} y={y - 24 * s} width={64 * s} height={48 * s} rx={4} fill={`${C.secant}2e`} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x - 32 * s} y1={y - 8 * s} x2={x + 32 * s} y2={y - 8 * s} stroke={C.secant} strokeWidth={1.2} />
      <line x1={x - 32 * s} y1={y + 8 * s} x2={x + 32 * s} y2={y + 8 * s} stroke={C.secant} strokeWidth={1.2} />
      <line x1={x - 24 * s} y1={y - 24 * s} x2={x + 24 * s} y2={y + 24 * s} stroke={`${C.secant}88`} strokeWidth={1.3} />
    </g>
  );
}

function AutobusFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g pointerEvents="none">
      <rect x={x - 26 * s} y={y - 12 * s} width={52 * s} height={22 * s} rx={5} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 21 * s} y={y - 8 * s} width={11 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
      <rect x={x - 6 * s} y={y - 8 * s} width={11 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
      <rect x={x + 9 * s} y={y - 8 * s} width={12 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
      <circle cx={x - 14 * s} cy={y + 11 * s} r={4.5 * s} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x + 14 * s} cy={y + 11 * s} r={4.5 * s} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function PesaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 48;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y - 16 * s} r={4.5 * s} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <polygon
        points={`${x - 9 * s},${y - 11 * s} ${x + 9 * s},${y - 11 * s} ${x + 14 * s},${y + 16 * s} ${x - 14 * s},${y + 16 * s}`}
        fill={`${C.muted}44`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </g>
  );
}

function DinamometroFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 56;
  return (
    <g pointerEvents="none">
      {/* Anilla superior */}
      <circle cx={x} cy={y - 23 * s} r={4 * s} fill="none" stroke={C.ink} strokeWidth={1.4} />
      {/* Cuerpo cilíndrico graduado */}
      <rect x={x - 7 * s} y={y - 18 * s} width={14 * s} height={32 * s} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      {/* Muelle interior */}
      <path
        d={`M${x},${y - 15 * s} L${x - 4 * s},${y - 11 * s} L${x + 4 * s},${y - 7 * s} L${x - 4 * s},${y - 3 * s} L${x + 4 * s},${y + 1 * s} L${x},${y + 5 * s}`}
        fill="none"
        stroke={C.derivative}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      {/* Marcas de escala */}
      {[-12, -6, 0, 6].map((dy) => (
        <line key={dy} x1={x + 3 * s} y1={y + dy * s} x2={x + 7 * s} y2={y + dy * s} stroke={C.muted} strokeWidth={1} />
      ))}
      {/* Vástago y gancho inferior */}
      <line x1={x} y1={y + 14 * s} x2={x} y2={y + 20 * s} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x},${y + 20 * s} C${x + 4.5 * s},${y + 20 * s} ${x + 4.5 * s},${y + 26 * s} ${x},${y + 26 * s} C${x - 3 * s},${y + 26 * s} ${x - 3 * s},${y + 23 * s} ${x - 1 * s},${y + 22 * s}`} fill="none" stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
    </g>
  );
}

function RaquetaNieveFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 116;
  return (
    <g pointerEvents="none">
      {/* Marco ovalado exterior */}
      <ellipse cx={x} cy={y} rx={52 * s} ry={13 * s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      <ellipse cx={x} cy={y} rx={44 * s} ry={8.5 * s} fill="none" stroke={C.curve} strokeWidth={1} />
      {/* Rejilla trenzada */}
      {[-30, -15, 0, 15, 30].map((dx) => (
        <line key={dx} x1={x + dx * s} y1={y - 9 * s} x2={x + dx * s} y2={y + 9 * s} stroke={C.muted} strokeWidth={1} strokeOpacity={0.7} />
      ))}
      {/* Correa central para la bota */}
      <rect x={x - 15 * s} y={y - 7 * s} width={30 * s} height={14 * s} rx={4} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

export function CajaTallerSketch({ x, y, w = 72, h = 56, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={CAJA_TALLER_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CajaTallerFallback x={x} y={y} w={w} />} />;
}

export function AutobusSketch({ x, y, w = 64, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={AUTOBUS_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<AutobusFallback x={x} y={y} w={w} />} />;
}

export function PesaSketch({ x, y, w = 42, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={PESA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PesaFallback x={x} y={y} h={h} />} />;
}

export function DinamometroSketch({ x, y, w = 36, h = 56, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={DINAMOMETRO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<DinamometroFallback x={x} y={y} h={h} />} />;
}

export function RaquetaNieveSketch({ x, y, w = 116, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={RAQUETA_NIEVE_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<RaquetaNieveFallback x={x} y={y} w={w} />} />;
}
