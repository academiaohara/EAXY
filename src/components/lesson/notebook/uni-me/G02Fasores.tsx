"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Wire } from "../fq3/circuito";
import { LEVEL2, Phasors, at, type Frame } from "./fasores";
import { L22, checkS2, powers } from "./sincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 2 · 2. Circuito equivalente y diagrama fasorial. */

const STEP = 0.02;
type State = { ex: number; ey: number; checked: boolean };
const INITIAL: State = { ex: 1.2, ey: 0.4, checked: false };
const inRange = (v: unknown, lo: number, hi: number) => typeof v === "number" && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.ex, 0.4, 2.4) && inRange(s.ey, 0, 1.2)
    ? { ex: s.ex as number, ey: s.ey as number, checked: s.checked === true }
    : INITIAL;
};
const snap = (v: number, lo: number, hi: number) => Math.round(Math.max(lo, Math.min(hi, v)) / STEP) * STEP;
const r2 = (v: number) => Math.round(v * 100) / 100;

const F: Frame = { ox: 50, oy: 220, s: 140 };

/** Circuito por fase: fuente E₀, reactancia síncrona y bornes conectados a la red U. */
function Circuit({ withX = true }: { withX?: boolean }) {
  return (
    <g>
      <circle cx={80} cy={160} r={26} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      <path d="M66,160 q7,-12 14,0 t14,0" fill="none" stroke={C.ink} strokeWidth={1.6} />
      <text x={80} y={118} textAnchor="middle" fontSize={14} fill={C.ink}>E<tspan baselineShift="sub" fontSize={10}>0</tspan></text>
      <Wire points={[[80, 134], [80, 90], [170, 90]]} />
      <Wire points={[[80, 186], [80, 240], [400, 240], [400, 200]]} />
      {withX && <path d={`M170,90 ${Array(4).fill("a10,11 0 0 1 20,0").join(" ")}`} fill="none" stroke={C.curve} strokeWidth={2.2} />}
      {withX && (
        <text x={210} y={70} textAnchor="middle" fontSize={14} fill={C.curve}>
          jX<tspan baselineShift="sub" fontSize={10}>s</tspan>
        </text>
      )}
      <Wire points={[[250, 90], [400, 90], [400, 120]]} />
      <rect x={380} y={120} width={40} height={80} rx={6} fill={`${C.point}18`} stroke={C.point} />
      <text x={400} y={165} textAnchor="middle" fontSize={13} fill={C.point}>red</text>
      <text x={440} y={165} fontSize={14} fill={C.point}>U</text>
      <text x={320} y={80} fontSize={13} fill={C.secant}>I →</text>
    </g>
  );
}

export default function G02Fasores() {
  const [state, setState] = useNotebookState("me2-02", INITIAL, validate);
  const result = state.checked ? checkS2(state.ex, state.ey) : null;
  const solved = result?.ok === true;
  const tip = at(F, state.ex, state.ey);
  const { e, delta } = powers(state.ex, state.ey, L22.xs);
  const iRe = L22.i * L22.cos;
  const iIm = -L22.i * Math.sqrt(1 - L22.cos ** 2);

  const pages: NotebookPage[] = [
    { title: "Una fuente detrás de una reactancia", beats: 2 },
    { title: "El diagrama fasorial", beats: 3 },
    { title: "Cómo se calcula: E₀ y el ángulo de carga" },
    { title: "Reto: dibuja E₀", done: solved },
  ];

  return (
    <Notebook lessonId="me2-02" title="Circuito equivalente y diagrama fasorial" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el modelo de cada fase">Una fuente detrás de una reactancia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada fase del generador es una fuente E₀, la que induce el campo del rotor, en serie con la reactancia síncrona X<sub>s</sub>. La resistencia del estátor es tan pequeña que se desprecia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\vec E_0 = \vec U + jX_s\,\vec I`} />
                    <p>Se trabaja por fase (tensiones simples) o en por unidad, con la potencia y la tensión nominales como base.</p>
                    <Note tone="blue">Una red de potencia infinita mantiene U y f fijas, pase lo que pase en el generador.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito por fase del generador conectado a la red">
                    <Circuit withX={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · paso a paso desde la tensión de red">El diagrama fasorial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se dibuja U sobre el eje y la corriente con su ángulo φ: retrasada si el generador cede reactiva (carga inductiva).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La caída jX<sub>s</sub>·I va 90° por delante de la corriente, desde la punta de U.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>E₀ une el origen con la punta de esa caída. El ángulo δ entre E₀ y U es el <strong>ángulo de carga</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama fasorial del generador síncrono">
                    <Phasors f={F} e={{ ex: 1.6, ey: 0.8 }} current={{ re: iRe, im: iIm }} showJXI={beat >= 1} showE={beat >= 2} />
                    {beat >= 2 && <text x={F.ox + 70} y={F.oy - 12} fontSize={13} fill={C.ink}>δ</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: E₀ y el ángulo de carga</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia, tensión, factor de potencia y reactancia síncrona. Se pide la fuerza electromotriz E₀ y el ángulo de carga δ.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-02-calculo"
                  steps={[
                    { tex: String.raw`\vec U = U\angle 0^\circ,\quad \vec I = I\angle -\varphi`, reason: "La tensión de la red es la referencia; con carga inductiva la corriente va retrasada φ. En por unidad, a plena carga I = 1." },
                    { tex: String.raw`\vec E_0 = \vec U + jX_s\,\vec I`, reason: "Se suma la caída en la reactancia síncrona, que va 90° por delante de la corriente." },
                    { tex: String.raw`E_0 = |\vec E_0|,\quad \delta = \arg\vec E_0`, reason: "Módulo y ángulo de carga: el ángulo entre E₀ y U." },
                    { tex: String.raw`E_0\,[\text{V}] = E_0\,[\text{p.u.}]\cdot\frac{U_n}{\sqrt3}`, reason: "Para volver a voltios por fase, por la tensión base de fase." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: dibuja E₀</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En p.u.: U = 1, X<sub>s</sub> = 1,25 y el generador entrega I = 0,8 con factor de potencia 0,8 inductivo. Lleva la punta de E₀ a su sitio.</p>
                <p className="nb-caption">Arrastra la punta de E₀. La caída jX·I se dibuja desde la punta de U hasta ella.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama fasorial con E₀ arrastrable">
                  <Phasors f={F} e={{ ex: state.ex, ey: state.ey }} current={{ re: iRe, im: iIm }} />
                  <text x={300} y={300} fontSize={13} fill={solved ? C.tangent : C.ink}>{`E₀ = ${es(e, 2)} · δ = ${es(delta, 1)}°`}</text>
                  <DraggablePoint
                    x={tip.x}
                    y={tip.y}
                    label={`punta de E0: ${es(state.ex)} ; ${es(state.ey)}`}
                    color={C.ink}
                    step={STEP * F.s}
                    onMove={(mx, my) => {
                      const ex = r2(snap((mx - F.ox) / F.s, 0.4, 2.4));
                      const ey = r2(snap((F.oy - my) / F.s, 0, 1.2));
                      setState((s) => (s.ex === ex && s.ey === ey ? s : { ex, ey, checked: false }));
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
