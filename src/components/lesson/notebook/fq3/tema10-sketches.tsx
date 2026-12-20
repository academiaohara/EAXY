"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { COCHE_VELOCIDAD_SRC, CocheVelocidadSketch, TIERRA_SRC, TierraSketch } from "./tema1-sketches";
import { ARBOL_FINCA_SRC, ArbolFincaSketch, SURTIDOR_SRC, SurtidorSketch } from "./tema4-sketches";
import { TREN_PERFIL_SRC, TrenPerfilSketch } from "./tema6-sketches";

export {
  ARBOL_FINCA_SRC,
  ArbolFincaSketch,
  COCHE_VELOCIDAD_SRC,
  CocheVelocidadSketch,
  SURTIDOR_SRC,
  SurtidorSketch,
  TIERRA_SRC,
  TierraSketch,
  TREN_PERFIL_SRC,
  TrenPerfilSketch,
};

export const LIMON_ACIDO_SRC = "/lesson/notebook/sociedad-fq3/limon-acido.png";
export const RECICLAJE_SIMBOLO_SRC = "/lesson/notebook/sociedad-fq3/reciclaje-simbolo.png";

export const TEMA10_READY_SKETCH_SRCS = [
  TIERRA_SRC,
  COCHE_VELOCIDAD_SRC,
  ARBOL_FINCA_SRC,
  SURTIDOR_SRC,
] as const;

export const TEMA10_SKETCH_SRCS = [
  TIERRA_SRC,
  COCHE_VELOCIDAD_SRC,
  ARBOL_FINCA_SRC,
  SURTIDOR_SRC,
  TREN_PERFIL_SRC,
  LIMON_ACIDO_SRC,
  RECICLAJE_SIMBOLO_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function LimonAcidoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.44;
  return (
    <g pointerEvents="none">
      <path
        d={`M${x - r},${y} A${r},${r} 0 0 0 ${x + r},${y} Z`}
        fill={`${C.secant}44`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d={`M${x - r * 0.8},${y + 2} A${r * 0.8},${r * 0.8} 0 0 0 ${x + r * 0.8},${y + 2}`}
        fill="none"
        stroke={C.secant}
        strokeWidth={1.2}
      />
      <line x1={x} y1={y + 1} x2={x - r * 0.45} y2={y + r * 0.55} stroke={C.secant} strokeWidth={1.1} />
      <line x1={x} y1={y + 1} x2={x} y2={y + r * 0.72} stroke={C.secant} strokeWidth={1.1} />
      <line x1={x} y1={y + 1} x2={x + r * 0.45} y2={y + r * 0.55} stroke={C.secant} strokeWidth={1.1} />
    </g>
  );
}

function ReciclajeSimboloFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g pointerEvents="none" stroke={C.tangent} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x - 10 * s},${y - 4 * s} L${x},${y - 16 * s} L${x + 10 * s},${y - 4 * s}`} />
      <path d={`M${x + 14 * s},${y + 2 * s} L${x + 12 * s},${y + 13 * s} L${x + 1 * s},${y + 13 * s}`} />
      <path d={`M${x - 4 * s},${y + 13 * s} L${x - 14 * s},${y + 13 * s} L${x - 13 * s},${y + 2 * s}`} />
    </g>
  );
}

export function LimonAcidoSketch({ x, y, w = 44, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={LIMON_ACIDO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<LimonAcidoFallback x={x} y={y} w={w} />} />;
}

export function ReciclajeSimboloSketch({ x, y, w = 44, h = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={RECICLAJE_SIMBOLO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ReciclajeSimboloFallback x={x} y={y} w={w} />} />;
}
