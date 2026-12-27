"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { LEVEL } from "./tema4";
import { Caja } from "./tema4-piezas";
import { D01_DOUBTS } from "./tema4-dudas";

/** Estadística; Tema 4; 1. Muestra, población y estimador. */

const r = String.raw;
const PUNTOS = Array.from({ length: 48 }, (_, i) => ({ x: 46 + (i % 8) * 27, y: 80 + Math.floor(i / 8) * 34 }));
const MUESTRA_A = [1, 12, 20, 27, 38, 45];
const MUESTRA_B = [6, 9, 23, 32, 34, 41];

function PoblacionFigure({ beat }: { beat: number }) {
  const sel = beat === 0 ? [] : beat === 1 ? MUESTRA_A : MUESTRA_B;
  const color = beat === 2 ? CAL.g : CAL.f;
  return (
    <Hoja label="Una población de puntos y una muestra marcada dentro">
      <Tx x={140} y={40} size={20} bold anchor="middle" color={CAL.ink}>población</Tx>
      {PUNTOS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={9} fill={sel.includes(i) ? color : "#d9d6cc"} stroke={sel.includes(i) ? color : CAL.muted} strokeWidth={1.4} />)}
      <Caja x={290} y={66} w={172} h={76} titulo="parámetro μ" sub="fijo; desconocido" color={CAL.ink} fill="#fffef7" />
      {beat >= 1 && <Caja x={290} y={182} w={172} h={76} titulo={beat === 1 ? "media = 24,1" : "media = 25,3"} sub={beat === 1 ? "muestra 1" : "muestra 2"} color={color} fill={beat === 1 ? CAL.fTint : CAL.gTint} />}
    </Hoja>
  );
}

function EstimadoresFigure({ beat }: { beat: number }) {
  const filas = [["media μ", "media muestral"], ["proporción p", "proporción muestral"], ["desviación σ", "cuasidesviación S"]] as const;
  return (
    <Hoja label="Cada parámetro de la población se estima con su estadístico de la muestra">
      <Tx x={104} y={36} size={19} bold anchor="middle" color={CAL.ink}>en la población</Tx>
      <Tx x={364} y={36} size={19} bold anchor="middle" color={CAL.f}>en la muestra</Tx>
      {filas.slice(0, beat === 0 ? 1 : 3).map(([a, b], i) => (
        <g key={a}>
          <Caja x={24} y={58 + i * 84} w={160} h={58} titulo={a} color={CAL.ink} fill="#fffef7" />
          <path d={`M 262 ${87 + i * 84} H 200 M 212 ${80 + i * 84} L 198 ${87 + i * 84} L 212 ${94 + i * 84}`} fill="none" stroke={CAL.f} strokeWidth={2.6} />
          <Caja x={270} y={58 + i * 84} w={188} h={58} titulo={b} />
        </g>
      ))}
    </Hoja>
  );
}

export default function D01Muestra() {
  return (
    <Leccion id="est4-01" title="Muestra, población y estimador" level={LEVEL} dudas={D01_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Dos muestras, dos medias", eyebrow: "población y muestra",
          figura: (beat) => <PoblacionFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>población</strong> son todos los individuos que interesan. Su media μ es un <strong>parámetro</strong>: un número fijo que casi nunca se conoce.</p>,
            <p key="b">Se toma una <strong>muestra aleatoria</strong> y se calcula su media. Ese valor es la <strong>estimación puntual</strong> de μ.</p>,
            <Fragment key="c">
              <p>Con otra muestra sale otro valor. Por eso la media de una muestra no es la media de la población: solo se le acerca.</p>
              <Note tone="red">Si la muestra no es aleatoria (solo los mejores, solo voluntarios), no sirve para inferir.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Qué estima a qué", eyebrow: "estimadores",
          figura: (beat) => <EstimadoresFigure beat={beat} />,
          textos: [
            <p key="a">La fórmula que se aplica a la muestra es el <strong>estimador</strong>. Es <strong>insesgado</strong> si, en promedio entre todas las muestras, acierta el parámetro.</p>,
            <p key="b">La media muestral, la proporción muestral y la cuasivarianza S² son los estimadores habituales. Los tres son insesgados.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", eyebrow: "Cómo se calcula; estimación puntual",
        lead: "Te dan datos de una muestra y piden el valor de la población.", caption: "Di siempre que es una estimación, no el valor real.",
        steps: [
          { tex: r`\bar x = \dfrac{\sum x_i}{n}`, reason: "La media de la muestra estima la media de la población." },
          { tex: r`\hat p = \dfrac{x}{n}`, reason: "Casos favorables entre el total: estima la proporción." },
          { tex: r`\bar x \approx \mu`, reason: "Escribe que sale de una muestra y que con otra cambiaría." },
        ],
      }}
    />
  );
}
