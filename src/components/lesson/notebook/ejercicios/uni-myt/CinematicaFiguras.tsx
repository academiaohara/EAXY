"use client";

import { MYT } from "../../uni-myt/dibujo";
import { Arco, Circulo, Vector, type Cx } from "../../uni-alg/plano";
import { PlanoUnidad, Trayectoria } from "../../uni-alg/hojas";
import { CAL } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento } from "../../uni-calc/grafica";

/** Figuras de los ejercicios del Tema 1 de Mecánica y Termodinámica (cinemática). */

const marca = (v: number) => ({ v, label: String(v) });

/** Posición del ciclista (9t) y de la moto (2(t − 2)²): se cortan en t = 8 s. */
export function EncuentroFig() {
  return (
    <Grafica label="Posición del ciclista y de la moto: se cortan en t = 8 s, x = 72 m" vista={{ xMin: -0.6, xMax: 10, yMin: -8, yMax: 100 }} xLabel="t (s)" yLabel="x (m)" xMarcas={[marca(2), marca(8)]} yMarcas={[marca(72)]}>
      {(e) => (
        <>
          <Curva e={e} f={(t) => 9 * t} color={CAL.f} from={0} />
          <Curva e={e} f={(t) => 2 * (t - 2) ** 2} color={CAL.p} from={2} />
          <Rotulo e={e} x={3.6} y={46} size={18} color={CAL.f}>ciclista</Rotulo>
          <Rotulo e={e} x={6.4} y={22} size={18} color={CAL.p}>moto</Rotulo>
          <Punto e={e} x={8} y={72} color={CAL.ok} r={6} />
        </>
      )}
    </Grafica>
  );
}

/** Tiro desde 15 m con velocidad (17,3; 10): máximo en 20 m y caída a 52 m. */
export function TiroFig() {
  return (
    <Grafica label="Trayectoria del tiro: sale a 15 m de altura, sube hasta 20 m y cae a 52 m" vista={{ xMin: -4, xMax: 60, yMin: -3, yMax: 27 }} xLabel="x (m)" yLabel="y (m)" xMarcas={[marca(52)]} yMarcas={[marca(15), marca(20)]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={(t) => [17.32 * t, 15 + 10 * t - 5 * t * t]} desde={0} hasta={3} color={CAL.p} flecha={2.3} />
          <Vector e={e} a={[0, 15]} b={[12, 15 + 12 * Math.tan(Math.PI / 6)]} color={MYT.v} width={3} />
          <Rotulo e={e} x={12} y={22.4} dx={8} size={18} anchor="start" color={MYT.v}>20 m/s</Rotulo>
          <Punto e={e} x={17.32} y={20} color={CAL.ok} />
          <Punto e={e} x={51.96} y={0} color={CAL.ok} />
        </>
      )}
    </Grafica>
  );
}

/** Vértice de la parábola: velocidad horizontal y aceleración vertical. */
export function ParabolaFig() {
  return (
    <Grafica label="En el vértice de la parábola la velocidad es horizontal y la aceleración, vertical" vista={{ xMin: -2.6, xMax: 2.6, yMin: -3, yMax: 23 }} xLabel="x (m)" yLabel="y (m)" xMarcas={[marca(2)]} yMarcas={[marca(20)]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => 5 * x * x} color={CAL.muted} />
          <Vector e={e} b={[1.1, 0]} color={MYT.v} width={3} />
          <Rotulo e={e} x={1.1} y={0} dy={-10} size={18} color={MYT.v}>v</Rotulo>
          <Vector e={e} b={[0, 9]} color={MYT.a} width={3} />
          <Rotulo e={e} x={0} y={8} dx={10} anchor="start" size={18} color={MYT.a}>a</Rotulo>
          <Punto e={e} x={-2} y={20} color={CAL.p} />
          <Rotulo e={e} x={-2} y={20} dx={12} dy={2} anchor="start" size={18} color={CAL.p}>t = 0</Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** De A a B por la circunferencia, con los vectores unitarios tangente y normal. */
export function CircunferenciaFig() {
  const a = 0.75;
  const p: Cx = [2 * Math.cos(a), 2 * Math.sin(a)];
  return (
    <PlanoUnidad label="Circunferencia de radio R recorrida de A a B, con los vectores tangente y normal" centro={[0.2, 0.3]} alto={5.2}>
      {(e) => (
        <>
          <Circulo e={e} r={2} color={CAL.muted} dashed={false} />
          <Segmento e={e} a={[0, 0]} b={p} color={CAL.axis} dashed width={1.4} />
          <Arco e={e} desde={0} hasta={a} radio={30} />
          <Vector e={e} a={p} b={[p[0] - 1.1 * Math.sin(a), p[1] + 1.1 * Math.cos(a)]} color={CAL.f} width={3} />
          <Rotulo e={e} x={p[0] - 1.1 * Math.sin(a)} y={p[1] + 1.1 * Math.cos(a)} dx={10} dy={-2} anchor="start" size={18} color={CAL.f}>tangente</Rotulo>
          <Vector e={e} a={p} b={[p[0] - 1.1 * Math.cos(a), p[1] - 1.1 * Math.sin(a)]} color={CAL.ok} width={3} />
          <Rotulo e={e} x={0.72} y={0.62} dx={10} dy={14} anchor="start" size={18} color={CAL.ok}>normal</Rotulo>
          <Punto e={e} x={p[0]} y={p[1]} color={CAL.ink} />
          <Punto e={e} x={2} y={0} color={CAL.p} />
          <Rotulo e={e} x={2} y={0} dx={10} dy={-8} anchor="start" size={19} color={CAL.p}>A</Rotulo>
          <Punto e={e} x={0} y={2} color={CAL.p} />
          <Rotulo e={e} x={0} y={2} dx={-10} dy={-8} anchor="end" size={19} color={CAL.p}>B</Rotulo>
        </>
      )}
    </PlanoUnidad>
  );
}

/** A sube a 30 m/s desde (24; 0) y B sale en horizontal a 12 m/s desde (0; 60): chocan a los 2 s. */
export function ChoqueFig() {
  const g = 9.8;
  return (
    <Grafica label="A sube en vertical y B cae hacia él: chocan a los 2 segundos" vista={{ xMin: -3, xMax: 34, yMin: -6, yMax: 72 }} xLabel="x (m)" yLabel="y (m)" xMarcas={[marca(24)]} yMarcas={[{ v: 60, label: "h" }]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={(t) => [24, 30 * t - (g * t * t) / 2]} desde={0} hasta={2} color={CAL.g} dashed />
          <Trayectoria e={e} f={(t) => [12 * t, 60 - (g * t * t) / 2]} desde={0} hasta={2} color={CAL.f} dashed />
          <Vector e={e} a={[24, 0]} b={[24, 20]} color={CAL.g} width={3} />
          <Rotulo e={e} x={24} y={11} dx={10} anchor="start" size={18} color={CAL.g}>30 m/s</Rotulo>
          <Vector e={e} a={[0, 60]} b={[8, 60]} color={CAL.f} width={3} />
          <Rotulo e={e} x={8} y={60} dx={8} dy={-4} anchor="start" size={18} color={CAL.f}>12 m/s</Rotulo>
          <Punto e={e} x={24} y={0} color={CAL.g} r={6} />
          <Punto e={e} x={0} y={60} color={CAL.f} r={6} />
          <Punto e={e} x={24} y={40.4} color={CAL.ok} r={6} />
        </>
      )}
    </Grafica>
  );
}
