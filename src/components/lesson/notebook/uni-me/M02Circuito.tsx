"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Resistor, Wire } from "../fq3/circuito";
import { Axes, LEVEL3, curvePath, gn, gx, gy, type Graph } from "./motor";
import { M32, checkM2, fanTorque, lineCurrent, torque } from "./asincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 3 · 2. Circuito equivalente y curva par–velocidad. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1300, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= M32.min && s.n <= M32.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};
const snap = (n: number) => Math.round(Math.max(M32.min, Math.min(M32.max, n)) / M32.step) * M32.step;

const G: Graph = { x0: 50, x1: 430, y0: 270, y1: 40, nMin: 0, nMax: 1500, mMax: 220 };

/** Bobina horizontal de x a x + 40, o vertical de y a y + 40. */
function Coil({ x, y, vertical = false, color = C.ink }: { x: number; y: number; vertical?: boolean; color?: string }) {
  const arc = vertical ? "a11,10 0 0 1 0,10" : "a10,11 0 0 1 10,0";
  return <path d={`M${x},${y} ${Array(4).fill(arc).join(" ")}`} fill="none" stroke={color} strokeWidth={2.2} />;
}

function Sub({ x, y, main, sub, color = C.ink, anchor = "middle" }: { x: number; y: number; main: string; sub: string; color?: string; anchor?: "middle" | "start" }) {
  return (
    <text x={x} y={y} fontSize={13} fill={color} textAnchor={anchor}>
      {main}
      <tspan baselineShift="sub" fontSize={10}>{sub}</tspan>
    </text>
  );
}

/** Circuito equivalente por fase. */
function Circuit({ rotor = true }: { rotor?: boolean }) {
  return (
    <g>
      <circle cx={40} cy={90} r={4} fill={C.ink} />
      <circle cx={40} cy={250} r={4} fill={C.ink} />
      <text x={30} y={175} fontSize={14} fill={C.ink} textAnchor="end">U</text>
      <Wire points={[[40, 90], [78, 90]]} />
      <Resistor x={100} y={90} />
      <Sub x={100} y={72} main="R" sub="1" />
      <Wire points={[[122, 90], [140, 90]]} />
      <Coil x={140} y={90} />
      <Sub x={160} y={72} main="X" sub="1" />
      <Wire points={[[180, 90], [290, 90]]} />
      <Wire points={[[230, 90], [230, 130]]} />
      <Coil x={230} y={130} vertical color={C.curve} />
      <Sub x={248} y={155} main="X" sub="μ" color={C.curve} anchor="start" />
      <Wire points={[[230, 170], [230, 250]]} />
      <Wire points={[[40, 250], [400, 250]]} />
      {rotor && (
        <g>
          <Coil x={290} y={90} color={C.secant} />
          <Sub x={310} y={72} main="X′" sub="2" color={C.secant} />
          <Wire points={[[330, 90], [400, 90], [400, 148]]} />
          <Resistor x={400} y={170} vertical color={C.secant} />
          <text x={418} y={174} fontSize={13} fill={C.secant}>
            R′<tspan baselineShift="sub" fontSize={10}>2</tspan>/s
          </text>
          <Wire points={[[400, 192], [400, 250]]} />
        </g>
      )}
    </g>
  );
}

export default function M02Circuito() {
  const [state, setState] = useNotebookState("me3-02", INITIAL, validate);
  const result = state.checked ? checkM2(state.n) : null;
  const solved = result?.ok === true;
  const m = torque(state.n);
  const load = fanTorque(state.n);

  const pages: NotebookPage[] = [
    { title: "Un transformador con el secundario girando", beats: 2 },
    { title: "La curva par–velocidad", beats: 3 },
    { title: "Cómo se calcula: par y corriente" },
    { title: "Reto: el punto de trabajo del ventilador", done: solved },
  ];

  return (
    <Notebook lessonId="me3-02" title="Circuito equivalente y par" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el modelo de cada fase">Un transformador con el secundario girando</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por fase, el motor es como un transformador: resistencia y reactancia del estátor, una rama magnetizante X<sub>μ</sub> que crea el campo, y el rotor reducido al estátor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La diferencia está en el rotor: su resistencia aparece dividida por el deslizamiento.</p>
                    <Formula tex={String.raw`\frac{R_2'}{s} = R_2' + R_2'\,\frac{1-s}{s}`} />
                    <Note tone="blue">El primer sumando son las pérdidas del cobre del rotor; el segundo es la carga mecánica que mueve el eje.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito equivalente por fase del motor de inducción">
                    <Circuit rotor={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · del circuito al par">La curva par–velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se sustituye todo lo que queda a la izquierda del rotor por su equivalente de Thévenin (U<sub>th</sub>, R<sub>th</sub>, X<sub>th</sub>). La potencia que llega a R′<sub>2</sub>/s, dividida por la velocidad del campo, es el par.</p>
                    <Formula tex={String.raw`M = \frac{3\,U_{th}^2\,R_2'/s}{\omega_1\left[(R_{th} + R_2'/s)^2 + (X_{th} + X_2')^2\right]}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el arranque (s = 1) el par es moderado y la corriente, muy alta: unas 5 a 8 veces la nominal.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Hay un par máximo; a la derecha de él la curva baja casi recta hasta el sincronismo. Ahí trabaja el motor.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva par–velocidad del motor">
                    <Axes g={G} />
                    <path d={curvePath(G, (n) => torque(n), 0, 1499.5, 100)} fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && <circle cx={gx(G, 0)} cy={gy(G, torque(0))} r={6} fill={C.secant} />}
                    {beat >= 1 && <text x={gx(G, 0) + 10} y={gy(G, torque(0)) + 18} fontSize={12} fill={C.secant}>arranque</text>}
                    {beat >= 2 && <circle cx={gx(G, 1240)} cy={gy(G, torque(1240))} r={6} fill={C.derivative} />}
                    {beat >= 2 && <text x={gx(G, 1240) - 10} y={gy(G, torque(1240)) - 10} fontSize={12} fill={C.derivative} textAnchor="end">par máximo</text>}
                    {beat >= 2 && <text x={gx(G, 1440)} y={gy(G, torque(1440)) + 26} fontSize={12} fill={C.tangent} textAnchor="end">zona de trabajo</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: par y corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión, polos, frecuencia y parámetros por fase del circuito equivalente. Se piden el par y la corriente a una velocidad y en el arranque.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-02-calculo"
                  steps={[
                    { tex: String.raw`\vec U_{th} = \vec U_f\,\frac{jX_\mu}{R_1 + j(X_1 + X_\mu)},\quad Z_{th} = \frac{jX_\mu\,(R_1 + jX_1)}{R_1 + j(X_1 + X_\mu)}`, reason: "Thévenin de la red y la rama magnetizante vistas desde el rotor; U_f es la tensión de fase." },
                    { tex: String.raw`s = \frac{n_1 - n}{n_1},\quad \frac{R_2'}{s}`, reason: "La carga mecánica aparece como la resistencia R₂′/s." },
                    { tex: String.raw`M = \frac{3\,U_{th}^2\,R_2'/s}{\omega_1\left[(R_{th} + R_2'/s)^2 + (X_{th} + X_2')^2\right]}`, reason: "Par electromagnético, con ω₁ = 2π·n₁/60." },
                    { tex: String.raw`I_1 = \frac{U_f}{\left|Z_1 + Z_\mu \parallel Z_2'\right|}`, reason: "Corriente con todo el circuito, rama magnetizante incluida. En el arranque s = 1." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el punto de trabajo del ventilador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor del ejemplo mueve un ventilador, cuyo par crece con el cuadrado de la velocidad (línea discontinua). Lleva el motor a la velocidad en la que se queda estable.</p>
                <p className="nb-caption">Arrastra el punto sobre la curva del motor.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min: motor ${plainRelation(m, 1)} N·m, ventilador ${plainRelation(load, 1)} N·m, corriente ${plainRelation(lineCurrent(state.n), 1)} A.`}</p>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: curva del motor y curva del ventilador">
                  <Axes g={G} />
                  <path d={curvePath(G, (n) => torque(n), 0, 1499.5, 100)} fill="none" stroke={C.curve} strokeWidth={3} />
                  <path d={curvePath(G, fanTorque, 0, 1500, 40)} fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />
                  <text x={gx(G, 700)} y={gy(G, fanTorque(700)) - 8} fontSize={12} fill={C.secant}>ventilador</text>
                  <line x1={gx(G, state.n)} x2={gx(G, state.n)} y1={gy(G, m)} y2={gy(G, load)} stroke={C.derivative} strokeWidth={2} />
                  <DraggablePoint
                    x={gx(G, state.n)}
                    y={gy(G, m)}
                    label={`punto de trabajo: ${es(state.n, 0)} r/min`}
                    color={C.curve}
                    step={(M32.step / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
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
