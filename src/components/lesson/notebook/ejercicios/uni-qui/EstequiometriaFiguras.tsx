"use client";

import { Hoja } from "../../uni-alg/matriz";
import { CAL } from "../../uni-calc/dibujo";
import { Flecha } from "../../uni-emp/dibujo";
import { Caja, Matraz, Q } from "../../uni-qui/tema1-piezas";
import type { ExerciseFigure } from "../ExerciseSheet";

export type Reparto = {
  label: string;
  reactivos: readonly [nombre: string, dato: string, moles: string, coef: number, n: number][];
  eq: string;
  /** Número del paso tras el que aparece cada cosa. */
  en: { eq: number; moles: number; limite: number; fin: number };
  fin: string;
};

/** Datos de dos reactivos; después, moles y barras de moles entre coeficiente. */
export function repartoFigure({ label, reactivos, eq, en, fin }: Reparto): ExerciseFigure {
  const maximo = Math.max(...reactivos.map((x) => x[4] / x[3]));
  const menor = Math.min(...reactivos.map((x) => x[4] / x[3]));
  return function RepartoFigure({ beat }: { beat: number }) {
    return (
      <Hoja label={label}>
        <Q x={240} y={34} size={eq.length > 40 ? 18 : 21} bold color={beat >= en.eq ? CAL.ink : CAL.muted}>{beat >= en.eq ? eq : "ecuación por ajustar"}</Q>
        {reactivos.map(([nombre, dato, moles, coef, n], k) => {
          const x = 20 + k * 230;
          const esLimite = beat >= en.limite && n / coef === menor;
          const alto = (n / coef / maximo) * 96;
          return (
            <g key={nombre}>
              <Caja x={x} y={49} w={210} h={87} color={esLimite ? CAL.bad : CAL.cardBorder} fill={esLimite ? CAL.badTint : CAL.card} />
              <Q x={x + 105} y={74} size={20} bold>{nombre}</Q>
              <Q x={x + 105} y={104} size={16}>{dato}</Q>
              {beat >= en.moles && <Q x={x + 105} y={128} size={18} color={CAL.p} bold>{moles}</Q>}
              {beat >= en.limite && (
                <g>
                  <rect x={x + 70} y={250 - alto} width={70} height={alto} fill={esLimite ? CAL.badTint : CAL.fTint} stroke={esLimite ? CAL.bad : CAL.f} strokeWidth={2} />
                  <Q x={x + 105} y={270} size={16}>{`mol : ${coef}`}</Q>
                  {esLimite && <Q x={x + 105} y={242 - alto} size={18} bold color={CAL.bad}>limitante</Q>}
                </g>
              )}
            </g>
          );
        })}
        {beat >= en.fin && <Q x={240} y={306} size={19} bold color={CAL.ok}>{fin}</Q>}
      </Hoja>
    );
  };
}

export function DescomposicionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tubo con la muestra sobre un mechero, unido a un recipiente invertido en una cubeta de mercurio que recoge el gas">
      <path d="M 40 92 H 150 A 18 18 0 0 1 150 128 H 40 Z" fill="none" stroke="#334155" strokeWidth={2.2} />
      <path d="M 52 126 q 30 -22 60 0 Z" fill="#fb923c" stroke="#334155" />
      <Q x={96} y={78} size={17}>muestra 1,664 g</Q>
      <path d="M 92 196 q -18 -28 0 -52 q 18 24 0 52 Z" fill="#f97316" />
      <rect x={76} y={196} width={32} height={46} fill="#94a3b8" stroke="#334155" />
      <path d="M 168 110 H 230 V 262 H 330 V 232" fill="none" stroke="#334155" strokeWidth={5} />
      <rect x={270} y={206} width={180} height={76} fill="#cbd5e1" />
      <rect x={300} y={70} width={72} height={164} fill="#f8fafc" />
      <path d="M 300 234 V 70 H 372 V 234" fill="none" stroke="#334155" strokeWidth={2.2} />
      <path d="M 270 190 V 282 H 450 V 190" fill="none" stroke="#334155" strokeWidth={2.2} />
      <Q x={336} y={112} size={18} bold>N2</Q>
      <Q x={336} y={138} size={15}>160 mL</Q>
      <Q x={336} y={160} size={16}>20 °C</Q>
      <Q x={414} y={270} size={17}>Hg</Q>
      <Q x={240} y={36} size={18}>quedan: 0,475 g de H2O y 1,004 g de óxido de Cr</Q>
      {beat >= 2 && <Q x={426} y={96} size={16} bold color={CAL.p}>N: 0,186 g</Q>}
      {beat >= 3 && <Q x={426} y={122} size={16} bold color={CAL.p}>H: 0,053 g</Q>}
      {beat >= 4 && <Q x={426} y={148} size={16} bold color={CAL.p}>Cr: 0,687 g</Q>}
      {beat >= 5 && <Q x={426} y={174} size={16} bold color={CAL.p}>O: 0,739 g</Q>}
      {beat >= 7 && <Q x={240} y={310} size={21} bold color={CAL.ok}>Cr2N2H8O7</Q>}
    </Hoja>
  );
}

export function diluirFigure({ bote, meta, c, v, en }: { bote: readonly [string, string]; meta: readonly [string, string]; c: string; v: string; en: { c: number; v: number } }): ExerciseFigure {
  return function DiluirEjercicioFigure({ beat }: { beat: number }) {
    return (
      <Hoja label="Del bote de ácido concentrado se toma un volumen y se completa con agua hasta el volumen final">
        <path d="M 54 96 H 76 V 66 H 130 V 96 H 152 V 258 H 54 Z" fill={CAL.gTint} stroke="#334155" strokeWidth={2.2} />
        <Q x={103} y={142} size={18} bold>{bote[0].split(" ")[0]!}</Q>
        <Q x={103} y={170} size={18} bold>{bote[0].split(" ").slice(1).join(" ")}</Q>
        <Q x={103} y={198} size={16}>{bote[1]}</Q>
        {beat >= en.c && <Q x={103} y={292} size={21} bold color={CAL.p}>{c}</Q>}
        <Flecha x1={168} y1={170} x2={296} y2={170} color={CAL.f} />
        <Q x={232} y={156} size={20} bold color={CAL.f}>{beat >= en.v ? v : "V = ?"}</Q>
        <Q x={232} y={200} size={17}>y agua</Q>
        <Matraz x={316} y={70} w={120} h={188} nivel={0.8} puntos={9} />
        <Q x={376} y={292} size={19} bold>{`${meta[0]}; ${meta[1]}`}</Q>
      </Hoja>
    );
  };
}
