"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Bar, LEVEL } from "./dibujo";
import { T100, checkL5, efficiency, es, optimalLoad } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 5. Rendimiento. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= 0.1 && s.c <= 1.2 ? Math.round(s.c * 100) / 100 : 1;
  return { c, checked: s.checked === true };
};

/** Ejes de η(c): c de 0 a 1,2 en x; η de 95 % a 98,5 % en y. */
const X0 = 70;
const X1 = 450;
const Y0 = 40;
const Y1 = 230;
const cx = (c: number) => X0 + (c / 1.2) * (X1 - X0);
const ey = (eta: number) => Y1 - ((eta * 100 - 95) / 3.5) * (Y1 - Y0);

function Axes() {
  return (
    <g>
      <line x1={X0} y1={Y1} x2={X1} y2={Y1} stroke={C.muted} />
      <line x1={X0} y1={Y1} x2={X0} y2={Y0 - 10} stroke={C.muted} />
      {[0, 0.5, 1].map((c) => (
        <text key={c} x={cx(c)} y={Y1 + 16} textAnchor="middle" fontSize={11} fill={C.muted}>{es(c, 1)}</text>
      ))}
      {[96, 97, 98].map((p) => (
        <text key={p} x={X0 - 6} y={ey(p / 100) + 4} textAnchor="end" fontSize={11} fill={C.muted}>{`${p} %`}</text>
      ))}
      <text x={X1} y={Y1 + 30} textAnchor="end" fontSize={12} fill={C.muted}>índice de carga c</text>
      <text x={X0 + 6} y={Y0 - 14} fontSize={12} fill={C.muted}>η</text>
    </g>
  );
}

const curve = Array.from({ length: 111 }, (_, k) => {
  const c = 0.1 + k * 0.01;
  return `${k ? "L" : "M"}${cx(c)},${ey(efficiency(c))}`;
}).join(" ");

export default function L05Rendimiento() {
  const [state, setState] = useNotebookState("me1-05", INITIAL, validate);
  const result = state.checked ? checkL5(state.c) : null;
  const solved = result?.ok === true;
  const cu = state.c * state.c * T100.pcc;
  const copt = optimalLoad();

  const pages: NotebookPage[] = [
    { title: "Pérdidas fijas y variables", beats: 2 },
    { title: "Dónde está el máximo", beats: 2 },
    { title: "Cómo se calcula: rendimiento" },
    { title: "Reto: el punto de máximo rendimiento", done: solved },
  ];

  return (
    <Notebook lessonId="me1-05" title="Rendimiento" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos tipos de pérdidas">Pérdidas fijas y variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las pérdidas en el hierro dependen de la tensión, que es casi constante: son <strong>fijas</strong> e iguales a P₀, las del ensayo de vacío.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las del cobre dependen del cuadrado de la corriente: son <strong>variables</strong>, c²·P<sub>cc</sub>.</p>
                    <Formula tex={String.raw`\eta = \frac{c\,S_n\cos\varphi}{c\,S_n\cos\varphi + P_0 + c^2 P_{cc}}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pérdidas en el hierro constantes y en el cobre crecientes con la carga">
                    <line x1={X0} y1={260} x2={X1} y2={260} stroke={C.muted} />
                    <line x1={X0} y1={260} x2={X0} y2={40} stroke={C.muted} />
                    <text x={X1} y={290} textAnchor="end" fontSize={12} fill={C.muted}>índice de carga c</text>
                    <text x={X0 + 6} y={36} fontSize={12} fill={C.muted}>pérdidas (W)</text>
                    <line x1={X0} x2={X1} y1={260 - 400 * 0.09} y2={260 - 400 * 0.09} stroke={C.secant} strokeWidth={3} />
                    <text x={X1} y={260 - 400 * 0.09 - 8} textAnchor="end" fontSize={13} fill={C.secant}>hierro: P₀ = 400 W</text>
                    {beat >= 1 && (
                      <path
                        d={Array.from({ length: 61 }, (_, k) => {
                          const c = k * 0.02;
                          return `${k ? "L" : "M"}${cx(c)},${260 - c * c * 1500 * 0.09}`;
                        }).join(" ")}
                        fill="none"
                        stroke={C.curve}
                        strokeWidth={3}
                      />
                    )}
                    {beat >= 1 && (
                      <text x={cx(1) - 8} y={260 - 1500 * 0.09 - 8} textAnchor="end" fontSize={13} fill={C.curve}>cobre: c²·1 500 W</text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando las dos pérdidas se igualan">Dónde está el máximo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con poca carga, las pérdidas fijas pesan mucho. Con mucha carga, crecen las del cobre. Entre medias hay un máximo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Está donde las pérdidas variables igualan a las fijas:</p>
                    <Formula tex={String.raw`c_{opt}^2\,P_{cc} = P_0 \;\Rightarrow\; c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`} />
                    <Note tone="blue">No depende del factor de potencia: con cualquier cos φ el máximo cae en la misma carga.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de rendimiento con su máximo">
                    <Axes />
                    <path d={curve} fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && (
                      <g>
                        <line x1={cx(copt)} x2={cx(copt)} y1={ey(efficiency(copt))} y2={Y1} stroke={C.tangent} strokeDasharray="4 3" />
                        <circle cx={cx(copt)} cy={ey(efficiency(copt))} r={6} fill={C.tangent} />
                        <text x={cx(copt)} y={ey(efficiency(copt)) - 14} textAnchor="middle" fontSize={13} fill={C.tangent}>{`c ≈ ${es(copt, 2)}`}</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia nominal, pérdidas de vacío P₀ y de cortocircuito P_cc, carga y factor de potencia. Se pide el rendimiento, lo que absorbe de la red o el rendimiento máximo.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-05-calculo"
                  steps={[
                    { tex: String.raw`c = \frac{S}{S_n},\quad P_2 = c\,S_n\cos\varphi`, reason: "Índice de carga y potencia activa entregada." },
                    { tex: String.raw`P_{Cu} = c^2\,P_{cc}`, reason: "Las pérdidas en el cobre van con el cuadrado de la carga; las del hierro, P₀, son fijas." },
                    { tex: String.raw`P_1 = P_2 + P_0 + c^2 P_{cc},\quad \eta = \frac{P_2}{P_1}`, reason: "Lo que absorbe de la red es lo que entrega más las pérdidas." },
                    { tex: String.raw`c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`, reason: "El rendimiento es máximo cuando el cobre pierde lo mismo que el hierro." },
                    { tex: String.raw`\eta_{\max} = \frac{c_{opt}\,S_n\cos\varphi}{c_{opt}\,S_n\cos\varphi + 2P_0}`, reason: "En ese punto las pérdidas totales son el doble de las de vacío." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el punto de máximo rendimiento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lleva el transformador de 100 kVA a la carga con la que rinde más. Solo ves sus dos pérdidas: la curva aparece cuando aciertes.</p>
                <p className="nb-caption">Arrastra el punto de la carga sobre el eje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: carga del transformador y sus pérdidas">
                  <Axes />
                  {solved && <path d={curve} fill="none" stroke={C.tangent} strokeWidth={3} />}
                  <line x1={cx(state.c)} x2={cx(state.c)} y1={Y0} y2={Y1} stroke={C.point} strokeDasharray="4 3" />
                  <text x={cx(state.c)} y={Y0 - 4} textAnchor="middle" fontSize={13} fill={C.point}>{`η ≈ ${es(efficiency(state.c) * 100, 2)} %`}</text>
                  <Bar x={150} y={262} w={170} value={T100.p0} max={2200} color={C.secant} label="hierro" text="400 W" />
                  <Bar x={150} y={290} w={170} value={cu} max={2200} color={C.curve} label="cobre" text={`${es(cu, 0)} W`} />
                  <DraggablePoint
                    x={cx(state.c)}
                    y={Y1}
                    label={`índice de carga: ${es(state.c, 2)}`}
                    color={C.point}
                    step={(X1 - X0) / 120}
                    onMove={(mx) => {
                      const c = Math.max(0.1, Math.min(1.2, Math.round(((mx - X0) / (X1 - X0)) * 120) / 100));
                      setState((s) => (s.c === c ? s : { c, checked: false }));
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
