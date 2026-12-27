"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { weibull } from "./distribuciones";
import { LEVEL } from "./tema3";
import { C08_DOUBTS } from "./tema3-dudas";

/** Estadística; Tema 3; 8. Weibull. */

const r = String.raw;
const W2 = weibull(2, 100);
const W1 = weibull(1, 100);
const MARCAS = [50, 100, 150, 200].map((v) => ({ v, label: String(v) }));

function FormaFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="Densidad de Weibull de escala 100 con forma 2 y con forma 1" dist={W2} variable="t" desde={0} hasta={240} xMarcas={MARCAS}>
      {(e) => (
        <>
          <Rotulo e={e} x={112} y={0.0078} size={20} bold anchor="start" color={CAL.f}>k = 2</Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={W1.f} color={CAL.g} width={3} />
              <Rotulo e={e} x={17} y={0.0094} size={19} bold anchor="start" color={CAL.g}>k = 1: exponencial</Rotulo>
            </>
          )}
        </>
      )}
    </CurvaDist>
  );
}

const TASAS = [
  { k: 2, color: CAL.bad, texto: "k = 2: se desgasta", x: 0.98, y: 2.3, anchor: "end" as const },
  { k: 1, color: CAL.f, texto: "k = 1: ni mejora ni empeora", x: 1.58, y: 1.12, anchor: "end" as const },
  { k: 0.5, color: CAL.ok, texto: "k = 0,5: mejora", x: 1.58, y: 0.6, anchor: "end" as const },
];

function TasaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Tasa de fallo según la forma: crece con k mayor que 1, es constante con k = 1 y baja con k menor que 1" vista={{ xMin: 0, xMax: 1.65, yMin: 0, yMax: 3.4 }} yMarcas={[]} xMarcas={[]} xLabel="tiempo" yLabel="h(t)" sinCuadricula>
      {(e) => (
        <>
          {TASAS.slice(0, beat + 1).map(({ k, color, texto, x, y, anchor }) => (
            <g key={k}>
              <Curva e={e} f={(t) => k * t ** (k - 1)} from={0.01} color={color} width={3.2} />
              <Rotulo e={e} x={x} y={y} size={20} bold anchor={anchor} color={color}>{texto}</Rotulo>
            </g>
          ))}
        </>
      )}
    </Grafica>
  );
}

export default function C08Weibull() {
  return (
    <Leccion
      id="est3-08"
      title="Weibull"
      level={LEVEL}
      dudas={C08_DOUBTS}
      onReset={() => undefined}
      teoria={[
        {
          titulo: "Una exponencial con forma",
          eyebrow: "duración de una pieza",
          figura: (beat) => <FormaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>La <strong>Weibull</strong> describe la duración de una pieza. Tiene dos parámetros: la forma k y la escala λ, que va en unidades de tiempo.</p>
              <p>Aquí, la escala es λ = 100 horas.</p>
            </Fragment>,
            <Fragment key="b">
              <p>Con k = 1 es una exponencial de media λ: la exponencial es un caso particular de la Weibull.</p>
              <Note tone="red">En la Weibull, λ es un tiempo. En la exponencial, λ es la inversa de un tiempo. Misma letra, papeles contrarios.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Fallar antes o después",
          eyebrow: "la función de distribución",
          figura: (beat) => <CurvaDist label="Weibull de forma 2 y escala 100 con el límite en 50 horas" dist={W2} variable="T" desde={0} hasta={240} xMarcas={MARCAS} zona={{ tipo: beat === 0 ? "izquierda" : "derecha", x: 50 }} color={beat === 0 ? CAL.f : CAL.g} />,
          textos: [
            <Fragment key="a">
              <p>La probabilidad de fallar antes de t es la acumulada:</p>
              <Formula tex={r`F(t) = 1 - e^{-(t/\lambda)^k}`} />
              <Formula tex={r`F(50) = 1 - e^{-(50/100)^2} \approx 0{,}2212`} />
            </Fragment>,
            <Fragment key="b">
              <p>La de seguir funcionando es lo que queda. Se llama <strong>fiabilidad</strong>:</p>
              <Formula tex={r`R(t) = P(T > t) = e^{-(t/\lambda)^k}`} />
              <Note>Primero la división, después la potencia y al final la exponencial.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "¿Se desgasta?",
          eyebrow: "la tasa de fallo",
          figura: (beat) => <TasaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>La <strong>tasa de fallo</strong> h(t) mide el riesgo de fallar justo ahora si la pieza ha aguantado hasta t.</p>
              <Formula tex={r`h(t) = \dfrac{f(t)}{R(t)} = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k - 1}`} />
              <p>Con k {">"} 1, crece: la pieza se desgasta.</p>
            </Fragment>,
            <p key="b">Con k = 1 es constante: la pieza no envejece. Es la exponencial, que no tiene memoria.</p>,
            <p key="c">Con k {"<"} 1 baja: fallan pronto las defectuosas y las que quedan son las buenas.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conocen la forma k y la escala λ, y se pide una probabilidad o si la pieza se desgasta.",
        caption: "El tiempo t y la escala λ, en la misma unidad.",
        steps: [
          { tex: r`u = \left(\dfrac{t}{\lambda}\right)^k`, reason: "Calcula primero el exponente y guárdalo con todos los decimales." },
          { tex: r`P(T \le t) = 1 - e^{-u}`, reason: "Falla antes de t." },
          { tex: r`P(T > t) = e^{-u}`, reason: "Sigue funcionando en t." },
          { tex: r`h(t) = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k - 1}`, reason: "Tasa de fallo. Con k mayor que 1 crece y la pieza se desgasta; con k = 1 no cambia; con k menor que 1, baja." },
        ],
      }}
    />
  );
}
