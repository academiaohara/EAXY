"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { LEVEL } from "./dibujo";
import { BaseChangeFigure, PerUnitZonesFigure } from "./L08PorUnidadFiguras";
import { L08_DOUBTS } from "./tema1-dudas";

/** Máquinas Eléctricas · Tema 1 · 8. Valores por unidad. */

export default function L08PorUnidad() {
  const pages: NotebookPage[] = [
    { title: "Una base para todo el sistema", beats: 3, tutor: { doubts: L08_DOUBTS[0] } },
    { title: "Cambiar de base", beats: 2, tutor: { doubts: L08_DOUBTS[1] } },
    { title: "Cómo se calcula: cortocircuito por unidad", tutor: { doubts: L08_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="me1-08" title="Valores por unidad" level={LEVEL} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los transformadores desaparecen del cálculo">Una base para todo el sistema</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con varios transformadores, cada tramo tiene su tensión. En lugar de reducir impedancias de un lado a otro, se expresa todo como <strong>fracción de unas magnitudes base</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se elige una <strong>potencia base S<sub>b</sub>, la misma para todo el sistema</strong>, y una tensión base en un tramo. Las demás tensiones base salen de las relaciones de transformación.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`Z_b = \frac{U_b^2}{S_b},\qquad I_b = \frac{S_b}{\sqrt3\,U_b},\qquad z = \frac{Z}{Z_b}`} />
                    <Note tone="blue">Con bases así elegidas, cada transformador es solo su impedancia en p.u.: la relación de transformación ya no aparece.</Note>
                  </Reveal>
                </div>
                <div>
                  <PerUnitZonesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada dato viene en su propia base">Cambiar de base</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La ε<sub>cc</sub> de un transformador es su impedancia en p.u. en sus propios valores nominales. Para pasarla a la base del sistema:</p>
                    <Formula tex={String.raw`z_{nueva} = z_{vieja}\;\frac{S_{b,nueva}}{S_{b,vieja}}\left(\frac{U_{b,vieja}}{U_{b,nueva}}\right)^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La red se da por su potencia de cortocircuito S<sub>cc</sub>, y las líneas, en ohmios:</p>
                    <Formula tex={String.raw`x_{red} = \frac{S_b}{S_{cc}},\qquad z_{línea} = \frac{Z_{línea}}{Z_b}`} />
                  </Reveal>
                </div>
                <div>
                  <BaseChangeFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
    <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: cortocircuito por unidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia de cortocircuito de la red, transformadores con su tensión de cortocircuito y líneas en ohmios. Se pide la corriente de un cortocircuito en un punto.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-08-calculo"
                  steps={[
                    { tex: String.raw`S_b\ \text{común},\quad U_b = \text{tensión nominal de cada zona}`, reason: "Una sola potencia base y, en cada zona entre transformadores, su tensión nominal." },
                    { tex: String.raw`x_{red} = \frac{S_b}{S_{cc}},\quad x_{T} = \varepsilon_{cc}\,\frac{S_b}{S_n}`, reason: "La red por su potencia de cortocircuito; cada transformador, cambiado a la base común." },
                    { tex: String.raw`Z_b = \frac{U_b^2}{S_b},\quad x_{L} = \frac{X}{Z_b}`, reason: "Una línea en ohmios se pasa con la impedancia base de su zona." },
                    { tex: String.raw`x_{total} = \textstyle\sum x,\quad i_{cc} = \frac{1}{x_{total}}`, reason: "Se reduce el esquema hasta el punto de falta (serie y paralelo) con tensión de 1 p.u." },
                    { tex: String.raw`I_b = \frac{S_b}{\sqrt3\,U_b},\quad I_{cc} = i_{cc}\,I_b`, reason: "Se vuelve a amperios con la corriente base de la zona donde está la falta." },
                  ]}
                />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
