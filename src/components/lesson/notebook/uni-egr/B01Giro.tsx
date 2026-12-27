"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, alz, linea, pla, punto, ref, segmento, proy, tierra, useRetoPunto } from "./diedrico";
import { B1_CORTA, B1_GIRO, LEVEL, R1, checkR1 } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";

export default function B01Giro() {
  const r = useRetoPunto("egr2-01", { inicial: R1.inicial, paso: R1.paso, check: checkR1 });
  return (
    <Leccion id="egr2-01" title="Longitud de un segmento por giro" level={LEVEL} dudas={B01_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Ninguna vista mide el cable", eyebrow: "el viento de un mástil",
          textos: [
            <p key="a">Un viento va del anclaje A al extremo M del mástil. Ni el alzado ni la planta son paralelos a él.</p>,
            <p key="b">La planta solo enseña lo que avanza en horizontal: <strong>40</strong>. El alzado enseña lo que sube: <strong>30</strong>.</p>,
            <Fragment key="c">
              <p>Los dos son catetos. La longitud real es la hipotenusa.</p>
              <Formula tex={String.raw`AM = \sqrt{40^2 + 30^2} = 50`} />
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B1_CORTA} beat={beat} label="Alzado y planta del viento AM y su triángulo de verdadera magnitud" />,
        },
        {
          titulo: "Se gira hasta verlo de frente", eyebrow: "giro de eje vertical",
          textos: [
            <p key="a">Ponemos un <strong>eje vertical</strong> por M. M no se mueve.</p>,
            <p key="b">En planta, A′ gira con el compás hasta que M′A′1 queda <strong>paralelo a la línea de tierra</strong>.</p>,
            <p key="c">En alzado, A″ se desliza en <strong>horizontal</strong>: no cambia de cota. Se sube desde A′1.</p>,
            <Fragment key="d">
              <p>M″A″1 es la longitud real, y su ángulo con la horizontal es el del cable con el suelo.</p>
              <Note tone="red">Escribe siempre «VM» junto a la línea que mide.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B1_GIRO} beat={beat} label="Giro del viento AM hasta ponerlo frontal" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: el giro", eyebrow: "Cómo se dibuja; procedimiento", lead: "Datos: las dos proyecciones. Pide: longitud y ángulo con el suelo.",
        caption: "El compás solo se pincha en la planta.",
        steps: [
          { tex: String.raw`e \perp H, \quad e \ni M`, reason: "Eje vertical por un extremo." },
          { tex: String.raw`M'A'_1 = M'A' \;\parallel\; LT`, reason: "Arco en planta hasta quedar frontal." },
          { tex: String.raw`z(A''_1) = z(A'')`, reason: "En alzado, en horizontal hasta la referencia." },
          { tex: String.raw`VM = M''A''_1`, reason: "Ahora el alzado mide la recta." },
        ],
      }}
      reto={{
        titulo: "Reto: gira el anclaje", lead: "Gira el viento MA con eje vertical por M: lleva A″1 a su sitio en el alzado.",
        caption: "Arrastra el punto o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar A''1 tras el giro" caja={[[-12, 0], [74, 0]]}
            els={[tierra(-14, 78), ...segmento(R1.M, R1.A), ...proy(R1.M, "M", -7), ref(pla(R1.A), alz(R1.A)), punto(alz(R1.A), "A''", 4, 17), punto(pla(R1.A), "A'", 7, 14),
              linea([30, -50], [30, 40], "eje"), linea(alz(R1.M), r.p, "aux")]}>
            {(m) => r.asa(m, "Punto A″1")}
          </Diedrico>
        ),
      }}
    />
  );
}
