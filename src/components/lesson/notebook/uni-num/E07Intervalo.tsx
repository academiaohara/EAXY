"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { GraficaAreas } from "./areas";
import { LEVEL, curva } from "./tema5";
import { E07_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 7. Cambiar de intervalo; Gauss con 2 nodos. */

function Estirar({ beat, origen = -1 }: { beat: number; origen?: -1 | 0 }) {
  const x0 = 140;
  const x1 = 340;
  const ts = origen === -1 ? ["−1", "0", "1"] : ["0", "1/2", "1"];
  return (
    <Lienzo label="Cada punto del intervalo de partida va a su punto del intervalo de llegada">
      <T x={60} y={82} size={22} bold>t</T>
      <line x1={x0} y1={76} x2={x1} y2={76} stroke={CAL.g} strokeWidth={4} />
      <T x={60} y={246} size={22} bold>x</T>
      <line x1={90} y1={240} x2={430} y2={240} stroke={CAL.f} strokeWidth={4} />
      {[0, 1, 2].map((i) => {
        const t = x0 + i * 100;
        const x = 90 + i * 170;
        const ver = i === 1 ? beat >= 2 : beat >= 1;
        return (
          <g key={i}>
            <circle cx={t} cy={76} r={7} fill={CAL.g} />
            <T x={t} y={56} size={19}>{ts[i]!}</T>
            {ver && <line x1={t} y1={84} x2={x} y2={230} stroke={CAL.muted} strokeWidth={2} strokeDasharray="6 5" />}
            {ver && <circle cx={x} cy={240} r={7} fill={CAL.f} />}
            {ver && <T x={x} y={278} size={19}>{["a", "(a + b)/2", "b"][i]!}</T>}
          </g>
        );
      })}
    </Lienzo>
  );
}

function Gauss({ beat }: { beat: number }) {
  return (
    <GraficaAreas label="Gauss con dos nodos: área bajo la recta que pasa por dos puntos interiores" f={curva} vista={{ xMin: 0, xMax: 4, yMin: 0, yMax: 3 }} a={0.4} b={3.6}
      modo={beat >= 1 ? "gauss" : undefined}>
      {(e) => <Rotulo e={e} x={2} y={2.8} size={20} bold anchor="middle" color={beat >= 1 ? CAL.g : CAL.f}>{beat >= 1 ? "dos nodos interiores" : "área exacta"}</Rotulo>}
    </GraficaAreas>
  );
}

export default function E07Intervalo() {
  return (
    <Leccion
      id="num5-07"
      title="Cambiar de intervalo y Gauss"
      level={LEVEL}
      dudas={E07_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "De [−1, 1] a [a, b]",
          eyebrow: "cambio lineal",
          figura: (beat) => <Estirar beat={beat} />,
          textos: [
            <p key="a">La fórmula está en [−1, 1] y tu integral en [a, b].</p>,
            <p key="b">Los extremos van a los extremos.</p>,
            <Fragment key="c">
              <p>Y el centro al centro. Es estirar y desplazar:</p>
              <Formula tex={String.raw`x = \dfrac{a+b}{2} + \dfrac{b-a}{2}\, t`} />
              <Formula tex={String.raw`\int_a^b f(x)\, dx = \dfrac{b-a}{2} \int_{-1}^{1} f(x(t))\, dt`} />
              <Note tone="red">No olvides el factor (b − a)/2 que sale de dx.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Gauss con 2 nodos",
          eyebrow: "elegir bien los puntos",
          figura: (beat) => <Gauss beat={beat} />,
          textos: [
            <p key="a">Si además de los pesos eliges los nodos, dos puntos llegan mucho más lejos.</p>,
            <Fragment key="b">
              <p>Los mejores en [−1, 1] no son los extremos:</p>
              <Formula tex={String.raw`\int_{-1}^{1} g(t)\, dt \approx g\left(-\dfrac{1}{\sqrt{3}}\right) + g\left(\dfrac{1}{\sqrt{3}}\right)`} />
              <Note>Los dos pesos valen 1. Es exacta hasta grado 3.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Si parte de [0, 1]",
          eyebrow: "la misma idea",
          figura: (beat) => <Estirar beat={beat} origen={0} />,
          textos: [
            <p key="a">A veces la fórmula está dada en [0, 1].</p>,
            <p key="b">Otra vez, los extremos van a los extremos.</p>,
            <Fragment key="c">
              <p>El cambio es todavía más corto:</p>
              <Formula tex={String.raw`x = a + (b-a)\, t, \quad dx = (b-a)\, dt`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: pasar una fórmula a [a, b]",
        lead: "Te dan los nodos y pesos en [−1, 1] y una integral en [a, b].",
        caption: "Se mueven los nodos y se escalan los pesos.",
        steps: [
          { tex: String.raw`x_i = \dfrac{a+b}{2} + \dfrac{b-a}{2}\, t_i`, reason: "Cada nodo se lleva al nuevo intervalo." },
          { tex: String.raw`f(x_i)`, reason: "Se evalúa la función original en los nodos nuevos." },
          { tex: String.raw`\int_a^b f \approx \dfrac{b-a}{2} \sum A_i f(x_i)`, reason: "Se multiplica por el factor de escala." },
        ],
      }}
    />
  );
}
