"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Axes, LEVEL3, curvePath, gn, gx, gy, type Graph } from "./motor";
import { M34, checkM4, linearTorque, torque } from "./asincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 3 · 4. Característica lineal y cambio de tensión. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1480, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= M34.min && s.n <= M34.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};
const snap = (n: number) => Math.round(Math.max(M34.min, Math.min(M34.max, n)) / M34.step) * M34.step;

/** Marco de la zona de trabajo: par relativo al nominal. */
const G: Graph = { x0: 50, x1: 430, y0: 270, y1: 40, nMin: 1350, nMax: 1500, mMax: 2 };
/** Marco de toda la curva, para comparar con la recta. */
const W: Graph = { x0: 50, x1: 430, y0: 270, y1: 40, nMin: 1000, nMax: 1500, mMax: 2.2 };
const MREF = torque(1440);

function Label({ x, y, k, color }: { x: number; y: number; k: string; color: string }) {
  return (
    <text x={x} y={y} fontSize={12} fill={color}>
      U = {k}·U<tspan baselineShift="sub" fontSize={9}>n</tspan>
    </text>
  );
}

export default function M04Lineal() {
  const [state, setState] = useNotebookState("me3-04", INITIAL, validate);
  const result = state.checked ? checkM4(state.n) : null;
  const solved = result?.ok === true;
  const m = linearTorque(state.n, M34.k);

  const pages: NotebookPage[] = [
    { title: "Cerca del sincronismo, una recta", beats: 2 },
    { title: "Si baja la tensión", beats: 2 },
    { title: "Cómo se calcula: velocidad con otra carga u otra tensión" },
    { title: "Reto: la tensión cae al 80 %", done: solved },
  ];

  return (
    <Notebook lessonId="me3-04" title="Característica lineal y tensión" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la aproximación de los problemas">Cerca del sincronismo, una recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con deslizamientos pequeños, R′<sub>2</sub>/s es mucho mayor que el resto del circuito y la fórmula del par se simplifica: el par es proporcional al deslizamiento.</p>
                    <Formula tex={String.raw`M \approx k\,U^2\,s \quad\Rightarrow\quad \frac{M}{M_n} = \frac{s}{s_n}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La corriente que va al rotor también crece casi en proporción a s. Con la placa basta para saber velocidad y corriente con otra carga.</p>
                    <Note tone="purple">Vale entre el vacío y algo más que la carga nominal; lejos de ahí hay que usar el circuito completo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva del motor y su recta cerca del sincronismo">
                    <Axes g={W} yLabel="M/Mn" />
                    <path d={curvePath(W, (n) => torque(n) / MREF, 1000, 1499.5)} fill="none" stroke={C.curve} strokeWidth={3} />
                     <path d={curvePath(W, (n) => (1500 - n) / 60, 1400, 1500, 4)} fill="none" stroke={C.secant} strokeWidth={2.4} strokeDasharray="6 4" />
                    <text x={gx(W, 1400)} y={gy(W, 1.75)} fontSize={12} fill={C.secant} textAnchor="end">recta</text>
                    {beat >= 1 && <circle cx={gx(W, 1440)} cy={gy(W, 1)} r={6} fill={C.tangent} />}
                    {beat >= 1 && <text x={gx(W, 1440) + 10} y={gy(W, 1) + 4} fontSize={12} fill={C.tangent}>punto nominal</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el par va con el cuadrado de la tensión">Si baja la tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A igual deslizamiento, el par cae con el cuadrado de la tensión: con el 90 % de tensión, el 81 % del par. La recta gira alrededor del sincronismo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El nuevo punto de trabajo depende de la carga. Con par constante (una cinta, un elevador) el deslizamiento crece como 1/U². Con un ventilador, el par pedido baja algo con la velocidad y el cambio es menor.</p>
                    <Note tone="red">Más deslizamiento es más corriente y más pérdidas en la jaula: una tensión baja calienta el motor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectas del motor con dos tensiones">
                    <Axes g={G} yLabel="M/Mn" />
                    <path d={curvePath(G, (n) => linearTorque(n, 1), 1404, 1500, 4)} fill="none" stroke={C.curve} strokeWidth={3} />
                    <Label x={gx(G, 1412) + 10} y={gy(G, linearTorque(1412, 1))} k="1" color={C.curve} />
                    <path d={curvePath(G, (n) => linearTorque(n, 0.8), 1350, 1500, 4)} fill="none" stroke={C.point} strokeWidth={3} />
                    <Label x={gx(G, 1360) + 10} y={gy(G, linearTorque(1360, 0.8))} k="0,8" color={C.point} />
                    {beat >= 1 && <line x1={G.x0} x2={G.x1} y1={gy(G, 1)} y2={gy(G, 1)} stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />}
                    {beat >= 1 && <text x={G.x1} y={gy(G, 1) - 8} fontSize={12} fill={C.secant} textAnchor="end">carga de par constante</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: velocidad con otra carga u otra tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: un punto de funcionamiento (par y velocidad, por ejemplo el nominal) y la nueva carga o la nueva tensión. Se pide la nueva velocidad.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-04-calculo"
                  steps={[
                    { tex: String.raw`s_n = \frac{n_1 - n_n}{n_1}`, reason: "Deslizamiento del punto conocido." },
                    { tex: String.raw`\frac{s}{s_n} = \frac{M}{M_n}`, reason: "Cerca del sincronismo el par es proporcional al deslizamiento." },
                    { tex: String.raw`s' = s\,\frac{M'}{M}\left(\frac{U}{U'}\right)^2`, reason: "El par va con el cuadrado de la tensión: con menos tensión, el mismo par pide más deslizamiento." },
                    { tex: String.raw`n = n_1\,(1 - s)`, reason: "De vuelta a la velocidad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: la tensión cae al 80 %</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos da su par nominal a 1 452 r/min. Mueve una carga de par constante igual al nominal y la tensión de la red cae al 80 %. Lleva el motor a su nueva velocidad.</p>
                <p className="nb-caption">Arrastra el punto sobre la recta del 80 % de tensión.</p>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min el motor da el ${plainRelation(m * 100, 0)} % del par nominal.`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: recta del motor con el 80 % de tensión y la carga">
                  <Axes g={G} yLabel="M/Mn" />
                  <path d={curvePath(G, (n) => linearTorque(n, 1), 1404, 1500, 4)} fill="none" stroke={C.curve} strokeWidth={2} opacity={0.5} />
                  <Label x={gx(G, 1412) + 10} y={gy(G, linearTorque(1412, 1))} k="1" color={C.curve} />
                  <path d={curvePath(G, (n) => linearTorque(n, M34.k), 1350, 1500, 4)} fill="none" stroke={C.point} strokeWidth={3} />
                  <Label x={gx(G, 1360) + 10} y={gy(G, linearTorque(1360, M34.k))} k="0,8" color={C.point} />
                  <line x1={G.x0} x2={G.x1} y1={gy(G, 1)} y2={gy(G, 1)} stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />
                  <text x={G.x0 + 6} y={gy(G, 1) - 8} fontSize={12} fill={C.secant}>carga</text>
                  {[1350, 1400, 1450, 1500].map((n) => (
                    <text key={n} x={gx(G, n)} y={G.y0 + 18} textAnchor="middle" fontSize={11} fill={C.muted}>{es(n, 0)}</text>
                  ))}
                  <DraggablePoint
                    x={gx(G, state.n)}
                    y={gy(G, m)}
                    label={`punto de trabajo: ${es(state.n, 0)} r/min`}
                    color={solved ? C.tangent : C.point}
                    step={(M34.step / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
                    onMove={(mx) => {
                      const n = snap(gn(G, mx));
                      setState((s) => (s.n === n ? s : { n, checked: false }));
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
