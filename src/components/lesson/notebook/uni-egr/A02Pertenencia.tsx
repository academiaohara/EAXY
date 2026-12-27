"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Diedrico, alz, linea, pla, proy, punto, ref, segmento, useRetoPunto } from "./diedrico";
import { L2_HF, L2_PUNTO, LEVEL, P2, R2, R2_Q, cara, checkR2, cruce } from "./tema1";
import { A02_DOUBTS } from "./tema1-dudas";

export default function A02Pertenencia() {
  const r = useRetoPunto("egr1-02", { inicial: R2.inicial, paso: R2.paso, check: checkR2 });
  // Q′ provisional: donde la recta A′1′ del alumno cruza la referencia de Q″
  const [x] = alz(R2_Q);
  const q = cruce(pla(P2.A), r.p, [x, -100], [x, 100]);
  return (
    <Leccion id="egr1-02" title="Pertenencia a un plano" level={LEVEL} dudas={A02_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Falta una proyección", eyebrow: "recta auxiliar",
          textos: [
            <p key="a">P está en el plano ABC y solo sabemos P″. ¿Dónde está P′?</p>,
            <p key="b">En el alzado, trazamos por P″ una recta desde A″ hasta el lado B″C″. La corta en 1″.</p>,
            <p key="c">1 es del lado BC: su planta está en B′C′, justo debajo.</p>,
            <p key="d">Unimos A′ con 1′. Es la misma recta, vista desde arriba.</p>,
            <Fragment key="e">
              <p>P′ está en esa recta, bajo P″.</p>
              <Note tone="red">P′ no se une a ojo: siempre por una recta del plano.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={L2_PUNTO} beat={beat} label="Hallar la planta de un punto del plano con una recta auxiliar" />,
        },
        {
          titulo: "Horizontal y frontal del plano", eyebrow: "las dos rectas útiles",
          textos: [
            <p key="a">Dos rectas del plano que se usan una y otra vez.</p>,
            <p key="b"><strong>Horizontal</strong>: por C″, una línea plana. Corta al lado AB en H″.</p>,
            <p key="c">Bajamos H a A′B′. La planta C′H′ está en verdadera magnitud.</p>,
            <p key="d"><strong>Frontal</strong>: ahora la línea plana va en la planta, por A′, hasta F′ en B′C′.</p>,
            <p key="e">Subimos F. El alzado A″F″ está en verdadera magnitud.</p>,
          ],
          figura: (beat) => <Diedrico els={L2_HF} beat={beat} label="Horizontal y frontal del plano ABC" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: un punto del plano", eyebrow: "Cómo se dibuja; procedimiento",
        lead: "Datos: el plano y una proyección del punto. Pide: la otra.",
        caption: "Si la recta sale paralela a las referencias, elige otra.",
        steps: [
          { tex: String.raw`r'' \ni P''`, reason: "Recta del plano por la proyección conocida." },
          { tex: String.raw`1 = r \cap BC`, reason: "Se marca donde corta a un lado y se baja (o sube)." },
          { tex: String.raw`r' = A'1'`, reason: "La recta en la otra vista." },
          { tex: String.raw`P' \in r'`, reason: "La referencia vertical fija el punto." },
        ],
      }}
      reto={{
        titulo: "Reto: baja el punto 1", lead: "Q está en el plano. La recta auxiliar ya va por Q″ hasta 1″. Coloca 1′.",
        caption: "Arrastra 1′ o usa las flechas. Q′ aparece en la referencia.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar 1' en la planta" caja={[[0, -65], [90, 70]]}
            els={[...cara([P2.A, P2.B, P2.C]), ...proy(P2.A, "A", -7), ...proy(P2.B, "B"), ...proy(P2.C, "C"),
              ...segmento(P2.A, R2.UNO, "aux").slice(0, 1), punto(alz(R2.UNO), "1''", 7, -6, CAL.f), punto(alz(R2_Q), "Q''", -7, -7, CAL.bad),
              ref(alz(R2_Q), [x, -50]), linea(pla(P2.A), r.p, "aux")]}>
            {(m) => (
              <>
                {Number.isFinite(q.p[1]) && q.p[1] < 0 && <circle cx={m.X(x)} cy={m.Y(q.p[1])} r={4} fill={CAL.bad} />}
                {r.asa(m, "Punto 1′")}
              </>
            )}
          </Diedrico>
        ),
      }}
    />
  );
}
