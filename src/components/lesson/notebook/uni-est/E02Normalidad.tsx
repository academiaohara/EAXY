"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { CurvaDist } from "./distribucion";
import { exponencial, normal } from "./distribuciones";
import { LEVEL } from "./tema5";
import { E02_DOUBTS } from "./tema5-dudas";
import { Hipotesis, ORDEN_SHAPIRO, SHAPIRO, Salida } from "./tema5-piezas";

/** Estadística; Tema 5; 2. Normalidad: Shapiro-Wilk. */

const r = String.raw;

export default function E02Normalidad() {
  return (
    <Leccion
      id="est5-02"
      title="Normalidad: Shapiro-Wilk"
      level={LEVEL}
      dudas={E02_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Para qué se mira",
          eyebrow: "el primer filtro",
          figura: (beat) =>
            beat === 0 ? (
              <CurvaDist label="Forma de campana de una variable normal" dist={normal()} variable="x" xMarcas={[]} xLabel="" texto="normal: simétrica" />
            ) : (
              <CurvaDist label="Forma asimétrica que no es normal" dist={exponencial(1)} variable="x" xMarcas={[]} xLabel="" texto="no normal: asimétrica" color={CAL.p} />
            ),
          textos: [
            <p key="a">La t y la F suponen que los datos vienen de una población <strong>normal</strong>. Antes de usarlas hay que comprobarlo.</p>,
            <p key="b">Si la forma es muy asimétrica o hay atípicos, se cambia de contraste: Wilcoxon o Levene, que no piden normalidad.</p>,
          ],
        },
        {
          titulo: "Las hipótesis",
          eyebrow: "H0 es la normalidad",
          figura: (beat) => (
            <Hoja label="Hipótesis del test de Shapiro-Wilk">
              <Hipotesis h0={["normal", "la variable sigue una normal"]} h1={["no normal", "no la sigue"]} pie={beat >= 1 ? "p grande: se puede suponer normal" : undefined} />
            </Hoja>
          ),
          textos: [
            <p key="a">En <strong>Shapiro-Wilk</strong> la normalidad está en H₀.</p>,
            <p key="b">Por eso aquí interesa no rechazar: con p-valor ≥ α se puede suponer normalidad.</p>,
          ],
        },
        {
          titulo: "Leer la salida",
          eyebrow: "solo importa p-value",
          figura: (beat) => (
            <Hoja label="Salida de R del test de Shapiro-Wilk">
              <Salida y={50} orden={ORDEN_SHAPIRO} lineas={SHAPIRO} marca={beat >= 1 ? [2] : []} />
              {beat >= 2 && <Lectura x={60} y={200} w={360} tone="ok" lines={["0,443 ≥ 0,05", "no se rechaza la normalidad"]} />}
            </Hoja>
          ),
          textos: [
            <p key="a">El examen da la salida de R ya hecha.</p>,
            <p key="b">W es el estadístico; para decidir se mira <strong>p-value</strong>.</p>,
            <Fragment key="c">
              <p>Se compara con α y se escribe la conclusión.</p>
              <Note>Si hay dos grupos, se mira cada uno. Basta que uno falle para no suponer normalidad.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se lee un p-value por cada variable (o por la diferencia, si son datos relacionados).",
        caption: "Escribe las hipótesis aunque solo pregunten si es adecuado suponer normalidad.",
        steps: [
          { tex: r`H_0 : X \text{ es normal}; \quad H_1 : X \text{ no es normal}`, reason: "La normalidad va en H0." },
          { tex: r`p \ge \alpha`, reason: "No se rechaza: se puede usar t o F." },
          { tex: r`p < \alpha`, reason: "Se rechaza: hay que usar Wilcoxon o Levene." },
        ],
      }}
    />
  );
}
