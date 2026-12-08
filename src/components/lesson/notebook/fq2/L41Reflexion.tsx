"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Bulb, Ray } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 2. Reflexión de la luz. */

/** Linterna a 60 cm sobre el espejo; diana a 40 cm sobre el espejo y 100 cm a la derecha. */
export const LAMP_H = 60;
export const TARGET_H = 40;
export const SPAN = 100;

type State = { u: number; checked: boolean };
const INITIAL: State = { u: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.u === "number" && Number.isInteger(s.u / 5) && s.u >= 5 && s.u <= 95;
  return { u: ok ? (s.u as number) : 30, checked: s.checked === true };
};

/** Ángulo de incidencia (grados, respecto de la normal) y altura del rayo reflejado al llegar a la vertical de la diana. */
export function bounce(u: number) {
  const i = (Math.atan(u / LAMP_H) * 180) / Math.PI;
  return { i, h: (LAMP_H * (SPAN - u)) / u };
}

export function checkMirror(u: number) {
  const b = bounce(u);
  if (b.h === TARGET_H) return { ok: true, message: "Conseguido: el rayo llega con 45° respecto de la normal, sale con 45° y da en la diana." };
  return {
    ok: false,
    message: `El rayo llega con i ${plainRelation(b.i, 0)}° y sale con el mismo ángulo, pero cruza la vertical de la diana a ${plainRelation(b.h, 0).replace(/^= /, "")} cm del espejo; la diana está a 40 cm. ${b.h > TARGET_H ? "Mueve el punto a la derecha." : "Mueve el punto a la izquierda."}`,
  };
}

/** Escena del reto: espejo en y = 260, linterna en x = 60; 3,6 px por cm en horizontal y 3 px por cm en vertical. */
const MY = 260;
const LX = 60;
const PX = 3.6;
const PY = 3;

export default function L41Reflexion() {
  const [state, setState] = useNotebookState("fq2-41", INITIAL, validate);
  const result = state.checked ? checkMirror(state.u) : null;
  const solved = result?.ok === true;
  const px = LX + state.u * PX;
  const dx = state.u * PX;
  const dy = LAMP_H * PY;
  const t = Math.min((460 - px) / dx, (MY - 20) / dy);
  const tx = LX + SPAN * PX;
  const ty = MY - TARGET_H * PY;

  const pages: NotebookPage[] = [
    {
      title: "La luz rebota",
      beats: 2,
      tutor: {
        say: ["Vemos los objetos que no emiten luz porque reflejan la que les llega hacia nuestros ojos."],
        doubts: [{ id: "papel", label: "¿Por qué el papel no hace de espejo?", message: "Su superficie es rugosa: cada trocito refleja la luz en una dirección distinta y no se forma imagen." }],
      },
    },
    {
      title: "Ley de la reflexión",
      beats: 2,
      tutor: {
        say: ["El ángulo de incidencia es igual al de reflexión. Los dos se miden desde la normal, no desde el espejo."],
        doubts: [{ id: "normal", label: "¿Qué es la normal?", message: "La recta perpendicular al espejo en el punto donde llega el rayo." }],
      },
    },
    {
      title: "Da en la diana",
      done: solved,
      tutor: {
        say: ["Elige el punto del espejo al que apuntas la linterna para que el rayo reflejado dé en la diana."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Como i = r, los dos triángulos (linterna y diana) son semejantes: las distancias al punto van en la misma proporción que las alturas, 60 : 40." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-41" title="Reflexión de la luz" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · especular y difusa">La luz rebota</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una superficie <strong>lisa</strong> (un espejo, agua en calma) los rayos salen ordenados: reflexión <strong>especular</strong>. Se forma una imagen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En una superficie <strong>rugosa</strong> (papel, pared) los rayos salen en todas direcciones: reflexión <strong>difusa</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reflexión especular y reflexión difusa">
                    <line x1={30} x2={220} y1={240} y2={240} stroke={C.ink} strokeWidth={3} />
                    {[0, 1, 2].map((k) => (
                      <g key={k}>
                        <Ray x1={40 + k * 30} y1={80} x2={100 + k * 30} y2={240} />
                        <Ray x1={100 + k * 30} y1={240} x2={160 + k * 30} y2={80} />
                      </g>
                    ))}
                    <text x={125} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                      especular
                    </text>
                    {beat >= 1 && (
                      <g>
                        <path d={`M260,240 ${Array.from({ length: 10 }, (_, i) => `L${270 + i * 19},${i % 2 ? 232 : 244}`).join(" ")} L460,240`} fill="none" stroke={C.ink} strokeWidth={2} />
                        {[
                          [300, 150],
                          [330, 70],
                          [380, 90],
                        ].map(([hx, ex], k) => (
                          <g key={k}>
                            <Ray x1={hx - 60} y1={80} x2={hx} y2={238} />
                            <Ray x1={hx} y1={238} x2={hx + ex - 100} y2={100 + k * 25} />
                          </g>
                        ))}
                        <text x={360} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                          difusa
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ángulos desde la normal">Ley de la reflexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rayo incidente, la normal y el rayo reflejado están en el mismo plano, y</p>
                    <Formula tex="\hat{\imath} = \hat{r}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un espejo plano, la imagen parece estar detrás del espejo, a la misma distancia que el objeto y del mismo tamaño.</p>
                    <Note tone="blue">Si estás a 2 m de un espejo, tu imagen está a 4 m de ti.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo incidente, normal y rayo reflejado con ángulos iguales">
                    <line x1={60} x2={420} y1={250} y2={250} stroke={C.ink} strokeWidth={3} />
                    <line x1={240} x2={240} y1={60} y2={250} stroke={C.muted} strokeDasharray="6 5" />
                    <text x={246} y={56} fontSize={12} fill={C.muted}>
                      normal
                    </text>
                    <Ray x1={76} y1={86} x2={240} y2={250} />
                    <Ray x1={240} y1={250} x2={404} y2={86} color={C.curve} />
                    <path d="M218.8,228.8 A30,30 0 0 1 240,220" fill="none" stroke={C.secant} />
                    <path d="M240,220 A30,30 0 0 1 261.2,228.8" fill="none" stroke={C.curve} />
                    <text x={214} y={210} fontSize={14} fill={C.secant}>
                      {beat >= 1 ? "45°" : "i"}
                    </text>
                    <text x={252} y={210} fontSize={14} fill={C.curve}>
                      {beat >= 1 ? "45°" : "r"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Da en la diana</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una linterna está a 60 cm sobre un espejo. La diana está 100 cm más a la derecha, a 40 cm del espejo. ¿A qué punto del espejo hay que apuntar?</p>
                <p className="nb-caption">Arrastra sobre el espejo el punto donde llega el rayo. El reflejado sale con el mismo ángulo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto del espejo para que el rayo reflejado dé en la diana">
                  <line x1={30} x2={460} y1={MY} y2={MY} stroke={C.ink} strokeWidth={3} />
                  <line x1={px} x2={px} y1={MY - 150} y2={MY} stroke={C.muted} strokeDasharray="5 4" />
                  <circle cx={tx} cy={ty} r={14} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2} />
                  <circle cx={tx} cy={ty} r={5} fill={solved ? C.tangent : C.derivative} />
                  <Bulb x={LX} y={MY - LAMP_H * PY} r={10} />
                  <Ray x1={LX} y1={MY - LAMP_H * PY} x2={px} y2={MY} />
                  <Ray x1={px} y1={MY} x2={px + t * dx} y2={MY - t * dy} color={solved ? C.tangent : C.curve} />
                  <line x1={LX} x2={tx} y1={295} y2={295} stroke={C.muted} />
                  <text x={(LX + px) / 2} y={288} textAnchor="middle" fontSize={12} fill={C.muted}>
                    {`${state.u} cm`}
                  </text>
                  <line x1={px} x2={px} y1={290} y2={300} stroke={C.muted} />
                  <DraggablePoint
                    x={px}
                    y={MY}
                    label={`Punto del espejo a ${state.u} cm de la linterna`}
                    color={C.point}
                    step={5 * PX}
                    onMove={(mx) => {
                      const u = Math.max(5, Math.min(95, Math.round((mx - LX) / PX / 5) * 5));
                      setState((s) => (s.u === u ? s : { u, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
