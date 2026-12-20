import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA7_FQ1B_READY_SRCS = {
  balanza: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  tierra: "/lesson/notebook/trabajo-cientifico-fq3/tierra.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  tazaCafe: "/lesson/notebook/sistemas-2eso/taza-cafe.png",
} as const;

export const TEMA7_FQ1B_PENDING_SRCS = {
  pilaDaniell: "/lesson/notebook/reacciones-fq1b/pila-daniell.png",
  buretaValoracion: "/lesson/notebook/reacciones-fq1b/bureta-valoracion.png",
  chimeneaIndustria: "/lesson/notebook/reacciones-fq1b/chimenea-industria.png",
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
export function BalanzaPesasSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_READY_SRCS.balanza}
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

/** Garabato de coche para emisiones y catalizadores (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_READY_SRCS.coche}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-36,8 l8,-16 h32 l12,14 h14 c4,0 6,4 6,10 v8 h-72 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <circle cx={-18} cy={24} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
          <circle cx={18} cy={24} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
        </g>
      }
    />
  );
}

/** Garabato de la Tierra para economía atómica y química verde (reutiliza PNG de trabajo-cientifico-fq3). */
export function TierraSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_READY_SRCS.tierra}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={32} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.6} />
          <path d="M-14,-18 c8,6 12,14 6,22 c-6,6 -2,14 6,20" fill="none" stroke={C.tangent} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de pesa para masa real frente a teórica (reutiliza PNG de ecuaciones-2eso). */
export function PesaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_READY_SRCS.pesa}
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

/** Garabato de taza ácida cotidiana (reutiliza PNG de sistemas-2eso). */
export function TazaCafeSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_READY_SRCS.tazaCafe}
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

/** Garabato de pila galvánica con cable y puente salino (pendiente de PNG). */
export function PilaDaniellSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_PENDING_SRCS.pilaDaniell}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-36} y={-8} width={28} height={36} rx={3} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.2} />
          <rect x={8} y={-8} width={28} height={36} rx={3} fill={`${C.derivative}22`} stroke={C.ink} strokeWidth={2.2} />
          <path d="M-22,-18 V-32 H22 V-18" fill="none" stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
          <rect x={-25} y={-20} width={6} height={32} fill={C.curve} />
          <rect x={19} y={-20} width={6} height={32} fill={C.derivative} />
        </g>
      }
    />
  );
}

/** Garabato de bureta graduada para valoraciones ácido-base (pendiente de PNG). */
export function BuretaValoracionSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_PENDING_SRCS.buretaValoracion}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-36} width={14} height={54} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
          <rect x={-5} y={-14} width={10} height={30} fill={`${C.derivative}33`} />
          <line x1={-12} y1={14} x2={12} y2={14} stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
          <path d="M0,18 L0,28" stroke={C.ink} strokeWidth={2} />
          <circle cx={0} cy={35} r={3} fill={C.derivative} />
        </g>
      }
    />
  );
}

/** Garabato de chimenea industrial para emisiones y síntesis (pendiente de PNG). */
export function ChimeneaIndustriaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ1B_PENDING_SRCS.chimeneaIndustria}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-24,32 -14,-14 10,-14 20,32" fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M-2,-20 c-6,-6 0,-14 8,-14 c8,0 14,6 10,14" fill="none" stroke={C.muted} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}
