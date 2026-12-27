"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { AreaEntre, Horizontal, Rotulo, Vertical } from "../uni-calc/grafica";
import { GraficaAjuste } from "./ajuste";
import { interpolar, omega, type Punto2 } from "./metodos-4";
import { LEVEL } from "./tema4";
import { D03_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 3. Cota del error de interpolación. */

const xs = [-3, 0, 3];
const ys = xs.map(Math.cos);
const p = (x: number) => interpolar(xs, ys, x);
const nodos: Punto2[] = xs.map((x, k) => [x, ys[k]!]);
const w = (x: number) => omega([0, 1, 2], x);

function Error1({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="El coseno, su parábola interpoladora y el hueco entre las dos" vista={{ xMin: -3.4, xMax: 3.4, yMin: -1.4, yMax: 1.4 }} puntos={nodos}
      curvas={[{ f: Math.cos, color: CAL.ink }, { f: p, dashed: true }]}>
      {(e) => (
        <>
          {beat >= 1 && <AreaEntre e={e} f={Math.cos} g={p} a={-3} b={3} color={CAL.bad} opacity={0.45} />}
          <Rotulo e={e} x={1.6} y={-0.45} size={22} bold>f</Rotulo>
          <Rotulo e={e} x={1.7} y={0.6} size={22} bold color={CAL.f}>p_2</Rotulo>
        </>
      )}
    </GraficaAjuste>
  );
}

function Factor({ beat }: { beat: number }) {
  return (
    <GraficaAjuste label="El producto ω(x) se anula en los tres nodos" vista={{ xMin: -0.3, xMax: 2.3, yMin: -0.7, yMax: 0.7 }} puntos={[[0, 0], [1, 0], [2, 0]]} curvas={[{ f: w, color: CAL.g }]} yLabel="ω">
      {(e) => (
        <>
          <Rotulo e={e} x={1.6} y={0.52} size={20} bold color={CAL.g}>ω(x)</Rotulo>
          {beat >= 1 && (
            <>
              <Vertical e={e} x={0.4} color={CAL.p} />
              <Rotulo e={e} x={0.42} y={-0.5} size={19} bold color={CAL.p}>x donde se pide</Rotulo>
            </>
          )}
        </>
      )}
    </GraficaAjuste>
  );
}

function Maximo({ beat }: { beat: number }) {
  const max = 2 / (3 * Math.sqrt(3));
  return (
    <GraficaAjuste label="El valor absoluto de ω y su máximo en todo el intervalo" vista={{ xMin: -0.3, xMax: 2.3, yMin: -0.1, yMax: 0.65 }} puntos={[[0, 0], [1, 0], [2, 0]]} curvas={[{ f: (x) => Math.abs(w(x)), color: CAL.g, from: 0, to: 2 }]} yLabel="|ω|">
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={max} />
              <Rotulo e={e} x={1} y={0.48} size={20} bold color={CAL.bad} anchor="middle">máximo de |ω|</Rotulo>
            </>
          )}
        </>
      )}
    </GraficaAjuste>
  );
}

export default function D03Cota() {
  return (
    <Leccion
      id="num4-03"
      title="Cota del error"
      level={LEVEL}
      dudas={D03_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "El error entre nodos",
          eyebrow: "f menos p",
          figura: (beat) => <Error1 beat={beat} />,
          textos: [
            <p key="a">Interpolamos cos x con tres nodos. En ellos el error es 0.</p>,
            <p key="b">Entre nodos hay un hueco: el <strong>error de interpolación</strong>. Se puede acotar sin calcular f en ese punto.</p>,
          ],
        },
        {
          titulo: "Cota en un punto",
          eyebrow: "la fórmula del error",
          figura: (beat) => <Factor beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>El error tiene dos partes: una derivada de f y el producto ω de las distancias a los nodos.</p>
              <Formula tex={String.raw`f - p_n = \dfrac{f^{(n+1)}(\xi)}{(n+1)!}\,\omega(x)`} />
            </Fragment>,
            <Fragment key="b">
              <p>Como ξ no se conoce, se toma el peor valor de la derivada en el intervalo, M. En el punto pedido, ω se calcula tal cual.</p>
              <Formula tex={String.raw`|f - p_n| \le \dfrac{M_{n+1}}{(n+1)!}\,|\omega(x)|`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Cota en todo el intervalo",
          eyebrow: "nodos equiespaciados",
          figura: (beat) => <Maximo beat={beat} />,
          textos: [
            <p key="a">Si piden el error máximo, hay que coger el mayor valor de |ω|.</p>,
            <Fragment key="b">
              <p>Con nodos separados h, ese máximo ya está calculado. Con 2, 3 y 4 nodos:</p>
              <Formula tex={String.raw`\dfrac{M_2 h^2}{8} ; \quad \dfrac{M_3 h^3}{9\sqrt{3}} ; \quad \dfrac{M_4 h^4}{24}`} />
              <Note tone="red">M lleva el número de nodos como orden de derivada: con 3 nodos, la tercera.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la cota",
        lead: "Datos: f, los nodos y el punto o el intervalo.",
        caption: "Una cota mayor que la óptima sigue siendo válida, si la justificas.",
        steps: [
          { tex: String.raw`M_{n+1} \ge \max |f^{(n+1)}|`, reason: "Derivamos n + 1 veces y acotamos en el intervalo de los nodos." },
          { tex: String.raw`|E(x)| \le \dfrac{M_{n+1}}{(n+1)!}\,|\omega(x)|`, reason: "En un punto, sustituimos en el producto ω." },
          { tex: String.raw`\dfrac{M_3 h^3}{9\sqrt{3}} ; \quad \dfrac{M_4 h^4}{24}`, reason: "En todo el intervalo, con 3 y 4 nodos equiespaciados." },
        ],
      }}
    />
  );
}
