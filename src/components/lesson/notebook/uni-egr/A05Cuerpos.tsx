"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Diedrico, alz, linea, pla, proy, punto, texto, useRetoPunto } from "./diedrico";
import { L5_PIRAMIDE, L5_PRISMA, L5_SECCION, LEVEL, PIR, R5, checkR5, piramide } from "./tema1";
import { A05_DOUBTS } from "./tema1-dudas";

export default function A05Cuerpos() {
  const r = useRetoPunto("egr1-05", { inicial: R5.inicial, paso: R5.paso, check: checkR5 });
  return (
    <Leccion id="egr1-05" title="Secciones y rectas que atraviesan cuerpos" level={LEVEL} dudas={A05_DOUBTS} onReset={r.onReset}
      teoria={[
        {
          titulo: "Cortar una pirámide", eyebrow: "plano de canto",
          textos: [
            <p key="a">Una pirámide apoyada en su base triangular.</p>,
            <p key="b">El plano de canto se ve en alzado como una sola recta.</p>,
            <p key="c">Donde cruza las aristas están 1″, 2″ y 3″. Se leen sin construir nada.</p>,
            <p key="d">Bajamos cada uno <strong>a su arista</strong>.</p>,
            <p key="e">Unimos en planta: el triángulo 1′2′3′ es la sección.</p>,
          ],
          figura: (beat) => <Diedrico els={L5_SECCION} beat={beat} label="Sección de una pirámide por un plano de canto" />,
        },
        {
          titulo: "Atravesar un prisma", eyebrow: "caras verticales",
          textos: [
            <p key="a">La recta m atraviesa un prisma recto de base triangular.</p>,
            <p key="b">Las caras son verticales: en planta son lados. La entrada I′ y la salida J′ se leen directas.</p>,
            <p key="c">Subimos I y J hasta m″.</p>,
            <p key="d">Entre I y J la recta va por dentro del cuerpo: a trazos.</p>,
          ],
          figura: (beat) => <Diedrico els={L5_PRISMA} beat={beat} label="Recta que atraviesa un prisma recto" />,
        },
        {
          titulo: "Atravesar una pirámide", eyebrow: "primero, la sección",
          textos: [
            <p key="a">Ahora las caras son oblicuas.</p>,
            <p key="b">Metemos n en un plano de canto y hallamos su sección, como en la primera hoja.</p>,
            <p key="c">La sección es el triángulo 1′2′3′.</p>,
            <p key="d">n′ lo cruza en I′ y J′: entrada y salida. Se suben a n″.</p>,
            <Fragment key="e">
              <p>El tramo interior va a trazos en las dos vistas.</p>
              <Note tone="red">No unas I con un vértice: I está en una cara.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedrico els={L5_PIRAMIDE} beat={beat} label="Recta que atraviesa una pirámide" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja un corte de cuerpo", eyebrow: "Cómo se dibuja; procedimiento",
        lead: "Datos: cuerpo y plano de canto, o cuerpo y recta.", caption: "Cada punto de la sección se baja a su propia arista.",
        steps: [
          { tex: String.raw`\alpha'' \cap \text{aristas}'' = 1'',\,2'',\,3''`, reason: "La sección se lee en alzado." },
          { tex: String.raw`1'' \to 1' \in \text{su arista}`, reason: "Referencia vertical hasta la misma arista." },
          { tex: String.raw`\text{prisma recto: } I' \in \text{lado de la base}`, reason: "Con caras verticales no hace falta plano auxiliar." },
          { tex: String.raw`\text{pirámide: } I = r \cap \text{sección}`, reason: "Plano de canto por la recta y corte en planta." },
        ],
      }}
      reto={{
        titulo: "Reto: corta la arista VC", lead: "Un plano de canto corta la pirámide. Coloca en la planta su punto sobre la arista VC.",
        caption: "Arrastra el punto o usa las flechas.", result: r.result, onCheck: r.onCheck,
        figura: (
          <Diedrico label="Reto: colocar el corte de la arista VC en planta"
            els={[...piramide([PIR.A, PIR.B, PIR.C], PIR.V), ...proy(PIR.A, "A", -7), ...proy(PIR.B, "B"), ...proy(PIR.C, "C"), punto(alz(PIR.V), "V''", 7, -4), punto(pla(PIR.V), "V'", 7, -5),
              linea([5, R5.z0 + R5.m * 5], [85, R5.z0 + R5.m * 85], "traza"), texto([5, R5.z0 + R5.m * 5], "plano", { dy: -8, size: 14, color: CAL.p, anchor: "start" })]}>
            {(m) => r.asa(m, "Punto 3′")}
          </Diedrico>
        ),
      }}
    />
  );
}
