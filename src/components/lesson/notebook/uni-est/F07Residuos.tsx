"use client";

import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Grafica, Rotulo } from "../uni-calc/grafica";
import { Nube } from "./nube";
import { ARCO, BANDA, EMBUDO, LEVEL, QQ, R6, type Punto2 } from "./tema6";
import { F07_DOUBTS } from "./tema6-dudas";

const PRED = { xMin: 0, xMax: 10, yMin: -3.5, yMax: 3.5 };
const CERO = { b0: 0, b1: 0, desde: 0, hasta: 10, color: CAL.muted, dashed: true };
/* Residuos de la recta y = 1 + x frente a lo predicho. */
const PROPIOS: readonly Punto2[] = R6.puntos.map(([x, y]) => [1 + x, y - 1 - x]);

function Panel({ puntos, texto, label }: { puntos: readonly Punto2[]; texto: string; label: string }) {
  return (
    <Grafica label={label} vista={PRED} xLabel="predicho" yLabel="residuo">
      {(e) => (
        <>
          <Nube e={e} puntos={puntos} recta={CERO} />
          <Rotulo e={e} x={5} y={3.1} size={18} bold>{texto}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function QueSonFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Residuos frente a valores predichos" vista={PRED} xLabel="predicho" yLabel="residuo">
      {(e) => (
        <>
          <Nube e={e} puntos={PROPIOS} recta={CERO} residuos r={6} />
          {beat >= 1 && <Rotulo e={e} x={5} y={3} size={18} bold color={CAL.p}>residuos: 0; 1; −1; −1; 1 (suman 0)</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

const PATRONES = [
  { p: BANDA, t: "banda sin forma: bien" },
  { p: EMBUDO, t: "embudo: la varianza no es constante" },
  { p: ARCO, t: "arco: la relación no es una recta" },
] as const;

function PatronFigure({ beat }: { beat: number }) {
  const c = PATRONES[Math.min(beat, 2)]!;
  return <Panel puntos={c.p} texto={c.t} label={`Gráfico de residuos; ${c.t}`} />;
}

function QQFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Gráfico Q-Q de los residuos" vista={{ xMin: -2.6, xMax: 2.6, yMin: -3, yMax: 3 }} xLabel="teóricos" yLabel="residuos">
      {(e) => (
        <>
          <Nube e={e} puntos={QQ} recta={{ b0: 0, b1: 1, desde: -2.3, hasta: 2.3, dashed: true }} color={(i) => (beat >= 1 && i === 0 ? CAL.bad : CAL.f)} />
          {beat >= 1 && <Rotulo e={e} x={-0.6} y={-2.5} size={18} bold color={CAL.bad}>un punto suelto</Rotulo>}
        </>
      )}
    </Grafica>
  );
}

export default function F07Residuos() {
  return (
    <Leccion id="est6-07" title="Analizar los residuos" level={LEVEL} dudas={F07_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Por qué mirarlos", eyebrow: "R² no basta",
          figura: (beat) => <QueSonFigure beat={beat} />,
          textos: [
            <p key="a">Un R² alto no asegura que el modelo sea adecuado. Se comprueba dibujando los <strong>residuos</strong> frente a los valores predichos.</p>,
            <p key="b">Con término independiente, los residuos suman siempre 0. Lo que importa es cómo se reparten.</p>,
          ],
        },
        {
          titulo: "Residuos frente a predichos", eyebrow: "forma de la nube",
          figura: (beat) => <PatronFigure beat={beat} />,
          textos: [
            <p key="a">Lo bueno es una banda horizontal alrededor de 0, igual de ancha en todas partes.</p>,
            <p key="b">Si se abre o se cierra como un embudo, la varianza de los errores no es constante (heterocedasticidad).</p>,
            <p key="c">Si hace un arco, falta una parte curva: la recta no es el modelo adecuado.</p>,
          ],
        },
        {
          titulo: "El gráfico Q-Q", eyebrow: "normalidad",
          figura: (beat) => <QQFigure beat={beat} />,
          textos: [
            <p key="a">Compara los residuos con los cuantiles de una normal. Si caen cerca de la recta, se puede suponer <strong>normalidad</strong>.</p>,
            <div key="b">
              <p>Se admiten pequeñas desviaciones y algún atípico. Una curva clara en las colas lo descarta.</p>
              <Note tone="red">Justifica siempre con lo que se ve: «los puntos siguen la recta».</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Qué gráfico responde a cada pregunta.", caption: "La conclusión se escribe con la razón que se ve en el gráfico.",
        steps: [
          { tex: String.raw`e_i = y_i - \hat y_i`, reason: "Calculamos cada residuo." },
          { tex: String.raw`e_i \sim N(0, \sigma)`, reason: "En el Q-Q miramos si los puntos siguen la recta." },
          { tex: String.raw`\sigma = \text{constante}`, reason: "Frente a predichos, miramos que la anchura no cambie." },
          { tex: String.raw`E[e_i] = 0`, reason: "Miramos que no haya arco: el centro debe seguir en 0." },
        ],
      }}
    />
  );
}
