import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA11_FQ1B_READY_SRCS = {
  caja: "/lesson/notebook/algebra-2eso/caja-taller.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  pelota: "/lesson/notebook/proporcionalidad-2eso/pelota.png",
  cronometro: "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
  regla: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
} as const;

export const TEMA11_FQ1B_PENDING_SRCS = {
  montanaRusa: "/lesson/notebook/energia-fq1b/montana-rusa.png",
  gruaPotencia: "/lesson/notebook/energia-fq1b/grua-potencia.png",
  muelleComprimido: "/lesson/notebook/energia-fq1b/muelle-comprimido.png",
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

/** Garabato de caja o baúl para trabajo mecánico (reutiliza PNG de algebra-2eso). */
export function CajaTrabajoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_READY_SRCS.caja}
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

/** Garabato de coche para energía cinética y frenado (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheEnergiaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_READY_SRCS.coche}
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

/** Garabato de pelota para lanzador vertical y conservación energética (reutiliza PNG de proporcionalidad-2eso). */
export function PelotaEnergiaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_READY_SRCS.pelota}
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

/** Garabato de cronómetro para potencia y tiempo (reutiliza PNG de trabajo-cientifico-fq3). */
export function CronometroPotenciaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_READY_SRCS.cronometro}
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

/** Garabato de pesa para trabajo útil y energía potencial (reutiliza PNG de ecuaciones-2eso). */
export function PesaEnergiaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_READY_SRCS.pesa}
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

/** Garabato de regla para altura y desplazamiento (reutiliza PNG de trabajo-cientifico-fq3). */
export function ReglaAlturaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_READY_SRCS.regla}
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

/** Garabato de rizo de montaña rusa (pendiente de PNG). */
export function MontanaRusaSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_PENDING_SRCS.montanaRusa}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-36,22 H36 M-8,22 A18,18 0 1,1 8,22" fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
          <circle cx={-26} cy={14} r={6} fill={C.point} stroke={C.ink} strokeWidth={1.6} />
        </g>
      }
    />
  );
}

/** Garabato de grúa o montacargas eléctrico (pendiente de PNG). */
export function GruaPotenciaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_PENDING_SRCS.gruaPotencia}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <line x1={-18} y1={-32} x2={-18} y2={28} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={-24} y1={-26} x2={26} y2={-26} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={14} y1={-26} x2={14} y2={4} stroke={C.muted} strokeWidth={2} />
          <rect x={4} y={4} width={20} height={18} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de muelle comprimido (pendiente de PNG). */
export function MuelleComprimidoSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA11_FQ1B_PENDING_SRCS.muelleComprimido}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <polyline points="0,-30 0,-22 -14,-14 14,-7 -14,0 14,7 -14,14 0,22 0,30" fill="none" stroke={C.derivative} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      }
    />
  );
}
