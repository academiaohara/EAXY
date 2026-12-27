"use client";

import { BotonSvg, CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { OYE, Signo } from "./capas";

/** Franja entre las armaduras, de arriba abajo; `f` es su fracción de la separación. */
export type Franja = { f: number; tipo: "aire" | "diel" | "metal"; texto?: string; tinte?: string; campo?: number };

/**
 * Condensador plano en corte: armaduras horizontales, franjas apiladas, signos y campo.
 * `campo` de cada franja es la longitud relativa de sus flechas (0 = sin campo).
 */
export function Placas({ x, y, w, h, franjas, signos = true, nSignos = 7 }: { x: number; y: number; w: number; h: number; franjas: readonly Franja[]; signos?: boolean; nSignos?: number }) {
  const tops = franjas.map((_, i) => y + franjas.slice(0, i).reduce((t, fr) => t + fr.f, 0) * h);
  const tinte = { aire: "#fff", diel: OYE.dielectrico, metal: OYE.metal };
  return (
    <g>
      {franjas.map((fr, i) => {
        const top = tops[i]!;
        const alto = fr.f * h;
        const largo = Math.min(alto - 8, 30) * (fr.campo ?? 0);
        const cy = top + alto / 2;
        return (
          <g key={i}>
            <rect x={x} y={q(top)} width={w} height={q(alto)} fill={fr.tinte ?? tinte[fr.tipo]} stroke={OYE.metalBorde} strokeWidth={1} />
            {largo >= 6 &&
              [0.14, 0.32, 0.5].map((p) => (
                <g key={p}>
                  <line x1={q(x + w * p)} y1={q(cy - largo / 2)} x2={q(x + w * p)} y2={q(cy + largo / 2 - 4)} stroke={OYE.E} strokeWidth={2.2} />
                  <path d={`M ${q(x + w * p)} ${q(cy + largo / 2)} l -4.5 -7 h 9 Z`} fill={OYE.E} />
                </g>
              ))}
            {fr.texto && <T x={x + w * 0.76} y={cy + 6} size={16} bold>{fr.texto}</T>}
          </g>
        );
      })}
      <rect x={x - 6} y={y - 11} width={w + 12} height={11} rx={2} fill={OYE.metalBorde} />
      <rect x={x - 6} y={q(y + h)} width={w + 12} height={11} rx={2} fill={OYE.metalBorde} />
      {signos &&
        Array.from({ length: nSignos }, (_, i) => {
          const sx = x + (w * (i + 0.5)) / nSignos;
          return (
            <g key={i}>
              <Signo x={sx} y={y - 20} signo={1} r={6} />
              <Signo x={sx} y={y + h + 20} signo={-1} r={6} />
            </g>
          );
        })}
    </g>
  );
}

/** Cota vertical entre y0 e y1 con su rótulo a la derecha. */
export function CotaV({ x, y0, y1, texto, color = CAL.muted }: { x: number; y0: number; y1: number; texto: string; color?: string }) {
  return (
    <g>
      <path d={`M ${x - 5} ${q(y0)} h 10 M ${x - 5} ${q(y1)} h 10 M ${x} ${q(y0)} V ${q(y1)}`} stroke={color} strokeWidth={1.5} fill="none" />
      <T x={x + 9} y={(y0 + y1) / 2 + 6} size={16} anchor="start" color={color} bold>{texto}</T>
    </g>
  );
}

/** Fila de un reto: nombre, valor y botones − y +. */
export function Contador({ x = 318, y, titulo, valor, texto, min, max, onChange }: { x?: number; y: number; titulo: string; valor: number; texto: string; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <g>
      <T x={x + 70} y={y} size={16} color={CAL.muted} bold>{titulo}</T>
      <BotonSvg x={x} y={y + 12} w={34} h={32} label={`Menos; ${titulo}`} text="−" onPress={() => onChange(valor - 1)} disabled={valor <= min} />
      <T x={x + 70} y={y + 35} size={20} bold>{texto}</T>
      <BotonSvg x={x + 106} y={y + 12} w={34} h={32} label={`Más; ${titulo}`} text="+" onPress={() => onChange(valor + 1)} disabled={valor >= max} />
    </g>
  );
}
