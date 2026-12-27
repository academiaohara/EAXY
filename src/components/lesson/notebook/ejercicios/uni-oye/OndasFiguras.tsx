"use client";

import type { ReactNode } from "react";
import { Exp } from "../../uni-alg/hojas";
import { CAL } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { Altavoz, Bolita, Cota, Ejes, Estacionaria, Oyente, Pared, Trazo, Vehiculo, ex, ey, type Eje } from "../../uni-oye/onda";

type Beat = { beat: number };

const Dato = ({ y, children, color = CAL.ink }: { y: number; children: ReactNode; color?: string }) => (
  <T x={240} y={y} size={19} bold color={color}>{children}</T>
);

function MuelleMasa({ x = 270 }: { x?: number }) {
  const zig = Array.from({ length: 10 }, (_, k) => `L${60 + (x - 100) * ((k + 0.5) / 10)} ${k % 2 ? 100 : 140}`).join("");
  return (
    <g>
      <rect x={42} y={60} width={16} height={100} fill="#e2e8f0" stroke={CAL.ink} strokeWidth={2} />
      <line x1={58} y1={155} x2={440} y2={155} stroke={CAL.ink} strokeWidth={2} />
      <path d={`M58 120 ${zig} L${x - 36} 120`} fill="none" stroke={CAL.muted} strokeWidth={3} />
      <rect x={x - 36} y={85} width={72} height={70} rx={6} fill="#dbeafe" stroke={CAL.f} strokeWidth={2.5} />
    </g>
  );
}

export function MasFigura({ beat }: Beat) {
  const e: Eje = { x0: 60, x1: 390, cy: 245, h: 44, max: 2 * Math.PI, A: 4 };
  return (
    <Lienzo label="Masa y muelle que en t igual a cero pasa por el centro hacia la izquierda">
      <MuelleMasa />
      <T x={270} y={127} size={20} bold color={CAL.f}>m</T>
      <FlechaPx x1={270} y1={68} x2={180} y2={68} color={CAL.bad} width={4} />
      <T x={225} y={52} size={18} bold color={CAL.bad}>v₀ = −8 m/s</T>
      <T x={270} y={182} size={17} color={CAL.muted}>t = 0 ; x = 0</T>
      {beat >= 1 && <T x={400} y={60} size={18} bold>k = 2 N/m</T>}
      {beat >= 4 && (
        <>
          <Ejes e={e} x="t (s)" y="x (m)" cola={62} marcas={[{ v: Math.PI, label: "π", dx: -12 }, { v: 2 * Math.PI, label: "2π" }]} marcasY={[{ v: -4, label: "−4" }]} />
          <Trazo e={e} f={(t) => -4 * Math.sin(2 * t)} color={CAL.ok} />
        </>
      )}
    </Lienzo>
  );
}

export function PeriodoFigura({ beat }: Beat) {
  const e: Eje = { x0: 60, x1: 430, cy: 215, h: 60, max: 4, A: 1 };
  return (
    <Lienzo label="Masa de cuatrocientos gramos con muelle en un fluido y su oscilación amortiguada">
      <Dato y={40}>m = 0,4 kg ; k = 1000 N/m</Dato>
      <Dato y={72} color={CAL.p}>T = π/20 s</Dato>
      <Ejes e={e} x="t" y="x" />
      <Trazo e={e} f={(t) => Math.exp(-0.45 * t) * Math.cos(2 * Math.PI * t)} />
      <Cota x0={ex(e, 1)} x1={ex(e, 2)} y={297} color={CAL.p}>T</Cota>
      {beat >= 2 && (
        <>
          <Trazo e={e} f={(t) => Math.exp(-0.45 * t)} color={CAL.g} dashed />
          <T x={330} y={150} size={18} bold color={CAL.g}><Exp exponente="−γt" /></T>
        </>
      )}
    </Lienzo>
  );
}

export function OctavoFigura({ beat }: Beat) {
  const e: Eje = { x0: 60, x1: 390, cy: 195, h: 90, max: 6, A: 1 };
  const g = Math.log(8) / 5;
  return (
    <Lienzo label="La amplitud baja a la octava parte en cinco segundos">
      <Dato y={40}>m = 1,75 kg ; k = 7 N/m</Dato>
      <Ejes e={e} x="t (s)" y="x" cola={62} marcas={[{ v: 5, label: "5", dx: 16 }]} />
      <Trazo e={e} f={(t) => Math.exp(-g * t) * Math.cos(1.956 * t)} />
      <Trazo e={e} f={(t) => Math.exp(-g * t)} color={CAL.g} dashed />
      <Bolita e={e} x={0} y={1} color={CAL.f} />
      <Bolita e={e} x={5} y={0.125} />
      <T x={ex(e, 0) - 12} y={ey(e, 1) + 6} size={18} bold anchor="end">A₀</T>
      <T x={ex(e, 5)} y={ey(e, 0.125) - 18} size={18} bold color={CAL.p}>A₀/8</T>
      {beat >= 2 && <T x={300} y={110} size={18} bold color={CAL.g}><Exp antes="A₀ " exponente="−γt" /></T>}
    </Lienzo>
  );
}

export function GraficaExtremoFigura({ beat }: Beat) {
  const e: Eje = { x0: 70, x1: 390, cy: 160, h: 86, max: 0.4, A: 10 };
  return (
    <Lienzo label="Movimiento del extremo x igual a cero: parte de cero subiendo, amplitud diez centímetros y periodo cero coma dos segundos">
      <Ejes e={e} x="t (s)" y="y (cm) en x = 0" cola={62} marcas={[{ v: 0.1, label: "0,1", dx: -18 }, { v: 0.2, label: "0,2", dx: 20 }, { v: 0.3, label: "0,3", dx: -18 }, { v: 0.4, label: "0,4", dx: 18 }]} marcasY={[{ v: 10, label: "10" }, { v: -10, label: "−10" }]} />
      <Trazo e={e} f={(t) => 10 * Math.sin(10 * Math.PI * t)} />
      {beat >= 1 && <Cota x0={ex(e, 0.15)} x1={ex(e, 0.35)} y={272} color={CAL.p}>T = 0,2 s</Cota>}
      <Dato y={305}>la onda avanza hacia +x a 5 m/s</Dato>
    </Lienzo>
  );
}

export function CrestasFigura({ beat }: Beat) {
  const e: Eje = { x0: 60, x1: 390, cy: 170, h: 70, max: 140, A: 2 };
  const y = (x: number) => 2 * Math.sin((2 * Math.PI * x) / 70 + Math.PI / 6);
  return (
    <Lienzo label="Foto de la cuerda en t igual a cero: amplitud dos centímetros y crestas separadas setenta centímetros">
      <Ejes e={e} x="x (cm)" y="y (cm) en t = 0" cola={68} marcas={[{ v: 70, label: "70", dx: 8 }, { v: 140, label: "140" }]} marcasY={[{ v: 1, label: "1" }, { v: 2, label: "2" }]} />
      <Trazo e={e} f={y} />
      <Cota x0={ex(e, 70 / 6)} x1={ex(e, 70 + 70 / 6)} y={70} color={CAL.g}>70 cm</Cota>
      <Bolita e={e} x={0} y={1} />
      <FlechaPx x1={330} y1={270} x2={230} y2={270} color={CAL.f} width={4} />
      <T x={342} y={276} size={17} bold color={CAL.f} anchor="start">avanza</T>
      <Dato y={305}>F = 50 N ; 200 ciclos en 12 s</Dato>
      {beat >= 3 && <T x={360} y={40} size={17} bold color={CAL.p}>en x = 0: sube</T>}
    </Lienzo>
  );
}

export function ArmonicosFigura({ beat }: Beat) {
  return (
    <Lienzo label="Cuerda de un metro y medio con dos armónicos de la misma cuerda">
      <Estacionaria cy={90} amp={34} n={5} nodos={beat >= 2} />
      <Estacionaria cy={210} amp={34} n={7} nodos={beat >= 2} color={CAL.g} />
      <T x={240} y={40} size={18} bold color={CAL.f}>armónico n ; 375 Hz</T>
      <T x={240} y={160} size={18} bold color={CAL.g}>armónico n + 2 ; 525 Hz</T>
      <Cota x0={50} x1={430} y={282} color={CAL.muted}>L = 1,5 m</Cota>
      <Dato y={312}>μ = 4·10⁻³ kg/m</Dato>
    </Lienzo>
  );
}

export function SumaFigura({ beat }: Beat) {
  const e: Eje = { x0: 60, x1: 390, cy: 90, h: 36, max: 157, A: 4 };
  const s: Eje = { ...e, cy: 225 };
  const k = (2 * Math.PI) / 157;
  return (
    <Lienzo label="Dos ondas iguales que viajan en sentidos opuestos">
      <Ejes e={e} x="x (m)" y="y (cm)" cola={62} />
      <Trazo e={e} f={(x) => 4 * Math.sin(k * x - 1)} />
      <Trazo e={e} f={(x) => 4 * Math.sin(k * x + 1)} color={CAL.g} dashed />
      <FlechaPx x1={300} y1={30} x2={380} y2={30} color={CAL.f} width={3} />
      <FlechaPx x1={280} y1={30} x2={200} y2={30} color={CAL.g} width={3} />
      {beat >= 4 && (
        <>
          <Ejes e={{ ...s, A: 8 }} x="x (m)" y="suma" cola={62} />
          <Trazo e={{ ...s, A: 8 }} f={(x) => 8 * Math.sin(k * x) * Math.cos(1)} color={CAL.p} />
        </>
      )}
      <Dato y={305}>A = 4 cm ; λ = 157 m ; v = 60 m/s</Dato>
    </Lienzo>
  );
}

export function AltavozFigura() {
  return (
    <Lienzo label="Un altavoz y un oyente a cuatro metros">
      <Altavoz x={80} y={150} s={1.8} />
      <Oyente x={380} y={150} />
      <Cota x0={80} x1={380} y={225} color={CAL.g}>4 m</Cota>
      <T x={380} y={100} size={19} bold color={CAL.f}>I = 6,2·10⁻⁵ W/m²</T>
      <Dato y={290}>I₀ = 10⁻¹² W/m²</Dato>
    </Lienzo>
  );
}

export function VecinosFigura({ beat }: Beat) {
  return (
    <Lienzo label="Varios altavoces juntos y los vecinos a doscientos cincuenta metros">
      {[90, 140, 190].map((y) => (
        <Altavoz key={y} x={70} y={y} s={0.9} />
      ))}
      {beat >= 3 && <Altavoz x={70} y={240} s={0.9} />}
      <Oyente x={400} y={160} />
      <Cota x0={70} x1={400} y={276} color={CAL.g}>250 m</Cota>
      <T x={240} y={60} size={19} bold>17 W cada uno</T>
      <T x={400} y={110} size={19} bold color={CAL.bad}>máximo 80 dB</T>
      {beat >= 3 && <Dato y={307} color={CAL.p}>4 altavoces</Dato>}
    </Lienzo>
  );
}

export function PuntoMedioFigura({ beat }: Beat) {
  const x = (f: number) => 60 + 360 * f;
  return (
    <Lienzo label="Dos fuentes iguales separadas d, punto medio P y punto Q a d cuartos de la segunda">
      <line x1={60} y1={160} x2={420} y2={160} stroke={CAL.axis} strokeWidth={2} />
      <Altavoz x={x(0)} y={160} s={1.2} />
      <g transform={`translate(${2 * x(1)} 0) scale(-1 1)`}>
        <Altavoz x={x(1)} y={160} s={1.2} />
      </g>
      <T x={x(0)} y={210} size={18} bold>F₁</T>
      <T x={x(1)} y={210} size={18} bold>F₂</T>
      {[["P", 0.5], ["Q", 0.75]].map(([nombre, f]) => (
        <g key={nombre}>
          <circle cx={x(Number(f))} cy={160} r={7} fill={nombre === "Q" ? CAL.p : CAL.g} />
          <T x={x(Number(f))} y={140} size={20} bold color={nombre === "Q" ? CAL.p : CAL.g}>{nombre}</T>
        </g>
      ))}
      <Cota x0={x(0)} x1={x(0.5)} y={255} color={CAL.g}>d/2</Cota>
      <Cota x0={x(0.75)} x1={x(1)} y={255} color={CAL.p}>d/4</Cota>
      {beat >= 2 && <Cota x0={x(0)} x1={x(0.75)} y={100} color={CAL.p}>3d/4</Cota>}
      <Dato y={300}>en P, cada fuente sola: 42 dB</Dato>
    </Lienzo>
  );
}

export function AmbulanciaFigura({ beat }: Beat) {
  return (
    <Lienzo label="Una ambulancia detrás de un coche que circula por delante">
      <line x1={20} y1={182} x2={460} y2={182} stroke={CAL.ink} strokeWidth={2} />
      <Vehiculo x={100} y={160} texto="A" color={CAL.bad} />
      <Vehiculo x={340} y={160} texto="C" />
      <FlechaPx x1={136} y1={155} x2={200} y2={155} color={CAL.bad} width={4} />
      <T x={170} y={135} size={18} bold color={CAL.bad}>72 km/h</T>
      <T x={340} y={120} size={19} bold color={CAL.f}>v_C = ?</T>
      <T x={100} y={225} size={18} bold color={CAL.bad}>emite 640 Hz</T>
      <T x={340} y={225} size={18} bold color={CAL.f}>oye 630 Hz</T>
      {beat >= 3 && <FlechaPx x1={376} y1={155} x2={452} y2={155} color={CAL.ok} width={4} />}
      <Dato y={290}>v = 340 m/s</Dato>
    </Lienzo>
  );
}

export function PerroFigura({ beat }: Beat) {
  return (
    <Lienzo label="Coche y ambulancia que se acercan en sentidos opuestos">
      <line x1={20} y1={162} x2={460} y2={162} stroke={CAL.ink} strokeWidth={2} />
      <Vehiculo x={90} y={140} texto="coche" />
      <Vehiculo x={390} y={140} texto="amb." color={CAL.bad} />
      <FlechaPx x1={126} y1={135} x2={186} y2={135} color={CAL.f} width={4} />
      <FlechaPx x1={354} y1={135} x2={294} y2={135} color={CAL.bad} width={4} />
      <T x={140} y={112} size={18} bold color={CAL.f}>30 m/s</T>
      <T x={340} y={112} size={18} bold color={CAL.bad}>v_A = ?</T>
      <T x={90} y={200} size={17} color={CAL.muted}>oyen el coche</T>
      <T x={390} y={200} size={17} color={CAL.muted}>sirena 1 kHz</T>
      <Dato y={240}>conductor: hasta 6 kHz ; perro: hasta 30 kHz</Dato>
      <Dato y={272}>v = 300 m/s</Dato>
      {beat >= 3 && <Dato y={305} color={CAL.ok}>245 m/s &lt; v_A ≤ 289 m/s</Dato>}
    </Lienzo>
  );
}

export function EcoFigura({ beat }: Beat) {
  return (
    <Lienzo label="Persona que corre hacia una pared silbando">
      <Pared x={420} y0={60} y1={240} />
      <Oyente x={100} y={160} />
      <FlechaPx x1={100} y1={208} x2={170} y2={208} color={CAL.p} width={4} />
      <T x={135} y={234} size={18} bold color={CAL.p}>5 m/s</T>
      {beat >= 1 && <FlechaPx x1={132} y1={125} x2={405} y2={125} color={CAL.f} width={3} />}
      {beat >= 1 && <T x={270} y={112} size={18} bold color={CAL.f}>ida</T>}
      {beat >= 2 && <FlechaPx x1={405} y1={170} x2={135} y2={170} color={CAL.g} width={3} />}
      {beat >= 2 && <T x={270} y={158} size={18} bold color={CAL.g}>eco</T>}
      <Dato y={290}>silbido: 440 Hz ; v = 340 m/s</Dato>
    </Lienzo>
  );
}
