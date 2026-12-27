"use client";

/** Áreas de las reglas de integración (rectángulos, trapecios, Simpson y Gauss) bajo una curva. */
import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Segmento } from "../uni-calc/grafica";
import { nodos, nodosGauss, type F, type ReglaArea } from "./metodos-5";

type Ejes = Parameters<typeof Curva>[0]["e"];
type Vista = { xMin: number; xMax: number; yMin: number; yMax: number };

/** Trozos del área: borde superior de cada uno y nodos que usa la regla. */
function trozos(f: F, a: number, b: number, n: number, modo: ReglaArea) {
  const xs = nodos(a, b, n);
  const arriba: [number, number][][] = [];
  let usados: number[] = xs;
  if (modo === "izquierdo") {
    for (let i = 0; i < n; i += 1) arriba.push([[xs[i]!, f(xs[i]!)], [xs[i + 1]!, f(xs[i]!)]]);
    usados = xs.slice(0, n);
  } else if (modo === "trapecio") {
    for (let i = 0; i < n; i += 1) arriba.push([[xs[i]!, f(xs[i]!)], [xs[i + 1]!, f(xs[i + 1]!)]]);
  } else if (modo === "medio") {
    for (let i = 0; i + 1 < n; i += 2) arriba.push([[xs[i]!, f(xs[i + 1]!)], [xs[i + 2]!, f(xs[i + 1]!)]]);
    usados = xs.filter((_, i) => i % 2 === 1);
  } else if (modo === "simpson") {
    for (let i = 0; i + 1 < n; i += 2) {
      const x0 = xs[i]!;
      const x1 = xs[i + 1]!;
      const x2 = xs[i + 2]!;
      const h = x1 - x0;
      const p = (x: number) =>
        (f(x0) * (x - x1) * (x - x2)) / (2 * h * h) - (f(x1) * (x - x0) * (x - x2)) / (h * h) + (f(x2) * (x - x0) * (x - x1)) / (2 * h * h);
      arriba.push(Array.from({ length: 25 }, (_, k) => [x0 + (k * (x2 - x0)) / 24, p(x0 + (k * (x2 - x0)) / 24)] as [number, number]));
    }
  } else {
    const [g1, g2] = nodosGauss(a, b);
    const m = (f(g2) - f(g1)) / (g2 - g1);
    arriba.push([[a, f(g1) + m * (a - g1)], [b, f(g1) + m * (b - g1)]]);
    usados = [g1, g2];
  }
  return { arriba, usados };
}

export function Areas({ e, f, a, b, n, modo, color = CAL.g, tinte = CAL.gTint }: { e: Ejes; f: F; a: number; b: number; n: number; modo: ReglaArea; color?: string; tinte?: string }) {
  const { arriba, usados } = trozos(f, a, b, n, modo);
  const xy = (x: number, y: number) => `${q(e.X(x))},${q(e.Y(y))}`;
  return (
    <g>
      {arriba.map((pts, i) => (
        <path key={i} d={`M${xy(pts[0]![0], 0)} L${pts.map(([x, y]) => xy(x, y)).join(" L")} L${xy(pts[pts.length - 1]![0], 0)} Z`}
          fill={tinte} fillOpacity={0.85} stroke={color} strokeWidth={2} strokeLinejoin="round" />
      ))}
      {usados.map((x) => (
        <g key={x}>
          <Segmento e={e} a={[x, 0]} b={[x, f(x)]} color={color} width={1.5} dashed />
          <Punto e={e} x={x} y={f(x)} color={color} r={5} />
        </g>
      ))}
    </g>
  );
}

export function GraficaAreas({ label, f, vista, a, b, n = 1, modo, xMarcas, yMarcas = [], xLabel = "x", yLabel = "y", desde, hasta, children }: {
  label: string; f: F; vista: Vista; a: number; b: number; n?: number; modo?: ReglaArea;
  xMarcas?: { v: number; label: string }[]; yMarcas?: { v: number; label: string }[]; xLabel?: string; yLabel?: string;
  desde?: number; hasta?: number; children?: (e: Ejes) => ReactNode;
}) {
  return (
    <Grafica label={label} vista={vista} xLabel={xLabel} yLabel={yLabel} xMarcas={xMarcas ?? [{ v: a, label: "a" }, { v: b, label: "b" }]} yMarcas={yMarcas}>
      {(e) => (
        <>
          {modo && <Areas e={e} f={f} a={a} b={b} n={n} modo={modo} />}
          <Curva e={e} f={f} width={3} from={desde} to={hasta} />
          {children?.(e)}
        </>
      )}
    </Grafica>
  );
}
