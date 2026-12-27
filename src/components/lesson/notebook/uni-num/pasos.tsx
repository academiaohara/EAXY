"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento, type Ejes } from "../uni-calc/grafica";
import { GraficaTabla, type Vista } from "./iterar";
import { num } from "./metodos";
import { resolver, type Edo, type Metodo } from "./metodos-6";

/** La pendiente de cada paso (Euler, Heun y punto medio) sobre la solución. Métodos Numéricos; Tema 6. */

type Marca = { v: number; label: string };

/** Poligonal hasta el paso `hasta`, con sus puntos. */
export function TrazoPasos({ e, pts, hasta = pts.length - 1, color = CAL.p }: { e: Ejes; pts: readonly (readonly [number, number])[]; hasta?: number; color?: string }) {
  const v = pts.slice(0, hasta + 1);
  return (
    <g>
      {v.slice(1).map((p, k) => <Segmento key={k} e={e} a={[v[k]![0], v[k]![1]]} b={[p[0], p[1]]} color={color} width={3} />)}
      {v.map((p, k) => <Punto key={k} e={e} x={p[0]} y={p[1]} color={color} r={5.5} />)}
    </g>
  );
}

/** Gráfica y tabla t, y, pendiente. `hasta` = pasos dados. */
export function PasosFigura({ label, vista, f, exacta, t0, y0, h, pasos, hasta, metodo = "euler", dec = 4, pie, xMarcas, pendiente = "f(t, y)", x = "t" }: {
  label: string; vista: Vista; f: Edo; exacta?: (t: number) => number; t0: number; y0: number; h: number; pasos: number; hasta: number;
  metodo?: Metodo; dec?: number; pie?: string; xMarcas?: Marca[]; pendiente?: string; x?: string;
}) {
  const filas = resolver(f, t0, y0, h, pasos, metodo);
  const marcas = xMarcas ?? filas.filter((r) => r.t !== 0).map((r) => ({ v: r.t, label: num(r.t, 2) }));
  return (
    <GraficaTabla
      label={label} vista={vista} xLabel={x} yLabel="y" xMarcas={marcas} hasta={hasta + 1} pie={pie}
      cols={[{ head: x, w: 44 }, { head: "y", w: 72 }, { head: pendiente, w: 78 }]}
      filas={filas.map((r) => [num(r.t, 2), num(r.y, dec), r.n < hasta ? num(r.m, dec) : ""])}
    >
      {(e) => (
        <>
          {exacta && <Curva e={e} f={exacta} width={2.6} color={CAL.f} />}
          <TrazoPasos e={e} pts={filas.map((r) => [r.t, r.y] as const)} hasta={hasta} />
        </>
      )}
    </GraficaTabla>
  );
}

/** Tramo corto de pendiente m centrado en (t, y), de longitud fija en pantalla. */
export function Pendiente({ e, t, y, m, color = CAL.g, largo = 56, width = 3.2 }: { e: Ejes; t: number; y: number; m: number; color?: string; largo?: number; width?: number }) {
  const dx = e.X(1) - e.X(0);
  const dy = e.Y(m) - e.Y(0);
  const k = largo / 2 / Math.hypot(dx, dy);
  return <line x1={q(e.X(t) - k * dx)} y1={q(e.Y(y) - k * dy)} x2={q(e.X(t) + k * dx)} y2={q(e.Y(y) + k * dy)} stroke={color} strokeWidth={width} strokeLinecap="round" />;
}

/**
 * Un paso de Heun (o del punto medio) por partes: 0 punto de partida; 1 pendiente k1 y punto auxiliar;
 * 2 pendiente k2 allí; 3 paso corregido.
 */
export function PasoCorregido({ label, vista, f, exacta, t0, y0, h, beat, metodo = "heun" }: {
  label: string; vista: Vista; f: Edo; exacta: (t: number) => number; t0: number; y0: number; h: number; beat: number; metodo?: "heun" | "medio";
}) {
  const [r, s] = resolver(f, t0, y0, h, 1, metodo);
  const t1 = t0 + h;
  return (
    <Grafica label={label} vista={vista} xLabel="t" yLabel="y" yMarcas={[]}
      xMarcas={[{ v: t0, label: "tₙ" }, ...(metodo === "medio" ? [{ v: t0 + h / 2, label: "tₙ + h/2" }] : []), { v: t1, label: "tₙ₊₁" }]}>
      {(e) => (
        <>
          <Curva e={e} f={exacta} width={2.6} />
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[t0, y0]} b={[r!.ta, r!.ya]} color={CAL.g} width={2.4} dashed />
              <Punto e={e} x={r!.ta} y={r!.ya} color={CAL.g} hueco r={6} />
              <Rotulo e={e} x={r!.ta} y={r!.ya} dx={12} dy={16} size={18} bold color={CAL.g} anchor="start">{metodo === "heun" ? "predicho" : "a medio paso"}</Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Pendiente e={e} t={r!.ta} y={r!.ya} m={r!.k2} color={CAL.bad} largo={84} />
              <Rotulo e={e} x={r!.ta} y={r!.ya} dx={-22} dy={38} size={18} bold color={CAL.bad} anchor="end">k₂</Rotulo>
            </>
          )}
          {beat >= 3 && (
            <>
              <Segmento e={e} a={[t0, y0]} b={[t1, s!.y]} color={CAL.p} width={3.4} />
              <Punto e={e} x={t1} y={s!.y} color={CAL.p} r={6.5} />
              <Rotulo e={e} x={t1} y={s!.y} dx={12} dy={4} size={18} bold color={CAL.p} anchor="start">yₙ₊₁</Rotulo>
            </>
          )}
          <Pendiente e={e} t={t0} y={y0} m={r!.k1} color={beat >= 1 ? CAL.g : CAL.muted} largo={beat >= 1 ? 70 : 0.1} />
          {beat >= 1 && <Rotulo e={e} x={t0} y={y0} dx={-8} dy={-28} size={18} bold color={CAL.g} anchor="end">k₁</Rotulo>}
          <Punto e={e} x={t0} y={y0} color={CAL.ink} r={6} />
        </>
      )}
    </Grafica>
  );
}
