"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { C } from "../kit";
import { Arrow } from "../fq2/fuerzas";

/** Física 2.º Bachillerato · 8 Relatividad · 1. Límites de la física clásica y postulados.
 *  Lección de explicación: no lleva reto. */

function Train({ x, y, color = C.ink }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={220} height={44} rx={6} fill="#fff" stroke={color} strokeWidth={2} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={x + 16 + i * 52} y={y + 10} width={32} height={16} fill={`${C.secant}22`} stroke={color} />
      ))}
      <circle cx={x + 40} cy={y + 50} r={7} fill={color} />
      <circle cx={x + 180} cy={y + 50} r={7} fill={color} />
    </g>
  );
}

export default function L38Postulados() {
  const pages: NotebookPage[] = [
    {
      title: "El éter y Michelson–Morley",
      beats: 3,
      tutor: {
        say: ["A finales del siglo XIX la luz era una onda y se suponía que, como el sonido, necesitaba un medio: el éter."],
        doubts: [{ id: "nulo", label: "¿Por qué un resultado nulo fue tan importante?", message: "Porque contradecía la suma clásica de velocidades: la luz no iba más deprisa ni más despacio según el movimiento de la Tierra." }],
      },
    },
    {
      title: "Los postulados de Einstein",
      beats: 3,
      tutor: {
        say: ["En 1905 Einstein no intentó salvar el éter: aceptó el resultado del experimento como punto de partida."],
        doubts: [{ id: "inercial", label: "¿Qué es un sistema inercial?", message: "Uno que no acelera: se mueve en línea recta a velocidad constante o está en reposo. En él se cumple la ley de inercia." }],
      },
    },
    {
      title: "La simultaneidad es relativa",
      beats: 3,
      tutor: {
        say: ["Si c es igual para todos, dos sucesos simultáneos para un observador pueden no serlo para otro."],
        doubts: [{ id: "quien", label: "¿Quién tiene razón?", message: "Los dos. No hay un sistema privilegiado: cada observador mide bien en el suyo. Lo que cambia es el orden temporal de sucesos separados en el espacio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-38" title="Límites de la física clásica y postulados" level="Física; 2.º Bachillerato" pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un resultado nulo">El éter y Michelson–Morley</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Según Galileo, las velocidades se suman: desde un tren a 30 m/s, una pelota lanzada a 10 m/s hacia delante va a 40 m/s respecto a la vía.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Michelson y Morley (1887) dividieron un haz de luz en dos brazos perpendiculares. Si la Tierra se moviera por el éter, la luz tardaría distinto en cada brazo y las franjas se desplazarían al girar el aparato.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>No se desplazaron: la velocidad de la luz era la misma en todas las direcciones.</p>
                    <Note tone="blue">La física clásica también falla a escala atómica: de ahí nace la física cuántica (tema 9).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Interferómetro de Michelson con dos brazos perpendiculares">
                    {beat === 0 && (
                      <g>
                        <line x1={20} y1={220} x2={460} y2={220} stroke={C.muted} strokeWidth={2} />
                        <Train x={80} y={150} />
                        <Arrow x1={110} y1={120} x2={230} y2={120} color={C.point} label="tren; 30 m/s" labelSide="above" width={2} />
                        <circle cx={316} cy={140} r={7} fill={C.curve} />
                        <Arrow x1={326} y1={140} x2={366} y2={140} color={C.curve} label="10 m/s" labelSide="above" width={2} />
                        <text x={240} y={270} textAnchor="middle" fontSize={12} fill={C.ink}>respecto a la vía: 30 + 10 = 40 m/s</text>
                      </g>
                    )}
                    {beat >= 1 && <rect x={40} y={150} width={36} height={20} fill={C.ink} />}
                    {beat >= 1 && <text x={58} y={190} textAnchor="middle" fontSize={11} fill={C.ink}>fuente</text>}
                    {beat >= 1 && (
                      <g>
                        <line x1={76} y1={160} x2={220} y2={160} stroke={C.curve} strokeWidth={2} />
                        <line x1={205} y1={175} x2={235} y2={145} stroke={C.ink} strokeWidth={3} />
                        <line x1={220} y1={160} x2={400} y2={160} stroke={C.curve} strokeWidth={2} />
                        <line x1={220} y1={160} x2={220} y2={40} stroke={C.point} strokeWidth={2} />
                        <line x1={404} y1={135} x2={404} y2={185} stroke={C.ink} strokeWidth={4} />
                        <line x1={195} y1={36} x2={245} y2={36} stroke={C.ink} strokeWidth={4} />
                        <line x1={220} y1={160} x2={220} y2={260} stroke={C.secant} strokeWidth={2} strokeDasharray="5 3" />
                        <rect x={200} y={260} width={40} height={20} fill={`${C.secant}33`} stroke={C.ink} />
                        <text x={220} y={300} textAnchor="middle" fontSize={11} fill={C.ink}>detector</text>
                        <text x={310} y={150} textAnchor="middle" fontSize={11} fill={C.curve}>brazo 1</text>
                        <text x={230} y={100} fontSize={11} fill={C.point}>brazo 2</text>
                      </g>
                    )}
                    {beat >= 2 && <text x={350} y={260} textAnchor="middle" fontSize={12} fill={C.tangent}>franjas quietas</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos postulados (1905)">Los postulados de Einstein</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>1.</strong> Las leyes de la física son las mismas en todos los sistemas de referencia inerciales.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>2.</strong> La velocidad de la luz en el vacío es la misma para todos los observadores inerciales, se mueva o no la fuente:</p>
                    <Formula tex="c = 3\cdot10^8\ \text{m/s}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El éter sobra. A cambio, el tiempo y las distancias dejan de ser absolutos: dependen del observador.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La luz de una linterna en un tren mide c para los dos observadores">
                    <line x1={20} y1={220} x2={460} y2={220} stroke={C.muted} strokeWidth={2} />
                    <Train x={80} y={150} />
                    <Arrow x1={110} y1={120} x2={200} y2={120} color={C.point} label="v" labelSide="above" width={2} />
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={300} y1={172} x2={430} y2={172} color={C.curve} label="c" labelSide="above" width={2.5} />
                        <text x={240} y={270} textAnchor="middle" fontSize={12} fill={C.ink}>en el tren y en el andén: c, no c + v</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; antes y después dependen del observador">La simultaneidad es relativa</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Un destello sale del centro de un vagón que avanza. Para quien viaja dentro, la luz recorre la misma distancia hacia los dos extremos: llega a la vez.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>Para quien está en el andén, la luz también va a c, pero la pared trasera se acerca al destello y la delantera se aleja: llega antes atrás.</p>
                </Reveal>
                <Reveal at={2} beat={beat}>
                  <p>Dos sucesos simultáneos en un sistema no lo son en otro que se mueve respecto a él.</p>
                </Reveal>
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Destello en el centro de un vagón visto desde dentro y desde el andén">
                  <line x1={20} y1={140} x2={460} y2={140} stroke={C.muted} />
                  <Train x={130} y={80} />
                  <circle cx={240} cy={102} r={6} fill={C.curve} />
                  <Arrow x1={232} y1={102} x2={140} y2={102} color={C.curve} width={2} />
                  <Arrow x1={248} y1={102} x2={340} y2={102} color={C.curve} width={2} />
                  <text x={240} y={70} textAnchor="middle" fontSize={11} fill={C.ink}>desde dentro: llegan a la vez</text>
                  {beat >= 1 && (
                    <g>
                      <line x1={20} y1={280} x2={460} y2={280} stroke={C.muted} />
                      <Train x={170} y={220} color={C.point} />
                      <circle cx={240} cy={242} r={6} fill={C.curve} />
                      <Arrow x1={232} y1={242} x2={176} y2={242} color={C.curve} width={2} />
                      <Arrow x1={248} y1={242} x2={340} y2={242} color={C.curve} width={2} dashed />
                      <Arrow x1={300} y1={200} x2={360} y2={200} color={C.point} label="v" labelSide="right" width={2} />
                      <text x={120} y={310} fontSize={11} fill={C.ink}>desde el andén: llega antes atrás</text>
                    </g>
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
