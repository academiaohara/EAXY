import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA9_FQ4_READY_SRCS = {
  tierra: "/lesson/notebook/trabajo-cientifico-fq3/tierra.png",
  persona: "/lesson/notebook/trabajo-cientifico-fq3/persona.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  balanzaPesas: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  pelota: "/lesson/notebook/proporcionalidad-2eso/pelota.png",
} as const;

export const TEMA9_FQ4_PENDING_SRCS = {
  sateliteOrbita: "/lesson/notebook/gravitacion-fq4/satelite-orbita.png",
  lunaCrateres: "/lesson/notebook/gravitacion-fq4/luna-crateres.png",
  manzanaNewton: "/lesson/notebook/gravitacion-fq4/manzana-newton.png",
} as const;

export interface SketchPlacementProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
}

const r2 = (n: number) => Number(n.toFixed(2));

function scaledCenter(x: number, y: number, w: number, h: number) {
  return `translate(${r2(x)} ${r2(y)}) scale(${r2(w / 100)} ${r2(h / 100)})`;
}

/** Garabato de la Tierra (reutiliza PNG de trabajo-cientifico-fq3). */
export function TierraSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_READY_SRCS.tierra}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={34} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.8} />
          <path d="M-16,-20 c10,6 14,14 6,22 c-6,6 -2,16 6,22" fill="none" stroke={C.tangent} strokeWidth={4} strokeLinecap="round" />
          <path d="M12,-14 c8,2 14,12 10,20 c-4,6 -10,4 -14,-2 z" fill={`${C.tangent}55`} stroke={C.ink} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de persona sobre superficie (reutiliza PNG de trabajo-cientifico-fq3). */
export function PersonaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_READY_SRCS.persona}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-26} r={10} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <path d="M0,-16 v26" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <path d="M-16,-2 l16,-8 l16,10" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M-14,34 l14,-24 l14,24" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      }
    />
  );
}

/** Garabato de pesa metálica (reutiliza PNG de ecuaciones-2eso). */
export function PesaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_READY_SRCS.pesa}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-26} r={9} fill="none" stroke={C.ink} strokeWidth={2.8} />
          <path d="M-18,-14 H18 L28,30 H-28 Z" fill="#faf6ec" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <line x1={-12} y1={8} x2={12} y2={8} stroke={C.curve} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de balanza con pesas (reutiliza PNG de algebra-2eso). */
export function BalanzaPesasSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_READY_SRCS.balanzaPesas}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={0} y1={-28} x2={0} y2={28} stroke={C.ink} strokeWidth={2.8} />
          <line x1={-32} y1={-16} x2={32} y2={-16} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <path d="M-32,-16 l-10,22 h20 z" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2} />
          <path d="M32,-16 l-10,22 h20 z" fill={`${C.derivative}22`} stroke={C.ink} strokeWidth={2} />
          <rect x={-18} y={28} width={36} height={8} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.4} />
        </g>
      }
    />
  );
}

/** Garabato de esfera / pelota (reutiliza PNG de proporcionalidad-2eso). */
export function PelotaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_READY_SRCS.pelota}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={30} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={2.8} />
          <path d="M-21,-21 c12,14 12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M21,-21 c-12,14 -12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de satélite artificial con paneles solares (con reserva vectorial). */
export function SateliteOrbitaSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_PENDING_SRCS.sateliteOrbita}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-40} y={-10} width={24} height={20} rx={2} fill={`${C.curve}38`} stroke={C.ink} strokeWidth={2.4} />
          <rect x={16} y={-10} width={24} height={20} rx={2} fill={`${C.curve}38`} stroke={C.ink} strokeWidth={2.4} />
          <line x1={-28} y1={-10} x2={-28} y2={10} stroke={C.ink} strokeWidth={1.6} />
          <line x1={28} y1={-10} x2={28} y2={10} stroke={C.ink} strokeWidth={1.6} />
          <rect x={-12} y={-14} width={24} height={28} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
          <path d="M0,14 v12 M-8,26 a8,8 0 0 0 16,0" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de la Luna con cráteres (con reserva vectorial). */
export function LunaCrateresSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_PENDING_SRCS.lunaCrateres}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={30} fill="#f7f1d8" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={-10} cy={-8} r={6} fill="#e8dfc2" stroke={C.muted} strokeWidth={1.8} />
          <circle cx={12} cy={4} r={8} fill="#e8dfc2" stroke={C.muted} strokeWidth={1.8} />
          <circle cx={-6} cy={14} r={4.5} fill="#e8dfc2" stroke={C.muted} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de la manzana de Newton cayendo (con reserva vectorial). */
export function ManzanaNewtonSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ4_PENDING_SRCS.manzanaNewton}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M0,-22 c12,-8 26,0 24,18 c-2,16 -12,26 -24,22 c-12,4 -22,-6 -24,-22 c-2,-18 12,-26 24,-18 z" fill={`${C.derivative}44`} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M0,-22 c2,-10 6,-14 10,-16" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M2,-30 c8,-6 16,-4 16,2 c-6,4 -12,4 -16,-2 z" fill={`${C.tangent}55`} stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}
