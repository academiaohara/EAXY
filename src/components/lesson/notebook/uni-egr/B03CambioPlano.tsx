"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, cambio, linea, punto, ref, tierra, useRetoPunto } from "./diedrico";
import { B3_CANTO, B3_PUNTA, B3_RECTA, LEVEL, R3, checkR3 } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";

export default function B03CambioPlano() {
  const r = useRetoPunto("egr2-03", { inicial: R3.inicial, paso: R3.paso, check: checkR3 });
  return (
    <Leccion id="egr2-03" title="Cambio de plano" level={LEVEL} dudas={B03_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Mirar desde otro sitio", eyebrow: "un alzado nuevo",
          textos: [
            <p key="a">La recta AB es oblicua. En vez de girarla, cambiamos el punto de vista.</p>,
            <p key="b">Dibujamos una <strong>nueva línea de tierra paralela a r′</strong>: es un plano vertical paralelo a la recta.</p>,
            <p key="c">Desde A′ y B′ salen referencias <strong>perpendiculares</strong> a la nueva línea.</p>,
            <p key="d">Sobre ellas se llevan las <strong>cotas</strong> de A y de B. A″1B″1 mide lo que mide la recta.</p>,
          ],
          figura: (beat) => <Diedrico els={B3_RECTA} beat={beat} label="Primer cambio de plano: la recta en verdadera magnitud" />,
        },
        {
          titulo: "La recta, de punta", eyebrow: "segundo cambio",
          textos: [
            <p key="a">Partimos de la vista en la que AB se ve entera.</p>,
            <p key="b">Otra línea, ahora <strong>perpendicular a A″1B″1</strong>: miramos a lo largo de la recta.</p>,
            <p key="c">Se lleva la distancia de A′ y B′ a la primera línea, que es la misma. Los dos caen en el <strong>mismo punto</strong>.</p>,
          ],
          figura: (beat) => <Diedrico els={B3_PUNTA} beat={beat} label="Segundo cambio de plano: la recta se ve como un punto" />,
        },
        {
          titulo: "El plano, de canto", eyebrow: "una línea y un ángulo",
          textos: [
            <p key="a">En el triángulo ABC, el lado AB es <strong>horizontal</strong>.</p>,
            <p key="b">Nueva línea de tierra <strong>perpendicular a A′B′</strong>.</p>,
            <p key="c">A y B caen juntos. C, con su cota.</p>,
            <Fragment key="d">
              <p>El triángulo entero se ve como una línea, y su ángulo con la nueva línea de tierra es el ángulo del plano con el suelo.</p>
              <Note>Si ningún lado es horizontal, traza antes una horizontal del plano.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B3_CANTO} beat={beat} label="Cambio de plano que pone el triángulo de canto" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: un cambio de plano", eyebrow: "Cómo se dibuja; procedimiento", lead: "Se elige según lo que quieras ver.",
        caption: "De recta oblicua a punto: dos cambios, en orden.",
        steps: [
          { tex: String.raw`LT_1 \parallel r'`, reason: "Para ver la recta en verdadera magnitud." },
          { tex: String.raw`LT_1 \perp h'`, reason: "Para ver de canto el plano que contiene la horizontal h." },
          { tex: String.raw`P'P''_1 \perp LT_1`, reason: "Referencia perpendicular desde cada punto." },
          { tex: String.raw`d(P''_1, LT_1) = z(P)`, reason: "La cota no cambia al cambiar el plano vertical." },
          { tex: String.raw`LT_2 \perp A''_1B''_1`, reason: "Segundo cambio: la recta queda de punta." },
        ],
      }}
      reto={{
        titulo: "Reto: termina el cambio", lead: "A″1 ya está. Coloca B″1: la cota de B″ es 30 y la de A″ es 15.",
        caption: "Arrastra B″1 o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar B''1 en la nueva vista" caja={[[0, -52], [98, 32]]}
            els={[tierra(0, 52), linea([10, 15], [40, 30]), linea([10, -10], [40, -50]), ref([10, -10], [10, 15]), ref([40, -50], [40, 30]),
              punto([10, 15], "A''", -7), punto([40, 30], "B''"), punto([10, -10], "A'", -7), punto([40, -50], "B'", -7, 12),
              cambio([23, 6], [62, -46], ["H", "V1"]), ref([10, -10], [38, 11]), ref([40, -50], [96, -8]), punto([38, 11], "A''1"), linea([38, 11], r.p, "aux")]}>
            {(m) => r.asa(m, "Punto B″1")}
          </Diedrico>
        ),
      }}
    />
  );
}
