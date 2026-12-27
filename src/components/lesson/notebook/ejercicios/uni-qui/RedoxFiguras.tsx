/** Química; Tema 9: figuras de los ejercicios (beat 0 = datos del enunciado). */
import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL } from "../../uni-calc/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { PilaSvg, type Flujo, type Semicelda } from "../../uni-qui/pila";
import { Cuba, Tuberia } from "../../uni-qui/tema9-piezas";

/** Pila del enunciado: los electrones aparecen a partir del paso `desde`. */
const pila = (label: string, izq: Semicelda, der: Semicelda, flujo: Flujo, desde: number, voltios?: { desde: number; v: string }): ExerciseFigure =>
  function PilaFigura({ beat }: { beat: number }) {
    return (
      <Lienzo label={label}>
        <PilaSvg izq={izq} der={der} flujo={beat >= desde ? flujo : 0} voltios={voltios && beat >= voltios.desde ? voltios.v : undefined} />
      </Lienzo>
    );
  };

function Montajes({ beat }: { beat: number }) {
  const vasos = [
    { x: 40, nombre: "montaje A", metal: "Cu", color: "#d97706", ion: "Zn²⁺", pie: "Cu en Zn²⁺: no reacciona", ok: false, desde: 2 },
    { x: 270, nombre: "montaje B", metal: "Zn", color: "#a1a1aa", ion: "Cu²⁺", pie: "Zn en Cu²⁺: reacciona", ok: true, desde: 4 },
  ];
  return (
    <Lienzo label="Dos vasos sueltos: cobre en disolución de cinc y cinc en disolución de cobre">
      {vasos.map((v) => (
        <g key={v.nombre}>
          <T x={v.x + 85} y={36} size={19} bold>{v.nombre}</T>
          <rect x={v.x + 2} y={140} width={166} height={108} fill={CAL.fTint} />
          <path d={`M ${v.x} 108 V 250 H ${v.x + 170} V 108`} fill="none" stroke={CAL.ink} strokeWidth={2.2} />
          <rect x={v.x + 52} y={62} width={26} height={160} fill={v.color} stroke={CAL.ink} strokeWidth={1.8} />
          <T x={v.x + 40} y={84} size={19} bold anchor="end">{v.metal}</T>
          <T x={v.x + 124} y={195} size={19}>{v.ion}</T>
          {beat >= v.desde && <T x={v.x + 85} y={282} size={15} bold color={v.ok ? CAL.ok : CAL.bad}>{v.pie}</T>}
        </g>
      ))}
    </Lienzo>
  );
}

function Sodio({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cuba electrolítica con cloruro de sodio disuelto">
      <Cuba disolucion="NaCl en agua" anodo="sale Cl_2" catodo="sale H_2" beat={beat >= 3 ? 2 : beat >= 1 ? 1 : 0} />
    </Lienzo>
  );
}

function Hierro({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tubería de hierro unida a un bloque de otro metal">
      <Tuberia metal={beat >= 2 ? "Mg" : "?"} color={beat >= 2 ? "#94a3b8" : "#fff"} protege beat={beat >= 2 ? 1 : 0} />
    </Lienzo>
  );
}

const NI = { metal: "Ni", color: "#94a3b8" };
const CO = { metal: "Co", color: "#818cf8" };
const PT = { metal: "Pt", inerte: true, color: "#e2e8f0" };

export const DIBUJOS: Record<string, ExerciseFigure> = {
  "Los dos montajes de Daniell": Montajes,
  "Perclorato y estaño: montar la pila": pila("Pila de estaño y perclorato", { metal: "Sn", color: "#a1a1aa", especies: "SnCl_2 1 M" }, { ...PT, especies: "ClO₄⁻, ClO₃⁻, H⁺" }, 1, 2),
  "Níquel y cobalto en condiciones estándar": pila("Pila de cobalto y níquel", { ...CO, especies: "CoCl_2 1 M" }, { ...NI, especies: "NiCl_2 1 M" }, 1, 1, { desde: 4, v: "0,05 V" }),
  "Permanganato y yoduro: energía y pila": pila("Pila de yoduro y permanganato con dos electrodos de platino", { ...PT, especies: "I⁻ y I_2" }, { ...PT, especies: "MnO₄⁻, Mn²⁺, H⁺" }, 1, 4),
  "Níquel y cobalto diluidos": pila("Pila de níquel y cobalto con las concentraciones cambiadas", { ...NI, especies: "NiCl_2 0,001 M" }, { ...CO, especies: "CoCl_2 0,5 M" }, 1, 4, { desde: 3, v: "0,03 V" }),
  "La pila de cromo y cloro": pila("Pila de cromo(III) y cloro con electrodos de platino", { ...PT, especies: "Cr³⁺, Cr₂O₇²⁻, H⁺" }, { ...PT, especies: "Cl_2 y Cl⁻" }, 1, 2),
  "Electrólisis de la salmuera": Sodio,
  "Qué metal protege al hierro": Hierro,
};
