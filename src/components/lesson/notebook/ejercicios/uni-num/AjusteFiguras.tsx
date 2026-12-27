"use client";

import { CAL } from "../../uni-calc/dibujo";
import { Rotulo, type Marca, type Vista } from "../../uni-calc/grafica";
import { GraficaAjuste } from "../../uni-num/ajuste";
import { interpolar, minimosCuadrados, trozos, type Fn, type Punto2 } from "../../uni-num/metodos-4";
import type { ExerciseFigure } from "../ExerciseSheet";

/** Figuras del Tema 4: los datos y, desde el paso que la obtiene, la curva. */

type Curva = { f: Fn; desde: number; color?: string; dashed?: boolean; from?: number; to?: number; n?: { x: number; y: number; t: string }; residuos?: boolean };

function figura({ label, vista, puntos, curvas, yLabel, xLabel, xMarcas }: { label: string; vista: Vista; puntos: readonly Punto2[]; curvas: Curva[]; yLabel?: string; xLabel?: string; xMarcas?: Marca[] }): ExerciseFigure {
  return function Figura({ beat }: { beat: number }) {
    const vistas = curvas.filter((c) => beat >= c.desde);
    return (
      <GraficaAjuste label={label} vista={vista} puntos={puntos} curvas={vistas} residuos={vistas.find((c) => c.residuos)?.f} xLabel={xLabel} yLabel={yLabel} xMarcas={xMarcas}>
        {(e) => (
          <>
            {vistas.map((c) => c.n && <Rotulo key={c.n.t} e={e} x={c.n.x} y={c.n.y} size={20} bold anchor="middle" color={c.color ?? CAL.f}>{c.n.t}</Rotulo>)}
          </>
        )}
      </GraficaAjuste>
    );
  };
}

const PI = Math.PI;
const cos = (xs: number[]): Punto2[] => xs.map((x) => [x, Math.cos(x)]);
const interp = (p: readonly Punto2[]): Fn => (x) => interpolar(p.map((v) => v[0]), p.map((v) => v[1]), x);

const caida: Punto2[] = [[0.45, 1], [0.78, 3], [1.01, 5]];
const g = minimosCuadrados([(t) => (t * t) / 2], caida).a[0]!;
const tres: Punto2[] = [[0, 6], [1, 0], [2, 50]];
const media: Punto2[] = cos([0, PI / 4, PI / 2]);
const seno = minimosCuadrados([() => 1, Math.sin], media).ajuste;
const racional: Punto2[] = [[0, 1.5], [-1, 3]];
const expo: Punto2[] = [[1, 1.48], [2, 2.19], [3, 2.44]];
const cuarto = cos([-PI / 4, 0, PI / 4]);
const medio = cos([-0.5, 0, 0.5]);
const cuartica = (x: number) => x ** 4 + x;
const c3: Punto2[] = [-1, 0, 2].map((x) => [x, cuartica(x)]);
const c4: Punto2[] = [-1, 0, 1, 2].map((x) => [x, cuartica(x)]);
const cuatro = cos([-PI / 2, -PI / 6, PI / 6, PI / 2]);
const newton: Punto2[] = [[1, 1], [2, 2], [3, 1], [4, 2]];
const logs: Punto2[] = [1.06699, 1.5, 1.93301].map((x) => [x, Math.log(x)]);
const spline: Punto2[] = [[-1, 0], [0, 0], [2, 18]];

export const FIG = {
  caida: figura({ label: "Tiempos de caída y alturas medidas", vista: { xMin: -0.1, xMax: 1.25, yMin: -0.8, yMax: 7 }, puntos: caida, xLabel: "t (s)", yLabel: "h (m)",
    curvas: [{ f: (t) => (g * t * t) / 2, desde: 5, from: 0, residuos: true, n: { x: 0.75, y: 5.6, t: "h = ½ g t²" } }] }),
  tres: figura({ label: "Tres puntos, la parábola completa y la de la forma a x²", vista: { xMin: -0.4, xMax: 2.4, yMin: -12, yMax: 62 }, puntos: tres,
    curvas: [
      { f: interp(tres), desde: 2, n: { x: 0.45, y: 22, t: "p_2" } },
      { f: (x) => (200 / 17) * x * x, desde: 4, color: CAL.g, residuos: true, n: { x: 1.45, y: 52, t: "a x²" } },
    ] }),
  seno: figura({ label: "Puntos del coseno y ajuste A más B seno de x", vista: { xMin: -0.2, xMax: 1.85, yMin: -0.25, yMax: 1.4 }, puntos: media,
    xMarcas: [{ v: PI / 4, label: "π/4" }, { v: PI / 2, label: "π/2" }],
    curvas: [{ f: seno, desde: 6, residuos: true, n: { x: 1.1, y: 0.85, t: "A + B sen x" } }] }),
  racional: figura({ label: "Dos datos y la función a partido por x más b", vista: { xMin: -1.5, xMax: 1.2, yMin: -0.5, yMax: 4.6 }, puntos: racional,
    curvas: [{ f: (x) => 3 / (x + 2), desde: 6, from: -1.3, n: { x: 0.45, y: 2.2, t: "3/(x + 2)" } }] }),
  expo: figura({ label: "Tres datos y la función a x exponencial de menos b x", vista: { xMin: -0.3, xMax: 3.6, yMin: -0.3, yMax: 3.4 }, puntos: expo,
    curvas: [{ f: (x) => 1.995 * x * Math.exp(-0.2993 * x), desde: 7, from: 0, n: { x: 1.9, y: 3, t: "a x exp(−bx)" } }] }),
  cuarto: figura({ label: "Tres nodos del coseno y su parábola interpoladora", vista: { xMin: -1.1, xMax: 1.1, yMin: -0.15, yMax: 1.35 }, puntos: cuarto,
    xMarcas: [{ v: -PI / 4, label: "−π/4" }, { v: PI / 4, label: "π/4" }],
    curvas: [{ f: interp(cuarto), desde: 4, n: { x: 0.45, y: 1.12, t: "p_2" } }] }),
  medio: figura({ label: "Nodos menos 0,5, 0 y 0,5 del coseno", vista: { xMin: -0.75, xMax: 0.75, yMin: 0.7, yMax: 1.1 }, puntos: medio,
    curvas: [{ f: interp(medio), desde: 3, n: { x: 0.3, y: 1.03, t: "p" } }] }),
  cuartica: figura({ label: "Puntos de x⁴ más x y los dos polinomios interpoladores", vista: { xMin: -1.4, xMax: 2.3, yMin: -4, yMax: 22 }, puntos: c4,
    curvas: [
      { f: interp(c3), desde: 3, n: { x: -0.9, y: 6, t: "p_2" } },
      { f: interp(c4), desde: 6, color: CAL.ok, n: { x: 1.4, y: 14, t: "p_3" } },
    ] }),
  cuatro: figura({ label: "Cuatro nodos equiespaciados del coseno", vista: { xMin: -2, xMax: 2, yMin: -0.3, yMax: 1.35 }, puntos: cuatro,
    xMarcas: [{ v: -PI / 2, label: "−π/2" }, { v: -PI / 6, label: "−π/6" }, { v: PI / 6, label: "π/6" }, { v: PI / 2, label: "π/2" }],
    curvas: [
      { f: Math.cos, desde: 1, color: CAL.ink, n: { x: 1.3, y: 0.7, t: "cos x" } },
      { f: interp(cuatro), desde: 3, dashed: true },
      { f: (x) => trozos(cuatro.map((p) => p[0]), cuatro.map((p) => p[1]), x), desde: 4, color: CAL.g, from: -PI / 2, to: PI / 2 },
    ] }),
  newton: figura({ label: "Cuatro datos, el polinomio de grado 3 y la poligonal", vista: { xMin: 0.4, xMax: 4.5, yMin: -0.3, yMax: 3.2 }, puntos: newton,
    curvas: [
      { f: interp(newton), desde: 5, n: { x: 1.5, y: 2.55, t: "p_3" } },
      { f: (x) => trozos([1, 2, 3, 4], [1, 2, 1, 2], x), desde: 7, color: CAL.g, from: 1, to: 4 },
    ] }),
  logs: figura({ label: "El logaritmo en el intervalo de 1 a 2 y los tres nodos de Chebyshev", vista: { xMin: 0.8, xMax: 2.2, yMin: -0.15, yMax: 0.9 }, puntos: logs,
    curvas: [{ f: Math.log, desde: 4, color: CAL.ink, from: 1, to: 2, n: { x: 1.75, y: 0.72, t: "ln x" } }] }),
  spline: figura({ label: "Los tres puntos que une el spline", vista: { xMin: -1.4, xMax: 2.3, yMin: -4, yMax: 22 }, puntos: spline,
    curvas: [{ f: (x) => x ** 3 + 2 * x * x + x, desde: 8, from: -1, to: 2, n: { x: 1.2, y: 13, t: "s(x)" } }] }),
};
