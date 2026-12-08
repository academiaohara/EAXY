"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Axes, gn, gx, gy, type Graph } from "./motor";
import { LEVEL5, SLIP_N, V51, checkV1, field, v51Speed, v51Volt } from "./motores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 1. Variador de frecuencia con U/f constante. */

/** Curva de magnetización con codo en el punto nominal (h = 1). */
const bh = (h: number) => (h <= 1 ? h : 1 + (0.12 * Math.log(1 + (h - 1) * 3)) / Math.log(4));
const BH_X = (h: number) => Math.round((60 + h * 115) * 100) / 100;
const BH_Y = (h: number) => Math.round((280 - bh(h) * 190) * 100) / 100;
const BH_PATH = Array.from({ length: 61 }, (_, k) => (k / 60) * 3.2)
  .map((h, k) => `${k ? "L" : "M"}${BH_X(h)},${BH_Y(h)}`)
  .join(" ");

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 25, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.f === "number" && s.f >= V51.min && s.f <= V51.max ? { f: s.f, checked: s.checked === true } : INITIAL;
};
const snap = (f: number) => Math.round(Math.max(V51.min, Math.min(V51.max, f)) / V51.step) * V51.step;

const G: Graph = { x0: 50, x1: 430, y0: 250, y1: 40, nMin: 0, nMax: 1600, mMax: 2 };
/** Con el eje del par en el centro, para ver el frenado (par negativo). */
const G2: Graph = { x0: 50, x1: 430, y0: 170, y1: 40, nMin: 0, nMax: 1600, mMax: 2 };

/** Recta del motor a la frecuencia f, de M = mTop a M = mBottom. */
function Line({ g, f, color, mTop = 2, mBottom = 0, width = 3 }: { g: Graph; f: number; color: string; mTop?: number; mBottom?: number; width?: number }) {
  const n1 = field(f);
  return <line x1={gx(g, n1 - mTop * SLIP_N)} y1={gy(g, mTop)} x2={gx(g, n1 - mBottom * SLIP_N)} y2={gy(g, mBottom)} stroke={color} strokeWidth={width} />;
}

function Ticks({ g }: { g: Graph }) {
  return (
    <>
      {[500, 1000, 1500].map((n) => (
        <text key={n} x={gx(g, n)} y={g.y0 + 18} fontSize={11} fill={C.muted} textAnchor="middle">{n}</text>
      ))}
    </>
  );
}

export default function V01Variador() {
  const [state, setState] = useNotebookState("me5-01", INITIAL, validate);
  const result = state.checked ? checkV1(state.f) : null;
  const solved = result?.ok === true;
  const n = v51Speed(state.f);

  const pages: NotebookPage[] = [
    { title: "Flujo constante: U/f", beats: 2 },
    { title: "Arrancar y frenar con el variador", beats: 2 },
    { title: "Menos frecuencia con la misma tensión", beats: 2 },
    { title: "Cómo se calcula: frecuencia y tensión del variador" },
    { title: "Reto: 1 050 r/min con carga", done: solved },
  ];

  return (
    <Notebook lessonId="me5-01" title="Variador U/f" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar la velocidad del campo">Flujo constante: U/f</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El variador cambia la frecuencia y, con ella, la velocidad del campo. Para que el flujo no cambie, baja la tensión en la misma proporción.</p>
                    <Formula tex={String.raw`n_1 = \frac{60\,f}{p},\qquad \Phi \propto \frac{U}{f} = \text{cte}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con el mismo flujo, para dar un par el rotor se retrasa del campo las mismas r/min a cualquier frecuencia. La característica se desplaza entera: <strong>rectas paralelas</strong>.</p>
                    <Formula tex={String.raw`M = M_n\,\frac{n_1 - n}{n_1 - n_n}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Característica par–velocidad a varias frecuencias">
                    <Axes g={G} yLabel="M/Mn">
                      <Ticks g={G} />
                      <Line g={G} f={50} color={C.curve} />
                      <text x={gx(G, 1500) + 6} y={G.y0 - 10} fontSize={12} fill={C.curve}>50 Hz</text>
                      {beat >= 1 &&
                        [20, 35].map((f) => (
                          <g key={f}>
                            <Line g={G} f={f} color={C.secant} />
                            <text x={gx(G, field(f)) + 6} y={G.y0 - 10} fontSize={12} fill={C.secant}>{`${f} Hz`}</text>
                          </g>
                        ))}
                      {beat >= 1 && <line x1={G.x0} x2={G.x1} y1={gy(G, 1)} y2={gy(G, 1)} stroke={C.muted} strokeDasharray="4 4" />}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que no se puede con la red fija">Arrancar y frenar con el variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para arrancar, el variador empieza con una frecuencia baja: el campo va despacio, el rotor parado solo se retrasa unas decenas de r/min y el motor da su par con corriente nominal, sin el pico del arranque directo.</p>
                    <Formula tex={String.raw`M_a = M_n\,\frac{n_1}{n_1 - n_n}\quad(n = 0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se baja la frecuencia de golpe, el campo queda por detrás del rotor: s &lt; 0, el par es negativo y el motor frena devolviendo energía (frenado regenerativo).</p>
                    <Note tone="blue">Por encima de la frecuencia nominal el variador no puede dar más tensión: el flujo baja y el par máximo también.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Arranque a baja frecuencia y frenado al bajar la frecuencia">
                    <Axes g={G2} yLabel="M/Mn">
                      <Ticks g={G2} />
                      <Line g={G2} f={3} color={C.tangent} mTop={1.2} />
                      <text x={gx(G2, 60)} y={gy(G2, 1.2) - 8} fontSize={12} fill={C.tangent}>arranque a 3 Hz</text>
                      {beat >= 1 && <Line g={G2} f={50} color={C.curve} mTop={1.2} mBottom={0} />}
                      {beat >= 1 && <Line g={G2} f={45} color={C.derivative} mTop={1.2} mBottom={-1.5} />}
                      {beat >= 1 && <text x={gx(G2, field(50)) + 4} y={gy(G2, 1.2) - 4} fontSize={12} fill={C.curve}>50 Hz</text>}
                      {beat >= 1 && <text x={gx(G2, field(45) - 1.2 * SLIP_N) - 4} y={gy(G2, 1.2) - 4} fontSize={12} fill={C.derivative} textAnchor="end">45 Hz</text>}
                      {beat >= 1 && <circle cx={gx(G2, 1425)} cy={gy(G2, 1)} r={5} fill={C.ink} />}
                      {beat >= 1 && <line x1={gx(G2, 1425)} x2={gx(G2, 1425)} y1={gy(G2, 1) + 6} y2={gy(G2, -1) - 8} stroke={C.ink} strokeDasharray="3 3" />}
                      {beat >= 1 && <circle cx={gx(G2, 1425)} cy={gy(G2, -1)} r={6} fill={C.derivative} />}
                      {beat >= 1 && <text x={gx(G2, 1425) - 12} y={gy(G2, -1) + 22} fontSize={12} fill={C.derivative} textAnchor="end">baja a 45 Hz: par negativo, frena</text>}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · por qué la tensión baja con la frecuencia">Menos frecuencia con la misma tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El flujo del motor es proporcional a U/f. Si se baja la frecuencia sin bajar la tensión (por ejemplo, un motor de 60 Hz en una red de 50 Hz de la misma tensión), el flujo sube: el núcleo pasa el codo, la corriente de vacío se dispara y el motor se calienta.</p>
                    <Formula tex={String.raw`\Phi \propto \frac{U}{f}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso el variador baja la tensión con la frecuencia. Y por eso arrancar bajando a la vez tensión y frecuencia da el par nominal, o más, con poca corriente: el flujo es el nominal y el rotor solo se retrasa unas decenas de r/min del campo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de magnetización: con la misma tensión y menos frecuencia el punto pasa el codo">
                    <line x1={60} y1={280} x2={450} y2={280} stroke={C.muted} />
                    <line x1={60} y1={280} x2={60} y2={30} stroke={C.muted} />
                    <text x={445} y={300} textAnchor="end" fontSize={13} fill={C.muted}>corriente de vacío</text>
                    <text x={70} y={40} fontSize={13} fill={C.muted}>flujo</text>
                    <path d={BH_PATH} fill="none" stroke={C.curve} strokeWidth={3} />
                    <circle cx={BH_X(1)} cy={BH_Y(1)} r={6} fill={C.tangent} />
                    <text x={BH_X(1) - 10} y={BH_Y(1) - 12} textAnchor="end" fontSize={13} fill={C.tangent}>U/f nominal</text>
                    {beat < 1 ? (
                      <g>
                        <circle cx={BH_X(2.4)} cy={BH_Y(2.4)} r={6} fill={C.derivative} />
                        <text x={BH_X(2.4)} y={BH_Y(2.4) - 14} textAnchor="middle" fontSize={13} fill={C.derivative}>misma U, menos f</text>
                      </g>
                    ) : (
                      <text x={250} y={230} textAnchor="middle" fontSize={13} fill={C.tangent}>U y f bajan juntas: el punto no se mueve</text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: frecuencia y tensión del variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: placa del motor (velocidad nominal) y par y velocidad que se piden. Se piden la frecuencia y la tensión del variador, también para arrancar.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-01-calculo"
                  steps={[
                    { tex: String.raw`\Delta n = n_{1n} - n_n`, reason: "Con flujo nominal el retraso del rotor solo depende del par: con el par nominal es el de la placa." },
                    { tex: String.raw`n_1 = n + \Delta n\,\frac{M}{M_n},\quad f = \frac{p\,n_1}{60}`, reason: "Con otro par el retraso es proporcional. Velocidad del campo que hace falta y frecuencia del variador." },
                    { tex: String.raw`U = U_n\,\frac{f}{f_n}`, reason: "La tensión baja en la misma proporción que la frecuencia, para mantener el flujo." },
                    { tex: String.raw`n = 0:\quad n_1 = \Delta n\,\frac{M}{M_n}`, reason: "Para arrancar basta un campo que gire a ese retraso: frecuencia muy baja, con par y corriente controlados." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 1 050 r/min con carga</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor del ejemplo (4 polos, 400 V, 50 Hz, 1 425 r/min con par nominal) mueve una carga de par constante igual al 80 % del nominal. Ajusta el variador, en pasos de 0,5 Hz, para que gire a 1 050 r/min.</p>
                <p className="nb-caption">Arrastra la recta del motor por su punto de corte con el eje.</p>
                <p className="nb-caption">{`${es(state.f, 1)} Hz · ${es(v51Volt(state.f), 0)} V · campo a ${es(field(state.f), 0)} r/min · motor a ${es(n, 0)} r/min`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: recta del motor y carga de par constante">
                  <Axes g={G} yLabel="M/Mn">
                    <Ticks g={G} />
                    <line x1={G.x0} x2={G.x1} y1={gy(G, V51.load)} y2={gy(G, V51.load)} stroke={C.derivative} strokeWidth={2.4} />
                    <text x={G.x0 + 6} y={gy(G, V51.load) - 6} fontSize={12} fill={C.derivative}>carga: 0,8·Mn</text>
                    <line x1={gx(G, V51.target)} x2={gx(G, V51.target)} y1={G.y0} y2={G.y1} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={gx(G, V51.target) - 4} y={G.y0 - 6} fontSize={11} fill={C.muted} textAnchor="end">1050</text>
                    <Line g={G} f={state.f} color={solved ? C.tangent : C.curve} />
                    <circle cx={gx(G, n)} cy={gy(G, V51.load)} r={5} fill={C.ink} />
                    <DraggablePoint
                      x={gx(G, field(state.f))}
                      y={G.y0}
                      label={`frecuencia del variador: ${es(state.f, 1)} Hz`}
                      color={solved ? C.tangent : C.curve}
                      step={((30 * V51.step) / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
                      onMove={(mx) => {
                        const f = snap(gn(G, mx) / 30);
                        setState((s) => (s.f === f ? s : { f, checked: false }));
                      }}
                    />
                  </Axes>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
