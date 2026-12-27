/** Nube de puntos con su recta y sus residuos; se dibuja dentro de una `Grafica`. */
import { CAL, q } from "../uni-calc/dibujo";
import { Punto, Segmento, type Ejes } from "../uni-calc/grafica";
import type { Punto2 } from "./tema6";

export type NubeProps = {
  e: Ejes;
  puntos: readonly Punto2[];
  /** Recta y = b0 + b1·x entre `desde` y `hasta`. */
  recta?: { b0: number; b1: number; desde: number; hasta: number; color?: string; dashed?: boolean };
  /** Segmento vertical de cada punto a la recta. */
  residuos?: boolean;
  /** Además, el cuadrado construido sobre cada residuo. */
  cuadrados?: boolean;
  color?: string | ((i: number) => string);
  r?: number;
};

export function Nube({ e, puntos, recta, residuos, cuadrados, color = CAL.f, r = 5 }: NubeProps) {
  const pred = (x: number) => (recta ? recta.b0 + recta.b1 * x : 0);
  return (
    <g>
      {recta && cuadrados && puntos.map(([x, y], i) => {
        const a = e.Y(y);
        const b = e.Y(pred(x));
        const lado = Math.abs(a - b);
        return <rect key={i} x={q(e.X(x))} y={q(Math.min(a, b))} width={q(lado)} height={q(lado)} fill={CAL.badTint} stroke={CAL.bad} opacity={0.75} />;
      })}
      {recta && <Segmento e={e} a={[recta.desde, pred(recta.desde)]} b={[recta.hasta, pred(recta.hasta)]} color={recta.color ?? CAL.g} width={3} dashed={recta.dashed} />}
      {recta && residuos && puntos.map(([x, y], i) => <Segmento key={i} e={e} a={[x, y]} b={[x, pred(x)]} color={CAL.bad} width={2.5} />)}
      {puntos.map(([x, y], i) => <Punto key={i} e={e} x={x} y={y} r={r} color={typeof color === "function" ? color(i) : color} />)}
    </g>
  );
}
