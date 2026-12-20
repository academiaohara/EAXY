"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL2 } from "./fasores";
import { checkS2 } from "./sincrona";
import { G02_DOUBTS } from "./tema2-dudas";
import { DrawE0ChallengeFigure, SyncCircuitFigure, SyncPhasorFigure } from "./tema2-figuras";

/** Máquinas Eléctricas · Tema 2 · 2. Circuito equivalente y diagrama fasorial. */

type State = { ex: number; ey: number; checked: boolean };
const INITIAL: State = { ex: 1.2, ey: 0.4, checked: false };
const inRange = (v: unknown, lo: number, hi: number) => typeof v === "number" && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.ex, 0.4, 2.4) && inRange(s.ey, 0, 1.2)
    ? { ex: s.ex as number, ey: s.ey as number, checked: s.checked === true }
    : INITIAL;
};

export default function G02Fasores() {
  const [state, setState] = useNotebookState("me2-02", INITIAL, validate);
  const result = state.checked ? checkS2(state.ex, state.ey) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Una fuente detrás de una reactancia", beats: 2, tutor: { doubts: G02_DOUBTS[0] } },
    { title: "El diagrama fasorial", beats: 3, tutor: { doubts: G02_DOUBTS[1] } },
    { title: "Cómo se calcula: E₀ y el ángulo de carga", tutor: { doubts: G02_DOUBTS[2] } },
    { title: "Reto: dibuja E₀", done: solved, tutor: { doubts: G02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me2-02" title="Circuito equivalente y diagrama fasorial" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el modelo de cada fase">Una fuente detrás de una reactancia</PageHeading>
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
                  <SyncCircuitFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; paso a paso desde la tensión de red">El diagrama fasorial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se dibuja U sobre el eje y la corriente con su ángulo φ: retrasada si el generador cede reactiva (carga inductiva).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La caída <M tex={String.raw`jX_s\cdot I`} /> va 90° por delante de la corriente, desde la punta de U.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>E₀ une el origen con la punta de esa caída. El ángulo δ entre E₀ y U es el <strong>ángulo de carga</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <SyncPhasorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: E₀ y el ángulo de carga</PageHeading>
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: dibuja E₀</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En p.u.: <M tex="U = 1" />, <M tex="X_s = 1{,}25" /> y el generador entrega <M tex="I = 0{,}8" /> con factor de potencia 0,8 inductivo. Lleva la punta de <M tex="E_0" /> a su sitio.</p>
                <p className="nb-caption">Arrastra la punta de <M tex="E_0" /> hasta que la caída <M tex={String.raw`jX_s\cdot I`} /> (desde la punta de <M tex="U" />) tenga módulo <M tex={String.raw`X_s\cdot I`} /> y quede 90° por delante de <M tex="I" />.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <DrawE0ChallengeFigure
                  ex={state.ex}
                  ey={state.ey}
                  solved={solved}
                  onChange={(ex, ey) => setState((s) => (s.ex === ex && s.ey === ey ? s : { ex, ey, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
