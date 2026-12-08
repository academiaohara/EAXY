"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 9. Reutilización, reciclaje y gestión de residuos.
 *  Lección de explicación: no lleva reto (separar residuos por contenedor sería una pregunta de memoria). */

const CYCLE = [
  { label: "uso", x: 240, y: 50 },
  { label: "contenedor", x: 400, y: 120 },
  { label: "planta de reciclaje", x: 360, y: 250 },
  { label: "materia prima", x: 120, y: 250 },
  { label: "producto nuevo", x: 80, y: 120 },
];

const BINS = [
  { label: "amarillo", sub: ["envases", "latas", "briks"], color: "#d4a20b" },
  { label: "azul", sub: ["papel", "y cartón"], color: C.curve },
  { label: "verde", sub: ["envases", "de vidrio"], color: C.tangent },
  { label: "punto limpio", sub: ["pilas", "aparatos", "aceite"], color: C.point },
];

export default function L23Reciclaje() {
  const pages: NotebookPage[] = [
    {
      title: "Reducir, reutilizar y reciclar",
      beats: 3,
      tutor: {
        say: ["Las tres erres van en orden: lo mejor es el residuo que no llega a existir."],
        doubts: [{ id: "reciclar", label: "¿Reciclar no es lo mejor?", message: "Ahorra materia prima, pero gasta energía en recoger, transportar y transformar. Reducir y reutilizar ahorran más." }],
      },
    },
    {
      title: "El ciclo del reciclaje",
      beats: 2,
      tutor: {
        say: ["Al reciclar, el residuo vuelve a ser materia prima y la cadena se cierra."],
        doubts: [{ id: "veces", label: "¿Se puede reciclar siempre?", message: "El vidrio y el aluminio, casi indefinidamente. El papel y muchos plásticos pierden calidad en cada vuelta." }],
      },
    },
    {
      title: "Cada residuo en su contenedor",
      beats: 2,
      tutor: {
        say: ["Separar bien en casa es lo que permite reciclar después."],
        doubts: [{ id: "pilas", label: "¿Por qué las pilas aparte?", message: "Llevan metales pesados que contaminan el suelo y el agua si acaban en un vertedero." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-23" title="Reutilización, reciclaje y gestión de residuos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · las tres erres, en orden">Reducir, reutilizar y reciclar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Reducir: consumir solo lo necesario y elegir productos con menos envase.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Reutilizar: darle otro uso a un objeto o repararlo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Reciclar: convertir el residuo en materia prima para fabricar algo nuevo.</p>
                    <Note tone="blue">Reciclar es la última opción, no la primera.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pirámide invertida: reducir, reutilizar, reciclar">
                    <polygon points="80,50 400,50 360,120 120,120" fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
                    <text x={240} y={92} textAnchor="middle" fontSize={15} fill={C.tangent}>
                      reducir
                    </text>
                    {beat >= 1 && <polygon points="125,130 355,130 315,200 165,200" fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && (
                      <text x={240} y={172} textAnchor="middle" fontSize={15} fill={C.curve}>
                        reutilizar
                      </text>
                    )}
                    {beat >= 2 && <polygon points="170,210 310,210 270,280 210,280" fill={`${C.secant}33`} stroke={C.secant} strokeWidth={2} />}
                    {beat >= 2 && (
                      <text x={240} y={252} textAnchor="middle" fontSize={15} fill={C.secant}>
                        reciclar
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cerrar la cadena">El ciclo del reciclaje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Usamos el producto, lo depositamos en su contenedor y llega a una planta donde se separa y se limpia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El material recuperado sustituye a la materia prima y se fabrica un producto nuevo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo: uso, contenedor, planta, materia prima, producto nuevo">
                    {CYCLE.map((c, i) => (
                      <Card key={c.label} x={c.x} y={c.y} w={i === 2 ? 150 : 120} h={40} label={c.label} color={i < 3 ? C.curve : C.tangent} active={i < 3 || beat >= 1} />
                    ))}
                    <Link x1={300} y1={60} x2={370} y2={98} />
                    <Link x1={400} y1={140} x2={380} y2={228} />
                    {beat >= 1 && <Link x1={284} y1={250} x2={182} y2={250} color={C.tangent} />}
                    {beat >= 1 && <Link x1={110} y1={230} x2={86} y2={142} color={C.tangent} />}
                    {beat >= 1 && <Link x1={110} y1={100} x2={180} y2={58} color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · separar en casa">Cada residuo en su contenedor</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Amarillo: envases ligeros de plástico, latas y briks. Azul: papel y cartón. Verde: envases de vidrio.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Los residuos peligrosos o voluminosos, como pilas, aparatos eléctricos o aceite usado, van al punto limpio.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Contenedores amarillo, azul, verde y punto limpio">
                  {BINS.map((b, i) => (
                    <g key={b.label} opacity={i < 3 || beat >= 1 ? 1 : 0.3}>
                      <rect x={30 + i * 110} y={90} width={90} height={110} rx={8} fill={`${b.color}44`} stroke={b.color} strokeWidth={2} />
                      <rect x={24 + i * 110} y={78} width={102} height={14} rx={4} fill={b.color} />
                      <text x={75 + i * 110} y={230} textAnchor="middle" fontSize={13} fill={C.ink}>
                        {b.label}
                      </text>
                      {b.sub.map((t, k) => (
                        <text key={t} x={75 + i * 110} y={124 + k * 18} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {t}
                        </text>
                      ))}
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
