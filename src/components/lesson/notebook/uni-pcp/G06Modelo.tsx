"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, LinearModel, Note, PageHeading, WorkedSteps } from "../primitives";
import { ModelCard, P } from "./dibujo";
import { LEVEL2 } from "./agrchart";
import { G06_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 7. El plan agregado como modelo lineal. */

const r = String.raw;

/** Caja de un balance: lo que hay, lo que entra, lo que sale y lo que queda. */
function Balance({ y, title, before, ins, outs, after, color }: { y: number; title: string; before: string; ins: string; outs: string; after: string; color: string }) {
  return (
    <g fontSize={14}>
      <text x={30} y={y - 10} fontSize={13} fontWeight={700} fill={color}>
        {title}
      </text>
      <rect x={30} y={y} width={90} height={44} rx={8} fill="#ffffff" stroke={P.muted} />
      <text x={75} y={y + 27} textAnchor="middle" fill={P.ink}>
        {before}
      </text>
      <text x={145} y={y + 27} textAnchor="middle" fill={P.green} fontWeight={700}>
        {`+ ${ins}`}
      </text>
      <text x={245} y={y + 27} textAnchor="middle" fill={P.red} fontWeight={700}>
        {`− ${outs}`}
      </text>
      <text x={320} y={y + 27} textAnchor="middle" fill={P.ink}>
        =
      </text>
      <rect x={340} y={y} width={100} height={44} rx={8} fill="#cfe3f7" stroke={color} />
      <text x={390} y={y + 27} textAnchor="middle" fill={color} fontWeight={700}>
        {after}
      </text>
    </g>
  );
}

export default function G06Modelo() {
  const pages: NotebookPage[] = [
    { title: "Variables del modelo", beats: 2, tutor: { doubts: G06_DOUBTS[0] } },
    { title: "Dos balances", beats: 2, tutor: { doubts: G06_DOUBTS[1] } },
    { title: "Límites y objetivo", beats: 2, tutor: { doubts: G06_DOUBTS[2] } },
    { title: "Cómo se calcula: el modelo", tutor: { doubts: G06_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp2-06" title="El plan como modelo lineal" level={LEVEL2} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; que lo decida el solver">Variables del modelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En lugar de probar reglas, el plan agregado se puede plantear como un modelo lineal: el solver busca la combinación de palancas más
                      barata.
                    </p>
                    <p>Las variables de decisión son lo que se elige cada mes: contratar, despedir, horas extra y subcontratar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las intermedias se calculan con una igualdad a partir de las otras: plantilla, producción e inventario.</p>
                    <Note tone="blue">Separarlas ayuda a escribir el modelo: cada intermedia tiene su ecuación de balance.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Variables de decisión e intermedias del plan agregado">
                  <ModelCard
                    x={30}
                    y={30}
                    w={420}
                    title="Decisión (cada mes t)"
                    lines={[
                      { text: "H_t: obreros contratados", color: P.green },
                      { text: "F_t: obreros despedidos", color: P.red },
                      { text: "O_t: horas extra", color: P.blue },
                      { text: "C_t: unidades subcontratadas", color: P.purple },
                    ]}
                  />
                  <ModelCard
                    x={30}
                    y={180}
                    w={420}
                    title="Intermedias"
                    upTo={beat >= 1 ? 3 : 0}
                    lines={[{ text: "W_t: obreros en plantilla" }, { text: "P_t: unidades fabricadas" }, { text: "I_t: inventario al final del mes" }]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que hay, entra y sale">Dos balances</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La plantilla de cada mes es la del anterior, más los contratados y menos los despedidos:</p>
                    <Formula tex={r`W_t = W_{t-1} + H_t - F_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El inventario sigue la misma idea, con lo fabricado y lo subcontratado como entradas:</p>
                    <Formula tex={r`I_t = I_{t-1} + P_t + C_t - D_t`} />
                    <p className="nb-caption">Se fijan el inventario inicial y el final que se quiere tener.</p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balance de la plantilla y balance del inventario">
                  <Balance y={70} title="Plantilla" before="W de t−1" ins="H" outs="F" after="W de t" color={P.blue} />
                  {beat >= 1 && <Balance y={190} title="Inventario" before="I de t−1" ins="P + C" outs="D" after="I de t" color={P.orange} />}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que se puede y lo que cuesta">Límites y objetivo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La producción sale de las horas normales y de las extra, y las extra tienen un tope (por ejemplo, el 30 % de las normales). Con{" "}
                      <em>h</em> horas normales por obrero y mes y <em>r</em> unidades por hora:
                    </p>
                    <Formula tex={r`P_t = r \cdot (h \cdot W_t + O_t)`} />
                    <Formula tex={r`O_t \le 0{,}3 \cdot h \cdot W_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El objetivo suma todos los costes del horizonte:</p>
                    <Formula tex={r`\begin{aligned} \min\ & \textstyle\sum_t (c_W W_t + c_O O_t + c_H H_t \\ & \qquad +\ c_F F_t + c_I I_t + c_C C_t) \end{aligned}`} />
                    <Note tone="purple">Si el modelo deja H y F según la demanda de cada mes, está persiguiendo la demanda con la plantilla.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Restricciones de producción y horas extra del modelo">
                  <ModelCard
                    x={30}
                    y={60}
                    w={420}
                    model
                    lines={[
                      { text: "min salarios + extra + cambios + stock + fuera", color: P.orange, hidden: beat < 1 },
                      { text: "W_t = W_{t−1} + H_t − F_t" },
                      { text: "I_t = I_{t−1} + P_t + C_t − D_t" },
                      { text: "P_t = r · (h · W_t + O_t)", color: P.blue },
                      { text: "O_t ≤ 0,3 · h · W_t", color: P.blue },
                      { text: "todas ≥ 0", color: P.muted },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el modelo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: demanda, plantilla e inventario iniciales, horas por obrero, productividad, topes y costes.</p>
                <LinearModel
                  sense="min"
                  objective={[r`\textstyle\sum_t (c_W W_t + c_O O_t + c_H H_t`, r`+\ c_F F_t + c_I I_t + c_C C_t)`]}
                  constraints={[
                    { tex: r`W_t = W_{t-1} + H_t - F_t`, forall: "t" },
                    { tex: r`I_t = I_{t-1} + P_t + C_t - D_t`, forall: "t" },
                    { tex: r`P_t = r\,(h W_t + O_t)`, forall: "t" },
                    { tex: r`O_t \le 0{,}3\, h W_t`, forall: "t" },
                    { tex: r`W_t, I_t, H_t, F_t, O_t, C_t \ge 0` },
                  ]}
                />
                <p className="nb-caption">Con varias familias, cada una lleva su producción, su inventario y su parte de la plantilla.</p>
              </div>
              <WorkedSteps
                id="pcp2-06-calculo"
                steps={[
                  { tex: r`H_t,\ F_t,\ O_t,\ C_t \ge 0`, reason: "Variables de decisión." },
                  { tex: r`W_t = W_{t-1} + H_t - F_t`, reason: "Balance de la plantilla." },
                  { tex: r`I_t = I_{t-1} + P_t + C_t - D_t`, reason: "Balance del inventario." },
                  { tex: r`P_t = r (h W_t + O_t);\ O_t \le 0{,}3\, h W_t`, reason: "Producción y tope de horas extra." },
                  { tex: r`\min \textstyle\sum_t \text{costes}_t`, reason: "Objetivo." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
