import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA5_FQ1B_READY_SRCS = {
  balanza: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  salCristal: "/lesson/notebook/atomo-fq3/sal-cristal.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  cajaTaller: "/lesson/notebook/algebra-2eso/caja-taller.png",
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
} as const;

export const TEMA5_FQ1B_PENDING_SRCS = {
  mineralHierro: "/lesson/notebook/cantidad-fq1b/mineral-hierro.png",
  hornoCal: "/lesson/notebook/cantidad-fq1b/horno-cal.png",
  bombonaGas: "/lesson/notebook/cantidad-fq1b/bombona-gas.png",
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
export function BalanzaPesasSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_READY_SRCS.balanza}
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
        </g>
      }
    />
  );
}

/** Garabato de cristal cúbico de sal (reutiliza PNG de atomo-fq3). */
export function SalCristalSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_READY_SRCS.salCristal}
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

/** Garabato de pesa de laboratorio (reutiliza PNG de ecuaciones-2eso). */
export function PesaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_READY_SRCS.pesa}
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

/** Garabato de caja de taller para reactivo y pureza (reutiliza PNG de algebra-2eso). */
export function CajaTallerSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_READY_SRCS.cajaTaller}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-26} y={-14} width={52} height={38} rx={4} fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} />
          <line x1={-26} y1={-2} x2={26} y2={-2} stroke={C.ink} strokeWidth={2} />
          <rect x={-10} y={4} width={20} height={8} rx={2} fill={C.curve} />
        </g>
      }
    />
  );
}

/** Garabato de átomo molecular (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_READY_SRCS.atomo}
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
          <circle cx={0} cy={0} r={8} fill={C.curve} stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de roca de mineral de hierro (pendiente de PNG). */
export function MineralHierroSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_PENDING_SRCS.mineralHierro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-32,14 -24,-18 4,-26 30,-8 26,22 -12,26" fill={`${C.curve}38`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <polyline points="-24,-18 0,-4 30,-8" fill="none" stroke={C.ink} strokeWidth={1.8} />
          <line x1={0} y1={-4} x2={-12} y2={26} stroke={C.ink} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de horno de cal ladrillo a ladrillo (pendiente de PNG). */
export function HornoCalSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_PENDING_SRCS.hornoCal}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-28,28 v-38 c0,-12 12,-20 28,-20 c16,0 28,8 28,20 v38 z" fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M-12,28 v-18 a12,12 0 0,1 24,0 v18 z" fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2.2} />
          <path d="M-4,-32 c-2,-6 4,-10 2,-14 M6,-32 c2,-6 -2,-10 2,-14" fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de bombona de gas metano/butano (pendiente de PNG). */
export function BombonaGasSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA5_FQ1B_PENDING_SRCS.bombonaGas}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-18} y={-14} width={36} height={46} rx={10} fill={`${C.secant}2e`} stroke={C.ink} strokeWidth={2.5} />
          <path d="M-10,-14 v-10 h20 v10" fill="none" stroke={C.ink} strokeWidth={2.3} />
          <line x1={0} y1={-24} x2={0} y2={-34} stroke={C.ink} strokeWidth={2.6} />
          <line x1={-7} y1={-34} x2={7} y2={-34} stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" />
        </g>
      }
    />
  );
}
