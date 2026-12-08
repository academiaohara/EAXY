"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 08 Tecnología sostenible · 2. Consumo responsable.
 *  Lección de explicación: no lleva reto. */

const QUESTIONS = [
  { q: "¿lo necesito?", sub: "necesidad o deseo", color: C.curve },
  { q: "¿es duradero y reparable?", sub: "dura el doble, gasta la mitad", color: C.tangent },
  { q: "¿tiene envase de más?", sub: "mejor a granel o reutilizable", color: C.secant },
  { q: "¿de dónde viene?", sub: "local y de temporada", color: C.point },
];

export default function L53Consumo() {
  const pages: NotebookPage[] = [
    {
      title: "Comprar con cabeza",
      beats: 2,
      tutor: {
        say: ["Consumir de forma responsable es elegir mirando el impacto ambiental y social, no solo el precio."],
        doubts: [{ id: "caro", label: "¿Lo responsable es siempre más caro?", message: "No siempre: no comprar lo que no necesitas o reparar lo que tienes suele ser lo más barato." }],
      },
    },
    {
      title: "Obsolescencia",
      beats: 2,
      tutor: {
        say: ["Un producto queda obsoleto cuando se sustituye por otro. A veces es por diseño y a veces por moda."],
        doubts: [{ id: "reparar", label: "¿Qué es el derecho a reparar?", message: "Normas europeas que obligan a vender piezas de repuesto y a que los aparatos se puedan abrir y arreglar." }],
      },
    },
    {
      title: "El precio por año de uso",
      beats: 2,
      tutor: {
        say: ["Lo barato puede salir caro si dura poco: hay que dividir el precio entre el tiempo de uso."],
        doubts: [{ id: "ambiente", label: "¿Y el medio ambiente?", message: "Pasa lo mismo con la huella: un producto que dura más reparte su impacto entre más años." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-53" title="Consumo responsable" level="Tecnología · 1.º ESO" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuatro preguntas antes de comprar">Comprar con cabeza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Antes de comprar: ¿lo necesito o solo me apetece? ¿Durará y se podrá reparar?</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y después: ¿trae más envase del necesario? ¿Viene de lejos o es de cerca y de temporada?</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro preguntas del consumo responsable">
                    {QUESTIONS.map((q, k) =>
                      k < 2 || beat >= 1 ? <Card key={q.q} x={240} y={50 + k * 72} w={300} h={50} label={q.q} sub={q.sub} color={q.color} /> : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · programada y percibida">Obsolescencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Obsolescencia programada: el fabricante diseña el producto para que dure poco y haya que comprar otro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Obsolescencia percibida: el producto funciona, pero se cambia porque la moda o la publicidad dicen que está anticuado.</p>
                    <Note tone="blue">Contra las dos: reparar, actualizar y reutilizar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Obsolescencia programada frente a percibida">
                    <Card x={240} y={80} w={320} h={56} label="programada" sub="se estropea pronto por diseño" color={C.derivative} />
                    {beat >= 1 && <Card x={240} y={170} w={320} h={56} label="percibida" sub="funciona, pero «ya no se lleva»" color={C.secant} />}
                    {beat >= 1 && <Card x={240} y={260} w={320} h={46} label="reparar · actualizar · reutilizar" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar · precio ÷ tiempo de uso">El precio por año de uso</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Unas zapatillas de 30 € que duran medio año cuestan 30 ÷ 0,5 = 60 € por año de uso.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Otras de 60 € que duran dos años cuestan 60 ÷ 2 = 30 € por año: la mitad, aunque el precio en la tienda sea el doble.</p>
                  <Note tone="blue">Lo duradero gasta menos dinero y menos recursos.</Note>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coste por año de unas zapatillas baratas y de otras duraderas">
                  <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                  <rect x={110} y={260 - 60 * 3} width={80} height={60 * 3} fill={`${C.derivative}33`} stroke={C.derivative} />
                  <text x={150} y={70} textAnchor="middle" fontSize={13} fill={C.derivative}>
                    60 € / año
                  </text>
                  <text x={150} y={282} textAnchor="middle" fontSize={12} fill={C.ink}>
                    30 €, medio año
                  </text>
                  {beat >= 1 && <rect x={290} y={260 - 30 * 3} width={80} height={30 * 3} fill={`${C.tangent}33`} stroke={C.tangent} />}
                  {beat >= 1 && (
                    <text x={330} y={160} textAnchor="middle" fontSize={13} fill={C.tangent}>
                      30 € / año
                    </text>
                  )}
                  {beat >= 1 && (
                    <text x={330} y={282} textAnchor="middle" fontSize={12} fill={C.ink}>
                      60 €, dos años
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
