"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Diedrico, ref, segmento, texto, alz, pla, useRetoPunto } from "./diedrico";
import { L3_ALZADO, L3_PLANTA, LEVEL, R3, R3_M, checkR3 } from "./tema1";
import { A03_DOUBTS } from "./tema1-dudas";

export default function A03Visibilidad() {
  const r = useRetoPunto("egr1-03", { inicial: R3.inicial, paso: R3.paso, check: checkR3 });
  return (
    <Leccion id="egr1-03" title="Cruce y visibilidad" level={LEVEL} dudas={A03_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Quién pasa por encima", eyebrow: "cruce en la planta",
          textos: [
            <p key="a">r y s no se cortan, pero en cada vista parece que sí.</p>,
            <p key="b">En el cruce de la planta hay <strong>dos puntos</strong>: 1 en r y 2 en s.</p>,
            <p key="c">Subimos la referencia: 1″ queda más alto que 2″.</p>,
            <p key="d">Desde arriba se ve el de más cota: <strong>r pasa por encima</strong>.</p>,
          ],
          figura: (beat) => <Diedrico els={L3_PLANTA} beat={beat} label="Visibilidad de dos rectas que se cruzan, en planta" />,
        },
        {
          titulo: "Quién pasa por delante", eyebrow: "cruce en el alzado",
          textos: [
            <p key="a">Las mismas rectas. Ahora decidimos el alzado.</p>,
            <p key="b">En su cruce hay otros dos puntos: 3 en r y 4 en s.</p>,
            <p key="c">Bajamos la referencia: 4′ está más abajo en planta, tiene más alejamiento.</p>,
            <Fragment key="d">
              <p>De frente se ve el de delante: <strong>s pasa por delante</strong>.</p>
              <Note tone="red">Encima en planta no implica delante en alzado.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={L3_ALZADO} beat={beat} label="Visibilidad de dos rectas que se cruzan, en alzado" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide la visibilidad", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Datos: dos rectas o aristas que se cruzan. Pide: cuál tapa en cada vista.",
        caption: "Se repite el proceso en cada vista, por separado.",
        steps: [
          { tex: String.raw`\text{cruce aparente} = 2 \text{ puntos}`, reason: "Uno de cada recta." },
          { tex: String.raw`\text{planta: mayor cota}`, reason: "Se comparan sus alzados." },
          { tex: String.raw`\text{alzado: mayor alejamiento}`, reason: "Se comparan sus plantas." },
          { tex: String.raw`\text{la otra, a trazos}`, reason: "Solo en un cuerpo o cara opaca: entre rectas sueltas basta con nombrar la que pasa delante." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué se ve desde arriba?", lead: "Lleva la marca del alzado al punto que se ve en el cruce de la planta.",
        caption: "Arrastra la marca o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: marcar en el alzado el punto visible del cruce" caja={[[0, -55], [80, 55]]}
            els={[...segmento(R3.M1, R3.M2), ...segmento(R3.N1, R3.N2), ref(pla(R3_M), [R3_M[0], 52]),
              texto(alz(R3.M1), "m''", { dx: -16 }), texto(pla(R3.M1), "m'", { dx: -16 }), texto(alz(R3.N2), "n''", { dx: 16 }), texto(pla(R3.N2), "n'", { dx: 16 })]}>
            {(m) => r.asa(m, "Marca")}
          </Diedrico>
        ),
      }}
    />
  );
}
