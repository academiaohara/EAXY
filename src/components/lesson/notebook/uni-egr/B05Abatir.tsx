"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, linea, poli, punto, ref, texto, tierra, useRetoPunto } from "./diedrico";
import { B5_ABATIR, B5_HORIZONTAL, LEVEL, R5, checkR5 } from "./tema2";
import { B05_DOUBTS } from "./tema2-dudas";

export default function B05Abatir() {
  const r = useRetoPunto("egr2-05", { inicial: R5.inicial, paso: R5.paso, check: checkR5 });
  return (
    <Leccion id="egr2-05" title="Verdadera forma y ángulo entre dos rectas" level={LEVEL} dudas={B05_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Abatir: tumbar el plano", eyebrow: "tubería acodada ABC",
          textos: [
            <p key="a">El ángulo entre los tramos BA y BC no se ve en ninguna proyección. A y C tienen la <strong>misma cota</strong>.</p>,
            <p key="b">AC es la <strong>charnela</strong>: el plano gira alrededor de ella. B se mueve en planta por la perpendicular a A′C′, que pasa por O.</p>,
            <p key="c">El radio real sale de un triángulo: sobre una paralela a la charnela se lleva la diferencia de cotas. La hipotenusa es R.</p>,
            <p key="d">Con R se marca (B) sobre la perpendicular. <strong>A′(B)C′ es la forma real</strong> y ahí se mide el ángulo: 76°.</p>,
          ],
          figura: (beat) => <Diedrico els={B5_ABATIR} beat={beat} label="Abatimiento del triángulo ABC sobre la charnela AC" />,
        },
        {
          titulo: "¿Y si no hay charnela?", eyebrow: "se traza una horizontal",
          textos: [
            <p key="a">Ahora A, B y C tienen tres cotas distintas.</p>,
            <p key="b">En alzado, horizontal por C″ hasta cortar A″B″ en H″.</p>,
            <Fragment key="c">
              <p>H′ está sobre A′B′. La recta C′H′ es la charnela y se abate como antes.</p>
              <Note>Los puntos de la charnela no se mueven.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B5_HORIZONTAL} beat={beat} label="Trazado de una horizontal que sirve de charnela" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: un abatimiento", eyebrow: "Cómo se dibuja; procedimiento", lead: "Datos: una figura plana. Pide: su forma real o un ángulo.",
        caption: "Vale abatir hacia cualquiera de los dos lados: elige el que no pise el dibujo.",
        steps: [
          { tex: String.raw`c = \text{horizontal del plano}`, reason: "Charnela: un lado o una recta que trazas." },
          { tex: String.raw`P'O \perp c'`, reason: "Cada punto se mueve perpendicular a la charnela." },
          { tex: String.raw`R = \sqrt{(P'O)^2 + \Delta z^2}`, reason: "Triángulo con la diferencia de cotas." },
          { tex: String.raw`O(P) = R`, reason: "Punto abatido sobre la perpendicular." },
          { tex: String.raw`A'(B)C' = \text{forma real}`, reason: "Aquí se miden lados y ángulos." },
        ],
      }}
      reto={{
        titulo: "Reto: abate el punto B", lead: "Charnela A′C′. En planta B′ está a 40 de ella; en alzado B″ está 30 por encima. Coloca (B).",
        caption: "Arrastra (B) o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar (B) abatido" caja={[[0, -92], [100, 56]]}
            els={[tierra(0, 100), linea([10, 20], [90, 20]), poli([[10, 20], [50, 50], [90, 20]], "fino"), linea([2, -30], [98, -30], "traza"), poli([[10, -30], [50, -70], [90, -30]], "fino"),
              ref([50, -70], [50, 50]), punto([10, 20], "A''", -7), punto([90, 20], "C''"), punto([50, 50], "B''"), punto([10, -30], "A'", -7), punto([90, -30], "C'"), punto([50, -70], "B'", 9, 4),
              texto([50, -50], "40", { dx: -12 }), linea([10, -30], r.p, "aux"), linea([90, -30], r.p, "aux")]}>
            {(m) => r.asa(m, "Punto (B)")}
          </Diedrico>
        ),
      }}
    />
  );
}
