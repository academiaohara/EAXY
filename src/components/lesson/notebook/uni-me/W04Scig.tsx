"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { Axes, curvePath, gn, gx, gy, type Graph } from "./motor";
import { MOTOR, thevenin } from "./asincrona";
import { W44, checkW4, scigPower, scigSlip } from "./generadores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 4. Generador de inducción de jaula (SCIG). */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1490, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= W44.min && s.n <= W44.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};
const snap = (n: number) => Math.round(Math.max(W44.min, Math.min(W44.max, n)) / W44.step) * W44.step;

/** Par con deslizamiento de cualquier signo, relativo al par a 1 440 r/min (curva del motor del tema 3). */
const TH = thevenin();
function signedTorque(n: number) {
  const s = (MOTOR.n1 - n) / MOTOR.n1;
  if (Math.abs(s) < 1e-6) return 0;
  const r2s = MOTOR.r2 / s;
  return (3 * TH.u ** 2 * r2s) / (((2 * Math.PI * MOTOR.n1) / 60) * ((TH.r + r2s) ** 2 + (TH.x + MOTOR.x2) ** 2));
}
const MREF = signedTorque(1440);

/** Curva completa: M/Mn de −3 a 3 con el eje de n en el centro. */
const WIDE: Graph = { x0: 40, x1: 440, y0: 160, y1: 40, nMin: 1000, nMax: 2000, mMax: 3 };
/** Reto: P en MW frente a n. */
const G: Graph = { x0: 60, x1: 430, y0: 230, y1: 50, nMin: W44.min, nMax: W44.max, mMax: 3.2 };

export default function W04Scig() {
  const [state, setState] = useNotebookState("me4-04", INITIAL, validate);
  const result = state.checked ? checkW4(state.n) : null;
  const solved = result?.ok === true;
  const p = scigPower(state.n);

  const pages: NotebookPage[] = [
    { title: "Más rápido que el campo", beats: 2 },
    { title: "La reactiva la pone la red", beats: 2 },
    { title: "Cómo se calcula: generador de jaula" },
    { title: "Reto: 1 MW a la red", done: solved },
  ];

  return (
    <Notebook lessonId="me4-04" title="Generador de inducción de jaula" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el motor de inducción al revés">Más rápido que el campo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la turbina hace girar el rotor por encima del sincronismo, el deslizamiento es negativo: el rotor adelanta al campo, el par se opone al giro y la máquina entrega potencia activa a la red.</p>
                    <Formula tex={String.raw`s = \frac{n_1 - n}{n_1} < 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La curva par–velocidad sigue más allá de n₁, simétrica a la del motor. En la zona de trabajo es casi una recta: la potencia crece con lo que el rotor adelanta al campo.</p>
                    <Note tone="blue">Es la máquina de los primeros aerogeneradores: velocidad casi fija, sin convertidor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva par–velocidad del motor y del generador de inducción">
                    <line x1={WIDE.x0} x2={WIDE.x1} y1={WIDE.y0} y2={WIDE.y0} stroke={C.muted} />
                    <line x1={gx(WIDE, 1500)} x2={gx(WIDE, 1500)} y1={30} y2={290} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={gx(WIDE, 1500) + 6} y={296} fontSize={12} fill={C.muted}>n₁</text>
                    <path d={curvePath(WIDE, (n) => signedTorque(n) / MREF, 1000, 1499.5, 60)} fill="none" stroke={C.curve} strokeWidth={3} />
                    <text x={gx(WIDE, 1200)} y={gy(WIDE, 2.2)} fontSize={12} fill={C.curve}>motor</text>
                    <path
                        d={Array.from({ length: 61 }, (_, k) => {
                          const n = 1500.5 + (499.5 * k) / 60;
                          return `${k ? "L" : "M"}${gx(WIDE, n)},${Math.round((WIDE.y0 - (signedTorque(n) / MREF / WIDE.mMax) * (WIDE.y0 - WIDE.y1)) * 100) / 100}`;
                        }).join(" ")}
                        fill="none"
                        stroke={C.tangent}
                        strokeWidth={3}
                      />
                    <text x={gx(WIDE, 1750)} y={250} fontSize={12} fill={C.tangent}>generador (M &lt; 0)</text>
                    {beat >= 1 && <rect x={gx(WIDE, 1440)} y={gy(WIDE, 1.2)} width={gx(WIDE, 1560) - gx(WIDE, 1440)} height={WIDE.y0 + (1.2 / WIDE.mMax) * (WIDE.y0 - WIDE.y1) - gy(WIDE, 1.2)} fill="none" stroke={C.secant} strokeDasharray="4 3" />}
                    {beat >= 1 && <text x={gx(WIDE, 1560) + 6} y={gy(WIDE, 1.2) + 12} fontSize={12} fill={C.secant}>casi una recta</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · no tiene excitación propia">La reactiva la pone la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La jaula no tiene devanado de excitación: el campo lo crea la corriente magnetizante que llega del estátor. Por eso el generador de inducción <strong>siempre absorbe reactiva</strong>, genere poco o mucho.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esa reactiva se compensa con una batería de condensadores en bornes, para que la red no la tenga que dar.</p>
                    <Formula tex={String.raw`Q_C = P\,\tan\varphi`} />
                    <Note tone="red">Por eso las centrales que sostienen la red usan generadores síncronos: el de inducción no puede regular su reactiva ni la tensión, solo consumirla.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujos de potencia activa y reactiva del generador de inducción">
                    <circle cx={100} cy={160} r={38} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <text x={100} y={165} textAnchor="middle" fontSize={13} fill={C.ink}>SCIG</text>
                    <rect x={340} y={120} width={100} height={80} rx={8} fill={`${C.point}18`} stroke={C.point} />
                    <text x={390} y={165} textAnchor="middle" fontSize={13} fill={C.point}>red</text>
                    <line x1={140} x2={330} y1={140} y2={140} stroke={C.tangent} strokeWidth={3} />
                    <polygon points="330,134 342,140 330,146" fill={C.tangent} />
                    <text x={235} y={130} textAnchor="middle" fontSize={13} fill={C.tangent}>P</text>
                    <line x1={340} x2={150} y1={182} y2={182} stroke={C.derivative} strokeWidth={3} />
                    <polygon points="150,176 138,182 150,188" fill={C.derivative} />
                    <text x={245} y={204} textAnchor="middle" fontSize={13} fill={C.derivative}>Q</text>
                    {beat >= 1 && <path d="M220,182 V240 M206,240 H234 M206,250 H234 M220,250 V270" fill="none" stroke={C.curve} strokeWidth={2.4} />}
                    {beat >= 1 && <text x={244} y={260} fontSize={12} fill={C.curve}>condensadores</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: generador de jaula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos, frecuencia, un punto de trabajo (potencia y velocidad) y su factor de potencia. Se pide la velocidad con otra potencia y la compensación de reactiva.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-04-calculo"
                  steps={[
                    { tex: String.raw`s_n = \frac{n_1 - n_n}{n_1} < 0`, reason: "Deslizamiento del punto conocido: negativo, porque genera." },
                    { tex: String.raw`\frac{s}{s_n} = \frac{P}{P_n},\quad n = n_1\,(1 - s)`, reason: "En la zona lineal la potencia es proporcional al deslizamiento." },
                    { tex: String.raw`Q = P\,\tan\varphi`, reason: "Reactiva que absorbe; la batería de condensadores en bornes la tiene que dar." },
                    { tex: String.raw`C = \frac{Q}{3\,\omega\,U_C^2}`, reason: "Capacidad de cada condensador del banco, con U_C la tensión que ve cada uno: la de línea si van en triángulo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 1 MW a la red</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El generador del ejemplo (2 MW a 1 530 r/min, 4 polos, 50 Hz) tiene que entregar 1 MW. Lleva la turbina a su velocidad.</p>
                <p className="nb-caption">Arrastra el punto sobre la recta de la máquina.</p>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min: s ${plainRelation(scigSlip(state.n) * 100, 2)} % · ${p >= 0 ? "entrega" : "consume"} ${plainRelation(Math.abs(p), 2)} MW`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: potencia del generador de inducción frente a la velocidad">
                  <Axes g={G} yLabel="P (MW)" />
                  <line x1={gx(G, 1500)} x2={gx(G, 1500)} y1={G.y1 - 10} y2={G.y0 + 40} stroke={C.muted} strokeDasharray="4 4" />
                  <text x={gx(G, 1500)} y={G.y0 + 56} fontSize={12} fill={C.muted} textAnchor="middle">n₁ = 1 500</text>
                  <line x1={gx(G, 1530)} x2={gx(G, 1530)} y1={G.y0 - 4} y2={G.y0 + 4} stroke={C.muted} />
                  <text x={gx(G, 1530)} y={G.y0 + 18} fontSize={11} fill={C.muted} textAnchor="middle">1 530</text>
                  <line x1={gx(G, 1500)} x2={gx(G, W44.max)} y1={gy(G, 0)} y2={gy(G, scigPower(W44.max))} stroke={C.tangent} strokeWidth={3} />
                  <line x1={gx(G, W44.min)} x2={gx(G, 1500)} y1={gy(G, scigPower(W44.min))} y2={gy(G, 0)} stroke={C.curve} strokeWidth={3} opacity={0.5} />
                  <text x={gx(G, W44.min) + 4} y={gy(G, scigPower(W44.min)) - 8} fontSize={12} fill={C.curve}>motor</text>
                  {[1, 2, 3].map((v) => (
                    <g key={v}>
                      <line x1={G.x0 - 4} x2={G.x0 + 4} y1={gy(G, v)} y2={gy(G, v)} stroke={C.muted} />
                      <text x={G.x0 - 8} y={gy(G, v) + 4} fontSize={11} fill={C.muted} textAnchor="end">{v}</text>
                    </g>
                  ))}
                  <DraggablePoint
                    x={gx(G, state.n)}
                    y={gy(G, p)}
                    label={`velocidad de la turbina: ${es(state.n, 0)} r/min`}
                    color={solved ? C.tangent : C.secant}
                    step={(W44.step / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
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
