"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { Axes, gn, gx, gy, type Graph } from "./motor";
import { W45, checkW5, dfigSlip, dfigSplit } from "./generadores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 5. Generador de inducción doblemente alimentado (DFIG). */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1500, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= W45.min && s.n <= W45.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};
const snap = (n: number) => Math.round(Math.max(W45.min, Math.min(W45.max, n)) / W45.step) * W45.step;

/** Frecuencia del rotor frente a la velocidad. */
const G: Graph = { x0: 50, x1: 430, y0: 200, y1: 40, nMin: W45.min, nMax: W45.max, mMax: 20 };
const f2 = (n: number) => Math.abs(dfigSlip(n)) * W45.f;

/** Esquema: estátor directo a la red y rotor a través del convertidor; flechas según el sentido de la potencia del rotor. */
function Scheme({ rotorOut, y = 110 }: { rotorOut: boolean | null; y?: number }) {
  return (
    <g>
      <circle cx={90} cy={y} r={36} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <text x={90} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>DFIG</text>
      <rect x={370} y={y - 50} width={80} height={100} rx={8} fill={`${C.point}18`} stroke={C.point} />
      <text x={410} y={y + 5} textAnchor="middle" fontSize={13} fill={C.point}>red</text>
      <line x1={126} x2={370} y1={y - 20} y2={y - 20} stroke={C.ink} strokeWidth={2} />
      <text x={248} y={y - 28} textAnchor="middle" fontSize={12} fill={C.ink}>estátor</text>
      <path d={`M90,${y + 36} V${y + 70} H200`} fill="none" stroke={C.secant} strokeWidth={2} />
      <rect x={200} y={y + 52} width={90} height={36} rx={6} fill="#fffef7" stroke={C.secant} />
      <text x={245} y={y + 75} textAnchor="middle" fontSize={12} fill={C.secant}>convertidor</text>
      <path d={`M290,${y + 70} H330 V${y + 20} H370`} fill="none" stroke={C.secant} strokeWidth={2} />
      {rotorOut !== null && (
        <polygon
          points={rotorOut ? `${352},${y + 14} ${364},${y + 20} ${352},${y + 26}` : `${342},${y + 14} ${330},${y + 20} ${342},${y + 26}`}
          fill={C.secant}
        />
      )}
      <text x={140} y={y + 66} fontSize={12} fill={C.secant}>rotor</text>
    </g>
  );
}

export default function W05Dfig() {
  const [state, setState] = useNotebookState("me4-05", INITIAL, validate);
  const result = state.checked ? checkW5(state.n) : null;
  const solved = result?.ok === true;
  const s = dfigSlip(state.n);
  const split = dfigSplit(state.n);

  const pages: NotebookPage[] = [
    { title: "Un convertidor en el rotor", beats: 2 },
    { title: "Cuánta potencia pasa por el rotor", beats: 2 },
    { title: "Cómo se calcula: el convertidor del rotor" },
    { title: "Reto: el rotor a 10 Hz", done: solved },
  ];

  return (
    <Notebook lessonId="me4-05" title="Generador doblemente alimentado" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · velocidad variable con un convertidor pequeño">Un convertidor en el rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El estátor se conecta directamente a la red. El rotor, bobinado y con anillos, se alimenta con un convertidor que le da corrientes de la frecuencia del deslizamiento.</p>
                    <Formula tex={String.raw`f_2 = |s|\,f`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así la turbina puede girar más deprisa o más despacio que el sincronismo (unos ±30 %) y aprovechar mejor el viento, mientras el estátor sigue a 50 Hz.</p>
                    <Note tone="blue">El convertidor solo maneja la potencia del rotor, una fracción de la total: es más barato que un convertidor para toda la máquina.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema del generador doblemente alimentado">
                    <Scheme rotorOut={beat >= 1 ? true : null} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el deslizamiento reparte">Cuánta potencia pasa por el rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el estátor entrega P<sub>s</sub>, por el rotor pasa s·P<sub>s</sub>. Por encima del sincronismo (s &lt; 0) el rotor también entrega potencia a la red; por debajo (s &gt; 0) la toma.</p>
                    <Formula tex={String.raw`P_r = -s\,P_s,\qquad P_{total} = (1 - s)\,P_s`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La tensión que tiene que dar el convertidor también es proporcional a |s|: la tensión del rotor parado por el deslizamiento.</p>
                    <Formula tex={String.raw`U_r \approx |s|\,U_{r0}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sentido de la potencia del rotor según la velocidad">
                    <Scheme rotorOut={beat >= 1 ? false : true} />
                    <text x={240} y={290} textAnchor="middle" fontSize={13} fill={C.secant}>{beat >= 1 ? "por debajo del sincronismo: la red da potencia al rotor" : "por encima del sincronismo: el rotor da potencia a la red"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: el convertidor del rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos, frecuencia, velocidad, potencia del estátor y tensión del rotor parado. Se piden la potencia, la frecuencia y la tensión del convertidor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-05-calculo"
                  steps={[
                    { tex: String.raw`s = \frac{n_1 - n}{n_1}`, reason: "Negativo por encima del sincronismo (supersíncrono) y positivo por debajo." },
                    { tex: String.raw`P_r = -s\,P_s,\quad P_{total} = P_s\,(1 - s)`, reason: "Por encima del sincronismo el rotor también entrega potencia; por debajo, la absorbe de la red." },
                    { tex: String.raw`f_2 = |s|\,f,\quad U_r = |s|\,U_{r0}`, reason: "El convertidor trabaja a la frecuencia y la tensión del rotor; U_r0 es la del rotor parado." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el rotor a 10 Hz</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un DFIG de 4 polos, 50 Hz. Pon la turbina a la velocidad en la que el convertidor del rotor trabaja a 10 Hz <strong>entregando</strong> potencia a la red.</p>
                <p className="nb-caption">Arrastra el punto sobre la línea de la frecuencia del rotor.</p>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min: s ${plainRelation(s, 3)} · rotor a ${plainRelation(f2(state.n), 1)} Hz · por el rotor ${plainRelation(split.rotor * 100, 0)} % de la potencia del estátor`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia del rotor frente a la velocidad">
                  <Axes g={G} yLabel="f₂ (Hz)" />
                  <polyline points={`${gx(G, W45.min)},${gy(G, f2(W45.min))} ${gx(G, 1500)},${gy(G, 0)} ${gx(G, W45.max)},${gy(G, f2(W45.max))}`} fill="none" stroke={C.secant} strokeWidth={3} />
                  <line x1={G.x0} x2={G.x1} y1={gy(G, 10)} y2={gy(G, 10)} stroke={C.muted} strokeDasharray="5 4" />
                  <text x={G.x0 + 4} y={gy(G, 10) - 6} fontSize={11} fill={C.muted}>10 Hz</text>
                  {[1000, 1500, 2000].map((n) => (
                    <text key={n} x={gx(G, n)} y={G.y0 + 18} fontSize={11} fill={C.muted} textAnchor="middle">{es(n, 0)}</text>
                  ))}
                  <text x={gx(G, 1250)} y={260} fontSize={12} fill={C.derivative} textAnchor="middle">el rotor toma potencia</text>
                  <text x={gx(G, 1750)} y={260} fontSize={12} fill={C.tangent} textAnchor="middle">el rotor da potencia</text>
                  <DraggablePoint
                    x={gx(G, state.n)}
                    y={gy(G, f2(state.n))}
                    label={`velocidad de la turbina: ${es(state.n, 0)} r/min`}
                    color={solved ? C.tangent : C.secant}
                    step={(W45.step / (G.nMax - G.nMin)) * (G.x1 - G.x0)}
                    onMove={(mx) => {
                      const n = snap(gn(G, mx));
                      setState((st) => (st.n === n ? st : { n, checked: false }));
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
