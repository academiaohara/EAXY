"use client";

import { CAL, n, q } from "../uni-calc/dibujo";
import { Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Hoja } from "../uni-alg/matriz";
import { Tx } from "../uni-alg/hojas";
import type { Masa } from "./barras";

/** Función de distribución escalonada: un salto en cada valor. `saltos` escribe la altura de cada uno. */
export function Escalera({ masas, label, saltos = false }: { masas: readonly Masa[]; label: string; saltos?: boolean }) {
  const ultimo = masas[masas.length - 1]!.v;
  const acumulada = (hasta: number) => Number(masas.slice(0, hasta).reduce((s, m) => s + m.p, 0).toFixed(10));
  const tramos = masas.map((m, i) => ({ v: m.v, p: m.p, antes: acumulada(i), F: acumulada(i + 1), hasta: masas[i + 1]?.v ?? ultimo + 1.2 }));
  return (
    <Grafica label={label} vista={{ xMin: -1.4, xMax: ultimo + 1.4, yMin: 0, yMax: 1.18 }} area={{ left: 44, right: 460, top: 22, bottom: 286 }} xLabel="x" yLabel="F(x)"
      xMarcas={masas.filter((m) => m.v !== 0).map((m) => ({ v: m.v, label: n(m.v) }))} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          <Segmento e={e} a={[-1.1, 0]} b={[tramos[0]!.v, 0]} color={CAL.f} width={4.5} />
          {tramos.map((t) => (
            <g key={t.v}>
              <Segmento e={e} a={[t.v, t.antes]} b={[t.v, t.F]} color={saltos ? CAL.g : CAL.muted} width={saltos ? 3 : 1.6} dashed={!saltos} />
              <Segmento e={e} a={[t.v, t.F]} b={[t.hasta, t.F]} color={CAL.f} width={3.4} />
              <Punto e={e} x={t.v} y={t.antes} color={CAL.f} hueco r={5} />
              <Punto e={e} x={t.v} y={t.F} color={CAL.f} r={5.5} />
              <Rotulo e={e} x={t.v + 0.12} y={t.F} dy={-10} size={18} bold anchor="start" color={CAL.f}>{n(t.F, 3)}</Rotulo>
              {saltos && <Rotulo e={e} x={t.v + (t.antes === 0 ? -0.17 : 0.1)} y={(t.antes + t.F) / 2} dy={t.antes === 0 ? -6 : 6} size={18} bold anchor={t.antes === 0 ? "end" : "start"} color={CAL.g}>{`salto ${n(t.p, 3)}`}</Rotulo>}
            </g>
          ))}
        </>
      )}
    </Grafica>
  );
}

const LLEGADAS = [5, 11, 25, 34, 40, 54] as const;

/** Sucesos sobre una línea de tiempo de una hora: el hueco entre dos (exponencial) y cuántos caen (Poisson). */
export function Sucesos({ beat }: { beat: number }) {
  const X = (t: number) => q(30 + t * 7);
  const Y = 165;
  return (
    <Hoja label="Seis averías repartidas en 60 minutos: el tiempo entre dos seguidas y el número total">
      <path d={`M ${X(0)} ${Y} H ${X(60)}`} stroke={CAL.axis} strokeWidth={2} />
      {[0, 20, 40, 60].map((t) => (
        <g key={t}>
          <path d={`M ${X(t)} ${Y - 6} V ${Y + 6}`} stroke={CAL.axis} strokeWidth={1.8} />
          <Tx x={X(t)} y={Y + 28} size={17} anchor="middle" color={CAL.muted}>{String(t)}</Tx>
        </g>
      ))}
      <Tx x={240} y={Y + 52} size={17} anchor="middle" color={CAL.muted}>tiempo (min)</Tx>
      {LLEGADAS.map((t) => <circle key={t} cx={X(t)} cy={Y} r={8} fill={CAL.g} stroke="#fffef7" strokeWidth={2} />)}
      {beat === 0 && <Tx x={240} y={110} size={20} bold anchor="middle" color={CAL.g}>cada punto es una avería</Tx>}
      {beat >= 1 && (
        <g>
          <path d={`M ${X(11)} ${Y - 16} V 112 H ${X(25)} V ${Y - 16}`} fill="none" stroke={CAL.f} strokeWidth={2.4} />
          <Tx x={X(18)} y={76} size={20} bold anchor="middle" color={CAL.f}>tiempo entre dos:</Tx>
          <Tx x={X(18)} y={100} size={20} bold anchor="middle" color={CAL.f}>exponencial</Tx>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <path d={`M ${X(0)} 232 V 248 H ${X(60)} V 232`} fill="none" stroke={CAL.p} strokeWidth={2.4} />
          <Tx x={240} y={276} size={20} bold anchor="middle" color={CAL.p}>cuántas caen en 60 min: Poisson</Tx>
        </g>
      )}
    </Hoja>
  );
}
