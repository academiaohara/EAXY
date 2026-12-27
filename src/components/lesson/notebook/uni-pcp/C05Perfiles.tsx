"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { DataTable } from "./gantt";
import { LEVEL5, LoadChart, WC_COLORS } from "./capchart";
import { L5, L5_LISTS, L5_PROFILE } from "./tema5-datos";
import { C05_DOUBTS } from "./tema5-dudas";

/** Planificación de la Producción; Tema 5; 5. Perfiles de recursos y CRP. */

const r = String.raw;
const WEEKS = ["1", "2", "3", "4"];
/** CRP: carga infinita (tal como llegan las órdenes) y finita (lo que no cabe pasa a la semana siguiente). */
const CRP_CAP = 40;
const CRP_INF = [30, 55, 35, 20];
const CRP_FIN = [30, 40, 40, 30];

const METHODS = [
  { name: "CPOF", data: "h* por unidad; histórico", miss: "mezcla y desfase" },
  { name: "Listas", data: "BoL por centro", miss: "desfase" },
  { name: "Perfiles", data: "BoL por centro y semana", miss: "pedidos en curso" },
  { name: "CRP", data: "órdenes del MRP; rutas", miss: "nada; es el detalle" },
];

export default function C05Perfiles() {
  const pages: NotebookPage[] = [
    { title: "El desfase en el tiempo", beats: 3, tutor: { doubts: C05_DOUBTS[0] } },
    { title: "Cuatro métodos, de menos a más detalle", beats: 2, tutor: { doubts: C05_DOUBTS[1] } },
    { title: "CRP: carga infinita y finita", beats: 2, tutor: { doubts: C05_DOUBTS[2] } },
    { title: "Cómo se calcula: perfiles de recursos", tutor: { doubts: C05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp5-05" title="Perfiles de recursos y CRP" level={LEVEL5} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la carga llega antes">El desfase en el tiempo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las listas de capacidad cargan todo en la semana de entrega del MPS. Pero las piezas de P pasan por C1 una semana antes del montaje en
                      C2.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>perfil de recursos</strong> guarda, además de las horas, cuántas semanas antes se gastan. La carga de C1 se adelanta una semana.
                    </p>
                    <Formula tex={r`\text{carga}_{c,t} = \sum_p \sum_k h_{p,c,k} \cdot \text{MPS}_{p,t+k}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El total de horas es el mismo; cambia en qué semana caen. La semana 4 de C1 depende del MPS de la semana 5.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga de C1 según listas de capacidad y según el perfil de recursos">
                  <DataTable x={30} y={14} cols={WEEKS} cw={50} rows={[{ label: "MPS", values: [...L5.mps[0]] }]} />
                  <text x={290} y={46} fontSize={11.5} fill={P.muted}>
                    C1 2 h una semana antes; C2 1 h
                  </text>
                  <LoadChart x={40} y={110} w={180} h={160} loads={L5_LISTS[0]!} cap={45} max={60} title="C1 con listas" color={WC_COLORS[0]} />
                  {beat >= 1 && <LoadChart x={270} y={110} w={180} h={160} loads={L5_PROFILE[0]!.slice(0, 3)} cap={45} max={60} title="C1 con perfil" color={WC_COLORS[0]} labels={WEEKS} />}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto dato pide cada uno">Cuatro métodos, de menos a más detalle</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los tres métodos del RCCP comprueban el MPS. Cuantos más datos piden, más se parece su carga a la real.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>CRP</strong> va un nivel más abajo: usa las órdenes planificadas del MRP (ya descontado el inventario) y las órdenes en curso,
                      con sus rutas.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla con los datos que usa cada método y lo que no recoge">
                  {["Método", "Usa", "No recoge"].map((h, j) => (
                    <text key={h} x={[20, 110, 320][j]} y={40} fontSize={12.5} fontWeight={700} fill={P.ink}>
                      {h}
                    </text>
                  ))}
                  {METHODS.map((m, k) => {
                    const shown = k < 3 || beat >= 1;
                    const y = 60 + k * 56;
                    return shown ? (
                      <g key={m.name}>
                        <rect x={12} y={y} width={456} height={44} rx={6} fill={k === 3 ? "#fde7c7" : P.card} stroke={P.muted} />
                        <text x={20} y={y + 27} fontSize={13} fontWeight={700} fill={k === 3 ? P.orange : P.ink}>
                          {m.name}
                        </text>
                        <text x={110} y={y + 27} fontSize={12} fill={P.ink}>
                          {m.data}
                        </text>
                        <text x={320} y={y + 27} fontSize={12} fill={P.muted}>
                          {m.miss}
                        </text>
                      </g>
                    ) : null;
                  })}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué se hace con lo que sobra">CRP: carga infinita y finita</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <strong>carga infinita</strong> cada orden se carga en la semana que pide el MRP, quepa o no. Sirve para ver dónde y cuánto falta.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con <strong>carga finita</strong> lo que no cabe pasa a la semana siguiente con hueco: el plan cabe, pero algunas órdenes acaban más
                      tarde.
                    </p>
                    <Note tone="purple">La carga finita es la base de la secuenciación del tema siguiente.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga infinita y carga finita del mismo centro">
                  <LoadChart x={40} y={70} w={180} h={200} loads={CRP_INF} cap={CRP_CAP} max={60} title="Carga infinita" color={WC_COLORS[1]} />
                  {beat >= 1 && <LoadChart x={270} y={70} w={180} h={200} loads={CRP_FIN} cap={CRP_CAP} max={60} title="Carga finita" color={WC_COLORS[2]} />}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: perfiles de recursos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: MPS, horas de cada producto en cada centro y cuántos periodos antes de la entrega se gastan.</p>
                <p className="nb-caption">Con desfase 0 en todo, el perfil coincide con las listas de capacidad.</p>
              </div>
              <WorkedSteps
                id="pcp5-05-calculo"
                steps={[
                  { tex: r`h_{p,c,k}`, reason: "Horas del producto p en el centro c, k periodos antes de su entrega." },
                  { tex: r`\text{MPS}_{p,t} \cdot h_{p,c,k} \to t - k`, reason: "Cada entrega carga sus horas en el periodo adelantado." },
                  { tex: r`\text{carga}_{c,t} = \sum \text{lo que cae en } t`, reason: "Se suma todo lo que cae en cada periodo." },
                  { tex: r`\text{carga}_{c,t} \le C_{c,t} \ ?`, reason: "Se compara con la capacidad, como en los otros métodos." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
