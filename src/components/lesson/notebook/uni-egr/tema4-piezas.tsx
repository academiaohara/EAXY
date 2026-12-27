"use client";

import { CAL } from "../uni-calc/dibujo";
import { CotaSvg, Rotulo, TINTA } from "./linea";
import { montar } from "./montaje";
import { vista, type Modelo, type NombreVista } from "./pieza";
import { Lineas, NOMBRES, type CotaDe } from "./vistas";

/** Alzado, planta y perfil en su sitio, con las líneas de correspondencia y la recta a 45°. */
export function Diedro({ modelo, label, ver = ["alzado", "planta", "perfil"], ocultas = true, ejes = true, anchos, alturas, fondos, nombres = true, cotas = [], w = 480, h = 340 }: {
  modelo: Modelo;
  label: string;
  /** Vistas que ya están dibujadas; el sitio de las tres no cambia. */
  ver?: readonly NombreVista[];
  ocultas?: boolean;
  ejes?: boolean;
  /** Medidas (mm) que se llevan de una vista a otra: x entre alzado y planta, z entre alzado y perfil, y entre planta y perfil. */
  anchos?: readonly number[];
  alturas?: readonly number[];
  fondos?: readonly number[];
  nombres?: boolean;
  cotas?: readonly CotaDe[];
  w?: number;
  h?: number;
}) {
  const todas = ["alzado", "planta", "perfil"] as const;
  const mon = montar(modelo, todas, w, h, { margen: cotas.length ? [48, 44] : [14, 26], hueco: cotas.length ? 66 : 46 });
  const [a, p, l] = [mon.vistas.alzado!, mon.vistas.planta!, mon.vistas.perfil!];
  const guia = { stroke: CAL.f, strokeWidth: 1, strokeDasharray: "4 3", fill: "none" } as const;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="nb-graph" style={{ flex: 1, minHeight: 0, background: TINTA.papel, borderRadius: 14 }}>
      {anchos?.map((u) => <line key={`a${u}`} x1={a.X(u)} y1={a.Y(a.v0)} x2={a.X(u)} y2={p.Y(p.v1)} {...guia} />)}
      {alturas?.map((v) => <line key={`h${v}`} x1={a.X(a.u1)} y1={a.Y(v)} x2={l.X(l.u0)} y2={a.Y(v)} {...guia} />)}
      {fondos && (
        <>
          <line x1={l.X(l.u0) - 12} y1={p.Y(p.v1) - 12} x2={l.X(l.u1) + 12} y2={p.Y(p.v0) + 12} stroke={CAL.g} strokeWidth={1.4} />
          {fondos.map((y) => <path key={`f${y}`} d={`M${p.X(p.u1)} ${p.Y(y)}H${l.X(-y)}V${l.Y(l.v0)}`} {...guia} />)}
          <Rotulo x={l.X(l.u1) + 26} y={p.Y(p.v0) + 8} size={14} color={CAL.g}>45°</Rotulo>
        </>
      )}
      {todas.filter((n) => ver.includes(n)).map((n) => {
        const m = mon.vistas[n]!;
        return (
          <g key={n}>
            <Lineas tramos={vista(modelo, n).tramos} m={m} ocultas={ocultas} capas={{ ejes, contorno: true, ocultas, corte: false, rayado: false, cotas: false }} />
            {cotas.filter((c) => c.vista === n).map((c, k) => <CotaSvg key={k} c={c} m={m} />)}
            {nombres && <Rotulo x={(m.X(m.u0) + m.X(m.u1)) / 2} y={m.Y(m.v1) - 11} size={14} color="#64748b">{NOMBRES[n]}</Rotulo>}
          </g>
        );
      })}
    </svg>
  );
}

/** Una sola vista a una escala fija, para las tarjetas del reto. Va dentro de su propio SVG. */
export function VistaSuelta({ modelo, nombre, label, escala = 1.5, w = 110, h = 80 }: { modelo: Modelo; nombre: NombreVista; label: string; escala?: number; w?: number; h?: number }) {
  const m = montar(modelo, [nombre], w, h, { margen: 5, escala }).vistas[nombre]!;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{ width: "100%", height: "100%", display: "block" }}>
      <Lineas tramos={vista(modelo, nombre).tramos} m={m} />
    </svg>
  );
}
