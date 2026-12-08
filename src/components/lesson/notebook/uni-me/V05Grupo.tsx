"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Axes, gn, gx, gy, type Graph } from "./motor";
import { LEVEL5, V55, checkV5, field, v55Power, v55Torque } from "./motores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 5. Grupo motor de inducción con variador → generador síncrono en la red. */

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 33.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.f === "number" && s.f >= V55.min && s.f <= V55.max ? { f: s.f, checked: s.checked === true } : INITIAL;
};
const snap = (f: number) => Math.round(Math.max(V55.min, Math.min(V55.max, f)) / V55.step) * V55.step;

const G: Graph = { x0: 50, x1: 430, y0: 250, y1: 50, nMin: 880, nMax: 1220, mMax: 2 };

/** Esquema del grupo: red → variador → motor = eje = generador → red. */
function Scheme({ flowOut }: { flowOut: boolean }) {
  return (
    <g>
      <rect x={20} y={110} width={80} height={44} rx={6} fill="#fffef7" stroke={C.secant} />
      <text x={60} y={137} textAnchor="middle" fontSize={12} fill={C.secant}>variador</text>
      <circle cx={170} cy={132} r={34} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <text x={170} y={128} textAnchor="middle" fontSize={12} fill={C.ink}>motor</text>
      <text x={170} y={143} textAnchor="middle" fontSize={11} fill={C.muted}>inducción</text>
      <line x1={204} x2={276} y1={132} y2={132} stroke={C.ink} strokeWidth={5} />
      <text x={240} y={122} textAnchor="middle" fontSize={11} fill={C.muted}>eje</text>
      <circle cx={310} cy={132} r={34} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <text x={310} y={128} textAnchor="middle" fontSize={12} fill={C.ink}>generador</text>
      <text x={310} y={143} textAnchor="middle" fontSize={11} fill={C.muted}>síncrono</text>
      <rect x={380} y={90} width={80} height={84} rx={8} fill={`${C.point}18`} stroke={C.point} />
      <text x={420} y={137} textAnchor="middle" fontSize={13} fill={C.point}>red</text>
      <path d="M100,132 H136" stroke={C.secant} strokeWidth={2} />
      <path d="M344,132 H380" stroke={C.point} strokeWidth={2} />
      <path d="M420,174 V230 H60 V154" fill="none" stroke={C.point} strokeWidth={2} strokeDasharray="5 4" />
      {flowOut && <polygon points="360,124 372,132 360,140" fill={C.tangent} />}
      <text x={240} y={250} textAnchor="middle" fontSize={12} fill={C.muted}>el variador toma de la red lo que el generador le devuelve, más las pérdidas</text>
    </g>
  );
}

export default function V05Grupo() {
  const [state, setState] = useNotebookState("me5-05", INITIAL, validate);
  const result = state.checked ? checkV5(state.f) : null;
  const solved = result?.ok === true;
  const m = v55Torque(state.f);
  const n1 = field(state.f);
  const top = Math.max(G.nMin, n1 - G.mMax * V55.slip);
  const bottom = Math.min(G.nMax, n1);

  const pages: NotebookPage[] = [
    { title: "Un motor que mueve un generador", beats: 2 },
    { title: "La frecuencia fija el par", beats: 2 },
    { title: "Cómo se calcula: el grupo motor–generador" },
    { title: "Reto: medio par a la red", done: solved },
  ];

  return (
    <Notebook lessonId="me5-05" title="Grupo motor–generador" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un banco de ensayo típico">Un motor que mueve un generador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor de inducción con variador mueve, por el mismo eje, un generador síncrono conectado a la red. La red fija la velocidad del generador, y con ella la de todo el grupo.</p>
                    <Formula tex={String.raw`n = \frac{60\,f_{red}}{p_{gen}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La excitación del generador decide su reactiva, como en el Tema 2. La activa la decide el motor: el par que da en el eje es lo que el generador convierte en potencia hacia la red.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema del grupo motor–generador">
                    <Scheme flowOut={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el variador como acelerador">La frecuencia fija el par</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Como la velocidad no cambia, el variador mueve la recta del motor y el punto de trabajo sube o baja por la vertical de la velocidad del grupo. El par crece con lo que el campo del motor adelanta al grupo.</p>
                    <Formula tex={String.raw`M = M_n\,\frac{n_1 - n}{n_1 - n_n},\qquad P = M\,\frac{2\pi n}{60}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la frecuencia baja tanto que el campo del motor va más despacio que el grupo, el par se vuelve negativo: el generador pasa a motor y el motor de inducción a generador.</p>
                    <Note tone="red">El par está limitado por el nominal del motor: la recta no se puede llevar más allá.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta del motor y velocidad fija del grupo">
                    <Axes g={G} yLabel="M/Mn">
                      <line x1={gx(G, V55.nGrid)} x2={gx(G, V55.nGrid)} y1={G.y0 + 40} y2={G.y1} stroke={C.point} strokeWidth={2.4} />
                      <text x={gx(G, V55.nGrid) + 6} y={G.y1 + 6} fontSize={12} fill={C.point}>1000 r/min (red)</text>
                      {(beat >= 1 ? [34, 35, 36] : [34]).map((f) => (
                        <g key={f}>
                          <line x1={gx(G, field(f) - 2 * V55.slip)} y1={gy(G, 2)} x2={gx(G, field(f))} y2={G.y0} stroke={C.curve} strokeWidth={3} />
                          <circle cx={gx(G, V55.nGrid)} cy={gy(G, v55Torque(f))} r={5} fill={C.ink} />
                          <text x={gx(G, field(f) - 2 * V55.slip)} y={gy(G, 2) - 6} fontSize={11} fill={C.curve} textAnchor="middle">{f === 36 ? `${f} Hz` : `${f}`}</text>
                        </g>
                      ))}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: el grupo motor–generador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos del motor y del generador, frecuencia de la red y placa del motor. Se piden la frecuencia del variador y la potencia que llega a la red.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-05-calculo"
                  steps={[
                    { tex: String.raw`n = \frac{60\,f_{red}}{p_g}`, reason: "La red fija la velocidad del generador síncrono y, con ella, la del grupo." },
                    { tex: String.raw`n_1 = n + \Delta n\,\frac{M}{M_n},\quad f = \frac{p_m\,n_1}{60}`, reason: "El campo del motor tiene que ir por delante del rotor el retraso que corresponde a su par." },
                    { tex: String.raw`P = M\,\frac{2\pi\,n}{60}`, reason: "Potencia que recibe el generador y, sin pérdidas, la red." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: medio par a la red</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos, 30 kW, 1 460 r/min, con variador, mueve un generador síncrono de 6 polos conectado a una red de 50 Hz. Pon el variador, en pasos de 0,5 Hz, para que el motor dé la mitad de su par nominal.</p>
                <p className="nb-caption">Arrastra la recta del motor por su corte con el eje.</p>
                <p className="nb-caption">{`${es(state.f, 1)} Hz · campo del motor a ${es(n1, 0)} r/min · par ${plainRelation(m, 2)}·Mn · a la red ${plainRelation(v55Power(state.f), 1)} kW`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia del variador del grupo">
                  <Axes g={G} yLabel="M/Mn">
                    <line x1={gx(G, V55.nGrid)} x2={gx(G, V55.nGrid)} y1={G.y0 + 40} y2={G.y1} stroke={C.point} strokeWidth={2.4} />
                    <text x={gx(G, V55.nGrid) + 6} y={G.y1 + 6} fontSize={12} fill={C.point}>1000 r/min (red)</text>
                    <line x1={G.x0} x2={G.x1} y1={gy(G, V55.target)} y2={gy(G, V55.target)} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={G.x0 + 4} y={gy(G, V55.target) - 6} fontSize={11} fill={C.muted}>0,5·Mn</text>
                    {top < bottom && <line x1={gx(G, top)} y1={gy(G, (n1 - top) / V55.slip)} x2={gx(G, bottom)} y2={gy(G, (n1 - bottom) / V55.slip)} stroke={solved ? C.tangent : C.curve} strokeWidth={3} />}
                    {m >= 0 && m <= G.mMax && <circle cx={gx(G, V55.nGrid)} cy={gy(G, m)} r={5} fill={C.ink} />}
                    {m < 0 && <text x={G.x0 + 6} y={G.y0 + 34} fontSize={12} fill={C.derivative}>el campo va detrás del grupo: frena</text>}
                    <DraggablePoint
                      x={gx(G, n1)}
                      y={G.y0}
                      label={`frecuencia del variador: ${es(state.f, 1)} Hz`}
                      color={solved ? C.tangent : C.curve}
                      step={((30 * V55.step) / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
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
