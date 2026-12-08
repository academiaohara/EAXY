"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow, q } from "./dibujo";
import { LEVEL5, V54, checkV4, v54Fp, v54Q1, v54Qmax } from "./motores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 4. Corregir el factor de potencia de una instalación con un motor síncrono. */

type State = { q: number; checked: boolean };
const INITIAL: State = { q: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.q === "number" && s.q >= V54.min && s.q <= V54.max ? { q: s.q, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.max(V54.min, Math.min(V54.max, v)) / V54.step) * V54.step;

/** Triángulo de potencias: P hacia la derecha, Q inductiva hacia arriba; 0,36 px por kW. */
const S = 0.36;
const O = { x: 50, y: 290 };
const pt = (p: number, qv: number) => ({ x: q(O.x + p * S), y: q(O.y - qv * S) });
const A = pt(V54.p1, v54Q1);

export default function V04FactorPotencia() {
  const [state, setState] = useNotebookState("me5-04", INITIAL, validate);
  const result = state.checked ? checkV4(state.q) : null;
  const solved = result?.ok === true;
  const end = pt(V54.p1 + V54.p2, v54Q1 - state.q);
  const over = Math.hypot(V54.p2, state.q) > V54.s2 + 1e-9;

  const pages: NotebookPage[] = [
    { title: "Una instalación inductiva", beats: 2 },
    { title: "El motor síncrono como compensador", beats: 2 },
    { title: "Cómo se calcula: compensar con un motor síncrono" },
    { title: "Reto: el mejor factor de potencia", done: solved },
  ];

  return (
    <Notebook lessonId="me5-04" title="Corregir el factor de potencia" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que cuesta la reactiva">Una instalación inductiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los motores de inducción absorben reactiva para magnetizarse. La instalación pide más corriente que la que necesitaría para su potencia activa.</p>
                    <Formula tex={String.raw`S = \sqrt{P^2 + Q^2},\qquad \cos\varphi = \frac{P}{S}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esa corriente de más calienta cables y transformadores, y la compañía la penaliza. Se compensa con algo que ceda reactiva cerca de las cargas: condensadores o un motor síncrono sobreexcitado.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo de potencias de la instalación">
                    <Arrow x1={O.x} y1={O.y} x2={A.x} y2={O.y} color={C.point} />
                    <text x={(O.x + A.x) / 2} y={O.y - 8} fontSize={13} fill={C.point} textAnchor="middle">P</text>
                    <Arrow x1={A.x} y1={O.y} x2={A.x} y2={A.y} color={C.derivative} />
                    <text x={A.x + 8} y={(O.y + A.y) / 2} fontSize={13} fill={C.derivative}>Q</text>
                    <Arrow x1={O.x} y1={O.y} x2={A.x} y2={A.y} color={C.ink} />
                    <text x={(O.x + A.x) / 2 - 12} y={(O.y + A.y) / 2 - 6} fontSize={13} fill={C.ink} textAnchor="end">S</text>
                    {beat >= 1 && <Arrow x1={A.x} y1={A.y} x2={A.x} y2={q(A.y + 120)} color={C.tangent} dashed />}
                    {beat >= 1 && <text x={A.x + 8} y={A.y + 70} fontSize={12} fill={C.tangent}>lo que cede el compensador</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · trabajar y compensar a la vez">El motor síncrono como compensador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor síncrono que mueve su carga puede, además, ceder reactiva si se sobreexcita. Al subir E₀ la reactiva cedida crece y el factor de potencia de toda la instalación mejora.</p>
                    <Formula tex={String.raw`Q_{total} = Q_{inst} - Q_{motor}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El límite lo pone su placa: la potencia aparente del motor no puede pasar de la nominal. Cuanta más activa mueve, menos reactiva puede dar.</p>
                    <Formula tex={String.raw`Q_{motor,\max} = \sqrt{S_n^2 - P_{motor}^2}`} />
                    <Note tone="blue">Sin carga en el eje solo cede reactiva: es un condensador síncrono, regulable con la excitación.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La reactiva del motor síncrono resta a la de la instalación">
                    <Arrow x1={O.x} y1={O.y} x2={A.x} y2={A.y} color={C.muted} />
                    <Arrow x1={A.x} y1={A.y} x2={pt(V54.p1 + V54.p2, v54Q1 - (beat >= 1 ? v54Qmax : 100)).x} y2={pt(V54.p1 + V54.p2, v54Q1 - (beat >= 1 ? v54Qmax : 100)).y} color={C.tangent} />
                    <Arrow x1={O.x} y1={O.y} x2={pt(V54.p1 + V54.p2, v54Q1 - (beat >= 1 ? v54Qmax : 100)).x} y2={pt(V54.p1 + V54.p2, v54Q1 - (beat >= 1 ? v54Qmax : 100)).y} color={C.ink} />
                    <text x={A.x - 10} y={A.y - 8} fontSize={12} fill={C.muted} textAnchor="end">instalación</text>
                    <text x={A.x + 40} y={A.y + 20} fontSize={12} fill={C.tangent}>motor síncrono</text>
                    <text x={(O.x + pt(V54.p1 + V54.p2, v54Q1 - (beat >= 1 ? v54Qmax : 100)).x) / 2 + 14} y={(O.y + pt(V54.p1 + V54.p2, v54Q1 - (beat >= 1 ? v54Qmax : 100)).y) / 2 + 16} fontSize={12} fill={C.ink}>total</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: compensar con un motor síncrono</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y factor de potencia de la instalación, potencia del motor síncrono y factor de potencia que se quiere. Se piden la reactiva del motor y su tamaño.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-04-calculo"
                  steps={[
                    { tex: String.raw`Q_{inst} = P_{inst}\,\tan\varphi_{inst}`, reason: "Reactiva que consume la instalación." },
                    { tex: String.raw`Q_{obj} = (P_{inst} + P_m)\,\tan\varphi_{obj}`, reason: "Reactiva que puede quedar con el factor de potencia objetivo; cero si es 1." },
                    { tex: String.raw`Q_m = Q_{inst} - Q_{obj}`, reason: "Lo que tiene que ceder el motor síncrono sobreexcitado." },
                    { tex: String.raw`S_m = \sqrt{P_m^2 + Q_m^2},\quad \cos\varphi_m = \frac{P_m}{S_m}`, reason: "Potencia aparente del motor y su factor de potencia, capacitivo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el mejor factor de potencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una instalación consume 600 kW con fp 0,75 inductivo. Se le añade un motor síncrono de 250 kVA que absorbe 150 kW. Ajusta su excitación, en pasos de 10 kvar, para dejar el mejor factor de potencia posible sin sobrecargar el motor.</p>
                <p className="nb-caption">Arrastra arriba o abajo la punta de la flecha del motor.</p>
                <p className="nb-caption">{`motor: ${state.q >= 0 ? "cede" : "absorbe"} ${es(Math.abs(state.q), 0)} kvar · ${es(Math.hypot(V54.p2, state.q), 0)} kVA · fp total ${plainRelation(v54Fp(state.q), 3)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: triángulo de potencias con el motor síncrono">
                  <Arrow x1={O.x} y1={O.y} x2={A.x} y2={A.y} color={C.muted} />
                  <text x={A.x - 10} y={A.y - 8} fontSize={12} fill={C.muted} textAnchor="end">instalación</text>
                  <line x1={end.x} x2={end.x} y1={pt(0, v54Q1 + V54.max).y} y2={pt(0, v54Q1 - V54.max).y} stroke={C.muted} strokeDasharray="3 4" />
                  {[v54Qmax, -v54Qmax].map((m) => (
                    <line key={m} x1={end.x - 8} x2={end.x + 8} y1={pt(0, v54Q1 - m).y} y2={pt(0, v54Q1 - m).y} stroke={C.derivative} strokeWidth={2.4} />
                  ))}
                  <text x={end.x + 12} y={pt(0, v54Q1 - v54Qmax).y + 4} fontSize={11} fill={C.derivative}>límite del motor</text>
                  <Arrow x1={A.x} y1={A.y} x2={end.x} y2={end.y} color={over ? C.derivative : C.tangent} />
                  <Arrow x1={O.x} y1={O.y} x2={end.x} y2={end.y} color={C.ink} />
                  <text x={(O.x + end.x) / 2 + 14} y={(O.y + end.y) / 2 + 16} fontSize={12} fill={C.ink}>total</text>
                  <DraggablePoint
                    x={end.x}
                    y={end.y}
                    label={`reactiva del motor: ${es(state.q, 0)} kvar`}
                    color={solved ? C.tangent : C.secant}
                    step={V54.step * S}
                    onMove={(_, my) => {
                      const qv = snap(v54Q1 - (O.y - my) / S);
                      setState((s) => (s.q === qv ? s : { q: qv, checked: false }));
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
