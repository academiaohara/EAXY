"use client";

import { hsub } from "../svg-sub";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { Gantt, LEVEL6, type GanttFrame } from "./gantt";
import { rotSequence, type RotStep } from "./seq";
import { L3_PRODUCTS } from "./tema6-datos";
import { S03_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 3. Lotes contra almacén: ROT y ratio crítico. */

const r = String.raw;
const fmt = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");
const ROT = rotSequence(L3_PRODUCTS, 3, "rot");
const RC = rotSequence(L3_PRODUCTS, 3, "rc");

/** Tabla de arranques: existencias, ROT (y RC) de cada producto; la fila elegida en rojo. Debajo, el Gantt en días. */
function StepsFigure({ steps, withRc, beat, label }: { steps: RotStep[]; withRc: boolean; beat: number; label: string }) {
  const colW = withRc ? 130 : 120;
  const x0 = 44;
  const f: GanttFrame = { x: 60, y: 232, w: 380, rowH: 34, tmax: 8, step: 1 };
  const bars = steps.map((s) => ({ job: s.pick, start: s.start, end: q(s.start + L3_PRODUCTS[s.pick]!.make) }));
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      {L3_PRODUCTS.map((_, i) => (
        <text key={i} x={x0 - 10} y={62 + i * 24} fontSize={12.5} textAnchor="end" fontWeight={600} fill={P.ink}>
          {`J${i + 1}`}
        </text>
      ))}
      {steps.map((s, k) => {
        const x = x0 + k * (colW + 8);
        const shown = beat >= Math.min(k, 2);
        return (
          <g key={k} opacity={shown ? 1 : 0.12} style={{ transition: "opacity 400ms" }}>
            <text x={x + colW / 2} y={18} fontSize={12} textAnchor="middle" fill={P.muted}>
              {`${k + 1}.º arranque; día ${fmt(s.start)}`}
            </text>
            {["Exist.", "ROT", ...(withRc ? ["RC"] : [])].map((h, c) => (
              <text key={h} x={x + 6 + c * (colW / (withRc ? 3 : 2))} y={38} fontSize={11} fill={P.muted}>
                {h}
              </text>
            ))}
            {s.stock.map((v, i) => {
              const picked = i === s.pick;
              const vals = [fmt(v), fmt(s.rot[i]!), ...(withRc ? [fmt(s.rc[i]!)] : [])];
              return (
                <g key={i}>
                  {picked && <rect x={x} y={47 + i * 24} width={colW} height={21} rx={4} fill="#fde2df" />}
                  {vals.map((t, c) => (
                    <text key={c} x={x + 6 + c * (colW / (withRc ? 3 : 2))} y={62 + i * 24} fontSize={12.5} fill={picked ? P.red : P.ink} fontWeight={picked ? 700 : 400}>
                      {t}
                    </text>
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
      <text x={60} y={150} fontSize={11.5} fill={P.muted}>
        {withRc ? "Se fabrica el de menor RC; los demás consumen su demanda mientras tanto." : "Se fabrica el de menor ROT; los demás consumen su demanda mientras tanto."}
      </text>
      <text x={60} y={170} fontSize={11.5} fill={P.muted}>
        {hsub("Existencias al acabar el lote: Ex − d · días (+ lote si es el fabricado).")}
      </text>
      <Gantt f={f} rows={[{ label: "días", bars }]} upTo={beat + 1} />
    </svg>
  );
}

function DataFigure() {
  const rows = [
    ["", "Lote", "Exist.", "Demanda/día", "Días lote"],
    ...L3_PRODUCTS.map((p, i) => [`J${i + 1}`, String(p.lot), String(p.stock), String(p.demand), fmt(p.make)]),
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Datos de tres productos que se fabrican por lotes contra almacén">
      {rows.map((row, i) =>
        row.map((cell, j) => (
          <g key={`${i}-${j}`}>
            <rect x={30 + j * 84} y={40 + i * 34} width={84} height={34} fill={i === 0 || j === 0 ? P.card : "#ffffff"} stroke={P.muted} />
            <text x={72 + j * 84} y={62 + i * 34} fontSize={13} textAnchor="middle" fill={P.ink} fontWeight={i === 0 || j === 0 ? 600 : 400}>
              {cell}
            </text>
          </g>
        )),
      )}
      <text x={240} y={230} fontSize={13} textAnchor="middle" fill={P.blue}>
        ROT = existencias / demanda diaria
      </text>
      <text x={240} y={256} fontSize={13} textAnchor="middle" fill={P.blue}>
        RC = ROT / días de fabricación del lote
      </text>
    </svg>
  );
}

export default function S03RatioCritico() {
  const pages: NotebookPage[] = [
    { title: "Fabricar contra almacén", beats: 2, tutor: { doubts: S03_DOUBTS[0] } },
    { title: "La regla del ROT", beats: 3, tutor: { doubts: S03_DOUBTS[1] } },
    { title: "El ratio crítico", beats: 3, tutor: { doubts: S03_DOUBTS[2] } },
    { title: "Cómo se calcula: arranque a arranque", tutor: { doubts: S03_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp6-03" title="ROT y ratio crítico" level={LEVEL6} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué producto toca fabricar">Fabricar contra almacén</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una máquina fabrica por lotes varios productos que se venden desde el almacén. No hay pedidos con fecha: lo que no puede pasar es que uno se
                      agote mientras se fabrica otro.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada vez que la máquina queda libre (un <strong>arranque</strong>) hay que decidir qué lote toca. Para eso se mide cuánto aguanta cada producto
                      con lo que hay.
                    </p>
                    <Note tone="blue">Es una regla de despacho: se decide en cada arranque con los datos de ese momento, no toda la secuencia de golpe.</Note>
                  </Reveal>
                </div>
                <div>
                  <DataFigure />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; días de existencias">La regla del ROT</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>ROT</strong> (run-out time) son los días que quedan hasta agotarse: <M tex={r`\text{ROT}_i = \frac{\text{Ex}_i}{d_i}`} />. Se
                      fabrica el de menor ROT: J3, con 3,13 días.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Mientras dura su lote (1,82 días), todos consumen su demanda y J3 suma además su lote: <M tex={r`\text{Ex}' = \text{Ex} - d\cdot 1{,}82 + \text{lote}`} />.
                      Se recalculan los ROT y se elige de nuevo.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Sale J3 – J1 – J2. El fallo del ROT: no mira cuánto tarda en fabricarse el lote, y un producto con días de stock puede agotarse igualmente.</p>
                  </Reveal>
                </div>
                <div>
                  <StepsFigure steps={ROT} withRc={false} beat={beat} label="Tres arranques decididos por el ROT y su Gantt en días" />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el stock frente al tiempo de fabricar">El ratio crítico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>ratio crítico</strong> compara lo que aguanta con lo que se tarda en reponer: <M tex={r`\text{RC}_i = \frac{\text{ROT}_i}{\text{días de su lote}}`} />.
                      Un RC menor que 1 avisa de rotura segura.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se fabrica el de menor RC. Ahora el primero es J1 (1,7), que aguanta más días que J3 pero tarda más en fabricarse.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Si los trabajos son pedidos con fecha, el tiempo disponible es el que falta hasta la entrega: <M tex={r`\text{RC}_i = \frac{d_i - \text{hoy}}{t_i}`} />.
                    </p>
                    <Note tone="purple">Las secuencias por ROT y por RC salen distintas: J3 – J1 – J2 frente a J1 – J3 – J2.</Note>
                  </Reveal>
                </div>
                <div>
                  <StepsFigure steps={RC} withRc beat={beat} label="Tres arranques decididos por el ratio crítico y su Gantt en días" />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: arranque a arranque</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: lote, existencias, demanda diaria y días de fabricación de cada producto. Se pide el orden de los próximos arranques.</p>
                <p className="nb-caption">Otras reglas de despacho (como COVERT, que mezcla fechas, pesos y tiempos) siguen el mismo esquema: calcular, elegir, actualizar.</p>
              </div>
              <WorkedSteps
                id="pcp6-03-calculo"
                steps={[
                  { tex: r`\text{ROT}_i = \frac{\text{Ex}_i}{d_i}`, reason: "Días de existencias de cada producto en el arranque." },
                  { tex: r`\text{RC}_i = \frac{\text{ROT}_i}{t_i}`, reason: "Si se usa el ratio crítico, se divide entre los días de fabricación de su lote." },
                  { tex: r`\text{elegir } \min_i \text{ROT}_i \ (\text{o } \min_i \text{RC}_i)`, reason: "Se fabrica el lote del de menor valor." },
                  { tex: r`\text{Ex}_i' = \text{Ex}_i - d_i\cdot t_{\text{lote}} \ (+ \text{lote si es el elegido})`, reason: "Se actualizan las existencias al acabar ese lote." },
                  { tex: r`\text{repetir}`, reason: "Se vuelve a calcular en el siguiente arranque." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
