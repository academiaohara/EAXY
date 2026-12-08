"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { LEVEL2, PLine, Phasors, at, type Frame } from "./fasores";
import { L24, checkS4, l24Ey, l24Reactive, l24X, terminal } from "./sincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 2 · 4. Generador conectado a través de un transformador y una línea. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1.4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= L24.min && s.ex <= L24.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(L24.min, Math.min(L24.max, v)) / L24.step) * L24.step * 100) / 100;

const F: Frame = { ox: 40, oy: 260, s: 150 };
const K = L24.xe / l24X;

/** Punta de la tensión en bornes: está sobre jX·I, a X_ext/X del extremo de U. */
const bornes = (ex: number, ey: number) => ({ ex: 1 + K * (ex - 1), ey: K * ey });

/** Arco de radio r (p.u.) alrededor del origen, en el primer cuadrante cercano al eje. */
function Arc({ r, label }: { r: number; label: string }) {
  const R = r * F.s;
  const a0 = (-5 * Math.PI) / 180;
  const a1 = (35 * Math.PI) / 180;
  const p = (a: number) => `${q(F.ox + R * Math.cos(a))},${q(F.oy - R * Math.sin(a))}`;
  return (
    <g>
      <path d={`M${p(a0)} A${q(R)},${q(R)} 0 0 0 ${p(a1)}`} fill="none" stroke={C.tangent} strokeDasharray="5 4" strokeWidth={1.6} />
      <text x={q(F.ox + R * Math.cos(a1)) - 6} y={q(F.oy - R * Math.sin(a1)) - 6} fontSize={12} fill={C.tangent} textAnchor="end">{label}</text>
    </g>
  );
}

export default function G04Linea() {
  const [state, setState] = useNotebookState("me2-04", INITIAL, validate);
  const result = state.checked ? checkS4(state.ex) : null;
  const solved = result?.ok === true;
  const tip = at(F, state.ex, l24Ey);
  const b = bornes(state.ex, l24Ey);
  const bp = at(F, b.ex, b.ey);
  const { ub } = terminal(state.ex);
  const { qNet, qTerm } = l24Reactive(state.ex);

  const pages: NotebookPage[] = [
    { title: "Lo que hay entre el generador y la red", beats: 2 },
    { title: "La reactiva que se queda por el camino", beats: 2 },
    { title: "Cómo se calcula: tensión y reactiva en bornes" },
    { title: "Reto: 1,05 p.u. en bornes", done: solved },
  ];

  return (
    <Notebook lessonId="me2-04" title="Generador, transformador y línea" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · más reactancia en serie">Lo que hay entre el generador y la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El transformador elevador y la línea son, sobre todo, reactancias en serie. Se suman a la síncrona: X = X<sub>s</sub> + X<sub>ext</sub>.</p>
                    <Formula tex={String.raw`P = \frac{E_0\,U_{red}}{X_s + X_{ext}}\,\sin\delta`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La tensión en bornes del generador está entre las dos: su punta cae sobre la caída jX·I, a la fracción X<sub>ext</sub>/X desde U.</p>
                    <Formula tex={String.raw`\vec U_b = \vec U_{red} + jX_{ext}\,\vec I`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama con la tensión de red, la de bornes y E₀">
                    <Phasors f={F} e={{ ex: 1.4, ey: l24Ey }} />
                    {beat >= 1 && <circle cx={at(F, bornes(1.4, l24Ey).ex, bornes(1.4, l24Ey).ey).x} cy={at(F, bornes(1.4, l24Ey).ex, bornes(1.4, l24Ey).ey).y} r={6} fill={C.secant} />}
                    {beat >= 1 && (
                      <text x={at(F, bornes(1.4, l24Ey).ex, bornes(1.4, l24Ey).ey).x + 10} y={at(F, bornes(1.4, l24Ey).ex, bornes(1.4, l24Ey).ey).y + 4} fontSize={13} fill={C.secant}>
                        U<tspan baselineShift="sub" fontSize={10}>b</tspan>
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · las reactancias consumen reactiva">La reactiva que se queda por el camino</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La activa llega entera a la red (sin resistencias). La reactiva no: la reactancia exterior consume X<sub>ext</sub>·I².</p>
                    <Formula tex={String.raw`Q_b = Q_{red} + X_{ext}\,I^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso el factor de potencia en bornes del generador es peor que el que ve la red, y la tensión en bornes sube por encima de la de red cuando se cede reactiva.</p>
                    <Note tone="blue">Una red de potencia de cortocircuito finita se trata igual: su reactancia equivalente es X = U²/S<sub>cc</sub>.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reactiva cedida por el generador, consumida en la línea y recibida por la red">
                    <rect x={60} y={120} width={110} height={70} rx={10} fill={`${C.ink}0d`} stroke={C.ink} />
                    <text x={115} y={160} textAnchor="middle" fontSize={13} fill={C.ink}>generador</text>
                    <rect x={300} y={120} width={110} height={70} rx={10} fill={`${C.point}18`} stroke={C.point} />
                    <text x={355} y={160} textAnchor="middle" fontSize={13} fill={C.point}>red</text>
                    <line x1={170} x2={300} y1={155} y2={155} stroke={C.muted} strokeWidth={3} />
                    <text x={235} y={145} textAnchor="middle" fontSize={12} fill={C.muted}>X<tspan baselineShift="sub" fontSize={9}>ext</tspan></text>
                    <text x={180} y={100} fontSize={13} fill={C.secant}>Q<tspan baselineShift="sub" fontSize={10}>b</tspan> ≈ 0,466</text>
                    {beat >= 1 && <text x={300} y={100} fontSize={13} fill={C.secant}>Q<tspan baselineShift="sub" fontSize={10}>red</tspan> ≈ 0,387</text>}
                    {beat >= 1 && <text x={235} y={220} textAnchor="middle" fontSize={13} fill={C.derivative}>la línea se queda ≈ 0,079</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: tensión y reactiva en bornes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y factor de potencia medidos en la red, reactancia del transformador o la línea y reactancia síncrona. Se piden la tensión y la reactiva en bornes y E₀.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-04-calculo"
                  steps={[
                    { tex: String.raw`\vec I = \frac{P - jQ}{U_{red}}`, reason: "Corriente a partir de lo que se mide en la red, con la red como referencia (Q positiva si la red la recibe)." },
                    { tex: String.raw`\vec U_b = \vec U_{red} + jX_t\,\vec I`, reason: "Tensión en bornes: la de la red más la caída en el transformador o la línea." },
                    { tex: String.raw`Q_b = Q_{red} + X_t\,I^2`, reason: "La reactiva en bornes incluye la que consume la reactancia del camino." },
                    { tex: String.raw`\vec E_0 = \vec U_{red} + j\,(X_s + X_t)\,\vec I`, reason: "Desde la red se suman todas las reactancias en serie." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 1,05 p.u. en bornes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un generador de X<sub>s</sub> = 1,25 p.u. entrega P = 0,8 a una red de 1 p.u. a través de un transformador y una línea que suman 0,25 p.u. Ajusta la excitación para que en sus bornes haya 1,05 p.u.</p>
                <p className="nb-caption">Arrastra la punta de E₀. El punto naranja es la tensión en bornes.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación para una tensión en bornes">
                  <PLine f={F} ey={l24Ey} label="P = 0,8" />
                  <Arc r={L24.target} label="1,05 p.u." />
                  <Phasors f={F} e={{ ex: state.ex, ey: l24Ey }} />
                  <line x1={F.ox} y1={F.oy} x2={bp.x} y2={bp.y} stroke={C.secant} strokeWidth={1.4} strokeDasharray="3 3" />
                  <circle cx={bp.x} cy={bp.y} r={6} fill={C.secant} />
                  <text x={300} y={238} fontSize={13} fill={solved ? C.tangent : C.secant}>{`bornes: ${plainRelation(ub, 3)} p.u.`}</text>
                  <text x={300} y={262} fontSize={13} fill={C.ink}>{`Q en bornes ${plainRelation(qTerm, 3)}`}</text>
                  <text x={300} y={286} fontSize={13} fill={C.ink}>{`Q a la red ${plainRelation(qNet, 3)}`}</text>
                  <DraggablePoint
                    x={tip.x}
                    y={tip.y}
                    label={`excitación, E0 en x = ${es(state.ex)}`}
                    color={C.ink}
                    step={L24.step * F.s}
                    onMove={(mx) => {
                      const ex = snap((mx - F.ox) / F.s);
                      setState((s) => (s.ex === ex ? s : { ex, checked: false }));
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
