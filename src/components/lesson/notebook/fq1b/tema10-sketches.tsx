import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA10_FQ1B_READY_SRCS = {
  persona: "/lesson/notebook/trabajo-cientifico-fq3/persona.png",
  balanza: "/lesson/notebook/algebra-2eso/balanza-pesas.png",
  caja: "/lesson/notebook/algebra-2eso/caja-taller.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  camion: "/lesson/notebook/proporcionalidad-2eso/camion.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
} as const;

export const TEMA10_FQ1B_PENDING_SRCS = {
  ascensorCabina: "/lesson/notebook/dinamica-fq1b/ascensor-cabina.png",
  muelleEspiral: "/lesson/notebook/dinamica-fq1b/muelle-espiral.png",
  cuboAgua: "/lesson/notebook/dinamica-fq1b/cubo-agua.png",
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

/** Garabato de persona sobre la báscula del ascensor (reutiliza PNG de trabajo-cientifico-fq3). */
export function PersonaAscensorSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_READY_SRCS.persona}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-24} r={10} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <line x1={0} y1={-14} x2={0} y2={14} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={-14} y1={-2} x2={14} y2={-2} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={0} y1={14} x2={-11} y2={34} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <line x1={0} y1={14} x2={11} y2={34} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de balanza para equilibrio y momentos (reutiliza PNG de algebra-2eso). */
export function BalanzaEquilibrioSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_READY_SRCS.balanza}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-32} y1={-12} x2={32} y2={-12} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={0} y1={-22} x2={0} y2={26} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <path d="M-16,26 h32" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de caja para rozamiento en superficie (reutiliza PNG de algebra-2eso). */
export function CajaTallerSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_READY_SRCS.caja}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-26} y={-20} width={52} height={40} rx={4} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={2.4} />
          <line x1={-26} y1={-4} x2={26} y2={-4} stroke={C.ink} strokeWidth={1.8} />
        </g>
      }
    />
  );
}

/** Garabato de pesa para cargas colgantes y poleas (reutiliza PNG de ecuaciones-2eso). */
export function PesaDinamicaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_READY_SRCS.pesa}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={-24} r={7} fill="none" stroke={C.ink} strokeWidth={2.5} />
          <polygon points="-16,-14 16,-14 26,28 -26,28" fill={`${C.secant}36`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      }
    />
  );
}

/** Garabato de camión para momento lineal p = m·v (reutiliza PNG de proporcionalidad-2eso). */
export function CamionMomentoSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_READY_SRCS.camion}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-36} y={-20} width={46} height={34} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <path d="M10,-8 h18 l8,12 v10 h-26 z" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
          <circle cx={-20} cy={20} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <circle cx={20} cy={20} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        </g>
      }
    />
  );
}

/** Garabato de coche para impulso y airbag (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheImpulsoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_READY_SRCS.coche}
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

/** Garabato de cabina de ascensor con cable (pendiente de PNG). */
export function AscensorCabinaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_PENDING_SRCS.ascensorCabina}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={0} y1={-36} x2={0} y2={-18} stroke={C.ink} strokeWidth={2.4} />
          <rect x={-22} y={-18} width={44} height={48} rx={5} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
          <line x1={0} y1={-18} x2={0} y2={30} stroke={C.muted} strokeWidth={1.6} />
        </g>
      }
    />
  );
}

/** Garabato de muelle helicoidal (pendiente de PNG). */
export function MuelleEspiralSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_PENDING_SRCS.muelleEspiral}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polyline points="0,-34 0,-24 -14,-16 14,-8 -14,0 14,8 -14,16 0,24 0,34" fill="none" stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      }
    />
  );
}

/** Garabato de cubo con asa y agua (pendiente de PNG). */
export function CuboAguaSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA10_FQ1B_PENDING_SRCS.cuboAgua}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-20,-6 a20,20 0 0,1 40,0" fill="none" stroke={C.muted} strokeWidth={2.2} />
          <polygon points="-22,-6 22,-6 16,28 -16,28" fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        </g>
      }
    />
  );
}
