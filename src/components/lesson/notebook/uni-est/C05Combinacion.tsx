"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Rotulo, Segmento } from "../uni-calc/grafica";
import { normal } from "./distribuciones";
import { LEVEL, sumaDados } from "./tema3";
import { C05_DOUBTS } from "./tema3-dudas";

/** Estadística; Tema 3; 5. Combinación lineal y teorema central del límite. */

const r = String.raw;
const X = normal(4, 1);
const Y = normal(11, 2);

function LinealFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="X tiene media 4 y desviación 1; Y = 2X + 3 tiene media 11 y desviación 2" vista={{ xMin: 0, xMax: 18, yMin: 0, yMax: 0.5 }} yMarcas={[]} xMarcas={[4, 11].map((v) => ({ v, label: String(v) }))} xLabel="" yLabel="f" sinCuadricula>
      {(e) => (
        <>
          <Curva e={e} f={X.f} width={3} />
          <Curva e={e} f={Y.f} width={3} color={CAL.g} />
          <Rotulo e={e} x={4} y={0.42} size={21} bold color={CAL.f}>X</Rotulo>
          <Rotulo e={e} x={11} y={0.22} size={21} bold color={CAL.g}>Y = 2X + 3</Rotulo>
          {beat >= 1 && (
            <>
              <Segmento e={e} a={[4, X.f(5)]} b={[5, X.f(5)]} color={CAL.f} width={3} />
              <Rotulo e={e} x={5.4} y={X.f(5)} dy={2} size={19} bold anchor="start" color={CAL.f}>σ = 1</Rotulo>
              <Segmento e={e} a={[11, Y.f(13)]} b={[13, Y.f(13)]} color={CAL.g} width={3} />
              <Rotulo e={e} x={13.5} y={Y.f(13)} dy={2} size={19} bold anchor="start" color={CAL.g}>σ = 2</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  const [x0, y0, u] = [110, 262, 52];
  return (
    <Hoja label="Triángulo rectángulo de catetos 4 y 3: las desviaciones se suman como catetos y la total es 5">
      <Tx x={240} y={30} size={19} bold anchor="middle">N(20; 4) + N(10; 3)</Tx>
      <path d={`M ${x0} ${y0} h ${4 * u} v ${-3 * u}`} fill="none" stroke={CAL.f} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M ${x0 + 4 * u - 14} ${y0} v -14 h 14`} fill="none" stroke={CAL.muted} strokeWidth={1.8} />
      <Tx x={x0 + 2 * u} y={y0 + 28} size={20} bold anchor="middle" color={CAL.f}>σ = 4</Tx>
      <Tx x={x0 + 4 * u + 12} y={y0 - 1.5 * u + 6} size={20} bold color={CAL.f}>σ = 3</Tx>
      {beat >= 1 && (
        <>
          <path d={`M ${x0} ${y0} L ${x0 + 4 * u} ${y0 - 3 * u}`} stroke={CAL.p} strokeWidth={4} strokeLinecap="round" />
          <Tx x={x0 + 2 * u - 14} y={y0 - 1.5 * u - 14} size={21} bold anchor="end" color={CAL.p}>σ total = 5</Tx>
        </>
      )}
    </Hoja>
  );
}

const CASOS = [1, 3, 30].map((k) => ({ k, masas: sumaDados(k).filter((m) => m.p > 1e-5), dist: normal(3.5 * k, Math.sqrt((35 / 12) * k)) }));

function TclFigure({ beat }: { beat: number }) {
  const { k, masas, dist } = CASOS[Math.min(beat, 2)]!;
  const a = masas[0]!.v;
  const b = masas[masas.length - 1]!.v;
  const pMax = Math.max(...masas.map((m) => m.p));
  const margen = Math.max(0.8, (b - a) * 0.04);
  return (
    <Grafica key={k} label={`Reparto de la suma de ${k} dados`} vista={{ xMin: a - margen, xMax: b + margen, yMin: 0, yMax: pMax * 1.35 }} yMarcas={[]} xLabel="" yLabel="" xMarcas={k === 1 ? masas.map((m) => ({ v: m.v, label: String(m.v) })) : undefined} sinCuadricula>
      {(e) => (
        <>
          {masas.map((m) => (
            <rect key={m.v} x={q(e.X(m.v - 0.4))} y={q(e.Y(m.p))} width={q(e.X(0.8) - e.X(0))} height={q(e.Y(0) - e.Y(m.p))} fill={CAL.fTint} stroke={CAL.f} strokeWidth={k === 30 ? 0.8 : 1.6} />
          ))}
          {beat >= 1 && <Curva e={e} f={dist.f} color={CAL.p} width={3} />}
          <text x={462} y={36} textAnchor="end" fontSize={20} fontWeight={700} fill={CAL.f}>{k === 1 ? "un dado" : `suma de ${k} dados`}</text>
          {beat >= 1 && <text x={462} y={60} textAnchor="end" fontSize={19} fontWeight={700} fill={CAL.p}>normal</text>}
        </>
      )}
    </Grafica>
  );
}

export default function C05Combinacion() {
  return (
    <Leccion
      id="est3-05"
      title="Combinación lineal y teorema central del límite"
      level={LEVEL}
      dudas={C05_DOUBTS}
      onReset={() => undefined}
      teoria={[
        {
          titulo: "Cambiar de escala: aX + b",
          eyebrow: "combinación lineal",
          figura: (beat) => <LinealFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Si X es normal, Y = aX + b también lo es. La media sigue la misma cuenta que la variable:</p>
              <Formula tex={r`E(Y) = a \cdot E(X) + b`} />
              <Formula tex={r`2 \cdot 4 + 3 = 11`} />
            </Fragment>,
            <Fragment key="b">
              <p>En la desviación, sumar b no influye: mueve la curva, no la ensancha. Multiplicar sí:</p>
              <Formula tex={r`\sigma_Y = \left| a \right| \cdot \sigma_X = 2 \cdot 1 = 2`} />
              <Note tone="red">Con a negativo, la desviación sigue siendo positiva: se usa el valor absoluto.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Sumar variables independientes",
          eyebrow: "las varianzas se suman",
          figura: (beat) => <SumaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Las medias se suman: 20 + 10 = 30. Las desviaciones no.</p>
              <p>Unas veces una variable sale alta cuando la otra sale baja, y parte de la variación se compensa.</p>
            </Fragment>,
            <Fragment key="b">
              <p>Lo que se suma son las <strong>varianzas</strong>, como los catetos en Pitágoras:</p>
              <Formula tex={r`\sigma = \sqrt{\sigma_1^2 + \sigma_2^2} = \sqrt{4^2 + 3^2} = 5`} />
              <Note>En una resta de variables independientes, las varianzas también se suman.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "El teorema central del límite",
          eyebrow: "sumar muchas",
          figura: (beat) => <TclFigure beat={beat} />,
          textos: [
            <p key="a">Un dado no se parece nada a una normal: los seis valores salen igual.</p>,
            <p key="b">Al sumar tres dados, los valores centrales ya salen más, porque se consiguen de más formas.</p>,
            <Fragment key="c">
              <p>Con <strong>30 sumandos o más</strong>, independientes y con la misma distribución, la suma es casi normal, sea cual sea la de partida:</p>
              <Formula tex={r`S \approx N(n\mu;\, \sigma\sqrt{n})`} />
              <p>Y su media, también:</p>
              <Formula tex={r`\bar{X} \approx N\left(\mu;\, \dfrac{\sigma}{\sqrt{n}}\right)`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conocen la media y la desviación de cada variable, y se pregunta por una combinación o por el total de muchas.",
        caption: "En el total, la desviación se multiplica por la raíz de n, no por n.",
        steps: [
          { tex: r`Y = aX + b \Rightarrow N(a\mu + b;\, \left| a \right| \sigma)`, reason: "Una sola variable normal que cambia de escala." },
          { tex: r`\mu_S = n\mu, \qquad \sigma_S = \sigma\sqrt{n}`, reason: "Total de 30 variables o más: di que es casi normal por el teorema central del límite y calcula su media y su desviación." },
          { tex: r`z = \dfrac{s - n\mu}{\sigma\sqrt{n}}`, reason: "Tipifica con ellas, no con las de una sola variable." },
          { tex: r`P(S > s) = 1 - P(Z \le z)`, reason: "Termina como en cualquier normal." },
        ],
      }}
    />
  );
}
