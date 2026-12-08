"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 3. Ciencia, técnica, tecnología e ingeniería.
 *  Lección de explicación: no lleva reto. */

const ROLES = [
  { t: "ciencia", s: "¿por qué aguanta el arco?", x: 120, y: 60, c: C.curve },
  { t: "técnica", s: "tallar y encajar piedras", x: 360, y: 60, c: C.secant },
  { t: "tecnología", s: "cruzar el río", x: 120, y: 270, c: C.tangent },
  { t: "ingeniería", s: "calcular y dirigir la obra", x: 360, y: 270, c: C.derivative },
];

export default function L03Ciencia() {
  const pages: NotebookPage[] = [
    {
      title: "El ejemplo del puente",
      beats: 4,
      tutor: {
        say: ["Cuatro palabras que se confunden. En un puente de piedra se ve qué aporta cada una."],
        doubts: [{ id: "romanos", label: "¿Los romanos sabían la ciencia del arco?", message: "No con las leyes de hoy. Dominaban la técnica por ensayo y error: la técnica puede ir por delante de la explicación científica." }],
      },
    },
    {
      title: "Ciencia y tecnología se alimentan",
      beats: 2,
      tutor: {
        say: ["La ciencia busca conocer; la tecnología busca resolver. Cada una empuja a la otra."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "La óptica permitió fabricar telescopios, y los telescopios permitieron descubrir las lunas de Júpiter." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-03" title="Ciencia, técnica, tecnología e ingeniería" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro conceptos en un proyecto">El ejemplo del puente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Ciencia: estudia la naturaleza para entender por qué ocurren las cosas, como el reparto de fuerzas en un arco.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Técnica: los procedimientos y habilidades para hacer algo, como tallar las piedras y colocarlas en orden.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Tecnología: aplica ciencia y técnica para resolver una necesidad, aquí cruzar el río.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>Ingeniería: la profesión que diseña, calcula y dirige la construcción de la solución.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Puente de arco con los cuatro conceptos a su alrededor">
                    <path d="M60,200 L170,200 A70,70 0 0 1 310,200 L420,200" fill="none" stroke={C.ink} strokeWidth={3} />
                    <line x1={60} x2={420} y1={130} y2={130} stroke={C.ink} strokeWidth={4} />
                    <path d="M60,222 Q150,212 240,222 T420,222" fill="none" stroke={C.curve} strokeWidth={2} opacity={0.6} />
                    {ROLES.filter((_, i) => i <= beat).map((r) => (
                      <Card key={r.t} x={r.x} y={r.y} w={190} h={44} label={r.t} sub={r.s} color={r.c} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · conocer y resolver">Ciencia y tecnología se alimentan</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>La ciencia aporta conocimientos: saber cómo se transmite la electricidad permite diseñar una linterna.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>La tecnología devuelve instrumentos: microscopios y telescopios con los que la ciencia descubre más.</p>
                  <Note tone="blue">Ciencia: conocer. Tecnología: resolver.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo entre ciencia y tecnología">
                  <Card x={110} y={160} w={140} h={50} label="ciencia" sub="conocer" color={C.curve} />
                  <Card x={370} y={160} w={140} h={50} label="tecnología" sub="resolver" color={C.tangent} />
                  <path d="M150,130 C200,70 280,70 330,130" fill="none" stroke={C.curve} strokeWidth={2} />
                  <Link x1={320} y1={118} x2={332} y2={134} color={C.curve} />
                  <text x={240} y={70} textAnchor="middle" fontSize={12} fill={C.curve}>
                    conocimientos
                  </text>
                  {beat >= 1 && <path d="M330,190 C280,250 200,250 150,190" fill="none" stroke={C.tangent} strokeWidth={2} />}
                  {beat >= 1 && <Link x1={160} y1={202} x2={148} y2={186} color={C.tangent} />}
                  {beat >= 1 && (
                    <text x={240} y={262} textAnchor="middle" fontSize={12} fill={C.tangent}>
                      instrumentos
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
