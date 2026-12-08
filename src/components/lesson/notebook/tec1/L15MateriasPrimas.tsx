"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 1. Materias primas y materiales transformados.
 *  Lección de explicación: no lleva reto (clasificar por origen sería una pregunta de memoria). */

const CHAINS = [
  { raw: "árbol", process: "aserrado", material: "tablero", object: "mesa", color: C.tangent },
  { raw: "mineral de hierro", process: "fundición", material: "acero", object: "bicicleta", color: C.curve },
  { raw: "petróleo", process: "refinado", material: "plástico", object: "botella", color: C.point },
];

const ORIGINS = [
  { label: "vegetal", sub: "madera, algodón, corcho", color: C.tangent, x: 130, y: 80 },
  { label: "animal", sub: "lana, seda, cuero", color: C.secant, x: 350, y: 80 },
  { label: "mineral", sub: "arcilla, arena, cobre", color: C.curve, x: 130, y: 190 },
  { label: "fósil", sub: "petróleo, carbón", color: C.point, x: 350, y: 190 },
];

export default function L15MateriasPrimas() {
  const pages: NotebookPage[] = [
    {
      title: "De la naturaleza al objeto",
      beats: 3,
      tutor: {
        say: ["Casi todo lo que usas empezó siendo algo extraído de la naturaleza y transformado varias veces."],
        doubts: [{ id: "diferencia", label: "¿Materia prima o material?", message: "Si se ha extraído tal cual, es materia prima. Si ya ha pasado por un proceso (aserrar, fundir, refinar), es un material." }],
      },
    },
    {
      title: "Tres cadenas de transformación",
      beats: 3,
      tutor: {
        say: ["Cada cadena tiene los mismos eslabones: materia prima, proceso, material y objeto."],
        doubts: [{ id: "papel", label: "¿Y el papel?", message: "Es otra cadena del árbol: la madera se tritura en pasta de celulosa, que se prensa y se seca en láminas." }],
      },
    },
    {
      title: "Según su origen",
      beats: 2,
      tutor: {
        say: ["Las materias primas se agrupan por su procedencia: plantas, animales, el subsuelo o los restos fósiles."],
        doubts: [{ id: "renovable", label: "¿Cuáles se acaban?", message: "Los minerales y los combustibles fósiles son limitados. Los bosques se renuevan, pero despacio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-15" title="Materias primas y materiales transformados" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · extraer y transformar">De la naturaleza al objeto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las materias primas se extraen de la naturaleza sin transformar: un tronco, un mineral, el petróleo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al transformarlas se obtienen los materiales, listos para fabricar: un tablero, una chapa de acero, una lámina de plástico.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con los materiales se fabrican los objetos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Del árbol al tablero y del tablero a la mesa">
                    <Card x={80} y={160} w={110} label="árbol" sub="materia prima" color={C.tangent} />
                    {beat >= 1 && <Link x1={137} y1={160} x2={183} y2={160} />}
                    {beat >= 1 && <Card x={240} y={160} w={110} label="tablero" sub="material" color={C.secant} />}
                    {beat >= 2 && <Link x1={297} y1={160} x2={343} y2={160} />}
                    {beat >= 2 && <Card x={400} y={160} w={110} label="mesa" sub="objeto" color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · materia prima, proceso, material, objeto">Tres cadenas de transformación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El árbol se asierra en tablones y tableros, con los que se hace un mueble.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El mineral de hierro se funde y se convierte en acero, que da forma al cuadro de una bicicleta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El petróleo se refina y de él se obtiene el plástico de una botella.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cadenas de la materia prima al objeto">
                    {CHAINS.map((ch, i) =>
                      beat >= i ? (
                        <g key={ch.raw}>
                          <Card x={70} y={70 + i * 90} w={120} h={40} label={ch.raw} color={ch.color} />
                          <Link x1={132} y1={70 + i * 90} x2={192} y2={70 + i * 90} color={ch.color} />
                          <text x={162} y={60 + i * 90} textAnchor="middle" fontSize={10} fill={C.muted}>
                            {ch.process}
                          </text>
                          <Card x={250} y={70 + i * 90} w={104} h={40} label={ch.material} color={ch.color} />
                          <Link x1={304} y1={70 + i * 90} x2={354} y2={70 + i * 90} color={ch.color} />
                          <Card x={412} y={70 + i * 90} w={104} h={40} label={ch.object} color={ch.color} />
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · cuatro procedencias">Según su origen</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Vegetal: de las plantas. Animal: de los animales. Mineral: del subsuelo. Fósil: de restos de seres vivos enterrados hace millones de años.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Del petróleo salen los plásticos y muchos combustibles; por eso los plásticos dependen de un recurso fósil.</p>
                  <Note tone="blue">Minerales y combustibles fósiles son limitados: reciclar ahorra materia prima.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Materias primas vegetales, animales, minerales y fósiles">
                  {ORIGINS.map((o, i) => (
                    <Card key={o.label} x={o.x} y={o.y} w={190} h={56} label={o.label} sub={o.sub} color={o.color} active={i < 3 || beat >= 1} />
                  ))}
                  {beat >= 1 && <Link x1={350} y1={220} x2={350} y2={262} color={C.point} />}
                  {beat >= 1 && (
                    <text x={350} y={282} textAnchor="middle" fontSize={12} fill={C.point}>
                      plásticos y combustibles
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
