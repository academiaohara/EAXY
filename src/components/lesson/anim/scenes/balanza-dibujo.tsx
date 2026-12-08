import type { ReactNode } from "react";
import { Canvas, Fade, Txt } from "@/components/lesson/anim/primitives";
import { MANIM } from "@/components/lesson/anim/palette";

/**
 * Balanza de dos platos que se inclina de verdad: la usan las animaciones de ecuaciones (`balanza-*`) y la mesa de práctica
 * (`MesaBalanza`). Cada plato lleva cajas `x`, bolitas de peso 1, globos (restan 1: tiran hacia arriba) y trozos de caja
 * (`x/n`). Los objetos se dibujan en huecos fijos y se muestran u ocultan con fundido, para que quitar uno se vea como una
 * animación y no como un salto.
 */

export type Plato = {
  cajas: number;
  bolas: number;
  /** Globos: cada uno tira hacia arriba con fuerza 1 (representan lo que se resta). */
  globos?: number;
  /** Trozos de caja: cada uno pesa `x / trozoDe`. */
  trozos?: number;
  trozoDe?: number;
  /** Color de cada bolita (por índice); por defecto amarillo. */
  colorBola?: (i: number) => string;
  /** Color de cada caja (por índice); por defecto azul. */
  colorCaja?: (i: number) => string;
};

export type HuecosPlato = { cajas: number; bolas: number; globos?: number; trozos?: number };

const PIVOT_X = 400;
const PIVOT_Y = 92;
const ARM = 236;
const HANG = 150;
const PAN_HALF = 140;
const BOX = 54;
const BALL_R = 13;
const STEP = 29;
const MAX_TILT = 11;

/** Peso neto de un plato con la caja valiendo `x`. */
export function pesoPlato(p: Plato, x: number): number {
  return p.cajas * x + p.bolas - (p.globos ?? 0) + ((p.trozos ?? 0) * x) / Math.max(1, p.trozoDe ?? 1);
}

/** Ángulo del brazo (grados, positivo = baja el plato izquierdo). */
export function inclinacion(izq: Plato, der: Plato, x: number): number {
  const d = pesoPlato(izq, x) - pesoPlato(der, x);
  if (Math.abs(d) < 1e-9) return 0;
  return Math.sign(d) * Math.min(MAX_TILT, 4 + Math.abs(d) * 1.4);
}

type Toque = (lado: "izq" | "der", tipo: "caja" | "bola", indice: number) => void;

function PlatoDibujo({
  lado,
  plato,
  huecos,
  onToque,
  marcados,
}: {
  lado: "izq" | "der";
  plato: Plato;
  huecos: HuecosPlato;
  onToque?: Toque;
  marcados?: boolean;
}) {
  const panY = 0;
  const x0 = -PAN_HALF + 12;
  const nCajas = huecos.cajas;
  const nTrozos = huecos.trozos ?? 0;
  const bolasX0 = x0 + nCajas * (BOX + 6) + nTrozos * 22 + (nCajas + nTrozos > 0 ? 8 : 0);
  const cols = Math.max(2, Math.floor((PAN_HALF - 8 - bolasX0) / STEP));
  const clicable = Boolean(onToque);
  const toque = (tipo: "caja" | "bola", i: number) => (onToque ? () => onToque(lado, tipo, i) : undefined);
  const nodes: ReactNode[] = [];

  // Globos: flotan sobre la caja (dentro de las cuerdas), atados al plato.
  for (let i = 0; i < (huecos.globos ?? 0); i += 1) {
    const gx = x0 + BOX / 2 + (i - ((huecos.globos ?? 1) - 1) / 2) * 30 + 14;
    const gy = -BOX - 62 - (i % 2) * 12;
    nodes.push(
      <Fade key={`g-${i}`} show={i < (plato.globos ?? 0)} dy={-40}>
        <path d={`M ${gx} ${gy + 17} Q ${gx + 5} ${(gy + panY) / 2} ${x0 + BOX + 4} ${panY - 3}`} fill="none" stroke={MANIM.muted} strokeWidth={1.5} />
        <ellipse cx={gx} cy={gy} rx={13} ry={16} fill={MANIM.red} fillOpacity={0.85} />
        <Txt x={gx} y={gy + 6} size={15} color={MANIM.surface} weight={800}>
          −1
        </Txt>
      </Fade>,
    );
  }
  for (let i = 0; i < nCajas; i += 1) {
    const bx = x0 + i * (BOX + 6);
    const fill = plato.colorCaja?.(i) ?? MANIM.blue;
    nodes.push(
      <Fade key={`c-${i}`} show={i < plato.cajas} dy={-26}>
        <g
          onClick={toque("caja", i)}
          style={{ cursor: clicable ? "pointer" : undefined, pointerEvents: clicable ? "auto" : "none" }}
          data-testid={clicable ? `balanza-caja-${lado}` : undefined}
        >
          <rect x={bx} y={panY - BOX} width={BOX} height={BOX} rx={7} fill={fill} fillOpacity={0.92} stroke={MANIM.ink} strokeWidth={2} className="anim-t" />
          <Txt x={bx + BOX / 2} y={panY - BOX / 2 + 9} size={26} color={MANIM.surface} weight={800}>
            x
          </Txt>
        </g>
      </Fade>,
    );
  }
  for (let i = 0; i < nTrozos; i += 1) {
    const tx = x0 + nCajas * (BOX + 6) + i * 22;
    nodes.push(
      <Fade key={`t-${i}`} show={i < (plato.trozos ?? 0)} dy={-20}>
        <rect x={tx} y={panY - BOX} width={18} height={BOX} rx={4} fill={MANIM.blue} fillOpacity={0.6} stroke={MANIM.ink} strokeWidth={2} strokeDasharray="5 3" />
      </Fade>,
    );
  }
  for (let i = 0; i < huecos.bolas; i += 1) {
    const cx = bolasX0 + (i % cols) * STEP + STEP / 2;
    const cy = panY - BALL_R - 3 - Math.floor(i / cols) * (STEP - 2);
    const fill = plato.colorBola?.(i) ?? MANIM.yellow;
    nodes.push(
      <Fade key={`b-${i}`} show={i < plato.bolas} dy={-22}>
        <circle
          cx={cx}
          cy={cy}
          r={BALL_R}
          fill={fill}
          stroke={marcados ? MANIM.ink : "none"}
          strokeWidth={1.5}
          className="anim-t"
          onClick={toque("bola", i)}
          style={{ cursor: clicable ? "pointer" : undefined, pointerEvents: clicable ? "auto" : "none" }}
          data-testid={clicable ? `balanza-bola-${lado}` : undefined}
        />
      </Fade>,
    );
  }

  return (
    <g>
      {/* cuerdas */}
      <line x1={0} y1={-HANG} x2={-PAN_HALF + 6} y2={panY} stroke={MANIM.grid} strokeWidth={2.5} />
      <line x1={0} y1={-HANG} x2={PAN_HALF - 6} y2={panY} stroke={MANIM.grid} strokeWidth={2.5} />
      {nodes}
      {/* plato */}
      <path
        d={`M ${-PAN_HALF} ${panY} H ${PAN_HALF} Q ${PAN_HALF - 10} ${panY + 26} 0 ${panY + 26} Q ${-PAN_HALF + 10} ${panY + 26} ${-PAN_HALF} ${panY} Z`}
        fill={MANIM.panel}
        stroke={MANIM.muted}
        strokeWidth={3}
      />
    </g>
  );
}

/**
 * Dibujo completo. `x` es el peso real de la caja (para inclinar); `huecos` fija cuántos objetos pueden aparecer en cada
 * plato a lo largo de la escena, para que entren y salgan con fundido.
 */
export function Balanza({
  izq,
  der,
  x,
  huecos,
  arriba,
  arribaColor,
  onToque,
  pie,
}: {
  izq: Plato;
  der: Plato;
  x: number;
  huecos: { izq: HuecosPlato; der: HuecosPlato };
  /** Texto grande sobre la balanza (la ecuación del momento). */
  arriba?: string;
  arribaColor?: string;
  onToque?: Toque;
  /** Texto pequeño bajo la balanza. */
  pie?: string;
}) {
  const ang = inclinacion(izq, der, x);
  const rad = (ang * Math.PI) / 180;
  const ends = [-1, 1].map((s) => ({
    x: PIVOT_X + s * ARM * Math.cos(rad),
    y: PIVOT_Y - s * ARM * Math.sin(rad),
  }));
  const pan = (i: 0 | 1) => ({ x: ends[i]!.x, y: ends[i]!.y + HANG });

  return (
    <Canvas>
      {arriba ? (
        <Txt x={400} y={40} size={32} color={arribaColor ?? MANIM.yellow}>
          {arriba}
        </Txt>
      ) : null}
      {/* pie de la balanza */}
      <path d={`M ${PIVOT_X - 70} 392 Q ${PIVOT_X} 370 ${PIVOT_X + 70} 392 Z`} fill={MANIM.panel} stroke={MANIM.muted} strokeWidth={3} />
      <line x1={PIVOT_X} y1={PIVOT_Y} x2={PIVOT_X} y2={380} stroke={MANIM.muted} strokeWidth={7} strokeLinecap="round" />
      {/* fiel: marca vertical que enseña si está equilibrada */}
      <g className="anim-t" style={{ transform: `rotate(${-ang}deg)`, transformOrigin: `${PIVOT_X}px ${PIVOT_Y}px` }}>
        <line x1={PIVOT_X - ARM - 8} y1={PIVOT_Y} x2={PIVOT_X + ARM + 8} y2={PIVOT_Y} stroke={MANIM.ink} strokeWidth={8} strokeLinecap="round" />
        <path d={`M ${PIVOT_X - 9} ${PIVOT_Y - 4} L ${PIVOT_X} ${PIVOT_Y - 46} L ${PIVOT_X + 9} ${PIVOT_Y - 4} Z`} fill={ang === 0 ? MANIM.green : MANIM.red} className="anim-t" />
      </g>
      <circle cx={PIVOT_X} cy={PIVOT_Y} r={10} fill={MANIM.yellow} />
      {([0, 1] as const).map((i) => {
        const p = pan(i);
        const lado = i === 0 ? "izq" : "der";
        return (
          <g key={lado} className="anim-t" style={{ transform: `translate(${p.x}px, ${p.y}px)` }}>
            <PlatoDibujo lado={lado} plato={i === 0 ? izq : der} huecos={huecos[lado]} onToque={onToque} />
          </g>
        );
      })}
      {pie ? (
        <Txt x={400} y={414} size={17} color={MANIM.muted} weight={600}>
          {pie}
        </Txt>
      ) : null}
    </Canvas>
  );
}
