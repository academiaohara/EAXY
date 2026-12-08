"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 5. Las fases del proyecto tecnológico.
 *  Lección de explicación: no lleva reto (ordenar fases sería una pregunta de memoria). */

const PHASES = [
  { t: "problema", x: 70, y: 80 },
  { t: "información", x: 190, y: 80 },
  { t: "diseño", x: 310, y: 80 },
  { t: "planificación", x: 420, y: 160 },
  { t: "construcción", x: 310, y: 240 },
  { t: "evaluación", x: 190, y: 240 },
  { t: "mejora", x: 70, y: 240 },
];
const COLORS = [C.curve, C.secant, C.derivative, C.tangent, C.point, C.curve, C.muted];

const DOCS = ["bocetos y planos", "lista de materiales", "registro del trabajo", "memoria técnica"];

export default function L05Fases() {
  const pages: NotebookPage[] = [
    {
      title: "Las siete fases",
      beats: 3,
      tutor: {
        say: ["El proceso tecnológico es un camino ordenado del problema a una solución construida y probada."],
        doubts: [{ id: "saltar", label: "¿Y si corto la madera sin diseñar?", message: "Lo más probable es repetir piezas y gastar material de más: diseñar y planificar antes ahorra tiempo." }],
      },
    },
    {
      title: "Documentar el proceso",
      beats: 2,
      tutor: {
        say: ["Todo el proyecto se deja por escrito: así otros pueden entenderlo y repetirlo."],
        doubts: [{ id: "memoria", label: "¿Qué lleva la memoria técnica?", message: "El problema, las ideas que se descartaron, el diseño elegido, cómo se construyó, el presupuesto y las conclusiones de la evaluación." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-05" title="Las fases del proyecto tecnológico" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un método para resolver problemas">Las siete fases</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Primero se define el problema, se busca información, se diseñan ideas y se elige una, y se planifica: materiales, tareas, tiempo y dinero.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después se construye el prototipo, se evalúa si cumple los requisitos y se anotan mejoras.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si algo falla, se vuelve a la fase necesaria: el proceso es un ciclo, no una línea.</p>
                    <Note tone="blue">Un fallo en la prueba es información para mejorar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las siete fases del proyecto tecnológico en ciclo">
                    {PHASES.map((p, i) => (
                      <Card key={p.t} x={p.x} y={p.y} w={104} h={40} label={p.t} color={COLORS[i]} active={i < 4 || beat >= 1} />
                    ))}
                    <Link x1={122} y1={80} x2={138} y2={80} />
                    <Link x1={242} y1={80} x2={258} y2={80} />
                    <Link x1={365} y1={92} x2={400} y2={140} />
                    {beat >= 1 && <Link x1={400} y1={180} x2={365} y2={228} />}
                    {beat >= 1 && <Link x1={258} y1={240} x2={242} y2={240} />}
                    {beat >= 1 && <Link x1={138} y1={240} x2={122} y2={240} />}
                    {beat >= 2 && <path d="M70,220 C70,150 300,160 310,100" fill="none" stroke={C.curve} strokeWidth={2} strokeDasharray="5 4" />}
                    {beat >= 2 && <path d="M310,100 l-7,8 l10,3 z" fill={C.curve} />}
                    {beat >= 2 && (
                      <text x={250} y={180} textAnchor="middle" fontSize={12} fill={C.curve}>
                        volver atrás
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · dejarlo por escrito">Documentar el proceso</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Mientras se trabaja se guardan los bocetos y planos, la lista de materiales y un registro de qué hizo cada uno y cuándo.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Al final, la memoria técnica lo resume todo: el problema, las soluciones, el proceso y las conclusiones.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Documentos del proyecto que acaban en la memoria técnica">
                  {DOCS.slice(0, 3).map((d, i) => (
                    <Card key={d} x={120} y={80 + i * 80} w={170} h={44} label={d} color={C.ink} />
                  ))}
                  {beat >= 1 && DOCS.slice(0, 3).map((d, i) => <Link key={d} x1={206} y1={80 + i * 80} x2={300} y2={160} />)}
                  {beat >= 1 && <Card x={370} y={160} w={140} h={60} label={DOCS[3]} sub="lo resume todo" color={C.tangent} />}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
