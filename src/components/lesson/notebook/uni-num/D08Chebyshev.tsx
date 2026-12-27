"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Horizontal, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { GraficaAjuste } from "./ajuste";
import { chebyshev, omega } from "./metodos-4";
import { LEVEL } from "./tema4";
import { D08_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 8. Nodos de Chebyshev. */

const equi = [-1, 0, 1];
const cheb = chebyshev(-1, 1, 2);

function Comparar({ beat }: { beat: number }) {
  const xs = beat >= 1 ? cheb : equi;
  const max = beat >= 1 ? 0.25 : 2 / (3 * Math.sqrt(3));
  return (
    <GraficaAjuste label={beat >= 1 ? "Con nodos de Chebyshev el máximo de ω es menor" : "Con nodos equiespaciados ω crece más"} vista={{ xMin: -1.15, xMax: 1.15, yMin: -0.6, yMax: 0.6 }}
      puntos={xs.map((x) => [x, 0] as const)} curvas={[{ f: (x) => omega(xs, x), color: beat >= 1 ? CAL.ok : CAL.g, from: -1, to: 1 }]} yLabel="ω">
      {(e) => (
        <>
          <Horizontal e={e} y={max} />
          <Horizontal e={e} y={-max} />
          <Rotulo e={e} x={-0.55} y={-0.53} size={20} bold color={beat >= 1 ? CAL.ok : CAL.g}>{beat >= 1 ? "Chebyshev; máximo 0,25" : "equiespaciados; 0,38"}</Rotulo>
        </>
      )}
    </GraficaAjuste>
  );
}

function Arco({ beat }: { beat: number }) {
  const cx = 240;
  const cy = 240;
  const R = 180;
  const pts = [30, 90, 150].map((g) => ({ x: q(cx + R * Math.cos((g * Math.PI) / 180)), y: q(cy - R * Math.sin((g * Math.PI) / 180)) }));
  return (
    <Lienzo label="Los nodos son las sombras de puntos repartidos por igual en una semicircunferencia">
      <path d={`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`} fill="none" stroke={CAL.f} strokeWidth={2.5} />
      <path d={`M ${cx - R - 20} ${cy} H ${cx + R + 20}`} stroke={CAL.ink} strokeWidth={2} />
      {pts.map((p, k) => (
        <g key={k}>
          <circle cx={p.x} cy={p.y} r={6} fill={CAL.f} />
          {beat >= 1 && (
            <>
              <path d={`M ${p.x} ${p.y} V ${cy}`} stroke={CAL.p} strokeWidth={2.5} strokeDasharray="6 5" />
              <circle cx={p.x} cy={cy} r={7} fill={CAL.p} />
              <T x={p.x} y={cy + 30} size={20} bold color={CAL.p}>{`x_${k}`}</T>
            </>
          )}
        </g>
      ))}
      <T x={cx - R} y={cy + 30} size={20} bold>a</T>
      <T x={cx + R} y={cy + 30} size={20} bold>b</T>
    </Lienzo>
  );
}

export default function D08Chebyshev() {
  return (
    <Leccion
      id="num4-08"
      title="Nodos de Chebyshev"
      level={LEVEL}
      dudas={D08_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Elegir bien los nodos",
          eyebrow: "el menor máximo",
          figura: (beat) => <Comparar beat={beat} />,
          textos: [
            <p key="a">Si puedes elegir los nodos, el factor ω está en tu mano. Equiespaciados, sube bastante cerca de los extremos.</p>,
            <p key="b">Con los <strong>nodos de Chebyshev</strong>, todos los picos quedan iguales y el máximo es el menor posible.</p>,
          ],
        },
        {
          titulo: "De dónde salen",
          eyebrow: "sombras de un arco",
          figura: (beat) => <Arco beat={beat} />,
          textos: [
            <p key="a">Se reparten puntos a ángulos iguales en media circunferencia sobre [a, b].</p>,
            <Fragment key="b">
              <p>Sus sombras en el eje son los nodos: se juntan en los extremos.</p>
              <Formula tex={String.raw`x_k = \dfrac{a+b}{2} + \dfrac{b-a}{2}\cos\dfrac{(2k+1)\pi}{2n+2}`} />
              <Note>Con esos nodos, el máximo de |ω| es 2 por ((b − a)/4) elevado a n + 1.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Chebyshev",
        lead: "Datos: f, el intervalo y el grado n.",
        caption: "Grado n son n + 1 nodos, con k desde 0 hasta n.",
        steps: [
          { tex: String.raw`x_k = \dfrac{a+b}{2} + \dfrac{b-a}{2}\cos\dfrac{(2k+1)\pi}{2n+2}`, reason: "Calculamos los n + 1 nodos." },
          { tex: String.raw`\max |\omega| = 2\left(\dfrac{b-a}{4}\right)^{n+1}`, reason: "Es el máximo del producto con esos nodos." },
          { tex: String.raw`\max |E| \le \dfrac{M_{n+1}}{(n+1)!} \cdot 2\left(\dfrac{b-a}{4}\right)^{n+1}`, reason: "Lo metemos en la fórmula del error." },
        ],
      }}
    />
  );
}
