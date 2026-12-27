"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { Lectura } from "../uni-calc/dibujo";
import { ArbolContraste } from "./arbol";
import { LEVEL } from "./tema5";
import { E03_DOUBTS } from "./tema5-dudas";
import { SALIDA_T, SALIDA_W, Salida } from "./tema5-piezas";

/** Estadística; Tema 5; 3. Una media: t o Wilcoxon. */

const r = String.raw;
const CAMINOS = [[], ["una media"], ["una media", "sí"], ["una media", "no"]] as const;

export default function E03UnaMedia() {
  return (
    <Leccion
      id="est5-03"
      title="Una media: t o Wilcoxon"
      level={LEVEL}
      dudas={E03_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Elegir",
          eyebrow: "depende de la normalidad",
          figura: (beat) => <ArbolContraste label="Árbol para una media" camino={CAMINOS[Math.min(beat, 3)]!} />,
          textos: [
            <p key="a">Se compara el promedio de <strong>una</strong> población con un número fijo, m₀.</p>,
            <p key="b">La única pregunta es si la variable es normal.</p>,
            <p key="c">Si lo es: <strong>t de una muestra</strong>, sobre la media μ.</p>,
            <p key="d">Si no: <strong>Wilcoxon</strong>, sobre la mediana Me.</p>,
          ],
        },
        {
          titulo: "Salida de la t",
          eyebrow: "p-value y alternativa",
          figura: (beat) => (
            <Hoja label="Salida de R de una t de una muestra">
              <Salida y={50} lineas={SALIDA_T} marca={beat === 0 ? [2] : [1]} />
              {beat >= 1 && <Lectura x={40} y={180} w={400} tone="ok" lines={["p ≈ 0,0000000003 < 0,05", "se rechaza H₀: la media es menor que 4"]} />}
            </Hoja>
          ),
          textos: [
            <p key="a">La línea <strong>alternative hypothesis</strong> dice cuál es H₁: aquí, media menor que 4.</p>,
            <p key="b">El p-value es casi cero: se rechaza H₀.</p>,
          ],
        },
        {
          titulo: "Salida de Wilcoxon",
          eyebrow: "habla de la mediana",
          figura: (beat) => (
            <Hoja label="Salida de R de un Wilcoxon de una muestra">
              <Salida y={50} lineas={SALIDA_W} marca={beat === 0 ? [2] : [1]} />
              {beat >= 1 && <Lectura x={40} y={180} w={400} tone="neutral" lines={["0,0589 ≥ 0,05", "no se rechaza H₀"]} />}
            </Hoja>
          ),
          textos: [
            <p key="a">En Wilcoxon, <strong>location</strong> es la mediana.</p>,
            <Fragment key="b">
              <p>0,0589 queda por poco encima de α: no hay evidencia suficiente de que la mediana sea menor que 4.</p>
              <Note>Con α = 0,10 sí se rechazaría. Mira siempre qué α piden.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se conoce m₀ (el valor con el que se compara) y la salida de R.",
        caption: "Justifica el contraste elegido: normalidad, asimetría o atípicos.",
        steps: [
          { tex: r`X \text{ normal} \Rightarrow t; \quad \text{si no} \Rightarrow \text{Wilcoxon}`, reason: "Con Shapiro-Wilk o con la forma de los datos." },
          { tex: r`H_0 : \mu \ge m_0; \quad H_1 : \mu < m_0`, reason: "Con Wilcoxon se escribe la mediana Me en lugar de μ." },
          { tex: r`p < \alpha \Rightarrow \text{se rechaza } H_0`, reason: "Se toma el p-value de la salida." },
        ],
      }}
    />
  );
}

