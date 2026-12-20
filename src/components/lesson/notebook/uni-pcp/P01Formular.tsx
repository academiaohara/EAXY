"use client";

import { hsub } from "../svg-sub";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { Grid, LEVEL7, ModelCard, P } from "./dibujo";
import { P01_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 1. Formular un modelo lineal. */

const r = String.raw;

function PiecesFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Datos de dos productos y el modelo lineal que sale de ellos">
      <Grid
        x={20}
        y={16}
        cw={88}
        ch={28}
        rows={["Producto A", "Producto B", "Disponible"]}
        cols={["Montaje (h)", "Máquina (h)", "Beneficio"]}
        cells={[
          ["1", "2", "3"],
          ["1", "1", "2"],
          ["8", "12", "—"],
        ]}
        highlight={beat >= 2 ? [[0, 2], [1, 2]] : beat >= 1 ? [[2, 0], [2, 1]] : []}
      />
      <text x={24} y={146} fontSize={12} fill={P.muted}>
        De B no se venden más de 6 unidades.
      </text>
      <ModelCard
        x={20}
        y={154}
        w={440}
        model
        lines={[
          { text: "x, y = unidades de A y de B que se fabrican", color: P.purple },
          { text: "max z = 3x + 2y", color: P.orange, hidden: beat < 2 },
          { text: "x + y ≤ 8;  2x + y ≤ 12;  y ≤ 6;  x, y ≥ 0", color: P.blue, hidden: beat < 1 },
        ]}
      />
    </svg>
  );
}

function TypicalFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro restricciones que aparecen en casi todos los modelos de producción">
      <ModelCard
        x={16}
        y={14}
        w={448}
        upTo={[1, 2, 4, 5][Math.min(beat, 3)]}
        lines={[
          { text: "Capacidad:  Σ k_i·x_{it} ≤ K_t", color: P.blue },
          { text: "Stock:  I_{it} = I_{i,t−1} + x_{it} − d_{it}", color: P.green },
          { text: "«Más o menos el doble» (±5 %):", color: P.purple },
          { text: "      0,95·2·x_3 ≤ x_2 ≤ 1,05·2·x_3", color: P.purple },
          { text: "Mezcla con media ≥ 3:  Σ (h_i − 3)·x_i ≥ 0", color: P.orange },
        ]}
      />
      <text x={24} y={186} fontSize={12.5} fill={P.muted}>
        <tspan x={24} dy={0}>Cada frase del enunciado se traduce a una desigualdad</tspan>
        <tspan x={24} dy={18}>o a una igualdad entre las variables.</tspan>
      </text>
      <g opacity={beat >= 3 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <rect x={24} y={226} width={432} height={74} rx={10} fill="#fff7ed" stroke={P.orange} strokeWidth={1.2} />
        <text x={36} y={250} fontSize={13} fill={P.orange}>
          {hsub("Σ h_i·x_i / Σ x_i ≥ 3 no es lineal (divide variables).")}
        </text>
        <text x={36} y={274} fontSize={13} fill={P.orange}>
          Se multiplica por Σ x_i, que es positiva, y se agrupa.
        </text>
      </g>
    </svg>
  );
}

function ImplicitFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una restricción en forma implícita y su desarrollo en forma explícita">
      <ModelCard
        x={16}
        y={14}
        w={448}
        title="Implícita"
        lines={[{ text: "Σ_j x_{ij} ≤ b_i      (para i = 1, 2;  j = 1, 2, 3)", color: P.blue }]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard
          x={16}
          y={104}
          w={448}
          title="Explícita"
          lines={[
            { text: "x_11 + x_12 + x_13 ≤ b_1", color: P.green },
            { text: "x_21 + x_22 + x_23 ≤ b_2", color: P.green },
          ]}
        />
      </g>
      <g opacity={beat >= 2 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <text x={24} y={246} fontSize={13} fill={P.purple}>
          Una restricción por cada valor del índice libre (i);
        </text>
        <text x={24} y={268} fontSize={13} fill={P.purple}>
          el índice del sumatorio (j) recorre los términos.
        </text>
      </g>
    </svg>
  );
}

export default function P01Formular() {
  const pages: NotebookPage[] = [
    { title: "Las tres piezas de un modelo", beats: 3, tutor: { doubts: P01_DOUBTS[0] } },
    { title: "Restricciones que salen siempre", beats: 4, tutor: { doubts: P01_DOUBTS[1] } },
    { title: "Forma implícita y explícita", beats: 3, tutor: { doubts: P01_DOUBTS[2] } },
    { title: "Cómo se calcula: plantear un modelo", tutor: { doubts: P01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp7-01" title="Formular un modelo lineal" level={LEVEL7} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de un enunciado a un modelo">Las tres piezas de un modelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un modelo lineal decide unas cantidades. Lo primero es nombrarlas: son las <strong>variables de decisión</strong>, y conviene escribir
                      con precisión qué significa cada una, con sus unidades.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Después, las <strong>restricciones</strong>: lo que no se puede pasar (horas, stock, mercado) escrito como desigualdades o igualdades entre
                      las variables. Casi siempre hay que añadir que no pueden ser negativas.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Por último, la <strong>función objetivo</strong>: lo que se quiere maximizar (beneficio) o minimizar (coste, retraso).
                    </p>
                    <Note tone="blue">Es lineal si cada término es una constante por una variable: nada de productos entre variables, cocientes ni valores absolutos.</Note>
                  </Reveal>
                </div>
                <div>
                  <PiecesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; frases que se repiten en los enunciados">Restricciones que salen siempre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Capacidad.</strong> Lo que consume cada unidad por las unidades fabricadas no pasa de lo disponible en cada periodo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Balance de stock.</strong> Une un periodo con el siguiente: lo que queda es lo que había, más lo fabricado, menos lo vendido. Con{" "}
                      <M tex={r`I_{it} \ge 0`} /> se obliga a servir toda la demanda.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Proporciones.</strong> «Aproximadamente el doble» se concreta en un margen: dos desigualdades, una por arriba y otra por abajo.
                    </p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      <strong>Mezclas.</strong> Una propiedad media (dureza, densidad, pureza) es un cociente. Se pasa a forma lineal multiplicando por el total:
                    </p>
                    <Formula tex={r`\frac{\sum h_i\,x_i}{\sum x_i} \ge 3 \;\Leftrightarrow\; \sum (h_i - 3)\,x_i \ge 0`} />
                  </Reveal>
                </div>
                <div>
                  <TypicalFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; escribir el modelo con índices">Forma implícita y explícita</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con muchos productos, máquinas o periodos el modelo se escribe con <strong>índices y sumatorios</strong>: es la forma implícita. Es la que se
                      programa en un solver.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La forma <strong>explícita</strong> desarrolla cada restricción con sus números: una línea por cada valor de los índices que van detrás («para
                      i = 1, 2»).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para desarrollarla se fija el índice libre, se escriben los términos del sumatorio y se salta lo que no cumple las condiciones (j &gt; i, p ≠ 0…).</p>
                    <Note tone="purple">Una condición en el dominio («para j &gt; i») quita restricciones; una dentro del sumatorio quita términos.</Note>
                  </Reveal>
                </div>
                <div>
                  <ImplicitFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: plantear un modelo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: un enunciado con lo que se decide, lo que limita y lo que se quiere conseguir. Se pide el modelo lineal.</p>
                <p className="nb-caption">Los problemas de examen de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="pcp7-01-calculo"
                steps={[
                  { tex: r`x_{ij} = \text{unidades de } i \text{ en } j`, reason: "Variables: qué se decide, con sus índices y unidades. Si el enunciado da una pista, se usan las suyas." },
                  { tex: r`\sum_i k_{ij}\,x_{ij} \le K_j`, reason: "Restricciones: una por cada frase que limita. Se escriben primero con índices y se dice para qué valores valen." },
                  { tex: r`x_{ij} \ge 0`, reason: "Signo y tipo: no negativas, enteras o binarias, según lo que representen." },
                  { tex: r`\max\ z = \sum_i \sum_j b_{ij}\,x_{ij}`, reason: "Objetivo: el beneficio o el coste total, sumando sobre todos los índices." },
                  { tex: r`\frac{\sum h_i x_i}{\sum x_i} \ge 3 \Rightarrow \sum (h_i - 3)\,x_i \ge 0`, reason: "Comprobación final: todo debe ser lineal. Cocientes, productos y máximos se transforman." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
