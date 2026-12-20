"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import {
  EquivalentCircuitFigure,
  ShortCircuitChallengeFigure,
  TestsSetupFigure,
} from "./L02EnsayosFiguras";
import { L02_DOUBTS } from "./tema1-dudas";
import { checkL2, scTestCurrent, t100In1 } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 2. Circuito equivalente y ensayos. */

const STEP = 15;
const UMAX = 900;
type State = { u: number; checked: boolean };
const INITIAL: State = { u: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const u = typeof s.u === "number" && s.u >= 0 && s.u <= UMAX && s.u % STEP === 0 ? s.u : 0;
  return { u, checked: s.checked === true };
};

export default function L02Ensayos() {
  const [state, setState] = useNotebookState("me1-02", INITIAL, validate);
  const result = state.checked ? checkL2(state.u) : null;
  const solved = result?.ok === true;
  const i = scTestCurrent(state.u);
  const over = i > t100In1 * 1.2 + 1e-9;

  const pages: NotebookPage[] = [
    { title: "El circuito equivalente", beats: 3, tutor: { doubts: L02_DOUBTS[0] } },
    { title: "Dos ensayos, dos ramas", beats: 2, tutor: { doubts: L02_DOUBTS[1] } },
    { title: "Cómo se calcula: parámetros desde los ensayos", tutor: { doubts: L02_DOUBTS[2] } },
    { title: "Reto: ensayo de cortocircuito", done: solved, tutor: { doubts: L02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me1-02" title="Circuito equivalente y ensayos" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; del transformador ideal al real">El circuito equivalente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Reducimos el secundario al primario: <M tex={String.raw`U'_2 = r_t\cdot U_2`} /> e <M tex={String.raw`I'_2 = I_2/r_t`} />. Un transformador ideal sería entonces un simple cable.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El núcleo pierde potencia por histéresis y corrientes de Foucault (R<sub>Fe</sub>) y necesita corriente para magnetizarse (X<sub>μ</sub>). Depende de la tensión: es una rama en paralelo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los devanados tienen resistencia y flujo de dispersión. Depende de la corriente: es una rama en serie, <M tex={String.raw`R_{cc} + jX_{cc}`} />.</p>
                    <Note tone="blue">Como la corriente de vacío es pequeña, la rama de vacío se pasa a la entrada: es el circuito aproximado.</Note>
                  </Reveal>
                </div>
                <div>
                  <EquivalentCircuitFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada ensayo deja sola una rama">Dos ensayos, dos ramas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Vacío:</strong> secundario abierto y tensión nominal en el primario. No circula corriente por la rama serie, así que el vatímetro mide las pérdidas en el hierro.</p>
                    <Formula tex={String.raw`P_0 = P_{Fe},\quad \cos\varphi_0 = \frac{P_0}{U_{1n} I_0}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cortocircuito:</strong> secundario en cortocircuito y tensión baja, la justa para que circule la corriente nominal. El flujo es pequeño y el hierro apenas pierde: el vatímetro mide el cobre.</p>
                    <Formula tex={String.raw`\varepsilon_{cc} = \frac{U_{cc}}{U_{1n}},\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n},\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`} />
                    <Note tone="purple">Si el ensayo se hace con otra corriente, U<sub>cc</sub> se escala con I y P<sub>cc</sub> con I².</Note>
                  </Reveal>
                </div>
                <div>
                  <TestsSetupFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <><PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: parámetros desde los ensayos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y tensiones nominales y las lecturas de los ensayos de vacío (U₀, I₀, P₀) y de cortocircuito (U, I, P). Se piden las ramas del circuito equivalente.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-02-calculo"
                  steps={[
                    { tex: String.raw`I_{n} = \frac{S_n}{U_{n}}`, reason: "Corriente nominal del lado donde se hizo el ensayo de cortocircuito." },
                    { tex: String.raw`U_{cc} = U_{ens}\,\frac{I_{n}}{I_{ens}},\quad P_{cc} = P_{ens}\left(\frac{I_{n}}{I_{ens}}\right)^2`, reason: "Si el ensayo no se hizo con la corriente nominal, se escala: la tensión con la corriente y las pérdidas con su cuadrado." },
                    { tex: String.raw`\varepsilon_{cc} = \frac{U_{cc}}{U_{n}},\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n},\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`, reason: "Las tres tensiones relativas de cortocircuito." },
                    { tex: String.raw`R_{cc} = \frac{P_{cc}}{I_{n}^2},\quad Z_{cc} = \frac{U_{cc}}{I_{n}},\quad X_{cc} = \sqrt{Z_{cc}^2 - R_{cc}^2}`, reason: "Rama serie vista desde el lado del ensayo. Al otro lado se pasa dividiendo o multiplicando por rₜ²." },
                    { tex: String.raw`\cos\varphi_0 = \frac{P_0}{U_0\, I_0},\quad R_{Fe} = \frac{U_0^2}{P_0},\quad X_\mu = \frac{U_0}{I_0\sin\varphi_0}`, reason: "La rama de vacío sale del ensayo de vacío, vista desde el lado donde se hizo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: ensayo de cortocircuito</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El transformador de 100 kVA, 10 000/400 V, tiene el secundario en cortocircuito. Sube la tensión del regulador desde cero hasta hacer el ensayo normalizado.</p>
                <p className="nb-caption">Arrastra la escobilla del regulador. Si pasas del 120 % de la corriente nominal, salta la protección.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ShortCircuitChallengeFigure
                  u={state.u}
                  i={i}
                  over={over}
                  solved={solved}
                  onChangeU={(u) => setState((s) => (s.u === u ? s : { u, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
