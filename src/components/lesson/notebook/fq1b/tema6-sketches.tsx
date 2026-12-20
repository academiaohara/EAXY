import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA6_FQ1B_READY_SRCS = {
  globoHelio: "/lesson/notebook/atomo-fq3/globo-helio.png",
  salCristal: "/lesson/notebook/atomo-fq3/sal-cristal.png",
  tazaCafe: "/lesson/notebook/sistemas-2eso/taza-cafe.png",
  balanza: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
} as const;

export const TEMA6_FQ1B_PENDING_SRCS = {
  termometro: "/lesson/notebook/gases-fq1b/termometro.png",
  jeringaEmbolo: "/lesson/notebook/gases-fq1b/jeringa-embolo.png",
  probetaAcido: "/lesson/notebook/gases-fq1b/probeta-acido.png",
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

/** Garabato de globo con helio para leyes de los gases (reutiliza PNG de atomo-fq3). */
export function GloboHelioSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_READY_SRCS.globoHelio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <ellipse cx={0} cy={-10} rx={24} ry={28} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={2.5} />
          <path d="M0,18 c-4,8 4,14 0,24" fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cristal cúbico de sal (reutiliza PNG de atomo-fq3). */
export function SalCristalSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_READY_SRCS.salCristal}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-24,-10 8,-10 8,22 -24,22" fill="#fffef7" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <polygon points="-24,-10 -8,-26 24,-26 8,-10" fill={`${C.derivative}24`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <polygon points="8,-10 24,-26 24,6 8,22" fill={`${C.secant}24`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        </g>
      }
    />
  );
}

/** Garabato de taza humeante para ebullición (reutiliza PNG de sistemas-2eso). */
export function TazaCafeSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_READY_SRCS.tazaCafe}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-24,-6 h42 v22 a14,14 0 0,1 -14,14 h-14 a14,14 0 0,1 -14,-14 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M18,0 h8 a8,8 0 0,1 0,16 h-8" fill="none" stroke={C.ink} strokeWidth={2.4} />
        </g>
      }
    />
  );
}

/** Garabato de balanza de pesas (reutiliza PNG de algebra-2eso). */
export function BalanzaPesasSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_READY_SRCS.balanza}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-32} y1={-12} x2={32} y2={-12} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={0} y1={-22} x2={0} y2={26} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <path d="M-16,26 h32" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de pesa de laboratorio (reutiliza PNG de ecuaciones-2eso). */
export function PesaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_READY_SRCS.pesa}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-24} r={7} fill="none" stroke={C.ink} strokeWidth={2.6} />
          <polygon points="-16,-14 16,-14 26,28 -26,28" fill={`${C.secant}36`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        </g>
      }
    />
  );
}

/** Garabato de termómetro clásico de laboratorio (pendiente de PNG). */
export function TermometroSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_PENDING_SRCS.termometro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-36} width={14} height={54} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <circle cx={0} cy={26} r={12} fill={C.curve} stroke={C.ink} strokeWidth={2.4} />
          <rect x={-3} y={-10} width={6} height={32} fill={C.curve} />
          <line x1={9} y1={-24} x2={16} y2={-24} stroke={C.muted} strokeWidth={2} />
          <line x1={9} y1={-8} x2={16} y2={-8} stroke={C.muted} strokeWidth={2} />
          <line x1={9} y1={8} x2={16} y2={8} stroke={C.muted} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de jeringa con émbolo para compresión de gases (pendiente de PNG). */
export function JeringaEmboloSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_PENDING_SRCS.jeringaEmbolo}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-26} y={-12} width={44} height={24} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <rect x={-10} y={-10} width={6} height={20} fill={C.ink} />
          <line x1={-36} y1={0} x2={-10} y2={0} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <line x1={-36} y1={-10} x2={-36} y2={10} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <line x1={18} y1={0} x2={34} y2={0} stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de probeta graduada con ácido (pendiente de PNG). */
export function ProbetaAcidoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ1B_PENDING_SRCS.probetaAcido}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-12} y={-34} width={24} height={62} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <rect x={-10} y={-4} width={20} height={30} fill={`${C.derivative}33`} />
          <line x1={-20} y1={28} x2={20} y2={28} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={2} y1={-20} x2={10} y2={-20} stroke={C.muted} strokeWidth={1.8} />
          <line x1={2} y1={-8} x2={10} y2={-8} stroke={C.muted} strokeWidth={1.8} />
          <line x1={2} y1={4} x2={10} y2={4} stroke={C.muted} strokeWidth={1.8} />
        </g>
      }
    />
  );
}
