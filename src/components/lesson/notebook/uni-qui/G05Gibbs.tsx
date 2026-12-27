"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Grafica, Recta, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema7";
import { G05_DOUBTS } from "./tema7-dudas";

/** Química; Tema 7; 5. ΔG° y K; van 't Hoff. */

function SignoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Signo de ΔG° y tamaño de K">
      {[
        { x: 30, t: "ΔG° < 0", k: "K > 1", s: "dominan los productos", c: CAL.ok, f: CAL.okTint, h: [34, 130] },
        { x: 254, t: "ΔG° > 0", k: "K < 1", s: "dominan los reactivos", c: CAL.f, f: CAL.fTint, h: [130, 34] },
      ].slice(0, beat + 1).map((c) => (
        <g key={c.t}>
          <rect x={c.x} y={26} width={196} height={268} rx={12} fill={c.f} stroke={c.c} strokeWidth={2} />
          <T x={c.x + 98} y={60} size={21} bold color={c.c}>{c.t}</T>
          {c.h.map((h, i) => (
            <g key={i}>
              <rect x={c.x + 36 + i * 74} y={220 - h} width={50} height={h} fill={c.c} />
              <T x={c.x + 61 + i * 74} y={240} size={15}>{i ? "product." : "reactivo"}</T>
            </g>
          ))}
          <T x={c.x + 98} y={266} size={20} bold>{c.k}</T>
          <T x={c.x + 98} y={286} size={15}>{c.s}</T>
        </g>
      ))}
    </Lienzo>
  );
}

function TablasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="ΔG° de la reacción a partir de las energías de formación">
      <T x={240} y={50} size={21} bold>reactivos → productos</T>
      <line x1={50} x2={200} y1={110} y2={110} stroke={CAL.f} strokeWidth={5} />
      <line x1={280} x2={430} y1={190} y2={190} stroke={CAL.ok} strokeWidth={5} />
      <T x={125} y={96} size={17} bold color={CAL.f}>Σ ΔGf reactivos</T>
      <T x={355} y={220} size={17} bold color={CAL.ok}>Σ ΔGf productos</T>
      {beat >= 1 && (<>
        <line x1={240} x2={240} y1={110} y2={178} stroke={CAL.p} strokeWidth={4} />
        <path d="M 240 190 l -9 -15 h 18 Z" fill={CAL.p} />
        <T x={228} y={156} size={20} bold anchor="end" color={CAL.p}>ΔG°</T>
        <T x={240} y={268} size={19}>ΔG° = productos − reactivos</T>
        <T x={240} y={298} size={17} color={CAL.muted}>cada una por su coeficiente; un elemento vale 0</T>
      </>)}
    </Lienzo>
  );
}

function HoffFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="ln K frente a 1/T en una reacción exotérmica" vista={{ xMin: 0, xMax: 10, yMin: 0, yMax: 10 }} xLabel="1/T" yLabel="ln K" xMarcas={[]} yMarcas={[]}>
      {(e) => (<>
        <Recta e={e} x0={5} y0={5} m={0.8} />
        <Rotulo e={e} x={5} y={9.2} size={18} bold>exotérmica</Rotulo>
        {beat >= 1 && (<>
          <Rotulo e={e} x={3} y={5.2} size={18} bold color={CAL.bad}>T alta: K pequeña</Rotulo>
          <Rotulo e={e} x={7.4} y={4.2} size={18} bold color={CAL.f}>T baja: K grande</Rotulo>
        </>)}
      </>)}
    </Grafica>
  );
}

export default function G05Gibbs() {
  return (
    <Leccion id="qca7-05" title="ΔG° y K; van 't Hoff" level={LEVEL} dudas={G05_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "ΔG° fija el tamaño de K", eyebrow: "energía de Gibbs",
          textos: [
            <Fragment key="a"><p>La energía de Gibbs estándar y la constante dicen lo mismo de dos formas.</p><Formula tex={String.raw`\Delta G^\circ = -RT \ln K`} /></Fragment>,
            <Fragment key="b"><Formula tex={String.raw`K = e^{-\Delta G^\circ / RT}`} /><Note tone="red">K nunca es negativa. Lo que puede ser negativo es ΔG° o ln K.</Note></Fragment>,
          ],
          figura: (beat) => <SignoFigure beat={beat} />,
        },
        {
          titulo: "ΔG° desde las tablas", eyebrow: "formación",
          textos: [
            <p key="a">Con las energías de formación de cada sustancia se calcula la de la reacción.</p>,
            <p key="b">Igual que ΔH°: productos menos reactivos. En la ecuación con K, ΔG° en J/mol, R = 8,314 y T en kelvin.</p>,
          ],
          figura: (beat) => <TablasFigure beat={beat} />,
        },
        {
          titulo: "K a otra temperatura", eyebrow: "van 't Hoff",
          textos: [
            <Fragment key="a"><p>Con K a una temperatura y ΔH°, se obtiene K a otra.</p><Formula tex={String.raw`\ln \dfrac{K_2}{K_1} = -\dfrac{\Delta H^\circ}{R} \left( \dfrac{1}{T_2} - \dfrac{1}{T_1} \right)`} /></Fragment>,
            <p key="b">Sirve de control: en una exotérmica K baja al calentar; en una endotérmica sube.</p>,
          ],
          figura: (beat) => <HoffFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: K a cualquier T", lead: "Te dan las tablas de formación a 298 K.", caption: "ΔG° y ΔH° en J/mol cuando dividas entre R = 8,314.",
        steps: [
          { tex: String.raw`\Delta G^\circ = \sum \nu \Delta G_f (\text{prod}) - \sum \nu \Delta G_f (\text{reac})`, reason: "Y lo mismo para ΔH°." },
          { tex: String.raw`K_1 = e^{-\Delta G^\circ / RT_1}`, reason: "Constante a la temperatura de las tablas." },
          { tex: String.raw`\ln \dfrac{K_2}{K_1} = -\dfrac{\Delta H^\circ}{R} \left( \dfrac{1}{T_2} - \dfrac{1}{T_1} \right)`, reason: "Se pasa a la otra temperatura." },
          { tex: String.raw`K_2 = K_1 e^{\ln (K_2 / K_1)}`, reason: "Se deshace el logaritmo." },
        ],
      }}
    />
  );
}
