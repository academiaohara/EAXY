import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA1_FQ1B_READY_SRCS = {
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
  fosil: "/lesson/notebook/atomo-fq3/fosil-datacion.png",
  salCristal: "/lesson/notebook/atomo-fq3/sal-cristal.png",
  reglaLapiz: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
  balon: "/lesson/notebook/proporcionalidad-2eso/balon.png",
} as const;

export const TEMA1_FQ1B_PENDING_SRCS = {
  laminaOro: "/lesson/notebook/atomo-fq1b/lamina-oro.png",
  prismaEspectro: "/lesson/notebook/atomo-fq1b/prisma-espectro.png",
  nubeOrbital: "/lesson/notebook/atomo-fq1b/nube-orbital.png",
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

/** Garabato de átomo orbital (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_READY_SRCS.atomo}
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

/** Garabato de fósil amonites para datación con carbono-14 (reutiliza PNG de atomo-fq3). */
export function FosilDatacionSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_READY_SRCS.fosil}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={34} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
          <path d="M0,0 c6,0 8,8 2,13 c-9,7 -21,1 -23,-10 c-2,-15 12,-27 27,-25 c18,3 28,21 22,38" fill="none" stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cristal cúbico de sal NaCl (reutiliza PNG de atomo-fq3). */
export function SalCristalSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_READY_SRCS.salCristal}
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
export function ReglaLapizSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_READY_SRCS.reglaLapiz}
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

/** Garabato de balón clásico (reutiliza PNG de proporcionalidad-2eso). */
export function BalonSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_READY_SRCS.balon}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={34} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
          <polygon points="0,-12 11,-4 7,10 -7,10 -11,-4" fill={C.ink} />
          <line x1={0} y1={-12} x2={0} y2={-33} stroke={C.ink} strokeWidth={2} />
          <line x1={11} y1={-4} x2={31} y2={-11} stroke={C.ink} strokeWidth={2} />
          <line x1={-11} y1={-4} x2={-31} y2={-11} stroke={C.ink} strokeWidth={2} />
          <line x1={7} y1={10} x2={20} y2={28} stroke={C.ink} strokeWidth={2} />
          <line x1={-7} y1={10} x2={-20} y2={28} stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de lámina de oro y emisor alfa de Rutherford (pendiente de PNG). */
export function LaminaOroSketch({ x, y, w = 62, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_PENDING_SRCS.laminaOro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-40} y={-14} width={20} height={28} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} />
          <circle cx={-30} cy={0} r={4} fill={C.curve} />
          <rect x={4} y={-34} width={9} height={68} rx={2} fill="#e8c85a" stroke={C.ink} strokeWidth={2.5} />
          <line x1={-20} y1={-6} x2={36} y2={-6} stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={-20} y1={6} x2={36} y2={6} stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M-20,0 L4,0 L-16,-22" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      }
    />
  );
}

/** Garabato de prisma de vidrio descomponiendo la luz en colores (pendiente de PNG). */
export function PrismaEspectroSketch({ x, y, w = 62, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_PENDING_SRCS.prismaEspectro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-44} y1={8} x2={-12} y2={-2} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
          <polygon points="0,-32 -28,28 28,28" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <line x1={11} y1={-4} x2={42} y2={-14} stroke="#e0453a" strokeWidth={2.5} strokeLinecap="round" />
          <line x1={14} y1={2} x2={44} y2={2} stroke="#5bb85b" strokeWidth={2.5} strokeLinecap="round" />
          <line x1={17} y1={8} x2={42} y2={18} stroke="#6a4fd0" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de nube de probabilidad cuántica con ejes (pendiente de PNG). */
export function NubeOrbitalSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA1_FQ1B_PENDING_SRCS.nubeOrbital}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-38} y1={0} x2={38} y2={0} stroke={C.muted} strokeWidth={1.6} strokeDasharray="3 3" />
          <line x1={0} y1={-38} x2={0} y2={38} stroke={C.muted} strokeWidth={1.6} strokeDasharray="3 3" />
          <ellipse cx={-16} cy={0} rx={20} ry={12} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2.4} />
          <ellipse cx={16} cy={0} rx={20} ry={12} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2.4} />
          {[
            [-20, -4],
            [-12, 5],
            [-24, 3],
            [14, -5],
            [22, 4],
            [18, 0],
          ].map(([dx, dy], i) => (
            <circle key={i} cx={dx} cy={dy} r={1.8} fill={C.ink} />
          ))}
          <circle cx={0} cy={0} r={3.5} fill={C.derivative} />
        </g>
      }
    />
  );
}
