"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { GAS, Recipiente, VAPOR } from "../../uni-qui/recipiente";

/** Dibujos de los ejercicios del tema 4: el beat 0 solo enseña los datos; después, cada paso añade su resultado. */

type Caja = {
  nombre: string;
  /** Altura del gas, de 0 a 1. */
  nivel: number;
  gas?: number;
  vapor?: number;
  liquido?: number;
  embolo?: boolean;
  datos: string[];
  /** Resultados: cada uno aparece a partir de su paso. */
  luego?: [number, string][];
};

/** Recipientes en fila, unidos por flechas, con sus datos debajo. */
function Fila({ label, cajas, beat }: { label: string; cajas: Caja[]; beat: number }) {
  const hueco = 480 / cajas.length;
  const w = cajas.length > 2 ? 92 : 120;
  return (
    <Lienzo label={label}>
      {cajas.map((c, k) => {
        const cx = hueco * k + hueco / 2;
        const lineas = [...c.datos.map((t) => ({ t, color: CAL.ink })), ...(c.luego ?? []).filter(([desde]) => beat >= desde).map(([, t]) => ({ t, color: CAL.f }))];
        return (
          <g key={c.nombre}>
            <T x={cx} y={24} size={18} bold>{c.nombre}</T>
            <Recipiente x={cx - w / 2} y={52} w={w} h={120} nivel={c.nivel} gas={c.gas} vapor={c.vapor} liquido={c.liquido} embolo={c.embolo ?? false} vastago={6} />
            {lineas.map((l, i) => <T key={l.t} x={cx} y={198 + i * 24} size={cajas.length > 2 ? 16 : 17} bold color={l.color}>{l.t}</T>)}
          </g>
        );
      })}
      {cajas.slice(1).map((c, k) => (
        <FlechaPx key={c.nombre} x1={hueco * (k + 1) - 18} y1={112} x2={hueco * (k + 1) + 18} y2={112} color={CAL.axis} width={4} />
      ))}
    </Lienzo>
  );
}

export const ExpansionSO2: ExerciseFigure = ({ beat }) => (
  <Fila label="Gas recogido sobre agua en 20 L y pasado sin líquido a 80 L" beat={beat} cajas={[
    { nombre: "sobre agua", nivel: 0.45, gas: 7, vapor: 6, liquido: 0.25, datos: ["20,0 L; 50 °C", "0,1836 mol"], luego: [[3, "P = 0,365 atm"]] },
    { nombre: "sin líquido", nivel: 1, gas: 7, vapor: 3, datos: ["80,0 L; 50 °C"], luego: [[5, "vapor: 25 %"]] },
  ]} />
);

export const Etanol: ExerciseFigure = ({ beat }) => (
  <Fila label="Nitrógeno con etanol comprimido en un tanque donde queda saturado" beat={beat} cajas={[
    { nombre: "inicial", nivel: 1, gas: 10, vapor: 7, datos: ["760 mmHg; 40 °C", "saturado al 60 %"], luego: [[3, "V = 1145 L"]] },
    { nombre: "tanque", nivel: 0.4, gas: 10, vapor: 7, liquido: beat >= 5 ? 0.9 : 0.6, datos: ["100 L; 30 °C", "10 atm; saturado"], luego: [[5, "condensan 200 g"]] },
  ]} />
);

export const OxigenoCO2: ExerciseFigure = ({ beat }) => (
  <Fila label="Oxígeno y dióxido de carbono en 3 L, expandidos sobre agua a 5 L y comprimidos a 2 L" beat={beat} cajas={[
    { nombre: "seco", nivel: 0.6, gas: 10, datos: ["3,0 L"], luego: [[3, "2,30 atm"]] },
    { nombre: "sobre agua", nivel: 1, gas: 10, vapor: 6, liquido: 0.3, datos: ["5,0 L"], luego: [[4, "1,41 atm"]] },
    { nombre: "comprimido", nivel: 0.4, gas: 10, vapor: 6, liquido: 0.75, datos: ["2,0 L"], luego: [[6, "3,47 atm"]] },
  ]} />
);

export const HeliAguaNitrogeno: ExerciseFigure = ({ beat }) => (
  <Fila label="Recipiente de 5 L con helio, nitrógeno y agua" beat={beat} cajas={[
    { nombre: "5 L; 27 °C", nivel: 1, gas: 14, vapor: beat >= 3 ? 1 : 12, liquido: beat >= 3 ? 0.9 : 0, datos: ["8 g He; 84 g N_{2}; 90 g agua"], luego: [[3, "el agua condensa"], [4, "P_T = 24,64 atm"]] },
  ]} />
);

export const Sodio: ExerciseFigure = ({ beat }) => (
  <Fila label="Hidrógeno recogido sobre agua" beat={beat} cajas={[
    { nombre: "gas recogido", nivel: 0.6, gas: 9, vapor: 5, liquido: 0.3, datos: ["246 mL; 25 °C", "1 atm en total"], luego: [[1, "H_{2}: 0,969 atm"], [3, "Na: 0,449 g"]] },
  ]} />
);

export const Mercurio: ExerciseFigure = ({ beat }) => (
  <Fila label="Oxígeno recogido sobre agua y pasado a un recipiente de 10 L" beat={beat} cajas={[
    { nombre: "sobre agua", nivel: 0.4, gas: 7, vapor: 5, liquido: 0.3, datos: ["30 °C; 1 atm"], luego: [[3, "O_{2}: 0,958 atm"], [4, "V = 0,599 L"]] },
    { nombre: "10 L", nivel: 1, gas: 7, vapor: 3, datos: ["30 °C"], luego: [[6, "P_T = 0,0599 atm"], [7, "saturación 6 %"]] },
  ]} />
);

export const Llave: ExerciseFigure = ({ beat }) => (
  <Lienzo label="Dos recipientes con nitrógeno y oxígeno unidos por una llave">
    <rect x={60} y={90} width={130} height={110} rx={10} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.4} />
    <rect x={270} y={65} width={160} height={135} rx={10} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.4} />
    <rect x={190} y={140} width={80} height={14} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.6} />
    {[[85, 115], [150, 130], [105, 170], [165, 180]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={6} fill={GAS} />)}
    {[[300, 95], [370, 115], [405, 170], [320, 175]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={6} fill="#fff" stroke={VAPOR} strokeWidth={3} />)}
    <T x={125} y={232} size={19} bold>N₂: 2,0 L</T>
    <T x={125} y={258} size={19} bold>3,0 atm</T>
    <T x={350} y={232} size={19} bold>O₂: 3,0 L</T>
    <T x={350} y={258} size={19} bold>2,0 atm</T>
    {beat >= 3 && <T x={240} y={298} size={20} bold color={CAL.f}>al abrir: P_T = 2,4 atm</T>}
  </Lienzo>
);

export const Humedad: ExerciseFigure = ({ beat }) => (
  <Fila label="Vapor de agua en un recipiente que se comprime hasta saturarse" beat={beat} cajas={[
    { nombre: "inicial", nivel: 1, vapor: 6, embolo: true, datos: ["10,0 L; 25 °C", "0,100 g de agua"], luego: [[4, "saturación 43 %"]] },
    { nombre: "saturado", nivel: 0.43, vapor: 6, embolo: true, datos: ["25 °C"], luego: [[5, "V = 4,34 L"]] },
  ]} />
);

export const Saturado: ExerciseFigure = ({ beat }) => (
  <Fila label="Nitrógeno saturado de agua comprimido de 20 L a 5 L" beat={beat} cajas={[
    { nombre: "inicial", nivel: 1, gas: 10, vapor: 6, embolo: true, datos: ["20 L; 1,00 atm", "saturado; 25 °C"] },
    { nombre: "final", nivel: 0.3, gas: 10, vapor: 6, liquido: 0.75, embolo: true, datos: ["5,0 L; 25 °C"], luego: [[3, "P_T = 3,91 atm"], [5, "condensan 0,35 g"]] },
  ]} />
);
