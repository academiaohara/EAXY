"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, linea, punto, ref, tierra, useRetoPunto } from "./diedrico";
import { B4_GIRO, B4_LMP, LEVEL, R4, checkR4 } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";

export default function B04Pendiente() {
  const r = useRetoPunto("egr2-04", { inicial: R4.inicial, paso: R4.paso, check: checkR4 });
  return (
    <Leccion id="egr2-04" title="Ángulo de un plano con el horizontal" level={LEVEL} dudas={B04_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Por dónde cae el agua", eyebrow: "línea de máxima pendiente",
          textos: [
            <p key="a">Queremos saber cuánto está inclinado el plano ABC respecto al suelo.</p>,
            <p key="b">Primero, una <strong>horizontal</strong> del plano: en alzado, recta horizontal por B″; en planta, se refiere su corte D con AC.</p>,
            <p key="c">En planta, la <strong>perpendicular a h′</strong> desde A′ es la línea de máxima pendiente. Corta a h′ en E′.</p>,
            <p key="d">E″ está sobre h″. AE es la recta más empinada del plano: su ángulo es el del plano.</p>,
          ],
          figura: (beat) => <Diedrico els={B4_LMP} beat={beat} label="Horizontal y línea de máxima pendiente del plano ABC" />,
        },
        {
          titulo: "Se gira la pendiente", eyebrow: "y se lee en el alzado",
          textos: [
            <p key="a">AE es oblicua: el ángulo que se ve en el alzado no es el real.</p>,
            <p key="b">Eje vertical por E. A′ gira hasta que E′A′1 es paralelo a la línea de tierra.</p>,
            <p key="c">A″ se desliza en horizontal hasta A″1.</p>,
            <Fragment key="d">
              <p>El ángulo de E″A″1 con la horizontal es el <strong>ángulo del plano</strong>: 53,1°.</p>
              <Note tone="red">Girar cualquier otra recta del plano da un ángulo menor que el pedido.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B4_GIRO} beat={beat} label="Giro de la línea de máxima pendiente" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: ángulo del plano", eyebrow: "Cómo se dibuja; procedimiento", lead: "Datos: el plano por sus proyecciones. Pide: su ángulo con el suelo.",
        caption: "Comprueba: tan α = diferencia de cotas / distancia en planta.",
        steps: [
          { tex: String.raw`h \subset ABC, \; h'' \parallel LT`, reason: "Horizontal del plano (a veces ya es un lado)." },
          { tex: String.raw`A'E' \perp h'`, reason: "Máxima pendiente, trazada en planta." },
          { tex: String.raw`E'A'_1 = E'A' \parallel LT`, reason: "Giro de eje vertical por E." },
          { tex: String.raw`\alpha = \widehat{(E''A''_1, \, h'')}`, reason: "El alzado enseña el ángulo real." },
        ],
      }}
      reto={{
        titulo: "Reto: gira la máxima pendiente", lead: "E″A″ es la línea de máxima pendiente. Gírala con eje por E: coloca A″1.",
        caption: "Arrastra A″1 o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar A''1" caja={[[-4, -66], [86, 56]]}
            els={[tierra(-6, 90), linea([40, 20], [64, 50]), linea([40, -30], [64, -62]), linea([16, -48], [72, -6], "fino"), linea([10, 20], [70, 20], "fino"),
              ref([40, -30], [40, 20]), ref([64, -62], [64, 50]), punto([40, 20], "E''", -7, 15), punto([64, 50], "A''"), punto([40, -30], "E'", -7, -4), punto([64, -62], "A'", 8, 8),
              linea([40, -46], [40, 56], "eje"), linea([40, 20], r.p, "aux")]}>
            {(m) => r.asa(m, "Punto A″1")}
          </Diedrico>
        ),
      }}
    />
  );
}
