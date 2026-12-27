"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, LinearModel, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { Label, LEVEL7, ModelCard, P, q } from "./dibujo";
import { P07_DOUBTS } from "./tema7-dudas";

/** Planificación de la Producción; Tema 1; 8. Programación por metas. */

const r = String.raw;

function HardSoftFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Restricciones duras que no se pueden saltar y metas que se intentan cumplir">
      <ModelCard
        x={16}
        y={14}
        w={448}
        title="Duras (se cumplen siempre)"
        lines={[
          { text: "2x₁ + 3x₂ ≤ 600   (materia prima)", color: P.blue },
          { text: "x₂ ≤ 100   (límite técnico)", color: P.blue },
        ]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard
          x={16}
          y={122}
          w={448}
          title="Metas (lo que se desea)"
          lines={[
            { text: "G₁: x₁ + x₂ ≥ 150", color: P.orange },
            { text: "G₂: x₁ ≤ 150", color: P.orange },
            { text: "G₃: x₁ ≥ x₂/2 + 75", color: P.orange },
          ]}
        />
      </g>
    </svg>
  );
}

function DeviationFigure({ beat }: { beat: number }) {
  const x0 = 60;
  const w = 360;
  const X = (v: number) => q(x0 + (v / 10) * w);
  const y = 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valor alcanzado frente a la meta: desviación por defecto o por exceso">
      <line x1={x0} y1={y} x2={x0 + w} y2={y} stroke={P.ink} strokeWidth={1.4} />
      <line x1={X(6)} y1={y - 22} x2={X(6)} y2={y + 22} stroke={P.purple} strokeWidth={2} />
      <Label x={X(6)} y={y - 28} anchor="middle" color={P.purple}>
        meta b
      </Label>
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <circle cx={X(3.5)} cy={y} r={5.5} fill={P.blue} />
        <Label x={X(3.5)} y={y + 24} anchor="middle" color={P.blue} size={12}>
          f(x)
        </Label>
        <line x1={X(3.5)} y1={y + 34} x2={X(6)} y2={y + 34} stroke={P.red} strokeWidth={4} />
        <Label x={X(4.75)} y={y + 54} anchor="middle" color={P.red} size={12}>
          n: le falta
        </Label>
      </g>
      <g opacity={beat >= 2 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <circle cx={X(8.2)} cy={y} r={5.5} fill={P.green} />
        <Label x={X(8.2)} y={y + 24} anchor="middle" color={P.green} size={12}>
          f(x)
        </Label>
        <line x1={X(6)} y1={y + 34} x2={X(8.2)} y2={y + 34} stroke={P.amber} strokeWidth={4} />
        <Label x={X(7.1)} y={y + 54} anchor="middle" color={P.amber} size={12}>
          p: se pasa
        </Label>
      </g>
      <ModelCard
        x={16}
        y={176}
        w={448}
        upTo={beat >= 2 ? 3 : 1}
        lines={[
          { text: "f(x) + n − p = b;   n, p ≥ 0", color: P.purple },
          { text: "meta ≥ b: se minimiza n;   meta ≤ b: se minimiza p", color: P.red },
          { text: "meta = b: se minimizan las dos", color: P.amber },
        ]}
      />
    </svg>
  );
}

function WeightsFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Función objetivo de las metas con pesos y normalización">
      <ModelCard
        x={16}
        y={14}
        w={448}
        title="Metas con sus desviaciones"
        lines={[
          { text: "G₁: x₁ + x₂ + n₁ − p₁ = 150", color: P.orange },
          { text: "G₂: x₁ + n₂ − p₂ = 150", color: P.orange },
          { text: "G₃: x₁ − x₂/2 + n₃ − p₃ = 75", color: P.orange },
        ]}
      />
      <g opacity={beat >= 1 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard x={16} y={136} w={448} title="Sin pesos" lines={[{ text: "min n₁ + p₂ + n₃", color: P.blue }]} />
      </g>
      <g opacity={beat >= 2 ? 1 : 0} style={{ transition: "opacity 400ms" }}>
        <ModelCard
          x={16}
          y={214}
          w={448}
          title="Pesos 1; 1; 0,5 y normalización por porcentaje"
          lines={[{ text: "min n₁/150 + p₂/150 + 0,5·n₃/75", color: P.purple }]}
        />
      </g>
    </svg>
  );
}

export default function P07Metas() {
  const pages: NotebookPage[] = [
    { title: "Restricciones duras y metas", beats: 2, tutor: { doubts: P07_DOUBTS[0] } },
    { title: "Desviaciones", beats: 3, tutor: { doubts: P07_DOUBTS[1] } },
    { title: "Pesos y normalización", beats: 3, tutor: { doubts: P07_DOUBTS[2] } },
    { title: "Cómo se calcula: un modelo de metas", tutor: { doubts: P07_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp7-07" title="Programación por metas" level={LEVEL7} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo obligatorio y lo deseable">Restricciones duras y metas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las restricciones <strong>duras</strong> (hard) son las que no se pueden saltar: capacidad, materia prima, límites técnicos. Delimitan la región
                      factible.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las <strong>metas</strong> (soft) son deseos de la dirección: «al menos 150 kg», «no más de 150 de P1». Puede que no se cumplan todas a la vez; se
                      busca acercarse lo más posible.
                    </p>
                    <Note tone="blue">Si se escribieran como restricciones duras, el modelo podría quedar infactible.</Note>
                  </Reveal>
                </div>
                <div>
                  <HardSoftFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; medir cuánto se aleja de cada meta">Desviaciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cada meta se convierte en una igualdad con dos variables de desviación no negativas: <M tex={r`n`} /> lo que falta para llegar y{" "}
                      <M tex={r`p`} /> lo que se pasa.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la meta es «al menos b», lo malo es quedarse corto: se minimiza n.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si es «como mucho b», lo malo es pasarse: se minimiza p. Si es «exactamente b», las dos.</p>
                    <Note tone="purple">Nunca valen las dos a la vez más que cero: al minimizar, el solver no deja que se compensen.</Note>
                  </Reveal>
                </div>
                <div>
                  <DeviationFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; comparar metas distintas">Pesos y normalización</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La función objetivo suma las desviaciones no deseadas de todas las metas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Pero las metas se miden en unidades y tamaños distintos: faltar 10 kg no es lo mismo que faltar 10 €. Por eso se <strong>normaliza</strong>:
                      cada desviación se divide entre su meta (por porcentaje) o entre el rango que puede tomar (normalización 0–1).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Y si unas metas importan más que otras se multiplican por un <strong>peso</strong> (<em>weighted goal programming</em>). Si G₃ importa la mitad,
                      su peso es 0,5.
                    </p>
                    <Formula tex={r`\min \sum_i w_i\,\frac{d_i}{b_i}`} />
                  </Reveal>
                </div>
                <div>
                  <WeightsFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un modelo de metas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: restricciones duras, metas, su importancia y el tipo de normalización. Se pide el modelo.</p>
                <LinearModel
                  sense="min"
                  objective={r`\sum_i w_i\,\frac{d_i}{b_i}`}
                  constraints={[
                    { tex: r`A\,x \le c` },
                    { tex: r`f_i(x) + n_i - p_i = b_i`, forall: "i" },
                    { tex: r`x,\ n_i,\ p_i \ge 0`, forall: "i" },
                  ]}
                />
                <p className="nb-caption">Los problemas de examen de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="pcp7-07-calculo"
                steps={[
                  { tex: r`A\,x \le c`, reason: "Se copian las restricciones duras tal cual." },
                  { tex: r`f_i(x) + n_i - p_i = b_i`, reason: "Cada meta pasa a igualdad con su desviación por defecto y por exceso." },
                  { tex: r`d_i = n_i\ (\ge),\quad p_i\ (\le),\quad n_i + p_i\ (=)`, reason: "Se elige qué desviación es la mala según el sentido de la meta." },
                  { tex: r`\min \sum_i w_i\,\frac{d_i}{b_i}`, reason: "Se suman con su peso y divididas entre la meta (por porcentaje) o entre su rango (0–1)." },
                  { tex: r`n_i,\ p_i \ge 0`, reason: "Todas las desviaciones son no negativas." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
