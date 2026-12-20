import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA3_FQ1B_READY_SRCS = {
  salCristal: "/lesson/notebook/atomo-fq3/sal-cristal.png",
  reglaLapiz: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
  tazaCafe: "/lesson/notebook/sistemas-2eso/taza-cafe.png",
  globoHelio: "/lesson/notebook/atomo-fq3/globo-helio.png",
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
} as const;

export const TEMA3_FQ1B_PENDING_SRCS = {
  gotaAgua: "/lesson/notebook/enlace-fq1b/gota-agua.png",
  cubitoHielo: "/lesson/notebook/enlace-fq1b/cubito-hielo.png",
  chipSilicio: "/lesson/notebook/enlace-fq1b/chip-silicio.png",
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

/** Garabato de cristal cúbico de sal NaCl (reutiliza PNG de atomo-fq3). */
export function SalCristalSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_READY_SRCS.salCristal}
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
      src={TEMA3_FQ1B_READY_SRCS.reglaLapiz}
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

/** Garabato de taza de café humeante para cambio de estado líquido-vapor (reutiliza PNG de sistemas-2eso). */
export function TazaCafeSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_READY_SRCS.tazaCafe}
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
          <path d="M-10,-16 c-3,-6 3,-10 0,-16 M6,-16 c-3,-6 3,-10 0,-16" fill="none" stroke={C.secant} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de globo con helio para gas apolar (reutiliza PNG de atomo-fq3). */
export function GloboHelioSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_READY_SRCS.globoHelio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <ellipse cx={0} cy={-10} rx={24} ry={28} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={2.5} />
          <path d="M0,18 c-4,8 4,14 0,24" fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de átomo orbital (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_READY_SRCS.atomo}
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

/** Garabato de gota de agua polar (pendiente de PNG). */
export function GotaAguaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_PENDING_SRCS.gotaAgua}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M0,-34 c18,22 26,34 26,48 a26,26 0 0,1 -52,0 c0,-14 8,-26 26,-48 z" fill={`${C.derivative}24`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M-12,14 a12,12 0 0,0 10,12" fill="none" stroke="#fffef7" strokeWidth={2.5} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cubito de hielo flotando en agua por enlaces de H (pendiente de PNG). */
export function CubitoHieloSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_PENDING_SRCS.cubitoHielo}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-22,-6 8,-6 8,20 -22,20" fill="#e6f4f8" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <polygon points="-22,-6 -8,-20 22,-20 8,-6" fill="#fffef7" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <polygon points="8,-6 22,-20 22,6 8,20" fill="#cbe5ef" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M-36,22 q12,-6 24,0 t24,0 t24,0" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de chip semiconductor de silicio con patillas metálicas (pendiente de PNG). */
export function ChipSilicioSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA3_FQ1B_PENDING_SRCS.chipSilicio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          {[-16, 0, 16].map((p) => (
            <g key={p}>
              <line x1={p} y1={-32} x2={p} y2={32} stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
              <line x1={-32} y1={p} x2={32} y2={p} stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
            </g>
          ))}
          <rect x={-22} y={-22} width={44} height={44} rx={5} fill="#2b303a" stroke={C.ink} strokeWidth={2.6} />
          <rect x={-12} y={-12} width={24} height={24} rx={2} fill="#464f5e" stroke="#fffef7" strokeWidth={1.2} />
        </g>
      }
    />
  );
}
