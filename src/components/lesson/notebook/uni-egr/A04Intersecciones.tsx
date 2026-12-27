"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Diedrico, alz, pla, proy, punto, segmento, texto, useRetoPunto } from "./diedrico";
import { L4_PLANOS, L4_RECTA, LEVEL, R4, X4R, cara, checkR4 } from "./tema1";
import { A04_DOUBTS } from "./tema1-dudas";

export default function A04Intersecciones() {
  const r = useRetoPunto("egr1-04", { inicial: R4.inicial, paso: R4.paso, check: checkR4 });
  return (
    <Leccion id="egr1-04" title="Intersección de recta y plano, y de dos planos" level={LEVEL} dudas={A04_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Por dónde atraviesa", eyebrow: "plano auxiliar de canto",
          textos: [
            <p key="a">La recta r atraviesa el triángulo ABC. Ninguna vista dice por dónde.</p>,
            <p key="b">Metemos r en un <strong>plano de canto</strong>: en alzado es la propia r″. Corta a dos lados en 1″ y 2″.</p>,
            <p key="c">Bajamos 1 y 2 a sus lados. La recta 1′2′ es lo que ese plano corta del triángulo.</p>,
            <p key="d">r′ y 1′2′ se cortan en <strong>I′</strong>. Subimos a I″.</p>,
            <Fragment key="e">
              <p>Visibilidad: en cada vista, un tramo desde I queda tapado y va a trazos.</p>
              <Note tone="red">Sin trazos la lámina está incompleta.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={L4_RECTA} beat={beat} label="Intersección de la recta r con el triángulo ABC" />,
        },
        {
          titulo: "Dos planos: dos puntos", eyebrow: "la recta común",
          textos: [
            <p key="a">Dos triángulos que se atraviesan. Su intersección es una recta.</p>,
            <p key="b">El lado DE atraviesa ABC en <strong>I</strong>: el método de la hoja anterior.</p>,
            <p key="c">El lado DF, en <strong>J</strong>: otra vez el mismo método.</p>,
            <p key="d">La recta IJ es la intersección, en las dos vistas.</p>,
          ],
          figura: (beat) => <Diedrico els={L4_PLANOS} beat={beat} label="Intersección de los triángulos ABC y DEF" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula una intersección", eyebrow: "Cómo se dibuja; procedimiento",
        lead: "Datos: recta y plano, o dos planos. Pide: punto o recta común y visibilidad.",
        caption: "El punto hallado debe estar alineado en las dos vistas.",
        steps: [
          { tex: String.raw`\alpha'' \equiv r''`, reason: "Plano de canto que contiene a la recta." },
          { tex: String.raw`\alpha \cap ABC = 12`, reason: "Se lee en alzado y se baja a la planta." },
          { tex: String.raw`I = r \cap 12`, reason: "Se cortan en planta; después se sube." },
          { tex: String.raw`\text{dos planos} \to I,\; J \to IJ`, reason: "Se repite con dos rectas de un plano." },
        ],
      }}
      reto={{
        titulo: "Reto: el punto de entrada", lead: "El plano auxiliar corta a DEF en 1 y 2. Coloca I′, donde r atraviesa el triángulo.",
        caption: "Arrastra el punto o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar I' en la planta"
            els={[...cara([R4.D, R4.E, R4.F]), ...proy(R4.D, "D", -7), ...proy(R4.E, "E"), ...proy(R4.F, "F"), ...segmento(R4.R, R4.S, "fino"),
              texto(alz(R4.S), "r''", { dx: 14 }), texto(pla(R4.S), "r'", { dx: 14, dy: 12 }),
              punto(alz(X4R.uno), "1''", -8, -4, CAL.f), punto(alz(X4R.dos), "2''", 8, -6, CAL.f), punto(pla(X4R.uno), "1'", -8, 4, CAL.f), punto(pla(X4R.dos), "2'", 8, 14, CAL.f)]}>
            {(m) => r.asa(m, "Punto I′")}
          </Diedrico>
        ),
      }}
    />
  );
}
