import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA2_FQ1B_READY_SRCS = {
  balanza: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  globoHelio: "/lesson/notebook/atomo-fq3/globo-helio.png",
  salCristal: "/lesson/notebook/atomo-fq3/sal-cristal.png",
  reglaLapiz: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
} as const;

export const TEMA2_FQ1B_PENDING_SRCS = {
  alcalinoAgua: "/lesson/notebook/periodico-fq1b/alcalino-agua.png",
  lingoteAluminio: "/lesson/notebook/periodico-fq1b/lingote-aluminio.png",
  imanElectrones: "/lesson/notebook/periodico-fq1b/iman-electrones.png",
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

/** Garabato de balanza de pesas (reutiliza PNG de algebra-2eso). */
export function BalanzaPesasSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_READY_SRCS.balanza}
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
          <path d="M-36,12 Q-26,20 -16,12 Z" fill={`${C.secant}44`} stroke={C.ink} strokeWidth={2} />
          <path d="M16,12 Q26,20 36,12 Z" fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
          <line x1={-32} y1={-12} x2={-26} y2={12} stroke={C.muted} strokeWidth={1.6} />
          <line x1={32} y1={-12} x2={26} y2={12} stroke={C.muted} strokeWidth={1.6} />
        </g>
      }
    />
  );
}

/** Garabato de globo con helio como símbolo de gas noble (reutiliza PNG de atomo-fq3). */
export function GloboHelioSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_READY_SRCS.globoHelio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <ellipse cx={0} cy={-10} rx={24} ry={28} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={2.5} />
          <path d="M-6,-22 c4,-6 10,-6 14,0" fill="none" stroke="#fffef7" strokeWidth={2.2} strokeLinecap="round" />
          <path d="M0,18 c-4,8 4,14 0,24" fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cristal cúbico de sal NaCl (reutiliza PNG de atomo-fq3). */
export function SalCristalSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_READY_SRCS.salCristal}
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

/** Garabato de regla y lápiz (reutiliza PNG de trabajo-cientifico-fq3). */
export function ReglaLapizSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_READY_SRCS.reglaLapiz}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-36} y={-10} width={72} height={20} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
          <line x1={-20} y1={-10} x2={-20} y2={0} stroke={C.muted} strokeWidth={2} />
          <line x1={0} y1={-10} x2={0} y2={2} stroke={C.muted} strokeWidth={2} />
          <line x1={20} y1={-10} x2={20} y2={0} stroke={C.muted} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de átomo orbital (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_READY_SRCS.atomo}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <ellipse cx={0} cy={0} rx={38} ry={15} fill="none" stroke={C.ink} strokeWidth={2.5} transform="rotate(30)" />
          <ellipse cx={0} cy={0} rx={38} ry={15} fill="none" stroke={C.ink} strokeWidth={2.5} transform="rotate(-30)" />
          <ellipse cx={0} cy={0} rx={38} ry={15} fill="none" stroke={C.secant} strokeWidth={2.2} transform="rotate(90)" />
          <circle cx={0} cy={0} r={8} fill={C.curve} stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de vaso con agua y metal alcalino efervescente (pendiente de PNG). */
export function AlcalinoAguaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_PENDING_SRCS.alcalinoAgua}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-24,-22 v50 c0,4 4,8 8,8 h32 c4,0 8,-4 8,-8 v-50" fill="#fffef7" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M-22,2 c8,-4 16,4 22,0 c6,-4 14,4 22,0 v24 h-44 z" fill={`${C.derivative}28`} stroke="none" />
          <rect x={-8} y={-2} width={14} height={10} rx={2} fill={C.curve} stroke={C.ink} strokeWidth={2} />
          <circle cx={-4} cy={-16} r={3.5} fill="#fffef7" stroke={C.secant} strokeWidth={1.8} />
          <circle cx={8} cy={-24} r={4.5} fill="#fffef7" stroke={C.secant} strokeWidth={1.8} />
          <circle cx={0} cy={-34} r={3} fill="#fffef7" stroke={C.secant} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de lingote metálico de aluminio para el óxido anfótero (pendiente de PNG). */
export function LingoteAluminioSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_PENDING_SRCS.lingoteAluminio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-32,14 -20,-14 20,-14 32,14" fill="#d9d0be" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <polygon points="-20,-14 -4,-26 32,-26 20,-14" fill="#faf6ec" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <line x1={-10} y1={-4} x2={6} y2={-4} stroke="#fffef7" strokeWidth={3} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de imán atrayendo electrones de enlace para electronegatividad (pendiente de PNG). */
export function ImanElectronesSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA2_FQ1B_PENDING_SRCS.imanElectrones}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-24,-10 v18 a24,24 0 0,0 48,0 v-18 h-12 v18 a12,12 0 0,1 -24,0 v-18 z" fill={`${C.curve}36`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <rect x={-24} y={-18} width={12} height={8} fill={C.derivative} stroke={C.ink} strokeWidth={2} />
          <rect x={12} y={-18} width={12} height={8} fill={C.secant} stroke={C.ink} strokeWidth={2} />
          <circle cx={-8} cy={-28} r={3.5} fill={C.derivative} />
          <circle cx={10} cy={-32} r={3.5} fill={C.derivative} />
        </g>
      }
    />
  );
}
