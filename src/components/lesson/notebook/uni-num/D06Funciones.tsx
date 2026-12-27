"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { Tabla } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { GraficaAjuste } from "./ajuste";
import { minimosCuadrados, type Punto2 } from "./metodos-4";
import { LEVEL } from "./tema4";
import { D06_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 6. Ajustar con cualquier función. */

const puntos: Punto2[] = [[0, 1], [0.8, 2.6], [1.6, 2.9], [2.4, 2.4], [3, 1.4]];
const { ajuste } = minimosCuadrados([() => 1, Math.sin], puntos);
const parabola: Punto2[] = [[0.5, 0.2], [1, 0.45], [1.5, 1.2], [2, 1.9]];
const uno = minimosCuadrados([(x) => x * x], parabola).a[0]!;

function Seno({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="Datos ajustados con A más B por seno de x" vista={{ xMin: -0.3, xMax: 3.4, yMin: -0.3, yMax: 3.8 }} puntos={puntos}
      curvas={beat >= 1 ? [{ f: ajuste }] : []} residuos={beat >= 1 ? ajuste : undefined}>
      {(e) => <>{beat >= 1 && <Rotulo e={e} x={1.5} y={3.5} size={20} bold anchor="middle" color={CAL.f}>A + B sen x</Rotulo>}</>}
    </GraficaAjuste>
  );
}

function Columnas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cada función del modelo ocupa una columna de la matriz X">
      <T x={240} y={34} size={20} bold>y = A·1 + B·sen x</T>
      <Tabla x={90} y={60} cols={[{ w: 90, head: "dato" }, { w: 105, head: "columna 1" }, { w: 105, head: "columna 2" }]} rh={46} size={19} headSize={16}
        filas={[["x_1", "1", "sen x_1"], ["x_2", "1", "sen x_2"], ["x_3", "1", "sen x_3"]].map((f) => f.map((c) => c.replace("x_1", "x₁").replace("x_2", "x₂").replace("x_3", "x₃")))}
        tono={(_, j) => (beat >= 1 && j > 0 ? { fill: j === 1 ? CAL.gTint : CAL.pTint, color: CAL.ink } : { fill: CAL.card, color: CAL.ink })} />
      {beat >= 1 && <T x={240} y={290} size={18} bold color={CAL.p}>dos funciones, dos columnas</T>}
    </Lienzo>
  );
}

function Uno({ beat }: { beat: number }) {
  const as = [0.25, 0.75, uno];
  const k = Math.min(beat, 2);
  const f = (x: number) => as[k]! * x * x;
  return (
    <GraficaAjuste label={k === 2 ? "El mejor valor de a para la parábola a x al cuadrado" : "Un valor de a que no ajusta bien"} vista={{ xMin: -0.2, xMax: 2.4, yMin: -0.3, yMax: 3.2 }} puntos={parabola}
      curvas={[{ f, color: k === 2 ? CAL.ok : CAL.f }]} residuos={f}>
      {(e) => <Rotulo e={e} x={0.7} y={2.8} size={20} bold color={k === 2 ? CAL.ok : CAL.f}>{k === 2 ? "a que minimiza" : k === 0 ? "a pequeña" : "a mayor"}</Rotulo>}
    </GraficaAjuste>
  );
}

export default function D06Funciones() {
  return (
    <Leccion
      id="num4-06"
      title="Ajustar con cualquier función"
      level={LEVEL}
      dudas={D06_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "No hace falta un polinomio",
          eyebrow: "modelo lineal en los coeficientes",
          figura: (beat) => <Seno beat={beat} />,
          textos: [
            <p key="a">Te dan la forma de la curva, por ejemplo A + B sen x.</p>,
            <p key="b">Vale el mismo método, porque las incógnitas A y B solo multiplican funciones conocidas.</p>,
          ],
        },
        {
          titulo: "Una columna por función",
          eyebrow: "montar X",
          figura: (beat) => <Columnas beat={beat} />,
          textos: [
            <p key="a">Cada columna de X es una de las funciones evaluada en los datos.</p>,
            <Fragment key="b">
              <p>El resto no cambia.</p>
              <Formula tex={String.raw`X^T X\,a = X^T y`} />
              <Note>Trabaja con 4 o 5 cifras y redondea solo al final.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Un solo coeficiente",
          eyebrow: "una sola ecuación",
          figura: (beat) => <Uno beat={beat} />,
          textos: [
            <p key="a">Con y = a φ(x) solo hay una columna. Cambiar a abre o cierra la curva.</p>,
            <p key="b">Los residuos cambian con a.</p>,
            <Fragment key="c">
              <p>El mejor valor sale de una división.</p>
              <Formula tex={String.raw`a = \dfrac{\sum \varphi_i y_i}{\sum \varphi_i^2}`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cualquier modelo",
        lead: "Datos: los puntos y la forma de la función.",
        caption: "Si dos filas salen iguales, se quedan las dos: cada dato cuenta.",
        steps: [
          { tex: String.raw`y = a_1 \varphi_1(x) + a_2 \varphi_2(x)`, reason: "Separamos el modelo en funciones conocidas y coeficientes." },
          { tex: String.raw`X_{ik} = \varphi_k(x_i)`, reason: "Evaluamos cada función en cada dato." },
          { tex: String.raw`X^T X\,a = X^T y`, reason: "Planteamos y resolvemos las ecuaciones normales." },
          { tex: String.raw`a = \dfrac{\sum \varphi_i y_i}{\sum \varphi_i^2}`, reason: "Con un solo coeficiente, basta este cociente." },
        ],
      }}
    />
  );
}
