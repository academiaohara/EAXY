"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Horizontal, Punto, Rotulo } from "../uni-calc/grafica";
import { Tabla } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 5. Error y número de intervalos. */

const derivada = (x: number) => 3.2 * Math.exp(0.3 - x) + 0.4;

function Cotas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cotas del error de las reglas compuestas">
      <T x={240} y={38} size={19} bold>Error de las compuestas</T>
      <Tabla x={40} y={62} cols={[{ w: 140, head: "regla" }, { w: 180, head: "cota" }, { w: 80, head: "orden" }]} rh={48} size={18} headSize={16}
        filas={[["trapecio", "(b − a) h² M₂ / 12", "h²"], ["punto medio", beat >= 1 ? "(b − a) h² M₂ / 6" : "", beat >= 1 ? "h²" : ""], ["Simpson", beat >= 2 ? "(b − a) h⁴ M₄ / 180" : "", beat >= 2 ? "h⁴" : ""]]}
        tono={() => ({ fill: CAL.card, color: CAL.ink })} />
      <T x={240} y={296} size={17} color={CAL.muted}>h = (b − a)/n, separación entre nodos</T>
    </Lienzo>
  );
}

function Maximo({ beat }: { beat: number }) {
  return (
    <Grafica label="El máximo del valor absoluto de la derivada en el intervalo" vista={{ xMin: -0.2, xMax: 3.2, yMin: 0, yMax: 4.4 }} xLabel="x" yLabel="|f″|"
      xMarcas={[{ v: 0.3, label: "a" }, { v: 3, label: "b" }]} yMarcas={beat >= 1 ? [{ v: 3.6, label: "M" }] : []}>
      {(e) => (
        <>
          <Curva e={e} f={derivada} width={3} from={0.3} to={3} />
          {beat >= 1 && <Horizontal e={e} y={3.6} />}
          {beat >= 1 && <Punto e={e} x={0.3} y={3.6} color={CAL.bad} r={7} />}
          {beat >= 1 && <Rotulo e={e} x={1.7} y={3.9} size={18} bold anchor="middle" color={CAL.bad}>ningún valor pasa de M</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function Redondeo({ beat }: { beat: number }) {
  const x = (n: number) => 60 + (n - 20) * 90;
  return (
    <Lienzo label="El número de subintervalos se redondea hacia arriba">
      <T x={240} y={46} size={20} bold>La cota pide n mayor que 21,3</T>
      <line x1={35} y1={170} x2={445} y2={170} stroke={CAL.axis} strokeWidth={2} />
      {[20, 21, 22, 23, 24].map((n) => (
        <g key={n}>
          <line x1={x(n)} y1={162} x2={x(n)} y2={178} stroke={CAL.axis} strokeWidth={2} />
          <T x={x(n)} y={204} size={19}>{String(n)}</T>
        </g>
      ))}
      <line x1={x(21.3)} y1={110} x2={x(21.3)} y2={176} stroke={CAL.bad} strokeWidth={3} />
      <T x={x(21.3)} y={100} size={17} color={CAL.bad}>21,3</T>
      {beat >= 1 && <circle cx={x(22)} cy={170} r={11} fill={CAL.ok} />}
      {beat >= 1 && <T x={240} y={255} size={19} bold color={CAL.ok}>trapecio: n = 22</T>}
      {beat >= 2 && <T x={240} y={292} size={18} bold color={CAL.p}>Simpson pide n par; con 22 ya lo es</T>}
    </Lienzo>
  );
}

export default function E05Error() {
  return (
    <Leccion
      id="num5-05"
      title="Error y número de intervalos"
      level={LEVEL}
      dudas={E05_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Las tres cotas",
          eyebrow: "cuánto puede fallar",
          figura: (beat) => <Cotas beat={beat} />,
          textos: [
            <p key="a">La cota dice lo máximo que puede fallar la regla. M₂ es el máximo de |f″| en [a, b].</p>,
            <p key="b">El punto medio compuesto usa rectángulos de ancho 2h.</p>,
            <Fragment key="c">
              <p>Simpson usa M₄, el máximo de la derivada cuarta, y baja mucho más deprisa.</p>
              <Note>Si f es un polinomio de grado 3 o menos, M₄ = 0: Simpson es exacto. Con rectas, trapecio y punto medio también.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Acotar la derivada",
          eyebrow: "hallar M",
          figura: (beat) => <Maximo beat={beat} />,
          textos: [
            <p key="a">Deriva f las veces que haga falta y mira su valor absoluto en [a, b].</p>,
            <Fragment key="b">
              <p>M es el mayor. Si la derivada es monótona, está en un extremo.</p>
              <Note>La siguiente derivada dice si es monótona: basta con que no cambie de signo.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Despejar n",
          eyebrow: "¿cuántos intervalos?",
          figura: (beat) => <Redondeo beat={beat} />,
          textos: [
            <p key="a">Impones cota menor que la tolerancia y despejas. Suele salir un n con decimales.</p>,
            <p key="b">Redondea siempre hacia arriba: con menos trozos la cota no se cumple.</p>,
            <Fragment key="c">
              <p>En Simpson, además, n tiene que ser par.</p>
              <Note tone="red">Si piden nodos, son n + 1.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: número de intervalos",
        lead: "Te dan f, el intervalo, la regla y el error admitido ε.",
        caption: "Redondea n hacia arriba, nunca al más cercano.",
        steps: [
          { tex: String.raw`\dfrac{(b-a)^3}{12\,n^2}\, M_2 < \varepsilon`, reason: "Se acota |f″| por M₂ y se escribe la cota del trapecio con h = (b − a)/n." },
          { tex: String.raw`n > \sqrt{\dfrac{(b-a)^3 M_2}{12\,\varepsilon}}`, reason: "Se despeja n." },
          { tex: String.raw`n > \sqrt[4]{\dfrac{(b-a)^5 M_4}{180\,\varepsilon}}`, reason: "Lo mismo en Simpson; después, al siguiente par." },
        ],
      }}
    />
  );
}
