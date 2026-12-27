"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Rotulo, Segmento } from "../uni-calc/grafica";
import { T } from "../uni-myt/dibujo";
import { CurvaDist } from "./distribucion";
import { normal } from "./distribuciones";
import { LEVEL } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";

/** Estadística; Tema 5; 5. Proporciones. */

const r = String.raw;

/** Cien individuos: en color, los que cumplen. */
function Puntos({ x, cuantos, color }: { x: number; cuantos: number; color: string }) {
  return (
    <g>
      {Array.from({ length: 100 }, (_, k) => (
        <circle key={k} cx={x + (k % 10) * 17} cy={70 + Math.floor(k / 10) * 17} r={6} fill={k < cuantos ? color : "#e2e8f0"} />
      ))}
    </g>
  );
}

export default function E05Proporciones() {
  return (
    <Leccion
      id="est5-05"
      title="Contraste de proporciones"
      level={LEVEL}
      dudas={E05_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Una proporción",
          eyebrow: "un porcentaje frente a un valor",
          figura: (beat) => (
            <Hoja label="Proporción muestral frente al valor de referencia">
              <Puntos x={60} cuantos={82} color={CAL.f} />
              <T x={136} y={262} size={18} bold color={CAL.f}>muestra: p̂ = 0,82</T>
              {beat >= 1 && <Lectura x={270} y={110} w={196} tone="p" lines={["H₀: p ≤ 0,75", "H₁: p > 0,75"]} />}
            </Hoja>
          ),
          textos: [
            <p key="a">Cuando cada individuo cumple algo o no, se contrasta la <strong>proporción</strong> p. La muestra da p̂ = casos / n.</p>,
            <p key="b">«¿Es superior al 75 %?» va en H₁: p &gt; 0,75. Las hipótesis hablan de p, no de p̂.</p>,
          ],
        },
        {
          titulo: "A mano",
          eyebrow: "con la normal",
          figura: (beat) => (
            <CurvaDist label="Estadístico de la proporción frente a la región de rechazo" dist={normal()} variable="Z" zona={{ tipo: "derecha", x: 1.645 }}
              texto={beat >= 1 ? "Z = 1,62 < 1,645" : "rechazo; α = 0,05"}>
              {(e) =>
                beat >= 1 ? (
                  <>
                    <Segmento e={e} a={[1.62, 0]} b={[1.62, 0.28]} color={CAL.p} dashed />
                    <Rotulo e={e} x={1.62} y={0.2} dx={10} size={20} bold anchor="start" color={CAL.p}>Z</Rotulo>
                  </>
                ) : null
              }
            </CurvaDist>
          ),
          textos: [
            <Fragment key="a">
              <p>El estadístico usa en el denominador la proporción de H₀, no la de la muestra:</p>
              <Formula tex={r`Z = \dfrac{\hat p - p_0}{\sqrt{p_0 (1 - p_0) / n}}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Con p̂ = 0,82; p₀ = 0,75 y n = 100 sale Z ≈ 1,62: no llega a la región.</p>
              <Note>Se pide muestra grande (n ≥ 30) para usar la normal.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Dos proporciones",
          eyebrow: "dos poblaciones",
          figura: (beat) => (
            <Hoja label="Comparación de dos proporciones">
              <Puntos x={50} cuantos={60} color={CAL.f} />
              <Puntos x={275} cuantos={45} color={CAL.p} />
              <T x={126} y={262} size={17} bold color={CAL.f}>población 1</T>
              <T x={351} y={262} size={17} bold color={CAL.p}>población 2</T>
              {beat >= 1 && <T x={240} y={300} size={19} bold>{"H_0: p_1 ≤ p_2; H_1: p_1 > p_2"}</T>}
            </Hoja>
          ),
          textos: [
            <p key="a">Si se comparan porcentajes de <strong>dos grupos distintos</strong>, es un contraste de dos proporciones.</p>,
            <p key="b">«¿Gusta más en el primer grupo que en el segundo?» En R es prop.test, y se decide con su p-value.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conocen los casos, n, el porcentaje de referencia p₀ y α.",
        caption: "Si p̂ queda al otro lado de p₀ que H1, no se rechaza: no hace falta calcular Z.",
        steps: [
          { tex: r`H_0 : p \le p_0; \quad H_1 : p > p_0; \quad \hat p = \dfrac{\text{casos}}{n}`, reason: "Porcentajes en tanto por uno; p̂ es la proporción de la muestra." },
          { tex: r`Z = \dfrac{\hat p - p_0}{\sqrt{p_0 (1 - p_0) / n}}`, reason: "En el denominador va p0." },
          { tex: r`Z > z_{\alpha} \Rightarrow \text{se rechaza } H_0`, reason: "z deja α a su derecha. Para menor que: Z < −z. Con p-valor dado, se compara con α." },
        ],
      }}
    />
  );
}
