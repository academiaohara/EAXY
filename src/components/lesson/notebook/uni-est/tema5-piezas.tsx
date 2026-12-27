"use client";

/** Dibujos que comparten las lecciones del Tema 5. */
import { CAL, Lectura } from "../uni-calc/dibujo";
import { T } from "../uni-myt/dibujo";
import { SalidaR } from "./salida-r";

export const ORDEN_SHAPIRO = "shapiro.test(consumo)";
export const SHAPIRO = ["Shapiro-Wilk normality test", "data: consumo", "W = 0.95763, p-value = 0.443"];
export const SALIDA_T = ["One Sample t-test", "t = -7.6917, df = 49, p-value = 0.0000000002836", "alternative hypothesis: true mean is less than 4"];
export const SALIDA_W = ["Wilcoxon signed rank test with continuity correction", "V = 475, p-value = 0.05893", "alternative hypothesis: true location is less than 4"];

/** Las dos hipótesis, una al lado de la otra. */
export function Hipotesis({ y = 30, h0, h1, pie }: { y?: number; h0: [string, string]; h1: [string, string]; pie?: string }) {
  const caja = (x: number, color: string, fill: string, titulo: string, [a, b]: [string, string]) => (
    <g>
      <rect x={x} y={y} width={216} height={150} rx={12} fill={fill} stroke={color} strokeWidth={2} />
      <T x={x + 108} y={y + 32} size={20} bold color={color}>{titulo}</T>
      <T x={x + 108} y={y + 86} size={28} bold>{a}</T>
      <T x={x + 108} y={y + 126} size={16} color={CAL.muted}>{b}</T>
    </g>
  );
  return (
    <g>
      {caja(16, CAL.f, CAL.fTint, "H_0", h0)}
      {caja(248, CAL.p, CAL.pTint, "H_1", h1)}
      {pie && <Lectura x={40} y={y + 180} w={400} lines={[pie]} />}
    </g>
  );
}

/** Dos grupos de puntos: con pareja (unidos) o sin ella. */
export function Muestras({ x, pareadas, titulo }: { x: number; pareadas: boolean; titulo: string }) {
  const a = [92, 122, 152, 182, 212];
  const b = [112, 138, 176, 196, 240];
  return (
    <g>
      <T x={x + 100} y={36} size={19} bold>{titulo}</T>
      <T x={x + 45} y={68} size={16} color={CAL.f}>{pareadas ? "antes" : "grupo 1"}</T>
      <T x={x + 155} y={68} size={16} color={CAL.p}>{pareadas ? "después" : "grupo 2"}</T>
      {a.map((y, k) => (
        <g key={y}>
          {pareadas && <line x1={x + 45} y1={y} x2={x + 155} y2={b[k]} stroke={CAL.ink} strokeWidth={1.8} />}
          <circle cx={x + 45} cy={y} r={8} fill={CAL.f} />
          {(pareadas || k < 4) && <circle cx={x + 155} cy={b[k]} r={8} fill={CAL.p} />}
        </g>
      ))}
      <T x={x + 100} y={282} size={16} color={CAL.muted}>{pareadas ? "cada dato tiene pareja" : "nada une los grupos"}</T>
    </g>
  );
}

export function Salida({ y, lineas, orden, marca }: { y: number; lineas: string[]; orden?: string; marca?: number[] }) {
  return <SalidaR x={10} y={y} w={460} orden={orden} lineas={lineas} marca={marca} />;
}
