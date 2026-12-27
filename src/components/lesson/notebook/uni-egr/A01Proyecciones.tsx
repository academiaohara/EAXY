"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, alz, linea, proy, punto, texto, useRetoPunto } from "./diedrico";
import { L1_DIF, L1_RECTAS, L1_VISTAS, LEVEL, R1, checkR1 } from "./tema1";
import { A01_DOUBTS } from "./tema1-dudas";

export default function A01Proyecciones() {
  const r = useRetoPunto("egr1-01", { inicial: R1.inicial, paso: R1.paso, check: checkR1 });
  return (
    <Leccion id="egr1-01" title="Punto, recta y plano sin línea de tierra" level={LEVEL} dudas={A01_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Un punto, dos vistas", eyebrow: "alzado y planta",
          textos: [
            <p key="a"><strong>A″</strong> es el punto visto de frente (alzado). <strong>A′</strong>, visto desde arriba (planta).</p>,
            <p key="b">Las dos van unidas por una <strong>línea de referencia</strong> vertical.</p>,
            <p key="c">Todo punto se dibuja así. Una recta queda fijada por dos puntos; un plano, por tres.</p>,
          ],
          figura: (beat) => <Diedrico els={L1_VISTAS} beat={beat} label="Alzado y planta de los puntos A y B" />,
        },
        {
          titulo: "Solo diferencias", eyebrow: "sin línea de tierra",
          textos: [
            <p key="a">Sin línea de tierra no hay cotas absolutas. Se compara un punto con otro.</p>,
            <p key="b"><strong>Cota</strong>: la altura. Se lee en el alzado. B está 30 mm por encima de A.</p>,
            <p key="c"><strong>Alejamiento</strong>: lo adelantado que está. Se lee en la planta: más abajo, más alejado.</p>,
          ],
          figura: (beat) => <Diedrico els={L1_DIF} beat={beat} label="Diferencias de cota y de alejamiento entre A y B" />,
        },
        {
          titulo: "Tres rectas que reconocer", eyebrow: "cuándo una vista mide",
          textos: [
            <p key="a"><strong>Horizontal</strong>: misma cota. En el alzado se ve plana y la planta mide su longitud real.</p>,
            <p key="b"><strong>Frontal</strong>: mismo alejamiento. En la planta se ve plana y el alzado mide.</p>,
            <Fragment key="c">
              <p><strong>Oblicua</strong>: inclinada en las dos. Ninguna vista la mide.</p>
              <Note tone="red">No midas un segmento sin mirar antes la otra vista.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={L1_RECTAS} beat={beat} label="Recta horizontal, frontal y oblicua" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se lee una lámina", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Datos: dos vistas. Pide: posición relativa de los puntos y tipo de recta.",
        caption: "La planta nunca dice la altura; el alzado nunca dice el alejamiento.",
        steps: [
          { tex: String.raw`A' \text{ y } A'' \text{ en la misma vertical}`, reason: "Se emparejan las proyecciones de cada punto." },
          { tex: String.raw`\Delta\,\text{cota} \to \text{alzado}`, reason: "Más arriba en el alzado, más cota." },
          { tex: String.raw`\Delta\,\text{alejamiento} \to \text{planta}`, reason: "Más abajo en la planta, más alejamiento." },
          { tex: String.raw`\text{vista plana} \to \text{la otra mide}`, reason: "Horizontal mide en planta; frontal, en alzado." },
        ],
      }}
      reto={{
        titulo: "Reto: coloca B′", lead: "B está 15 mm más alejado que A. Lleva B′ a su sitio en la planta.",
        caption: "Arrastra el punto o usa las flechas: cada salto son 5 mm.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar B' en la planta" caja={[[0, 55], [85, -55]]}
            els={[...proy(R1.A, "A", -7), punto(alz(R1.B), "B''", 7, -7), linea([10, -R1.A[1]], [85, -R1.A[1]], "ref"), texto([10, -R1.A[1]], "nivel de A′", { dy: -8, anchor: "start", size: 14, color: "#64748b" })]}>
            {(m) => r.asa(m, "Punto B′")}
          </Diedrico>
        ),
      }}
    />
  );
}
