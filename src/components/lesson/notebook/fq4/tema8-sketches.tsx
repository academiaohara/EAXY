import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA8_FQ4_READY_SRCS = {
  cajaTaller: "/lesson/notebook/algebra-2eso/caja-taller.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  persona: "/lesson/notebook/trabajo-cientifico-fq3/persona.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  balanzaPesas: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
} as const;

export const TEMA8_FQ4_PENDING_SRCS = {
  muelleDinamometro: "/lesson/notebook/dinamica-fq4/muelle-dinamometro.png",
  poleaAtwood: "/lesson/notebook/dinamica-fq4/polea-atwood.png",
  lamparaColgante: "/lesson/notebook/dinamica-fq4/lampara-colgante.png",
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

/** Garabato de caja de taller/madera (reutiliza PNG de algebra-2eso). */
export function CajaTallerSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_READY_SRCS.cajaTaller}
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

/** Garabato de pesa metálica (reutiliza PNG de ecuaciones-2eso). */
export function PesaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_READY_SRCS.pesa}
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

/** Garabato de persona empujando (reutiliza PNG de trabajo-cientifico-fq3). */
export function PersonaSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_READY_SRCS.persona}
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

/** Garabato de coche en curva (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_READY_SRCS.coche}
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

/** Garabato de balanza con pesas (reutiliza PNG de algebra-2eso). */
export function BalanzaPesasSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_READY_SRCS.balanzaPesas}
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

/** Garabato de dinamómetro / muelle elástico (con reserva vectorial). */
export function MuelleDinamometroSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_PENDING_SRCS.muelleDinamometro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-14} y={-40} width={28} height={60} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
          <path d="M0,-32 v10 l-7,5 l14,8 l-14,8 l14,8 l-7,5 v10" fill="none" stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0,26 v8 c0,5 8,5 8,0" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de polea sencilla con dos pesas (con reserva vectorial). */
export function PoleaAtwoodSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_PENDING_SRCS.poleaAtwood}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-16} r={16} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={0} cy={-16} r={3.5} fill={C.ink} />
          <line x1={-16} y1={-16} x2={-16} y2={14} stroke={C.ink} strokeWidth={2.4} />
          <line x1={16} y1={-16} x2={16} y2={22} stroke={C.ink} strokeWidth={2.4} />
          <rect x={-25} y={14} width={18} height={16} rx={3} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2.2} />
          <rect x={7} y={22} width={18} height={18} rx={3} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de lámpara colgante del techo (con reserva vectorial). */
export function LamparaColganteSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ4_PENDING_SRCS.lamparaColgante}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-20} y1={-40} x2={20} y2={-40} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <line x1={0} y1={-40} x2={0} y2={-6} stroke={C.ink} strokeWidth={2.6} />
          <path d="M-24,20 Q0,-14 24,20 Z" fill={`${C.derivative}44`} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M-8,20 a8,8 0 0 0 16,0" fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}
