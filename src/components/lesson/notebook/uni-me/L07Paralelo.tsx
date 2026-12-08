"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Wire } from "../fq3/circuito";
import { Bar, LEVEL } from "./dibujo";
import { PAR, checkL7, es, sharing } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 7. Transformadores en paralelo. */

const SMAX = 1200;
const STEP = 10;
type State = { s: number; checked: boolean };
const INITIAL: State = { s: 500, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const s = typeof v.s === "number" && v.s >= 0 && v.s <= SMAX && v.s % STEP === 0 ? v.s : 500;
  return { s, checked: v.checked === true };
};

/** Dos transformadores entre dos barras, con la carga de cada uno en una barra de color. */
function Pair({ s, showLoad = true }: { s: number; showLoad?: boolean }) {
  const { ca, cb } = sharing(s);
  return (
    <g>
      <Wire points={[[40, 50], [440, 50]]} color={C.curve} />
      <text x={40} y={40} fontSize={12} fill={C.curve}>barras de alta</text>
      <Wire points={[[40, 200], [440, 200]]} color={C.point} />
      <text x={40} y={222} fontSize={12} fill={C.point}>barras de baja</text>
      {[
        { x: 150, name: "A", info: <>{PAR.sa} kVA · ε<tspan baselineShift="sub" fontSize={8}>cc</tspan> 4 %</>, c: ca },
        { x: 330, name: "B", info: <>{PAR.sb} kVA · ε<tspan baselineShift="sub" fontSize={8}>cc</tspan> 5 %</>, c: cb },
      ].map((t) => (
        <g key={t.name}>
          <Wire points={[[t.x, 50], [t.x, 95]]} />
          <circle cx={t.x} cy={112} r={17} fill="#fffef7" stroke={C.curve} strokeWidth={2} />
          <circle cx={t.x} cy={136} r={17} fill="#fffef7" stroke={C.point} strokeWidth={2} />
          <Wire points={[[t.x, 153], [t.x, 200]]} />
          <text x={t.x + 26} y={118} fontSize={14} fill={C.ink}>{t.name}</text>
          <text x={t.x + 26} y={136} fontSize={11} fill={C.muted}>{t.info}</text>
          {showLoad && (
            <Bar x={t.x - 40} y={240} w={90} value={t.c} max={1.2} color={t.c > 1 + 1e-9 ? C.derivative : C.tangent} label={t.name} text={`${es(t.c * 100, 0)} %`} />
          )}
        </g>
      ))}
    </g>
  );
}

const X0 = 90;
const X1 = 420;
const sx = (s: number) => X0 + (s / SMAX) * (X1 - X0);

export default function L07Paralelo() {
  const [state, setState] = useNotebookState("me1-07", INITIAL, validate);
  const result = state.checked ? checkL7(state.s) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Condiciones para acoplar", beats: 2 },
    { title: "Cómo se reparten la carga", beats: 2 },
    { title: "Cómo se calcula: reparto en paralelo" },
    { title: "Reto: carga máxima del conjunto", done: solved },
  ];

  return (
    <Notebook lessonId="me1-07" title="Transformadores en paralelo" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · qué tienen que tener en común">Condiciones para acoplar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para conectar dos transformadores en paralelo hacen falta:</p>
                    <ul>
                      <li>la misma relación de transformación, contando la toma de cada uno (si no, circula corriente entre ellos en vacío);</li>
                      <li>el mismo grupo de conexión (mismo desfase entre alta y baja).</li>
                    </ul>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Además, conviene que tengan tensiones de cortocircuito parecidas: si no, uno se sobrecarga antes y el otro se desaprovecha.</p>
                    <Note tone="red">Si las tomas no coinciden, hay corriente de circulación aunque no haya carga.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos transformadores conectados en paralelo">
                    <Pair s={0} showLoad={false} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la misma caída de tensión para los dos">Cómo se reparten la carga</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los dos están entre las mismas barras, así que tienen la misma caída de tensión. Con ángulos de cortocircuito parecidos, eso significa:</p>
                    <Formula tex={String.raw`c_A\,\varepsilon_{ccA} = c_B\,\varepsilon_{ccB}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El de menor ε<sub>cc</sub> va más cargado. La potencia máxima del conjunto es la que lleva a ese transformador al 100 %:</p>
                    <Formula tex={String.raw`S_{\max} = S_A + S_B\,\frac{\varepsilon_{ccA}}{\varepsilon_{ccB}}\quad(\varepsilon_{ccA} < \varepsilon_{ccB})`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de una carga de 700 kVA entre A y B">
                    <Pair s={700} />
                    <text x={240} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>carga total: 700 kVA</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
            <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: reparto en paralelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y tensión de cortocircuito de cada transformador y potencia de la carga. Se pide lo que da cada uno y la potencia máxima del conjunto.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-07-calculo"
                  steps={[
                    { tex: String.raw`c_A\,\varepsilon_{ccA} = c_B\,\varepsilon_{ccB}`, reason: "En paralelo los dos tienen la misma caída de tensión." },
                    { tex: String.raw`c_A\,S_A + c_B\,S_B = S`, reason: "Entre los dos dan la potencia de la carga: dos ecuaciones, dos índices de carga." },
                    { tex: String.raw`S_{\max} = S_A + S_B\,\frac{\varepsilon_{ccA}}{\varepsilon_{ccB}}`, reason: "Potencia máxima: el de menor tensión de cortocircuito (aquí A) llega antes al 100 % y el otro se queda en la proporción de sus tensiones de cortocircuito." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: carga máxima del conjunto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A (400 kVA, ε<sub>cc</sub> = 4 %) y B (600 kVA, ε<sub>cc</sub> = 5 %) trabajan en paralelo. Sube la carga hasta la máxima que pueden dar sin sobrecargar ninguno.</p>
                <p className="nb-caption">Arrastra el punto de la carga total.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: carga total de dos transformadores en paralelo">
                  <Pair s={state.s} />
                  <line x1={X0} x2={X1} y1={292} y2={292} stroke={C.muted} strokeWidth={2} />
                  <text x={X0 - 8} y={296} textAnchor="end" fontSize={12} fill={C.ink}>carga</text>
                  <text x={X1 + 8} y={296} fontSize={13} fill={solved ? C.tangent : C.secant}>{`${state.s} kVA`}</text>
                  <DraggablePoint
                    x={sx(state.s)}
                    y={292}
                    label={`carga total: ${state.s} kVA`}
                    color={C.secant}
                    step={(X1 - X0) / (SMAX / STEP)}
                    onMove={(mx) => {
                      const s = Math.max(0, Math.min(SMAX, Math.round((((mx - X0) / (X1 - X0)) * SMAX) / STEP) * STEP));
                      setState((v) => (v.s === s ? v : { s, checked: false }));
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
