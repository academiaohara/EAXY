"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4, PQAxes, pq, pqArc, type PQFrame } from "./capacidad";
import { W41, armatureQ, checkW1, excitation, fieldQ, w41Emax } from "./generadores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 1. Diagrama de capacidad: límites del inducido y del inductor. */

type State = { q: number; checked: boolean };
const INITIAL: State = { q: 0.2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.q === "number" && s.q >= W41.min && s.q <= W41.max ? { q: s.q, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(W41.min, Math.min(W41.max, v)) / W41.step) * W41.step * 100) / 100 || 0;

const F: PQFrame = { ox: 190, oy: 270, s: 150 };
const RATED = { q: Math.sqrt(1 - W41.fp ** 2), p: W41.fp };

function Chart({ beat = 2 }: { beat?: number }) {
  const r = pq(F, RATED.q, RATED.p);
  return (
    <g>
      <PQAxes f={F} qMin={-0.9} qMax={1.1} pMax={1.1} />
      <path d={pqArc(F, 0, 1, 1.05)} fill="none" stroke={C.curve} strokeWidth={2.6} />
      <path d={pqArc(F, 0, 1, 1.05, 40, -1)} fill="none" stroke={C.curve} strokeWidth={2.6} />
      <text x={pq(F, -0.72, 0.72).x - 8} y={pq(F, -0.72, 0.72).y - 6} fontSize={12} fill={C.curve} textAnchor="end">inducido</text>
      {beat >= 1 && <path d={pqArc(F, -1 / W41.xs, w41Emax / W41.xs, 1.05)} fill="none" stroke={C.derivative} strokeWidth={2.6} />}
      {beat >= 1 && <text x={pq(F, 0.5, 0.25).x + 30} y={pq(F, 0.5, 0.25).y + 4} fontSize={12} fill={C.derivative}>inductor</text>}
      {beat >= 2 && <circle cx={r.x} cy={r.y} r={6} fill={C.ink} />}
      {beat >= 2 && <text x={r.x + 10} y={r.y - 8} fontSize={12} fill={C.ink}>punto nominal</text>}
    </g>
  );
}

export default function W01Capacidad() {
  const [state, setState] = useNotebookState("me4-01", INITIAL, validate);
  const result = state.checked ? checkW1(state.q) : null;
  const solved = result?.ok === true;
  const pt = pq(F, state.q, W41.p);
  const e = excitation(W41.p, state.q, W41.xs);
  const over = state.q > fieldQ(W41.p) + 1e-9 || state.q > armatureQ(W41.p) + 1e-9;

  const pages: NotebookPage[] = [
    { title: "Dos límites que se calientan", beats: 3 },
    { title: "Dónde manda cada uno", beats: 2 },
    { title: "Cómo se calcula: Q máxima con los dos límites" },
    { title: "Reto: toda la reactiva posible", done: solved },
  ];

  return (
    <Notebook lessonId="me4-01" title="Diagrama de capacidad" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuánto puede dar el generador">Dos límites que se calientan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el plano P–Q, cada punto es una forma de trabajar. El estátor (inducido) no puede pasar de su corriente nominal: como la tensión es fija, |S| ≤ S<sub>n</sub>, una circunferencia centrada en el origen.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rotor (inductor) no puede pasar de su corriente de excitación nominal: E₀ ≤ E₀<sub>máx</sub>. Es otra circunferencia, centrada en Q = −U²/X<sub>s</sub> y de radio E₀<sub>máx</sub>·U/X<sub>s</sub>.</p>
                    <Formula tex={String.raw`P^2 + \left(Q + \frac{U^2}{X_s}\right)^2 = \left(\frac{E_0\,U}{X_s}\right)^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>E₀<sub>máx</sub> sale del punto nominal de la placa: S<sub>n</sub> con su factor de potencia. Las dos circunferencias se cortan justo ahí.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama P–Q con los límites del inducido y del inductor">
                    <Chart beat={beat} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · leer el diagrama">Dónde manda cada uno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con poca potencia activa y mucha reactiva cedida (por encima del factor de potencia nominal en Q), el límite es el <strong>inductor</strong>: hace falta demasiada excitación.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con mucha potencia activa, el límite es el <strong>inducido</strong>. Con Q negativa (subexcitado) aparece además el límite de estabilidad: E₀ pequeña y δ cerca de 90°.</p>
                    <Note tone="blue">La Q máxima para una P dada es la menor de las que permiten los dos círculos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Zonas del diagrama donde manda cada límite">
                    <Chart />
                    <line x1={F.ox} y1={F.oy} x2={pq(F, RATED.q, RATED.p).x} y2={pq(F, RATED.q, RATED.p).y} stroke={C.muted} strokeDasharray="4 4" />
                    {beat >= 1 && <text x={pq(F, -0.85, 0.9).x} y={pq(F, -0.85, 0.9).y} fontSize={12} fill={C.muted}>estabilidad</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: Q máxima con los dos límites</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: reactancia síncrona, potencia y factor de potencia nominales y tensión de red. Se pide la reactiva máxima que puede ceder con una potencia activa dada.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-01-calculo"
                  steps={[
                    { tex: String.raw`E_{0,\max} = \left|U + jX_s\,(\cos\varphi_n - j\sin\varphi_n)\right|`, reason: "La excitación máxima es la del punto nominal: corriente 1 con su factor de potencia nominal." },
                    { tex: String.raw`\text{inducido: } P^2 + Q^2 \le S_n^2`, reason: "Límite del estátor: circunferencia de centro el origen y radio la potencia nominal." },
                    { tex: String.raw`\text{inductor: } P^2 + \left(Q + \frac{U^2}{X_s}\right)^2 \le \left(\frac{E_{0,\max}\,U}{X_s}\right)^2`, reason: "Límite del rotor: circunferencia de centro −U²/X_s en el eje de reactiva y radio E₀máx·U/X_s." },
                    { tex: String.raw`Q_{\max} = \min\left(\sqrt{S_n^2 - P^2},\ \sqrt{r^2 - P^2} - \frac{U^2}{X_s}\right)`, reason: "Para cada P manda el límite más restrictivo: con poca P suele ser el inductor; cerca de la nominal, el inducido." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: toda la reactiva posible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El generador del ejemplo (X<sub>s</sub> = 1,2 p.u., placa de 1 p.u. con fp 0,85) da P = 0,6. La red pide toda la reactiva que pueda ceder sin sobrecargar nada.</p>
                <p className="nb-caption">Arrastra el punto de trabajo sobre la recta de P = 0,6.</p>
                <p className="nb-caption">{`Q = ${es(state.q)} · E₀ ${plainRelation(e, 3)} (máx. ${es(w41Emax, 3)}) · S ${plainRelation(Math.hypot(W41.p, state.q), 3)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto de trabajo en el diagrama de capacidad">
                  <Chart />
                  <line x1={pq(F, -0.9, W41.p).x} x2={pq(F, 1.1, W41.p).x} y1={pt.y} y2={pt.y} stroke={C.tangent} strokeDasharray="5 4" />
                  <text x={pq(F, -0.6, W41.p).x} y={pt.y + 18} fontSize={12} fill={C.tangent}>P = 0,6</text>
                  <DraggablePoint
                    x={pt.x}
                    y={pt.y}
                    label={`punto de trabajo, Q = ${es(state.q)}`}
                    color={over ? C.derivative : solved ? C.tangent : C.point}
                    step={W41.step * F.s}
                    onMove={(mx) => {
                      const qv = snap((mx - F.ox) / F.s);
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
