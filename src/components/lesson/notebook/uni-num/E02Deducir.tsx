"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo } from "../uni-calc/grafica";
import { Tabla } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { regresiva3 } from "./metodos-5";
import { LEVEL, curva } from "./tema5";
import { E02_DOUBTS } from "./tema5-dudas";

/** Métodos Numéricos; Tema 5; 2. Deducir la fórmula. */

const VISTA = { xMin: 0, xMax: 4, yMin: 0, yMax: 3 };
const C = 2.8;
const H = 0.8;
const xs = [C - 2 * H, C - H, C];
const p = (x: number) => {
  const [a, b, c] = xs as [number, number, number];
  return (curva(a) * (x - b) * (x - c)) / (2 * H * H) - (curva(b) * (x - a) * (x - c)) / (H * H) + (curva(c) * (x - a) * (x - b)) / (2 * H * H);
};

function Parabola({ beat }: { beat: number }) {
  return (
    <Grafica label="Parábola que pasa por tres puntos de la curva y su tangente en c" vista={VISTA} xLabel="x" yLabel="y" yMarcas={[]}
      xMarcas={[{ v: xs[0]!, label: "c − 2h" }, { v: xs[1]!, label: "c − h" }, { v: C, label: "c" }]}>
      {(e) => (
        <>
          <Curva e={e} f={curva} width={3} />
          {beat >= 1 && <Curva e={e} f={p} color={CAL.g} width={2.5} dashed />}
          {beat >= 2 && <Recta e={e} x0={C} y0={curva(C)} m={regresiva3(curva, C, H)} color={CAL.ok} />}
          {xs.map((x) => <Punto key={x} e={e} x={x} y={curva(x)} color={CAL.ink} r={6} />)}
          <Rotulo e={e} x={0.2} y={0.9} anchor="start" size={20} bold color={CAL.f}>f</Rotulo>
          {beat >= 1 && <Rotulo e={e} x={0.2} y={0.55} anchor="start" size={18} bold color={CAL.g}>parábola p</Rotulo>}
          {beat >= 2 && <Rotulo e={e} x={0.2} y={0.2} anchor="start" size={18} bold color={CAL.ok}>pendiente de p en c</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

function Diferencias({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla de diferencias divididas con tres nodos">
      <T x={240} y={36} size={19} bold>Diferencias divididas</T>
      <Tabla x={45} y={60} cols={[{ w: 90, head: "x" }, { w: 80, head: "f" }, { w: 120, head: "orden 1" }, { w: 100, head: "orden 2" }]} rh={46} size={19} headSize={16}
        filas={[["c − 2h", "f₀", "", ""], ["c − h", "f₁", beat >= 1 ? "d₀" : "", ""], ["c", "f₂", beat >= 1 ? "d₁" : "", beat >= 2 ? "e" : ""]]}
        tono={() => ({ fill: CAL.card, color: CAL.ink })} />
      {beat >= 1 && <T x={240} y={260} size={18} color={CAL.ink}>d₀ = (f₁ − f₀) / h;  d₁ = (f₂ − f₁) / h</T>}
      {beat >= 2 && <T x={240} y={296} size={18} bold color={CAL.g}>e = (d₁ − d₀) / (2h)</T>}
    </Lienzo>
  );
}

function Prueba({ beat }: { beat: number }) {
  return (
    <Lienzo label="Comprobar la fórmula con las potencias 1, x y x cuadrado">
      <T x={240} y={36} size={19} bold>Probar con c = 0 y h = 1</T>
      <Tabla x={55} y={60} cols={[{ w: 80, head: "f" }, { w: 190, head: "da la fórmula" }, { w: 100, head: "f′(0)" }]} rh={48} size={19} headSize={16}
        filas={[["1", "(3 − 4 + 1)/2 = 0", "0"], ["x", beat >= 1 ? "(0 + 4 − 2)/2 = 1" : "", beat >= 1 ? "1" : ""], ["x²", beat >= 2 ? "(0 − 4 + 4)/2 = 0" : "", beat >= 2 ? "0" : ""]]}
        tono={() => ({ fill: CAL.card, color: CAL.ink })} />
      {beat >= 2 && <T x={240} y={292} size={19} bold color={CAL.ok}>exacta hasta grado 2</T>}
    </Lienzo>
  );
}

export default function E02Deducir() {
  return (
    <Leccion
      id="num5-02"
      title="Deducir la fórmula"
      level={LEVEL}
      dudas={E02_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Derivar el polinomio",
          eyebrow: "la idea",
          figura: (beat) => <Parabola beat={beat} />,
          textos: [
            <p key="a">Te dan los puntos que puedes usar. Por ejemplo, c y los dos anteriores.</p>,
            <p key="b">Por tres puntos pasa una parábola p, que se parece a f cerca de ellos.</p>,
            <p key="c">La fórmula pedida es la derivada de p en c.</p>,
          ],
        },
        {
          titulo: "Escribir la parábola",
          eyebrow: "Newton",
          figura: (beat) => <Diferencias beat={beat} />,
          textos: [
            <p key="a">Con la forma de Newton (Tema 4) solo necesitas una tabla.</p>,
            <p key="b">Primero las diferencias de orden 1: dos pendientes.</p>,
            <Fragment key="c">
              <p>Después la de orden 2. La parábola y su derivada en c quedan:</p>
              <Formula tex={String.raw`p = f_0 + d_0 (x - x_0) + q`} />
              <Formula tex={String.raw`q = e\,(x - x_0)(x - x_1)`} />
              <Formula tex={String.raw`p'(c) = d_0 + 3h\,e`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Comprobar que está bien",
          eyebrow: "exactitud",
          figura: (beat) => <Prueba beat={beat} />,
          textos: [
            <p key="a">Una fórmula con tres puntos debe ser exacta para 1, x y x². Prueba con la que sale.</p>,
            <p key="b">Con f = x también acierta.</p>,
            <Fragment key="c">
              <p>Y con x². Si fallara alguna, hay un error en las cuentas.</p>
              <Note>Tomar c = 0 y h = 1 ahorra casi todo el cálculo.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: deducir una fórmula",
        lead: "Te dan los nodos y la derivada que quieres en c.",
        caption: "Deriva primero y sustituye x = c al final.",
        steps: [
          { tex: String.raw`p(x) = f[x_0] + f[x_0, x_1](x - x_0) + f[x_0, x_1, x_2](x - x_0)(x - x_1)`, reason: "Interpolador en los nodos." },
          { tex: String.raw`p'(x) = f[x_0, x_1] + f[x_0, x_1, x_2](2x - x_0 - x_1)`, reason: "Se deriva respecto de x." },
          { tex: String.raw`p''(x) = 2 f[x_0, x_1, x_2]`, reason: "Si piden la segunda derivada." },
          { tex: String.raw`f'(c) \approx p'(c)`, reason: "Se sustituye y se agrupa por cada valor de f." },
        ],
      }}
    />
  );
}
