import { C } from "../kit";
import { Sketch } from "../primitives";

export const TEMA12_FQ4_READY_SRCS = {
  tierra: "/lesson/notebook/trabajo-cientifico-fq3/tierra.png",
  cronometro: "/lesson/notebook/trabajo-cientifico-fq3/cronometro.png",
  reglaLapiz: "/lesson/notebook/trabajo-cientifico-fq3/regla-lapiz.png",
  coche: "/lesson/notebook/trabajo-cientifico-fq3/coche-velocidad.png",
  casetaHuerto: "/lesson/notebook/algebra-2eso/caseta-huerto.png",
} as const;

export const TEMA12_FQ4_PENDING_SRCS = {
  antenaRadio: "/lesson/notebook/ondas-fq4/antena-radio.png",
  barcoSonar: "/lesson/notebook/ondas-fq4/barco-sonar.png",
  altavozOnda: "/lesson/notebook/ondas-fq4/altavoz-onda.png",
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

/** Garabato de la Tierra (reutiliza PNG de trabajo-cientifico-fq3). */
export function TierraSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_READY_SRCS.tierra}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <circle cx={0} cy={0} r={34} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.8} />
          <path d="M-16,-20 c10,6 14,14 6,22 c-6,6 -2,16 6,22" fill="none" stroke={C.tangent} strokeWidth={4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de cronómetro escolar (reutiliza PNG de trabajo-cientifico-fq3). */
export function CronometroSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_READY_SRCS.cronometro}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <rect x={-7} y={-40} width={14} height={8} rx={2} fill={C.ink} />
          <circle cx={0} cy={4} r={32} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <line x1={0} y1={4} x2={0} y2={-16} stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={0} y1={4} x2={14} y2={12} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de regla y lápiz (reutiliza PNG de trabajo-cientifico-fq3). */
export function ReglaLapizSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_READY_SRCS.reglaLapiz}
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

/** Garabato de coche en tráfico (reutiliza PNG de trabajo-cientifico-fq3). */
export function CocheVelocidadSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_READY_SRCS.coche}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-38,8 l8,-16 h34 l14,14 h14 c4,0 6,4 6,10 v8 h-76 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <circle cx={-20} cy={24} r={9} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
          <circle cx={20} cy={24} r={9} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        </g>
      }
    />
  );
}

/** Garabato de casa / caseta vecina (reutiliza PNG de algebra-2eso). */
export function CasetaHuertoSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_READY_SRCS.casetaHuerto}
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

/** Garabato de torre emisora de radio (con reserva vectorial). */
export function AntenaRadioSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_PENDING_SRCS.antenaRadio}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-18,36 L0,-28 L18,36 M-12,14 H12 M-7,-4 H7" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={0} cy={-30} r={4} fill={C.derivative} />
          <path d="M12,-38 a14,14 0 0 1 0,18 M20,-42 a22,22 0 0 1 0,26" fill="none" stroke={C.curve} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de barco con sonar marino (con reserva vectorial). */
export function BarcoSonarSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_PENDING_SRCS.barcoSonar}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-36,4 H36 L26,20 H-26 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
          <rect x={-12} y={-14} width={24} height={18} rx={3} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.4} />
          <path d="M-14,30 a16,16 0 0 0 28,0 M-22,38 a26,26 0 0 0 44,0" fill="none" stroke={C.secant} strokeWidth={2.2} strokeLinecap="round" />
        </g>
      }
    />
  );
}

/** Garabato de altavoz emitiendo ondas sonoras (con reserva vectorial). */
export function AltavozOndaSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <Sketch
      src={TEMA12_FQ4_PENDING_SRCS.altavozOnda}
      x={x}
      y={y}
      w={w}
      h={h}
      opacity={opacity}
      rotate={rotate}
      fallback={
        <g transform={scaledCenter(x, y, w, h)}>
          <path d="M-34,-12 h16 l20,-18 v60 l-20,-18 h-16 z" fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M12,-14 a18,18 0 0 1 0,28 M22,-22 a28,28 0 0 1 0,44" fill="none" stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
        </g>
      }
    />
  );
}
