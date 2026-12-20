"use client";

import { hsub } from "../svg-sub";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { DataTable } from "./gantt";
import { LEVEL5, SplitBar, fmt } from "./capchart";
import { L3, L3_BOL, L3_UNIT } from "./tema5-datos";
import { C03_DOUBTS } from "./tema5-dudas";

/** Planificación de la Producción; Tema 5; 3. Bill of Labor: minutos de cada producto en cada centro. */

const r = String.raw;
const LOT = L3.items[0]!;
const OP = LOT.ops[0]!;

/** Árbol de P con sus componentes y los minutos por unidad de cada uno en C1 y C2. */
function Tree({ beat }: { beat: number }) {
  const nodes = [
    { x: 240, y: 40 },
    { x: 130, y: 150 },
    { x: 350, y: 150 },
  ];
  return (
    <g>
      {[1, 2].map((k) => (
        <g key={k}>
          <line x1={240} y1={76} x2={nodes[k]!.x} y2={nodes[k]!.y} stroke={P.ink} strokeWidth={1.4} />
          <text x={(240 + nodes[k]!.x) / 2 + (k === 1 ? -14 : 14)} y={116} fontSize={13} textAnchor="middle" fill={P.orange} fontWeight={700}>
            {`×${L3.items[k]!.qty}`}
          </text>
        </g>
      ))}
      {L3.items.map((it, k) => (
        <g key={it.name}>
          <rect x={nodes[k]!.x - 50} y={nodes[k]!.y} width={100} height={36} rx={5} fill={P.card} stroke={P.muted} />
          <text x={nodes[k]!.x} y={nodes[k]!.y + 23} fontSize={14} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {it.name}
          </text>
          {beat >= 1 && (
            <text x={nodes[k]!.x} y={nodes[k]!.y + 54} fontSize={11.5} textAnchor="middle" fill={P.blue}>
              {`C1 ${fmt(L3_UNIT[k]![0]!)}; C2 ${fmt(L3_UNIT[k]![1]!)} min`}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export default function C03BillOfLabor() {
  const pages: NotebookPage[] = [
    { title: "Tiempo por unidad con preparación", beats: 2, tutor: { doubts: C03_DOUBTS[0] } },
    { title: "De la lista de materiales a la BoL", beats: 3, tutor: { doubts: C03_DOUBTS[1] } },
    { title: "Cómo se calcula: Bill of Labor", tutor: { doubts: C03_DOUBTS[2] } },
  ];
  const lotTotal = OP.s + LOT.lot * OP.t;

  return (
    <Notebook lessonId="pcp5-03" title="Bill of Labor" level={LEVEL5} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la preparación se reparte">Tiempo por unidad con preparación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cada operación tiene un tiempo de <strong>preparación</strong> <M tex="s" />, que se paga una vez por lote, y un tiempo{" "}
                      <strong>unitario</strong> <M tex="t" />, que se paga por pieza.
                    </p>
                    <p>
                      Un lote de {LOT.lot} piezas de P cuesta {OP.s} + {LOT.lot} · {OP.t} = {lotTotal} min.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Repartido entre las piezas del lote, cada una carga:</p>
                    <Formula tex={r`\frac{s}{Q} + t = \frac{${OP.s}}{${LOT.lot}} + ${OP.t} = ${fmt(L3_UNIT[0]![0]!).replace(",", "{,}")} \text{ min}`} />
                    <Note tone="blue">Cuanto mayor es el lote, menos preparación toca a cada pieza.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lote de veinte piezas: preparación más tiempo de cada pieza">
                  <text x={30} y={60} fontSize={12.5} fontWeight={700} fill={P.ink}>
                    Un lote de P en C1 (min)
                  </text>
                  <SplitBar
                    x={30}
                    y={72}
                    w={420}
                    h={30}
                    total={lotTotal}
                    parts={[{ value: OP.s, color: "#f5c59a", label: `s = ${OP.s}` }, ...Array.from({ length: LOT.lot }, () => ({ value: OP.t, color: "#a9cbef" }))]}
                  />
                  <text x={30 + ((OP.s + LOT.lot * OP.t / 2) / lotTotal) * 420} y={124} fontSize={11.5} textAnchor="middle" fill={P.muted}>
                    {`${LOT.lot} piezas de ${OP.t} min`}
                  </text>
                  {beat >= 1 && (
                    <>
                      <text x={30} y={190} fontSize={12.5} fontWeight={700} fill={P.ink}>
                        Una pieza (min)
                      </text>
                      <SplitBar
                        x={30}
                        y={202}
                        w={(L3_UNIT[0]![0]! / lotTotal) * 420 * 8}
                        h={30}
                        total={L3_UNIT[0]![0]!}
                        parts={[
                          { value: OP.s / LOT.lot, color: "#f5c59a", label: fmt(OP.s / LOT.lot) },
                          { value: OP.t, color: "#a9cbef", label: fmt(OP.t) },
                        ]}
                      />
                      <text x={30} y={258} fontSize={11.5} fill={P.muted}>
                        dibujada 8 veces más grande
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; se suma todo lo que lleva">De la lista de materiales a la BoL</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>Bill of Labor</strong> (BoL) dice cuántos minutos de cada centro cuesta una unidad de producto final, contando sus componentes.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Primero, el tiempo por unidad de cada artículo en cada centro, con su propio lote.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Después, en cada centro se suma lo del producto y lo de cada componente por su multiplicidad.</p>
                    <Formula tex={r`\text{BoL}_{c} = \sum_k n_k \left(\frac{s_{kc}}{Q_k} + t_{kc}\right)`} />
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol del producto P con sus componentes y su Bill of Labor">
                  <Tree beat={beat} />
                  {beat >= 2 && (
                    <>
                      <DataTable x={90} y={236} cols={["C1", "C2"]} cw={110} rows={[{ label: "P", values: L3_BOL.map((v) => `${fmt(v)} min`) }]} hiCols={[0, 1]} />
                      <text x={240} y={308} fontSize={11} textAnchor="middle" fill={P.muted}>
                        {hsub(`C1: ${fmt(L3_UNIT[0]![0]!)} + ${fmt(L3_UNIT[2]![0]!)}; C2: 2 · ${fmt(L3_UNIT[1]![1]!)} + ${fmt(L3_UNIT[2]![1]!)}`)}
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: Bill of Labor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: lista de materiales con multiplicidades, rutas con preparación y tiempo unitario, y tamaño de lote de cada artículo.</p>
                <p className="nb-caption">Si un artículo visita dos veces el mismo centro, sus dos operaciones se suman en ese centro.</p>
              </div>
              <WorkedSteps
                id="pcp5-03-calculo"
                steps={[
                  { tex: r`\frac{s}{Q} + t`, reason: "Tiempo por unidad de cada operación, con la preparación repartida en su lote." },
                  { tex: r`\text{fila de cada artículo por centro}`, reason: "Se suman las operaciones de un artículo que caen en el mismo centro." },
                  { tex: r`\text{BoL}_{c} = \sum_k n_k \cdot \text{tiempo}_{kc}`, reason: "Cada componente cuenta tantas veces como lleva el producto." },
                  { tex: r`\text{tabla producto} \times \text{centro}`, reason: "Una fila por producto final: es la BoL." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
