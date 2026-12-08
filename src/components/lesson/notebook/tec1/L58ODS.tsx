"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 7. Desarrollo tecnológico, ODS y el entorno asturiano.
 *  Lección de explicación: no lleva reto. */

const ODS = [
  { n: 6, name: "agua limpia", sub: "depuradoras, ahorro de agua", color: C.curve },
  { n: 7, name: "energía no contaminante", sub: "renovables", color: C.secant },
  { n: 9, name: "industria e innovación", sub: "infraestructuras", color: C.derivative },
  { n: 11, name: "ciudades sostenibles", sub: "transporte, residuos", color: C.point },
  { n: 12, name: "consumo responsable", sub: "reducir, reutilizar, reciclar", color: C.tangent },
  { n: 13, name: "acción por el clima", sub: "menos emisiones", color: C.muted },
];

const ASTURIAS = [
  { label: "minería y siderurgia", sub: "motor histórico, gran impacto", color: C.muted },
  { label: "agua y viento", sub: "centrales hidráulicas, parques eólicos", color: C.curve },
  { label: "gestión de residuos", sub: "recogida selectiva y reciclaje (Cogersa)", color: C.tangent },
  { label: "recuperar el paisaje", sub: "minas restauradas, patrimonio industrial", color: C.secant },
];

export default function L58ODS() {
  const pages: NotebookPage[] = [
    {
      title: "La tecnología y los ODS",
      beats: 2,
      tutor: {
        say: ["Los Objetivos de Desarrollo Sostenible son 17 metas de las Naciones Unidas para la Agenda 2030."],
        doubts: [{ id: "varios", label: "¿Una tecnología puede servir a varios ODS?", message: "Sí: un parque eólico ayuda a la energía limpia y a la acción por el clima a la vez." }],
      },
    },
    {
      title: "Una tecnología con ética",
      beats: 2,
      tutor: {
        say: ["Antes de crear algo, y antes de comprarlo, conviene hacerse algunas preguntas."],
        doubts: [{ id: "quien", label: "¿Quién decide si es ético?", message: "Todos los que participan: quien diseña, quien fabrica, quien compra y las leyes que lo regulan." }],
      },
    },
    {
      title: "La tecnología en el entorno asturiano",
      beats: 2,
      tutor: {
        say: ["Asturias tiene una larga historia industrial y hoy vive una transición hacia un modelo más sostenible."],
        doubts: [{ id: "concejo", label: "¿Y en mi concejo?", message: "Busca qué industria, central, depuradora o punto limpio tienes cerca y a qué ODS contribuye." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-58" title="Desarrollo tecnológico, ODS y el entorno asturiano" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Agenda 2030">La tecnología y los ODS</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los ODS buscan acabar con la pobreza, cuidar el planeta y garantizar el bienestar. La tecnología aporta soluciones a muchos de ellos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por ejemplo: depuradoras para el agua (ODS 6), renovables para la energía (ODS 7) o reciclaje para el consumo responsable (ODS 12).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis ODS relacionados con la tecnología">
                    {ODS.map((o, k) =>
                      k < 3 || beat >= 1 ? <Card key={o.n} x={k % 2 === 0 ? 125 : 355} y={60 + Math.floor(k / 2) * 95} w={210} h={56} label={`ODS ${o.n} · ${o.name}`} sub={o.sub} color={o.color} /> : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · preguntas antes y después">Una tecnología con ética</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Antes de crear: ¿a quién beneficia? ¿Quién puede salir perjudicado? ¿Qué residuos genera? ¿Se puede reparar?</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Antes de comprar o usar: ¿lo necesito? ¿Cuánto durará? ¿Qué haré con él cuando deje de funcionar?</p>
                    <Note tone="blue">Un aparato que dura 10 años y se repara genera menos residuos que cinco que duran 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Preguntas éticas al diseñar y al usar">
                    <Card x={240} y={90} w={360} h={70} label="al diseñar" sub="¿a quién beneficia? ¿qué residuos deja?" color={C.curve} />
                    {beat >= 1 && <Card x={240} y={220} w={360} h={70} label="al comprar y usar" sub="¿lo necesito? ¿cuánto durará?" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · de la industria a la transición">La tecnología en el entorno asturiano</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>La minería del carbón y la siderurgia fueron el motor de la industria asturiana, con un gran impacto en el paisaje y el aire. El agua y el viento se aprovechan en centrales hidráulicas y parques eólicos.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Hoy el consorcio público Cogersa gestiona la recogida selectiva y el reciclaje, y se restauran antiguas minas y se conserva el patrimonio industrial.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Industria, energía, residuos y paisaje en Asturias">
                  {ASTURIAS.map((a, k) => (k < 2 || beat >= 1 ? <Card key={a.label} x={240} y={50 + k * 72} w={360} h={54} label={a.label} sub={a.sub} color={a.color} /> : null))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
