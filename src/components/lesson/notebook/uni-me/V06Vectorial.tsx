"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow, q } from "./dibujo";
import { Stator } from "./motor";
import { LEVEL5, V56, checkV6 } from "./motores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 6. Control vectorial: flujo con I_d, par con I_q. */

type State = { id: number; iq: number; checked: boolean };
const INITIAL: State = { id: 0.6, iq: 0.6, checked: false };
const inRange = (v: unknown, a: number, b: number): v is number => typeof v === "number" && v >= a - 1e-9 && v <= b + 1e-9;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.id, V56.dMin, V56.dMax) && inRange(s.iq, V56.qMin, V56.qMax) ? { id: s.id, iq: s.iq, checked: s.checked === true } : INITIAL;
};
const snap = (v: number, a: number, b: number) => Math.round(Math.max(a, Math.min(b, v)) / V56.step) / 10;

/** Plano d–q: d en horizontal, q hacia arriba; 180 px por p.u. */
const O = { x: 240, y: 270 };
const S = 180;
const dq = (d: number, qv: number) => ({ x: q(O.x + d * S), y: q(O.y - qv * S) });
const CIRCLE = Array.from({ length: 61 }, (_, k) => {
  const a = (Math.PI * k) / 60;
  const p = dq(Math.cos(a), Math.sin(a));
  return `${k ? "L" : "M"}${p.x},${p.y}`;
}).join(" ");

function Plane({ children }: { children?: ReactNode }) {
  return (
    <g>
      <line x1={40} x2={445} y1={O.y} y2={O.y} stroke={C.muted} />
      <line x1={O.x} x2={O.x} y1={O.y} y2={30} stroke={C.muted} />
      <text x={445} y={O.y + 20} fontSize={12} fill={C.muted} textAnchor="end">d (flujo)</text>
      <text x={O.x + 6} y={40} fontSize={12} fill={C.muted}>q (par)</text>
      <path d={CIRCLE} fill="none" stroke={C.muted} strokeDasharray="4 4" />
      <text x={dq(-0.72, 0.72).x - 4} y={dq(-0.72, 0.72).y - 6} fontSize={11} fill={C.muted} textAnchor="end">corriente nominal</text>
      {children}
    </g>
  );
}

export default function V06Vectorial() {
  const [state, setState] = useNotebookState("me5-06", INITIAL, validate);
  const result = state.checked ? checkV6(state.id, state.iq) : null;
  const solved = result?.ok === true;
  const tip = dq(state.id, state.iq);

  const pages: NotebookPage[] = [
    { title: "Unos ejes que giran con el rotor", beats: 2 },
    { title: "Flujo con Id, par con Iq", beats: 2 },
    { title: "Cómo se calcula: corrientes d y q" },
    { title: "Reto: máximo par por amperio", done: solved },
  ];

  return (
    <Notebook lessonId="me5-06" title="Control vectorial" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mirar desde el rotor">Unos ejes que giran con el rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las tres corrientes del estátor crean un único vector de corriente que gira. Visto desde unos ejes que giran con el flujo del rotor, ese vector queda quieto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se descompone en dos partes: I<sub>d</sub>, en la dirección del flujo, e I<sub>q</sub>, perpendicular a él. El variador las controla por separado, midiendo la posición del rotor.</p>
                    <Formula tex={String.raw`\vec I = I_d + j\,I_q`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejes d y q sobre el rotor">
                    <Stator cx={240} cy={160} r={110} rotor={0} />
                    <Arrow x1={240} y1={160} x2={345} y2={160} color={C.point} label="d" lx={6} ly={-6} />
                    <Arrow x1={240} y1={160} x2={240} y2={55} color={C.tangent} label="q" lx={8} ly={4} />
                    {beat >= 1 && <line x1={294} x2={294} y1={88} y2={160} stroke={C.muted} strokeDasharray="3 3" />}
                    {beat >= 1 && <line x1={240} x2={294} y1={88} y2={88} stroke={C.muted} strokeDasharray="3 3" />}
                    {beat >= 1 && <Arrow x1={240} y1={160} x2={294} y2={88} color={C.secant} label="I" lx={6} ly={-4} />}
                    {beat >= 1 && <text x={267} y={178} fontSize={12} fill={C.point} textAnchor="middle">Id</text>}
                    {beat >= 1 && <text x={226} y={128} fontSize={12} fill={C.tangent} textAnchor="end">Iq</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · como un motor de continua">Flujo con Id, par con Iq</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un motor síncrono de imanes el flujo ya lo ponen los imanes. El par solo depende de I<sub>q</sub>; I<sub>d</sub> no da par y solo carga el estátor.</p>
                    <Formula tex={String.raw`M = \tfrac32\,p\,\Psi\,I_q`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con I<sub>d</sub> = 0 cada amperio da el máximo par posible: <strong>máximo par por amperio</strong>. En el motor de inducción se fija I<sub>d</sub> para mantener el flujo y el par se controla con I<sub>q</sub>, como con la corriente del inducido de un motor de continua.</p>
                    <Note tone="blue">Un I<sub>d</sub> negativo debilita el flujo: sirve para girar por encima de la velocidad nominal.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plano d–q con rectas de par constante">
                    <Plane>
                      {[0.4, 0.8].map((m) => (
                        <g key={m}>
                          <line x1={dq(-1, m).x} x2={dq(1, m).x} y1={dq(0, m).y} y2={dq(0, m).y} stroke={C.tangent} strokeDasharray="6 4" />
                          <text x={dq(1, m).x} y={dq(0, m).y - 6} fontSize={11} fill={C.tangent} textAnchor="end">{`M = ${es(m, 1)}`}</text>
                        </g>
                      ))}
                      <Arrow x1={O.x} y1={O.y} x2={dq(beat >= 1 ? 0 : 0.5, 0.8).x} y2={dq(0, 0.8).y} color={C.secant} label="I" lx={8} ly={0} />
                    </Plane>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: corrientes d y q</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: pares de polos, flujo de los imanes y par pedido. Se piden la corriente de par y la corriente total.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-06-calculo"
                  steps={[
                    { tex: String.raw`M = \tfrac32\,p\,\Psi\,I_q`, reason: "En un motor de imanes sin diferencia de inductancias, el par solo depende de I_q." },
                    { tex: String.raw`I_q = \frac{M}{\tfrac32\,p\,\Psi}`, reason: "Corriente de par necesaria; p son los pares de polos." },
                    { tex: String.raw`I = \sqrt{I_d^2 + I_q^2}`, reason: "Con I_d = 0 la corriente es la mínima para ese par: máximo par por amperio. I_d negativa solo para debilitar el flujo a alta velocidad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: máximo par por amperio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de imanes da un par (en p.u.) igual a su I<sub>q</sub>. Coloca el vector de corriente, en pasos de 0,1, para dar un par de 0,8 con la menor corriente posible.</p>
                <p className="nb-caption">Arrastra la punta del vector de corriente.</p>
                <p className="nb-caption">{`Id ${es(state.id, 1)} · Iq ${es(state.iq, 1)} · par ${es(state.iq, 1)} · corriente ${plainRelation(Math.hypot(state.id, state.iq), 2)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: vector de corriente en el plano d–q">
                  <Plane>
                    <line x1={dq(-1, V56.target).x} x2={dq(1, V56.target).x} y1={dq(0, V56.target).y} y2={dq(0, V56.target).y} stroke={C.tangent} strokeDasharray="6 4" />
                    <text x={dq(1, V56.target).x} y={dq(0, V56.target).y - 6} fontSize={11} fill={C.tangent} textAnchor="end">M = 0,8</text>
                    <Arrow x1={O.x} y1={O.y} x2={tip.x} y2={tip.y} color={solved ? C.tangent : C.secant} />
                    <DraggablePoint
                      x={tip.x}
                      y={tip.y}
                      label={`vector de corriente: Id ${es(state.id, 1)}, Iq ${es(state.iq, 1)}`}
                      color={solved ? C.tangent : C.secant}
                      step={V56.step * S}
                      onMove={(mx, my) => {
                        const id = snap((mx - O.x) / S, V56.dMin, V56.dMax);
                        const iq = snap((O.y - my) / S, V56.qMin, V56.qMax);
                        setState((s) => (s.id === id && s.iq === iq ? s : { id, iq, checked: false }));
                      }}
                    />
                  </Plane>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
