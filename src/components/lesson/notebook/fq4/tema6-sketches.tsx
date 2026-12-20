import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA6_FQ4_READY_SRCS = {
  surtidor: "/lesson/notebook/proporcionalidad-2eso/surtidor.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  camion: "/lesson/notebook/proporcionalidad-2eso/camion.png",
  fosil: "/lesson/notebook/atomo-fq3/fosil-datacion.png",
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
} as const;

export const TEMA6_FQ4_PENDING_SRCS = {
  botellaVinagre: "/lesson/notebook/carbono-fq4/botella-vinagre.png",
  avionQueroseno: "/lesson/notebook/carbono-fq4/avion-queroseno.png",
  heliceAdn: "/lesson/notebook/carbono-fq4/helice-adn.png",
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

/** Garabato de surtidor de combustible (reutiliza PNG de proporcionalidad-2eso). */
export function SurtidorSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_READY_SRCS.surtidor}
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
          <path d="M26,-24 l6,8" stroke={C.derivative} strokeWidth={3} strokeLinecap="round" />
          <line x1={-26} y1={34} x2={22} y2={34} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de coche en movimiento (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_READY_SRCS.coche}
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

/** Garabato de camión cisterna/carga (reutiliza PNG de proporcionalidad-2eso). */
export function CamionSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_READY_SRCS.camion}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-38} y={-18} width={48} height={36} rx={5} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={2.8} />
          <path d="M10,-8 h18 l10,12 v14 h-28 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <rect x={15} y={-4} width={14} height={10} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
          <circle cx={-22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        </g>
      }
    />
  );
}

/** Garabato de fósil antiguo (reutiliza PNG de atomo-fq3). */
export function FosilDatacionSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_READY_SRCS.fosil}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={30} fill="#faf6ec" stroke={C.ink} strokeWidth={2.8} />
          <path d="M0,0 c6,0 8,-8 0,-12 c-10,-4 -18,6 -16,16 c2,14 18,20 30,14 c14,-8 18,-26 8,-38" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={-18} y1={-4} x2={-8} y2={-2} stroke={C.muted} strokeWidth={2} />
          <line x1={8} y1={14} x2={16} y2={22} stroke={C.muted} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de átomo con órbitas (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_READY_SRCS.atomo}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <ellipse cx={0} cy={0} rx={36} ry={14} transform="rotate(30)" fill="none" stroke={C.curve} strokeWidth={2.4} />
          <ellipse cx={0} cy={0} rx={36} ry={14} transform="rotate(-30)" fill="none" stroke={C.tangent} strokeWidth={2.4} />
          <ellipse cx={0} cy={0} rx={36} ry={14} transform="rotate(90)" fill="none" stroke={C.muted} strokeWidth={2.2} />
          <circle cx={0} cy={0} r={8} fill={C.derivative} stroke={C.ink} strokeWidth={2.2} />
        </g>
      }
    />
  );
}

/** Garabato de botella de vinagre con reserva vectorial mientras se genera el PNG. */
export function BotellaVinagreSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_PENDING_SRCS.botellaVinagre}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-9} y={-40} width={18} height={9} rx={2} fill={C.derivative} stroke={C.ink} strokeWidth={2.4} />
          <path d="M-7,-31 v13 l-13,15 v38 c0,4 3,7 7,7 h26 c4,0 7,-3 7,-7 v-38 l-13,-15 v-13 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <path d="M-18,12 h36 v22 c0,3 -2,5 -5,5 h-26 c-3,0 -5,-2 -5,-5 z" fill={`${C.tangent}33`} />
          <rect x={-14} y={-1} width={28} height={22} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2} />
          <line x1={-9} y1={7} x2={9} y2={7} stroke={C.tangent} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-7} y1={14} x2={7} y2={14} stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de avión de pasajeros para ilustrar el queroseno (con reserva vectorial). */
export function AvionQuerosenoSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_PENDING_SRCS.avionQueroseno}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-36,4 h58 c10,0 16,-4 18,-8 c-4,-6 -12,-8 -20,-8 h-40 l-12,-14 h-8 l6,14 h-10 l-6,-7 h-4 l4,13 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M-6,-2 l-16,18 h10 l22,-18 z" fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <circle cx={-8} cy={-4} r={1.8} fill={C.ink} />
          <circle cx={2} cy={-4} r={1.8} fill={C.ink} />
          <circle cx={12} cy={-4} r={1.8} fill={C.ink} />
          <path d="M-46,10 h14" stroke={C.muted} strokeWidth={2} strokeDasharray="3 3" strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de doble hélice de ADN para polímeros naturales (con reserva vectorial). */
export function HeliceAdnSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA6_FQ4_PENDING_SRCS.heliceAdn}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-16,-38 c24,18 -8,38 16,56 c8,6 10,12 0,20" fill="none" stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
          <path d="M16,-38 c-24,18 8,38 -16,56 c-8,6 -10,12 0,20" fill="none" stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
          <line x1={-10} y1={-28} x2={10} y2={-28} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={-6} y1={-10} x2={6} y2={-10} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={-7} y1={8} x2={7} y2={8} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
          <line x1={-10} y1={26} x2={10} y2={26} stroke={C.tangent} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}
