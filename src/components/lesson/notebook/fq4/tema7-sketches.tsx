import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA7_FQ4_READY_SRCS = {
  persona: "/lesson/notebook/trabajo-cientifico-fq3/persona.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  cronometro: "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png",
  pelota: "/lesson/notebook/proporcionalidad-2eso/pelota.png",
  autobus: "/lesson/notebook/proporcionalidad-2eso/autobus.png",
} as const;

export const TEMA7_FQ4_PENDING_SRCS = {
  tiovivoCarrusel: "/lesson/notebook/cinematica-fq4/tiovivo-carrusel.png",
  conoTrafico: "/lesson/notebook/cinematica-fq4/cono-trafico.png",
  balconEdificio: "/lesson/notebook/cinematica-fq4/balcon-edificio.png",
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

/** Garabato de persona caminando (reutiliza PNG de trabajo-cientifico-fq3). */
export function PersonaSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_READY_SRCS.persona}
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

/** Garabato de coche en movimiento (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_READY_SRCS.coche}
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
          <line x1={-46} y1={4} x2={-34} y2={4} stroke={C.muted} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={-48} y1={12} x2={-38} y2={12} stroke={C.muted} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cronómetro escolar (reutiliza PNG de trabajo-cientifico-fq3). */
export function CronometroSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_READY_SRCS.cronometro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-40} width={14} height={8} rx={2} fill={C.ink} />
          <line x1={18} y1={-32} x2={25} y2={-39} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
          <circle cx={0} cy={4} r={32} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={0} cy={4} r={24} fill="#faf6ec" stroke={C.muted} strokeWidth={1.5} strokeDasharray="3 4" />
          <line x1={0} y1={4} x2={0} y2={-16} stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={0} y1={4} x2={15} y2={12} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={0} cy={4} r={3} fill={C.ink} />
        </g>
      }
    />
  );
}

/** Garabato de pelota (reutiliza PNG de proporcionalidad-2eso). */
export function PelotaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_READY_SRCS.pelota}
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
          <line x1={-30} y1={0} x2={30} y2={0} stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de autobús (reutiliza PNG de proporcionalidad-2eso). */
export function AutobusSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_READY_SRCS.autobus}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-40} y={-20} width={80} height={38} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <rect x={-32} y={-12} width={16} height={14} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
          <rect x={-10} y={-12} width={16} height={14} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
          <rect x={12} y={-12} width={20} height={14} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
          <circle cx={-22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        </g>
      }
    />
  );
}

/** Garabato de tiovivo / carrusel visto en alzado para MCU (con reserva vectorial). */
export function TiovivoCarruselSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_PENDING_SRCS.tiovivoCarrusel}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M0,-38 L-34,-12 H34 Z" fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <line x1={0} y1={-42} x2={0} y2={26} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={-22} y1={-12} x2={-22} y2={24} stroke={C.curve} strokeWidth={2.4} />
          <line x1={22} y1={-12} x2={22} y2={24} stroke={C.tangent} strokeWidth={2.4} />
          <rect x={-36} y={24} width={72} height={10} rx={4} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
          <circle cx={-22} cy={8} r={5} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
          <circle cx={22} cy={8} r={5} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de cono de tráfico para seguridad vial (con reserva vectorial). */
export function ConoTraficoSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_PENDING_SRCS.conoTrafico}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-22,28 L-8,-32 H8 L22,28 Z" fill={`${C.derivative}55`} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M-13,-8 H13 L16,6 H-16 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
          <rect x={-30} y={28} width={60} height={8} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
        </g>
      }
    />
  );
}

/** Garabato de balcón de edificio para tiro vertical (con reserva vectorial). */
export function BalconEdificioSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA7_FQ4_PENDING_SRCS.balconEdificio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-10} y={-38} width={44} height={74} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
          <rect x={4} y={-24} width={16} height={20} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
          <path d="M-36,-4 h26 v20 h-26 z" fill="none" stroke={C.ink} strokeWidth={2.4} />
          <line x1={-27} y1={-4} x2={-27} y2={16} stroke={C.ink} strokeWidth={2} />
          <line x1={-18} y1={-4} x2={-18} y2={16} stroke={C.ink} strokeWidth={2} />
          <rect x={-38} y={16} width={30} height={7} rx={2} fill={C.ink} />
        </g>
      }
    />
  );
}
