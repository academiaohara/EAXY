"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 11 Calor y energía térmica · 4. Máquinas térmicas y ahorro energético. */

/** Reto: foco caliente a 600 K y 1000 J de calor por ciclo. ¿Qué foco frío permite como máximo un rendimiento del 50 %? 1 − Tf / 600 = 0,5 → 300 K. */
export const T_HOT = 600;
export const Q_HOT = 1000;

type State = { tf: number; checked: boolean };
const INITIAL: State = { tf: 500, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.tf === "number" && Number.isInteger(s.tf / 50) && s.tf >= 150 && s.tf <= 550;
  return { tf: ok ? (s.tf as number) : 500, checked: s.checked === true };
};

/** Rendimiento máximo de Carnot (%), redondeado a milésimas. */
export const carnot = (tf: number, th = T_HOT) => Math.round((1 - tf / th) * 100 * 1000) / 1000;

export function checkCarnot(tf: number) {
  const eta = carnot(tf);
  if (eta === 50) return { ok: true, message: "Conseguido: η máx = 1 − 300 / 600 = 0,5 → 50 %. De cada 1000 J, como mucho 500 J salen como trabajo y 500 J van al foco frío." };
  return { ok: false, message: `Con el foco frío a ${tf} K, η máx = 1 − ${tf} / 600 ${plainRelation(eta)} %. Tiene que ser el 50 %.` };
}

/** Diagrama de una máquina térmica: foco caliente arriba, frío abajo, trabajo a la derecha. */
function Engine({ eta, th, tf, color }: { eta: number; th: string; tf: string; color: string }) {
  const w = Q_HOT * eta;
  const qc = Q_HOT - w;
  return (
    <g>
      <rect x={110} y={30} width={180} height={40} rx={6} fill={`${C.derivative}33`} stroke={C.derivative} />
      <text x={200} y={55} textAnchor="middle" fontSize={13} fill={C.derivative}>
        {`foco caliente · ${th}`}
      </text>
      <rect x={110} y={240} width={180} height={40} rx={6} fill={`${C.curve}33`} stroke={C.curve} />
      <text x={200} y={265} textAnchor="middle" fontSize={13} fill={C.curve}>
        {`foco frío · ${tf}`}
      </text>
      <circle cx={200} cy={155} r={32} fill="#fffef7" stroke={color} strokeWidth={2} />
      <text x={200} y={160} textAnchor="middle" fontSize={13} fill={color}>
        motor
      </text>
      <Arrow x1={200} y1={72} x2={200} y2={121} color={C.derivative} width={2 + Q_HOT / 80} label={`${num(Q_HOT)} J`} />
      {w > 0 && <Arrow x1={234} y1={155} x2={360} y2={155} color={C.tangent} width={2 + w / 80} label={`W = ${num(w)} J`} />}
      {qc > 0 && <Arrow x1={200} y1={189} x2={200} y2={238} color={C.curve} width={2 + qc / 80} />}
      {qc > 0 && (
        <text x={216} y={220} fontSize={13} fill={C.curve}>
          {`${num(qc)} J`}
        </text>
      )}
    </g>
  );
}

export default function L50MaquinasTermicas() {
  const [state, setState] = useNotebookState("fq4-50", INITIAL, validate);
  const result = state.checked ? checkCarnot(state.tf) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Máquinas térmicas",
      beats: 2,
      tutor: {
        say: ["Una máquina térmica toma calor de un foco caliente, saca parte como trabajo y cede el resto a un foco frío."],
        doubts: [{ id: "todo", label: "¿No se podría convertir todo el calor en trabajo?", message: "No: es el segundo principio de la termodinámica. Siempre hay que ceder algo de calor al foco frío." }],
      },
    },
    {
      title: "Límite y ahorro",
      beats: 2,
      tutor: {
        say: ["El rendimiento máximo depende solo de las temperaturas de los dos focos, en kelvin."],
        doubts: [{ id: "coche", label: "¿Cuánto rinde el motor de un coche?", message: "Uno de gasolina, alrededor del 25–30 %; uno diésel, del 35–40 %. El resto acaba como calor." }],
      },
    },
    {
      title: "Enfría el foco frío",
      done: solved,
      tutor: {
        say: ["El foco caliente de una máquina está a 600 K. Ajusta el foco frío para que el rendimiento máximo sea del 50 %."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "η máx = 1 − Tf / Th. Para que salga 0,5, Tf tiene que ser la mitad de Th." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-50" title="Máquinas térmicas y ahorro energético" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Qc = W + Qf">Máquinas térmicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="Q_c = W + Q_f" />
                    <p>Motores de combustión, turbinas de vapor y centrales térmicas funcionan así.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\eta = \dfrac{W}{Q_c}" />
                    <p>Un motor que toma 1000 J y da 300 J de trabajo rinde el 30 %.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema de una máquina térmica">
                    <Engine eta={beat >= 1 ? 0.3 : 0} th="Qc" tf="Qf" color={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · límite de Carnot">Límite y ahorro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\eta_{\text{máx}} = 1 - \dfrac{T_f}{T_c}" />
                    <p>Con focos a 500 K y 300 K, como mucho el 40 %.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El calor que se cede calienta el ambiente y la combustión emite CO₂.</p>
                    <Note tone="blue">Ahorrar: aislar las casas, transporte público, aprovechar el calor residual (cogeneración) y renovables.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rendimiento máximo con focos a 500 y 300 kelvin">
                    <Engine eta={0.4} th="500 K" tf="300 K" color={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Enfría el foco frío</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El foco caliente de una máquina está a 600 K y le entrega 1000 J en cada ciclo. ¿A qué temperatura tiene que estar el foco frío para que el rendimiento máximo sea del 50 %?</p>
                <p className="nb-caption">Arrastra el punto de la escala del foco frío; las flechas muestran el mejor reparto posible.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura del foco frío">
                  <Engine eta={carnot(state.tf) / 100} th="600 K" tf={`${state.tf} K`} color={solved ? C.tangent : C.ink} />
                  <Scale x0={110} y={305} width={240} min={150} max={550} step={50} value={state.tf} label="Tf" unit="K" color={C.point} onChange={(tf) => setState((s) => (s.tf === tf ? s : { tf, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
