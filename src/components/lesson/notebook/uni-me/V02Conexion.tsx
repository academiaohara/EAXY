"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Toggle } from "./dibujo";
import { Axes, curvePath, gn, gx, gy, type Graph } from "./motor";
import { LEVEL5, SLIP_N, V52, baseFreq, checkV2, fanTorque, field, flux, uf, v52Current, v52Speed, type Conn } from "./motores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 2. Variador con estrella o triángulo y cargas de par cuadrático. */

type State = { conn: Conn; f: number; checked: boolean };
const INITIAL: State = { conn: "Y", f: 50, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const conn = s.conn === "D" ? "D" : "Y";
  return typeof s.f === "number" && s.f >= V52.min && s.f <= V52.max ? { conn, f: s.f, checked: s.checked === true } : { ...INITIAL, conn };
};
const snap = (f: number) => Math.round(Math.max(V52.min, Math.min(V52.max, f)) / V52.step) * V52.step;

const G: Graph = { x0: 50, x1: 430, y0: 260, y1: 60, nMin: 0, nMax: 3000, mMax: 1.6 };
const outVolt = (f: number, c: Conn) => Math.min(400, (c === "Y" ? 8 : 4.6) * f);
const NAME: Record<Conn, string> = { Y: "estrella", D: "triángulo" };

/** Recta del motor con su flujo, desde M = 1,6 hasta el sincronismo. */
function MotorLine({ f, c, color }: { f: number; c: Conn; color: string }) {
  const phi = flux(f, c);
  const n1 = field(f);
  const nTop = Math.max(0, n1 - (G.mMax * SLIP_N) / (phi * phi));
  return <line x1={gx(G, nTop)} y1={gy(G, uf(nTop, f, phi))} x2={gx(G, n1)} y2={G.y0} stroke={color} strokeWidth={3} />;
}

function Ticks() {
  return (
    <>
      {[1000, 2000, 3000].map((n) => (
        <text key={n} x={gx(G, n)} y={G.y0 + 18} fontSize={11} fill={C.muted} textAnchor="middle">{n}</text>
      ))}
    </>
  );
}

export default function V02Conexion() {
  const [state, setState] = useNotebookState("me5-02", INITIAL, validate);
  const result = state.checked ? checkV2(state.conn, state.f) : null;
  const solved = result?.ok === true;
  const n = v52Speed(state.f, state.conn);

  const pages: NotebookPage[] = [
    { title: "Estrella o triángulo detrás del variador", beats: 2 },
    { title: "Cargas de par cuadrático", beats: 2 },
    { title: "Cómo se calcula: ventiladores con variador" },
    { title: "Reto: el ventilador a 2 325 r/min", done: solved },
  ];

  return (
    <Notebook lessonId="me5-02" title="Variador, conexión y ventiladores" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuánta tensión pide cada bobina">Estrella o triángulo detrás del variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor de 230/400 V pide 230 V por bobina a 50 Hz. Con un variador que da 400 V de línea, en estrella mantiene el flujo hasta 50 Hz; por encima ya no puede subir la tensión y el flujo baja: <strong>debilitamiento de campo</strong>.</p>
                    <Formula tex={String.raw`\Phi \propto \frac{U}{f}:\quad f > f_{base} \;\Rightarrow\; \Phi = \Phi_n\,\frac{f_{base}}{f}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En triángulo cada bobina recibe la tensión de línea. A 50 Hz el variador da 230 V, y llega a sus 400 V a unos 87 Hz: hasta ahí el flujo es el nominal y el motor da su par nominal a más velocidad.</p>
                    <Formula tex={String.raw`f_{base} = 50\cdot\frac{400}{230} \approx 87\ \text{Hz},\qquad P = \sqrt3\,P_n`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tensión del variador frente a la frecuencia en estrella y en triángulo">
                    <line x1={50} x2={440} y1={260} y2={260} stroke={C.muted} />
                    <line x1={50} x2={50} y1={260} y2={40} stroke={C.muted} />
                    <text x={440} y={290} fontSize={12} fill={C.muted} textAnchor="end">f (Hz)</text>
                    <text x={44} y={46} fontSize={12} fill={C.muted} textAnchor="end">U</text>
                    {[50, 87].map((f) => (
                      <text key={f} x={50 + f * 3.6} y={276} fontSize={11} fill={C.muted} textAnchor="middle">{f}</text>
                    ))}
                    <line x1={50} x2={420} y1={260 - 400 * 0.5} y2={260 - 400 * 0.5} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={56} y={52} fontSize={11} fill={C.muted}>400 V</text>
                    <polyline points={`50,260 ${50 + 50 * 3.6},60 420,60`} fill="none" stroke={C.curve} strokeWidth={3} />
                    <text x={50 + 50 * 3.6 + 8} y={80} fontSize={12} fill={C.curve}>estrella</text>
                    {beat >= 1 && <polyline points={`50,260 ${50 + 87 * 3.6},60 420,60`} fill="none" stroke={C.tangent} strokeWidth={3} strokeDasharray="7 4" />}
                    {beat >= 1 && <text x={50 + 87 * 3.6 - 30} y={150} fontSize={12} fill={C.tangent} textAnchor="end">triángulo</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · bombas y ventiladores">Cargas de par cuadrático</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un ventilador o una bomba centrífuga piden un par que crece con el cuadrado de la velocidad, y una potencia con el cubo. Bajar un poco la velocidad ahorra mucha energía.</p>
                    <Formula tex={String.raw`M \propto n^2,\qquad P \propto n^3`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El punto de trabajo es el corte de la parábola con la recta del motor. Con el variador la recta se desplaza y el punto sube o baja por la parábola.</p>
                    <Note tone="purple">Sin variador, un motor Dahlander da dos velocidades: al cambiar la conexión del devanado el número de polos pasa a la mitad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábola de un ventilador y rectas del motor">
                    <Axes g={G} yLabel="M/Mn">
                      <Ticks />
                      <path d={curvePath(G, fanTorque, 0, 2900)} fill="none" stroke={C.derivative} strokeWidth={2.6} />
                      <text x={gx(G, 2600)} y={gy(G, 1.45)} fontSize={12} fill={C.derivative}>ventilador</text>
                      {beat >= 1 && [40, 60].map((f) => <MotorLine key={f} f={f} c="D" color={C.curve} />)}
                      {beat >= 1 && [40, 60].map((f) => <circle key={f} cx={gx(G, v52Speed(f, "D"))} cy={gy(G, fanTorque(v52Speed(f, "D")))} r={5} fill={C.ink} />)}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: ventiladores con variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: un punto de trabajo del ventilador o la bomba (velocidad y potencia) y la nueva velocidad. Se piden el par, la potencia y la frecuencia; y la conexión del motor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-02-calculo"
                  steps={[
                    { tex: String.raw`\frac{M'}{M} = \left(\frac{n'}{n}\right)^2,\quad \frac{P'}{P} = \left(\frac{n'}{n}\right)^3`, reason: "Carga de par cuadrático: el par va con el cuadrado de la velocidad y la potencia con el cubo." },
                    { tex: String.raw`f' \approx f\,\frac{n'}{n}`, reason: "Con deslizamiento pequeño, la frecuencia baja casi en la misma proporción que la velocidad." },
                    { tex: String.raw`f_{base} = f_n\,\frac{U_{var}}{U_{bob}}`, reason: "Si cada bobina del motor recibe menos tensión de la que da el variador (triángulo de 230 V con 400 V), el flujo nominal se mantiene hasta esa frecuencia, unos 87 Hz." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el ventilador a 2 325 r/min</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos, 230/400 V, da su par nominal a 1 425 r/min. Su variador da como mucho 400 V. Tiene que mover un ventilador que pide el par nominal a 2 325 r/min, con flujo y corriente nominales. Escoge la conexión y la frecuencia.</p>
                <p className="nb-caption">Pulsa el selector de conexión y arrastra la recta del motor por su corte con el eje.</p>
                <p className="nb-caption">{`${NAME[state.conn]} · ${es(state.f, 0)} Hz · ${es(outVolt(state.f, state.conn), 0)} V · flujo ${es(flux(state.f, state.conn) * 100, 0)} % · ${es(n, 0)} r/min · corriente ${es(v52Current(state.f, state.conn), 2)}·In`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: motor con variador y ventilador">
                  <Axes g={G} yLabel="M/Mn">
                    <Ticks />
                    <path d={curvePath(G, fanTorque, 0, 2900)} fill="none" stroke={C.derivative} strokeWidth={2.6} />
                    <line x1={gx(G, V52.target)} x2={gx(G, V52.target)} y1={G.y0} y2={G.y1} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={gx(G, V52.target) - 4} y={G.y1 + 10} fontSize={11} fill={C.muted} textAnchor="end">2325</text>
                    {state.f > baseFreq(state.conn) && <text x={G.x0 + 6} y={G.y0 - 8} fontSize={12} fill={C.derivative}>flujo debilitado</text>}
                    <MotorLine f={state.f} c={state.conn} color={solved ? C.tangent : C.curve} />
                    <circle cx={gx(G, n)} cy={gy(G, fanTorque(n))} r={5} fill={C.ink} />
                    <DraggablePoint
                      x={gx(G, field(state.f))}
                      y={G.y0}
                      label={`frecuencia del variador: ${es(state.f, 0)} Hz`}
                      color={solved ? C.tangent : C.curve}
                      step={((30 * V52.step) / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
                      onMove={(mx) => {
                        const f = snap(gn(G, mx) / 30);
                        setState((s) => (s.f === f ? s : { ...s, f, checked: false }));
                      }}
                    />
                  </Axes>
                  <Toggle x={60} y={16} w={160} label={`conexión: ${NAME[state.conn]}`} on color={C.secant} onPress={() => setState((s) => ({ ...s, conn: s.conn === "Y" ? "D" : "Y", checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
