"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Curva, Rotulo } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { normal } from "./distribuciones";
import { LEVEL } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";
import { Salida } from "./tema5-piezas";

/** Estadística; Tema 5; 6. Dos varianzas: F o Levene. */

const r = String.raw;
const ANCHA = normal(0, 2);
const F_SALIDA = ["F test to compare two variances", "F = 0.43416, num df = 4999, denom df = 9999,", "p-value < 2.2e-16", "ratio of variances", "0.4341595"];

export default function E06Varianzas() {
  return (
    <Leccion
      id="est5-06"
      title="Dos varianzas: F o Levene"
      level={LEVEL}
      dudas={E06_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Comparar dispersión",
          eyebrow: "no el centro, la anchura",
          figura: (beat) => (
            <CurvaDist label="Dos poblaciones con el mismo centro y distinta dispersión" dist={normal()} variable="x" xMarcas={[]} xLabel="" texto={beat >= 1 ? "H₀: σ₁² = σ₂²" : "¿misma anchura?"}>
              {(e) => (
                <>
                  <Curva e={e} f={ANCHA.f} color={CAL.g} width={3} />
                  <Rotulo e={e} x={0.8} y={0.33} size={20} bold anchor="start" color={CAL.f}>grupo 1</Rotulo>
                  <Rotulo e={e} x={2.2} y={0.13} size={20} bold anchor="start" color={CAL.g}>grupo 2</Rotulo>
                </>
              )}
            </CurvaDist>
          ),
          textos: [
            <p key="a">«¿La dispersión es distinta?» pregunta por las <strong>varianzas</strong> de las dos poblaciones, no por sus medias.</p>,
            <p key="b">H₀ dice que son iguales y H₁ que son distintas. Que las S de las muestras no coincidan no basta: siempre difieren algo.</p>,
          ],
        },
        {
          titulo: "F, si son normales",
          eyebrow: "cociente de varianzas",
          figura: (beat) => (
            <Hoja label="Salida de R del test F de varianzas">
              <Salida y={40} lineas={F_SALIDA} marca={beat === 0 ? [4] : [2]} />
              {beat >= 1 && <Lectura x={60} y={210} w={360} tone="ok" lines={["p < 0,05: se rechaza H₀", "varianzas distintas"]} />}
            </Hoja>
          ),
          textos: [
            <Fragment key="a">
              <p>Si <strong>las dos</strong> variables son normales, se usa la F, que divide las varianzas muestrales:</p>
              <Formula tex={r`F = \dfrac{S_1^2}{S_2^2}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Un cociente lejos de 1 da un p-value pequeño.</p>
              <Note>2.2e-16 es 2,2 · 10⁻¹⁶: prácticamente cero.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Levene, si no",
          eyebrow: "cuando falla la normalidad",
          figura: (beat) => (
            <Hoja label="Salida de R del test de Levene">
              <Salida y={50} lineas={["Levene's Test for Homogeneity of Variance", "       Df F value Pr(>F)", "group   1  2.5300 0.1427"]} marca={[2]} />
              {beat >= 1 && <Lectura x={60} y={180} w={360} lines={["0,1427 ≥ 0,05", "no se rechaza H₀"]} />}
            </Hoja>
          ),
          textos: [
            <p key="a">Si alguna de las dos <strong>no es normal</strong>, se usa <strong>Levene</strong>. Su p-value está en la columna Pr(&gt;F).</p>,
            <p key="b">Con 0,1427 no hay evidencia de que las dispersiones sean distintas.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se conocen los p-values de normalidad de cada grupo y el del contraste.",
        caption: "Este contraste también decide qué t usar al comparar medias independientes.",
        steps: [
          { tex: r`H_0 : \sigma_1^2 = \sigma_2^2; \quad H_1 : \sigma_1^2 \ne \sigma_2^2`, reason: "Dispersión distinta es una alternativa de dos lados." },
          { tex: r`\text{las dos normales} \Rightarrow F; \quad \text{si no} \Rightarrow \text{Levene}`, reason: "Primero Shapiro-Wilk en cada grupo." },
          { tex: r`p < \alpha \Rightarrow \sigma_1^2 \ne \sigma_2^2`, reason: "Si no, no hay evidencia de que sean distintas." },
        ],
      }}
    />
  );
}
