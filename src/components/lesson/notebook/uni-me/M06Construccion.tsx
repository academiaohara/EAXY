"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading } from "../primitives";
import { LEVEL3 } from "./motor";
import { M06_DOUBTS } from "./tema3-dudas";
import {
  CageVsWoundRotorFigure,
  CoolingIpFigure,
  FrameSizeFigure,
  LowSlipEfficiencyFigure,
  NoLoadCurrentAirgapFigure,
} from "./tema3-figuras";

/** Máquinas Eléctricas · Tema 3 · 6. Construcción y placa del motor de inducción (teoría que entra en el test). */

export default function M06Construccion() {
  const pages: NotebookPage[] = [
    { title: "Jaula o rotor bobinado", beats: 2, tutor: { doubts: M06_DOUBTS[0] } },
    { title: "Deslizamiento pequeño, rendimiento alto", beats: 2, tutor: { doubts: M06_DOUBTS[1] } },
    { title: "La corriente de vacío y el entrehierro", beats: 2, tutor: { doubts: M06_DOUBTS[2] } },
    { title: "Refrigeración y grado IP", beats: 2, tutor: { doubts: M06_DOUBTS[3] } },
    { title: "Tamaño constructivo", beats: 2, tutor: { doubts: M06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me3-06" title="Construcción y placa del motor de inducción" level={LEVEL3} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los dos tipos de rotor">Jaula o rotor bobinado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Jaula de ardilla:</strong> barras de aluminio o cobre en las ranuras, unidas en cortocircuito por dos anillos. Robusto, barato y sin mantenimiento: es el motor industrial por excelencia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Rotor bobinado:</strong> un devanado trifásico cuyas puntas salen por tres anillos y escobillas. Permite añadir resistencias en el rotor para arrancar con más par y menos corriente, o regular. A cambio es más caro y las escobillas necesitan mantenimiento.</p>
                    <Note tone="blue">Con más resistencia en el rotor, el par máximo es el mismo pero se da con más deslizamiento: se puede llevar al arranque.</Note>
                  </Reveal>
                </div>
                <div>
                  <CageVsWoundRotorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; por qué s es de unos pocos por ciento">Deslizamiento pequeño, rendimiento alto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De la potencia que cruza el entrehierro, la jaula se queda con la fracción s y solo el resto pasa a potencia mecánica. Aunque el resto de pérdidas fueran nulas:</p>
                    <Formula tex={String.raw`\eta < 1 - s`} />
                    <p>Por eso los motores se diseñan con un deslizamiento nominal pequeño, de un 1 a un 5 %: menos pérdidas en el rotor y menos calor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el otro extremo, en sincronismo (<M tex="s = 0" />) el rotor no corta flujo: no se induce tensión, no hay corriente en el rotor y no hay par. Como motor nunca llega a la velocidad del campo.</p>
                  </Reveal>
                </div>
                <div>
                  <LowSlipEfficiencyFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el aire cuesta corriente">La corriente de vacío y el entrehierro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El flujo de un motor tiene que cruzar dos veces el entrehierro entre estátor y rotor. El aire necesita mucha más fuerza magnetomotriz que el hierro, así que la corriente magnetizante es mucho mayor que en un transformador: del orden de un tercio de la nominal, frente a unos pocos por ciento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso el entrehierro se hace tan pequeño como permite la mecánica, y un motor en vacío o poco cargado trabaja con un factor de potencia muy bajo. Si el entrehierro crece (desgaste de rodamientos, otro rotor), sube la corriente de vacío y empeora el factor de potencia.</p>
                  </Reveal>
                </div>
                <div>
                  <NoLoadCurrentAirgapFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que dice la placa sobre el entorno">Refrigeración y grado IP</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El motor industrial habitual es cerrado y autoventilado: un ventilador en el propio eje sopla aire sobre las aletas de la carcasa. El <strong>grado IP</strong> dice cuánto protege la envolvente: la primera cifra, contra sólidos y polvo; la segunda, contra el agua (IP55: protegido contra el polvo y los chorros de agua).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si falla el ventilador, o el motor gira muy despacio con un variador (su ventilador sopla menos), el calor no sale y el devanado pasa de la temperatura de su clase: hay que reducir la carga o poner ventilación forzada independiente. Con refrigeración forzada se admite más corriente.</p>
                    <Note tone="red">La potencia de placa vale para su refrigeración, su ambiente y su altitud de referencia.</Note>
                  </Reveal>
                </div>
                <div>
                  <CoolingIpFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; la carcasa normalizada">Tamaño constructivo</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>Los motores se fabrican en carcasas normalizadas que se identifican por la <strong>altura de eje</strong>: la distancia en milímetros del centro del eje a la base de las patas (63, 71, 80… 315). Así un motor de un fabricante se cambia por otro sin tocar la bancada.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>El tamaño lo decide el par, no la potencia: para la misma potencia, un motor de más polos gira más despacio, necesita más par y lleva una carcasa mayor.</p>
                  <Formula tex={String.raw`M = \frac{P}{2\pi\,n/60}`} />
                </Reveal>
              </div>
              <div>
                <FrameSizeFigure beat={beat} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
