"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";

/** Química: recipiente con émbolo, gas seco, vapor, líquido y barras de presión parcial. Lo usan los temas 3 y 4. */

export const GAS = "#d97706";
export const VAPOR = "#0891b2";
const LIQUIDO = "#a5f3fc";

export type EstadoVapor = { pGas: number; pVap: number; p: number; liquido: number; saturado: boolean; grado: number };

/**
 * Estado de la mezcla en un volumen V. `gas` y `vapor` son n·R·T de cada uno (presión por volumen) y `pv` la presión de
 * vapor, todo en las mismas unidades. `vapor` cuenta toda la sustancia, esté en el gas o en el líquido.
 */
export function estadoVapor({ V, gas = 0, vapor, pv }: { V: number; gas?: number; vapor: number; pv: number }): EstadoVapor {
  const pGas = gas / V;
  const siFueraGas = vapor / V;
  const pVap = Math.min(siFueraGas, pv);
  return { pGas, pVap, p: pGas + pVap, liquido: siFueraGas > pv ? 1 - (pv * V) / vapor : 0, saturado: siFueraGas >= pv - 1e-9, grado: pVap / pv };
}

const SITIOS: [number, number][] = [
  [0.12, 0.18], [0.55, 0.08], [0.84, 0.3], [0.3, 0.5], [0.68, 0.55], [0.1, 0.82], [0.46, 0.76], [0.9, 0.8],
  [0.34, 0.12], [0.74, 0.14], [0.14, 0.46], [0.52, 0.36], [0.82, 0.62], [0.28, 0.9], [0.66, 0.88], [0.44, 0.58],
  [0.92, 0.08], [0.06, 0.04], [0.6, 0.72], [0.22, 0.68], [0.76, 0.42], [0.38, 0.28], [0.58, 0.96], [0.94, 0.5],
];

/**
 * Cilindro con émbolo. `nivel` (0 a 1) es la altura del émbolo; `gas` y `vapor` son cuántas partículas de cada clase
 * hay (el vapor, contando las que han pasado al líquido) y `liquido` la fracción de vapor condensada.
 */
export function Recipiente({ x, y, w, h, nivel, gas = 0, vapor = 0, liquido = 0, embolo = true, vastago = 18 }: {
  x: number; y: number; w: number; h: number; nivel: number; gas?: number; vapor?: number; liquido?: number; embolo?: boolean; vastago?: number;
}) {
  const alto = nivel * h;
  const top = y + h - alto;
  const hondo = liquido > 0 ? Math.min(alto * 0.5, 8 + liquido * 30) : 0;
  const enGas = Math.round(vapor * (1 - liquido));
  const libre = Math.max(alto - hondo - 12, 4);
  const punto = (k: number) => {
    const [u, v] = SITIOS[k % SITIOS.length]!;
    return { cx: q(x + 9 + u * (w - 18)), cy: q(top + 6 + v * libre) };
  };
  return (
    <g>
      <rect x={x} y={q(top)} width={w} height={q(alto)} fill="#f1f5f9" />
      {Array.from({ length: gas }, (_, k) => <circle key={`g${k}`} {...punto(k)} r={4.5} fill={GAS} />)}
      {Array.from({ length: enGas }, (_, k) => <circle key={`v${k}`} {...punto(k + gas)} r={4.5} fill="#fff" stroke={VAPOR} strokeWidth={2.6} />)}
      {hondo > 0 && <rect x={x} y={q(y + h - hondo)} width={w} height={q(hondo)} fill={LIQUIDO} stroke={VAPOR} strokeWidth={1.6} />}
      {embolo && (
        <>
          <rect x={q(x + w / 2 - 4)} y={q(top - 12 - vastago)} width={8} height={vastago} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={1.4} />
          <rect x={x + 1} y={q(top - 12)} width={w - 2} height={12} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.6} />
        </>
      )}
      <path d={`M${x},${embolo ? y - 14 : q(top)} V${y + h} H${x + w} V${embolo ? y - 14 : q(top)}${embolo ? "" : " Z"}`} fill="none" stroke={CAL.axis} strokeWidth={2.4} strokeLinejoin="round" />
    </g>
  );
}

export type BarraP = { label: string; p: number; color: string; valor?: string };

/** Barras de presión parcial; `tope` marca con una línea de trazos la presión de vapor sobre la barra `i`. */
export function BarrasP({ x, y, h, max, barras, tope, ancho = 46, hueco = 30 }: {
  x: number; y: number; h: number; max: number; barras: BarraP[]; tope?: { i: number; p: number; label: string }; ancho?: number; hueco?: number;
}) {
  const base = y + h;
  const px = (p: number) => (Math.min(p, max) / max) * h;
  return (
    <g>
      {barras.map((b, k) => {
        const u = x + k * (ancho + hueco);
        /* Si la línea del tope cae sobre el número, este se escribe a la derecha de la barra. */
        const falta = tope?.i === k ? px(tope.p) - px(b.p) : 0;
        const alLado = falta > 2 && falta < 28;
        return (
          <g key={b.label}>
            <rect x={u} y={q(base - px(b.p))} width={ancho} height={q(px(b.p))} fill={b.color} />
            {b.valor && <T x={alLado ? u + ancho + 8 : u + ancho / 2} y={base - px(b.p) + (alLado ? 12 : -8)} anchor={alLado ? "start" : "middle"} size={16} bold color={b.color}>{b.valor}</T>}
            <T x={u + ancho / 2} y={base + 21} size={17} bold>{b.label}</T>
          </g>
        );
      })}
      <path d={`M${x - 8},${base} H${x + barras.length * (ancho + hueco) - hueco + 8}`} stroke={CAL.axis} strokeWidth={2} />
      {tope && (
        <>
          <path d={`M${x + tope.i * (ancho + hueco) - 12},${q(base - px(tope.p))} h${ancho + 24}`} stroke={CAL.bad} strokeWidth={2.6} strokeDasharray="7 5" />
          <T x={x + tope.i * (ancho + hueco) + ancho / 2} y={base - px(tope.p) - 30} size={16} bold color={CAL.bad}>{tope.label}</T>
        </>
      )}
    </g>
  );
}
