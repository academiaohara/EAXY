"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, elipse, linea, punto, ref, texto, tierra, useRetoPunto } from "./diedrico";
import { B7_EJES, B7_OCHO, LEVEL, R7, checkR7 } from "./tema2";
import { B07_DOUBTS } from "./tema2-dudas";

export default function B07Elipse() {
  const r = useRetoPunto("egr2-07", { inicial: R7.inicial, paso: R7.paso, check: checkR7 });
  return (
    <Leccion id="egr2-07" title="Circunferencia en un plano inclinado" level={LEVEL} dudas={B07_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Un agujero redondo se ve ovalado", eyebrow: "los ejes de la elipse",
          textos: [
            <p key="a">Un agujero de radio 20 en una cara inclinada 60°. En alzado la cara está de canto: el agujero es un segmento de 40.</p>,
            <p key="b">El diámetro <strong>horizontal</strong> se ve entero en planta: es el eje mayor, 2R.</p>,
            <Fragment key="c">
              <p>El diámetro de máxima pendiente se acorta. Sus extremos bajan desde el alzado.</p>
              <Formula tex={String.raw`\text{eje menor} = 2R\cos 60^\circ = 20`} />
            </Fragment>,
            <p key="d">Con los dos ejes queda definida la elipse.</p>,
          ],
          figura: (beat) => <Diedrico els={B7_EJES} beat={beat} label="Ejes de la elipse que proyecta un agujero inclinado" />,
        },
        {
          titulo: "Ocho puntos", eyebrow: "se abate el círculo",
          textos: [
            <p key="a">Al lado, la circunferencia en su forma real, dividida en 8 partes.</p>,
            <p key="b">Cada punto vuelve: en planta, a su misma altura de dibujo y acortado en la pendiente; en alzado, sobre la línea de la cara.</p>,
            <Fragment key="c">
              <p>Se unen los 8 puntos con una curva suave.</p>
              <Note tone="red">Te piden numerarlos: el mismo número en las tres figuras.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B7_OCHO} beat={beat} label="Ocho puntos de la elipse obtenidos abatiendo la circunferencia" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: la elipse", eyebrow: "Cómo se dibuja; procedimiento", lead: "Datos: centro, radio R e inclinación α de la cara.",
        caption: "El eje mayor mide siempre 2R; lo que cambia es el menor.",
        steps: [
          { tex: String.raw`\text{alzado: segmento de } 2R`, reason: "La cara está de canto." },
          { tex: String.raw`\text{eje mayor} = 2R`, reason: "Sobre la horizontal de la cara." },
          { tex: String.raw`\text{eje menor} = 2R\cos\alpha`, reason: "Se baja desde los extremos del alzado." },
          { tex: String.raw`8 \text{ puntos cada } 45^\circ`, reason: "Del círculo abatido a las dos vistas." },
        ],
      }}
      reto={{
        titulo: "Reto: el eje menor", lead: "R = 30 y la cara forma 53,1° con el suelo (cos = 0,6). Lleva el punto a un extremo del eje menor en planta.",
        caption: "Arrastra el punto o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: extremo del eje menor" caja={[[-10, -74], [72, 60]]}
            els={[tierra(-10, 70), linea([0, 0], [45, 60], "fino"), linea([6, 8], [42, 56]), punto([24, 32], "C''", -8, -3), punto([6, 8], "", 0, 0), punto([42, 56], "", 0, 0),
              linea([24, -10], [24, -70], "eje"), punto([24, -10]), punto([24, -70]), texto([24, -70], "eje mayor", { dy: 18, size: 14 }), punto([24, -40], "C'", -7, -6), ref([24, 32], [24, -10]),
              linea([24, -40], r.p, "aux"), ...(r.result?.ok ? [elipse([24, -40], 18, 30, "res")] : [])]}>
            {(m) => r.asa(m, "Extremo")}
          </Diedrico>
        ),
      }}
    />
  );
}
