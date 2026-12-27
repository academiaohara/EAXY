"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Segmento, Punto, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Recipiente } from "./recipiente";
import { C04_DOUBTS } from "./tema3-dudas";
import { LEVEL } from "./tema3";

/** Química; Tema 3; 4. Propiedades de los líquidos. */

function VaporFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos recipientes cerrados a la misma temperatura: el éter tiene más vapor que el agua">
      <Recipiente x={60} y={50} w={130} h={200} nivel={1} embolo={false} liquido={0.3} vapor={beat >= 1 ? 4 : 0} />
      <Recipiente x={290} y={50} w={130} h={200} nivel={1} embolo={false} liquido={0.3} vapor={beat >= 1 ? 14 : 0} />
      <T x={125} y={282} size={19} bold>agua</T>
      <T x={355} y={282} size={19} bold>éter</T>
      {beat >= 1 && (
        <>
          <T x={125} y={34} size={17} color={CAL.muted}>poco vapor</T>
          <T x={355} y={34} size={17} color={CAL.muted}>mucho vapor</T>
        </>
      )}
    </Lienzo>
  );
}

/** Curvas esquemáticas que pasan por el punto de ebullición normal de cada líquido. */
const curvaPv = (teb: number) => (t: number) => 760 * Math.exp(4400 * (1 / (teb + 273) - 1 / (t + 273)));

function HervirFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Presión de vapor frente a la temperatura: hierve al llegar a 760 milímetros de mercurio"
      vista={{ xMin: -4, xMax: 122, yMin: -40, yMax: 1100 }} area={{ left: 58, right: 466, top: 16, bottom: 286 }}
      xLabel="T (°C)" yLabel="p (mmHg)" sinCuadricula
      xMarcas={[{ v: 35, label: "35" }, { v: 100, label: "100" }]} yMarcas={[{ v: 760, label: "760" }]}>
      {(e) => (
        <>
          <Curva e={e} f={curvaPv(35)} from={0} to={45} color={CAL.g} width={3} />
          <Curva e={e} f={curvaPv(100)} from={0} to={111} color={CAL.f} width={3} />
          <Rotulo e={e} x={33} y={950} size={18} bold color={CAL.g}>éter</Rotulo>
          <Rotulo e={e} x={96} y={950} size={18} bold color={CAL.f}>agua</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[0, 760]} b={[122, 760]} color={CAL.bad} width={1.6} dashed />
              <Punto e={e} x={35} y={760} color={CAL.g} />
              <Punto e={e} x={100} y={760} color={CAL.f} />
              <Rotulo e={e} x={67} y={820} size={17} color={CAL.muted}>presión exterior</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function MeniscoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Menisco cóncavo del agua y convexo del mercurio en dos tubos de vidrio">
      <path d="M90 130 Q140 176 190 130 L190 268 H90 Z" fill="#bae6fd" />
      <path d="M290 156 Q340 108 390 156 L390 268 H290 Z" fill="#cbd5e1" />
      <path d="M90 130 Q140 176 190 130" fill="none" stroke={CAL.f} strokeWidth={3} />
      <path d="M290 156 Q340 108 390 156" fill="none" stroke={CAL.muted} strokeWidth={3} />
      <path d="M90 60 V270 H190 V60 M290 60 V270 H390 V60" fill="none" stroke={CAL.ink} strokeWidth={3} />
      <T x={140} y={300} size={18} bold>agua: cóncavo</T>
      <T x={340} y={300} size={18} bold>mercurio: convexo</T>
      {beat >= 1 && (
        <>
          <T x={140} y={40} size={17} color={CAL.p} bold>gana la adhesión</T>
          <T x={340} y={40} size={17} color={CAL.p} bold>gana la cohesión</T>
        </>
      )}
    </Lienzo>
  );
}

export default function C04Liquidos() {
  return (
    <Leccion
      id="qca3-04"
      title="Propiedades de los líquidos"
      level={LEVEL}
      dudas={C04_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Presión de vapor",
          eyebrow: "líquidos volátiles",
          textos: [
            <p key="a">En un recipiente cerrado, parte del líquido se evapora hasta que se evapora y se condensa al mismo ritmo.</p>,
            <Fragment key="b">
              <p>La presión de ese vapor es la <strong>presión de vapor</strong>. Cuanto más débiles son las fuerzas entre moléculas, mayor es.</p>
              <Note tone="blue">Mucha presión de vapor: líquido volátil.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VaporFigure beat={beat} />,
        },
        {
          titulo: "Cuándo hierve",
          eyebrow: "igualar la presión",
          textos: [
            <p key="a">La presión de vapor crece mucho con la temperatura.</p>,
            <Fragment key="b">
              <p>El líquido <strong>hierve</strong> cuando su presión de vapor iguala la presión exterior. A 1 atm, al llegar a 760 mmHg.</p>
              <Note tone="blue">El más volátil hierve antes.</Note>
            </Fragment>,
          ],
          figura: (beat) => <HervirFigure beat={beat} />,
        },
        {
          titulo: "Fluir, superficie y menisco",
          eyebrow: "tres nombres",
          textos: [
            <Fragment key="a">
              <p><strong>Viscosidad</strong>: resistencia a fluir. <strong>Tensión superficial</strong>: resistencia a ampliar la superficie. Las dos crecen con las fuerzas entre moléculas.</p>
              <p>En un tubo, la superficie se curva: es el menisco.</p>
            </Fragment>,
            <p key="b">Depende de qué atracción gana: la del líquido consigo mismo (<strong>cohesión</strong>) o con la pared (<strong>adhesión</strong>).</p>,
          ],
          figura: (beat) => <MeniscoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: comparar dos líquidos",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se conocen dos líquidos. Se pide cuál tiene mayor presión de vapor, viscosidad o tensión superficial.",
        caption: "La presión de vapor va al revés que todas las demás.",
        steps: [
          { tex: String.raw`\text{fuerzas de cada líquido}`, reason: "Se identifican antes de comparar." },
          { tex: String.raw`\text{más fuerzas} \Rightarrow \text{menos presión de vapor}`, reason: "Cuesta más escapar." },
          { tex: String.raw`\text{más fuerzas} \Rightarrow \text{más } T_{\text{eb}}\text{, viscosidad y tensión}`, reason: "Las tres suben juntas." },
          { tex: String.raw`p_{\text{vapor}} = p_{\text{ext}} \Rightarrow \text{hierve}`, reason: "Condición de ebullición a cualquier presión." },
        ],
      }}
    />
  );
}
