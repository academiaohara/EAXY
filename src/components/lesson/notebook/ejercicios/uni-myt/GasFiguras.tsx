"use client";

import { CAL } from "../../uni-calc/dibujo";
import { Grafica, Rotulo, Segmento } from "../../uni-calc/grafica";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { CotaPx } from "../../uni-myt/energia";
import { Linea, type Pt } from "../../uni-myt/escenas";
import { Encerrada, EstadoPV, Proceso, Trabajo, type Tipo } from "../../uni-myt/gas";

/**
 * Figuras de los ejercicios del Tema 6 de Mecánica y Termodinámica (gases ideales y primer principio). Los ciclos se
 * dibujan con la forma correcta de cada proceso, pero no siempre a escala: con los datos reales no se verían.
 */

const VISTA = { xMin: -0.4, xMax: 8, yMin: -0.5, yMax: 7.4 };
type Lado = readonly [string, string, Tipo];
type Marca = { v: number; label: string };

/** Ciclo con sus estados y procesos. `rotulos` desplaza en píxeles el rótulo de cada estado (`A`) y de cada proceso (`AB`). */
export function CicloPV({ label, estados, lados, rotulos, xMarcas = [], yMarcas = [], unidades = ["V", "p"] }: { label: string; estados: Record<string, Pt>; lados: Lado[]; rotulos: Record<string, Pt>; xMarcas?: Marca[]; yMarcas?: Marca[]; unidades?: [string, string] }) {
  return (
    <Grafica label={label} vista={VISTA} xLabel={unidades[0]} yLabel={unidades[1]} xMarcas={xMarcas} yMarcas={yMarcas}>
      {(e) => (
        <>
          {lados.map(([a, b, tipo]) => <Proceso key={a + b} e={e} a={estados[a]!} b={estados[b]!} tipo={tipo} rotulo={tipo === "r" ? undefined : true} off={rotulos[a + b]} />)}
          {Object.entries(estados).map(([k, p]) => <EstadoPV key={k} e={e} p={p} label={k} off={rotulos[k]} />)}
        </>
      )}
    </Grafica>
  );
}

export function BurbujaFig() {
  return (
    <Lienzo label="Una burbuja que crece al subir desde el fondo de un lago">
      <rect x={90} y={60} width={300} height={220} fill="#e0f2fe" />
      <Linea a={[90, 60]} b={[390, 60]} dashed={false} color={CAL.f} width={2.4} />
      <Linea a={[90, 280]} b={[390, 280]} dashed={false} color={CAL.axis} width={2.4} />
      <circle cx={190} cy={250} r={15} fill="#ffffff" stroke={CAL.f} strokeWidth={2.4} />
      <circle cx={190} cy={90} r={19.2} fill="#ffffff" stroke={CAL.f} strokeWidth={2.4} />
      <FlechaPx x1={190} y1={224} x2={190} y2={122} color={CAL.p} width={3} />
      <T x={226} y={256} size={19} bold anchor="start">1: 2 atm; 5 °C</T>
      <T x={226} y={96} size={19} bold anchor="start">2: 1 atm; 20 °C</T>
    </Lienzo>
  );
}

export function TrianguloFig() {
  const [A, B, C] = [[1, 4], [3, 4], [3, 1]] as const;
  return (
    <Grafica label="Ciclo triangular entre A, B y C" vista={{ xMin: -0.25, xMax: 4, yMin: -0.4, yMax: 5 }} xLabel="V (L)" yLabel="p (bar)" xMarcas={[1, 3].map((v) => ({ v, label: String(v) }))} yMarcas={[1, 4].map((v) => ({ v, label: String(v) }))}>
      {(e) => (
        <>
          <Encerrada e={e} lados={[{ a: A, b: B, tipo: "p" }, { a: B, b: C, tipo: "V" }, { a: C, b: A, tipo: "r" }]} />
          <Proceso e={e} a={A} b={B} tipo="p" />
          <Proceso e={e} a={B} b={C} tipo="V" />
          <Proceso e={e} a={C} b={A} tipo="r" />
          <EstadoPV e={e} p={A} label="A" />
          <EstadoPV e={e} p={B} label="B" />
          <EstadoPV e={e} p={C} label="C" off={[16, 6]} />
        </>
      )}
    </Grafica>
  );
}

/** Isoterma y adiabática desde el mismo estado hasta el doble de volumen. */
function Dobles({ label, marcas }: { label: string; marcas: [string, string] }) {
  const A = [2.6, 6] as const;
  const pS = 6 / 2 ** 1.4;
  return (
    <Grafica label={label} vista={VISTA} xLabel="V" yLabel="p" xMarcas={[{ v: 2.6, label: marcas[0] }, { v: 5.2, label: marcas[1] }]} yMarcas={[]}>
      {(e) => (
        <>
          <Trabajo e={e} a={A} b={[5.2, pS]} tipo="S" color={CAL.p} />
          <Proceso e={e} a={A} b={[5.2, 3]} tipo="T" rotulo off={[36, -12]} />
          <Proceso e={e} a={A} b={[5.2, pS]} tipo="S" rotulo off={[-32, 24]} />
          <Segmento e={e} a={[5.2, 0]} b={[5.2, 3]} color={CAL.muted} width={1.6} dashed />
          <EstadoPV e={e} p={A} label="A" />
          <EstadoPV e={e} p={[5.2, 3]} label="T" off={[16, 0]} color={CAL.bad} />
          <EstadoPV e={e} p={[5.2, pS]} label="S" off={[16, 8]} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

export const CompararFig = () => <Dobles label="Expansión isoterma y expansión adiabática desde el mismo estado hasta el doble de volumen" marcas={["V", "2V"]} />;
export const DobleVolumenFig = () => <Dobles label="Expansión isoterma y expansión adiabática desde V₀ hasta 2V₀" marcas={["V₀", "2V₀"]} />;

export function RectanguloFig() {
  const m = (v: number, k: number): Marca => ({ v: v * k, label: String(v) });
  return (
    <CicloPV
      label="Ciclo rectangular entre 2 y 5 litros y entre 1 y 3 bar"
      estados={{ A: [2.4, 1.8], B: [2.4, 5.4], C: [6, 5.4], D: [6, 1.8] }}
      lados={[["A", "B", "V"], ["B", "C", "p"], ["C", "D", "V"], ["D", "A", "p"]]}
      rotulos={{ A: [-13, 14], B: [-13, -2], C: [13, -2], D: [13, 14], AB: [27, 6], CD: [-27, 6], BC: [0, 20], DA: [0, 20] }}
      xMarcas={[m(2, 1.2), m(5, 1.2)]}
      yMarcas={[m(1, 1.8), m(3, 1.8)]}
      unidades={["V (L)", "p (bar)"]}
    />
  );
}

export function TresCaminosFig() {
  const [A, B] = [[1.4, 6], [6.4, 1.6]] as const;
  const arco = (k: number) => (V: number) => 6 + ((1.6 - 6) * (V - 1.4)) / 5 + k * (V - 1.4) * (6.4 - V);
  return (
    <Grafica label="Tres procesos de A a B: I por debajo, II en línea recta y III por encima" vista={VISTA} xLabel="V" yLabel="p" xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          {([[-0.2, CAL.f], [0.2, CAL.g]] as const).map(([k, color]) => {
            const P = Array.from({ length: 41 }, (_, i) => 1.4 + i / 8);
            const f = arco(k);
            return (
              <g key={k}>
                <path d={P.map((V, i) => `${i ? "L" : "M"}${e.X(V).toFixed(2)},${e.Y(f(V)).toFixed(2)}`).join("")} fill="none" stroke={color} strokeWidth={3} />
                <FlechaPx x1={e.X(3.86)} y1={e.Y(f(3.86))} x2={e.X(4.02)} y2={e.Y(f(4.02))} color={color} width={3} />
              </g>
            );
          })}
          <Proceso e={e} a={A} b={B} tipo="r" />
          <Rotulo e={e} x={3.4} y={arco(-0.2)(3.4)} dx={-14} dy={20} size={19} bold color={CAL.f}>I</Rotulo>
          <Rotulo e={e} x={4.4} y={arco(0)(4.4)} dx={-10} dy={24} size={19} bold color={CAL.axis}>II</Rotulo>
          <Rotulo e={e} x={4.6} y={arco(0.2)(4.6)} dx={16} dy={-10} size={19} bold color={CAL.g}>III</Rotulo>
          <EstadoPV e={e} p={A} label="A" />
          <EstadoPV e={e} p={B} label="B" off={[16, 6]} />
        </>
      )}
    </Grafica>
  );
}

export function DosEspaciosFig() {
  return (
    <Lienzo label="Recipiente aislado con dos espacios, A y B, separados por una lámina que deja pasar el calor">
      <rect x={58} y={78} width={364} height={154} rx={4} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={2} />
      <rect x={74} y={94} width={220} height={122} fill="#e0f2fe" stroke={CAL.axis} strokeWidth={1.6} />
      <rect x={298} y={94} width={108} height={122} fill="#fee2e2" stroke={CAL.axis} strokeWidth={1.6} />
      <rect x={292} y={94} width={8} height={122} fill="#94a3b8" stroke={CAL.axis} strokeWidth={1.4} />
      <T x={184} y={130} size={22} bold color={CAL.f}>A</T>
      <T x={160} y={158} size={19} bold>27 °C; 1 atm</T>
      <T x={352} y={130} size={22} bold color={CAL.bad}>B</T>
      <T x={354} y={158} size={19} bold>627 °C</T>
      <T x={354} y={182} size={19} bold>1 atm</T>
      <FlechaPx x1={326} y1={198} x2={256} y2={198} color={CAL.bad} width={4} />
      <T x={240} y={205} size={19} bold color={CAL.bad} anchor="end">Q</T>
      <CotaPx a={[74, 252]} b={[294, 252]} label="2V_B" />
      <CotaPx a={[298, 252]} b={[406, 252]} label="V_B" />
      <T x={296} y={62} size={18} bold color={CAL.muted}>lámina fija</T>
    </Lienzo>
  );
}

export function GasolinaFig() {
  const [A, B] = [[6.4, 0.94], [1.7, 6]] as const;
  return (
    <Grafica label="Compresión adiabática de 1 a 20 atmósferas" vista={VISTA} xLabel="V" yLabel="p (atm)" xMarcas={[{ v: 1.7, label: "V₂" }, { v: 6.4, label: "V₁" }]} yMarcas={[{ v: 0.94, label: "1" }, { v: 6, label: "20" }]}>
      {(e) => (
        <>
          <Trabajo e={e} a={A} b={B} tipo="S" color={CAL.p} />
          <Proceso e={e} a={A} b={B} tipo="S" rotulo off={[36, -14]} />
          <EstadoPV e={e} p={A} label="1" />
          <EstadoPV e={e} p={B} label="2" off={[14, -8]} />
        </>
      )}
    </Grafica>
  );
}

export function IsotermaIsobaraFig() {
  return (
    <CicloPV
      label="Ciclo con A a 25 litros y 200 kilopascales, B a 50 litros y 100 kilopascales y C a 25 litros y 100 kilopascales"
      estados={{ A: [3, 6], B: [6, 3], C: [3, 3] }}
      lados={[["A", "B", "T"], ["B", "C", "p"], ["C", "A", "V"]]}
      rotulos={{ A: [-4, -8], B: [14, 10], C: [-13, 14], CA: [-27, 5], BC: [1, 20], AB: [11, -15] }}
      xMarcas={[{ v: 3, label: "25" }, { v: 6, label: "50" }]}
      yMarcas={[{ v: 3, label: "100" }, { v: 6, label: "200" }]}
      unidades={["V (L)", "p (kPa)"]}
    />
  );
}

export function Tmax627Fig() {
  return (
    <CicloPV
      label="Ciclo: compresión isoterma, expansión isobárica y expansión adiabática"
      estados={{ A: [6.4, 0.94], B: [1, 6], C: [1.7, 6] }}
      lados={[["A", "B", "T"], ["B", "C", "p"], ["C", "A", "S"]]}
      rotulos={{ A: [13, 14], B: [-13, -2], C: [-4, -8], BC: [47, -16], CA: [10, -16], AB: [-9, 24] }}
    />
  );
}

export function IntermedioFig() {
  return (
    <CicloPV
      label="Ciclo: expansión isoterma, compresión isobárica y compresión adiabática"
      estados={{ 1: [2.6, 6], 2: [6.4, 2.44], 3: [4.944, 2.44] }}
      lados={[["1", "2", "T"], ["2", "3", "p"], ["3", "1", "S"]]}
      rotulos={{ "1": [-13, -2], "2": [13, 14], "3": [4, 20], "23": [1, 26], "31": [-19, 23], "12": [8, -16] }}
    />
  );
}

export function Entre500y600Fig() {
  return (
    <CicloPV
      label="Ciclo: compresión isoterma, expansión isobárica y expansión adiabática"
      estados={{ A: [6.4, 2], B: [2.32, 5.51], C: [3.48, 5.51] }}
      lados={[["A", "B", "T"], ["B", "C", "p"], ["C", "A", "S"]]}
      rotulos={{ A: [13, 14], B: [-13, -2], C: [-4, -8], BC: [0, -10], CA: [10, -18], AB: [-9, 25] }}
    />
  );
}

export function AdiabaticaIsocoraFig() {
  return (
    <CicloPV
      label="Ciclo: expansión adiabática, calentamiento isócoro y compresión isobárica"
      estados={{ A: [3.1, 5.4], B: [6.2, 2.05], C: [6.2, 5.4] }}
      lados={[["A", "B", "S"], ["B", "C", "V"], ["C", "A", "p"]]}
      rotulos={{ A: [-14, 2], B: [4, 20], C: [13, -2], BC: [27, 6], CA: [1, 20], AB: [-16, 23] }}
    />
  );
}

export function CincuentaMolesFig() {
  return (
    <CicloPV
      label="Ciclo: expansión isoterma, enfriamiento isócoro y compresión adiabática"
      estados={{ A: [2.1, 6], B: [6.3, 2], C: [6.3, 0.96] }}
      lados={[["A", "B", "T"], ["B", "C", "V"], ["C", "A", "S"]]}
      rotulos={{ A: [-13, -2], B: [4, -12], C: [13, 14], BC: [32, 6], AB: [8, -16], CA: [-14, 25] }}
    />
  );
}

export function CuatroProcesosFig() {
  return (
    <CicloPV
      label="Ciclo: compresión isoterma, calentamiento isócoro, expansión isobárica y expansión adiabática"
      estados={{ A: [6.3, 1.5], B: [2.1, 4.5], C: [2.1, 6], D: [2.743, 6] }}
      lados={[["A", "B", "T"], ["B", "C", "V"], ["C", "D", "p"], ["D", "A", "S"]]}
      rotulos={{ A: [13, 14], B: [-15, 6], C: [-13, -2], D: [-4, -8], CD: [47, -16], BC: [-27, 6], AB: [-8, 24], DA: [12, -17] }}
    />
  );
}

export function RectaFig() {
  return (
    <CicloPV
      label="Ciclo: compresión adiabática AB, recta BC e isoterma CB"
      estados={{ A: [6.3, 1.29], B: [2.1, 6], C: [6.3, 2] }}
      lados={[["A", "B", "S"], ["B", "C", "r"], ["C", "B", "T"]]}
      rotulos={{ A: [13, 14], B: [-13, -2], C: [13, 14], CB: [-97, -20], AB: [-4, 31] }}
    />
  );
}

export function DiezMolesFig() {
  return (
    <CicloPV
      label="Ciclo: expansión adiabática, expansión isoterma, compresión isobárica y calentamiento isócoro"
      estados={{ A: [1.7, 6], B: [3.27, 2.4], C: [6.54, 1.2], D: [1.7, 1.2] }}
      lados={[["A", "B", "S"], ["B", "C", "T"], ["C", "D", "p"], ["D", "A", "V"]]}
      rotulos={{ A: [-4, -8], B: [-5, 23], C: [14, 10], D: [-13, 14], AB: [22, -10], DA: [-27, 6], BC: [4, -11], CD: [-2, 20] }}
    />
  );
}

export function TreintaAtmFig() {
  return (
    <CicloPV
      label="Ciclo: compresión adiabática, expansión isobárica, expansión isoterma y enfriamiento isócoro"
      estados={{ A: [6.4, 0.863], B: [2, 6], C: [4, 6], D: [6.4, 3.75] }}
      lados={[["A", "B", "S"], ["B", "C", "p"], ["C", "D", "T"], ["D", "A", "V"]]}
      rotulos={{ A: [4, 20], B: [-13, -2], C: [-4, -8], D: [14, 10], DA: [27, 7], BC: [1, 20], CD: [-16, 23], AB: [-19, 22] }}
    />
  );
}

export function CuarentaBarFig() {
  return (
    <CicloPV
      label="Ciclo: expansión isoterma, compresión isobárica y compresión adiabática"
      estados={{ A: [2.6, 6], B: [6.5, 2.4], C: [5, 2.4] }}
      lados={[["A", "B", "T"], ["B", "C", "p"], ["C", "A", "S"]]}
      rotulos={{ A: [-13, -2], B: [13, 14], C: [4, 20], BC: [0, 26], CA: [-19, 23], AB: [-1, -22] }}
    />
  );
}

export function InversoFig() {
  return (
    <CicloPV
      label="Ciclo: compresión adiabática, compresión isobárica y expansión isoterma"
      estados={{ A: [6.4, 2], B: [3.48, 5.51], C: [2.32, 5.51] }}
      lados={[["A", "B", "S"], ["B", "C", "p"], ["C", "A", "T"]]}
      rotulos={{ A: [13, 14], B: [-4, -8], C: [-13, -2], BC: [0, -10], AB: [10, -18], CA: [-9, 25] }}
    />
  );
}

export function VeinteBarFig() {
  return (
    <CicloPV
      label="Ciclo: expansión adiabática, compresión isoterma y calentamiento isócoro"
      estados={{ A: [3, 6], B: [6.16, 2.19], C: [3, 4.5] }}
      lados={[["A", "B", "S"], ["B", "C", "T"], ["C", "A", "V"]]}
      rotulos={{ A: [-13, -2], B: [13, 14], C: [-14, 2], CA: [-27, 6], BC: [-19, 20], AB: [12, -16] }}
    />
  );
}

export function MaximosFig() {
  return (
    <CicloPV
      label="Ciclo: compresión isoterma, expansión isobárica, expansión adiabática y enfriamiento isócoro"
      estados={{ A: [6.6, 0.95], B: [1.1, 5.7], C: [2.6, 5.7], D: [6.6, 1.547] }}
      lados={[["A", "B", "T"], ["B", "C", "p"], ["C", "D", "S"], ["D", "A", "V"]]}
      rotulos={{ A: [13, 14], B: [-13, -2], C: [-9, -10], D: [14, 10], DA: [28, -26], BC: [-5, -8], CD: [15, -12], AB: [-8, 24] }}
    />
  );
}
