"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { LEVEL4 } from "./capacidad";
import { W43, checkW3, w43Delta, w43Pmax } from "./generadores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 3. Perder una línea; red aislada o débil. */

type State = { p: number; checked: boolean };
const INITIAL: State = { p: 0.6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.p === "number" && s.p >= W43.min && s.p <= W43.max ? { p: s.p, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(W43.min, Math.min(W43.max, v)) / W43.step) * W43.step * 100) / 100;

/** Gráfica P–δ de 0 a 180°: x de 50 a 430, P de 0 a 1,6 entre y = 270 e y = 40. */
const dx = (d: number) => q(50 + (d / 180) * 380);
const py = (p: number) => q(270 - (p / 1.6) * 230);
const sine = (pmax: number) =>
  Array.from({ length: 61 }, (_, k) => `${k ? "L" : "M"}${dx(k * 3)},${py(pmax * Math.sin((k * 3 * Math.PI) / 180))}`).join(" ");

function Curves({ one = true }: { one?: boolean }) {
  return (
    <g>
      <line x1={50} x2={440} y1={270} y2={270} stroke={C.muted} />
      <line x1={50} x2={50} y1={270} y2={30} stroke={C.muted} />
      <text x={440} y={290} fontSize={12} fill={C.muted} textAnchor="end">δ</text>
      <text x={44} y={36} fontSize={12} fill={C.muted} textAnchor="end">P</text>
      <text x={dx(90)} y={290} fontSize={11} fill={C.muted} textAnchor="middle">90°</text>
      <path d={sine(w43Pmax(2))} fill="none" stroke={C.curve} strokeWidth={3} />
      <text x={dx(90)} y={py(w43Pmax(2)) - 8} fontSize={12} fill={C.curve} textAnchor="middle">dos líneas</text>
      {one && <path d={sine(w43Pmax(1))} fill="none" stroke={C.derivative} strokeWidth={3} />}
      {one && <text x={dx(140)} y={py(w43Pmax(1) * Math.sin((140 * Math.PI) / 180)) + 20} fontSize={12} fill={C.derivative}>una línea</text>}
    </g>
  );
}

export default function W03Lineas() {
  const [state, setState] = useNotebookState("me4-03", INITIAL, validate);
  const result = state.checked ? checkW3(state.p) : null;
  const solved = result?.ok === true;
  const d2 = w43Delta(state.p, 2);
  const d1 = w43Delta(state.p, 1);

  const pages: NotebookPage[] = [
    { title: "Dos líneas y una de reserva", beats: 2 },
    { title: "Red aislada o débil", beats: 2 },
    { title: "Cómo se calcula: perder una línea" },
    { title: "Reto: la turbina al límite seguro", done: solved },
  ];

  return (
    <Notebook lessonId="me4-03" title="Perder una línea y redes débiles" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la reactancia sube de golpe">Dos líneas y una de reserva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un generador unido a la red por dos líneas en paralelo ve la mitad de la reactancia de una línea. Si una se abre por una falta, la reactancia total sube y la curva P–δ baja.</p>
                    <Formula tex={String.raw`P_{\max} = \frac{E_0\,U}{X_g + X_L/2} \;\to\; \frac{E_0\,U}{X_g + X_L}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La turbina sigue dando la misma P. El generador se reacomoda con un δ mayor; si P supera la nueva potencia máxima, pierde el sincronismo.</p>
                    <Note tone="red">Aquí solo se mira la estabilidad estática; la transitoria (criterio de las áreas) queda fuera del núcleo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curvas potencia–ángulo con dos líneas y con una">
                    <Curves one={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando la red no es infinita">Red aislada o débil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un grupo electrógeno que alimenta solo una instalación forma una red aislada: su regulador de velocidad fija la frecuencia y su excitación fija la tensión. Ya no hay red que las imponga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una red débil tiene poca potencia de cortocircuito: su reactancia equivalente es grande y la tensión del punto de conexión sube y baja con lo que inyecta el generador. Suele limitar la potencia por tensión, no por calentamiento.</p>
                    <Formula tex={String.raw`X_{red} = \frac{U^2}{S_{cc}},\qquad U_{conexión} = U_{red} + jX_{red}\,I`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Generador conectado a una red débil">
                    <circle cx={90} cy={160} r={34} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
                    <text x={90} y={165} textAnchor="middle" fontSize={14} fill={C.ink}>G</text>
                    <line x1={124} x2={250} y1={160} y2={160} stroke={C.ink} strokeWidth={2} />
                    <circle cx={250} cy={160} r={5} fill={C.secant} />
                    <text x={250} y={140} textAnchor="middle" fontSize={12} fill={C.secant}>punto de conexión</text>
                    {beat >= 1 && <path d="M250,160 h30 a8,9 0 0 1 16,0 a8,9 0 0 1 16,0 a8,9 0 0 1 16,0 h30" fill="none" stroke={C.curve} strokeWidth={2.2} />}
                    {beat >= 1 && <text x={304} y={190} textAnchor="middle" fontSize={12} fill={C.curve}>X de la red</text>}
                    <rect x={360} y={120} width={80} height={80} rx={8} fill={`${C.point}18`} stroke={C.point} />
                    <text x={400} y={165} textAnchor="middle" fontSize={13} fill={C.point}>{beat >= 1 ? "red débil" : "carga aislada"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: perder una línea</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: reactancias del generador, el transformador y las líneas, excitación y potencia. Se pide si sigue en sincronismo al abrir una línea.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-03-calculo"
                  steps={[
                    { tex: String.raw`X = X_g + X_t + X_{L1}\parallel X_{L2}`, reason: "Reactancia total antes de la falta, con las líneas en paralelo." },
                    { tex: String.raw`\sin\delta = \frac{P\,X}{E_0\,U}`, reason: "Ángulo de carga antes de la falta." },
                    { tex: String.raw`X' = X_g + X_t + X_{L}`, reason: "Con una línea abierta solo queda la otra: la reactancia sube." },
                    { tex: String.raw`P'_{\max} = \frac{E_0\,U}{X'}`, reason: "Si la potencia pasa de este máximo, al abrir la línea pierde el sincronismo; si no, el nuevo ángulo sale de sen δ′ = P·X′/(E₀·U)." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: la turbina al límite seguro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El generador del ejemplo debe aguantar la pérdida de una línea sin perder el sincronismo. Sube la turbina todo lo que se pueda, en pasos de 0,05.</p>
                <p className="nb-caption">Arrastra hacia arriba o abajo la recta de potencia de la turbina.</p>
                <p className="nb-caption">{`P = ${es(state.p)} · dos líneas: ${d2 === null ? "pierde el sincronismo" : `δ ${plainRelation(d2, 1)}°`} · una línea: ${d1 === null ? "pierde el sincronismo" : `δ ${plainRelation(d1, 1)}°`}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: potencia de la turbina frente a las curvas P–δ">
                  <Curves />
                  <line x1={50} x2={430} y1={py(state.p)} y2={py(state.p)} stroke={d1 === null ? C.derivative : C.tangent} strokeWidth={2} strokeDasharray="6 4" />
                  {d1 !== null && <circle cx={dx(d1)} cy={py(state.p)} r={5} fill={C.derivative} />}
                  {d2 !== null && <circle cx={dx(d2)} cy={py(state.p)} r={5} fill={C.curve} />}
                  <DraggablePoint
                    x={dx(170)}
                    y={py(state.p)}
                    label={`turbina, P = ${es(state.p)}`}
                    color={C.tangent}
                    step={(W43.step / 1.6) * 230}
                    onMove={(_, my) => {
                      const p = snap(((270 - my) / 230) * 1.6);
                      setState((s) => (s.p === p ? s : { p, checked: false }));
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
