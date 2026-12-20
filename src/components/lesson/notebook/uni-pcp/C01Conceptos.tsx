"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { capacity } from "./cap";
import { LEVEL5, LoadChart, SplitBar, fmt } from "./capchart";
import { L1 } from "./tema5-datos";
import { C01_DOUBTS } from "./tema5-dudas";

/** Planificación de la Producción; Tema 5; 1. Capacidad disponible, capacidad requerida y carga. */

const r = String.raw;
const C = capacity(L1.T, L1.U, L1.E);

/** Niveles de planificación y la comprobación de capacidad que acompaña a cada uno. */
const LEVELS = [
  { plan: "Plan agregado", check: "Planificación de recursos" },
  { plan: "MPS", check: "RCCP (capacidad aproximada)" },
  { plan: "MRP", check: "CRP (capacidad detallada)" },
  { plan: "Secuenciación", check: "Control de entradas y salidas" },
];

export default function C01Conceptos() {
  const pages: NotebookPage[] = [
    { title: "Capacidad y carga", beats: 2, tutor: { doubts: C01_DOUBTS[0] } },
    { title: "Horas estándar y C = T · U · E", beats: 3, tutor: { doubts: C01_DOUBTS[1] } },
    { title: "Dónde se comprueba la capacidad", beats: 2, tutor: { doubts: C01_DOUBTS[2] } },
    { title: "Cómo se calcula: capacidad disponible", tutor: { doubts: C01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp5-01" title="Capacidad y carga" level={LEVEL5} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres palabras distintas">Capacidad y carga</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>capacidad disponible</strong> (<M tex="C" />) es lo que un centro puede producir en un periodo. La{" "}
                      <strong>capacidad requerida</strong> es lo que necesita un pedido concreto.
                    </p>
                    <p>
                      La <strong>carga</strong> es la suma de las capacidades requeridas por todos los pedidos de un plan en ese centro y periodo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Controlar la capacidad es comparar, periodo a periodo, la carga con la capacidad disponible.</p>
                    <Note tone="red">En la semana 2 la carga pasa de la capacidad: el plan, tal como está, no se puede cumplir en ese centro.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga de cuatro semanas frente a la capacidad disponible">
                  <LoadChart x={60} y={50} w={380} h={220} loads={L1.loads} cap={C} max={100} title="Carga (h*) por semana" upTo={beat >= 1 ? 4 : 0} />
                  <text x={444} y={q(50 + 220 - (C / 100) * 220) - 6} fontSize={11.5} textAnchor="end" fill={P.red}>
                    {`capacidad ${fmt(C, 1)} h*`}
                  </text>
                </svg>
              </div>
            </>
          );
        if (page === 1) {
          const tu = L1.T * L1.U;
          return (
            <>
              <PageHeading eyebrow="Explicar; del reloj a las horas estándar">Horas estándar y C = T · U · E</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los tiempos se miden en <strong>horas estándar</strong> (h*): lo que tardaría un trabajador cualificado a ritmo normal. Así se pueden sumar
                      tiempos de puestos y personas distintos.
                    </p>
                    <p>
                      <M tex="T" />: tiempo disponible de reloj (turnos × horas × días).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <M tex="U" />: <strong>utilización</strong>, la parte de ese tiempo en que el centro trabaja de verdad (sin paradas, mantenimiento ni
                      esperas).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <M tex="E" />: <strong>eficiencia</strong>, horas estándar que se sacan por cada hora trabajada. Con personal experto puede pasar de 1.
                    </p>
                    <Formula tex={r`C = T \cdot U \cdot E`} />
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra del tiempo disponible reducida por la utilización y ampliada por la eficiencia">
                  {[
                    { label: "T", value: L1.T, color: "#c8d3dc", text: `${fmt(L1.T)} h` },
                    { label: "T · U", value: tu, color: "#a9cbef", text: `${fmt(tu, 1)} h` },
                    { label: "T · U · E", value: C, color: "#b9e0c2", text: `${fmt(C, 1)} h*` },
                  ].map((b, k) =>
                    k <= beat ? (
                      <g key={k}>
                        <text x={70} y={86 + k * 70} fontSize={13} textAnchor="end" fontWeight={700} fill={P.ink}>
                          {b.label}
                        </text>
                        <SplitBar x={84} y={70 + k * 70} w={(b.value / 90) * 340} h={26} total={b.value} parts={[{ value: b.value, color: b.color, label: b.text }]} />
                      </g>
                    ) : null,
                  )}
                  {beat >= 1 && (
                    <text x={84} y={136} fontSize={11} fill={P.muted}>
                      {`U = ${fmt(L1.U)}; se pierden ${fmt(L1.T - tu, 1)} h en paradas`}
                    </text>
                  )}
                  {beat >= 2 && (
                    <text x={84} y={206} fontSize={11} fill={P.muted}>
                      {`E = ${fmt(L1.E)}; cada hora trabajada rinde ${fmt(L1.E)} h*`}
                    </text>
                  )}
                  <text x={84} y={290} fontSize={11.5} fill={P.ink}>
                    Dos turnos de 8 h; 5 días
                  </text>
                </svg>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada plan con su control">Dónde se comprueba la capacidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada nivel de planificación tiene su comprobación de capacidad, con más detalle cuanto más cerca de la ejecución.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Este tema trata el <strong>RCCP</strong>, que comprueba el MPS en los centros clave, y presenta el <strong>CRP</strong>, que usa las
                      órdenes del MRP.
                    </p>
                    <Note tone="blue">Si el plan no cabe, se cambia la capacidad (horas extra, turnos, subcontratar) o se cambia el plan.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro niveles de planificación con su comprobación de capacidad">
                  {LEVELS.map((l, k) => {
                    const y = 40 + k * 66;
                    const hi = beat >= 1 && (k === 1 || k === 2);
                    return (
                      <g key={k}>
                        <rect x={30} y={y} width={150} height={40} rx={6} fill={P.card} stroke={P.muted} />
                        <text x={105} y={y + 25} fontSize={13} textAnchor="middle" fill={P.ink} fontWeight={700}>
                          {l.plan}
                        </text>
                        <line x1={180} y1={y + 20} x2={240} y2={y + 20} stroke={P.ink} strokeWidth={1.5} markerEnd="url(#c01-arrow)" />
                        <line x1={240} y1={y + 26} x2={180} y2={y + 26} stroke={P.muted} strokeWidth={1.2} strokeDasharray="4 3" />
                        <rect x={244} y={y} width={210} height={40} rx={6} fill={hi ? "#fde7c7" : "#ffffff"} stroke={hi ? P.orange : P.muted} strokeWidth={hi ? 2 : 1} />
                        <text x={349} y={y + 25} fontSize={12.5} textAnchor="middle" fill={hi ? P.orange : P.ink}>
                          {l.check}
                        </text>
                        {k < 3 && <line x1={105} y1={y + 40} x2={105} y2={y + 66} stroke={P.muted} strokeWidth={1.2} />}
                      </g>
                    );
                  })}
                  <defs>
                    <marker id="c01-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                      <path d="M0 0 L10 5 L0 10 z" fill={P.ink} />
                    </marker>
                  </defs>
                  <text x={210} y={306} fontSize={11} textAnchor="middle" fill={P.muted}>
                    plan → carga; comprobación → ajuste del plan o de la capacidad
                  </text>
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: capacidad disponible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: calendario (días, turnos, horas), paradas previstas y eficiencia del personal. Se pide C en h* por centro y periodo.</p>
                <p className="nb-caption">Si un periodo tiene festivos o una máquina para por mantenimiento, ese periodo tiene su propio T o su propio U.</p>
              </div>
              <WorkedSteps
                id="pcp5-01-calculo"
                steps={[
                  { tex: r`T = \text{días} \cdot \text{turnos} \cdot \text{horas}`, reason: "Tiempo de reloj del periodo; se suman los días de horario distinto." },
                  { tex: r`T_u = T \cdot U`, reason: "Se quitan paradas y mantenimiento: tiempo de utilización." },
                  { tex: r`C = T_u \cdot E`, reason: "La eficiencia pasa las horas trabajadas a horas estándar." },
                  { tex: r`\text{carga} \le C \ ?`, reason: "Se compara con la carga del plan en ese centro y periodo." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
