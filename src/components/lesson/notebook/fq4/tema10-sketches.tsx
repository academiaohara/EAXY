import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA10_FQ4_READY_SRCS = {
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  cajaTaller: "/lesson/notebook/algebra-2eso/caja-taller.png",
  pelota: "/lesson/notebook/proporcionalidad-2eso/pelota.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  cronometro: "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png",
} as const;

export const TEMA10_FQ4_PENDING_SRCS = {
  gruaCarga: "/lesson/notebook/energia-fq4/grua-carga.png",
  macetaBalcon: "/lesson/notebook/energia-fq4/maceta-balcon.png",
  bombillaLed: "/lesson/notebook/energia-fq4/bombilla-led.png",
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

/** Garabato de coche en movimiento (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_READY_SRCS.coche}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-38,8 l8,-16 h34 l14,14 h14 c4,0 6,4 6,10 v8 h-76 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M-24,-6 l6,-10 h20 l8,10 z" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.2} />
          <circle cx={-20} cy={24} r={9} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={20} cy={24} r={9} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        </g>
      }
    />
  );
}

/** Garabato de caja de taller / carga (reutiliza PNG de algebra-2eso). */
export function CajaTallerSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_READY_SRCS.cajaTaller}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-32} y={-24} width={64} height={52} rx={5} fill={`${C.derivative}22`} stroke={C.ink} strokeWidth={2.8} />
          <line x1={-32} y1={-6} x2={32} y2={-6} stroke={C.ink} strokeWidth={2.2} />
          <line x1={-28} y1={24} x2={28} y2={-2} stroke={C.muted} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de pelota (reutiliza PNG de proporcionalidad-2eso). */
export function PelotaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_READY_SRCS.pelota}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={30} fill={`${C.curve}28`} stroke={C.ink} strokeWidth={2.8} />
          <path d="M-21,-21 c12,14 12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M21,-21 c-12,14 -12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de pesa metálica (reutiliza PNG de ecuaciones-2eso). */
export function PesaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_READY_SRCS.pesa}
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

/** Garabato de cronómetro (reutiliza PNG de trabajo-cientifico-fq3). */
export function CronometroSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_READY_SRCS.cronometro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-40} width={14} height={8} rx={2} fill={C.ink} />
          <circle cx={0} cy={4} r={32} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <line x1={0} y1={4} x2={0} y2={-16} stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={0} y1={4} x2={14} y2={12} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de grúa elevando carga para potencia mecánica (con reserva vectorial). */
export function GruaCargaSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_PENDING_SRCS.gruaCarga}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-26,34 V-32 H26" fill="none" stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <line x1={-26} y1={-12} x2={-4} y2={-32} stroke={C.ink} strokeWidth={2.2} />
          <line x1={18} y1={-32} x2={18} y2={4} stroke={C.muted} strokeWidth={2.2} />
          <rect x={6} y={4} width={24} height={22} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={2.4} />
        </g>
      }
    />
  );
}

/** Garabato de maceta en un balcón para energía potencial (con reserva vectorial). */
export function MacetaBalconSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_PENDING_SRCS.macetaBalcon}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-16,6 h32 l-5,24 h-22 z" fill={`${C.derivative}55`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <rect x={-19} y={0} width={38} height={7} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <path d="M0,0 v-22 M0,-8 c-10,-8 -14,-2 -12,4 M0,-14 c10,-8 14,-2 12,4" fill="none" stroke={C.tangent} strokeWidth={2.8} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de bombilla LED / incandescente para rendimiento (con reserva vectorial). */
export function BombillaLedSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ4_PENDING_SRCS.bombillaLed}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-18,-6 a20,20 0 1 1 36,0 c0,10 -8,14 -8,22 h-20 c0,-8 -8,-12 -8,-22 z" fill="#f7e89666" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <rect x={-9} y={16} width={18} height={14} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.4} />
          <line x1={-32} y1={-12} x2={-24} y2={-8} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={32} y1={-12} x2={24} y2={-8} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={0} y1={-36} x2={0} y2={-28} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}
