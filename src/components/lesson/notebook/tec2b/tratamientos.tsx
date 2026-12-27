"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Campo, Laminas, hexes, type Punto } from "./aleaciones";

/** Piezas comunes de Tecnología Industrial II (2.º Bachillerato) · Unidad 4 Tratamientos térmicos y corrosión. */

/** Temperatura A₃ de un acero hipoeutectoide, en °C, con el diagrama simplificado del temario. */
export const a3 = (c: number) => 910 - (187 / 0.89) * c;

/** Dureza de la martensita (HRC) según el % de carbono: curva aproximada del temario. */
export const HRC: readonly Punto[] = [[0, 25], [0.1, 37], [0.2, 47], [0.3, 54], [0.4, 60], [0.5, 63], [0.6, 65], [0.8, 65], [1, 65]];

/** Agujas de martensita repartidas en espiral; `k` las agranda. */
export function Agujas({ x, y, r, k = 1, color = TPAL.accent }: { x: number; y: number; r: number; k?: number; color?: string }) {
  const total = Math.round(46 / (k * k));
  return Array.from({ length: total }, (_, i) => {
    const a = i * 2.4;
    const d = r * Math.sqrt((i + 0.5) / total);
    const l = q((15 + (i % 3) * 5) * k);
    const w = q(3.4 * k);
    return (
      <path
        key={i}
        d={`M${-l},0 Q0,${-w} ${l},0 Q0,${w} ${-l},0 Z`}
        transform={`translate(${q(x + d * Math.cos(a))} ${q(y + d * Math.sin(a))}) rotate(${(i * 60 + (i % 5) * 9) % 180})`}
        fill={color}
        fillOpacity={0.75}
      />
    );
  });
}

export type Fase = "fina" | "gruesa" | "martensita" | "basta" | "globular";
/** Lo que se ve al microscopio en un acero: perlita fina o gruesa, martensita (o de grano basto) y cementita globular. */
export function Micro({ x, y, r, id, fase }: { x: number; y: number; r: number; id: string; fase: Fase }) {
  const needles = fase === "martensita" || fase === "basta";
  const s = fase === "fina" ? r / 5.2 : r / 2.6;
  return (
    <Campo x={x} y={y} r={r} id={id} fill={needles ? TPAL.accentSoft : TPAL.steelLight}>
      {needles && <Agujas x={x} y={y} r={r} k={fase === "basta" ? 2 : 1} />}
      {(fase === "fina" || fase === "gruesa") &&
        hexes(x, y, s, fase === "fina" ? 4 : 2).map((h, k) => (
          <g key={h.d}>
            <path d={h.d} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={fase === "fina" ? 1.4 : 2.2} />
            {fase === "gruesa" && <Laminas x={h.x} y={h.y} s={s} tilt={(k * 50) % 180} color={TPAL.steelDark} />}
          </g>
        ))}
      {fase === "globular" &&
        Array.from({ length: 40 }, (_, i) => {
          const d = r * Math.sqrt((i + 0.4) / 40);
          return <circle key={i} cx={q(x + d * Math.cos(i * 2.4))} cy={q(y + d * Math.sin(i * 2.4))} r={r * 0.055 + (i % 3)} fill={TPAL.steelStroke} />;
        })}
    </Campo>
  );
}
