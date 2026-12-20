"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { DataTable } from "./gantt";
import { LEVEL5, LoadChart, SplitBar, WC_COLORS, fmt } from "./capchart";
import { L2, L2_CPOF } from "./tema5-datos";
import { C02_DOUBTS } from "./tema5-dudas";

/** Planificación de la Producción; Tema 5; 2. CPOF: capacidad con factores globales. */

const r = String.raw;
const WEEKS = ["1", "2", "3", "4"];
const HIST = L2.history.map((h) => h[0]!);

export default function C02Cpof() {
  const pages: NotebookPage[] = [
    { title: "La carga total del taller", beats: 3, tutor: { doubts: C02_DOUBTS[0] } },
    { title: "El reparto con el histórico", beats: 3, tutor: { doubts: C02_DOUBTS[1] } },
    { title: "Ventajas y límites del CPOF", tutor: { doubts: C02_DOUBTS[2] } },
    { title: "Cómo se calcula: CPOF", tutor: { doubts: C02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp5-02" title="CPOF" level={LEVEL5} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un solo número por unidad">La carga total del taller</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>CPOF</strong> (planificación de capacidad con factores globales) es el método más sencillo del RCCP. Solo pide las horas
                      estándar que cuesta una unidad de cada producto en todo el taller.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Aquí A cuesta {fmt(L2.hours[0])} h* y B, {fmt(L2.hours[1])} h*. Se multiplica cada fila del MPS por sus horas por unidad.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sumando los productos sale la carga total de cada semana.</p>
                    <Formula tex={r`\text{carga}_t = \sum_p h_p \cdot \text{MPS}_{p,t}`} />
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="MPS de dos productos y carga total del taller por semana">
                  <DataTable
                    x={60}
                    y={30}
                    cols={WEEKS}
                    cw={70}
                    rows={[
                      { label: "A", values: L2.mps[0].map((v) => (beat >= 1 ? fmt(v * L2.hours[0]) : v)) },
                      { label: "B", values: L2.mps[1].map((v) => (beat >= 1 ? fmt(v * L2.hours[1]) : v)) },
                      ...(beat >= 2 ? [{ label: "Total", values: L2_CPOF.total.map((v) => fmt(v)) }] : []),
                    ]}
                    hiCells={beat >= 2 ? WEEKS.map((_, t) => [2, t] as [number, number]) : []}
                  />
                  <text x={60} y={20} fontSize={11.5} fill={P.muted}>
                    {beat >= 1 ? "h* por semana" : "MPS (unidades por semana)"}
                  </text>
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada centro, su parte">El reparto con el histórico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Para saber cuánto toca a cada centro se usa el <strong>histórico</strong>: las horas que trabajó cada uno el último año, divididas entre
                      el total.
                    </p>
                    <Formula tex={r`\%_c = \frac{H_c}{\sum_k H_k}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La carga de cada centro es la carga total por su porcentaje.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">En la semana 3 se pasan WC1 y WC2; WC3 tiene holgura todas las semanas.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Porcentajes históricos de tres centros y carga de cada centro frente a su capacidad">
                  <SplitBar
                    x={40}
                    y={20}
                    w={400}
                    total={HIST.reduce((a, b) => a + b, 0)}
                    parts={HIST.map((h, c) => ({ value: h, color: WC_COLORS[c]!, label: `WC${c + 1}; ${fmt(L2_CPOF.share[c]! * 100, 0)} %` }))}
                  />
                  {beat >= 1 &&
                    L2_CPOF.load.map((loads, c) => (
                      <LoadChart key={c} x={30 + c * 150} y={100} w={130} h={170} loads={loads} cap={L2.cap[c]!} max={36} title={`WC${c + 1}; C = ${L2.cap[c]} h*`} color={WC_COLORS[c]} upTo={beat >= 1 ? 4 : 0} />
                    ))}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; rápido pero grueso">Ventajas y límites del CPOF</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Necesita muy pocos datos: horas por unidad y el histórico de cada centro. Es el primer filtro de un MPS.</p>
                  <Note tone="purple">
                    Supone que la mezcla de productos es la de siempre: si el MPS cambia mucho de mezcla, el reparto histórico ya no vale.
                  </Note>
                  <Note tone="purple">Pone toda la carga en la semana de entrega, aunque las piezas se hagan antes.</Note>
                </div>
                <div>
                  <p>
                    Las listas de capacidad corrigen lo primero (cada producto, su tiempo en cada centro). Los perfiles de recursos corrigen además lo segundo.
                  </p>
                  <p className="nb-caption">
                    Unidades: si el MPS está en unidades por semana y las horas en <M tex="h^*" /> por unidad, la carga sale en <M tex="h^*" /> por semana.
                  </p>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: CPOF</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: MPS, horas estándar por unidad de cada producto, histórico de horas por centro y capacidades. Se pide la carga de cada centro.</p>
                <p className="nb-caption">Si el tiempo viene en minutos estándar, se pasa a horas dividiendo entre 60 antes de comparar.</p>
              </div>
              <WorkedSteps
                id="pcp5-02-calculo"
                steps={[
                  { tex: r`\text{carga}_t = \sum_p h_p \cdot \text{MPS}_{p,t}`, reason: "Carga total del taller en cada periodo." },
                  { tex: r`\%_c = \frac{H_c}{\sum_k H_k}`, reason: "Peso histórico de cada centro." },
                  { tex: r`\text{carga}_{c,t} = \%_c \cdot \text{carga}_t`, reason: "Parte de la carga que va a cada centro." },
                  { tex: r`\text{carga}_{c,t} \le C_c \ ?`, reason: "Se dibuja frente a la capacidad y se señalan las sobrecargas." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
