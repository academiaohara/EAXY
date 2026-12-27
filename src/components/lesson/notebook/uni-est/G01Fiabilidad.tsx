"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo } from "../uni-calc/grafica";
import { b, Diagrama, paralelo, serie } from "./bloques";
import { CurvaDist } from "./distribucion";
import { exponencial } from "./distribuciones";
import { LEVEL } from "./tema7";
import { G01_DOUBTS } from "./tema7-dudas";

/** Estadística; Tema 7; 1. Función de fiabilidad y tasa de fallo. */

const r = String.raw;
const VIDA = exponencial(0.2);

const h = (k: number) => (t: number) => (k / 4) * (Math.max(t, 0.05) / 4) ** (k - 1);
const CURVAS = [
  { k: 0.6, color: CAL.ok, texto: "k < 1: fallos de juventud", x: 3.9, y: 0.07 },
  { k: 1, color: CAL.f, texto: "k = 1: al azar", x: 5.6, y: 0.29 },
  { k: 2.5, color: CAL.bad, texto: "k > 1: desgaste", x: 0.3, y: 0.72 },
] as const;

function TasaFigure({ beat }: { beat: number }) {
  const hasta = beat === 0 ? 1 : 3;
  return (
    <Grafica label="Tres formas de la tasa de fallo: decreciente, constante y creciente" vista={{ xMin: 0, xMax: 8, yMin: 0, yMax: 0.8 }} xLabel="t" yLabel="h(t)" xMarcas={[]} yMarcas={[]} sinCuadricula>
      {(e) => (
        <>
          {CURVAS.filter((c) => (beat === 0 ? c.k === 2.5 : true)).slice(0, hasta).map((c) => (
            <g key={c.k}>
              <Curva e={e} f={h(c.k)} from={c.k < 1 ? 0.15 : 0} to={c.k > 1 ? 4.6 : 8} color={c.color} width={3.4} />
              <Rotulo e={e} x={c.x} y={c.y} size={18} bold anchor="start" color={c.color}>{beat === 0 ? "h crece: se desgasta" : c.texto}</Rotulo>
            </g>
          ))}
        </>
      )}
    </Grafica>
  );
}

const A = b("A");
const B = b("B");
const REGLAS = [
  { s: A, texto: "un suceso: A funciona o no" },
  { s: serie(A, B), texto: "A y B: hacen falta los dos" },
  { s: paralelo(A, B), texto: "A o B: basta uno" },
];

export default function G01Fiabilidad() {
  return (
    <Leccion
      id="est7-01"
      title="Fiabilidad y tasa de fallo"
      level={LEVEL}
      dudas={G01_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Seguir funcionando en t",
          eyebrow: "R y F",
          figura: (beat) => (
            <CurvaDist label="El área antes de t es F y el área después es la fiabilidad R" dist={VIDA} variable="T" hasta={20}
              zona={beat === 0 ? { tipo: "derecha", x: 4 } : { tipo: "izquierda", x: 4 }} color={beat === 0 ? CAL.ok : CAL.bad}
              texto={beat === 0 ? "R(4): sigue funcionando" : "F(4): ya ha fallado"} />
          ),
          textos: [
            <Fragment key="a">
              <p>T es el tiempo de vida de una pieza. La <strong>fiabilidad</strong> R(t) es la probabilidad de que siga funcionando pasado el instante t.</p>
              <Formula tex={r`R(t) = P(T > t)`} />
            </Fragment>,
            <Fragment key="b">
              <p>Lo contrario es haber fallado antes: la función de distribución F(t). Las dos suman 1.</p>
              <Formula tex={r`R(t) = 1 - F(t)`} />
              <Note>R empieza en 1, nunca sube y tiende a 0.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "La tasa de fallo",
          eyebrow: "¿envejece?",
          figura: (beat) => <TasaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>La <strong>tasa de fallo</strong> h(t) mide el riesgo de fallar ahora para una pieza que ha llegado viva hasta t. f es la densidad de T.</p>
              <Formula tex={r`h(t) = \dfrac{f(t)}{R(t)}`} />
              <p>Si h crece, la pieza se degrada.</p>
            </Fragment>,
            <Fragment key="b">
              <p>En una Weibull de forma k y escala λ, k decide la forma. Con k = 1 es la exponencial: su tasa es constante, 1/λ, y no envejece.</p>
              <Formula tex={r`h(t) = \dfrac{k}{\lambda}\left(\dfrac{t}{\lambda}\right)^{k-1}`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Tres reglas de probabilidad",
          eyebrow: "lo que hace falta",
          figura: (beat) => {
            const paso = REGLAS[Math.min(beat, 2)]!;
            return (
              <Diagrama label={`Diagrama: ${paso.texto}`} sistema={paso.s} bw={80}>
                <text x={240} y={280} textAnchor="middle" fontSize={20} fill={CAL.ink}>{paso.texto}</text>
              </Diagrama>
            );
          },
          textos: [
            <Fragment key="a"><p>El <strong>complementario</strong>: la probabilidad de que no pase A.</p><Formula tex={r`P(\bar A) = 1 - P(A)`} /></Fragment>,
            <Fragment key="b"><p>Si A y B son <strong>independientes</strong>, para que pasen los dos se multiplica.</p><Formula tex={r`P(A \cap B) = P(A) \cdot P(B)`} /></Fragment>,
            <Fragment key="c"><p>Para que pase al menos uno: todo menos que no pase ninguno.</p><Formula tex={r`P(A \cup B) = 1 - P(\bar A) \cdot P(\bar B)`} /></Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conoce la distribución de la vida y se pide la fiabilidad, la tasa de fallo o si la pieza se degrada.",
        caption: "R, con el tiempo en las mismas unidades que λ.",
        steps: [
          { tex: r`F(t) = P(T \le t)`, reason: "Se identifica la distribución y se escribe su F." },
          { tex: r`R(t) = 1 - F(t)`, reason: "La fiabilidad es lo que falta hasta 1. En la Weibull queda una sola exponencial." },
          { tex: r`h(t) = \dfrac{f(t)}{R(t)}`, reason: "La tasa de fallo divide la densidad entre los supervivientes." },
          { tex: r`k > 1 \Rightarrow h \uparrow ; \quad k < 1 \Rightarrow h \downarrow`, reason: "Se concluye: tasa creciente es desgaste; decreciente, fallos al principio." },
        ],
      }}
    />
  );
}
