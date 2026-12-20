import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA11_FQ4_READY_SRCS = {
  tazaCafe: "/lesson/notebook/sistemas-2eso/taza-cafe.png",
  casetaHuerto: "/lesson/notebook/algebra-2eso/caseta-huerto.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  surtidor: "/lesson/notebook/proporcionalidad-2eso/surtidor.png",
  autobus: "/lesson/notebook/proporcionalidad-2eso/autobus.png",
} as const;

export const TEMA11_FQ4_PENDING_SRCS = {
  hervidorAgua: "/lesson/notebook/calor-fq4/hervidor-agua.png",
  puenteJunta: "/lesson/notebook/calor-fq4/puente-junta.png",
  termometroMercurio: "/lesson/notebook/calor-fq4/termometro-mercurio.png",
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

/** Garabato de taza de café caliente (reutiliza PNG de sistemas-2eso). */
export function TazaCafeSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_READY_SRCS.tazaCafe}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-24,-10 h40 v26 c0,10 -8,18 -20,18 s-20,-8 -20,-18 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M16,-4 c12,0 14,18 0,20" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <path d="M-12,-20 q6,-8 0,-14 M4,-20 q6,-8 0,-14" fill="none" stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de caseta aislada (reutiliza PNG de algebra-2eso). */
export function CasetaHuertoSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_READY_SRCS.casetaHuerto}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-32,-4 L0,-30 L32,-4 V32 H-32 Z" fill="#faf6ec" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <rect x={-10} y={8} width={20} height={24} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de coche con motor térmico (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_READY_SRCS.coche}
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

/** Garabato de surtidor de combustible (reutiliza PNG de proporcionalidad-2eso). */
export function SurtidorSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_READY_SRCS.surtidor}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-22} y={-34} width={38} height={68} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={3} />
          <rect x={-15} y={-26} width={24} height={18} rx={3} fill={`${C.derivative}22`} stroke={C.ink} strokeWidth={2.2} />
          <path d="M16,-16 c12,0 14,12 12,26 c-1,10 -5,16 -12,16" fill="none" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de autobús (reutiliza PNG de proporcionalidad-2eso). */
export function AutobusSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_READY_SRCS.autobus}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-40} y={-20} width={80} height={38} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={-22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        </g>
      }
    />
  );
}

/** Garabato de hervidor eléctrico con vapor (con reserva vectorial). */
export function HervidorAguaSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_PENDING_SRCS.hervidorAgua}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-22,-14 h36 l4,44 h-44 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M14,-8 c12,0 14,22 2,26" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <path d="M-22,-14 l-10,6 l10,8" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M-8,-26 q5,-8 0,-12 M6,-26 q5,-8 0,-12" fill="none" stroke={C.curve} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de junta de dilatación de un puente (con reserva vectorial). */
export function PuenteJuntaSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_PENDING_SRCS.puenteJunta}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-42} y={-8} width={36} height={16} rx={2} fill="#e8dfd0" stroke={C.ink} strokeWidth={2.4} />
          <rect x={6} y={-8} width={36} height={16} rx={2} fill="#e8dfd0" stroke={C.ink} strokeWidth={2.4} />
          <line x1={-6} y1={-16} x2={-6} y2={16} stroke={C.derivative} strokeWidth={2} strokeDasharray="3 2" />
          <line x1={6} y1={-16} x2={6} y2={16} stroke={C.derivative} strokeWidth={2} strokeDasharray="3 2" />
        </g>
      }
    />
  );
}

/** Garabato de termómetro clásico (con reserva vectorial). */
export function TermometroMercurioSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ4_PENDING_SRCS.termometroMercurio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-38} width={14} height={54} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
          <rect x={-3} y={-14} width={6} height={32} fill={C.derivative} />
          <circle cx={0} cy={26} r={12} fill={C.derivative} stroke={C.ink} strokeWidth={2.6} />
          <line x1={9} y1={-24} x2={15} y2={-24} stroke={C.muted} strokeWidth={2} />
          <line x1={9} y1={-10} x2={15} y2={-10} stroke={C.muted} strokeWidth={2} />
          <line x1={9} y1={4} x2={15} y2={4} stroke={C.muted} strokeWidth={2} />
        </g>
      }
    />
  );
}
