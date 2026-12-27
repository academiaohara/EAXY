"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { LEVEL } from "./dibujo";
import {
  AutotransformerFigure,
  ClockIndexFigure,
  OpenDeltaFigure,
  ZigzagPhasorFigure,
} from "./L10GruposFiguras";
import { L10_DOUBTS } from "./tema1-dudas";

/** Máquinas Eléctricas · Tema 1 · 10. Grupos de conexión y otros transformadores (teoría que entra en el test). */

export default function L10Grupos() {
  const pages: NotebookPage[] = [
    { title: "Índice horario", beats: 3, tutor: { doubts: L10_DOUBTS[0] } },
    { title: "Dyn y zigzag en distribución", beats: 2, tutor: { doubts: L10_DOUBTS[1] } },
    { title: "Banco en V", beats: 2, tutor: { doubts: L10_DOUBTS[2] } },
    { title: "Autotransformador", beats: 2, tutor: { doubts: L10_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me1-10" title="Grupos de conexión y otros transformadores" level={LEVEL} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; el desfase entre alta y baja">Índice horario</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un trifásico, la tensión de alta y la de baja de una misma fase no tienen por qué estar en fase: según se conecten los devanados (estrella, triángulo o zigzag) aparece un desfase, siempre múltiplo de 30°.</p>
                    <Formula tex={String.raw`\text{desfase} = \text{índice}\cdot 30^\circ`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se lee como un reloj: la tensión de alta es la aguja larga, en las 12, y la de baja la corta. En Dy11 la baja está en las 11: adelanta 30°. En Yy0 están en fase.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En Dy5 la baja está en las 5: retrasa 150°. Dos transformadores solo pueden ir en paralelo con el mismo índice; si no, entre sus secundarios habría tensión y circularía una corriente enorme.</p>
                    <Note tone="red">Además del índice, en paralelo hacen falta la misma relación de transformación y tensiones de cortocircuito parecidas.</Note>
                  </Reveal>
                </div>
                <div>
                  <ClockIndexFigure beat={beat} />
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; las conexiones de la red de distribución">Dyn y zigzag en distribución</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El transformador de distribución típico es <strong>Dyn</strong>: el triángulo de alta deja circular los terceros armónicos de la corriente magnetizante y reparte entre las tres fases de alta una carga desequilibrada de baja; la estrella de baja da el neutro para conectar receptores entre fase y neutro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el <strong>zigzag</strong> cada fase de baja se parte en dos mitades sobre columnas distintas. Una carga en una sola fase reparte su efecto entre dos columnas, así que soporta bien el desequilibrio. Se usa en distribución pequeña (Yzn) y para crear un neutro de puesta a tierra.</p>
                    <Note tone="blue">Las dos mitades se suman a 120°: el zigzag necesita algo más de cobre (un 15 % más) para la misma tensión.</Note>
                  </Reveal>
                </div>
                <div>
                  <ZigzagPhasorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres monofásicos menos uno">Banco en V</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un banco de tres transformadores monofásicos en triángulo puede seguir dando servicio si se retira uno: con dos se forma un <strong>triángulo abierto</strong> (conexión V), y la tensión trifásica sigue equilibrada.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero cada transformador lleva ahora la corriente de línea, no la de línea entre √3. La potencia del banco en V no es 2·S sino:</p>
                    <Formula tex={String.raw`S_V = \sqrt3\,S_1`} />
                    <p>Es el 57,7 % de lo que daban los tres y el 86,6 % de la potencia instalada en los dos.</p>
                  </Reveal>
                </div>
                <div>
                  <OpenDeltaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; un devanado con una toma">Autotransformador</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Un solo devanado con una toma intermedia: parte de la potencia pasa a la carga directamente, por conducción, y solo el resto por inducción. La parte que se transforma de verdad es:</p>
                  <Formula tex={String.raw`S_{propia} = S_{paso}\left(1 - \frac{U_2}{U_1}\right)`} />
                  <p>Con la misma potencia de paso es más pequeño, más barato y con menos pérdidas que uno de dos devanados.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>La ventaja solo es grande si las dos tensiones son parecidas (relación cercana a 1), como al unir dos redes de transporte. A cambio, no aísla los dos lados: un defecto puede llevar la tensión de alta a la baja, así que es menos seguro. Y su impedancia de cortocircuito es menor.</p>
                  <Note tone="red">No se usa para bajar a la tensión de consumo: ahí manda la seguridad del aislamiento galvánico.</Note>
                </Reveal>
              </div>
              <div>
                <AutotransformerFigure beat={beat} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
