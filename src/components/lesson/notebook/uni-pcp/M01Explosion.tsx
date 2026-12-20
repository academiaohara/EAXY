"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { DataTable } from "./gantt";
import { BomTree, LEVEL4 } from "./mrptable";
import { L1_BOM, L1_EXPLOSION, L1_NB_R } from "./tema4-datos";
import { M01_DOUBTS } from "./tema4-dudas";

/** Planificación de la Producción; Tema 6; 1. Lista de materiales y explosión de necesidades. */

const r = String.raw;
const PERIODS = ["1", "2", "3", "4", "5", "6"];
const blank = (v: readonly number[]) => v.map((x) => (x ? x : ""));

export default function M01Explosion() {
  const pages: NotebookPage[] = [
    { title: "Demanda dependiente y lista de materiales", beats: 2, tutor: { doubts: M01_DOUBTS[0] } },
    { title: "Explosión de necesidades", beats: 3, tutor: { doubts: M01_DOUBTS[1] } },
    { title: "El código de nivel más bajo", beats: 2, tutor: { doubts: M01_DOUBTS[2] } },
    { title: "Cómo se calcula: necesidades brutas", tutor: { doubts: M01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp4-01" title="Lista de materiales y explosión" level={LEVEL4} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que se calcula y lo que se prevé">Demanda dependiente y lista de materiales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La demanda de un producto final es <strong>independiente</strong>: viene del mercado y se prevé. La de sus componentes es{" "}
                      <strong>dependiente</strong>: se calcula a partir del plan del producto.
                    </p>
                    <p>
                      Para calcularla hace falta la <strong>lista de materiales</strong> (BOM): qué lleva cada artículo y cuántas unidades, escrito como
                      «nombre/cantidad».
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El producto final es el <strong>nivel 0</strong>; lo que lleva directamente, el nivel 1, y así hacia abajo. Cada artículo es padre de lo que
                      cuelga de él.
                    </p>
                    <Note tone="blue">P lleva 2 R y 1 S; cada S lleva 3 R y 1 T.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lista de materiales de P con tres niveles">
                  <BomTree x={40} y={50} w={340} root={L1_BOM} levelGap={90} showLevels={beat >= 1} />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; de los padres a los hijos">Explosión de necesidades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>explosión</strong> recorre la lista de materiales desde el nivel 0 hacia abajo. Cada padre, al lanzar un pedido, necesita sus
                      componentes en ese mismo periodo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las necesidades brutas de R son los lanzamientos de cada padre por su cantidad.</p>
                    <Formula tex={r`NB_R = 2 \cdot LP_P + 3 \cdot LP_S + \text{externa}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si un componente se vende también como repuesto, esa <strong>demanda externa</strong> se suma. En el periodo 3: 3 · 25 + 10 = {L1_NB_R[2]}.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lanzamientos de P y S y necesidades brutas de R">
                  <DataTable
                    x={10}
                    y={40}
                    cols={PERIODS}
                    cw={66}
                    rows={[
                      { label: "LP P", values: blank(L1_EXPLOSION.lpP) },
                      { label: "LP S", values: blank(L1_EXPLOSION.lpS) },
                      ...(beat >= 2 ? [{ label: "Ext. R", values: blank(L1_EXPLOSION.extR) }] : []),
                      ...(beat >= 1 ? [{ label: "NB R", values: beat >= 2 ? [...L1_NB_R] : L1_NB_R.map((v, t) => v - L1_EXPLOSION.extR[t]!) }] : []),
                    ]}
                    hiCells={beat >= 2 ? [[3, 2]] : []}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada artículo, una sola vez">El código de nivel más bajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      R aparece dos veces: colgando de P (nivel 1) y de S (nivel 2). Si se calculara en el nivel 1, aún no se sabrían los lanzamientos de S.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Por eso cada artículo se coloca en el <strong>nivel más bajo</strong> en que aparece, y su tabla se calcula una sola vez, cuando ya se
                      conocen todos sus padres.
                    </p>
                    <Note tone="purple">Orden de cálculo: P; después S; después R y T.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="R aparece en el nivel 1 y en el nivel 2 de la lista de materiales">
                  <BomTree x={40} y={50} w={340} root={L1_BOM} levelGap={90} highlight={beat >= 0 ? ["R"] : []} />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: necesidades brutas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: lista de materiales, MPS de los productos finales y demanda externa de componentes.</p>
                <p className="nb-caption">Una cantidad puede no ser entera (media unidad por producto): se multiplica igual.</p>
              </div>
              <WorkedSteps
                id="pcp4-01-calculo"
                steps={[
                  { tex: r`\text{nivel } 0:\ NB = \text{MPS}`, reason: "Los productos finales toman sus brutas del programa maestro." },
                  { tex: r`\text{nivel más bajo de cada artículo}`, reason: "Cada componente se calcula después de todos sus padres." },
                  { tex: r`NB_{h,t} = \sum_{p} n_{p,h} \cdot LP_{p,t} + D_{h,t}`, reason: "Lanzamientos de los padres por la cantidad, más la demanda externa." },
                  { tex: r`\text{tabla MRP del hijo}`, reason: "Con esas brutas se calcula su tabla, y sus lanzamientos bajan al nivel siguiente." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
