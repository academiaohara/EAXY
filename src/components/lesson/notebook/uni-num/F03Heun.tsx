"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { PasoCorregido } from "./pasos";
import { LEVEL, crece } from "./tema6";
import { F03_DOUBTS } from "./tema6-dudas";

/** Métodos Numéricos; Tema 6; 3. Método de Heun y punto medio. */

const VISTA = { xMin: -0.1, xMax: 2, yMin: -0.35, yMax: 3.5 };
const comun = { vista: VISTA, f: crece, exacta: (t: number) => Math.exp(t - 0.4), t0: 0.4, y0: 1, h: 1 } as const;

export default function F03Heun() {
  return (
    <Leccion
      id="num6-03" title="Método de Heun" level={LEVEL} dudas={F03_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Predecir", eyebrow: "primera pendiente",
          textos: [
            <p key="a">La solución se dobla: con la pendiente del principio, Euler se queda corto.</p>,
            <Fragment key="b">
              <p>Heun empieza igual que Euler. Calcula k₁ y da un paso de prueba:</p>
              <Formula tex={String.raw`k_1 = f(t_n, y_n)`} />
              <Formula tex={String.raw`y^* = y_n + h\, k_1`} />
            </Fragment>,
          ],
          figura: (beat) => <PasoCorregido label="Heun: paso de prueba con la primera pendiente" {...comun} beat={beat} />,
        },
        {
          titulo: "Corregir", eyebrow: "media de pendientes",
          textos: [
            <Fragment key="a">
              <p>En el punto predicho se mide otra pendiente:</p>
              <Formula tex={String.raw`k_2 = f(t_n + h, y^*)`} />
            </Fragment>,
            <Fragment key="b">
              <p>El paso bueno sale otra vez de yₙ, con la <strong>media</strong> de las dos:</p>
              <Formula tex={String.raw`y_{n+1} = y_n + \dfrac{h}{2}\, (k_1 + k_2)`} />
              <Note tone="green">Queda mucho más cerca de la curva exacta.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PasoCorregido label="Heun: se corrige con la media de las dos pendientes" {...comun} beat={beat + 2} />,
        },
        {
          titulo: "Variante del punto medio", eyebrow: "otra forma de corregir",
          textos: [
            <p key="a">Se avanza solo medio paso con k₁.</p>,
            <p key="b">Allí se mide la pendiente k₂.</p>,
            <Fragment key="c">
              <p>El paso entero se da solo con k₂, desde yₙ:</p>
              <Formula tex={String.raw`y_{n+1} = y_n + h\, k_2`} />
              <Note tone="red">Usa la variante que escriba el enunciado.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PasoCorregido label="Punto medio: la pendiente de la mitad del paso" {...comun} metodo="medio" beat={beat + 1} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Heun",
        lead: "Una tabla con las columnas tₙ, yₙ, k₁, y*, k₂.",
        caption: "k₂ lleva el tiempo del final del paso y la y predicha.",
        steps: [
          { tex: String.raw`k_1 = f(t_n, y_n)`, reason: "Pendiente al principio." },
          { tex: String.raw`y^* = y_n + h\, k_1`, reason: "Predicción: un paso de Euler." },
          { tex: String.raw`k_2 = f(t_{n+1}, y^*)`, reason: "Pendiente al final, en el punto predicho." },
          { tex: String.raw`y_{n+1} = y_n + \dfrac{h}{2}\, (k_1 + k_2)`, reason: "Corrección. Esta es la y que pasa a la fila siguiente." },
        ],
      }}
    />
  );
}
