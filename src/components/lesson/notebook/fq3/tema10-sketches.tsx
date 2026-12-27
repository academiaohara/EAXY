"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { CocheVelocidadSketch, TierraSketch } from "./tema1-sketches";
import { ArbolFincaSketch, SurtidorSketch } from "./tema4-sketches";
import { TrenPerfilSketch } from "./tema6-sketches";

export { ArbolFincaSketch, CocheVelocidadSketch, SurtidorSketch, TierraSketch, TrenPerfilSketch };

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

export function LimonAcidoSketch({ x, y, w = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <LimonAcidoFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}

export function ReciclajeSimboloSketch({ x, y, w = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <ReciclajeSimboloFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}
