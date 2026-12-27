"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, circ, linea, poli, punto, texto, useRetoPunto } from "./diedrico";
import { B8_CONDUCTO, B8_CONO, LEVEL, R8, checkR8, extremoArco, leerArco } from "./tema2";
import { B08_DOUBTS } from "./tema2-dudas";

export default function B08Desarrollos() {
  const r = useRetoPunto("egr2-08", { inicial: R8.inicial, paso: R8.paso, check: checkR8, ver: extremoArco, leer: leerArco });
  const a = r.p[0];
  return (
    <Leccion id="egr2-08" title="Desarrollos: conducto y cono truncado" level={LEVEL} dudas={B08_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Desplegar un conducto", eyebrow: "sección recta",
          textos: [
            <p key="a">Un conducto de sección 30 × 20 cortado en inglete. Sus aristas son paralelas al alzado: allí se miden.</p>,
            <p key="b">Se corta con un plano <strong>perpendicular a las aristas</strong>: la sección recta, un rectángulo 30 × 20.</p>,
            <p key="c">Su contorno se estira en una recta: 30, 20, 30, 20. Por cada punto, una arista perpendicular.</p>,
            <p key="d">Sobre cada arista se lleva lo que hay a cada lado de la sección, medido en el alzado.</p>,
            <p key="e">Se unen los extremos. El desarrollo abre y cierra por la arista 1.</p>,
          ],
          figura: (beat) => <Diedrico els={B8_CONDUCTO} beat={beat} label="Desarrollo de un conducto rectangular a partir de su sección recta" />,
        },
        {
          titulo: "Desplegar un cono truncado", eyebrow: "un sector de corona",
          textos: [
            <p key="a">Un adaptador entre dos tubos: un tronco de cono.</p>,
            <p key="b">Se prolonga hasta el vértice. La <strong>generatriz</strong> g va del vértice a la base.</p>,
            <Fragment key="c">
              <p>El cono entero se despliega en un sector de radio g.</p>
              <Formula tex={String.raw`\theta = 360^\circ \cdot \dfrac{r}{g} = 360^\circ \cdot \dfrac{20}{80} = 90^\circ`} />
            </Fragment>,
            <Fragment key="d">
              <p>Con el mismo centro, otro arco hasta la boca pequeña. Lo de en medio es la chapa.</p>
              <Note tone="red">g es la generatriz, no la altura del cono.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B8_CONO} beat={beat} label="Desarrollo de un tronco de cono" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: un desarrollo", eyebrow: "Cómo se dibuja; procedimiento", lead: "Todo lo que se lleva al desarrollo tiene que estar en verdadera magnitud.",
        caption: "Indica la arista de apertura y repítela en los dos extremos.",
        steps: [
          { tex: String.raw`\text{sección} \perp \text{aristas}`, reason: "En un prisma: corta por donde quieras, a 90°." },
          { tex: String.raw`p = l_{12} + l_{23} + l_{34} + l_{41}`, reason: "El contorno se estira en una recta." },
          { tex: String.raw`\text{longitudes a cada lado}`, reason: "Se llevan sobre las perpendiculares." },
          { tex: String.raw`\theta = 360^\circ \cdot \dfrac{r}{g}`, reason: "En un cono: ángulo del sector de radio g." },
          { tex: String.raw`g' = g - g_{\text{tronco}}`, reason: "Radio del arco interior." },
        ],
      }}
      reto={{
        titulo: "Reto: abre el sector", lead: "Cono de radio 20 y generatriz 60. Abre el desarrollo hasta su ángulo exacto.",
        caption: "Arrastra el extremo del arco o usa las flechas (de 5° en 5°).", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: ángulo del sector de un cono" caja={[[-120, -64], [62, 62]]}
            els={[poli([[-115, -40], [-75, -40], [-95, 16.6]], "dato", { cerrado: true }), linea([-95, -46], [-95, 24], "eje"), texto([-85, -40], "r = 20", { dy: 18, size: 14 }), texto([-82, -10], "g = 60", { dx: 6, size: 14, anchor: "start" }),
              linea([0, 0], extremoArco([0, 0])), linea([0, 0], extremoArco(r.p)), circ([0, 0], R8.g, "res", 210, 210 + a), punto([0, 0], "V", 0, -10), texto([0, -22], `${a}°`, { size: 18 })]}>
            {(m) => r.asa(m, "Extremo del arco")}
          </Diedrico>
        ),
      }}
    />
  );
}
