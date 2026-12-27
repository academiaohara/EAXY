"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL, q } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../../uni-calc/grafica";
import { Cuerpo, Vaso } from "../../uni-myt/calor";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { Bomba, Niveles } from "../../uni-qui/tema5-piezas";

/** Dibujos de los ejercicios de termoquímica; `beat` 0 solo enseña los datos. */

export function EvaporarFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Agua que hierve bajo un émbolo a presión constante">
      <rect x={172} y={200} width={136} height={70} fill="#bfdbfe" />
      <rect x={172} y={110} width={136} height={90} fill="#e0f2fe" />
      <path d="M 170 40 V 272 H 310 V 40" fill="none" stroke={CAL.axis} strokeWidth={3} />
      <rect x={172} y={96} width={136} height={14} rx={3} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={2} />
      <T x={240} y={160} size={18} bold>vapor</T>
      <T x={240} y={244} size={18} bold>agua</T>
      <T x={240} y={302} size={18}>1 mol; 100 °C; 1 atm</T>
      <FlechaPx x1={52} y1={230} x2={164} y2={230} color={CAL.bad} width={6} />
      <T x={96} y={210} size={18} bold color={CAL.bad}>40,7 kJ</T>
      {beat >= 2 && (<><FlechaPx x1={240} y1={90} x2={240} y2={30} color={CAL.p} width={5} /><T x={324} y={56} size={19} bold color={CAL.p} anchor="start">W {"<"} 0</T></>)}
      {beat >= 3 && <T x={396} y={180} size={21} bold color={CAL.ok}>ΔU = q + W</T>}
    </Lienzo>
  );
}

function BombaDatos({ label, muestra, datos, C, beat, pasos }: { label: string; muestra: string; datos: string; C: string; beat: number; pasos: [number, string][] }) {
  return (
    <Lienzo label={label}>
      <Bomba x={40} y={50} />
      <T x={360} y={50} size={20} bold>{muestra}</T>
      <T x={360} y={84} size={18}>{datos}</T>
      <T x={360} y={114} size={18}>{C}</T>
      {pasos.filter(([k]) => beat >= k).map(([k, t], i) => <T key={k} x={360} y={174 + i * 44} size={20} bold color={i % 2 ? CAL.p : CAL.bad}>{t}</T>)}
    </Lienzo>
  );
}

export const OxalicoFigure: ExerciseFigure = ({ beat }) => (
  <BombaDatos label="Combustión de ácido oxálico en bomba" muestra="60,0 g de C₂H₂O₄" datos="de 25,0 a 79,6 °C" C="C = 4,60 kJ/°C" beat={beat} pasos={[[1, "gana 251,16 kJ"], [2, "0,667 mol"], [3, "−376,7 kJ/mol"]]} />
);

export const SacarosaFigure: ExerciseFigure = ({ beat }) => (
  <BombaDatos label="Combustión de sacarosa en bomba" muestra="1,010 g de sacarosa" datos="de 24,92 a 28,33 °C" C="C = 4,90 kJ/K" beat={beat} pasos={[[2, "gana 16,71 kJ"], [4, "−5658 kJ/mol"], [6, "espontánea a toda T"]]} />
);

export function HierroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Hierro que sale del horno y se sumerge en agua">
      <rect x={24} y={80} width={150} height={150} rx={10} fill="#cbd5e1" stroke={CAL.axis} strokeWidth={2.4} />
      <rect x={46} y={110} width={106} height={96} rx={6} fill="#fdba74" />
      <Cuerpo x={66} y={150} w={66} h={44} fill="#fecaca" color={CAL.bad}>Fe</Cuerpo>
      <T x={99} y={64} size={18} bold>horno</T>
      <T x={99} y={256} size={18}>465 g de hierro</T>
      <T x={99} y={286} size={19} bold color={CAL.bad}>{beat >= 3 ? "T = 545 °C" : "T = ¿?"}</T>
      <FlechaPx x1={188} y1={158} x2={262} y2={158} color={CAL.axis} width={4} />
      <Vaso x={290} y={90} w={150} h={140} nivel={0.75} />
      <Cuerpo x={332} y={176} w={66} h={44} fill="#fecaca" color={CAL.bad}>Fe</Cuerpo>
      <T x={365} y={256} size={18}>375 g de agua</T>
      <T x={365} y={286} size={18} bold color={CAL.f}>26 °C → 87 °C</T>
      {beat >= 1 && <T x={365} y={66} size={19} bold color={CAL.bad}>q = 95,6 kJ</T>}
      {beat >= 5 && <T x={225} y={40} size={20} bold color={CAL.ok}>ΔU = 76,3 kJ</T>}
    </Lienzo>
  );
}

export function CoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Niveles de entalpía del carbono, el monóxido y el dióxido">
      <Niveles
        niveles={[
          { x: 70, y: 60, w: 190, texto: "C + O₂" },
          { x: 250, y: 120, w: 210, texto: "CO + ½ O₂", color: CAL.p },
          { x: 70, y: 260, w: 390, texto: "CO₂", color: CAL.ok },
        ]}
        flechas={[
          { x: 110, y1: 64, y2: 256, texto: "−393,5", color: CAL.f },
          { x: 420, y1: 124, y2: 256, texto: "−283,0", color: CAL.f, lado: "end" },
          ...(beat >= 1 ? [{ x: 262, y1: 62, y2: 118, texto: beat >= 2 ? "−110,5" : "¿?", color: CAL.bad, lado: "end" as const }] : []),
        ]}
      />
    </Lienzo>
  );
}

/** Recta ΔG = ΔH − TΔS (kJ) con su corte. */
export function lineaG(dH: number, dS: number, label: string): ExerciseFigure {
  const f = (t: number) => dH - (t * dS) / 1000;
  const T0 = (dH * 1000) / dS;
  const tMax = q(T0 * 1.7);
  const m = Math.max(Math.abs(f(0)), Math.abs(f(tMax))) * 1.25;
  const marca = `${Math.round(T0)} K`;
  return function LineaGFigure() {
    return (
      <Grafica label={label} vista={{ xMin: 0, xMax: tMax, yMin: -m, yMax: m }} area={{ left: 52, right: 452, top: 22, bottom: 292 }} xLabel="T" yLabel="ΔG" xMarcas={[]} yMarcas={[]}>
        {(e) => (<>
          <Curva e={e} f={f} width={3} />
          <Punto e={e} x={T0} y={0} color={CAL.p} />
          <Rotulo e={e} x={T0} y={m * 0.2} size={18} bold color={CAL.p}>{marca}</Rotulo>
          <Rotulo e={e} x={tMax * 0.3} y={m * 0.55} size={17} bold color={CAL.ok}>{dS > 0 ? "" : "espontánea por debajo"}</Rotulo>
          <Rotulo e={e} x={tMax * 0.66} y={m * 0.8} size={17} bold color={CAL.ok}>{dS > 0 ? "espontánea por encima" : ""}</Rotulo>
        </>)}
      </Grafica>
    );
  };
}
