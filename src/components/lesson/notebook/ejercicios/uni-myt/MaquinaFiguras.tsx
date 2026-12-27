"use client";

import { CAL } from "../../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../../uni-myt/dibujo";
import { Foco, Maquina } from "../../uni-myt/maquina";
import { CicloPV } from "./GasFiguras";

/**
 * Figuras de los ejercicios del Tema 7 de Mecánica y Termodinámica (segundo principio y máquinas térmicas): máquinas entre
 * dos focos y ciclos. Los ciclos tienen la forma correcta de cada proceso, pero no siempre van a escala.
 */

export const MotorBasicoFig = () => (
  <Lienzo label="Motor que absorbe 2000 julios y cede 1400">
    <Maquina tipo="motor" cal="foco caliente" fri="foco frío" c="2000 J" f="1400 J" w="W" />
  </Lienzo>
);

export const NeveraBasicaFig = () => (
  <Lienzo label="Máquina inversa que extrae 500 julios con 200 de trabajo">
    <Maquina tipo="inversa" cal="foco caliente" fri="foco frío" c="|Q_C|" f="500 J" w="200 J" />
  </Lienzo>
);

export const CarnotEstadosFig = () => (
  <CicloPV
    label="Ciclo de Carnot entre 500 y 300 kelvin"
    estados={{ A: [1.2, 6.2], B: [2.6, 2.8615], C: [5.5943, 0.798], D: [2.5819, 1.729] }}
    lados={[["A", "B", "T"], ["B", "C", "S"], ["C", "D", "T"], ["D", "A", "S"]]}
    rotulos={{ A: [-14, -2], B: [14, -8], C: [14, 10], D: [-10, 20], AB: [40, -8], BC: [34, -12], CD: [0, 26], DA: [-38, 18] }}
  />
);

export const OttoRelacionFig = () => (
  <CicloPV
    label="Ciclo de Otto"
    estados={{ A: [6, 0.7], B: [2, 3.259], C: [2, 6.285], D: [6, 1.35] }}
    lados={[["A", "B", "S"], ["B", "C", "V"], ["C", "D", "S"], ["D", "A", "V"]]}
    rotulos={{ A: [14, 12], B: [-15, 8], C: [-14, -2], D: [14, -6], BC: [-34, 6], CD: [36, -12], AB: [-12, 24], DA: [60, 7] }}
    xMarcas={[{ v: 2, label: "V_B" }, { v: 6, label: "9 V_B" }]}
  />
);

export const StirlingFig = () => (
  <CicloPV
    label="Ciclo de Stirling entre 300 y 600 kelvin"
    estados={{ A: [5.6, 1.5], B: [2.8, 3], C: [2.8, 6], D: [5.6, 3] }}
    lados={[["A", "B", "T"], ["B", "C", "V"], ["C", "D", "T"], ["D", "A", "V"]]}
    rotulos={{ A: [14, 12], B: [-15, 8], C: [-14, -2], D: [14, -6], BC: [-34, 6], CD: [40, -12], AB: [-14, 24], DA: [28, 6] }}
    xMarcas={[{ v: 2.8, label: "V" }, { v: 5.6, label: "2V" }]}
  />
);

export const CincoKwFig = () => (
  <Lienzo label="Motor de 5 kilovatios con rendimiento 0,25">
    <Maquina tipo="motor" cal="foco caliente" fri="foco frío" c="calor consumido" f="7,5 kJ por ciclo" w="5 kW" />
  </Lienzo>
);

export const VaporFig = () => (
  <Lienzo label="Motor que cede calor a un depósito de agua y vapor">
    <Maquina tipo="motor" cal="foco caliente" fri="agua y vapor; 100 °C" c="Q_C" f="|Q_F|" w="56 250 J" ancho={220} />
  </Lienzo>
);

export const SerieFig = () => (
  <Lienzo label="Dos máquinas de Carnot en serie entre tres focos">
    <Foco x={190} y={14} h={32} tipo="c" label="550 K" />
    <Foco x={190} y={142} h={32} tipo="c" label="T" />
    <Foco x={190} y={272} h={32} tipo="f" label="250 K" />
    {([["A", 94], ["B", 223]] as const).map(([t, y]) => (
      <g key={t}>
        <FlechaPx x1={190} y1={y - 47} x2={190} y2={y - 23} color={CAL.bad} width={5} />
        <circle cx={190} cy={y} r={21} fill="#f1f5f9" stroke={CAL.axis} strokeWidth={2.2} />
        <T x={190} y={y + 7} size={19} bold>{t}</T>
        <FlechaPx x1={190} y1={y + 22} x2={190} y2={y + 46} color={CAL.f} width={5} />
        <FlechaPx x1={213} y1={y} x2={280} y2={y} color={CAL.g} width={5} />
        <T x={290} y={y + 6} size={18} bold color={CAL.g} anchor="start">{`W_${t}`}</T>
      </g>
    ))}
    <T x={174} y={66} size={18} bold color={CAL.bad} anchor="end">418 J</T>
    <T x={174} y={264} size={18} bold color={CAL.f} anchor="end">{"|Q'_F|"}</T>
  </Lienzo>
);

export const HieloCarnotFig = () => (
  <Lienzo label="Refrigerador que saca calor del agua y lo cede a una habitación">
    <Maquina tipo="inversa" cal="habitación; 20 °C" fri="agua y hielo; 0 °C" c="|Q_C|" f="Q_F" w="|W|" />
  </Lienzo>
);

export const FrigoSeisFig = () => (
  <Lienzo label="Frigorífico que cede 360 kilojulios por minuto">
    <Maquina tipo="inversa" cal="habitación; 27 °C" fri="interior; 4 °C" c="360 kJ/min" f="calor extraído" w="2 kW" />
  </Lienzo>
);

export const FrigoCuatroFig = () => (
  <Lienzo label="Refrigerador que cede 450 vatios y consume 270">
    <Maquina tipo="inversa" cal="habitación; 27 °C" fri="interior; 0 °C" c="450 W" f="calor extraído" w="270 W" />
  </Lienzo>
);

export const CarnotInversoFig = () => (
  <CicloPV
    label="Ciclo de Carnot en sentido antihorario"
    estados={{ A: [1.2, 6.2], B: [2.6, 2.8615], C: [5.5943, 0.798], D: [2.5819, 1.729] }}
    lados={[["A", "D", "S"], ["D", "C", "T"], ["C", "B", "S"], ["B", "A", "T"]]}
    rotulos={{ A: [-14, -2], B: [14, -8], C: [14, 10], D: [-10, 20], BA: [48, -8], CB: [34, -12], DC: [0, 26], AD: [-38, 18] }}
  />
);

export const BombaFig = () => (
  <Lienzo label="Bomba de calor que calienta una vivienda de noche">
    <Maquina tipo="inversa" cal="vivienda; 20 °C" fri="calle; −5 °C" c="10⁶ kJ" f="Q_F" w="|W|" />
  </Lienzo>
);

export const CincuentaBarFig = () => (
  <CicloPV
    label="Ciclo: compresión isoterma, isócora y expansión adiabática, de 1 a 50 bar"
    estados={{ A: [6.3, 1.1], B: [1.9, 3.6474], C: [1.9, 6.2] }}
    lados={[["A", "B", "T"], ["B", "C", "V"], ["C", "A", "S"]]}
    rotulos={{ A: [13, 14], B: [-15, 8], C: [-13, -2], BC: [-33, 6], AB: [-8, 25], CA: [26, -14] }}
    yMarcas={[{ v: 1.1, label: "1" }, { v: 6.2, label: "50" }]}
    unidades={["V", "p (bar)"]}
  />
);

export const DoceBarFig = () => (
  <CicloPV
    label="Ciclo: compresión isoterma, isócora y expansión adiabática, de 0,5 a 12 bar"
    estados={{ A: [6.3, 1.1], B: [1.9, 3.6474], C: [1.9, 6.2] }}
    lados={[["A", "B", "T"], ["B", "C", "V"], ["C", "A", "S"]]}
    rotulos={{ A: [13, 14], B: [-15, 8], C: [-13, -2], BC: [-33, 6], AB: [-8, 25], CA: [26, -14] }}
    yMarcas={[{ v: 1.1, label: "0,5" }, { v: 6.2, label: "12" }]}
    unidades={["V", "p (bar)"]}
  />
);

export const DosIsotermasFig = () => (
  <CicloPV
    label="Ciclo con dos isotermas, una isobara y una isócora"
    estados={{ A: [6.2, 1.1], B: [1.137, 6], C: [3.41, 6], D: [6.2, 3.3] }}
    lados={[["A", "B", "T"], ["B", "C", "p"], ["C", "D", "T"], ["D", "A", "V"]]}
    rotulos={{ A: [13, 14], B: [-13, -2], C: [6, -8], D: [14, -6], BC: [0, 20], CD: [40, -12], DA: [28, 6], AB: [-10, 25] }}
    yMarcas={[{ v: 1.1, label: "1" }, { v: 6, label: "10" }]}
    unidades={["V", "p (bar)"]}
  />
);

export const PistonBloqueadoFig = () => (
  <CicloPV
    label="Ciclo: isobara, isócora e isoterma"
    estados={{ A: [2.1, 6], B: [6.3, 6], C: [6.3, 2] }}
    lados={[["A", "B", "p"], ["B", "C", "V"], ["C", "A", "T"]]}
    rotulos={{ A: [-13, -2], B: [13, -2], C: [14, 12], AB: [0, -12], BC: [28, 6], CA: [-18, 25] }}
    xMarcas={[{ v: 2.1, label: "150" }, { v: 6.3, label: "450" }]}
    yMarcas={[{ v: 2, label: "100" }, { v: 6, label: "300" }]}
    unidades={["V (cm³)", "p (kPa)"]}
  />
);

export const HelioFig = () => (
  <CicloPV
    label="Ciclo: isócora, isoterma e isobara"
    estados={{ A: [1.3, 1.2], B: [1.3, 6], C: [6.5, 1.2] }}
    lados={[["A", "B", "V"], ["B", "C", "T"], ["C", "A", "p"]]}
    rotulos={{ A: [-13, 14], B: [-4, -8], C: [14, -6], AB: [-33, 6], BC: [32, -14], CA: [0, 20] }}
    xMarcas={[{ v: 1.3, label: "1200" }, { v: 6.5, label: "V_C" }]}
    yMarcas={[{ v: 1.2, label: "1" }, { v: 6, label: "5" }]}
    unidades={["V (cm³)", "p (atm)"]}
  />
);

export const Carnot720Fig = () => (
  <CicloPV
    label="Ciclo de Carnot con los volúmenes de A, C y D"
    estados={{ A: [1.2, 6.2], B: [2.6, 2.8615], C: [5.5943, 0.798], D: [2.5819, 1.729] }}
    lados={[["A", "B", "T"], ["B", "C", "S"], ["C", "D", "T"], ["D", "A", "S"]]}
    rotulos={{ A: [-14, -2], B: [14, -8], C: [14, 10], D: [-10, 20], AB: [40, -8], BC: [34, -12], CD: [0, 26], DA: [-38, 18] }}
  />
);

export const MitadFig = () => (
  <CicloPV
    label="Ciclo: compresión isoterma, isócora y expansión adiabática"
    estados={{ 1: [5.8, 1.7], 2: [2.9, 3.4], 3: [2.9, 5.4] }}
    lados={[["1", "2", "T"], ["2", "3", "V"], ["3", "1", "S"]]}
    rotulos={{ 1: [13, 14], 2: [-15, 8], 3: [-13, -2], 23: [-33, 6], 12: [-10, 25], 31: [28, -14] }}
    xMarcas={[{ v: 2.9, label: "V/2" }, { v: 5.8, label: "V" }]}
  />
);

export const SeiscientosFig = () => (
  <CicloPV
    label="Ciclo: isócora, adiabática e isobara"
    estados={{ 1: [3, 3], 2: [3, 6], 3: [4.922, 3] }}
    lados={[["1", "2", "V"], ["2", "3", "S"], ["3", "1", "p"]]}
    rotulos={{ 1: [-13, 14], 2: [-13, -2], 3: [14, 10], 12: [-33, 6], 23: [30, -10], 31: [0, 22] }}
    yMarcas={[{ v: 3, label: "1" }, { v: 6, label: "2" }]}
    unidades={["V", "p (atm)"]}
  />
);

export const DosMilFig = () => (
  <CicloPV
    label="Ciclo: compresión isoterma, isócora y expansión adiabática, hasta 2000 grados"
    estados={{ A: [6.3, 1.1], B: [1.9, 3.6474], C: [1.9, 6.2] }}
    lados={[["A", "B", "T"], ["B", "C", "V"], ["C", "A", "S"]]}
    rotulos={{ A: [13, 14], B: [-15, 8], C: [-13, -2], BC: [-33, 6], AB: [-8, 25], CA: [26, -14] }}
  />
);

export const UnLitroFig = () => (
  <CicloPV
    label="Ciclo: isobara, isoterma, isobara y adiabática"
    estados={{ 1: [1.05, 5.8], 2: [3.15, 5.8], 3: [6.3, 2.9], 4: [1.591, 2.9] }}
    lados={[["1", "2", "p"], ["2", "3", "T"], ["3", "4", "p"], ["4", "1", "S"]]}
    rotulos={{ 1: [-13, -2], 2: [6, -8], 3: [14, 10], 4: [-10, 20], 12: [0, 20], 23: [34, -14], 34: [0, 20], 41: [34, 16] }}
    xMarcas={[{ v: 1.05, label: "1" }, { v: 3.15, label: "3" }, { v: 6.3, label: "6" }]}
    yMarcas={[{ v: 2.9, label: "2" }, { v: 5.8, label: "4" }]}
    unidades={["V (L)", "p (atm)"]}
  />
);

export const OttoExamenFig = () => (
  <CicloPV
    label="Ciclo con dos isócoras y dos adiabáticas"
    estados={{ 1: [6, 1.35], 2: [6, 0.7], 3: [2, 3.259], 4: [2, 6.285] }}
    lados={[["1", "2", "V"], ["2", "3", "S"], ["3", "4", "V"], ["4", "1", "S"]]}
    rotulos={{ 1: [14, -6], 2: [14, 12], 3: [-15, 8], 4: [-14, -2], 34: [-34, 6], 41: [36, -12], 23: [-12, 24], 12: [60, 7] }}
  />
);

export const BraytonFig = () => (
  <CicloPV
    label="Ciclo de Brayton: dos isobaras y dos adiabáticas"
    estados={{ 1: [1, 6], 2: [2.3, 6], 3: [6.1916, 1.5], 4: [2.692, 1.5] }}
    lados={[["1", "2", "p"], ["2", "3", "S"], ["3", "4", "p"], ["4", "1", "S"]]}
    rotulos={{ 1: [-13, -2], 2: [6, -10], 3: [14, 12], 4: [-10, 20], 12: [0, 22], 23: [36, -12], 34: [0, 22], 41: [-32, 20] }}
  />
);

export const GammaFig = () => (
  <CicloPV
    label="Ciclo inverso: compresión isoterma, expansión adiabática y expansión isobárica"
    estados={{ A: [6.6, 1.5], B: [1.65, 6], C: [4.7, 1.5] }}
    lados={[["A", "B", "T"], ["B", "C", "S"], ["C", "A", "p"]]}
    rotulos={{ A: [14, 12], B: [-13, -2], C: [-8, 24], AB: [34, -14], BC: [-22, 22], CA: [0, 24] }}
    yMarcas={[{ v: 1.5, label: "1" }, { v: 6, label: "4" }]}
    unidades={["V", "p (atm)"]}
  />
);
