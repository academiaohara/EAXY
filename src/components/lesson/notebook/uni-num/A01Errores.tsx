"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema1";
import { A01_DOUBTS } from "./tema1-dudas";
import { Eje, Marca, Tramo, escala } from "./tema1-piezas";

/** Métodos Numéricos; Tema 1; 1. Error absoluto y relativo. */

function DosErrores({ beat }: { beat: number }) {
  return (
    <Lienzo label="El mismo error de 1 cm en una pieza de 10 cm y en otra de 1000 cm">
      <T x={240} y={28} size={18} bold>El mismo fallo de 1 cm en dos medidas</T>
      {[
        { y: 66, w: 300, falta: 30, n: "pieza de 10 cm", r: "1 / 10 = 10 %" },
        { y: 196, w: 420, falta: 2, n: "pasillo de 1000 cm", r: "1 / 1000 = 0,1 %" },
      ].map((b) => (
        <g key={b.n}>
          <T x={30} y={b.y - 8} size={17} anchor="start">{b.n}</T>
          <rect x={30} y={b.y} width={b.w - b.falta} height={30} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} />
          <rect x={30 + b.w - b.falta} y={b.y} width={b.falta} height={30} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.6} />
          {beat >= 1 && <T x={240} y={b.y + 62} size={20} bold color={CAL.p}>{`error relativo: ${b.r}`}</T>}
        </g>
      ))}
      <T x={240} y={302} size={17} color={CAL.bad}>en rojo, lo que falta: 1 cm en los dos casos</T>
    </Lienzo>
  );
}

function Redondeado({ beat }: { beat: number }) {
  const x = escala(2, 2.2);
  return (
    <Lienzo label="Los números que se redondean a 2,1 llenan el intervalo de 2,05 a 2,15">
      <T x={240} y={40} size={18} bold>Dato recibido: a = 2,1</T>
      <Eje y={170} x={x} marcas={[{ v: 2, label: "2,0" }, { v: 2.05, label: "2,05" }, { v: 2.1, label: "2,1" }, { v: 2.15, label: "2,15" }, { v: 2.2, label: "2,2" }]} />
      {beat >= 1 && <Tramo x0={x(2.05)} x1={x(2.15)} y={170} />}
      <Marca x={x(2.1)} y={170} color={CAL.f} />
      {beat >= 1 && (
        <>
          <T x={240} y={130} size={18} bold color={CAL.p}>el valor exacto x está aquí dentro</T>
          <path d={`M ${x(2.1)} 224 H ${x(2.15)} M ${x(2.1)} 216 v 16 M ${x(2.15)} 216 v 16`} stroke={CAL.bad} strokeWidth={2} fill="none" />
          <T x={x(2.125)} y={254} size={18} bold color={CAL.bad}>δ = 0,05</T>
        </>
      )}
      {beat >= 2 && <T x={240} y={298} size={20} bold color={CAL.p}>e_r ≤ 0,05 / 2,05 ≈ 0,024</T>}
    </Lienzo>
  );
}

const campana = (t: number) => Math.exp(-t * t);

function SinPrimitiva({ beat }: { beat: number }) {
  return (
    <Grafica label="El área bajo e elevado a menos x al cuadrado existe, pero no hay primitiva elemental" vista={{ xMin: -0.3, xMax: 2.2, yMin: -0.12, yMax: 1.3 }} xLabel="x" yLabel="y">
      {(e) => (
        <>
          <AreaEntre e={e} f={campana} a={0} b={1} />
          <Curva e={e} f={campana} width={3} />
          <Rotulo e={e} x={0.9} y={1.1} size={18} bold anchor="start" color={CAL.f}>y = e^(−x²)</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={0.45} y={0.35} size={18} bold color={CAL.p}>≈ 0,7468</Rotulo>}
          {beat >= 1 && <Rotulo e={e} x={1.15} y={0.8} size={17} anchor="start" color={CAL.p}>el área se aproxima</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

export default function A01Errores() {
  return (
    <Leccion
      id="num1-01"
      title="Error absoluto y relativo"
      level={LEVEL}
      dudas={A01_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Dos maneras de medir el error",
          eyebrow: "exacto y aproximado",
          figura: (beat) => <DosErrores beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Si x es el valor exacto y a la aproximación, el <strong>error absoluto</strong> es la distancia entre los dos.</p>
              <Formula tex={String.raw`e = |x - a|`} />
            </Fragment>,
            <Fragment key="b">
              <p>El <strong>error relativo</strong> lo compara con el tamaño de lo que se mide. Es el que dice si el fallo es grande.</p>
              <Formula tex={String.raw`e_r = \dfrac{|x - a|}{|x|} \quad (x \ne 0)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Un dato redondeado",
          eyebrow: "acotar sin conocer x",
          figura: (beat) => <Redondeado beat={beat} />,
          textos: [
            <p key="a">Te dan a = 2,1 «obtenido por redondeo». No sabes cuánto vale x, así que no puedes calcular el error.</p>,
            <p key="b">Sí puedes acotarlo: x está a lo sumo a <strong>media unidad de la última cifra</strong> escrita. Aquí, δ = 0,05.</p>,
            <Fragment key="c">
              <p>Para el error relativo se divide entre el menor valor que puede tener |x|.</p>
              <Formula tex={String.raw`e \le \delta; \quad e_r \le \dfrac{\delta}{|a| - \delta}`} />
              <Note tone="red">Dividir entre el menor |x| posible da una cota que seguro que se cumple.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Por qué trabajamos con aproximaciones",
          eyebrow: "cuando no hay fórmula",
          figura: (beat) => <SinPrimitiva beat={beat} />,
          textos: [
            <p key="a">Hay problemas <strong>sin solución simbólica</strong>: e^(−x²) no tiene primitiva elemental y las ecuaciones de grado 5 o más no tienen fórmula general (Abel y Galois).</p>,
            <p key="b">Otras veces la fórmula existe pero cuesta demasiado, como en un sistema de miles de ecuaciones. Se calcula un número aproximado y se controla su error.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: acotar un dato",
        lead: "Te dan una aproximación a, redondeada con d decimales, y piden cotas de sus dos errores.",
        caption: "Sin conocer x solo hay cotas: se escribe ≤, no =.",
        steps: [
          { tex: String.raw`\delta = \dfrac{1}{2} \cdot 10^{-d}`, reason: "Media unidad de la última cifra escrita." },
          { tex: String.raw`x \in [a - \delta,\; a + \delta)`, reason: "Todos los números que se redondean a a." },
          { tex: String.raw`e = |x - a| \le \delta`, reason: "Cota del error absoluto." },
          { tex: String.raw`e_r = \dfrac{e}{|x|} \le \dfrac{\delta}{|a| - \delta}`, reason: "Numerador lo mayor posible y denominador lo menor posible." },
        ],
      }}
    />
  );
}
