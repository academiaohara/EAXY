"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading } from "../primitives";
import { LEVEL2 } from "./fasores";
import { G06_DOUBTS } from "./tema2-dudas";
import {
  DamperWindingFigure,
  LaminatedVsSolidFigure,
  OcScCurvesFigure,
  PotierTriangleFigure,
  WaveformShapingFigure,
} from "./tema2-figuras";

/** Máquinas Eléctricas · Tema 2 · 6. Construcción y ensayos de la máquina síncrona (teoría que entra en el test). */

export default function G06Construccion() {
  const pages: NotebookPage[] = [
    { title: "Macizo o de chapa", beats: 3, tutor: { doubts: G06_DOUBTS[0] } },
    { title: "La forma de onda", beats: 2, tutor: { doubts: G06_DOUBTS[1] } },
    { title: "Devanado amortiguador", beats: 2, tutor: { doubts: G06_DOUBTS[2] } },
    { title: "Ensayos de vacío y cortocircuito", beats: 2, tutor: { doubts: G06_DOUBTS[3] } },
    { title: "Característica reactiva y Potier", beats: 2, tutor: { doubts: G06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me2-06" title="Construcción y ensayos de la síncrona" level={LEVEL2} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde hay flujo alterno">Macizo o de chapa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El campo gira respecto al <strong>estátor</strong>: cada trozo de su hierro ve un flujo alterno. Por eso el estátor es siempre de chapa, para no tener corrientes de Foucault.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>rotor</strong> gira con el campo: en régimen su flujo es constante y puede ser macizo. El rotor cilíndrico de un turboalternador se forja de una pieza, porque a 3 000 r/min tiene que aguantar una fuerza centrífuga enorme. En los de polos salientes, las zapatas de los polos suelen ser de chapa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para la misma potencia, el hidráulico es mucho más grande: gira despacio, así que necesita mucho más par, y el par que da una máquina crece con el volumen de su rotor.</p>
                    <Formula tex={String.raw`P = M\,\omega \;\Rightarrow\; \omega\downarrow \;\Rightarrow\; M\uparrow`} />
                    <p>Menos velocidad pide más par, y más par pide más tamaño.</p>
                  </Reveal>
                </div>
                <div>
                  <LaminatedVsSolidFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; conseguir una tensión senoidal">La forma de onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tensión inducida tiene la forma de la inducción en el entrehierro. En una máquina de <strong>polos salientes</strong> se hace senoidal dando forma a la zapata: el entrehierro es más estrecho en el centro del polo y se abre hacia los bordes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el <strong>rotor cilíndrico</strong> el entrehierro es constante: la forma se consigue repartiendo el devanado de excitación en varias ranuras (devanado distribuido). La inducción sale escalonada, muy cerca de una senoide.</p>
                    <Note tone="blue">El estátor también se distribuye en ranuras y se acorta el paso de las bobinas para quitar armónicos de la tensión.</Note>
                  </Reveal>
                </div>
                <div>
                  <WaveformShapingFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una jaula en las zapatas">Devanado amortiguador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tras un cambio brusco (de carga, una falta…) el rotor no salta a su nuevo ángulo: lo pasa y oscila alrededor de él, como un péndulo. Son las <strong>oscilaciones pendulares</strong>, y aparecen con amortiguador o sin él.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>devanado amortiguador</strong> son barras en las zapatas unidas por anillos, como una jaula. En sincronismo no corta flujo y no lleva corriente. Cuando el rotor se adelanta o se retrasa respecto al campo, se inducen corrientes y aparece un par proporcional a esa diferencia de velocidad que frena la oscilación.</p>
                    <Note tone="blue">Esa misma jaula permite arrancar un motor síncrono como si fuera de inducción.</Note>
                  </Reveal>
                </div>
                <div>
                  <DamperWindingFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; los dos ensayos básicos">Ensayos de vacío y cortocircuito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Vacío:</strong> a velocidad de sincronismo y sin carga, se mide E₀ frente a la corriente de excitación. Es la curva de magnetización: recta al principio y con codo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cortocircuito:</strong> con los bornes en corto se mide la corriente frente a la excitación, y sale una recta. No satura porque la corriente es casi puramente inductiva: su reacción de inducido es longitudinal y desmagnetizante, y el flujo que queda es pequeño.</p>
                    <Formula tex={String.raw`X_s = \frac{E_0(I_e)}{I_{cc}(I_e)}`} />
                    <p>Con la misma excitación, en la parte recta, sale la reactancia síncrona no saturada.</p>
                  </Reveal>
                </div>
                <div>
                  <OcScCurvesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Explicar; separar la dispersión de la reacción de inducido">Característica reactiva y Potier</PageHeading>
            <div className="nb-columns">
              <div>
                <Reveal at={0} beat={beat}>
                  <p>La <strong>característica reactiva</strong> es la tensión en bornes frente a la excitación con la corriente nominal y carga puramente inductiva. Sale como la curva de vacío desplazada hacia la derecha y hacia abajo.</p>
                </Reveal>
                <Reveal at={1} beat={beat}>
                  <p>El desplazamiento es el <strong>triángulo de Potier</strong>: el cateto vertical es la caída en la reactancia de dispersión, <M tex={String.raw`X_\sigma\,I`} />; el horizontal, la excitación que gasta la reacción de inducido. Con él se calcula la excitación teniendo en cuenta la saturación.</p>
                </Reveal>
              </div>
              <div>
                <PotierTriangleFigure beat={beat} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
