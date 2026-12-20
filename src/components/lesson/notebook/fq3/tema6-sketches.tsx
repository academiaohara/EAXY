"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import {
  COCHE_VELOCIDAD_SRC,
  CocheVelocidadSketch,
  CRONOMETRO_SRC,
  CronometroSketch,
  PERSONA_SRC,
  PersonaSketch,
} from "./tema1-sketches";

export {
  COCHE_VELOCIDAD_SRC,
  CocheVelocidadSketch,
  CRONOMETRO_SRC,
  CronometroSketch,
  PERSONA_SRC,
  PersonaSketch,
};

export const PELOTA_SRC = "/lesson/notebook/proporcionalidad-2eso/pelota.png";
export const BICICLETA_SRC = "/lesson/notebook/movimiento-fq3/bicicleta-ciclista.png";
export const TREN_PERFIL_SRC = "/lesson/notebook/movimiento-fq3/tren-perfil.png";

export const TEMA6_READY_SKETCH_SRCS = [
  COCHE_VELOCIDAD_SRC,
  CRONOMETRO_SRC,
  PERSONA_SRC,
  PELOTA_SRC,
] as const;

export const TEMA6_SKETCH_SRCS = [
  COCHE_VELOCIDAD_SRC,
  CRONOMETRO_SRC,
  PERSONA_SRC,
  PELOTA_SRC,
  BICICLETA_SRC,
  TREN_PERFIL_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function PelotaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.42;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${x - r * 0.65},${y - r * 0.3} Q${x},${y - r * 0.05} ${x + r * 0.65},${y - r * 0.3}`} fill="none" stroke={C.ink} strokeWidth={1.2} strokeLinecap="round" />
      <path d={`M${x - r * 0.55},${y + r * 0.4} Q${x},${y + r * 0.12} ${x + r * 0.55},${y + r * 0.4}`} fill="none" stroke={C.ink} strokeWidth={1.2} strokeLinecap="round" />
      <circle cx={x - r * 0.32} cy={y - r * 0.34} r={Math.max(1.8, r * 0.16)} fill="#fffef7" />
    </g>
  );
}

function BicicletaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 56;
  return (
    <g pointerEvents="none">
      {/* Ruedas trasera y delantera */}
      <circle cx={x - 16 * s} cy={y + 8 * s} r={9 * s} fill="#fffef7" fillOpacity={0.7} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x + 16 * s} cy={y + 8 * s} r={9 * s} fill="#fffef7" fillOpacity={0.7} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x - 16 * s} cy={y + 8 * s} r={1.8 * s} fill={C.ink} />
      <circle cx={x + 16 * s} cy={y + 8 * s} r={1.8 * s} fill={C.ink} />
      {/* Cuadro triangular */}
      <polygon
        points={`${x - 16 * s},${y + 8 * s} ${x - 2 * s},${y + 8 * s} ${x + 10 * s},${y - 4 * s} ${x - 7 * s},${y - 4 * s}`}
        fill="none"
        stroke={C.curve}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      {/* Horquilla, sillín y manillar */}
      <line x1={x + 16 * s} y1={y + 8 * s} x2={x + 9 * s} y2={y - 10 * s} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
      <path d={`M${x + 6 * s},${y - 10 * s} h7 q3,0 3,3`} fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
      <line x1={x - 2 * s} y1={y + 8 * s} x2={x - 9 * s} y2={y - 9 * s} stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y - 9 * s} x2={x - 5 * s} y2={y - 9 * s} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function TrenPerfilFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 72;
  return (
    <g pointerEvents="none">
      {/* Cuerpo aerodinámico de perfil mirando a la derecha */}
      <path
        d={`M${x - 30 * s},${y + 7 * s} V${y - 7 * s} q0,-4 4,-4 H${x + 16 * s} Q${x + 28 * s},${y - 11 * s} ${x + 31 * s},${y + 7 * s} Z`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {/* Franja lateral y ventanillas */}
      <line x1={x - 29 * s} y1={y + 3 * s} x2={x + 29 * s} y2={y + 3 * s} stroke={C.curve} strokeWidth={2.4} strokeLinecap="round" />
      <rect x={x - 22 * s} y={y - 7 * s} width={10 * s} height={7 * s} rx={1.5} fill={`${C.curve}30`} stroke={C.ink} strokeWidth={1.1} />
      <rect x={x - 7 * s} y={y - 7 * s} width={10 * s} height={7 * s} rx={1.5} fill={`${C.curve}30`} stroke={C.ink} strokeWidth={1.1} />
      <path d={`M${x + 9 * s},${y - 7 * s} h10 q6,0 8,7 h-18 Z`} fill={`${C.curve}42`} stroke={C.ink} strokeWidth={1.1} />
      {/* Ruedas */}
      <circle cx={x - 18 * s} cy={y + 9 * s} r={3 * s} fill={C.muted} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={x - 8 * s} cy={y + 9 * s} r={3 * s} fill={C.muted} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={x + 16 * s} cy={y + 9 * s} r={3 * s} fill={C.muted} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

export function PelotaSketch({ x, y, w = 28, h = 28, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={PELOTA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PelotaFallback x={x} y={y} w={w} />} />;
}

export function BicicletaSketch({ x, y, w = 52, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={BICICLETA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BicicletaFallback x={x} y={y} w={w} />} />;
}

export function TrenPerfilSketch({ x, y, w = 64, h = 32, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={TREN_PERFIL_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<TrenPerfilFallback x={x} y={y} w={w} />} />;
}
