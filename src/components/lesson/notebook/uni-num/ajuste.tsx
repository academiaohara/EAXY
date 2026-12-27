"use client";

import type { ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Segmento, type Ejes, type Marca, type Vista } from "../uni-calc/grafica";
import type { Fn, Punto2 } from "./metodos-4";

/** Puntos, curva de ajuste (o polinomio) y residuos como segmentos. */

export function Residuos({ e, puntos, f, color = CAL.bad }: { e: Ejes; puntos: readonly Punto2[]; f: Fn; color?: string }) {
  return (
    <>
      {puntos.map(([x, y], k) => (
        <Segmento key={k} e={e} a={[x, y]} b={[x, f(x)]} color={color} width={3.5} />
      ))}
    </>
  );
}

export function Nube({ e, puntos, color = CAL.ink, r = 6 }: { e: Ejes; puntos: readonly Punto2[]; color?: string; r?: number }) {
  return (
    <>
      {puntos.map(([x, y], k) => (
        <Punto key={k} e={e} x={x} y={y} color={color} r={r} />
      ))}
    </>
  );
}

export type CurvaAjuste = { f: Fn; color?: string; dashed?: boolean; from?: number; to?: number; width?: number };

export function GraficaAjuste({ label, vista, puntos = [], curvas = [], residuos, xLabel = "x", yLabel = "y", xMarcas, yMarcas, children }: {
  label: string;
  vista: Vista;
  puntos?: readonly Punto2[];
  curvas?: readonly CurvaAjuste[];
  residuos?: Fn;
  xLabel?: string;
  yLabel?: string;
  xMarcas?: Marca[];
  yMarcas?: Marca[];
  children?: (e: Ejes) => ReactNode;
}) {
  return (
    <Grafica label={label} vista={vista} xLabel={xLabel} yLabel={yLabel} xMarcas={xMarcas} yMarcas={yMarcas}>
      {(e) => (
        <>
          {curvas.map((c, k) => (
            <Curva key={k} e={e} f={c.f} color={c.color ?? CAL.f} width={c.width ?? 3} dashed={c.dashed} from={c.from} to={c.to} />
          ))}
          {residuos && <Residuos e={e} puntos={puntos} f={residuos} />}
          <Nube e={e} puntos={puntos} />
          {children?.(e)}
        </>
      )}
    </Grafica>
  );
}
