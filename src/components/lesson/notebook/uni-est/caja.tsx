/** Diagrama de caja vertical: cuartiles, bigotes y atípicos. Estadística, Tema 1. */
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";

export type ResumenCaja = { q1: number; me: number; q3: number; lo: number; hi: number; atipicos?: readonly number[] };

/** Cuantil como lo calcula R por defecto (interpolación lineal). */
export function cuantil(datos: readonly number[], p: number): number {
  const s = [...datos].sort((a, b) => a - b);
  const h = (s.length - 1) * p;
  const k = Math.floor(h);
  return s[k]! + (h - k) * ((s[k + 1] ?? s[k]!) - s[k]!);
}
/** Vallas: a 1,5 veces el rango intercuartílico de cada cuartil. */
export const vallas = (q1: number, q3: number): [number, number] => [q1 - 1.5 * (q3 - q1), q3 + 1.5 * (q3 - q1)];
export function resumenCaja(datos: readonly number[]): ResumenCaja {
  const q1 = cuantil(datos, 0.25);
  const q3 = cuantil(datos, 0.75);
  const [a, b] = vallas(q1, q3);
  const dentro = datos.filter((x) => x >= a && x <= b);
  return { q1, me: cuantil(datos, 0.5), q3, lo: Math.min(...dentro), hi: Math.max(...dentro), atipicos: datos.filter((x) => x < a || x > b) };
}

/** Pasa de valores a píxeles en vertical. */
export const escalaY = (min: number, max: number, top = 20, bottom = 284) => (v: number) => q(bottom - ((v - min) / (max - min)) * (bottom - top));

export function EjeY({ x, Y, marcas, rotulo }: { x: number; Y: (v: number) => number; marcas: readonly number[]; rotulo?: string }) {
  return (
    <g>
      <path d={`M ${x} ${Y(marcas[0]!) + 6} V ${Y(marcas[marcas.length - 1]!) - 6}`} stroke={CAL.axis} strokeWidth={1.6} />
      {marcas.map((m) => (
        <g key={m}>
          <path d={`M ${x - 5} ${Y(m)} H ${x}`} stroke={CAL.axis} strokeWidth={1.6} />
          <T x={x - 9} y={Y(m) + 5} size={15} anchor="end" color={CAL.muted}>{String(m).replace("-", "−")}</T>
        </g>
      ))}
      {rotulo && <T x={x - 8} y={20} size={15} anchor="start" color={CAL.muted}>{rotulo}</T>}
    </g>
  );
}

export function Caja({ cx, w = 70, Y, r, color = CAL.f, tint = CAL.fTint, bigotes = true, atipicos = true }: {
  cx: number;
  w?: number;
  Y: (v: number) => number;
  r: ResumenCaja;
  color?: string;
  tint?: string;
  bigotes?: boolean;
  atipicos?: boolean;
}) {
  const izq = cx - w / 2;
  return (
    <g>
      {bigotes && (
        <path d={`M ${cx} ${Y(r.q3)} V ${Y(r.hi)} M ${cx} ${Y(r.q1)} V ${Y(r.lo)} M ${cx - w / 4} ${Y(r.hi)} H ${cx + w / 4} M ${cx - w / 4} ${Y(r.lo)} H ${cx + w / 4}`} fill="none" stroke={color} strokeWidth={2} />
      )}
      <rect x={izq} y={Y(r.q3)} width={w} height={q(Y(r.q1) - Y(r.q3))} fill={tint} stroke={color} strokeWidth={2.2} />
      <path d={`M ${izq} ${Y(r.me)} H ${izq + w}`} stroke={color} strokeWidth={4.5} />
      {atipicos && (r.atipicos ?? []).map((a, k) => <circle key={k} cx={cx} cy={Y(a)} r={4.5} fill="#fff" stroke={CAL.bad} strokeWidth={2} />)}
    </g>
  );
}
