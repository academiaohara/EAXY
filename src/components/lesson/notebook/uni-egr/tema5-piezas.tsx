"use client";

import { useId } from "react";
import { CAL } from "../uni-calc/dibujo";
import { LETRA, dZona, useRayado } from "./linea";
import type { Marco } from "./montaje";
import { vista, type Modelo, type V2 } from "./pieza";
import { Lineas } from "./vistas";

/** Detalle ampliado: lo que cae dentro del círculo de centro `c` y radio `r` (en mm) del alzado, dibujado en grande. */
export function Detalle({ modelo, c, r, rotulo }: { modelo: Modelo; c: V2; r: number; rotulo: string }) {
  const id = `det${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { defs, relleno } = useRayado();
  const k = 76 / r;
  const m: Marco = { X: (u) => 240 + (u - c[0]) * k, Y: (v) => 100 - (v - c[1]) * k, k, u0: c[0] - r, u1: c[0] + r, v0: c[1] - r, v1: c[1] + r };
  const v = vista(modelo, "alzado");
  return (
    <svg viewBox="0 0 480 210" role="img" aria-label={rotulo} style={{ width: "100%", height: "100%", minHeight: 0 }}>
      {defs}
      <clipPath id={id}><circle cx={240} cy={100} r={76} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {v.zonas.filter((z) => z.rayada).map((z, i) => <path key={i} d={dZona(z, m)} fill={relleno(0)} fillRule="evenodd" />)}
        <Lineas tramos={v.tramos.filter((t) => t.tipo === "vista")} m={m} />
      </g>
      <circle cx={240} cy={100} r={76} fill="none" stroke={CAL.ink} strokeWidth={1} />
      <text x={240} y={200} textAnchor="middle" fontSize={16} fontWeight={700} fill={CAL.ink} style={LETRA}>{rotulo}</text>
    </svg>
  );
}
