import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA8_FQ1B_READY_SRCS = {
  atomo: "/lesson/notebook/trabajo-cientifico-fq3/atomo.png",
  surtidor: "/lesson/notebook/proporcionalidad-2eso/surtidor.png",
  etiqueta: "/lesson/notebook/proporcionalidad-2eso/etiqueta-rebaja.png",
  arbol: "/lesson/notebook/ecuaciones-2eso/arbol-finca.png",
  tazaCafe: "/lesson/notebook/sistemas-2eso/taza-cafe.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
} as const;

export const TEMA8_FQ1B_PENDING_SRCS = {
  bencenoAnillo: "/lesson/notebook/organica-fq1b/benceno-anillo.png",
  termometroEbullicion: "/lesson/notebook/organica-fq1b/termometro-ebullicion.png",
  capaOzono: "/lesson/notebook/organica-fq1b/capa-ozono.png",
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

/** Garabato de átomo de carbono e hibridación (reutiliza PNG de trabajo-cientifico-fq3). */
export function AtomoCarbonoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_READY_SRCS.atomo}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <ellipse cx={0} cy={0} rx={34} ry={13} transform="rotate(30)" fill="none" stroke={C.curve} strokeWidth={2.2} />
          <ellipse cx={0} cy={0} rx={34} ry={13} transform="rotate(-30)" fill="none" stroke={C.derivative} strokeWidth={2.2} />
          <circle cx={0} cy={0} r={7} fill={C.ink} />
        </g>
      }
    />
  );
}

/** Garabato de surtidor de hidrocarburos (reutiliza PNG de proporcionalidad-2eso). */
export function SurtidorHidrocarburoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_READY_SRCS.surtidor}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-18} y={-28} width={32} height={56} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <rect x={-11} y={-20} width={18} height={14} rx={2} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={1.8} />
          <path d="M14,-10 c12,0 14,16 6,28 c-3,4 -6,10 -6,10" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de etiqueta para nomenclatura IUPAC (reutiliza PNG de proporcionalidad-2eso). */
export function EtiquetaNombreSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_READY_SRCS.etiqueta}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points="-28,-14 14,-14 30,0 14,14 -28,14" fill="#fffef7" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <circle cx={14} cy={0} r={4} fill="none" stroke={C.derivative} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato vegetal para esencias, alcoholes y ácidos orgánicos (reutiliza PNG de ecuaciones-2eso). */
export function ArbolOrganicoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_READY_SRCS.arbol}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={0} y1={4} x2={0} y2={30} stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
          <circle cx={0} cy={-10} r={22} fill={`${C.tangent}2e`} stroke={C.ink} strokeWidth={2.4} />
        </g>
      }
    />
  );
}

/** Garabato de taza con cafeína y aminas cotidianas (reutiliza PNG de sistemas-2eso). */
export function TazaCafeinaSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_READY_SRCS.tazaCafe}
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

/** Garabato de coche para combustión de alcanos (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheCombustionSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_READY_SRCS.coche}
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

/** Garabato de anillo aromático del benceno (pendiente de PNG). */
export function BencenoAnilloSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    return `${r2(30 * Math.cos(a))},${r2(30 * Math.sin(a))}`;
  }).join(" ");
  return (
    <Sketch
      src={TEMA8_FQ1B_PENDING_SRCS.bencenoAnillo}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polygon points={hex} fill={`${C.derivative}18`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <circle cx={0} cy={0} r={17} fill="none" stroke={C.derivative} strokeWidth={2.2} strokeDasharray="4 3" />
        </g>
      }
    />
  );
}

/** Garabato de termómetro para puntos de ebullición orgánicos (pendiente de PNG). */
export function TermometroEbullicionSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_PENDING_SRCS.termometroEbullicion}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-34} width={14} height={46} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <circle cx={0} cy={22} r={12} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2.4} />
          <line x1={0} y1={-12} x2={0} y2={20} stroke={C.curve} strokeWidth={4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de capa de ozono frente a CFC halogenados (pendiente de PNG). */
export function CapaOzonoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA8_FQ1B_PENDING_SRCS.capaOzono}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-34,18 a36,36 0 0,1 68,0" fill={`${C.tangent}22`} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <path d="M-40,-4 a44,44 0 0,1 80,0" fill="none" stroke={C.curve} strokeWidth={2.6} strokeDasharray="5 3" strokeLinecap="round" />
        </g>
      }
    />
  );
}
