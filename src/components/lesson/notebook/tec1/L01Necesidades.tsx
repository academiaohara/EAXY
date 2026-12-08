"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 1. ¿Qué es la tecnología? Necesidades humanas.
 *  Lección de explicación: el tema no admite una práctica manipulativa con sentido, así que no lleva reto. */

const OBJECTS = [
  { name: "chubasquero", need: "protegerse" },
  { name: "móvil", need: "comunicarse" },
  { name: "bicicleta", need: "desplazarse" },
  { name: "nevera", need: "alimentarse" },
];

export default function L01Necesidades() {
  const pages: NotebookPage[] = [
    {
      title: "La tecnología resuelve problemas",
      beats: 3,
      tutor: {
        say: ["La tecnología son los conocimientos, técnicas y objetos que creamos para resolver problemas y cubrir necesidades."],
        doubts: [{ id: "objeto", label: "¿Solo son objetos?", message: "No: también es tecnología un proceso (cómo se potabiliza el agua) o un servicio (el transporte público)." }],
      },
    },
    {
      title: "Necesidades y deseos",
      beats: 2,
      tutor: {
        say: ["Una necesidad hace falta para vivir con salud y seguridad. Un deseo apetece, pero se puede prescindir de él."],
        doubts: [{ id: "nuevas", label: "¿La tecnología crea necesidades nuevas?", message: "Sí. Hace treinta años nadie necesitaba internet para estudiar; hoy es casi imprescindible." }],
      },
    },
    {
      title: "Ventajas e inconvenientes",
      beats: 2,
      tutor: {
        say: ["Ninguna tecnología es buena o mala por sí misma: depende de cómo se diseña y para qué se usa."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "El coche da libertad para moverse, pero consume petróleo, contamina y ocupa espacio en las ciudades." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-01" title="¿Qué es la tecnología? Necesidades humanas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · de la necesidad a la solución">La tecnología resuelve problemas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Todo empieza por una necesidad real: llueve y hay que ir a clase sin mojarse.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con conocimientos y materiales se crea una solución: un tejido impermeable cosido en forma de chaqueta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La solución se prueba y se mejora. Si por las costuras entra agua, se sellan y se vuelve a probar.</p>
                    <Note tone="blue">Ningún invento nace perfecto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclo de necesidad, solución y prueba">
                    <Card x={90} y={110} label="necesidad" sub="no mojarse" color={C.curve} />
                    {beat >= 1 && <Link x1={150} y1={110} x2={178} y2={110} />}
                    {beat >= 1 && <Card x={240} y={110} label="solución" sub="chubasquero" color={C.derivative} />}
                    {beat >= 2 && <Link x1={300} y1={110} x2={328} y2={110} />}
                    {beat >= 2 && <Card x={390} y={110} label="prueba" sub="¿entra agua?" color={C.tangent} />}
                    {beat >= 2 && <path d="M390,134 C390,220 240,220 240,140" fill="none" stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />}
                    {beat >= 2 && <path d="M240,134 l-5,10 l10,0 z" fill={C.muted} />}
                    {beat >= 2 && (
                      <text x={315} y={222} textAnchor="middle" fontSize={12} fill={C.muted}>
                        mejorar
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
              <PageHeading eyebrow="Explicar · lo que hace falta y lo que apetece">Necesidades y deseos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Comer, beber, abrigarse, tener un techo o comunicarse son necesidades. Cada objeto cotidiano responde a alguna.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El último modelo de móvil es un deseo: el móvil cubre la necesidad de comunicarse, el modelo nuevo no añade una necesidad.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Objetos cotidianos unidos a la necesidad que cubren">
                    {OBJECTS.map((o, i) => (
                      <g key={o.name}>
                        <Card x={110} y={50 + i * 62} w={120} h={38} label={o.name} color={C.ink} />
                        <Link x1={172} y1={50 + i * 62} x2={278} y2={50 + i * 62} />
                        <Card x={350} y={50 + i * 62} w={130} h={38} label={o.need} color={C.curve} />
                      </g>
                    ))}
                    {beat >= 1 && <Card x={110} y={290} w={150} h={34} label="móvil último modelo" color={C.derivative} />}
                    {beat >= 1 && (
                      <text x={200} y={295} fontSize={12} fill={C.derivative}>
                        deseo: no cubre nada nuevo
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · pensar en los efectos">Ventajas e inconvenientes</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>La tecnología ha traído más salud (vacunas, agua potable), más comodidad y trabajos menos duros y más seguros.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>También consume recursos, genera residuos y no llega a todo el mundo por igual. Un buen proyecto piensa en sus efectos antes de construir.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza con ventajas e inconvenientes de la tecnología">
                  <line x1={240} x2={240} y1={120} y2={270} stroke={C.ink} strokeWidth={3} />
                  <line x1={190} x2={290} y1={270} y2={270} stroke={C.ink} strokeWidth={3} />
                  <line x1={100} x2={380} y1={beat >= 1 ? 120 : 140} y2={beat >= 1 ? 120 : 100} stroke={C.ink} strokeWidth={3} />
                  {["salud", "comodidad", "seguridad"].map((t, i) => (
                    <Card key={t} x={100} y={(beat >= 1 ? 96 : 116) - i * 30} w={100} h={26} label={t} color={C.tangent} />
                  ))}
                  {beat >= 1 && ["recursos", "residuos", "desigualdad"].map((t, i) => (
                    <Card key={t} x={380} y={96 - i * 30} w={100} h={26} label={t} color={C.curve} />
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
