"use client";

import { IecInductor, IecResistor, PAL } from "../../uni-me/tema1-primitivas";
import type { ExerciseFigure } from "../ExerciseSheet";
import { Frame, type Slot, SlotLines, wire } from "./trafos-apuntes-figuras";

/**
 * Esquemas de los problemas de Motores I sacados de los apuntes: el circuito equivalente por fase del motor de
 * inducción, la característica mecánica recta con el punto de funcionamiento y la placa de características. Los
 * rótulos siguen la regla de los de Transformadores: dato en negro, lo pedido en rojo y, desde el paso `at`, el
 * resultado en verde.
 */

/** Circuito equivalente por fase: R₁ y X₁ en serie, la rama magnetizante X_m y el rotor reducido X′₂ y R′₂/s. */
export function motorEq(spec: {
  label: string;
  title?: Slot[];
  u1?: Slot[];
  r1: Slot[];
  x1: Slot[];
  xm: Slot[];
  x2: Slot[];
  r2: Slot[];
  i1?: Slot[];
  im?: Slot[];
  i2?: Slot[];
  extra?: Slot[];
}): ExerciseFigure {
  function MotorEq({ beat }: { beat: number }) {
    const top = 112;
    const bottom = 232;
    const mid = (top + bottom) / 2;
    const xm = 236;
    const rr = 410;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <g {...wire}>
          <line x1={36} y1={top} x2={86} y2={top} />
          <line x1={134} y1={top} x2={158} y2={top} />
          <line x1={198} y1={top} x2={300} y2={top} />
          <line x1={340} y1={top} x2={rr} y2={top} />
          <line x1={rr} y1={top} x2={rr} y2={mid - 24} />
          <line x1={rr} y1={mid + 24} x2={rr} y2={bottom} />
          <line x1={36} y1={bottom} x2={rr} y2={bottom} />
          <line x1={xm} y1={top} x2={xm} y2={mid - 21} />
          <line x1={xm} y1={mid + 21} x2={xm} y2={bottom} />
        </g>
        <circle cx={36} cy={top} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />
        <circle cx={36} cy={bottom} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />
        <circle cx={xm} cy={top} r={3} fill={PAL.ink} />
        <circle cx={xm} cy={bottom} r={3} fill={PAL.ink} />
        <IecResistor cx={110} cy={top} color={PAL.primary} length={48} />
        <IecInductor cx={178} cy={top} color={PAL.primary} length={40} />
        <IecInductor cx={xm} cy={mid} color={PAL.flux} vertical length={42} />
        <IecInductor cx={320} cy={top} color={PAL.secondary} length={40} />
        <IecResistor cx={rr} cy={mid} color={PAL.secondary} vertical length={48} />
        {/* Flecha de resistencia variable: R′₂/s cambia con el deslizamiento. */}
        <path d={`M${rr - 16},${mid + 18} L${rr + 16},${mid - 18}`} stroke={PAL.secondary} strokeWidth={1.6} fill="none" />
        <path d={`M${rr + 16},${mid - 18} l-8,1 M${rr + 16},${mid - 18} l-1,8`} stroke={PAL.secondary} strokeWidth={1.6} fill="none" />
        <text x={46} y={top + 22} fontSize={12} fontWeight={700} fill={PAL.muted}>
          +
        </text>
        <text x={46} y={bottom - 8} fontSize={12} fontWeight={700} fill={PAL.muted}>
          −
        </text>
        <SlotLines x={50} y={mid + 4} slots={spec.u1} beat={beat} anchor="start" />
        <SlotLines x={110} y={top - 18} slots={spec.r1} beat={beat} up />
        <SlotLines x={178} y={top - 36} slots={spec.x1} beat={beat} up />
        <SlotLines x={xm - 16} y={mid + 4} slots={spec.xm} beat={beat} anchor="end" />
        <SlotLines x={320} y={top - 18} slots={spec.x2} beat={beat} up />
        <SlotLines x={rr - 22} y={mid + 34} slots={spec.r2} beat={beat} anchor="end" />
        <SlotLines x={40} y={bottom + 26} slots={spec.i1} beat={beat} anchor="start" />
        <SlotLines x={xm + 10} y={bottom + 26} slots={spec.im} beat={beat} />
        <SlotLines x={rr + 6} y={bottom + 26} slots={spec.i2} beat={beat} anchor="end" />
        <SlotLines x={470} y={60} slots={spec.extra} beat={beat} anchor="end" />
      </Frame>
    );
  }
  return MotorEq;
}

/** Recta del motor: pasa por el sincronismo (`x1`, en píxeles) y, a la altura de par 1, está `d` píxeles a su izquierda. */
export type Recta = { x1: number; d: number; slots?: Slot[]; n1?: Slot[]; color?: string };
/** Punto de funcionamiento: `x` en píxeles y `m` entre 0 y 1 (altura del par); sus rótulos van bajo el eje y a la izquierda. */
export type Punto = { x: number; m: number; n?: Slot[]; M?: Slot[]; at?: Slot[] };

/**
 * Característica mecánica par–velocidad en la zona de funcionamiento, recta como piden los apuntes, con la carga
 * (par constante o cuadrático) y los puntos de funcionamiento proyectados sobre los ejes.
 */
export function curva(spec: {
  label: string;
  title?: Slot[];
  rectas: Recta[];
  puntos: Punto[];
  /** Par de la carga: constante (a la altura `m`) o cuadrático, que pasa por el punto `{x, m}`. */
  carga?: { tipo: "constante"; m: number } | { tipo: "cuadratica"; x: number; m: number };
  extra?: Slot[];
}): ExerciseFigure {
  const x0 = 66;
  const y0 = 252;
  const H = 150;
  const yOf = (m: number) => y0 - m * H;
  function Curva({ beat }: { beat: number }) {
    const carga = spec.carga;
    let cargaPath: string | null = null;
    if (carga?.tipo === "constante") cargaPath = `M${x0},${yOf(carga.m)} L${450},${yOf(carga.m)}`;
    if (carga?.tipo === "cuadratica") {
      const a = carga.m / (carga.x - x0) ** 2;
      const pts: string[] = [];
      for (let x = x0; x <= 450; x += 8) {
        const m = a * (x - x0) ** 2;
        if (m > 1.3) break;
        pts.push(`${pts.length ? "L" : "M"}${x},${yOf(m).toFixed(1)}`);
      }
      cargaPath = pts.join(" ");
    }
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <SlotLines x={x0 + 20} y={62} slots={spec.extra} beat={beat} anchor="start" />
        <g {...wire}>
          <line x1={x0} y1={y0} x2={456} y2={y0} />
          <line x1={x0} y1={y0} x2={x0} y2={64} />
          <path d={`M${x0 - 5},70 L${x0},62 L${x0 + 5},70 M450,${y0 - 5} L458,${y0} L450,${y0 + 5}`} />
        </g>
        <text x={x0 - 10} y={72} textAnchor="end" fontSize={13} fontWeight={700} fill={PAL.ink}>
          M
        </text>
        <text x={462} y={y0 + 18} textAnchor="end" fontSize={13} fontWeight={700} fill={PAL.ink}>
          n
        </text>
        {cargaPath && <path d={cargaPath} stroke={PAL.alert} strokeWidth={1.8} fill="none" strokeDasharray={carga?.tipo === "constante" ? "7 5" : undefined} />}
        {spec.rectas.map((recta, k) => {
          const top = 1.25;
          const color = recta.color ?? (k === 0 ? PAL.primary : PAL.secondary);
          return (
            <g key={k}>
              <line x1={recta.x1} y1={y0} x2={recta.x1 - recta.d * top} y2={yOf(top)} stroke={color} strokeWidth={2.2} />
              {/* La primera recta lleva su nombre a la derecha del extremo y la segunda a la izquierda, para que no se pisen. */}
              <SlotLines x={recta.x1 - recta.d * top + (k === 0 ? 6 : -6)} y={yOf(top) - 6} slots={recta.slots} beat={beat} anchor={k === 0 ? "start" : "end"} />
              <SlotLines x={recta.x1} y={y0 + 34} slots={recta.n1} beat={beat} />
            </g>
          );
        })}
        {spec.puntos.map((p, k) => (
          <g key={k}>
            <path d={`M${x0},${yOf(p.m)} L${p.x},${yOf(p.m)} L${p.x},${y0}`} stroke={PAL.muted} strokeWidth={1.3} strokeDasharray="4 4" fill="none" />
            <circle cx={p.x} cy={yOf(p.m)} r={4} fill={PAL.ink} />
            <SlotLines x={p.x} y={y0 + 18 + k * 32} slots={p.n} beat={beat} anchor="end" />
            <SlotLines x={x0 - 8} y={yOf(p.m) + 4} slots={p.M} beat={beat} anchor="end" />
            <SlotLines x={p.x - 8} y={yOf(p.m) - 10} slots={p.at} beat={beat} anchor="end" up />
          </g>
        ))}
      </Frame>
    );
  }
  return Curva;
}

/** Placa de características a la izquierda y, a la derecha, lo que se pide. */
export function placa(spec: { label: string; title?: Slot[]; heading?: string; filas: Slot[]; pedido: Slot[] }): ExerciseFigure {
  function Placa({ beat }: { beat: number }) {
    const h = 44 + spec.filas.length * 22;
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <rect x={24} y={62} width={214} height={h} rx={10} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.8} />
        <circle cx={38} cy={76} r={4} fill="none" stroke={PAL.muted} strokeWidth={1.4} />
        <circle cx={224} cy={76} r={4} fill="none" stroke={PAL.muted} strokeWidth={1.4} />
        <text x={131} y={82} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
          {spec.heading ?? "Placa de características"}
        </text>
        <line x1={36} y1={92} x2={226} y2={92} stroke={PAL.muted} strokeWidth={1} />
        {spec.filas.map((fila, k) => (
          <SlotLines key={k} x={40} y={114 + k * 22} slots={[fila]} beat={beat} anchor="start" />
        ))}
        <g>
          {spec.pedido.map((slot, k) => (
            <SlotLines key={k} x={262} y={96 + k * 30} slots={[slot]} beat={beat} anchor="start" size={12.5} />
          ))}
        </g>
      </Frame>
    );
  }
  return Placa;
}
