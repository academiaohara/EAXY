"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, linea, punto, ref, texto, tierra, useRetoPunto } from "./diedrico";
import { B2_RECTO, B2_VM, LEVEL, R2, checkR2 } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";

export default function B02Distancia() {
  const r = useRetoPunto("egr2-02", { inicial: R2.inicial, paso: R2.paso, check: checkR2 });
  return (
    <Leccion id="egr2-02" title="Distancia de un punto a una recta" level={LEVEL} dudas={B02_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Conectar a 90°", eyebrow: "el ángulo recto que sí se ve",
          textos: [
            <p key="a">Desde el equipo P hay que llevar un ramal a la tubería r por el camino más corto. r es <strong>horizontal</strong>.</p>,
            <p key="b">El más corto entra a <strong>90°</strong>. Como r es horizontal, ese ángulo recto se ve recto en planta: se traza P′Q′ perpendicular a r′.</p>,
            <Fragment key="c">
              <p>Q′ sube a r″ y ya tienes las dos proyecciones del ramal.</p>
              <Note tone="red">En alzado PQ no forma 90° con r: no lo traces allí.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={B2_RECTO} beat={beat} label="Perpendicular desde P a una tubería horizontal" />,
        },
        {
          titulo: "Falta medirlo", eyebrow: "verdadera magnitud del ramal",
          textos: [
            <p key="a">El ramal PQ es oblicuo: ni P′Q′ ni P″Q″ son su longitud.</p>,
            <p key="b">Se gira con eje vertical por Q hasta que Q′P′1 sea paralelo a la línea de tierra.</p>,
            <p key="c">P″ se desliza en horizontal hasta la referencia de P′1.</p>,
            <p key="d">Q″P″1 = <strong>50</strong>: es la distancia de P a la tubería y la longitud de tubo que hay que cortar.</p>,
          ],
          figura: (beat) => <Diedrico els={B2_VM} beat={beat} label="Giro del ramal PQ para medirlo" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: la distancia", eyebrow: "Cómo se dibuja; procedimiento", lead: "Datos: recta r y punto P. Pide: ramal a 90° y su longitud.",
        caption: "Si r es oblicua, el paso 1 es un cambio de plano que la deje paralela.",
        steps: [
          { tex: String.raw`r \parallel H`, reason: "La recta debe ser paralela a un plano de proyección." },
          { tex: String.raw`P'Q' \perp r'`, reason: "En esa vista el ángulo recto se ve recto." },
          { tex: String.raw`Q' \rightarrow Q'' \in r''`, reason: "Se refiere el pie a la otra vista." },
          { tex: String.raw`d = VM(PQ)`, reason: "Se mide por giro o con otro cambio de plano." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿dónde entra el ramal?", lead: "r es horizontal. Lleva Q′ al punto de la tubería donde el ramal desde P llega a 90°.",
        caption: "Arrastra Q′ o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: pie de la perpendicular en planta" caja={[[0, -66], [96, 52]]}
            els={[tierra(-6, 96), linea(R2.a, R2.b), linea([0, 20], [80, 20]), texto(R2.b, "r'", { dx: 14, dy: 4 }), texto([80, 20], "r''", { dx: 14 }),
              ref(R2.p, [64, 45]), punto(R2.p, "P'", 8, 12), punto([64, 45], "P''"), linea(R2.p, r.p, "aux"), ref(r.p, [r.p[0], 20]), punto([r.p[0], 20], "Q''", -7, 15)]}>
            {(m) => r.asa(m, "Punto Q′")}
          </Diedrico>
        ),
      }}
    />
  );
}
