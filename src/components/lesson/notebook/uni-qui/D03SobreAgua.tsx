"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { BarrasP, GAS, VAPOR } from "./recipiente";
import { LEVEL } from "./tema4";
import { D03_DOUBTS } from "./tema4-dudas";

/** Química; Tema 4; 3. Gas recogido sobre agua. */


function CubaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Gas recogido sobre agua en una probeta invertida">
      <rect x={60} y={200} width={360} height={90} fill="#a5f3fc" />
      <path d="M60,170 V290 H420 V170" fill="none" stroke={CAL.axis} strokeWidth={2.4} />
      <rect x={200} y={40} width={90} height={230} fill="#a5f3fc" />
      <rect x={200} y={40} width={90} height={160} fill="#f1f5f9" />
      <path d="M200,270 V40 H290 V270" fill="none" stroke={CAL.axis} strokeWidth={2.4} />
      <path d="M20,120 H110 V255 H245 V225" fill="none" stroke="#94a3b8" strokeWidth={7} />
      {[0, 1, 2].map((k) => <circle key={k} cx={245} cy={222 - k * 7} r={3} fill={GAS} />)}
      {[[218, 70], [265, 90], [230, 130], [272, 165], [215, 170]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={5} fill={GAS} />)}
      {beat >= 1 && [[255, 60], [245, 110], [265, 135], [235, 185]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={5} fill="#fff" stroke={VAPOR} strokeWidth={2.8} />)}
      <T x={24} y={106} size={17} bold color={GAS} anchor="start">gas que llega</T>
      <T x={310} y={80} size={20} bold color={GAS} anchor="start">gas</T>
      {beat >= 1 && <T x={310} y={115} size={20} bold color={VAPOR} anchor="start">+ vapor de agua</T>}
      <T x={350} y={255} size={19} bold anchor="start">agua</T>
    </Lienzo>
  );
}

function RestaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La presión medida se reparte entre el gas seco y el vapor de agua">
      <BarrasP x={70} y={50} h={220} max={780} ancho={70} hueco={60} barras={[
        { label: "medida", p: 760, color: CAL.f, valor: "P_T" },
        { label: "agua", p: beat >= 1 ? 90 : 0, color: VAPOR, valor: beat >= 1 ? "P_v" : undefined },
        { label: "gas seco", p: beat >= 1 ? 670 : 0, color: GAS, valor: beat >= 1 ? "P_T − P_v" : undefined },
      ]} />
    </Lienzo>
  );
}

function TemperaturaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La presión de vapor del agua sube con la temperatura">
      <T x={240} y={32} size={19} bold>presión de vapor del agua, en mmHg</T>
      <BarrasP x={75} y={60} h={210} max={100} ancho={60} hueco={50} barras={[
        { label: "25 °C", p: 23.8, color: VAPOR, valor: "23,8" },
        { label: "30 °C", p: beat >= 1 ? 31.8 : 0, color: VAPOR, valor: beat >= 1 ? "31,8" : undefined },
        { label: "50 °C", p: beat >= 1 ? 92.6 : 0, color: VAPOR, valor: beat >= 1 ? "92,6" : undefined },
      ]} />
      <FlechaPx x1={120} y1={305} x2={360} y2={305} color={CAL.bad} width={3} />
    </Lienzo>
  );
}

export default function D03SobreAgua() {
  return (
    <Leccion id="qca4-03" title="Gas recogido sobre agua" level={LEVEL} dudas={D03_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Lo que hay en la probeta", eyebrow: "gas húmedo",
          textos: [
            <p key="a">El gas burbujea, desplaza el agua y queda arriba.</p>,
            <Fragment key="b"><p>Pero el agua se evapora: arriba hay dos gases, el que recoges y vapor de agua.</p><Formula tex={String.raw`P_T = P_{gas} + P_v`} /></Fragment>,
          ],
          figura: (beat) => <CubaFigure beat={beat} />,
        },
        {
          titulo: "Restar antes de contar moles", eyebrow: "gas seco",
          textos: [
            <p key="a">La presión que se mide es la de la mezcla.</p>,
            <Fragment key="b"><p>Quita la parte del agua. Con lo que queda se calculan los moles del gas.</p><Note tone="red">Si usas la presión total, salen moles de más. Es el fallo más típico.</Note></Fragment>,
          ],
          figura: (beat) => <RestaFigure beat={beat} />,
        },
        {
          titulo: "La presión de vapor es un dato", eyebrow: "solo de T",
          textos: [
            <p key="a">Te la dan en el enunciado, casi siempre en mmHg.</p>,
            <p key="b">Depende solo del líquido y de la temperatura: no del volumen ni de cuánto gas haya. Al calentar, sube.</p>,
          ],
          figura: (beat) => <TemperaturaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: gas sobre agua", lead: "Te dan el volumen recogido, la temperatura, la presión total y la de vapor.", caption: "Las dos presiones, en la misma unidad antes de restar.",
        steps: [
          { tex: String.raw`P_{gas} = P_T - P_v`, reason: "Presión del gas seco." },
          { tex: String.raw`n = \dfrac{P_{gas}V}{RT}`, reason: "Moles del gas recogido." },
          { tex: String.raw`m = nM \quad ; \quad M = \dfrac{m}{n}`, reason: "De moles a masa, o masa molar si te dan la masa." },
        ],
      }}
    />
  );
}
