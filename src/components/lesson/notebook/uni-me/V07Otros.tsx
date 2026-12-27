"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { LEVEL5 } from "./motores2";
import { V07_DOUBTS } from "./tema5-dudas";
import { DahlanderPolesFigure, UniversalMotorFigure } from "./tema5-figuras";

/** Máquinas Eléctricas · Tema 5 · 7. Otros motores: universal y Dahlander (teoría que entra en el test). */

export default function V07Otros() {
  const pages: NotebookPage[] = [
    { title: "Motor universal", beats: 2, tutor: { doubts: V07_DOUBTS[0] } },
    { title: "Dahlander: dos velocidades", beats: 2, tutor: { doubts: V07_DOUBTS[1] } },
  ];

  return (
    <Notebook lessonId="me5-07" title="Otros motores: universal y Dahlander" level={LEVEL5} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un motor de colector en serie">Motor universal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Es un motor de colector con el inductor en serie con el inducido. Si la corriente cambia de sentido, cambian a la vez el campo y la corriente del rotor, y el par conserva su sentido: <strong>funciona igual en continua que en alterna</strong>. De ahí su nombre.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tiene un par de arranque muy alto, gira muy deprisa (miles de r/min) y su velocidad cae mucho con la carga. Se usa en potencias pequeñas: taladros, aspiradoras, batidoras.</p>
                    <Note tone="red">Las escobillas sobre el colector chispean: se desgastan, hacen ruido y perturbaciones eléctricas.</Note>
                  </Reveal>
                </div>
                <div>
                  <UniversalMotorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; cambiar los polos con las conexiones">Dahlander: dos velocidades</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Cada fase tiene un devanado con una toma en el medio. Si las dos mitades llevan la corriente en el mismo sentido, crean el doble de polos que si una la lleva al revés: el motor tiene <strong>dos velocidades en relación 1:2</strong>, por ejemplo 1 500 y 3 000 r/min a 50 Hz.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>La conexión habitual es triángulo para la velocidad lenta y doble estrella para la rápida. Es un cambio a saltos, sin variador: ventiladores de dos velocidades, máquinas herramienta, elevación sencilla.</p>
                  <Note tone="blue">Para otras relaciones, como 4 y 6 polos, hacen falta dos devanados separados en el mismo estátor.</Note>
                </Reveal>
              </div>
              <div>
                <DahlanderPolesFigure beat={beat} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
