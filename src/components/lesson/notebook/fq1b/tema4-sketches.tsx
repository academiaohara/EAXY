import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA4_FQ1B_READY_SRCS = {
  balanza: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  salCristal: "/lesson/notebook/atomo-fq3/sal-cristal.png",
  tazaCafe: "/lesson/notebook/sistemas-2eso/taza-cafe.png",
  etiqueta: "/lesson/notebook/proporcionalidad-2eso/etiqueta-rebaja.png",
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
} as const;

export const TEMA4_FQ1B_PENDING_SRCS = {
  matrazAcido: "/lesson/notebook/formulacion-fq1b/matraz-acido.png",
  clavoOxido: "/lesson/notebook/formulacion-fq1b/clavo-oxido.png",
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
      src={TEMA4_FQ1B_READY_SRCS.balanza}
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
      src={TEMA4_FQ1B_READY_SRCS.salCristal}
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

/** Garabato de taza humeante (reutiliza PNG de sistemas-2eso). */
export function TazaCafeSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA4_FQ1B_READY_SRCS.tazaCafe}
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

/** Garabato de etiqueta para nomenclatura (reutiliza PNG de proporcionalidad-2eso). */
export function EtiquetaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA4_FQ1B_READY_SRCS.etiqueta}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-28,-14 14,-14 32,0 14,14 -28,14" fill="#fffef7" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <circle cx={-16} cy={0} r={4} fill={C.secant} />
          <line x1={-4} y1={-4} x2={16} y2={-4} stroke={C.muted} strokeWidth={2} />
          <line x1={-4} y1={5} x2={12} y2={5} stroke={C.muted} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de átomo orbital (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA4_FQ1B_READY_SRCS.atomo}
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

/** Garabato de matraz Erlenmeyer con disolución ácida (pendiente de PNG). */
export function MatrazAcidoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA4_FQ1B_PENDING_SRCS.matrazAcido}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-8,-32 h16 v18 l20,38 c2,4 -1,8 -6,8 h-44 c-5,0 -8,-4 -6,-8 l20,-38 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
          <path d="M-21,10 h42 l5,12 h-52 z" fill={`${C.derivative}2c`} stroke="none" />
          <circle cx={-6} cy={14} r={2.5} fill={C.derivative} />
          <circle cx={8} cy={8} r={2.2} fill={C.derivative} />
          <line x1={-12} y1={-32} x2={12} y2={-32} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Vaso con bicarbonato efervescente. */
export function BicarbonatoVasoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <g transform={`${scaledCenter(x, y, w, h)} rotate(${rotate})`} opacity={opacity}>
      <path d="M-25 -28 L-20 27 Q-20 33 -14 33 H14 Q20 33 20 27 L25 -28" fill="#fffef7" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M-21 -4 Q-11 -9 0 -4 T21 -4 L17 27 Q17 30 13 30 H-13 Q-17 30 -17 27Z" fill="#bce5ef" />
      {[[4,14,4], [-9,6,3], [8,-6,5], [-5,-16,4], [4,-30,3]].map(([cx,cy,r]) => (
        <circle key={cy} cx={cx} cy={cy} r={r} fill="white" stroke={C.curve} strokeWidth={1.8} />
      ))}
    </g>
  );
}

/** Garabato de clavo de hierro con manchas de óxido (pendiente de PNG). */
export function ClavoOxidoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA4_FQ1B_PENDING_SRCS.clavoOxido}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-28} y1={-14} x2={-14} y2={-28} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
          <path d="M-20,-20 L24,24" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
          <circle cx={2} cy={2} r={5} fill={`${C.curve}55`} />
          <circle cx={12} cy={12} r={4} fill={`${C.curve}55`} />
        </g>
      }
    />
  );
}
