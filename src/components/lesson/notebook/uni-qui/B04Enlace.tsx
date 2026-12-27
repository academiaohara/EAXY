"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Lewis } from "./lewis";
import { LEVEL } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";

/** Química; Tema 2; 4. Tipos de enlace. */
function Red({ x, y, metal }: { x: number; y: number; metal?: boolean }) {
  return (
    <g>
      {Array.from({ length: 9 }, (_, k) => {
        const cx = x + (k % 3) * 46;
        const cy = y + Math.floor(k / 3) * 46;
        const pos = metal || k % 2 === 0;
        return (
          <g key={k}>
            <circle cx={cx} cy={cy} r={pos ? 17 : 21} fill={pos ? CAL.badTint : CAL.fTint} stroke={pos ? CAL.bad : CAL.f} strokeWidth={2} />
            <T x={cx} y={cy + 6} size={18} bold>{pos ? "+" : "−"}</T>
          </g>
        );
      })}
      {metal && [[23, 23], [69, 23], [23, 69], [69, 69]].map(([dx, dy]) => <circle key={`${dx}-${dy}`} cx={x + dx!} cy={y + dy!} r={5} fill={CAL.ok} />)}
    </g>
  );
}

function Tipos({ beat }: { beat: number }) {
  return (
    <Lienzo label="Red iónica, molécula covalente y red metálica">
      <Red x={40} y={84} />
      <T x={86} y={250} size={20} bold>iónico</T>
      <T x={86} y={278} size={18}>KBr</T>
      {beat >= 1 && (
        <g>
          <Lewis atomos={[{ s: "H", x: 210, y: 130 }, { s: "Cl", x: 278, y: 130, pares: [90, 0, 270] }]} enlaces={[[0, 1, 1]]} />
          <T x={244} y={250} size={20} bold>covalente</T>
          <T x={244} y={278} size={18}>HCl</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Red x={352} y={84} metal />
          <T x={398} y={250} size={20} bold>metálico</T>
          <T x={398} y={278} size={18}>Na</T>
        </g>
      )}
    </Lienzo>
  );
}

function Molecular({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos moléculas separadas de PH3 frente a una red de iones de KBr">
      {[70, 180].map((y) => (
        <Lewis key={y} atomos={[{ s: "P", x: 120, y, pares: [90] }, { s: "H", x: 68, y }, { s: "H", x: 172, y }, { s: "H", x: 120, y: y + 50 }]} enlaces={[[0, 1, 1], [0, 2, 1], [0, 3, 1]]} />
      ))}
      <T x={120} y={288} size={19} bold>PH₃: moléculas</T>
      {beat >= 1 && (
        <g>
          <Red x={310} y={104} />
          <T x={356} y={288} size={19} bold>KBr: red, sin moléculas</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function B04Enlace() {
  return (
    <Leccion
      id="qca2-04"
      title="Tipos de enlace"
      level={LEVEL}
      dudas={B04_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Tres tipos",
          eyebrow: "quién se une con quién",
          textos: [
            <p key="a"><strong>Metal + no metal</strong>: el metal cede electrones y los iones se atraen en una red.</p>,
            <p key="b"><strong>No metal + no metal</strong>: comparten pares de electrones (covalente).</p>,
            <Fragment key="c">
              <p><strong>Metal solo</strong>: cationes fijos en la red y electrones que se mueven entre ellos.</p>
              <Note tone="red">No al revés: en un metal se mueven los electrones.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Tipos beat={beat} />,
        },
        {
          titulo: "¿Es una molécula?",
          eyebrow: "molécula o red",
          textos: [
            <p key="a">Una <strong>molécula</strong> es un grupo concreto de átomos unidos por enlaces covalentes.</p>,
            <p key="b">Un compuesto iónico no forma moléculas. Por eso tiene punto de fusión mucho más alto: hay que romper la red.</p>,
          ],
          figura: (beat) => <Molecular beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: tipo de enlace",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se conoce la fórmula; se pide el enlace y si es molécula.",
        caption: "En el punto de fusión, compara primero el tipo de enlace.",
        steps: [
          { tex: String.raw`\text{metal} + \text{no metal} \Rightarrow \text{iónico}`, reason: "Red de iones; no es molécula." },
          { tex: String.raw`\text{no metales} \Rightarrow \text{covalente}`, reason: "Molécula: entre ellas solo hay fuerzas débiles." },
          { tex: String.raw`\text{metales} \Rightarrow \text{metálico}`, reason: "Red de cationes con electrones libres." },
          { tex: String.raw`T_f(\text{iónico}) \gg T_f(\text{molecular})`, reason: "Romper una red iónica cuesta mucho más." },
        ],
      }}
    />
  );
}
