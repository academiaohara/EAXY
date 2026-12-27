"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, cambio, linea, poli, punto, ref, tierra, useRetoPunto } from "./diedrico";
import { B3_PUNTA, B6_CHAPA, LEVEL, R6, checkR6 } from "./tema2";
import { B06_DOUBTS } from "./tema2-dudas";

export default function B06Plegado() {
  const r = useRetoPunto("egr2-06", { inicial: R6.inicial, paso: R6.paso, check: checkR6 });
  return (
    <Leccion id="egr2-06" title="Ángulo de plegado de una chapa" level={LEVEL} dudas={B06_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Mirar a lo largo del pliegue", eyebrow: "arista de punta",
          textos: [
            <p key="a">Una chapa plegada por la arista AB, que es <strong>horizontal</strong>. La plegadora necesita el ángulo entre las dos caras.</p>,
            <p key="b">Nueva línea de tierra <strong>perpendicular a A′B′</strong>: miramos justo a lo largo del pliegue.</p>,
            <p key="c">Llevando las cotas, A y B caen en un solo punto.</p>,
            <Fragment key="d">
              <p>Basta un punto más de cada cara: C y D. Cada cara es una línea y el ángulo entre ellas es el real: <strong>98°</strong>.</p>
              <Note tone="red">Eso es la «sección recta»: un corte perpendicular al pliegue.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B6_CHAPA} beat={beat} label="Chapa plegada con la arista puesta de punta" />,
        },
        {
          titulo: "Arista oblicua: dos cambios", eyebrow: "primero paralela, después de punta",
          textos: [
            <p key="a">Si el pliegue sube además de avanzar, un primer cambio paralelo a A′B′ lo enseña en verdadera magnitud.</p>,
            <p key="b">Un segundo cambio, perpendicular a esa vista.</p>,
            <Fragment key="c">
              <p>La arista queda como un punto. Los puntos C y D de las caras se pasan por los dos cambios, igual que A y B.</p>
              <Note>En el segundo cambio se conserva la distancia a la primera línea nueva.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B3_PUNTA} beat={beat} label="Arista oblicua llevada a punto con dos cambios de plano" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: ángulo entre dos caras", eyebrow: "Cómo se dibuja; procedimiento", lead: "Datos: la chapa por sus proyecciones. Pide: el ángulo en el pliegue.",
        caption: "Si la arista ya es horizontal, empieza en el paso 2.",
        steps: [
          { tex: String.raw`LT_1 \parallel A'B'`, reason: "Arista en verdadera magnitud." },
          { tex: String.raw`LT_2 \perp A_1B_1`, reason: "Arista de punta: A y B coinciden." },
          { tex: String.raw`C_2, \; D_2`, reason: "Un punto de cada cara, fuera de la arista." },
          { tex: String.raw`\varphi = \widehat{C_2 A_2 D_2}`, reason: "Ángulo entre las caras." },
          { tex: String.raw`\text{doblado} = 180^\circ - \varphi`, reason: "Lo que se dobla partiendo de chapa plana." },
        ],
      }}
      reto={{
        titulo: "Reto: lleva C a la nueva vista", lead: "AB es horizontal y la cara de D ya está. Coloca C1. La cota de C″ es 40; la de la arista, 10.",
        caption: "Arrastra C1 o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar C1" caja={[[-30, -92], [134, 58]]}
            els={[tierra(-28, 70), linea([0, 10], [32, 10]), poli([[0, 10], [-24, 40], [8, 40], [32, 10]], "fino"), poli([[0, -70], [-24, -38], [8, -14], [32, -46]], "fino", { cerrado: true }),
              poli([[0, -70], [18, -94], [50, -70], [32, -46]], "fino", { cerrado: true }), linea([0, -70], [32, -46]),
              punto([0, 10], "A''", -7, 4), punto([32, 10], "B''", 7, 14), punto([8, 40], "C''", 0, -9), punto([0, -70], "A'", -7, 4), punto([32, -46], "B'", 9, 4), punto([8, -14], "C'", -7, -6),
              cambio([89, -47], [38, 21], ["H", "V1"]), ref([0, -70], [76, -13]), ref([50, -70], [126, -13]), ref([8, -14], [88, 46]),
              linea([76, -13], [126, -13]), punto([76, -13], "A1 = B1", -2, 20), punto([126, -13], "D1", 8, 4), linea([76, -13], r.p, "aux")]}>
            {(m) => r.asa(m, "Punto C1")}
          </Diedrico>
        ),
      }}
    />
  );
}
