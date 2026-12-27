"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { BarrasMasa } from "./barras";
import { AVERIAS, LEVEL } from "./tema3";
import { C01_DOUBTS } from "./tema3-dudas";
import { Escalera } from "./tema3-piezas";

/** Estadística; Tema 3; 1. Variable discreta: E(X) y σ. */

const r = String.raw;

function TablaFigure({ beat }: { beat: number }) {
  return <BarrasMasa label="Probabilidad de tener 0, 1, 2 o 3 averías en un día" masas={AVERIAS} sel={beat >= 1 ? [0, 1, 2, 3] : []} decimales={1} eje="averías al día" texto={beat >= 1 ? "0,1 + 0,4 + 0,3 + 0,2 = 1" : undefined} />;
}

function MediaFigure({ beat }: { beat: number }) {
  return (
    <BarrasMasa label="La media, 1,6, es el punto de equilibrio de las barras" masas={AVERIAS} decimales={1} eje="averías al día">
      {({ X, base }) => (
        <>
          <polygon points={`${X(1.6)},${base + 1} ${X(1.6) - 11},${base + 20} ${X(1.6) + 11},${base + 20}`} fill={CAL.p} />
          <T x={X(1.6)} y={base + 44} size={20} bold color={CAL.p}>media 1,6</T>
          {beat >= 1 && (
            <>
              <path d={`M ${X(1.6 - 0.9165)} 48 H ${X(1.6 + 0.9165)} M ${X(1.6 - 0.9165)} 40 V 56 M ${X(1.6 + 0.9165)} 40 V 56 M ${X(1.6)} 40 V 56`} stroke={CAL.g} strokeWidth={2.6} fill="none" />
              <T x={X(1.6 - 0.458)} y={34} size={18} bold color={CAL.g}>σ ≈ 0,92</T>
              <T x={X(1.6 + 0.458)} y={34} size={18} bold color={CAL.g}>σ ≈ 0,92</T>
            </>
          )}
        </>
      )}
    </BarrasMasa>
  );
}

export default function C01Discreta() {
  return (
    <Leccion
      id="est3-01"
      title="Variable discreta: media y desviación"
      level={LEVEL}
      dudas={C01_DOUBTS}
      onReset={() => undefined}
      teoria={[
        {
          titulo: "La tabla de probabilidades",
          eyebrow: "función de masa",
          figura: (beat) => <TablaFigure beat={beat} />,
          textos: [
            <p key="a">Una variable <strong>discreta</strong> toma valores sueltos. Aquí, X es el número de averías de una máquina en un día: 0, 1, 2 o 3. Cada valor lleva su probabilidad.</p>,
            <Fragment key="b">
              <p>Ninguna probabilidad es negativa y entre todas suman 1. Así se halla la que falte en una tabla.</p>
              <Formula tex={r`\sum p_i = 1`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Media y desviación",
          eyebrow: "esperanza y varianza",
          figura: (beat) => <MediaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>La <strong>media</strong> o esperanza es el promedio a la larga. Cada valor pesa según su probabilidad: las barras se equilibran en ella.</p>
              <Formula tex={r`E(X) = \sum x_i \cdot p_i`} />
              <Formula tex={r`0 + 0{,}4 + 0{,}6 + 0{,}6 = 1{,}6`} />
            </Fragment>,
            <Fragment key="b">
              <p>La <strong>desviación típica</strong> mide lo que se separan los valores de la media. Sale de la varianza:</p>
              <Formula tex={r`\sigma^2 = E(X^2) - \mu^2`} />
              <Formula tex={r`\sigma = \sqrt{3{,}4 - 1{,}6^2} \approx 0{,}9165`} />
              <Note tone="red">En E(X²) se eleva al cuadrado el valor, no la probabilidad.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "La función de distribución",
          eyebrow: "probabilidad acumulada",
          figura: (beat) => <Escalera masas={AVERIAS} saltos={beat >= 1} label="Función de distribución del número de averías: una escalera que sube de 0 a 1" />,
          textos: [
            <Fragment key="a">
              <p>F(x) acumula toda la probabilidad hasta x, con x incluido. En una discreta es una escalera que sube de 0 a 1.</p>
              <Formula tex={r`F(x) = P(X \le x)`} />
            </Fragment>,
            <Fragment key="b">
              <p>Cada <strong>salto</strong> mide la probabilidad de ese valor. Por eso, de F se recupera la tabla restando escalones:</p>
              <Formula tex={r`P(X = 2) = F(2) - F(1)`} />
              <Formula tex={r`0{,}8 - 0{,}5 = 0{,}3`} />
              <Note>En el salto manda el punto lleno, que es el de arriba.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conoce el enunciado y se pide la distribución de X, su media y su desviación típica.",
        caption: "Si la tabla no suma 1, hay un error antes de empezar.",
        steps: [
          { tex: r`\sum p_i = 1`, reason: "Escribe todos los valores posibles con su probabilidad y comprueba la suma." },
          { tex: r`\mu = E(X) = \sum x_i \cdot p_i`, reason: "Multiplica cada valor por su probabilidad y suma." },
          { tex: r`E(X^2) = \sum x_i^2 \cdot p_i`, reason: "Repite la cuenta con los valores al cuadrado." },
          { tex: r`\sigma = \sqrt{E(X^2) - \mu^2}`, reason: "Resta el cuadrado de la media: eso es la varianza, que nunca sale negativa. La desviación típica es su raíz." },
        ],
      }}
    />
  );
}
