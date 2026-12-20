import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA12_FQ1B_READY_SRCS = {
  tierra: "/lesson/notebook/trabajo-cientifico-fq3/tierra.png",
  cronometro: "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png",
  regla: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
  pesa: "/lesson/notebook/ecuaciones-2eso/pesa.png",
} as const;

export const TEMA12_FQ1B_PENDING_SRCS = {
  solOrbita: "/lesson/notebook/gravitacion-fq1b/sol-orbita.png",
  sateliteEspacial: "/lesson/notebook/gravitacion-fq1b/satelite-espacial.png",
  coheteEscape: "/lesson/notebook/gravitacion-fq1b/cohete-escape.png",
  lunaCrateres: "/lesson/notebook/gravitacion-fq1b/luna-crateres.png",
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

/** Garabato del planeta Tierra (reutiliza PNG de trabajo-cientifico-fq3). */
export function TierraGravitacionSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_READY_SRCS.tierra}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={32} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.5} />
          <path d="M-14,-18 c8,6 12,14 6,22 c-6,6 -2,14 6,20" fill="none" stroke={C.tangent} strokeWidth={3.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cronómetro para periodos orbitales (reutiliza PNG de trabajo-cientifico-fq3). */
export function CronometroGravitacionSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_READY_SRCS.cronometro}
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

/** Garabato de regla para distancias radiales (reutiliza PNG de trabajo-cientifico-fq3). */
export function ReglaOrbitaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_READY_SRCS.regla}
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

/** Garabato de pesa para masa puntual m (reutiliza PNG de ecuaciones-2eso). */
export function PesaMasaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_READY_SRCS.pesa}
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

/** Garabato del Sol con rayos suaves en el foco orbital (pendiente de PNG). */
export function SolOrbitaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_PENDING_SRCS.solOrbita}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={24} fill={`${C.secant}88`} stroke={C.ink} strokeWidth={2.4} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const t = (deg * Math.PI) / 180;
            return <line key={deg} x1={r2(30 * Math.cos(t))} y1={r2(30 * Math.sin(t))} x2={r2(38 * Math.cos(t))} y2={r2(38 * Math.sin(t))} stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />;
          })}
        </g>
      }
    />
  );
}

/** Garabato de satélite artificial con paneles solares (pendiente de PNG). */
export function SateliteEspacialSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_PENDING_SRCS.sateliteEspacial}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-36} y={-10} width={22} height={20} rx={2} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2} />
          <rect x={-10} y={-12} width={20} height={24} rx={3} fill="#efe6d2" stroke={C.ink} strokeWidth={2.2} />
          <rect x={14} y={-10} width={22} height={20} rx={2} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de cohete espacial para velocidad de escape (pendiente de PNG). */
export function CoheteEscapeSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_PENDING_SRCS.coheteEscape}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M0,-32 C12,-14 14,6 10,20 H-10 C-14,6 -12,-14 0,-32 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2.3} strokeLinejoin="round" />
          <circle cx={0} cy={-6} r={5} fill={`${C.curve}55`} stroke={C.ink} strokeWidth={1.6} />
          <path d="M-10,12 L-18,24 H-8 M10,12 L18,24 H8" fill={`${C.derivative}44`} stroke={C.ink} strokeWidth={2} />
        </g>
      }
    />
  );
}

/** Garabato de la Luna con cráteres (pendiente de PNG). */
export function LunaCrateresSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ1B_PENDING_SRCS.lunaCrateres}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={24} fill="#efe6d2" stroke={C.ink} strokeWidth={2.3} />
          <circle cx={-7} cy={-6} r={5} fill="none" stroke={C.muted} strokeWidth={1.6} />
          <circle cx={8} cy={6} r={4} fill="none" stroke={C.muted} strokeWidth={1.6} />
          <circle cx={-3} cy={11} r={3} fill="none" stroke={C.muted} strokeWidth={1.4} />
        </g>
      }
    />
  );
}
