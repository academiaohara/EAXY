"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Tabla } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { GraficaAjuste } from "./ajuste";
import type { Punto2 } from "./metodos-4";
import { LEVEL } from "./tema4";
import { D07_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 7. Linealizar. */

const f = (x: number) => 2 * x * Math.exp(-0.3 * x);
const xs = [1, 2, 3, 4];
const ruido = [1.04, 0.97, 1.03, 0.98];
const datos: Punto2[] = xs.map((x, k) => [x, f(x) * ruido[k]!]);
const rectos: Punto2[] = datos.map(([x, y]) => [x, Math.log(y / x)]);
const recta = (x: number) => Math.log(2) - 0.3 * x;

function Curvo({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="Datos y el modelo a por x por exponencial de menos b x" vista={{ xMin: -0.3, xMax: 4.6, yMin: -0.3, yMax: 3.1 }} puntos={datos}
      curvas={beat >= 1 ? [{ f, from: 0 }] : []} residuos={beat >= 1 ? f : undefined}>
      {(e) => <Rotulo e={e} x={2.4} y={2.85} size={20} bold anchor="middle" color={CAL.f}>y = a x exp(−bx)</Rotulo>}
    </GraficaAjuste>
  );
}

function Enderezar({ beat }: { beat: number }) {
  return beat === 0 ? (
    <GraficaAjuste label="En los ejes x, y los datos forman una curva" vista={{ xMin: -0.3, xMax: 4.6, yMin: -0.3, yMax: 3.1 }} puntos={datos} curvas={[{ f, from: 0 }]}>
      {(e) => <Rotulo e={e} x={2.4} y={2.85} size={20} bold anchor="middle">curva</Rotulo>}
    </GraficaAjuste>
  ) : (
    <GraficaAjuste label="En los ejes x, z los datos casi forman una recta" vista={{ xMin: -0.3, xMax: 4.6, yMin: -0.8, yMax: 1 }} puntos={rectos} curvas={[{ f: recta, color: CAL.ok }]} yLabel="z">
      {(e) => <Rotulo e={e} x={2.4} y={0.75} size={20} bold anchor="middle" color={CAL.ok}>z = ln(y / x); recta</Rotulo>}
    </GraficaAjuste>
  );
}

function Cambios() {
  return (
    <Lienzo label="Tabla de modelos y el cambio de variable que los convierte en rectas">
      <T x={240} y={34} size={20} bold>Cambios más habituales</T>
      <Tabla x={20} y={56} cols={[{ w: 140, head: "modelo" }, { w: 150, head: "ordenada" }, { w: 150, head: "abscisa" }]} rh={46} size={18} headSize={16}
        filas={[["y = a·x·exp(−bx)", "ln(y/x)", "x"], ["y = a·exp(bx)", "ln y", "x"], ["y = a·xᵇ", "ln y", "ln x"], ["y = a/(x + b)", "y", "x·y"], ["y = a/(x + b)", "1/y", "x"]]} />
    </Lienzo>
  );
}

export default function D07Linealizar() {
  return (
    <Leccion
      id="num4-07"
      title="Linealizar"
      level={LEVEL}
      dudas={D07_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "El coeficiente está dentro",
          eyebrow: "sistema no lineal",
          figura: (beat) => <Curvo beat={beat} />,
          textos: [
            <p key="a">En y = a x exp(−bx), la b está en el exponente: no hay matriz X que valga.</p>,
            <Fragment key="b">
              <p>El mínimo se plantea derivando la suma de cuadrados respecto de cada incógnita.</p>
              <Formula tex={String.raw`\dfrac{\partial E}{\partial a} = 0 ; \quad \dfrac{\partial E}{\partial b} = 0`} />
              <Note>Ese sistema no es lineal: se deja planteado o se resuelve con Newton.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "El cambio que lo endereza",
          eyebrow: "tomar logaritmos",
          figura: (beat) => <Enderezar beat={beat} />,
          textos: [
            <p key="a">Para resolverlo a mano, se cambia de variable.</p>,
            <Fragment key="b">
              <p>Dividiendo entre x y tomando logaritmos queda una recta.</p>
              <Formula tex={String.raw`\ln\dfrac{y}{x} = \ln a - b\,x`} />
              <Note tone="red">El resultado es parecido al del problema original, pero no idéntico: se minimiza el error en z.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Otros cambios",
          eyebrow: "elegir ejes",
          figura: () => <Cambios />,
          textos: [
            <p key="a">Cada modelo tiene su cambio. La idea es dejarlo como Y = A + B X.</p>,
            <p key="b">Con y = a/(x + b) se puede invertir, o multiplicar y usar x·y como variable.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: linealizar",
        lead: "Datos: los puntos y el modelo no lineal.",
        caption: "No olvides deshacer el cambio: la recta no da a y b directamente.",
        steps: [
          { tex: String.raw`Y = A + B X`, reason: "Transformamos el modelo hasta que sea una recta." },
          { tex: String.raw`B = \dfrac{\sum X Y - m \bar X \bar Y}{\sum X^2 - m \bar X^2} ; \quad A = \bar Y - B \bar X`, reason: "Ajustamos la recta con los datos transformados." },
          { tex: String.raw`A, B \Rightarrow a, b`, reason: "Deshacemos el cambio de coeficientes." },
        ],
      }}
    />
  );
}
