import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA9_FQ1B_READY_SRCS = {
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  cronometro: "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png",
  pelota: "/lesson/notebook/proporcionalidad-2eso/pelota.png",
  persona: "/lesson/notebook/trabajo-cientifico-fq3/persona.png",
  autobus: "/lesson/notebook/proporcionalidad-2eso/autobus.png",
  regla: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
} as const;

export const TEMA9_FQ1B_PENDING_SRCS = {
  barcaRio: "/lesson/notebook/cinematica-fq1b/barca-rio.png",
  muelaDisco: "/lesson/notebook/cinematica-fq1b/muela-disco.png",
  motoArranque: "/lesson/notebook/cinematica-fq1b/moto-arranque.png",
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

/** Garabato de coche en curva y frenada (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheCurvaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_READY_SRCS.coche}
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

/** Garabato de cronómetro para gráficas respecto al tiempo (reutiliza PNG de trabajo-cientifico-fq3). */
export function CronometroCinematicaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_READY_SRCS.cronometro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={4} r={26} fill="#fffef7" stroke={C.ink} strokeWidth={2.5} />
          <line x1={0} y1={-22} x2={0} y2={-30} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <line x1={0} y1={4} x2={13} y2={-9} stroke={C.curve} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de pelota para caída libre y tiro parabólico (reutiliza PNG de proporcionalidad-2eso). */
export function PelotaTiroSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_READY_SRCS.pelota}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={26} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.5} />
          <path d="M-18,-14 c10,12 10,18 0,28 M18,-14 c-10,12 -10,18 0,28" fill="none" stroke={C.ink} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de persona caminando en un tren en marcha (reutiliza PNG de trabajo-cientifico-fq3). */
export function PersonaTrenSketch({ x, y, w = 40, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_READY_SRCS.persona}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-22} r={9} fill="#fffef7" stroke={C.derivative} strokeWidth={2.4} />
          <line x1={0} y1={-13} x2={0} y2={12} stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={-12} y1={-2} x2={12} y2={4} stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={0} y1={12} x2={-10} y2={30} stroke={C.derivative} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={0} y1={12} x2={10} y2={30} stroke={C.derivative} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de vehículo en movimiento como sistema de referencia (reutiliza PNG de proporcionalidad-2eso). */
export function VehiculoMarcoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_READY_SRCS.autobus}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-36} y={-20} width={72} height={36} rx={6} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.4} />
          <circle cx={-20} cy={20} r={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
          <circle cx={20} cy={20} r={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de regla y lápiz para ejes y vectores de posición (reutiliza PNG de trabajo-cientifico-fq3). */
export function ReglaEjesSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_READY_SRCS.regla}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-28} y={-8} width={56} height={16} rx={2} transform="rotate(-25)" fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de barca cruzando un río (pendiente de PNG). */
export function BarcaRioSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_PENDING_SRCS.barcaRio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-28,6 L-18,22 H18 L28,6 Z" fill="#efe6d2" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <line x1={0} y1={6} x2={0} y2={-22} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <polygon points="0,-20 22,-8 0,-2" fill={`${C.tangent}44`} stroke={C.ink} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de muela o disco giratorio (pendiente de PNG). */
export function MuelaDiscoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_PENDING_SRCS.muelaDisco}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={28} fill="#efe6d2" stroke={C.ink} strokeWidth={2.4} />
          <circle cx={0} cy={0} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
          <path d="M-16,-16 A22,22 0 0 1 16,-16" fill="none" stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de moto en aceleración MRUA (pendiente de PNG). */
export function MotoArranqueSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA9_FQ1B_PENDING_SRCS.motoArranque}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={-20} cy={14} r={10} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <circle cx={20} cy={14} r={10} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <path d="M-20,14 L-4,-6 H14 L20,14 M2,-6 L10,-16" fill="none" stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      }
    />
  );
}
