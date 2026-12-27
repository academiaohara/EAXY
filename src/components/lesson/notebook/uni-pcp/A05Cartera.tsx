"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { LEVEL3 } from "./mpstable";
import { L5, L5_CHASE, L5_CHASE_COST, L5_LEVEL } from "./tema3-datos";
import { A05_DOUBTS } from "./tema3-dudas";

/** Planificación de la Producción; Tema 4; 5. MPS contra pedido: la cartera de pedidos. */

const r = String.raw;
const MONTHS = ["Mes 1", "Mes 2", "Mes 3", "Mes 4"];

/** Barras de producción por mes y línea de la cartera al final de cada mes. */
function PlanChart({ production, backlog, label, showBacklog }: { production: readonly number[]; backlog: readonly number[]; label: string; showBacklog: boolean }) {
  const x0 = 60;
  const y0 = 270;
  const sc = 1.5;
  const bw = 60;
  const gap = 100;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      <line x1={x0} y1={y0} x2={x0 + 400} y2={y0} stroke={P.ink} />
      <line x1={x0} y1={y0} x2={x0} y2={40} stroke={P.ink} />
      <text x={x0 - 6} y={36} fontSize={11} textAnchor="end" fill={P.muted}>
        h
      </text>
      {production.map((p, t) => (
        <g key={t}>
          <rect x={x0 + 20 + t * gap} y={q(y0 - p * sc)} width={bw} height={q(p * sc)} fill="#a9cbef" stroke={P.blue} style={{ transition: "all 300ms" }} />
          <text x={x0 + 20 + t * gap + bw / 2} y={q(y0 - p * sc - 6)} fontSize={12} textAnchor="middle" fill={P.blue} fontWeight={700}>
            {fmt(p, 1)}
          </text>
          <text x={x0 + 20 + t * gap + bw / 2} y={y0 + 16} fontSize={11.5} textAnchor="middle" fill={P.ink}>
            {MONTHS[t]}
          </text>
        </g>
      ))}
      {showBacklog && (
        <g fontSize={12} fill={P.orange} fontWeight={700}>
          <text x={x0} y={y0 + 40} textAnchor="end" fontWeight={400}>
            Cartera
          </text>
          {backlog.map((b, t) => (
            <text key={t} x={x0 + 20 + t * gap + bw / 2} y={y0 + 40} textAnchor="middle">
              {`B = ${fmt(b, 1)}`}
            </text>
          ))}
        </g>
      )}
    </svg>
  );
}

export default function A05Cartera() {
  const pages: NotebookPage[] = [
    { title: "La cartera de pedidos", beats: 2, tutor: { doubts: A05_DOUBTS[0] } },
    { title: "Nivelar la producción", beats: 2, tutor: { doubts: A05_DOUBTS[1] } },
    { title: "Perseguir la demanda", beats: 2, tutor: { doubts: A05_DOUBTS[2] } },
    { title: "Cómo se calcula: cartera", tutor: { doubts: A05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp3-05" title="MPS contra pedido: la cartera" level={LEVEL3} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; trabajo pendiente en lugar de stock">La cartera de pedidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Contra pedido (MtO) no hay stock de producto: cada trabajo es distinto. Lo que se acumula es la <strong>cartera</strong> (backlog), el
                      trabajo pedido y aún no hecho, normalmente en horas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Crece con lo que entra y baja con lo que se produce:</p>
                    <Formula tex={r`B_t = B_{t-1} + D_t - P_t`} />
                    <Note tone="blue">Una cartera grande alarga los plazos; una muy pequeña deja el taller sin trabajo.</Note>
                  </Reveal>
                </div>
                <PlanChart production={L5.forecast} backlog={[L5.b0, L5.b0, L5.b0, L5.b0]} label="Trabajo que entra cada mes" showBacklog={false} />
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el mismo ritmo todos los días">Nivelar la producción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con una cartera inicial de {L5.b0} h que se quiere dejar en {L5.target} h, el total a producir es lo previsto más lo que se quiere
                      bajar la cartera:
                    </p>
                    <Formula tex={r`\text{total} = \textstyle\sum D + B_0 - B_{\text{fin}} = 420 + 120 - 80 = ${L5_LEVEL.total}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se reparte por días laborables ({L5.days.join("; ")}): {L5_LEVEL.total}/{L5_LEVEL.totalDays} = {fmt(L5_LEVEL.rate, 2)} h al día. Cada mes
                      produce sus días por ese ritmo, y la cartera va subiendo y bajando hasta {L5.target}.
                    </p>
                  </Reveal>
                </div>
                <PlanChart production={L5_LEVEL.production} backlog={L5_LEVEL.backlog} label="Producción nivelada y cartera al final de cada mes" showBacklog={beat >= 1} />
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; producir lo que pide la cartera">Perseguir la demanda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La otra forma es fijar la cartera deseada al final de cada mes ({L5.desired.join("; ")}) y producir lo justo para llegar a ella:
                    </p>
                    <Formula tex={r`P_t = D_t + B_{t-1} - B_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El ritmo cambia cada mes, y cada cambio cuesta: {L5.up} € por hora que sube y {L5.down} € por hora que baja. Desde {L5.p0} h el mes
                      anterior, el plan cuesta {L5_CHASE_COST} €.
                    </p>
                    <Note tone="purple">Nivelar no paga cambios de ritmo; perseguir mantiene la cartera donde se quiere.</Note>
                  </Reveal>
                </div>
                <PlanChart production={L5_CHASE.production} backlog={L5_CHASE.backlog} label="Producción que persigue la demanda y cartera deseada" showBacklog={beat >= 0} />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: cartera</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: cartera inicial, previsión en horas, días laborables y cartera final o deseada. Se piden la producción y la cartera.</p>
                <p className="nb-caption">Si el coste de cambio es distinto al subir y al bajar, se cuenta cada mes por separado.</p>
              </div>
              <WorkedSteps
                id="pcp3-05-calculo"
                steps={[
                  { tex: r`B_t = B_{t-1} + D_t - P_t`, reason: "Cartera al final de cada periodo." },
                  { tex: r`\text{nivelar}:\ r = \tfrac{\sum D + B_0 - B_{\text{fin}}}{\sum \text{días}};\ P_t = r \cdot \text{días}_t`, reason: "Mismo ritmo cada día laborable." },
                  { tex: r`\text{perseguir}:\ P_t = D_t + B_{t-1} - B_t`, reason: "Lo justo para la cartera deseada." },
                  { tex: r`\text{coste} = \sum c_{\uparrow} \Delta^{+} + c_{\downarrow} \Delta^{-}`, reason: "Horas que sube y que baja el ritmo, cada una con su coste." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
