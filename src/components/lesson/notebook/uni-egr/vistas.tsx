"use client";

import type { ReactNode } from "react";
import { CotaSvg, FILAS, PlanoCorte, Rotulo, TINTA, Trazo, dZona, useRayado, type Cota } from "./linea";
import { montar, trazaDe, type Marco, type Montaje } from "./montaje";
import { vista, type Corte, type Modelo, type NombreVista, type Tramo, type V2, type Zona } from "./pieza";

export const NOMBRES: Record<NombreVista, string> = {
  alzado: "Alzado", planta: "Planta", perfil: "Perfil izquierdo", perfilDerecho: "Perfil derecho", posterior: "Vista posterior", inferior: "Vista inferior",
};
/** Lo que se enseña de la lámina: cada capa se puede apagar. */
export type Capas = { ejes: boolean; contorno: boolean; ocultas: boolean; corte: boolean; rayado: boolean; cotas: boolean };
export const TODAS: Capas = { ejes: true, contorno: true, ocultas: true, corte: true, rayado: true, cotas: true };
export type CotaDe = { vista: NombreVista } & Cota;

/** Traza del plano ya en píxeles, en la primera vista del montaje donde se ve de canto. */
export function Traza({ modelo, corte, montaje, en, color }: { modelo: Modelo; corte: Corte; montaje: Montaje; en?: NombreVista; color?: string }) {
  if (!corte.letra) return null;
  for (const nombre of en ? [en] : (Object.keys(montaje.vistas) as NombreVista[])) {
    const m = montaje.vistas[nombre]!;
    const t = trazaDe(modelo, corte, nombre, 20 / m.k);
    if (t) return <PlanoCorte pts={t.pts.map((p): V2 => [m.X(p[0]), m.Y(p[1])])} dir={[t.dir[0], -t.dir[1]]} letra={corte.letra} color={color} />;
  }
  return null;
}

/**
 * Las vistas de una pieza, calculadas y colocadas en primer diedro. Con `cortes`, esas vistas salen cortadas (sin ocultas) y la traza
 * del plano se dibuja sola en otra vista. Todo lo demás son datos.
 */
export function Vistas({ modelo, vistas, cortes = [], capas, cotas = [], resaltar, tono, nombres = false, titulo = true, ocultas, label, w = 480, h = 320, margen, hueco, escala, children }: {
  modelo: Modelo;
  vistas: readonly NombreVista[];
  cortes?: readonly Corte[];
  capas?: Partial<Capas>;
  cotas?: readonly CotaDe[];
  /** Color especial para algunas líneas: devuelve un color o `undefined`. */
  resaltar?: (t: Tramo, vista: NombreVista) => string | undefined;
  /** Relleno claro para algunas zonas cerradas: devuelve un color o `undefined`. */
  tono?: (z: Zona, vista: NombreVista) => string | undefined;
  /** Escribe el nombre de cada vista encima. */
  nombres?: boolean;
  /** Escribe A-A sobre la vista cortada. */
  titulo?: boolean;
  /** Ocultas también en las vistas cortadas (`true`) o en ninguna (`false`). Por defecto, solo en las que no van cortadas. */
  ocultas?: boolean;
  label: string;
  w?: number;
  h?: number;
  margen?: number | readonly [number, number];
  hueco?: number;
  escala?: number;
  children?: (m: Montaje) => ReactNode;
}) {
  const c: Capas = { ...TODAS, ...capas };
  const rayado = useRayado();
  // Sitio para las cotas y para la traza del plano, si no se da otro.
  const filas = (lados: readonly string[], cuales: readonly NombreVista[] = vistas) => c.cotas ? Math.max(0, ...cotas.map((x) => (cuales.includes(x.vista) && !("r" in x) && lados.includes(x.lado ?? (x.t === "h" ? "abajo" : "der")) ? (x.nivel ?? 1) : 0))) : 0;
  const conTraza = c.corte && cortes.some((x) => x.letra);
  const px = (n: number) => (n ? FILAS.primera + (n - 1) * FILAS.paso + 16 : 0);
  const auto = [Math.max(30, px(filas(["izq", "der"])) + (conTraza ? 36 : 0), conTraza ? 48 : 0, cotas.some((x) => "r" in x) ? 80 : 0), Math.max(conTraza || nombres ? 34 : 26, px(filas(["arriba", "abajo"])) + (conTraza && filas(["arriba"]) ? 20 : 0))] as const;
  const entre = Math.max(40, px(filas(["abajo"], ["alzado"])) + px(filas(["arriba"], ["planta"])) + 4);
  const montaje = montar(modelo, vistas, w, h, { margen: margen ?? auto, hueco: hueco ?? entre, escala });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="nb-graph" style={{ flex: 1, minHeight: 0, background: TINTA.papel, borderRadius: 14 }}>
      {rayado.defs}
      {vistas.map((nombre) => {
        const corte = cortes.find((x) => x.vista === nombre);
        const v = vista(modelo, nombre, corte);
        const m = montaje.vistas[nombre]!;
        const conOcultas = c.ocultas && (ocultas ?? !corte);
        const cortadas = corte ? new Set(v.zonas.filter((z) => z.rayada).map((z) => z.pz)) : null;
        return (
          <g key={nombre}>
            {tono && v.zonas.map((z, k) => {
              const color = tono(z, nombre);
              return color ? <path key={k} d={dZona(z, m)} fill={color} fillRule="evenodd" /> : null;
            })}
            {cortadas && c.rayado && v.zonas.map((z, k) => (z.rayada ? <path key={k} d={dZona(z, m)} fill={rayado.relleno(z.pz)} fillRule="evenodd" /> : null))}
            <Lineas tramos={v.tramos} m={m} capas={c} ocultas={conOcultas} resaltar={resaltar && ((t) => resaltar(t, nombre))} />
            {nombres && <Rotulo x={(m.X(m.u0) + m.X(m.u1)) / 2} y={m.Y(m.v1) - 12} size={15} color="#64748b">{NOMBRES[nombre]}</Rotulo>}
            {corte?.letra && c.corte && titulo && !nombres && <Rotulo x={(m.X(m.u0) + m.X(m.u1)) / 2} y={m.Y(m.v1) - 14 - px(filas(["arriba"], [nombre]))} size={17} bold color={TINTA.corte}>{`${corte.letra}-${corte.letra}`}</Rotulo>}
            {c.cotas && cotas.filter((x) => x.vista === nombre).map((x, k) => <CotaSvg key={k} c={x} m={m} aparta={cortes.some((o) => o.letra && c.corte && trazaDe(modelo, o, nombre, 0)?.dir[0] === 0) ? 32 : 0} />)}
          </g>
        );
      })}
      {c.corte && cortes.map((x, k) => <Traza key={k} modelo={modelo} corte={x} montaje={montaje} />)}
      {children?.(montaje)}
    </svg>
  );
}

const ORDEN = { oculta: 0, fina: 1, rotura: 2, vista: 3, eje: 4 } as const;
export function Lineas({ tramos, m, capas = TODAS, ocultas = true, resaltar }: { tramos: readonly Tramo[]; m: Marco; capas?: Capas; ocultas?: boolean; resaltar?: (t: Tramo) => string | undefined }) {
  return (
    <>
      {[...tramos].sort((a, b) => ORDEN[a.tipo] - ORDEN[b.tipo]).map((t, k) => {
        const seVe = t.tipo === "oculta" ? ocultas : t.tipo === "eje" ? capas.ejes : capas.contorno;
        if (!seVe) return null;
        const color = resaltar?.(t);
        return <Trazo key={k} geo={t.geo} tipo={t.tipo} m={m} color={color} w={color ? 3.6 : undefined} />;
      })}
    </>
  );
}
