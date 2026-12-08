"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { LEVEL2, PLine, Phasors, at, type Frame } from "./fasores";
import { L25, checkS5, l25Ey, powers } from "./sincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 2 · 5. De generador a motor y límite de estabilidad. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= L25.min && s.ex <= L25.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(L25.min, Math.min(L25.max, v)) / L25.step) * L25.step * 100) / 100 || 0;

const F: Frame = { ox: 140, oy: 250, s: 120 };

/** Curva P–δ de −180° a 180°: x de 40 a 440, eje en y = 170. */
const px = (d: number) => q(240 + (d / 180) * 200);
const py = (p: number) => q(170 - p * 110);
const curve = Array.from({ length: 73 }, (_, k) => {
  const d = -180 + k * 5;
  return `${k ? "L" : "M"}${px(d)},${py(Math.sin((d * Math.PI) / 180))}`;
}).join(" ");

export default function G05Estabilidad() {
  const [state, setState] = useNotebookState("me2-05", INITIAL, validate);
  const result = state.checked ? checkS5(state.ex) : null;
  const solved = result?.ok === true;
  const tip = at(F, state.ex, l25Ey);
  const now = powers(state.ex, l25Ey, L25.xs);
  const lost = state.ex < -1e-9;

  const pages: NotebookPage[] = [
    { title: "La curva potencia–ángulo", beats: 3 },
    { title: "Funcionando como motor", beats: 2 },
    { title: "Cómo se calcula: límite de estabilidad y motor" },
    { title: "Reto: la mínima excitación", done: solved },
  ];

  return (
    <Notebook lessonId="me2-05" title="Motor y límite de estabilidad" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · hasta dónde puede tirar la turbina">La curva potencia–ángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con E₀ y U fijas, la potencia solo depende de δ y sigue un seno.</p>
                    <Formula tex={String.raw`P = P_{\max}\sin\delta,\qquad P_{\max} = \frac{E_0\,U}{X}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la turbina empuja más, δ crece y la potencia eléctrica sube con ella: el generador sigue en sincronismo mientras δ &lt; 90°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Más allá de 90°, más ángulo da menos potencia: el rotor se acelera y pierde el sincronismo. Es el <strong>límite de estabilidad estática</strong>.</p>
                    <Note tone="red">Con poca excitación, P<sub>máx</sub> baja y el margen se estrecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de potencia frente al ángulo de carga">
                    <line x1={30} x2={455} y1={170} y2={170} stroke={C.muted} />
                    <line x1={240} x2={240} y1={30} y2={300} stroke={C.muted} />
                    <text x={452} y={162} fontSize={12} fill={C.muted} textAnchor="end">δ</text>
                    <text x={246} y={40} fontSize={12} fill={C.muted}>P</text>
                    <text x={340} y={190} fontSize={11} fill={C.muted} textAnchor="middle">90°</text>
                    <text x={140} y={160} fontSize={11} fill={C.muted} textAnchor="middle">−90°</text>
                    <path d={curve} fill="none" stroke={C.curve} strokeWidth={3} />
                    {beat >= 1 && <path d={`M${px(0)},${py(0)} ${Array.from({ length: 19 }, (_, k) => `L${px(k * 5)},${py(Math.sin((k * 5 * Math.PI) / 180))}`).join(" ")}`} fill="none" stroke={C.tangent} strokeWidth={5} />}
                    {beat >= 1 && <text x={300} y={80} fontSize={12} fill={C.tangent}>estable</text>}
                    {beat >= 2 && <circle cx={px(90)} cy={py(1)} r={6} fill={C.derivative} />}
                    {beat >= 2 && <text x={px(90) + 10} y={py(1) - 8} fontSize={12} fill={C.derivative}>límite</text>}
                    <text x={60} y={80} fontSize={12} fill={C.muted}>motor (δ &lt; 0)</text>
                    <text x={330} y={260} fontSize={12} fill={C.muted}>generador (δ &gt; 0)</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la misma máquina al revés">Funcionando como motor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la turbina deja de empujar y el eje arrastra una carga, E₀ queda por detrás de U: δ &lt; 0 y la máquina absorbe potencia activa. Es un motor síncrono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La excitación sigue mandando sobre la reactiva: sobreexcitado (E₀ cos δ &gt; U) cede reactiva a la red aunque consuma activa.</p>
                    <Note tone="blue">Sin carga en el eje (P = 0) y sobreexcitado, solo cede reactiva: es un condensador síncrono.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama fasorial de la máquina funcionando como motor">
                    <Phasors f={{ ox: 60, oy: 130, s: 140 }} e={{ ex: beat >= 1 ? 1.5 : 1.15, ey: -0.5 }} />
                    <text x={260} y={300} fontSize={13} fill={C.secant}>{beat >= 1 ? "motor sobreexcitado: cede Q" : "motor: E₀ detrás de U"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: límite de estabilidad y motor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión de red, reactancia síncrona, potencia y excitación. Se pide la excitación mínima, el margen hasta el límite o el ángulo y la reactiva como motor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-05-calculo"
                  steps={[
                    { tex: String.raw`P_{\max} = \frac{E_0\,U}{X_s}`, reason: "La potencia máxima se da con δ = 90°." },
                    { tex: String.raw`E_{0,\min} = \frac{P\,X_s}{U}`, reason: "Excitación mínima para una P: la que pone a la máquina justo en el límite." },
                    { tex: String.raw`\sin\delta = \frac{P\,X_s}{E_0\,U},\quad P < 0 \;\Rightarrow\; \delta < 0`, reason: "Como motor la potencia es negativa y E₀ va detrás de U." },
                    { tex: String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`, reason: "La reactiva se calcula igual: un motor sobreexcitado también cede reactiva." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: la mínima excitación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un generador de X<sub>s</sub> = 1,25 p.u. da P = 0,6 a una red de 1 p.u. Baja la excitación todo lo posible sin que pierda el sincronismo.</p>
                <p className="nb-caption">Arrastra la punta de E₀ sobre la recta de potencia constante.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación mínima del generador">
                  <line x1={F.ox} x2={F.ox} y1={30} y2={F.oy} stroke={C.derivative} strokeDasharray="4 4" />
                  <text x={F.ox - 6} y={40} fontSize={12} fill={C.derivative} textAnchor="end">δ = 90°</text>
                  <PLine f={F} ey={l25Ey} label="P = 0,6" />
                  <Phasors f={F} e={{ ex: state.ex, ey: l25Ey }} />
                  <text x={260} y={290} fontSize={13} fill={lost ? C.derivative : solved ? C.tangent : C.ink}>{`E₀ ${plainRelation(now.e, 3)} · δ ${plainRelation(now.delta, 1)}°`}</text>
                  <DraggablePoint
                    x={tip.x}
                    y={tip.y}
                    label={`excitación, E0 en x = ${es(state.ex)}`}
                    color={lost ? C.derivative : C.ink}
                    step={L25.step * F.s}
                    onMove={(mx) => {
                      const ex = snap((mx - F.ox) / F.s);
                      setState((s) => (s.ex === ex ? s : { ex, checked: false }));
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
