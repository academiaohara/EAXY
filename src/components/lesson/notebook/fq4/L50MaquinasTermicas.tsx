"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Control } from "./laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { CasetaHuertoSketch, CocheVelocidadSketch, SurtidorSketch } from "./tema11-sketches";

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
  if (eta === 50)
    return {
      ok: true,
      message: "Conseguido: η máx = 1 − 300 / 600 = 0,5 → 50 %. De cada 1000 J, como mucho 500 J salen como trabajo y 500 J van al foco frío.",
    };
  return { ok: false, message: `Con el foco frío a ${tf} K, η máx = 1 − ${tf} / 600 ${plainRelation(eta)} %. Tiene que ser el 50 %.` };
}

/** Diagrama de una máquina térmica: foco caliente arriba, frío abajo, trabajo a la derecha. */
function Engine({ eta, th, tf, color }: { eta: number; th: string; tf: string; color: string }) {
  const w = Q_HOT * eta;
  const qc = Q_HOT - w;
  return (
    <g pointerEvents="none">
      <rect x={110} y={24} width={180} height={38} rx={10} fill="#fffef7" stroke={C.derivative} strokeWidth={1.8} />
      <rect x={110} y={24} width={180} height={38} rx={10} fill={`${C.derivative}24`} />
      <text x={200} y={48} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
        {`Foco caliente · ${th}`}
      </text>
      <rect x={110} y={224} width={180} height={38} rx={10} fill="#fffef7" stroke={C.curve} strokeWidth={1.8} />
      <rect x={110} y={224} width={180} height={38} rx={10} fill={`${C.curve}24`} />
      <text x={200} y={248} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
        {`Foco frío · ${tf}`}
      </text>
      <circle cx={200} cy={142} r={34} fill="#f3ead6" stroke="#d9d0be" strokeWidth={1.2} />
      <circle cx={200} cy={142} r={28} fill="#fffef7" stroke={color} strokeWidth={2.2} />
      <text x={200} y={147} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
        motor
      </text>
      <Arrow x1={200} y1={64} x2={200} y2={108} color={C.derivative} width={2 + Q_HOT / 90} />
      <text x="220" y="91" fill={C.derivative} fontSize="13">
        {num(Q_HOT)} J
      </text>
      {w > 0 && <Arrow x1={232} y1={142} x2={342} y2={142} color={C.tangent} width={2 + w / 90} />}
      {w > 0 && (
        <text x="298" y="122" textAnchor="middle" fill={C.tangent} fontSize="14">
          W {plainRelation(w)} J
        </text>
      )}
      {qc > 0 && <Arrow x1={200} y1={176} x2={200} y2={222} color={C.curve} width={2 + qc / 90} />}
      {qc > 0 && (
        <>
          <rect x={216} y={188} width={84} height={22} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.45} strokeWidth={1} />
          <text x={258} y={203} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
            Qf {plainRelation(qc)} J
          </text>
        </>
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
        doubts: [
          {
            id: "todo",
            label: "¿No se podría convertir todo el calor en trabajo?",
            message: "No: es el segundo principio de la termodinámica. Siempre hay que ceder algo de calor al foco frío.",
          },
        ],
      },
    },
    {
      title: "Límite y ahorro",
      beats: 2,
      tutor: {
        say: ["El rendimiento máximo depende solo de las temperaturas de los dos focos, en kelvin."],
        doubts: [
          {
            id: "coche",
            label: "¿Cuánto rinde el motor de un coche?",
            message: "Uno de gasolina, alrededor del 25–30 %; uno diésel, del 35–40 %. El resto acaba como calor.",
          },
        ],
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
    <Notebook
      lessonId="fq4-50"
      title="Máquinas térmicas y ahorro energético"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Qc = W + Qf">Máquinas térmicas</PageHeading>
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
                    <rect x={20} y={12} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <SurtidorSketch x={66} y={142} w={50} opacity={0.85} />
                    <Engine eta={beat >= 1 ? 0.3 : 0} th="Qc" tf="Qf" color={C.ink} />
                    <rect x={312} y={32} width={132} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} pointerEvents="none" />
                    <text
                      x={378}
                      y={48}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={600}
                      fill={beat >= 1 ? C.tangent : C.muted}
                      pointerEvents="none"
                    >
                      {beat >= 1 ? "η = 300 / 1000 = 30 %" : "Qc = W + Qf"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; límite de Carnot">Límite y ahorro</PageHeading>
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
                    <rect x={20} y={12} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} pointerEvents="none" />
                    <CocheVelocidadSketch x={66} y={76} w={50} opacity={0.85} />
                    <CasetaHuertoSketch x={66} y={222} w={52} opacity={0.85} />
                    <Engine eta={0.4} th="500 K" tf="300 K" color={C.ink} />
                    <rect
                      x={324}
                      y={32}
                      width={116}
                      height={24}
                      rx={12}
                      fill="#fffef7"
                      stroke={C.tangent}
                      strokeOpacity={0.5}
                      strokeWidth={1.1}
                      pointerEvents="none"
                    />
                    <text x={382} y={48} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent} pointerEvents="none">
                      η máx = 40 %
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enfría el foco frío</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El foco caliente de una máquina está a 600 K y le entrega 1000 J en cada ciclo. ¿A qué temperatura tiene que estar el foco frío para
                  que el rendimiento máximo sea del 50 %?
                </p>
                <p className="nb-caption">
                  Pulsa las marcas del termostato para cambiar el foco frío en pasos de 50 K. Observa cómo se reparten los 1000 J entre trabajo y
                  calor cedido.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: temperatura del foco frío">
                  <rect x={20} y={8} width={440} height={302} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} pointerEvents="none" />
                  <rect
                    x={297}
                    y={26}
                    width={144}
                    height={24}
                    rx={12}
                    fill="#fffef7"
                    stroke={solved ? C.tangent : "#d9d0be"}
                    strokeWidth={1.1}
                    pointerEvents="none"
                  />
                  <text x={369} y={42} textAnchor="middle" fontSize={11} fontWeight={600} fill={solved ? C.tangent : C.ink} pointerEvents="none">
                    {`η máx ${plainRelation(carnot(state.tf))} %`}
                  </text>
                  <g transform="translate(-65 35) scale(.93)">
                    <Engine eta={1 - state.tf / T_HOT} th="600 K" tf={`${state.tf} K`} color={solved ? C.tangent : C.ink} />
                  </g>
                  <path d="M206 262H275Q289 262 289 245V224H325" fill="none" stroke="#719ebc" strokeWidth="5" />
                  <g transform="translate(372 221)">
                    <circle r="73" fill="#e1eff6" stroke="#bdd5e3" />
                    <circle r="46" fill="#fffef9" stroke={C.ink} strokeWidth="2" />
                    {Array.from({ length: 9 }, (_, i) => {
                      const tf = 150 + 50 * i;
                      const a = ((150 + i * 30) * Math.PI) / 180;
                      return (
                        <Control key={tf} label={`Foco frío a ${tf} K`} act={() => setState({ tf, checked: false })}>
                          <g transform={`translate(${60 * Math.cos(a)} ${60 * Math.sin(a)})`}>
                            <circle r="15" fill="transparent" />
                            <circle r={state.tf === tf ? 10 : 7} fill={state.tf === tf ? C.curve : "#fff"} stroke={C.curve} strokeWidth="2" />
                          </g>
                        </Control>
                      );
                    })}
                    <path d="M30 0H43" stroke={C.curve} strokeWidth="5" strokeLinecap="round" transform={`rotate(${150 + (state.tf - 150) * 0.6})`} />
                    <text y="5" textAnchor="middle" fill={C.ink} fontSize="15">
                      {state.tf} K
                    </text>
                    <text y="57" x="-33" textAnchor="middle" fill={C.curve} fontSize="12">
                      150
                    </text>
                    <text y="57" x="33" textAnchor="middle" fill={C.derivative} fontSize="12">
                      550
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
